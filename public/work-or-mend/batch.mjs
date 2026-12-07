import {createHash} from 'node:crypto';import {readFileSync,writeFileSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {DEFAULTS,POLICY_IDS,POLICY_LABELS,VERSION,simulateWorld} from './model.mjs';
export const scenarios=[
 ['default','Moderate wear, occasional shocks and two-turn emergency repairs',{}],
 ['quiet','Very light wear and no shocks',{workWear:1,shockChance:0}],
 ['shock-heavy','Frequent shocks',{shockChance:30}],
 ['wear-heavy','Each delivery consumes more health',{workWear:18}],
 ['quick-emergency','A breakdown takes one repair action',{emergencyRepairTicks:1}],
 ['slow-emergency','A breakdown takes four repair actions',{emergencyRepairTicks:4}],
 ['strong-repair','Each repair restores more health',{repairGain:70}],
 ['sparse-service','Scheduled care happens every ten turns',{serviceEvery:10}],
 ['early-guard','The reserve policy mends at higher health',{guardThreshold:55}],
 ['small-shocks','Shocks are frequent but shallow',{shockChance:24,shockDamage:12}]
];
const stats=values=>({mean:values.reduce((a,b)=>a+b,0)/values.length,min:Math.min(...values),max:Math.max(...values)});
export function buildResults(){const batches=[];for(const[id,description,overrides]of scenarios){const config={...DEFAULTS,...overrides},outcomes=[];for(let seed=1;seed<=256;seed+=1){const world=simulateWorld(config,seed,false);for(const policy of POLICY_IDS)outcomes.push({seed,policy,...world.policies[policy].summary});}const summary={};for(const policy of POLICY_IDS){const rows=outcomes.filter(x=>x.policy===policy);summary[policy]={label:POLICY_LABELS[policy],deliveries:stats(rows.map(x=>x.deliveries)),repairActions:stats(rows.map(x=>x.repairActions)),emergencyRepairActions:stats(rows.map(x=>x.emergencyRepairActions)),breakdowns:stats(rows.map(x=>x.breakdowns)),endingHealth:stats(rows.map(x=>x.endingHealth))};}batches.push({id,description,config,worlds:256,policyOutcomes:outcomes.length,summary,outcomes});}return{experiment:'Work or Mend?',version:VERSION,frozenAt:'2026-12-07',seeds:{first:1,last:256,count:256},modelSha256:createHash('sha256').update(readFileSync(new URL('./model.mjs',import.meta.url))).digest('hex'),scenarioCount:scenarios.length,worlds:scenarios.length*256,policyOutcomes:scenarios.length*256*POLICY_IDS.length,batches};}
const output=fileURLToPath(new URL('./results.json',import.meta.url)),expected=`${JSON.stringify(buildResults(),null,2)}\n`;if(process.argv.includes('--verify')){if(readFileSync(output,'utf8')!==expected){console.error('results.json differs from frozen replay');process.exitCode=1;}else console.log('PASS: 2,560 worlds / 10,240 policy outcomes reproduce');}else{writeFileSync(output,expected);console.log(`Wrote ${output}`);}
