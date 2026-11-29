// Reserve about 6,144 GB-s/day of the Free tier for background alarms:
// 24,000 seconds for Thailand and 4,000 each for up to six other factories.
// Reader requests and the registry retain substantial separate headroom.
export function usageBudget(factory, previous, started, finished=started, requestedNext=finished+1000) {
  const day=new Date(started).toISOString().slice(0,10),resetAt=Date.parse(day+'T00:00:00Z')+86400000;
  const limitMs=factory==='STTH'?24000000:4000000;
  const elapsed=Math.max(0,finished-started),usedMs=(previous?.day===day?previous.usedMs||0:0)+elapsed;
  const remaining=limitMs-usedMs,paused=remaining<=0;
  const spread=paused?resetAt:finished+Math.ceil(elapsed*Math.max(0,resetAt-finished)/remaining);
  return {day,usedMs,limitMs,paused,nextAt:Math.max(finished+1000,paused?resetAt:Math.max(requestedNext,spread))};
}
