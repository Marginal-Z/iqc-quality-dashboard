// Keep successful freshness metadata in the live object between checkpoints.
// Changed payload heads, errors and resumable work always commit immediately.
// Eviction can only restore an older truthful timestamp and trigger an earlier
// source refresh; inspection records are never held only in memory.
const transient = new Set(['liveAt','statisticsAt','nextStatisticsAt','checkpointAt']);
const durableState = value => JSON.stringify(Object.fromEntries(Object.entries(value || {}).filter(([key]) => !transient.has(key))));
export class SnapshotStorage {
  constructor(storage,clock=Date.now){this.storage=storage;this.clock=clock;}
  async get(key){return key==='state'&&this.state?structuredClone(this.state):this.storage.get(key);}
  put(...args){return this.storage.put(...args);}
  delete(...args){return this.storage.delete(...args);}
  async transaction(callback){
    let committed;
    const result=await this.storage.transaction(async tx=>{
      const persisted=await tx.get('state');
      let current=this.state?structuredClone(this.state):persisted;
      const facade={get:async key=>key==='state'?structuredClone(current):tx.get(key),delete:keys=>tx.delete(keys),put:async(key,value)=>{
        if(key!=='state')return tx.put(key,value);
        current=structuredClone(value);
        if(!persisted||this.clock()-(persisted.checkpointAt||0)>=60000||durableState(current)!==durableState(persisted)){
          current.checkpointAt=this.clock();await tx.put('state',current);
        }
        committed=current;
      }};
      return callback(facade);
    });
    if(committed)this.state=committed;
    return result;
  }
}
