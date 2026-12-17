import {langs,names,tags,route,pad,assets,host,act,author,copy} from './copy.mjs'
import models, {relativeWidths} from './models.mjs'
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const fmt=(x,d=2)=>Number((Math.abs(x)<1e-9?0:x).toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
const a=(href,txt,attrs='')=>'<a href="'+esc(href)+'" '+attrs+'>'+esc(txt)+'</a>'
const cell=(x,tag)=>'<'+tag+'>'+esc(x)+'</'+tag+'>'
const table=(rows,headHtml=null)=>'<table><thead><tr>'+rows[0].map((h,i)=>i&&headHtml?'<th>'+headHtml(i-1,h)+'</th>':cell(h,'th').replaceAll('Blockchain.com','Block<wbr />chain.<wbr />com')).join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map((x,i)=>cell(x,i?'td':'th')).join('')+'</tr>').join('')+'</tbody></table>'
function specimen(key,heading,l,dict,ep,art){
 const m=models[key],c=copy[l],tr=s=>dict[s]?.[l]||s
 const val=(r,x)=>r.options?tr(r.options[x]):fmt(x,3)
 const samples=m.cases.map(v=>({v,out:m.fn(...v)}))
 const rows=[...m.inputs.map((r,i)=>[tr(r.name),...samples.map(({v})=>val(r,v[i]))]),...m.results.map((s,i)=>[tr(s),...samples.map(({out})=>fmt(out[i]))])]
 let panels=''
 const count=ep?2:3
 for(let i=0;i<samples.length;i+=count){
  const slice=samples.slice(i,i+count)
  panels+=table([[c.work,...slice.map((_,k)=>String.fromCharCode(65+i+k))],...rows.map(r=>[r[0],...r.slice(i+1,i+1+slice.length)])],ep?null:(j,h)=>esc(h)+' <button type="button" hidden data-case="'+(i+j)+'" aria-label="'+({en:'Use scenario',zh:'试算情境',ja:'この条件で試す'})[l]+' '+h+'">↗</button>')
 }
 if(key==='8-210'){
  const [p,q]=m.inputs
  panels=table([[tr(p.name)+' ↓ / '+tr(q.name)+' →',...q.options.map(tr)],...p.options.map((o,i)=>[tr(o),...q.options.map((_,j)=>m.fn(i,j).slice(0,2).join(' / '))])])+panels
 }
 const n=Number(key.split('-')[0]),def=m.inputs.map(r=>r.start),initial=m.fn(...def)
 const picks=m.picks?'<div class="vp-picks">'+m.picks.map(([s],i)=>'<button type="button" data-pick="'+i+'">'+esc(tr(s))+'</button>').join('')+'</div>':''
 let strip='',reading=''
 if(m.compare){
  const values=m.compare.values(def,initial),widths=relativeWidths(values)
  strip='<div class="vp-pair">'+m.compare.labels.map((s,i)=>'<div class="vp-mark">'+esc(tr(s))+' · <b>'+fmt(values[i])+'</b><div aria-hidden="true"><span class="'+(i?'vp-second':'vp-first')+'" style="width:'+widths[i]+'%"></span></div></div>').join('')+'</div>'
 }
 if(m.reading){
  const chosen=m.reading.select(def,initial)
  const texts=m.reading.texts.map(t=>tr(t))
  reading='<p class="vp-reading"'+(ep?'':' aria-live="polite" data-readings="'+esc(JSON.stringify(texts))+'"')+'>'+esc(texts[chosen])+'</p>'
 }
 const current=samples.findIndex(({v})=>v.every((x,i)=>x===def[i]))
 if(current===-1)throw new Error('No static example for '+key)
 const figNote=(art||strip||reading)?cell(({en:'Shown here · ',zh:'图示情境 · ',ja:'図の条件 · '})[l]+String.fromCharCode(65+current),'small'):''
 const form='<form hidden data-vp-model="'+key+'">'+m.inputs.map((r,i)=>{
  const id='slider-'+key+'-'+i
  const label=esc(tr(r.name))
  const bounds=' min="'+r.min+'" max="'+r.max+'" step="'+r.step+'" value="'+r.start+'"'
  const hint=r.options?'':fmt(r.min,3)+' … '+fmt(r.max,3)+' · '+({en:'Step ',zh:'每格 ',ja:'刻み '})[l]+fmt(r.step,3)
  const exact='<input aria-label="'+label+' · '+hint+'" type="number" required=""'+(r.min>=0?' inputmode="decimal"':'')+bounds+' />'
  const range='<input id="'+id+'" type="range"'+bounds+' />'
  const options=r.options?'<select id="'+id+'">'+r.options.map((v,j)=>'<option value="'+j+'"'+(j===r.start?' selected="selected"':'')+'>'+esc(tr(v))+'</option>').join('')+'</select>':''
  return '<div class="vp-input"><label for="'+id+'">'+label+'</label>'+(options||exact+'<small>'+hint+'</small>'+range)+'</div>'
 }).join('')+picks+strip+'<dl aria-live="polite">'+initial.map((v,j)=>'<div>'+cell(tr(m.results[j]),'dt')+cell(fmt(v),'dd')+'</div>').join('')+'</dl>'+reading+'<button type="reset">'+c.reset+'</button></form>'
 return '<section class="vp-model" id="m-'+key+'"><small>'+c.model+'</small><h3>'+esc(heading)+'</h3>'+cell(tr(m.note),'p')+(ep?figNote:'')+art+(ep?strip+reading+panels+a(host+route(l,n)+'#m-'+key,c.interactive+' ↗'):form+'<details><summary>'+c.work+'</summary><div class="vp-scroll" tabindex="0">'+panels+'</div></details>')+'</section>'
}
// The cinematics share a single set of JPEGs across languages.
// Keep the descriptions with the prose. The scene itself is the page turn.
const artworkLabels={
 en:['Portrait credits','Editorial drawing · AI','Pictures','Photographs are shown in monochrome and cropped for this edition. Each remains under the terms linked below. The story scenes and marked portraits are AI illustrations.','Photograph','Check the ticket','Hand the coat back?','Yes','One moment …'],
 zh:['肖像来源','AI 绘制肖像','插画','本版将照片裁切为黑白肖像。各图沿用所列许可。故事场景与注明的肖像由 AI 绘制。','照片','核对寄存券','这件大衣，能还给他吗？','还给他','等一下……'],
 ja:['肖像の出典','AIによる挿絵','挿絵','写真は本書のためにトリミングしてモノクロで掲載した。個々の利用条件を以下に示す。物語の情景と明記した肖像はAIによる挿絵。','写真','預かり札を確かめる','このコート、返していい？','返す','ちょっと待って']
}
const framePath=(name,ep,small=false)=>ep?'img/'+name+'.jpg':assets+(small?'thumbs/':'frames/')+name+'.jpg'
function scene(b,l,ep){
 const ref=framePath(b.frame,ep),label=b.alt[l]
 const img='<img src="'+ref+'" alt="'+esc(label)+'"'+(ep?'':' width="1280" height="640" decoding="async" loading="lazy"')+' />'
 return '<figure class="vp-scene" id="frame-'+b.frame+'">'+(ep?img:'<a href="'+ref+'" data-plate="" aria-label="'+esc(copy[l].open+' · '+label)+'">'+img+'<span aria-hidden="true">⤢</span></a>')+'</figure>'
}
const drawnLabel=(p,l)=>p.shadow?{en:'Silhouette · AI',zh:'AI 绘制剪影',ja:'AIによるシルエット'}[l]:artworkLabels[l][1]
function portraits(b,l,ep){
 const t=artworkLabels[l]
 return '<div class="vp-cast">'+b.people.map(p=>{
  const ref=framePath(p.key,ep),name=esc(p.name),label=p.drawing?drawnLabel(p,l):t[4]
  const img='<img alt="'+esc(p.name+' · '+label)+'" src="'+ref+'"'+(ep?'':' loading="lazy" decoding="async" width="360" height="432"')+' />'
  return '<figure class="vp-face">'+(ep?img:'<a data-plate="" href="'+ref+'" aria-label="'+esc(copy[l].open+' · '+p.name+' · '+label)+'">'+img+'</a>')+'<figcaption><b>'+name+'</b>'+cell(p.role[l],'span')+(p.drawing?cell(label,'small'):'')+'</figcaption></figure>'
 }).join('')+'</div>'
}
function acknowledgments(ch,l,ep){
 const [title,draw,pics,guide]=artworkLabels[l],people=ch.blocks.flatMap(b=>b.people||[])
 const credits=people.length?'<ul>'+people.map(p=>{
  if(p.drawing)return '<li>'+esc(p.name)+' · '+drawnLabel(p,l)+'</li>'
  const src=p.photo
  const rights=src.url?a(src.url,src.terms):esc(src.terms)
  return '<li>'+a(src.page,p.name)+' · '+esc(src.by)+' · '+rights+'</li>'
 }).join('')+'</ul>':''
 const details=cell(guide,'p')+credits
 return ep?'<section class="vp-attribution">'+cell(title,'h2')+details+'</section>':'<details class="vp-attribution"><summary>'+title+'</summary>'+details+'</details>'
}
function ticket(b,l,ep){
 const t=artworkLabels[l],answer=table(b[l].split('\n').map(s=>s.split('|').map(z=>z.trim())))
 const clue='<div class="vp-scroll"'+(ep?'':' tabindex="0"')+'>'+answer+'</div>'
 if(ep)return cell(t[6],'h3')+clue
 const replies={
  en:['A perfect fit. Now look at the number on the ticket.','Quite right to hesitate. Trace the second parcel back one step.'],
  zh:['大小正好。再看看牌上的号码。','先别忙。看看第二个包裹是从哪儿拆出来的。'],
  ja:['寸法はぴったりだ。では札の番号は？','用心深いね。二つ目の包みの出どころを見てほしい。']
 }[l]
 const buttons=replies.map((s,i)=>'<button type="button" aria-pressed="false" aria-controls="coat-receipts" data-answer="'+esc(s)+'">'+esc(t[i+7])+'</button>').join('')
 return '<section class="vp-choice vp-ticket" data-coat=""><small>'+t[6]+'</small><div hidden data-question="">'+buttons+'</div><details id="coat-receipts"><summary>'+t[5]+'</summary><p id="coat-reply" aria-live="polite"></p>'+clue+'</details></section>'
}
const atlasCopy={
 en:['A way back in','Illustrations','Experiments','Field notes','Illustrations, experiments and field notes','Choose a drawing to find it in the story.'],
 zh:['翻回来看看','插图','情境试算','林间手记','插图、情境试算与林间手记','点开一幅画，回到它在故事里出现的地方。'],
 ja:['もう一度、あの場面へ','挿絵と図解','試算','森の観察記','挿絵と図解、試算、森の観察記','一枚選ぶと、その絵の場面に戻れます。']
}
export const atlasTitle=l=>atlasCopy[l][4]
const pictureId=b=>'plate-'+b.art.slice(0,-4)
export function atlas(chs,l,ep=false){
 const t=atlasCopy[l]
 const groups=[[],[],[]]
 for(const ch of chs){
  const n=ch.episode,num=pad(n),path=ep?'c'+num+'.xhtml':route(l,n)
  let i=0
  for(const b of ch.blocks){
   if(b.frame){
    const thumbnail=ep?'':'<img alt="" loading="lazy" decoding="async" src="'+framePath(b.frame,false,true)+'" width="320" height="160" />'
    groups[0].push('<a href="'+path+'#frame-'+b.frame+'">'+thumbnail+'<small>'+num+' · '+pad(++i)+'</small> '+cell(b.alt[l],'span')+'</a>')
   }
   if(b.art){
    const thumbnail=ep?'':'<img alt="" loading="lazy" decoding="async" src="'+assets+l+'/'+b.art+'" width="'+b.dim[0]+'" height="'+b.dim[1]+'" />'
    const badge='<small>'+num+' · '+pad(++i)+'</small> '
    groups[0].push('<a href="'+path+'#'+pictureId(b)+'">'+thumbnail+badge+cell(b.alt[l],'span')+'</a>')
   }
   if(b.kind==='model'||b.kind==='field'){
    const field=b.kind==='field',anchor=field?'field':'m-'+n+'-'+b.id
    const title=field?b[l].split('\n')[0]:b[l]
    groups[field?2:1].push('<a href="'+path+'#'+anchor+'"><small>'+num+'</small> '+cell(title,'span')+'</a>')
   }
  }
 }
 const sections=groups.map((links,j)=>{
  const name=t[j+1]+' · '+links.length
  if(ep)return '<section id="idx'+j+'">'+cell(name,'h2')+'<ul>'+links.map(x=>'<li>'+x+'</li>').join('')+'</ul></section>'
  return '<details><summary>'+name+'</summary>'+(j===0?cell(t[5],'p'):'')+'<div class="vp-'+(j?'entries':'gallery')+'">'+links.join('')+'</div></details>'
 }).join('')
 if(ep){
  const shortcuts=groups.map((_,i)=>a('#idx'+i,t[i+1])).join(' · ')
  return '<h1>'+t[4]+'</h1><p>'+shortcuts+'</p>'+sections
 }
 return '<section class="vp-atlas" id="atlas"><h2>'+t[0]+'</h2>'+sections+'</section>'
}
function picture(b,l,ep){
 if(!b.art)return ''
 const c=copy[l],src=ep?'img/'+b.art.replace('.svg','.png'):assets+l+'/'+b.art
 const label=(b.legend?.[l]||[]).join(' · '),alt=b.alt?.[l]||(label||b[l]||c.plate).split('\n')[0].slice(0,240)
 const img='<img alt="'+esc(alt)+'" src="'+src+'"'+(ep?'':' loading="lazy" decoding="async" width="'+b.dim[0]+'" height="'+b.dim[1]+'"')+' />'
 if(ep)return '<div class="vp-art" id="'+pictureId(b)+'">'+img+'</div>'
 return '<div class="vp-art" id="'+pictureId(b)+'"><a data-plate="" href="'+src+'" aria-label="'+esc(c.open+' · '+alt)+'">'+img+'<span aria-hidden="true">⤢</span></a>'+(label?'<details><summary>'+c.labels+'</summary>'+cell(label,'p')+'</details>':'')+'</div>'
}
function decode(b,l,ep){
 const [name,label,advance]={
  en:['Read the 69 bytes','Letter or space','Last letter'],
  zh:['读一读这 69 个字节','字符位置','读到最后'],
  ja:['69バイトを読んでみる','文字の位置','最後の一文字へ']
 }[l]
 const sample='54 → T　68 → h　65 → e'
 if(ep)return '<p class="vp-bytes" lang="en">'+sample+'</p>'
 return '<details hidden class="vp-decode" data-bytes="'+b.bytes+'"><summary>'+name+'</summary><p class="vp-bytes" lang="en">'+sample+'</p><div lang="en" class="vp-message" dir="ltr"></div><div><label>'+label+'<input type="range" min="1" max="69" value="3" /></label><button type="button">'+advance+'</button></div><output aria-live="polite"></output></details>'
}
function graphic(b,l,ep,n,seq){
 const lines=b[l].split('\n'),original=b.en.split('\n')
 const values=new Map(b.series||[]),paired=new Map(b.paired||[])
 const all=[...values.values(),...paired.values()]
 const max=Math.max(b.scale||1e-12,...all.map(Math.abs))
 const diverging=all.some(v=>v<0)&&all.some(v=>v>0)
 const key=b.barLabels?.[l]|| (b.seriesKey?lines.slice(b.seriesKey,b.seriesKey+2):null)
 function bar(val,second=false){
  const pct=Math.round(Math.abs(val)/max*1000)/10/(diverging?2:1)
  const offset=diverging?(val<0?50-pct:50):0
  return '<div aria-hidden="true" class="vp-track'+(diverging?' vp-diverge':'')+'"><span class="'+(second?'vp-second':val<0?'vp-loss':'vp-first')+'" style="width:'+pct+'%'+(offset?';margin-left:'+offset+'%':'')+'"></span></div>'
 }
 function label(i){
  const s=lines[i]
  if(b.splitBar&&i===b.splitBar[0]){
   const [,left,right]=b.splitBar
   return cell(s,'p')+'<div class="vp-stack" aria-hidden="true"><span style="width:'+(100*left/(left+right)).toFixed(2)+'%"></span></div>'
  }
  if(b.joinLabels&&values.has(i+1))return ''
  if(values.has(i)){
   const name=b.joinLabels?lines[i-1]+' · '+s:s
   return '<div class="vp-mark">'+esc(name)+bar(values.get(i))+(paired.has(i)?bar(paired.get(i),true):'')+'</div>'
  }
  if(key&&(i===values.keys().next().value-1)){
   return (b.seriesKey?'':cell(s,'p'))+'<p class="vp-key">'+key.map((t,j)=>'<span class="vp-key'+j+'">'+esc(t)+'</span>').join(' ')+'</p>'
  }
  if(i===b.seriesKey)return ''
  if(b.redaction&&i===1)return '<p class="vp-blackout">'+esc(s)+'</p>'
  const numeric=/^(?:[−≈+<>£$€฿¥0-9⅔]|HK\$)/.test(original[i])&&original[i].length<26
  const foot=i===lines.length-1&&(original[i].length>75||/^Source|^Based on|^Conceptual |^Illustrative /.test(original[i]))
  return '<p'+(numeric?' class="vp-num"':foot?' class="vp-foot"':'')+'>'+esc(s)+'</p>'
 }
 const art=picture(b,l,ep)
 const first=b.groups?.[0]??lines.length
 let text=(first?'<h3'+(original[0].toUpperCase()===original[0]?' class="vp-caps"':'')+'>'+esc(lines[0])+'</h3>':'')+art
 for(let i=1;i<first;i++)text+=label(i)
 if(b.bytes)text+=decode(b,l,ep)
 if(b.groups){
  const from=b.parts?.start||0
  function stacked(){
   const {total,segments}=b.parts
   // Round the boundaries, so adjacent segments always meet and never overrun the strip.
   let end=0,sum=0
   const strip=segments.map((v,j)=>{
    sum+=v
    const width=Math.round(1000*sum/total)-end
    end+=width
    return '<span class="vp-piece'+j+'" style="width:'+width/10+'%"></span>'
   }).join('')
   return '<div class="vp-strip" aria-hidden="true">'+strip+'</div>'
  }
  text+='<div class="vp-'+b.layout+'">'
  for(let g=0;g<b.groups.length-1;g++){
   if(b.parts&&g===from)text+=stacked()
   const start=b.groups[g],end=b.groups[g+1]
   let row=lines.slice(start,end).map(esc)
   let part=''
   if(b.layout==='steps')part='<b>'+row.shift()+'</b> '
   if(b.layout==='ledger'){
    const amount=row.pop()
    const idx=g-from
    const swatch=b.parts&&idx>=0&&idx<b.parts.segments.length?'<i aria-hidden="true" class="vp-piece'+idx+'"></i>':''
    part+='<span>'+swatch+row.join('<br />')+'</span><strong>'+amount+'</strong>'
    if(values.has(end-1))part+='<div class="vp-mark vp-ledgerbar">'+bar(values.get(end-1))+'</div>'
   }else if(b.layout==='cushion'){
    part+='<strong>'+row.shift()+'</strong><p>'+row[0]+' · '+row[1]+'</p><div class="vp-stack" aria-hidden="true"><span style="width:'+(g?95:80)+'%"></span></div>'
   }else{
    part+='<strong>'+row.shift()+'</strong>'+row.map((t,j)=>values.has(start+1+j)?label(start+1+j):'<p>'+t+'</p>').join('')
   }
   text+='<div class="vp-unit">'+part+'</div>'
  }
  text+='</div>'
  for(let i=b.groups.at(-1);i<lines.length;i++)text+=label(i)
 }
 return '<figure class="vp-figure" id="f-'+n+'-'+seq+'"><figcaption>'+copy[l].plate+' '+n+'.'+seq+'</figcaption>'+text+'</figure>'
}
const tails=[0,2,2,1,3,2,2,2,2,3,3,2,3,3,2,2,2,3,2]
function notes(b,n,l,ep){
 const lines=b[l].split('\n'),closing=lines.splice(-tails[n]),title=lines.shift()
 return '<section class="vp-field" id="field"><small>'+copy[l].notes+' / '+pad(n)+'</small><h2>'+esc(title)+'</h2>'+picture(b,l,ep)+'<dl>'+lines.map((s,i)=>cell(s,i%2?'dd':'dt')).join('')+'</dl><blockquote>'+closing.map(esc).join('<br />')+'</blockquote></section>'
}
function trail(ch,l){
 // A single invitation to the archives. Keep edition references in manuscript order.
 const line=ch.trace[l],parts=[]
 let start=0
 for(const m of line.matchAll(/\[([^\]]+)\]\[(\d+)\]/g)){
  const [url]=ch.refs[Number(m[2])-1]
  parts.push(esc(line.slice(start,m.index)),a(url,m[1]))
  start=m.index+m[0].length
 }
 parts.push(esc(line.slice(start)))
 return '<p class="vp-trace">'+parts.join('')+'</p>'
}
export function body(ch,l,dict,ep=false){
 const c=copy[l],n=ch.episode
 let seq=0,mid='',reveal=''
 for(const b of ch.blocks.slice(2)){
  const t=b[l],x=esc(t),key=n+'-'+b.id
  switch(b.kind){
   case 'scene':mid+=scene(b,l,ep);break
   case 'cast':mid+=portraits(b,l,ep);break
   case 'letter':{
    const by={en:'Teddy to Robin',zh:'Teddy 写给 Robin',ja:'TeddyからRobinへ'}[l]
    mid+='<section class="vp-letter" id="letter">'+cell(by,'small')+t.split('\n').map(s=>cell(s,'p')).join('')+'</section>'
    break
   }
   case 'p':mid+=cell(t,'p');break
   case 'h':mid+='<h2 id="s'+b.id+'">'+x+'</h2>';break
   case 'caption':mid+='<p class="vp-caption">'+x+'</p>';break
   case 'quote':mid+='<blockquote><p>'+x.replaceAll('\n','<br />')+'</p></blockquote>';break
   case 'equation':mid+='<p class="vp-eq">'+x+'</p>';break
   case 'list':mid+='<ul>'+t.split('\n').map(s=>cell(s,'li')).join('')+'</ul>';break
   case 'decision':{
    const [stamp,q,...rest]=t.split('\n'),choices=rest.slice(0,3)
    const options=choices.map((s,i)=>'<button type="button" aria-pressed="false" data-keep="'+[0,50,100][i]+'">'+esc(s)+'</button>').join('')
    mid+='<section class="vp-choice" id="thursday">'+cell(stamp,'small')+cell(q,'p')+cell(choices.join(' · '),'p')
    if(ep)mid+=cell(rest[3]+' →','small')
    else{
     mid+='<div hidden data-decision="">'+options+'</div><p aria-live="polite" data-finish="'+esc(rest[4])+'"></p>'
     reveal=rest[3]
    }
    mid+='</section>'
    break
   }
   case 'figure':{
    const g=graphic(b,l,ep,n,++seq)
    mid+=reveal?'<details class="vp-outcome"><summary>'+esc(reveal)+'</summary>'+g+'</details>':g
    reveal='';break
   }
   case 'table':if(b.ticket){mid+=ticket(b,l,ep);break}
    mid+='<div class="vp-scroll"'+(ep?'':' tabindex="0"')+'>'+table(t.split('\n').map(s=>s.split('|').map(z=>z.trim())))+'</div>';break
   case 'model':mid+=specimen(key,t,l,dict,ep,picture(b,l,ep));break
   case 'field':mid+=notes(b,n,l,ep);break
   case 'tail':mid+='<div class="vp-tail">'+picture(b,l,ep)+'</div>';break
   default:throw new Error(key)
  }
 }
 mid+=acknowledgments(ch,l,ep)
 if(ch.refs?.length){
  const refs=trail(ch,l)+'<ol>'+ch.refs.map(([url,s])=>'<li>'+a(url,s,'lang="en"')+'</li>').join('')+'</ol>'
  mid+=ep?'<section class="vp-refs">'+cell(c.sources,'h2')+refs+'</section>':'<details class="vp-refs" id="sources"><summary>'+c.sources+' · '+ch.refs.length+'</summary>'+refs+'</details>'
 }
 return mid
}
export function contents(chs,l,ep=false,illustrated=false){
 const c=copy[l]
 return c.acts.map((s,i)=>'<section>'+cell(s,'h2')+'<ol>'+chs.filter(ch=>act(ch.episode)===i).map(ch=>{
  const n=ch.episode
  const frame=illustrated&&ch.blocks.find(b=>b.frame)
  const still=frame?'<img class="vp-still" alt="" src="'+framePath(frame.frame,false,true)+'" width="320" height="160" loading="lazy" decoding="async" />':''
  return '<li><a href="'+(ep?'c'+pad(n)+'.xhtml':route(l,n))+'"><small>'+pad(n)+'</small><span>'+esc(ch.blocks[0][l])+'</span>'+still+'</a></li>'
 }).join('')+'</ol></section>').join('')
}
export function render(chs,l,n,dict){
 const c=copy[l],ch=chs[n],title=ch?ch.blocks[0][l]:c.title
 const step=(m,label)=>m>=0&&m<chs.length?'<a href="'+route(l,m)+'"><small>'+label+' · '+pad(m)+'</small>'+esc(chs[m].blocks[0][l])+'</a>':a(route(l),c.end)
 const languages=langs.map((v,i)=>a(route(v,n),names[i],'hreflang="'+tags[i]+'" lang="'+tags[i]+'"'+(v===l?' aria-current="page"':''))).join('')
 const bar='<nav class="vp-top"><a href="/asymmetry/">← Asymmetry</a><div>'+languages+'</div></nav>'
 const dl='<a class="vp-download" href="'+assets+'Visible-Prey-'+l+'.epub" download="">'+c.epub+' ↓</a>'
 const links='<details class="vp-index"><summary>'+c.toc+'</summary><div>'+contents(chs,l)+'</div></details>'
 const parts=ch?.blocks.filter(b=>b.kind==='h')||[]
 const more=ch?ch.blocks.filter(b=>b.kind==='model').map(b=>a('#m-'+n+'-'+b.id,c.model+' · '+b[l])).join('')+(n?a('#field',c.notes):'')+a('#sources',c.sources):''
 const settings='<div class="vp-bar">'+links+'<a href="'+route(l)+'">'+c.title+'</a><div><button data-size="-1" aria-label="'+c.smaller+'">A−</button><button data-size="1" aria-label="'+c.larger+'">A+</button></div></div>'
 const header='<header><small>'+c.acts[act(n)]+' · '+pad(n)+'</small>'+cell(title,'h1')+cell(ch?.blocks[1][l]||'','p')+'</header>'
 const toc=parts.length?'<details class="vp-sections"><summary>'+c.toc2+'</summary>'+parts.map(b=>a('#s'+b.id,b[l])).join('')+'<div class="vp-jump">'+more+'</div></details>':''
 const home='<div class="vp-home"><div><small>'+c.provenance+'</small>'+cell(title,'h1')+'<p class="vp-sub">'+c.sub+'</p><p class="vp-hook">'+c.lead+'</p><p>'+esc(author)+'<br /><small>'+c.by+'</small></p><div class="vp-actions"><a class="vp-start" href="'+route(l,0)+'">'+c.start+' →</a>'+dl+'</div><a hidden data-resume="" href="'+route(l,0)+'">'+c.resume+' → </a></div><img src="'+assets+'cover-'+l+'.jpg" width="1600" height="2560" alt="'+esc(c.coverAlt||c.title)+'" /></div>'
 const about='<section class="vp-about"><h2>'+c.book+'</h2>'+cell(c.credit,'p')+cell(c.guide,'p')+'</section>'
 const end=ch?.episode===18&&c.endAlt?'<div class="vp-endpage"><a data-plate="" href="'+assets+'end-'+l+'.jpg" aria-label="'+esc(c.open+' · '+c.endTitle)+'"><img src="'+assets+'end-'+l+'.jpg" width="1600" height="2560" loading="lazy" decoding="async" alt="'+esc(c.endAlt)+'" /></a></div>':''
 const page=ch?'<div class="vp-progress" aria-hidden="true"></div>'+settings+'<article data-chapter="'+n+'">'+header+toc+'<div class="vp-text">'+body(ch,l,dict)+'</div></article>'+end+'<nav class="vp-next">'+step(n-1,'← '+c.back)+step(n+1,c.next+' →')+'</nav><aside>'+esc(author)+' · '+c.by+' '+dl+'</aside><dialog aria-label="'+c.plate+'"><button autofocus="">'+c.close+' ×</button><div></div></dialog>':home+'<nav class="vp-contents" aria-label="'+c.toc+'"><h2>'+c.toc+'</h2>'+contents(chs,l,false,true)+'</nav>'+atlas(chs,l)+about
 return '<div class="vp" data-lang="'+l+'" data-root="'+route(l)+'">'+bar+page+'</div>'
}
