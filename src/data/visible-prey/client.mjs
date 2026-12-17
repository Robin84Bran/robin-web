import {liveChart} from './live.mjs'
import models, {relativeWidths} from './models.mjs'
const root=document.querySelector('.vp')
const format=(x,d=2)=>Number((Math.abs(x)<1e-9?0:x).toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
for(const form of root.querySelectorAll('[data-vp-model]')){
 let plot=null
 const model=models[form.dataset.vpModel]
 const inputs=[...form.querySelectorAll('input[type=range],select')]
 const caption=form.querySelector('[data-readings]')
 const readings=caption?JSON.parse(caption.dataset.readings):[]
 const marks=form.querySelectorAll('.vp-pair .vp-mark')
 const setValues=xs=>{xs.forEach((x,i)=>inputs[i].value=x);update()}
 for(const b of form.querySelectorAll('[data-pick]')){
  b.addEventListener('click',()=>{
   const choose=model.picks[Number(b.dataset.pick)][1]
   setValues(choose(inputs.map(el=>Number(el.value))))
  })
 }
 for(const range of inputs){
  const field=range.parentElement.querySelector('input[type=number]')
  if(!field)continue
  field.addEventListener('input',()=>{
   if(field.validity.valid){range.value=field.value;update(field)}
  })
  field.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key==='Escape'){
    e.preventDefault()
    if(e.key==='Enter'&&!field.reportValidity())return
    field.blur()
   }
  })
  field.addEventListener('blur',()=>{field.value=range.value})
 }
 function update(typing){
  const xs=inputs.map(input=>{
   const out=input.parentElement.querySelector('input[type=number]')
   if(out&&out!==typing)out.value=input.value
   return +input.value
  })
  const values=model.fn(...xs)
  if(plot)plot(xs,values)
  if(caption)caption.textContent=readings[model.reading.select(xs,values)]
  if(model.compare){
   const pair=model.compare.values(xs,values)
   const widths=relativeWidths(pair)
   marks.forEach((mark,j)=>{
    mark.querySelector('b').textContent=format(pair[j])
    mark.querySelector('span').style.width=widths[j]+'%'
   })
  }
  form.querySelectorAll('dd').forEach((el,i)=>{
   el.textContent=format(values[i])
   el.classList.toggle('vp-negative',values[i]<-1e-8)
  })
 }
 form.hidden=false
 for(const b of form.closest('.vp-model').querySelectorAll('[data-case]')){
  b.hidden=false
  b.addEventListener('click',()=>{
   setValues(model.cases[Number(b.dataset.case)])
   form.scrollIntoView({block:'center'})
  })
 }
 liveChart(form,f=>{plot=f;update()}).catch(()=>{ /* The original plate is also readable offline. */ })
 const changed=e=>{if(e.target.type!=='number')update()}
 form.addEventListener('input',changed)
 form.addEventListener('change',changed)
 form.addEventListener('submit',e=>e.preventDefault())
 form.addEventListener('reset',()=>requestAnimationFrame(update))
 update()
}
const cloakroom=root.querySelector('[data-coat]')
if(cloakroom){
 const tickets=cloakroom.querySelector('details')
 const verdict=document.getElementById('coat-reply')
 const choices=cloakroom.querySelectorAll('button')
 for(const button of choices)button.addEventListener('click',()=>{
  for(const other of choices)other.setAttribute('aria-pressed',String(other===button))
  verdict.textContent=button.dataset.answer
  tickets.open=true
 })
 cloakroom.querySelector('[data-question]').hidden=false
}
const decoder=root.querySelector('[data-bytes]')
if(decoder){
 const bytes=decoder.dataset.bytes.match(/../g)
 const message=bytes.map(h=>String.fromCharCode(parseInt(h,16)))
 const range=decoder.querySelector('input'),line=decoder.querySelector('.vp-message')
 const space={en:'space',zh:'空格',ja:'空白'}[root.dataset.lang]
 const reveal=()=>{
  const i=Number(range.value)-1,hex=bytes[i],char=message[i]
  const hit=document.createElement('mark')
  hit.textContent=char===' '?'␣':char
  line.replaceChildren(message.slice(0,i).join(''),hit)
  decoder.querySelector('output').textContent=(i+1)+' / '+message.length+' · '+hex+' → '+(char===' '?space:char)
 }
 range.addEventListener('input',reveal)
 decoder.querySelector('button').onclick=()=>{range.value=String(message.length);reveal()}
 decoder.hidden=false;reveal()
}
const decision=root.querySelector('[data-decision]')
if(decision){
 const result=decision.nextElementSibling
 const panel=root.querySelector('.vp-outcome')
 const model=root.querySelector('[data-vp-model="6-176"] input[type=range]')
 const choices=decision.querySelectorAll('[data-keep]')
 for(const button of choices)button.addEventListener('click',()=>{
  for(const item of choices)item.setAttribute('aria-pressed',item===button?'true':'false')
  const keep=Number(button.dataset.keep)
  result.textContent=result.dataset.finish+' · '+format(models['6-176'].fn(keep)[1])
  if(model){
   model.value=String(keep);model.dispatchEvent(new Event('input',{bubbles:true}))
  }
  panel.open=true
 })
 decision.previousElementSibling.hidden=true
 decision.hidden=false
}
const store={
 get(k){try{return localStorage.getItem('vp:'+k)}catch{return null}},
 put(k,v){try{localStorage.setItem('vp:'+k,v)}catch{}}
}
const article=root.querySelector('article')
if(article){
 let size=Number(store.get('size'))||100
 const scale=()=>article.style.setProperty('--vp-scale',Math.max(85,Math.min(150,size))/100)
 scale()
 root.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{
  // Keep the paragraph under the toolbar in view as the whole chapter reflows.
  const line=root.querySelector('.vp-bar').getBoundingClientRect().bottom+4
  const text=article.querySelector('.vp-text')
  const anchor=text.getBoundingClientRect().top<line &&
   [...text.children].find(node=>node.getBoundingClientRect().bottom>line)
  const before=anchor&&anchor.getBoundingClientRect()
  size=Math.max(85,Math.min(150,size+Number(b.dataset.size)*10))
  scale();store.put('size',size)
  if(before){
   const after=anchor.getBoundingClientRect()
   const fraction=before.top<line?(line-before.top)/before.height:0
   const shift=after.top-before.top+(after.height-before.height)*fraction
   window.scrollBy({top:shift,behavior:'instant'})
  }
 }))
 const archives=root.querySelector('#sources')
 const openSources=()=>{if(archives&&location.hash==='#sources')archives.open=true}
 addEventListener('hashchange',openSources);openSources()
 const progress=root.querySelector('.vp-progress')
 const heads=[...article.querySelectorAll('h2[id],.vp-field')]
 const chapter=Number(article.dataset.chapter)
 let active,scheduled
 function read(){
  scheduled=false
  const rect=article.getBoundingClientRect()
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,(innerHeight-rect.top)/rect.height))+')'
  const current=heads.filter(h=>h.getBoundingClientRect().top<innerHeight*.42).at(-1)?.id||''
  if(current!==active){
   store.put('page',chapter+'|'+current)
   active=current
   root.querySelectorAll('.vp-top [hreflang]').forEach(a=>a.hash=current)
  }
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(read)}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);read()
 const menu=root.querySelector('.vp-index')
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
 const dialog=root.querySelector('dialog')
 if(typeof dialog.showModal==='function'){
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
  for(const link of root.querySelectorAll('[data-plate]')){
   link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return
    e.preventDefault()
    const img=link.querySelector('img').cloneNode()
    img.loading='eager';img.onclick=()=>img.classList.toggle('vp-zoom')
    dialog.querySelector('div').replaceChildren(img);dialog.showModal()
   }
  }
 }
}else{
 const resume=root.querySelector('[data-resume]'),v=store.get('page')
 if(v&&/^(?:[0-9]|1[0-8])\|(?:s[0-9]+|field)?$/.test(v)){
  const [n,id]=v.split('|'),p=root.querySelectorAll('.vp-contents li a')[+n]
  if(p){resume.hidden=false;resume.href=p.href+(id?'#'+id:'');resume.textContent+=p.querySelector('span').textContent}
 }
}
