export const VERSION='1.0.0';
export const POLICY_IDS=Object.freeze(['finish','schedule','change','random']);
export const POLICY_LABELS=Object.freeze({finish:'Finish, then tell',schedule:'Update on schedule',change:'Update when it changes',random:'Update at random'});
export const DEFAULTS=Object.freeze({ticks:160,lanes:2,switchChance:8,packetSize:8,reportBudget:16,scheduleEvery:10});

function integer(name,value,min,max){if(!Number.isInteger(value)||value<min||value>max)throw new RangeError(`${name} must be an integer from ${min} to ${max}`);return value;}
export function normalizeConfig(input={}){const c={...DEFAULTS,...input};integer('ticks',c.ticks,40,2000);integer('lanes',c.lanes,2,8);integer('switchChance',c.switchChance,0,100);integer('packetSize',c.packetSize,2,100);integer('reportBudget',c.reportBudget,0,c.ticks);integer('scheduleEvery',c.scheduleEvery,2,100);return c;}
function mix32(value){let x=value>>>0;x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return(x^x>>>16)>>>0;}
function saltHash(text){let x=2166136261;for(const char of text)x=Math.imul(x^char.charCodeAt(0),16777619);return x>>>0;}
export function draw(seed,tick,index,salt){return mix32((seed>>>0)^Math.imul(tick+1,0x9e3779b1)^Math.imul(index+17,0x85ebca6b)^saltHash(salt))/0x100000000;}

export function makePriorityTrace(input=DEFAULTS,seed=1){const c=normalizeConfig(input);integer('seed',seed,0,0xffffffff);let priority=Math.floor(draw(seed,0,0,'initial-priority')*c.lanes);return Array.from({length:c.ticks},(_,tick)=>{const changed=tick>0&&draw(seed,tick,1,'priority-change')*100<c.switchChance;if(changed){const offset=1+Math.floor(draw(seed,tick,2,'priority-target')*(c.lanes-1));priority=(priority+offset)%c.lanes;}return{tick,priority,changed};});}

function randomReportTurns(c,seed){return new Set(Array.from({length:c.ticks},(_,tick)=>({tick,rank:draw(seed,tick,9,'random-report')})).sort((a,b)=>a.rank-b.rank||a.tick-b.tick).slice(0,c.reportBudget).map(x=>x.tick));}
function shouldReport(policy,event,state,c,randomTurns){if(state.reports>=c.reportBudget)return false;if(policy==='finish')return state.finishedSinceReport;if(policy==='schedule')return(event.tick+1)%c.scheduleEvery===0;if(policy==='change')return event.changed;if(policy==='random')return randomTurns.has(event.tick);return false;}
function addUseful(state,lane,c,source){state.usefulActions+=1;state.progress[lane]+=1;if(source==='worker')state.workerUseful+=1;else state.helperUseful+=1;while(state.progress[lane]>=c.packetSize){state.progress[lane]-=c.packetSize;state.deliveries+=1;state.finishedSinceReport=true;}}

function runPolicy(policy,trace,c,seed,includeFrames){const state={knownPriority:trace[0].priority,reports:0,usefulActions:0,workerUseful:0,helperUseful:0,staleHelperActions:0,deliveries:0,finishedSinceReport:false,progress:Array(c.lanes).fill(0)};const frames=[],randomTurns=randomReportTurns(c,seed);
 for(const event of trace){const report=shouldReport(policy,event,state,c,randomTurns);if(report){state.reports+=1;state.knownPriority=event.priority;state.finishedSinceReport=false;}else addUseful(state,event.priority,c,'worker');if(state.knownPriority===event.priority)addUseful(state,event.priority,c,'helper');else state.staleHelperActions+=1;if(includeFrames)frames.push({tick:event.tick,priority:event.priority,changed:event.changed,action:report?'report':'work',knownPriority:state.knownPriority,reports:state.reports,usefulActions:state.usefulActions,deliveries:state.deliveries,staleHelperActions:state.staleHelperActions,progress:[...state.progress]});}
 const summary={ticks:c.ticks,actionCapacity:c.ticks*2,reports:state.reports,workerActions:c.ticks-state.reports,helperActions:c.ticks,usefulActions:state.usefulActions,workerUseful:state.workerUseful,helperUseful:state.helperUseful,staleHelperActions:state.staleHelperActions,deliveries:state.deliveries,unfinishedUsefulUnits:state.progress.reduce((a,b)=>a+b,0)};return{summary,frames};}

export function simulateWorld(input=DEFAULTS,seed=1,includeFrames=true){const config=normalizeConfig(input);integer('seed',seed,0,0xffffffff);const priorities=makePriorityTrace(config,seed),policies={};for(const id of POLICY_IDS)policies[id]=runPolicy(id,priorities,config,seed,includeFrames);return{version:VERSION,seed,config,priorities,policies};}
