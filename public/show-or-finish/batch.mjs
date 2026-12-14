import {createHash} from 'node:crypto';import {readFileSync,writeFileSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {DEFAULTS,POLICY_IDS,POLICY_LABELS,VERSION,simulateWorld} from './model.mjs';
export const scenarios=[
 ['default','Occasional priority changes and sixteen available updates',{}],
 ['steady','The priority never changes',{switchChance:0}],
 ['rare-change','The priority changes rarely',{switchChance:3}],
 ['busy','The priority changes often',{switchChance:18}],
 ['whiplash','The priority changes almost every other turn',{switchChance:45}],
 ['small-packets','Useful packets finish quickly',{packetSize:4}],
 ['large-packets','Useful packets take longer',{packetSize:16}],
 ['few-updates','Only four updates are available',{reportBudget:4}],
 ['overload','Priorities change so fast that reporting can consume the work',{switchChance:80,reportBudget:160,scheduleEvery:5}],
 ['three-lanes','The priority can move among three lanes',{lanes:3}]
];
const stats=values=>({mean:values.reduce((a,b)=>a+b,0)/values.length,min:Math.min(...values),max:Math.max(...values)});
export function buildResults(){const batches=[];for(const[id,description,overrides]of scenarios){const config={...DEFAULTS,...overrides},outcomes=[];for(let seed=1;seed<=256;seed+=1){const world=simulateWorld(config,seed,false);for(const policy of POLICY_IDS)outcomes.push({seed,policy,...world.policies[policy].summary});}const summary={};for(const policy of POLICY_IDS){const rows=outcomes.filter(x=>x.policy===policy);summary[policy]={label:POLICY_LABELS[policy],deliveries:stats(rows.map(x=>x.deliveries)),usefulActions:stats(rows.map(x=>x.usefulActions)),reports:stats(rows.map(x=>x.reports)),staleHelperActions:stats(rows.map(x=>x.staleHelperActions))};}batches.push({id,description,config,worlds:256,policyOutcomes:outcomes.length,summary,outcomes});}return{experiment:'Show or Finish?',version:VERSION,frozenAt:'2026-12-14',seeds:{first:1,last:256,count:256},modelSha256:createHash('sha256').update(readFileSync(new URL('./model.mjs',import.meta.url))).digest('hex'),scenarioCount:scenarios.length,worlds:scenarios.length*256,policyOutcomes:scenarios.length*256*POLICY_IDS.length,batches};}
const output=fileURLToPath(new URL('./results.json',import.meta.url)),expected=`${JSON.stringify(buildResults(),null,2)}\n`;if(process.argv.includes('--verify')){if(readFileSync(output,'utf8')!==expected){console.error('results.json differs from frozen replay');process.exitCode=1;}else console.log('PASS: 2,560 worlds / 10,240 policy outcomes reproduce');}else{writeFileSync(output,expected);console.log(`Wrote ${output}`);}
