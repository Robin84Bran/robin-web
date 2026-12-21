import{createHash}from'node:crypto';import{readFile,writeFile}from'node:fs/promises';import{fileURLToPath}from'node:url';import{DEFAULTS,POLICY_IDS,POLICY_LABELS,VERSION,simulateWorld}from'./model.mjs';
const here=new URL('.',import.meta.url),out=new URL('results.json',here),verify=process.argv.includes('--verify');
export const SCENARIOS=Object.freeze([
 {id:'default',description:'Twelve items, three checks and occasional surprises',config:{...DEFAULTS}},
 {id:'no-surprises',description:'Visible risk is the only defect pattern',config:{...DEFAULTS,surpriseChance:0}},
 {id:'rare-surprises',description:'Surprises appear on three percent of items',config:{...DEFAULTS,surpriseChance:3}},
 {id:'many-surprises',description:'Surprises appear on fifteen percent of items',config:{...DEFAULTS,surpriseChance:15}},
 {id:'weak-signal',description:'The visible list only partly tracks underlying risk',config:{...DEFAULTS,signalAccuracy:35}},
 {id:'blind-list',description:'The visible list is independent of underlying risk',config:{...DEFAULTS,signalAccuracy:0}},
 {id:'larger-budget',description:'Five of twelve items can be inspected',config:{...DEFAULTS,budget:5}},
 {id:'one-check',description:'Only one of twelve items can be inspected',config:{...DEFAULTS,budget:1}},
 {id:'bigger-queue',description:'Three checks must cover twenty-four items',config:{...DEFAULTS,items:24}},
 {id:'costly-surprises',description:'A surprise costs sixteen units instead of eight',config:{...DEFAULTS,surpriseLoss:16}}
]);
const round=n=>Number(n.toFixed(6));
async function build(){const model=await readFile(new URL('model.mjs',here));const batches=[];
 for(const scenario of SCENARIOS){const outcomes=[],totals=Object.fromEntries(POLICY_IDS.map(id=>[id,{caughtLoss:0,escapedLoss:0,totalLoss:0,caughtDefects:0,totalDefects:0,leads:0}]));
  for(let seed=1;seed<=512;seed++){const world=simulateWorld(scenario.config,seed),best=Math.min(...POLICY_IDS.map(id=>world.policies[id].escapedLoss)),policies={};for(const id of POLICY_IDS){const p=world.policies[id],t=totals[id];for(const k of['caughtLoss','escapedLoss','totalLoss','caughtDefects','totalDefects'])t[k]+=p[k];if(p.escapedLoss===best)t.leads+=1;policies[id]={inspected:p.inspected,caughtLoss:p.caughtLoss,escapedLoss:p.escapedLoss,caughtDefects:p.caughtDefects,totalDefects:p.totalDefects};}outcomes.push({seed,totalLoss:world.policies.risk.totalLoss,policies});}
  const summary=Object.fromEntries(POLICY_IDS.map(id=>{const t=totals[id];return[id,{label:POLICY_LABELS[id],meanCaughtLoss:round(t.caughtLoss/512),meanEscapedLoss:round(t.escapedLoss/512),caughtLossShare:round(t.totalLoss?t.caughtLoss/t.totalLoss:1),meanCaughtDefects:round(t.caughtDefects/512),leadSeeds:t.leads}];}));
  batches.push({...scenario,summary,outcomes});
 }
 return{experiment:'Where Should the Last Check Go?',version:VERSION,frozenAt:'2026-12-21',seeds:{first:1,last:512,count:512},modelSha256:createHash('sha256').update(model).digest('hex'),scenarioCount:SCENARIOS.length,worlds:SCENARIOS.length*512,policyOutcomes:SCENARIOS.length*512*POLICY_IDS.length,batches};}
const generated=await build(),text=JSON.stringify(generated,null,2)+'\n';if(verify){const current=await readFile(out,'utf8');if(current!==text)throw Error('results.json does not match the frozen model and scenarios');console.log(`Verified ${generated.worlds} matched worlds and ${generated.policyOutcomes} policy outcomes.`);}else{await writeFile(out,text);console.log(`Wrote ${fileURLToPath(out)} with ${generated.worlds} matched worlds.`);}

