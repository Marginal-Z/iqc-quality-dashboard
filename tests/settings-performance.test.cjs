const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const {readFileSync}=require('node:fs');

test('loading feedback stays active for concurrent reads and clears on failure or cancellation',async()=>{
  const waiting=[],context={document:{body:{dataset:{}}},localStorage:{getItem:()=>null},authError:(_code,_lang,message)=>message,fetch:()=>new Promise((resolve,reject)=>waiting.push({resolve,reject}))};
  vm.createContext(context);
  const source=readFileSync('auth/client.js','utf8').replace(/^import .*;\r?\n/,'').replaceAll('export ','');
  vm.runInContext(source+'\nthis.clientApi=api;',context);
  const first=context.clientApi('/one'),second=context.clientApi('/two');
  assert.equal(context.document.body.dataset.networkBusy,'true');
  waiting[0].resolve({ok:true,json:async()=>({ok:true})});await first;
  assert.equal(context.document.body.dataset.networkBusy,'true');
  waiting[1].reject(Object.assign(new Error('superseded'),{name:'AbortError'}));await assert.rejects(second,{name:'AbortError'});
  assert.equal(context.document.body.dataset.networkBusy,'false');
  const failed=context.clientApi('/failed');waiting[2].reject(new Error('offline'));await assert.rejects(failed,{code:'NETWORK_ERROR'});
  assert.equal(context.document.body.dataset.networkBusy,'false');
});
test('memory reads coalesce requests, expire, isolate callers and discard failed or invalidated entries',async()=>{
  const {createReadCache}=await import('../auth/read-cache.js');let calls=0,now=0,finish;
  const cache=createReadCache(()=>{calls++;return new Promise(resolve=>{finish=resolve;});},{clock:()=>now,ttl:100});
  const first=cache.get('/configuration'),second=cache.get('/configuration');await Promise.resolve();assert.equal(calls,1);finish({settings:{revision:1}});
  const [a,b]=await Promise.all([first,second]);a.settings.revision=99;assert.equal(b.settings.revision,1);assert.equal((await cache.get('/configuration')).settings.revision,1);
  now=101;const expired=cache.get('/configuration');await Promise.resolve();assert.equal(calls,2);const expiredFinish=finish;
  cache.clear();const fresh=cache.get('/configuration');await Promise.resolve();const freshFinish=finish;freshFinish({settings:{revision:2}});assert.equal((await fresh).settings.revision,2);
  // A cleared in-flight response cannot overwrite the new entry.
  const failing=createReadCache(async()=>{throw new Error('offline');});await assert.rejects(failing.get('x'),/offline/);await assert.rejects(failing.get('x'),/offline/);
  expiredFinish({settings:{revision:1}});await expired;assert.equal((await cache.get('/configuration')).settings.revision,2);
});

function browserFixture(){
  const listeners={},entries=[{url:'https://example.test/settings',state:null}];let position=0,reloads=0;
  const win={location:new URL(entries[0].url),addEventListener(type,fn){listeners[type]=fn;}};
  win.location.reload=()=>reloads++;
  function sync(){const reload=win.location.reload;win.location=new URL(entries[position].url);win.location.reload=reload;}
  win.history={get state(){return entries[position].state;},replaceState(state,_title,url){entries[position]={url:new URL(url,win.location.href).href,state};sync();},pushState(state,_title,url){entries.splice(position+1);entries.push({url:new URL(url,win.location.href).href,state});position++;sync();},go(delta){position+=delta;sync();listeners.popstate({state:entries[position].state});}};
  const root={addEventListener(type,fn){listeners[type]=fn;}};
  return {win,root,listeners,get reloads(){return reloads;}};
}
test('settings navigation uses one document and preserves back/forward, guards and non-settings links',async()=>{
  const {createSettingsRouter}=await import('../auth/settings-router.js'),f=browserFixture(),views=[];let allow=true;
  const router=createSettingsRouter({...f,change:(view,hash)=>views.push([view,hash]),canLeave:()=>allow});
  assert.equal(router.navigate('/settings/qc'),true);assert.equal(router.navigate('/settings/warehouse'),true);
  assert.equal(f.reloads,0);assert.deepEqual(views,[['qc',''],['warehouse','']]);
  f.win.history.go(-1);assert.equal(f.win.location.pathname,'/settings/qc');assert.equal(views.at(-1)[0],'qc');
  allow=false;f.win.history.go(1);assert.equal(f.win.location.pathname,'/settings/qc');assert.equal(views.at(-1)[0],'qc');
  assert.equal(router.navigate('/settings/history'),true);assert.equal(f.win.location.pathname,'/settings/qc');
  assert.equal(router.navigate('/accounts'),false);assert.equal(router.navigate('https://other.test/settings'),false);
  allow=true;f.win.history.go(1);assert.equal(f.win.location.pathname,'/settings/warehouse');
});
test('viewer routing and modified clicks retain normal browser and permission behaviour',async()=>{
  const {createSettingsRouter}=await import('../auth/settings-router.js'),f=browserFixture();let changed=0;
  const router=createSettingsRouter({...f,change:()=>changed++,allowed:view=>view==='general'});assert.equal(router.navigate('/settings/qc'),false);
  f.listeners.click({target:{closest:()=>({href:'https://example.test/settings',target:'',hasAttribute:()=>false})},button:0,ctrlKey:true,preventDefault(){throw Error('Modified click intercepted');}});assert.equal(changed,0);
});
