import {DurableObject,WorkerEntrypoint} from 'cloudflare:workers';
import {listReminderFactories} from '../pending-inspections.mjs';
import {validFactory,publish,readSnapshot,syncFactory} from './snapshots.mjs';
import {SnapshotStorage} from './storage.mjs';
let registryCache;
async function factoriesFor(env){
  if(registryCache?.until>Date.now())return registryCache.factories;
  const factories=await env.SYNC_REGISTRY.getByName('factories',{locationHint:'apac'}).read();
  if(factories.length)registryCache={factories,until:Date.now()+60000};return factories;
}

export class FactorySnapshot extends DurableObject {
  constructor(ctx,env){super(ctx,env);this.snapshots=new SnapshotStorage(ctx.storage);}
  async ensure(factory,delay=0){
    if(!validFactory(factory))throw Error('INVALID_FACTORY');
    const state=await this.snapshots.get('state');
    if(state?.factory&&state.factory!==factory)throw Error('FACTORY_MISMATCH');
    if(!state)await publish(this.snapshots,{}, {factory});
    if(!this.running&&!(await this.ctx.storage.getAlarm()))await this.ctx.storage.setAlarm(Date.now()+1+Math.max(0,Math.min(10000,Number(delay)||0)));
  }
  async read(kind){return readSnapshot(this.snapshots,kind);}
  async response(kind){
    try{return {stream:Response.json(await this.read(kind)).body};}
    catch(error){return {error:error.code||'SNAPSHOT_WARMING'};}
  }
  async alarm(){
    this.running=true;let next=Date.now()+30000;
    try{
      const result=await syncFactory(this.env,this.snapshots);next=result.nextAt;
      if(Object.values(result.errors||{}).some(Boolean)||Date.now()-(this.reportedAt||0)>=60000){console.log('IQC cloud sync',JSON.stringify(result));this.reportedAt=Date.now();}
    }catch(error){console.log('IQC cloud sync failed',JSON.stringify({code:error.code||'SYNC_UNAVAILABLE'}));}
    finally{await this.ctx.storage.setAlarm(next);this.running=false;}
  }
}
export class FactoryRegistry extends DurableObject {
  async read(){return (await this.ctx.storage.get('registry'))?.factories||[];}
  async ensure(){
    let state=await this.ctx.storage.get('registry')||{};const time=Date.now();
    if(!state.factories||time-(state.updatedAt||0)>=3600000){
      const factories=await listReminderFactories(this.env);
      if(!factories.length||factories.length>8||factories.some(row=>!validFactory(row.code))||new Set(factories.map(row=>row.code)).size!==factories.length)throw Error('FACTORY_SCOPE_LIMIT');
      state={...state,factories,updatedAt:time};await this.ctx.storage.put('registry',state);
    }
    if(time-(state.ensuredAt||0)>=300000){
      for(const [index,factory] of state.factories.entries())await this.env.FACTORY_SYNC.getByName(factory.code,{locationHint:'apac'}).ensure(factory.code,index*1000);
      await this.ctx.storage.put('registry',{...state,ensuredAt:time});
    }
    return {factories:state.factories.length};
  }
}
export class DashboardSource extends WorkerEntrypoint {
  async factories(){return {factories:await factoriesFor(this.env)};}
  async snapshot(factory,kind='full'){
    if(!validFactory(factory)||!['full','live','trend','status'].includes(kind))return {error:'INVALID_SNAPSHOT'};
    const factories=await factoriesFor(this.env);
    if(!factories.some(row=>row.code===factory))return {error:'FACTORY_NOT_FOUND'};
    return this.env.FACTORY_SYNC.getByName(factory).response(kind);
  }
}
export default {
  fetch(){return new Response('Not found',{status:404});},
  async scheduled(_controller,env){console.log('IQC cloud registry',JSON.stringify(await env.SYNC_REGISTRY.getByName('factories',{locationHint:'apac'}).ensure()));}
};
