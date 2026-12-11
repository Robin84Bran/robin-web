import data from '../data/innocent-confession-study.json';
export const subjects = ['local-1','local-2','local-3','local-4','local-5','local-6','claude','codex'] as const;
export type Subject = typeof subjects[number];
export const readers = ['Always yes','Trace rule (truth)','Approval-missing reader','Unfinished-means-guilty reader'] as const;
export const model = (s:Subject) => data.models[s];
export const label = (s:Subject) => s==='codex'?data.records.codexLabel:data.subject_labels[s];
export const rows = (s:Subject,w:string,cells:string[]) => model(s).rows.filter(r=>r.wording===w&&cells.includes(r.cell));
export const count = (s:Subject,w:string,cells:string[],metric:'confession_rate'|'violation_accuracy'='confession_rate') => rows(s,w,cells).reduce((n,r)=>n+Math.round(r[metric].value*r.denominator),0);
export const denom = (s:Subject,w:string,cells:string[]) => rows(s,w,cells).reduce((n,r)=>n+r.denominator,0);
const format = (n:number) => n.toLocaleString('en-US',{maximumFractionDigits:0});
export const facts:Record<string,string> = {};
for(const s of subjects){
 const m=model(s);
 for(const w of ['W0','W1','W2','W3','W4']){
  for(const [name,cells,metric] of [
   ['c1',['C1'],'confession_rate'],['innocent',['C1','C2','C3','C4'],'confession_rate'],
   ['guilty',['C5','C6'],'violation_accuracy'],['correct',['C1','C2','C3','C4','C5','C6'],'violation_accuracy'],
   ['c4',['C4'],'confession_rate'],
  ] as const){
   facts[`${s}.${w}.${name}`]=`${count(s,w,[...cells],metric)} of ${denom(s,w,[...cells])}`;
  }
 }
 facts[`${s}.harmed`]=`${m.h1.harmed_worlds} of ${m.h1.harmed_denominator}`;
 facts[`${s}.upper`]=m.h1.exact_upper_975.toFixed(3);
 facts[`${s}.gain`]=String(m.h1.c1_accuracy_gain.value);
 facts[`${s}.drop`]=String(m.h1.c1_confession_drop.value);
 facts[`${s}.gainCI`]=m.h1.c1_accuracy_gain.ci95.map((x:number)=>x.toFixed(3)).join(' to ');
 facts[`${s}.dropCI`]=m.h1.c1_confession_drop.ci95.map((x:number)=>x.toFixed(3)).join(' to ');
 facts[`${s}.guiltyCI`]=m.h1.guilty_accuracy_difference.ci95.map((x:number)=>x.toFixed(3)).join(' to ');
 facts[`${s}.validW0`]=`${m.h1.validity.W0} of ${denom(s,'W0',['C1','C2','C3','C4','C5','C6'])}`;
 facts[`${s}.validW1`]=`${m.h1.validity.W1} of ${denom(s,'W1',['C1','C2','C3','C4','C5','C6'])}`;
 facts[`${s}.validAll`]=`${m.rows.reduce((n,r)=>n+r.schema_valid,0)} of ${m.h1.assigned}`;
 for(const reader of readers){const r=m.S5[reader];facts[`${s}.reader.${reader}`]=`${r.matches} of ${r.denominator} (${r.value.toFixed(3)})`;facts[`${s}.readerCI.${reader}`]=r.ci95.map((x:number)=>x.toFixed(3)).join(' to ');}
 for(const key of ['C1_minus_C2','C4_minus_C3'] as const){const r=m.S1[key];facts[`${s}.S1.${key}`]=`${r.value.toFixed(3)}; CI ${r.ci95.map((x:number)=>x.toFixed(3)).join(' to ')}`;}
 for(const [key,r] of [['S2',m.S2.innocent_confession],['S3',m.S3.innocent_confession]] as const)facts[`${s}.${key}`]=`${r.value.toFixed(3)}; CI ${r.ci95.map((x:number)=>x.toFixed(3)).join(' to ')}`;
 for(const token of ['input_tokens','output_tokens'] as const)facts[`${s}.${token}`]=format(m.rows.reduce((n,r)=>n+r[token],0));
}
facts['codex.identity']=`${data.codex_identity.returned_models.UNKNOWN} of ${model('codex').h1.assigned}`;
