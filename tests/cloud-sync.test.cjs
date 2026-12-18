const {test}=require('node:test');
const assert=require('node:assert/strict');
class MemoryStorage{
  constructor(){this.map=new Map();this.writes=[];}
  async get(key){return Array.isArray(key)?new Map(key.filter(k=>this.map.has(k)).map(k=>[k,structuredClone(this.map.get(k))])):structuredClone(this.map.get(key));}
  async put(key,value){if(typeof key==='object'){for(const [name,row]of Object.entries(key))await this.put(name,row);return;}if(this.reject?.(key))throw Error('disk unavailable');this.writes.push(key);this.map.set(key,structuredClone(value));}
  async delete(keys){for(const key of Array.isArray(keys)?keys:[keys])this.map.delete(key);}
  async transaction(callback){const tx=new MemoryStorage();tx.map=structuredClone(this.map);tx.reject=this.reject;const result=await callback(tx);this.map=tx.map;this.writes.push(...tx.writes);return result;}
}
const engine=import('../server/sync/snapshots.mjs');
async function fixture(){
  const core=await engine,storage=new MemoryStorage(),state={time:Date.parse('2026-11-28T12:00:00Z'),cap:2,calls:[],active:[{orderNumber:'ACTIVE',inspectionStatus:'0',materialName:'Material A'}],overdue:[],month:[{orderNumber:'ACTIVE',inspectionStatus:'0'},{orderNumber:'DONE',inspectionStatus:'1',syncInspectionResultName:'合格'}],prev:[{orderNumber:'OLD',syncInspectionResultName:'合格'}]};
  const env={QMS_PROXY:{async fetch(request){const body=await request.json();state.calls.push(body);const q=body.query,status=q['searchParams[inspectionStatus]'];if(state.fail!=null&&(state.fail===status||state.fail==='all'))return Response.json({error:'unavailable'},{status:503});
    let rows=status==='0'?state.active:status==='2'?state.overdue:q['searchParams[createDateStart]']?.startsWith('2026-11')?state.month:state.prev;
    if(q['searchParams[syncInspectionResult]'])rows=rows.filter(row=>row.syncInspectionResultName===({1:'合格',2:'退货',3:'特采'}[q['searchParams[syncInspectionResult]']]));
    const page=Number(q.pageNum),size=Math.min(Number(q.pageSize),state.cap);return Response.json({status:'200',data:{total:rows.length,resultData:rows.slice((page-1)*size,page*size)}});
  }}};
  await core.publish(storage,{}, {factory:'STTH'});
  return {core,storage,state,env,clock:()=>state.time,cycle:()=>core.syncFactory(env,storage,{clock:()=>state.time})};
}
test('cloud cycles fetch complete data without any browser or reminder sender and readers use stored results only',async()=>{
  const f=await fixture();await f.cycle();const count=f.state.calls.length;
  const result=await f.core.readSnapshot(f.storage,'full',f.state.time);assert.equal(result.active[0].orderNumber,'ACTIVE');assert.equal(result.month.length,2);assert.equal(result.prevMonth.length,1);assert.equal(result.liveAt,f.state.time);
  assert.equal(f.state.calls.length,count,'reading a snapshot must not query QMS');
  assert.ok(f.state.calls.every(call=>call.path==='/qmsSupplierQuality/iqc/documents/selectPage'&&call.query['searchParams[factoryCode]']==='STTH'));
});
test('cloud refresh honors separate live/statistics cadence and avoids rewriting unchanged records',async()=>{
  const f=await fixture();await f.cycle();f.storage.writes=[];f.state.calls=[];f.state.time+=10000;await f.cycle();
  assert.equal(f.state.calls.filter(call=>call.query.pageSize==='5000').length,2);assert.ok(f.storage.writes.every(key=>key==='state'));
  f.state.time+=20000;await f.cycle();assert.ok(f.state.calls.some(call=>call.query.pageSize==='5000'&&call.query['searchParams[createDateStart]']==='2026-11-01'));
});
test('partial QMS failures retain complete live batches and mark actual source failure rather than zero',async()=>{
  const f=await fixture();await f.cycle();const initial=await f.core.readSnapshot(f.storage,'full',f.state.time);f.state.time+=10000;f.state.fail='2';f.state.active=[];
  const failure=await f.cycle(),kept=await f.core.readSnapshot(f.storage,'live',f.state.time);assert.equal(kept.active.length,1);assert.equal(kept.liveAt,initial.liveAt);assert.equal(kept.errors.live,'QMS_HTTP_ERROR');assert.ok(failure.nextAt>f.state.time+10000);
  f.state.fail=null;f.state.time+=20000;await f.cycle();assert.equal((await f.core.readSnapshot(f.storage,'live',f.state.time)).active.length,0);
});
test('large monthly datasets continue across bounded alarm invocations without partial publication or rapid live polling',async()=>{
  const f=await fixture();f.state.month=Array.from({length:53},(_,i)=>({orderNumber:'LOT_'+i,syncInspectionResultName:'合格'}));
  let result=await f.cycle();assert.equal((await f.core.readSnapshot(f.storage,'live',f.state.time)).active.length,1);await assert.rejects(f.core.readSnapshot(f.storage,'full',f.state.time),{code:'SNAPSHOT_WARMING'});
  let steps=0;while((await f.storage.get('state')).statisticsWork&&steps++<8){f.state.time=result.nextAt;const start=f.state.calls.length;result=await f.cycle();assert.ok(f.state.calls.length-start<=26);}
  assert.equal((await f.core.readSnapshot(f.storage,'full',f.state.time)).month.length,53);assert.equal(f.state.calls.filter(call=>call.query['searchParams[inspectionStatus]']==='0').length,1);
  assert.equal([...f.storage.map.keys()].filter(key=>key.startsWith('work:')).length,0);
});
test('publication rolls back atomically and old snapshots survive storage failure',async()=>{
  const f=await fixture();await f.cycle();f.storage.reject=key=>key.startsWith('month:');
  await assert.rejects(f.core.publish(f.storage,{month:[{orderNumber:'REPLACEMENT'}]},{statisticsAt:f.state.time+1}));
  const result=await f.core.readSnapshot(f.storage,'full',f.state.time);assert.equal(result.month[0].orderNumber,'ACTIVE');assert.equal(result.statisticsAt,f.state.time);
});
test('new month does not present previous period statistics or trend as current',async()=>{
  const f=await fixture();for(let i=0;i<10;i++){await f.cycle();f.state.time+=10000;}const old=await f.core.readSnapshot(f.storage,'trend',f.state.time);assert.equal(old.rows.length,12);
  assert.deepEqual(old.rows.map(row=>row.month),['2025-12','2026-01','2026-02','2026-03','2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11']);
  assert.equal(old.rows.at(-1).batches,2);assert.equal(old.rows.at(-2).batches,1);
  f.state.time=Date.parse('2026-11-30T17:00:00Z');assert.equal(f.core.monthRange(f.state.time).start,'2026-12-01');await assert.rejects(f.core.readSnapshot(f.storage,'full',f.state.time),{code:'SNAPSHOT_WARMING'});await assert.rejects(f.core.readSnapshot(f.storage,'trend',f.state.time),{code:'SNAPSHOT_WARMING'});assert.equal((await f.core.readSnapshot(f.storage,'status',f.state.time)).ready,false);
});

test('unchanged freshness checkpoints once per minute while payload changes and errors persist immediately',async()=>{
  const f=await fixture(),{SnapshotStorage}=await import('../server/sync/storage.mjs');
  const buffered=new SnapshotStorage(f.storage,f.clock);await f.core.syncFactory(f.env,buffered,{clock:f.clock});
  // Finish initial history publication before measuring steady-state writes.
  for(let i=0;i<10;i++){f.state.time+=10000;await f.core.syncFactory(f.env,buffered,{clock:f.clock});}
  const before=await f.storage.get('state');f.storage.writes=[];
  f.state.time+=10000;await f.core.syncFactory(f.env,buffered,{clock:f.clock});
  assert.equal(f.storage.writes.length,0);assert.equal((await f.core.readSnapshot(buffered,'live',f.state.time)).liveAt,f.state.time);
  assert.equal((await f.storage.get('state')).liveAt,before.liveAt);
  f.state.active=[{orderNumber:'NEW',inspectionStatus:'0'}];f.state.time+=10000;await f.core.syncFactory(f.env,buffered,{clock:f.clock});
  assert.equal((await f.core.readSnapshot(new SnapshotStorage(f.storage,f.clock),'live',f.state.time)).active[0].orderNumber,'NEW');
  f.state.fail='all';f.state.time+=10000;await f.core.syncFactory(f.env,buffered,{clock:f.clock});assert.equal((await f.storage.get('state')).errors.live,'QMS_HTTP_ERROR');
});

test('buffered metadata rolls back on storage failure and eventually checkpoints an unchanged successful batch',async()=>{
  const f=await fixture(),{SnapshotStorage}=await import('../server/sync/storage.mjs'),buffered=new SnapshotStorage(f.storage,f.clock);
  await f.core.publish(buffered,{active:[{orderNumber:'A'}]},{factory:'STTH',liveAt:f.state.time});
  const initial=await buffered.get('state');f.storage.reject=key=>key.startsWith('active:');
  await assert.rejects(f.core.publish(buffered,{active:[{orderNumber:'B'}]},{liveAt:f.state.time+1}));assert.deepEqual(await buffered.get('state'),initial);
  f.storage.reject=null;f.state.time+=60000;await f.core.publish(buffered,{}, {liveAt:f.state.time});assert.equal((await f.storage.get('state')).liveAt,f.state.time);
});

test('non-primary factories have bounded cloud polling and report their actual target cadence',async()=>{
  const f=await fixture();await f.core.publish(f.storage,{}, {factory:'DGXC'});await f.cycle();f.state.calls=[];f.state.time+=10000;await f.cycle();
  assert.equal(f.state.calls.filter(row=>row.query.pageSize==='5000').length,0);
  const status=await f.core.readSnapshot(f.storage,'status',f.state.time);assert.equal(status.liveIntervalMs,60000);assert.equal(status.statisticsIntervalMs,300000);
});

test('alarm budgets spread measured wall time, stop at a daily cap and reset at UTC midnight',async()=>{
  const {usageBudget}=await import('../server/sync/budget.mjs'),start=Date.parse('2026-11-29T00:00:00Z');
  const slow=usageBudget('DGXC',null,start,start+30000,start+60000);assert.ok(slow.nextAt>start+60000);assert.equal(slow.usedMs,30000);
  const paused=usageBudget('DGXC',{day:'2026-11-29',usedMs:4000000},start+3600000);assert.equal(paused.paused,true);assert.equal(paused.nextAt,start+86400000);
  const fresh=usageBudget('DGXC',paused,start+86400000);assert.equal(fresh.paused,false);assert.equal(fresh.usedMs,0);
  const allocation=['STTH','DGXC','TXXC','AHXC','PHXC','BSXC','YTXC'].reduce((sum,factory)=>sum+usageBudget(factory,null,start).limitMs,0);
  assert.equal(allocation/1000*.128,6144);
});

test('completed previous month is reused while current statistics and tasks stay fresh',async()=>{
  const f=await fixture();await f.cycle();f.state.calls=[];f.state.time+=30000;f.state.month.push({orderNumber:'NEW',syncInspectionResultName:'合格'});await f.cycle();
  const full=await f.core.readSnapshot(f.storage,'full',f.state.time);
  assert.equal(full.month.length,3);assert.equal(full.prevMonth.length,1);
  assert.equal(f.state.calls.filter(call=>call.query.pageSize==='5000'&&call.query['searchParams[createDateStart]']==='2026-10-01').length,0);
  f.state.calls=[];f.state.time+=f.core.PREVIOUS_MONTH_MS;await f.cycle();
  assert.ok(f.state.calls.some(call=>call.query.pageSize==='5000'&&call.query['searchParams[createDateStart]']==='2026-10-01'));
});
