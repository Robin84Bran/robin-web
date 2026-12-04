export const VERSION='1.0.0';
export const POLICY_IDS=Object.freeze(['expert','scouts','challenge','random']);
export const POLICY_LABELS=Object.freeze({expert:'Repeat one expert',scouts:'Ask independent scouts',challenge:'Expert plus challenge',random:'Ignore the clues'});
export const DEFAULTS=Object.freeze({rounds:400,expertError:12,scoutError:28,challengeThreshold:3});

function integer(name,value,min,max){if(!Number.isInteger(value)||value<min||value>max)throw new RangeError(`${name} must be an integer from ${min} to ${max}`);return value;}
export function normalizeConfig(input={}){const c={...DEFAULTS,...input};integer('rounds',c.rounds,40,2000);integer('expertError',c.expertError,0,50);integer('scoutError',c.scoutError,0,50);integer('challengeThreshold',c.challengeThreshold,1,4);return c;}
function mix32(value){let x=value>>>0;x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return(x^x>>>16)>>>0;}
function saltHash(text){let x=2166136261;for(const char of text)x=Math.imul(x^char.charCodeAt(0),16777619);return x>>>0;}
export function draw(seed,round,index,salt){return mix32((seed>>>0)^Math.imul(round+1,0x9e3779b1)^Math.imul(index+17,0x85ebca6b)^saltHash(salt))/0x100000000;}

export function makeEvidenceTrace(input=DEFAULTS,seed=1){
 const c=normalizeConfig(input);integer('seed',seed,0,0xffffffff);const trace=[];
 for(let round=0;round<c.rounds;round+=1){
  const truth=draw(seed,round,0,'truth')<.5?0:1;
  const expert=draw(seed,round,1,'expert')*100<c.expertError?1-truth:truth;
  const scouts=Array.from({length:5},(_,index)=>draw(seed,round,index+2,'scout')*100<c.scoutError?1-truth:truth);
  trace.push({round,truth,expert,scouts});
 }
 return trace;
}

function vote(values){const ones=values.reduce((n,value)=>n+value,0);return ones>values.length/2?1:0;}
function decide(policy,row,c,seed){
 if(policy==='expert')return{answer:row.expert,overrode:false};
 if(policy==='scouts')return{answer:vote(row.scouts),overrode:false};
 if(policy==='challenge'){
  const disagree=row.scouts.slice(0,4).filter(value=>value!==row.expert).length;
  return{answer:disagree>=c.challengeThreshold?1-row.expert:row.expert,overrode:disagree>=c.challengeThreshold};
 }
 return{answer:draw(seed,row.round,9,'random-answer')<.5?0:1,overrode:false};
}

function runPolicy(policy,trace,c,seed,includeFrames){
 const summary={rounds:c.rounds,observationActions:c.rounds*5,correct:0,incorrect:0,expertWrong:0,overrides:0,helpfulOverrides:0,harmfulOverrides:0,accuracy:0};const frames=[];
 for(const row of trace){
  const decision=decide(policy,row,c,seed),correct=decision.answer===row.truth;summary.correct+=correct?1:0;summary.incorrect+=correct?0:1;summary.expertWrong+=row.expert===row.truth?0:1;
  if(decision.overrode){summary.overrides+=1;if(correct)summary.helpfulOverrides+=1;else summary.harmfulOverrides+=1;}
  if(includeFrames)frames.push({round:row.round,truth:row.truth,expert:row.expert,scouts:row.scouts,answer:decision.answer,correct,cumulativeCorrect:summary.correct,cumulativeAccuracy:summary.correct/(row.round+1),overrode:decision.overrode});
 }
 summary.accuracy=summary.correct/c.rounds;return{summary,frames};
}

export function simulateWorld(input=DEFAULTS,seed=1,includeFrames=true){const config=normalizeConfig(input);integer('seed',seed,0,0xffffffff);const evidence=makeEvidenceTrace(config,seed),policies={};for(const id of POLICY_IDS)policies[id]=runPolicy(id,evidence,config,seed,includeFrames);return{version:VERSION,seed,config,evidence,policies};}
