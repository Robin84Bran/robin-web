export const VERSION='1.0.0';
export const POLICY_IDS=Object.freeze(['run','schedule','reserve','random']);
export const POLICY_LABELS=Object.freeze({run:'Keep working',schedule:'Mend on schedule',reserve:'Protect a spare',random:'Flip a coin'});
export const DEFAULTS=Object.freeze({ticks:160,machines:3,startHealth:100,workWear:10,shockChance:12,shockDamage:28,repairGain:45,emergencyRepairTicks:2,serviceEvery:6,guardThreshold:35,randomRepairChance:50});

function integer(name,value,min,max){if(!Number.isInteger(value)||value<min||value>max)throw new RangeError(`${name} must be an integer from ${min} to ${max}`);return value;}
export function normalizeConfig(input={}){const c={...DEFAULTS,...input};integer('ticks',c.ticks,40,2000);integer('machines',c.machines,2,12);integer('startHealth',c.startHealth,20,100);integer('workWear',c.workWear,0,100);integer('shockChance',c.shockChance,0,100);integer('shockDamage',c.shockDamage,0,100);integer('repairGain',c.repairGain,1,100);integer('emergencyRepairTicks',c.emergencyRepairTicks,1,8);integer('serviceEvery',c.serviceEvery,2,40);integer('guardThreshold',c.guardThreshold,1,99);integer('randomRepairChance',c.randomRepairChance,0,100);return c;}
function mix32(value){let x=value>>>0;x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return(x^x>>>16)>>>0;}
function saltHash(text){let x=2166136261;for(const char of text)x=Math.imul(x^char.charCodeAt(0),16777619);return x>>>0;}
export function draw(seed,tick,index,salt){return mix32((seed>>>0)^Math.imul(tick+1,0x9e3779b1)^Math.imul(index+17,0x85ebca6b)^saltHash(salt))/0x100000000;}

export function makeShockTrace(input=DEFAULTS,seed=1){const c=normalizeConfig(input);integer('seed',seed,0,0xffffffff);return Array.from({length:c.ticks},(_,tick)=>({tick,hits:draw(seed,tick,0,'shock-hit')*100<c.shockChance,target:Math.floor(draw(seed,tick,1,'shock-target')*c.machines),damage:c.shockDamage}));}
const ready=m=>!m.broken&&m.health>0;
const repairable=(machines,c)=>machines.some(m=>m.broken||m.health<c.startHealth);
function workTarget(machines){return machines.filter(ready).sort((a,b)=>b.health-a.health||a.id-b.id)[0]??null;}
function repairTarget(machines,c){return machines.filter(m=>m.broken||m.health<c.startHealth).sort((a,b)=>Number(b.broken)-Number(a.broken)||a.health-b.health||a.id-b.id)[0]??null;}
function breakMachine(machine,c){machine.health=0;machine.broken=true;machine.recoveryRemaining=c.emergencyRepairTicks;}
function damage(machine,amount,c){if(!machine||machine.broken||amount<=0)return false;machine.health=Math.max(0,machine.health-amount);if(machine.health===0){breakMachine(machine,c);return true;}return false;}

function choose(policy,machines,c,tick,seed){const working=machines.filter(ready);const canRepair=repairable(machines,c);if(policy==='run')return working.length?'work':'repair';if(policy==='schedule'){if(!working.length)return'repair';return canRepair&&(tick+1)%c.serviceEvery===0?'repair':'work';}if(policy==='reserve'){if(!working.length)return'repair';const lowest=Math.min(...working.map(m=>m.health));return canRepair&&(working.length<2||lowest<=c.guardThreshold)?'repair':'work';}if(!working.length)return'repair';if(!canRepair)return'work';return draw(seed,tick,7,'random-policy')*100<c.randomRepairChance?'repair':'work';}

function runPolicy(policy,trace,c,seed,includeFrames){const machines=Array.from({length:c.machines},(_,id)=>({id,health:c.startHealth,broken:false,recoveryRemaining:0}));const summary={ticks:c.ticks,decisionActions:0,deliveries:0,workActions:0,repairActions:0,proactiveRepairActions:0,emergencyRepairActions:0,breakdowns:0,shockEvents:trace.filter(x=>x.hits).length,endingHealth:0};const frames=[];
 for(const event of trace){let action=choose(policy,machines,c,event.tick,seed),target=null,breakdownByWork=false,breakdownByShock=false;if(action==='work'){target=workTarget(machines);if(!target){action='repair';}else{summary.workActions+=1;summary.deliveries+=1;breakdownByWork=damage(target,c.workWear,c);if(breakdownByWork)summary.breakdowns+=1;}}
  if(action==='repair'){target=repairTarget(machines,c);if(!target){action='work';target=workTarget(machines);summary.workActions+=1;summary.deliveries+=1;breakdownByWork=damage(target,c.workWear,c);if(breakdownByWork)summary.breakdowns+=1;}else{summary.repairActions+=1;if(target.broken){summary.emergencyRepairActions+=1;target.recoveryRemaining-=1;if(target.recoveryRemaining===0){target.broken=false;target.health=Math.min(c.startHealth,c.repairGain);}}else{summary.proactiveRepairActions+=1;target.health=Math.min(c.startHealth,target.health+c.repairGain);}}}
  summary.decisionActions+=1;if(event.hits){const shocked=machines[event.target];breakdownByShock=damage(shocked,event.damage,c);if(breakdownByShock)summary.breakdowns+=1;}if(includeFrames)frames.push({tick:event.tick,action,target:target?.id??null,deliveries:summary.deliveries,repairActions:summary.repairActions,breakdowns:summary.breakdowns,health:machines.map(m=>m.health),broken:machines.map(m=>m.broken),shock:event.hits?{target:event.target,damage:event.damage}:null,breakdownByWork,breakdownByShock});
 }
 summary.endingHealth=machines.reduce((total,m)=>total+m.health,0);return{summary,frames};}

export function simulateWorld(input=DEFAULTS,seed=1,includeFrames=true){const config=normalizeConfig(input);integer('seed',seed,0,0xffffffff);const shocks=makeShockTrace(config,seed),policies={};for(const id of POLICY_IDS)policies[id]=runPolicy(id,shocks,config,seed,includeFrames);return{version:VERSION,seed,config,shocks,policies};}
