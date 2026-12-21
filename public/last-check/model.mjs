export const VERSION='1.0.0';
export const POLICY_IDS=Object.freeze(['risk','lottery','mixed','spread']);
export const POLICY_LABELS=Object.freeze({risk:'Follow the risk list',lottery:'Use a lottery',mixed:'Save one surprise slot',spread:'Spread checks out'});
export const DEFAULTS=Object.freeze({items:12,budget:3,knownChance:20,surpriseChance:6,signalAccuracy:80,surpriseLoss:8});

function integer(name,value,min,max){if(!Number.isInteger(value)||value<min||value>max)throw new RangeError(`${name} must be an integer from ${min} to ${max}`);return value;}
export function normalizeConfig(input={}){const c={...DEFAULTS,...input};integer('items',c.items,4,60);integer('budget',c.budget,1,c.items);integer('knownChance',c.knownChance,0,100);integer('surpriseChance',c.surpriseChance,0,100);integer('signalAccuracy',c.signalAccuracy,0,100);integer('surpriseLoss',c.surpriseLoss,1,100);return c;}
function mix32(value){let x=value>>>0;x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return(x^x>>>16)>>>0;}
function saltHash(text){let x=2166136261;for(const char of text)x=Math.imul(x^char.charCodeAt(0),16777619);return x>>>0;}
export function draw(seed,item,index,salt){return mix32((seed>>>0)^Math.imul(item+1,0x9e3779b1)^Math.imul(index+17,0x85ebca6b)^saltHash(salt))/0x100000000;}

export function makeQueue(input=DEFAULTS,seed=1){const c=normalizeConfig(input);integer('seed',seed,0,0xffffffff);return Array.from({length:c.items},(_,id)=>{
  const underlying=draw(seed,id,0,'underlying-risk'),noise=draw(seed,id,1,'visible-noise'),weight=c.signalAccuracy/100;
  const visible=underlying*weight+noise*(1-weight);
  const knownProbability=(c.knownChance/100)*(0.2+0.8*underlying);
  const known=draw(seed,id,2,'known-defect')<knownProbability;
  const surprise=draw(seed,id,3,'surprise-defect')<c.surpriseChance/100;
  const knownLoss=known?2+Math.floor(underlying*5):0;
  const surpriseLoss=surprise?c.surpriseLoss:0;
  return{id,visibleRisk:Number(visible.toFixed(6)),underlyingRisk:Number(underlying.toFixed(6)),known,surprise,knownLoss,surpriseLoss,totalLoss:knownLoss+surpriseLoss,auditRank:draw(seed,id,4,'audit-lottery')};
});}

function ranked(queue){return [...queue].sort((a,b)=>b.visibleRisk-a.visibleRisk||a.id-b.id);}
function selectedIds(policy,queue,c){const order=ranked(queue);
  if(policy==='risk')return order.slice(0,c.budget).map(x=>x.id);
  if(policy==='lottery')return [...queue].sort((a,b)=>a.auditRank-b.auditRank||a.id-b.id).slice(0,c.budget).map(x=>x.id);
  if(policy==='mixed'){
    const fixed=order.slice(0,Math.max(0,c.budget-1)),used=new Set(fixed.map(x=>x.id));
    const surprise=[...queue].filter(x=>!used.has(x.id)).sort((a,b)=>a.auditRank-b.auditRank||a.id-b.id).slice(0,1);
    return [...fixed,...surprise].slice(0,c.budget).map(x=>x.id);
  }
  if(policy==='spread'){
    if(c.budget===1)return[order[0].id];
    const picks=[];for(let i=0;i<c.budget;i++)picks.push(order[Math.round(i*(order.length-1)/(c.budget-1))].id);return[...new Set(picks)];
  }
  throw new RangeError(`Unknown policy: ${policy}`);
}

function evaluate(policy,queue,c){const inspected=selectedIds(policy,queue,c),chosen=new Set(inspected);let totalLoss=0,caughtLoss=0,caughtDefects=0,totalDefects=0;
  for(const item of queue){totalLoss+=item.totalLoss;if(item.known)totalDefects+=1;if(item.surprise)totalDefects+=1;if(chosen.has(item.id)){caughtLoss+=item.totalLoss;if(item.known)caughtDefects+=1;if(item.surprise)caughtDefects+=1;}}
  return{inspected,totalLoss,caughtLoss,escapedLoss:totalLoss-caughtLoss,caughtShare:totalLoss?caughtLoss/totalLoss:1,caughtDefects,totalDefects};
}

export function simulateWorld(input=DEFAULTS,seed=1){const config=normalizeConfig(input);integer('seed',seed,0,0xffffffff);const queue=makeQueue(config,seed),policies={};for(const id of POLICY_IDS)policies[id]=evaluate(id,queue,config);return{version:VERSION,seed,config,queue,policies};}

