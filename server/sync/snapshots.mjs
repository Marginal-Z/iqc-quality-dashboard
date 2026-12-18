import { createHash, randomUUID } from 'node:crypto';
import { queryQms, localDate } from '../pending-inspections.mjs';

export const PREVIOUS_MONTH_MS = 21600000;
const DOCUMENTS = '/qmsSupplierQuality/iqc/documents/selectPage';
export const SYNC_MS = Object.freeze({ live: 10000, statistics: 30000, history: 3600000 });
export const cadenceFor = factory => factory==='STTH'?SYNC_MS:{live:60000,statistics:300000,history:21600000};
export const validFactory = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,32}$/.test(value);
const fields = ['orderNumber','materialNumber','materialName','materialCategory','supplierName','supplierCode','qty','expeditedFlagName','createDate','inspectorName','taskName','inspectionStatus','inspectionStatusName','syncInspectionResultName','totalTime'];
const failure = code => Object.assign(new Error(code), {code});
const errorCode = error => /^[A-Z0-9_]{1,80}$/.test(error?.code || '') ? error.code : 'SYNC_UNAVAILABLE';
export function monthRange(now, offset = 0) {
  const day = localDate(new Date(now), 'Asia/Bangkok');
  const date = new Date(day.slice(0,7) + '-01T00:00:00Z'); date.setUTCMonth(date.getUTCMonth() + offset);
  const start = date.toISOString().slice(0,10); date.setUTCMonth(date.getUTCMonth() + 1); date.setUTCDate(0);
  return { start, end: offset === 0 ? day : date.toISOString().slice(0,10) };
}
function slim(row) {
  if (!row || typeof row.orderNumber !== 'string' || !row.orderNumber.trim()) throw failure('QMS_INVALID_TASK');
  const result = {};
  for (const key of fields) {
    const value = row[key];
    if (value == null) continue;
    if (!['string','number','boolean'].includes(typeof value) || typeof value === 'string' && value.length > 8192 || typeof value === 'number' && !Number.isFinite(value)) throw failure('QMS_INVALID_TASK');
    result[key] = value;
  }
  return result;
}
export async function rowsFor(env, factory, filter, options) {
  const rows = [], seen = new Set(); let expected;
  for (let page = 1; page <= 180; page++) {
    const query = {pageNum:String(page),pageSize:'5000',sort:'create_date',order:'desc','searchParams[factoryCode]':factory};
    for (const [key,value] of Object.entries(filter)) query['searchParams['+key+']'] = String(value);
    const data = await queryQms(env, DOCUMENTS, query, options), total = Number(data?.total);
    if (data?.total == null || !Number.isSafeInteger(total) || total < 0 || total > 50000 || !Array.isArray(data.resultData)) throw failure('QMS_INVALID_PAGE');
    if (expected !== undefined && expected !== total) throw failure('QMS_SNAPSHOT_CHANGED');
    expected = total;
    if (!data.resultData.length && rows.length < total) throw failure('QMS_INCOMPLETE_PAGE');
    for (const raw of data.resultData) {
      const row = slim(raw); if (seen.has(row.orderNumber)) throw failure('QMS_DUPLICATE_PAGE');
      seen.add(row.orderNumber); rows.push(row);
    }
    if (rows.length > total) throw failure('QMS_INVALID_PAGE');
    if (rows.length === total) return rows;
  }
  throw failure('QMS_PAGE_LIMIT');
}

async function statisticPages(env,storage,factory,filter,work,options){
  const state=work||{page:1,count:0,keys:[],ids:[],filter},keys=[...state.keys],ids=new Set(state.ids),added={};
  let expected=state.expected,count=state.count,page=state.page;
  for(let step=0;step<10&&options.budget.used<options.budget.limit-2;step++,page++){
    const query={pageNum:String(page),pageSize:'5000',sort:'create_date',order:'desc','searchParams[factoryCode]':factory};
    for(const [key,value] of Object.entries(filter))query['searchParams['+key+']']=value;
    const data=await queryQms(env,DOCUMENTS,query,options),total=Number(data?.total);
    if(data?.total==null||!Number.isSafeInteger(total)||total<0||total>50000||!Array.isArray(data.resultData)||expected!==undefined&&expected!==total)throw failure('QMS_SNAPSHOT_CHANGED');
    expected=total;if(!data.resultData.length&&count<total)throw failure('QMS_INCOMPLETE_PAGE');
    const part=data.resultData.map(slim);
    for(const row of part){if(ids.has(row.orderNumber))throw failure('QMS_DUPLICATE_PAGE');ids.add(row.orderNumber);}
    count+=part.length;if(count>total)throw failure('QMS_INVALID_PAGE');
    for(let i=0;i<part.length;i+=500){const key='work:'+randomUUID();keys.push(key);added[key]=part.slice(i,i+500);}
    if(count===total){
      const existing=state.keys.length?await storage.get(state.keys):new Map(),rows=[];
      for(const key of keys){const chunk=added[key]||existing.get(key);if(!Array.isArray(chunk))throw failure('SNAPSHOT_INCOMPLETE');rows.push(...chunk);}
      return {rows,keys:state.keys};
    }
  }
  if(Object.keys(added).length)await storage.put(added);
  return {work:{filter,page,count,expected,keys,ids:[...ids]}};
}

// Snapshot heads and chunks change in one transaction. Readers never see half
// of a successful batch, and unchanged payloads do not rewrite large datasets.
export async function publish(storage, data, update) {
  return storage.transaction(async tx => {
    const state = await tx.get('state') || {heads:{},errors:{}};
    const next = {...state,...update,heads:{...state.heads},errors:{...state.errors,...update.errors}};
    for (const [kind,rows] of Object.entries(data)) {
      const hash = createHash('sha256').update(JSON.stringify(rows)).digest('hex'), old = state.heads[kind];
      if (old?.hash === hash) continue;
      const prefix = kind + ':' + randomUUID(), keys = [], chunks = {};
      for (let i=0;i<rows.length;i+=500) {
        const key = prefix + ':' + keys.length, part = rows.slice(i,i+500);
        if (JSON.stringify(part).length > 6*1024*1024) throw failure('SNAPSHOT_TOO_LARGE');
        keys.push(key); chunks[key] = part;
      }
      if (keys.length) await tx.put(chunks);
      if (old?.keys.length) await tx.delete(old.keys);
      next.heads[kind] = {hash,keys,total:rows.length};
    }
    await tx.put('state',next); return next;
  });
}
async function readRows(tx, head) {
  if (!head) return null;
  const chunks = head.keys.length ? await tx.get(head.keys) : new Map(), rows=[];
  for (const key of head.keys) {
    const part = chunks.get(key); if (!Array.isArray(part)) throw failure('SNAPSHOT_INCOMPLETE'); rows.push(...part);
  }
  if (rows.length !== head.total) throw failure('SNAPSHOT_INCOMPLETE');
  return rows;
}
export async function readSnapshot(storage, kind, time = Date.now()) {
  if (!['full','live','trend','status'].includes(kind)) throw failure('INVALID_SNAPSHOT');
  return storage.transaction(async tx => {
    const state = await tx.get('state');
    if (!state?.factory) throw failure('SNAPSHOT_WARMING');
    const cadence=cadenceFor(state.factory);
    const meta = {factoryCode:state.factory,liveAt:state.liveAt||0,statisticsAt:state.statisticsAt||0,trendAt:state.trendAt||0,errors:state.errors||{},liveIntervalMs:cadence.live,statisticsIntervalMs:cadence.statistics};
    const period = monthRange(time).start.slice(0,7);
    if (kind === 'status') return {...meta,ready:Boolean(state.statisticsPeriod===period&&state.heads.active&&state.heads.overdue&&state.heads.month&&state.heads.prevMonth),totals:Object.fromEntries(Object.entries(state.heads).map(([key,head])=>[key,head.total]))};
    if (kind === 'trend') {
      if (state.trendPeriod !== period || !state.trendAt) throw failure('SNAPSHOT_WARMING');
      const rows=await readRows(tx,state.heads.trend);
      if (!rows) throw failure('SNAPSHOT_WARMING');
      if(state.statisticsPeriod===period){
        for(const [offset,key] of [[0,'month'],[-1,'prevMonth']]){
          const data=await readRows(tx,state.heads[key]);if(!data)continue;
          const month=monthRange(time,offset).start.slice(0,7),point=rows.find(row=>row.month===month);
          if(point)Object.assign(point,summarize(data));
        }
      }
      return {...meta,rows};
    }
    const active=await readRows(tx,state.heads.active),overdue=await readRows(tx,state.heads.overdue);
    if(!active||!overdue)throw failure('SNAPSHOT_WARMING');
    if(kind==='live')return {...meta,active,overdue};
    if(state.statisticsPeriod!==period)throw failure('SNAPSHOT_WARMING');
    const month=await readRows(tx,state.heads.month),prevMonth=await readRows(tx,state.heads.prevMonth);
    if(!month||!prevMonth)throw failure('SNAPSHOT_WARMING');
    return {...meta,period,active,overdue,month,prevMonth};
  });
}
function summarize(rows) {
  let pass=0,fail=0,special=0;
  for(const row of rows){if(row.syncInspectionResultName==='合格')pass++;else if(row.syncInspectionResultName==='退货')fail++;else if(row.syncInspectionResultName==='特采')special++;}
  const decided=pass+fail+special;
  return {batches:rows.length,pass,fail,special,passRate:decided?pass/decided*100:null,nonconforming:fail+special};
}
async function historyPoint(env,factory,range,options){
  const base={pageNum:'1',pageSize:'1','searchParams[factoryCode]':factory,'searchParams[createDateStart]':range.start,'searchParams[createDateEnd]':range.end};
  const counts=await Promise.all([null,1,2,3].map(async result=>{
    const data=await queryQms(env,DOCUMENTS,{...base,...(result?{'searchParams[syncInspectionResult]':String(result)}:{})},options),total=Number(data?.total);
    if(data?.total==null||!Number.isSafeInteger(total)||total<0)throw failure('QMS_INVALID_PAGE');return total;
  }));
  const [batches,pass,fail,special]=counts,decided=pass+fail+special;
  return {month:range.start.slice(0,7),batches,pass,fail,special,passRate:decided?pass/decided*100:null,nonconforming:fail+special};
}
export async function syncFactory(env,storage,{clock=Date.now}={}){
  let state=await storage.get('state');if(!validFactory(state?.factory))throw failure('INVALID_FACTORY');
  const started=clock(),range=monthRange(started),previous=monthRange(started,-1),period=range.start.slice(0,7),factory=state.factory;
  const cadence=cadenceFor(factory);
  const options={budget:{used:0,limit:26},retries:1,timeoutMs:20000},due=Boolean(state.statisticsWork)||(state.statisticsPeriod!==period||started>=(state.nextStatisticsAt||0))&&started>=(state.statisticsRetryAt||0);
  const liveDue=!state.heads.active||started-(state.liveAt||0)>=cadence.live;
  const requests=liveDue?[rowsFor(env,factory,{inspectionStatus:'0'},options),rowsFor(env,factory,{inspectionStatus:'2'},options)]:[];
  const results=await Promise.allSettled(requests),update={errors:{}},data={};
  const liveError=results.slice(0,2).find(result=>result.status==='rejected');
  if(liveError){update.errors.live=errorCode(liveError.reason);update.failures=(state.failures||0)+1;}
  else if(liveDue){data.active=results[0].value;data.overdue=results[1].value;update.liveAt=clock();update.errors.live='';update.failures=0;}
  if(due){
    let work=state.statisticsWork;const key=range.start+':'+range.end;
    if(work&&work.key!==key){for(const item of Object.values(work.jobs||{}))if(item.keys?.length)await storage.delete(item.keys);work=null;}
    work=work||{key,startedAt:started,jobs:{}};
    if(work.previousDue===undefined)work.previousDue=state.statisticsPeriod!==period||!state.heads.prevMonth||started>=(state.nextPreviousAt||0);
    const completed={};
    try{
      for(const [kind,filter] of [['month',{createDateStart:range.start,createDateEnd:range.end}],['prevMonth',{createDateStart:previous.start,createDateEnd:previous.end}]]){
        if(kind==='prevMonth'&&!work.previousDue)continue;
        const previousJob=work.jobs[kind];
        if(previousJob?.complete)continue;
        const result=await statisticPages(env,storage,factory,filter,previousJob,options);
        if(result.work)work.jobs[kind]=result.work;
        else{completed[kind]=result.rows;work.jobs[kind]={complete:true,keys:result.keys,total:result.rows.length};}
      }
      if(Object.values(work.jobs).length===(work.previousDue?2:1)&&Object.values(work.jobs).every(job=>job.complete)){
        const statisticsData={};for(const [kind,job] of Object.entries(work.jobs))statisticsData[kind]=completed[kind]||await readRows(storage,{keys:job.keys,total:job.total});Object.assign(data,statisticsData);
        if(work.previousDue)update.nextPreviousAt=clock()+PREVIOUS_MONTH_MS;
        update.statisticsAt=clock();update.statisticsPeriod=period;update.errors.statistics='';update.statisticsWork=null;update.statisticsRetryAt=0;update.nextStatisticsAt=Math.max(clock(),work.startedAt+cadence.statistics);
        update.cleanup=Object.values(work.jobs).flatMap(job=>job.keys);
      }else{
        for(const [kind,rows] of Object.entries(completed)){
          const keys=[],parts={};for(let i=0;i<rows.length;i+=500){const partKey='work:'+randomUUID();keys.push(partKey);parts[partKey]=rows.slice(i,i+500);}
          if(keys.length)await storage.put(parts);if(work.jobs[kind].keys.length)await storage.delete(work.jobs[kind].keys);work.jobs[kind].keys=keys;
        }
        update.statisticsWork=work;update.errors.statistics='';
      }
    }catch(error){update.errors.statistics=errorCode(error);update.statisticsWork=null;update.statisticsRetryAt=clock()+cadence.statistics;update.nextStatisticsAt=clock()+cadence.statistics;for(const job of Object.values(work.jobs))if(job.keys?.length)await storage.delete(job.keys);}
  }
  const cleanup=update.cleanup||[];delete update.cleanup;
  state=await publish(storage,data,update);
  if(cleanup.length)await storage.delete(cleanup);
  // History is independent of the live batch. One older month per alarm keeps
  // the initial warm-up bounded; the two recent months come from live statistics.
  if(!state.errors.live&&options.budget.used<=options.budget.limit-8&&started>=(state.historyRetryAt||0)&&(state.historyPeriod!==period||started>=(state.nextHistoryAt||0))){
    try{
      const samePeriod=state.historyPeriod===period,points=samePeriod?(state.historyWork||[]):[];
      const offset=points.length-11;
      const point=await historyPoint(env,factory,monthRange(started,offset),options),work=[...points,point];
      if(work.length===10){
        if(state.statisticsPeriod!==period)throw failure('SNAPSHOT_WARMING');
        const recent=await storage.transaction(async tx=>{const current=await tx.get('state');return [{month:previous.start.slice(0,7),...summarize(await readRows(tx,current.heads.prevMonth))},{month:period,...summarize(await readRows(tx,current.heads.month))}];});
        state=await publish(storage,{trend:[...work,...recent]},{trendPeriod:period,historyPeriod:period,historyWork:[],nextHistoryAt:clock()+cadence.history,historyRetryAt:0,trendAt:clock(),errors:{trend:''}});
      }else state=await publish(storage,{}, {historyPeriod:period,historyWork:work,nextHistoryAt:0,historyRetryAt:0,errors:{trend:''}});
    }catch(error){state=await publish(storage,{}, {historyRetryAt:clock()+60000,errors:{trend:errorCode(error)}});}
  }
  return {factory,liveAt:state.liveAt||0,statisticsAt:state.statisticsAt||0,errors:state.errors,requests:options.budget.used,nextAt:state.statisticsWork&&!state.errors.live?clock()+250:Math.max(clock()+250,started+Math.min(120000,cadence.live*2**Math.min(4,state.failures||0)))};
}
