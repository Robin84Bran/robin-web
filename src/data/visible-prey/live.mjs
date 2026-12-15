// Reuse the precise scales and artwork of the plotted examples.
// Keep image elements inert. No markup from the image enters the page.
export async function liveChart(form,refresh) {
 const img=form.closest('.vp-model').querySelector('img')
 if(!img)return
 const source=await fetch(img.src,{credentials:'same-origin'})
 if(!source.ok) return
 const doc=new DOMParser().parseFromString(await source.text(),'image/svg+xml')
 const svg=doc.documentElement
 if(svg.localName!=='svg')return
 const circles=[...svg.querySelectorAll('circle')]
 const attr=(element,props)=>{for(const [k,v] of Object.entries(props))element.setAttribute(k,v)}
 const mode=form.dataset.vpModel
 function plot(v,out){
  const [x,y]=v
  if(mode==='6-176'){
   const cy=471-4*out[1]
   attr(svg.querySelector('line[stroke-dasharray]'),{y2:cy})
   attr(circles.at(-1),{cy})
  }else if(mode==='6-276'){
   const shapes=[...svg.querySelectorAll('circle,path,rect[x]')]
   shapes.forEach(node=>node.remove())
   function mark(tag,attrs){
    const node=doc.createElementNS(svg.namespaceURI,tag)
    attr(node,attrs);svg.append(node)
   }
   for(let i=0;i<x;i++){
    const cx=25+32*(i%10),cy=22+35*Math.floor(i/10)
    mark('circle',{cx,cy,r:11,fill:'#3c5871','fill-opacity':.16,stroke:'#3c5871'})
    mark('path',{d:'M'+cx+' '+(cy+11)+' L170 113',stroke:'#795819','stroke-width':.5+1.3*y,opacity:.75-.55*y,fill:'none'})
   }
   for(let i=0;i<Math.ceil(out[0]);i++)mark('rect',{x:15+15.5*i,y:119,width:12*Math.min(1,out[0]-i),height:24,rx:2,fill:'#795819'})
  }else if(mode==='12-81'){
   circles.forEach((node,i)=>attr(node,{cx:45+55*x,cy:98-out[i]/5}))
  }else if(mode==='12-165'){
   const cx=39+285*x/250
   attr(svg.querySelector('line[stroke-dasharray]'),{x1:cx,x2:cx})
   circles.forEach((node,i)=>attr(node,{cx,cy:90-.8*out[i]}))
  }else if(mode==='18-34'){
   // $48,000…$56,000 occupies 280 units in the original drawing.
   const px=20+280*(out[2]-48000)/8000
   attr(svg.querySelectorAll('rect[x]')[1],{width:px-20})
   attr(svg.querySelector('line'),{x1:px,x2:px})
   attr(svg.querySelector('text'),{x:px})
  }else if(mode==='18-75'){
   // Rescale the original reference bands if a stress case exceeds the right edge.
   const cap=Math.max(110,10*Math.ceil(out[0]/10)),p=value=>10+320*value/cap
   const bands=svg.querySelectorAll('rect[x]'),labels=svg.querySelectorAll('text')
   for(const [i,limit] of [74,87,cap].entries()){
    const start=p([0,74,87][i]);attr(bands[i],{x:start,width:p(limit)-start})
    if(i<2)attr(labels[i],{x:p(limit)})
   }
   labels[3].textContent=cap+'%'
   attr(svg.querySelector('path'),{d:'M'+p(out[0])+' 14 V44'})
  }else if(mode==='17-49'){
   const points=Array.from({length:81},(_,j)=>[42+278*j/80,121-100/(1+j/1000)**y].join(',')).join(' ')
   attr(svg.querySelector('polyline'),{points})
   attr(circles[0],{cx:42+278*x/8,cy:121-out[0]})
  }
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
 }
 refresh(plot)
}
