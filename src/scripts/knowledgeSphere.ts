import type { SphereGraph, SphereNode, Domain } from '../lib/knowledgeGraph';
import { knowledgeCopy } from '../data/knowledgeCopy';
import type { HomeLocale } from '../data/homeChinese';

type Vec = [number, number, number];
type Point = { x:number; y:number; z:number; scale:number };
const normalize = (p:Vec):Vec => { const d=Math.hypot(...p); return p.map(v=>v/d) as Vec; };
const cross = (a:Vec,b:Vec):Vec => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const polar = (lat:number,lon:number):Vec => [Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)];
const anchorAngles = [[.55,-1],[-.15,-1.6],[-.65,-.55],[.22,.3],[.75,1.9],[-.6,2.7],[.08,1.4],[.3,-2.7]];

/** A tiny 3D camera and spherical scene, rasterized by Canvas 2D. No engine or service. */
export function mountKnowledgeSphere(root:HTMLElement) {
  if(root.dataset.state==='interactive') return;
  const canvas=root.querySelector<HTMLCanvasElement>('canvas')!;
  const context=canvas.getContext('2d',{alpha:true});
  if(!context) return; // Full HTML directory is already present and open.
  const ctx:CanvasRenderingContext2D=context;
  const packet=JSON.parse(root.querySelector('.knowledge-graph-data')!.textContent!) as {graph:SphereGraph;words:ReturnType<typeof knowledgeCopy>;domains:readonly (readonly [Domain,string,string,string,string])[]};
  const {graph,domains}=packet;
  let words=packet.words;
  const world=root.querySelector<HTMLElement>('.atlas-world')!;
  const directory=root.querySelector<HTMLDetailsElement>('.atlas-directory')!;
  const search=root.querySelector<HTMLInputElement>('input[type=search]')!;
  const title=root.querySelector<HTMLElement>('[data-selected-title]')!;
  const description=root.querySelector<HTMLElement>('[data-selected-description]')!;
  const kind=root.querySelector<HTMLElement>('[data-selected-kind]')!;
  const open=root.querySelector<HTMLAnchorElement>('[data-open-page]')!;
  const related=root.querySelector<HTMLElement>('[data-related]')!;
  const motion=root.querySelector<HTMLButtonElement>('[data-action=motion]')!;
  const buttons=new Map([...root.querySelectorAll<HTMLButtonElement>('[data-node]')].map(button=>[button.dataset.node!,button]));
  const colors=new Map(domains.map(d=>[d[0],d[4]]));
  const nodeMap=new Map(graph.nodes.map(node=>[node.id,node]));
  const vectors=new Map<string,Vec>();
  domains.forEach(([id],index)=>{
    const anchor=polar(...anchorAngles[index] as [number,number]);
    vectors.set(id,anchor);
    const tangent=normalize(cross(anchor,Math.abs(anchor[1])>.85?[1,0,0]:[0,1,0]));
    const bitangent=cross(anchor,tangent);
    const children=graph.nodes.filter(node=>node.domain===id&&node.kind==='page');
    children.forEach((node,i)=>{
      const angle=i*2.399963229728653+index*.8;
      const spread=.28+Math.sqrt(i/Math.max(1,children.length))*.32;
      vectors.set(node.id,normalize(anchor.map((v,k)=>v+spread*(Math.cos(angle)*tangent[k]+Math.sin(angle)*bitangent[k])) as Vec));
    });
  });
  const mesh:Vec[][]=[];
  for(let lat=-60;lat<=60;lat+=30) mesh.push(Array.from({length:97},(_,i)=>polar(lat*Math.PI/180,i*Math.PI/48)));
  for(let lon=0;lon<180;lon+=30) mesh.push(Array.from({length:97},(_,i)=>polar((i/96)*Math.PI*2,lon*Math.PI/180)));
  const dust=Array.from({length:180},(_,i)=>{
    const y=1-2*(i+.5)/180, r=Math.sqrt(1-y*y), angle=i*2.399963229728653;
    return [Math.sin(angle)*r,y,Math.cos(angle)*r] as Vec;
  });
  let width=0,height=0,radius=0,cx=0,cy=0;
  let yaw=-.34,pitch=.05,zoom=1,selected='',filter='all',query='';
  let raf=0,last=0,lastPaint=0,visible=false,hover=false,focused=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches;
  let rendered=0;
  let pointer:{id:number;x:number;y:number;startX:number;startY:number;touch:boolean;dragging:boolean}|null=null;

  function project(v:Vec):Point {
    const sinY=Math.sin(yaw),cosY=Math.cos(yaw),sinX=Math.sin(pitch),cosX=Math.cos(pitch);
    const x=v[0]*cosY+v[2]*sinY;
    const z0=-v[0]*sinY+v[2]*cosY;
    const y=v[1]*cosX-z0*sinX,z=v[1]*sinX+z0*cosX;
    const perspective=4.4/(4.4-z);
    return {x:cx+x*radius*perspective*zoom,y:cy-y*radius*perspective*zoom,z,scale:perspective};
  }
  const matches=(node:SphereNode)=> (filter==='all'||node.domain===filter) && (!query || `${node.label} ${node.summary} ${node.tags.join(' ')}`.toLowerCase().includes(query));
  function requestPaint(){ if(!raf&&visible&&!document.hidden) raf=requestAnimationFrame(frame); }
  function motionCopy(){
    motion.setAttribute('aria-pressed',String(paused));
    motion.setAttribute('aria-label',paused?words.resume:words.pause);
    root.querySelector('[data-motion-label]')!.textContent=paused?words.resume:words.pause;
    root.querySelector('[data-motion-icon]')!.textContent=paused?'▷':'Ⅱ';
    root.dataset.motion=paused?'paused':'playing';
  }
  function refreshWords(){
    const language=({'zh-CN':'zh-Hans','zh-TW':'zh-Hant'} as Record<string,string>)[document.documentElement.lang]||document.documentElement.lang;
    const locale:HomeLocale=['zh-Hans','zh-Hant','ja'].includes(language)?language as HomeLocale:'en';
    words=knowledgeCopy(locale);root.dataset.language=locale;
    document.querySelectorAll<HTMLElement>('[data-atlas-copy]').forEach(element=>{
      const key=element.dataset.atlasCopy as keyof typeof words;
      if(words[key]){element.textContent=words[key];element.classList.add('notranslate');element.setAttribute('translate','no');}
    });
    search.placeholder=words.search;search.setAttribute('aria-label',words.searchLabel);
    world.setAttribute('aria-label',words.map);root.querySelector('.atlas-domains')!.setAttribute('aria-label',words.all);
    for(const [action,label] of [['zoom-in',words.zoomIn],['zoom-out',words.zoomOut],['reset',words.reset]])root.querySelector(`[data-action=${action}]`)!.setAttribute('aria-label',label);
    root.querySelector('[data-no-results]')!.textContent=words.noResults;
    motionCopy();updateFilter();
  }
  function relate(node?:SphereNode){
    const ids=new Set<string>();
    const paired=new Set<string>();
    if(node){
      graph.edges.filter(edge=>edge.source===node.id||edge.target===node.id)
        .sort((a,b)=>Number(b.kind==='playable_seed')-Number(a.kind==='playable_seed'))
        .forEach(edge=>{
          const other=edge.source===node.id?edge.target:edge.source;
          ids.add(other);if(edge.kind==='playable_seed')paired.add(other);
        });
      if(node.kind==='page') graph.nodes.filter(other=>other.domain===node.domain&&other.id!==node.id).slice(0,3).forEach(other=>ids.add(other.id));
    } else ['supply-chain','honest-agent','latest-the-latest-diary'].forEach(id=>ids.add(id));
    related.replaceChildren(...[...ids].map(id=>nodeMap.get(id)).filter((node):node is SphereNode=>Boolean(node)).slice(0,node?.kind==='domain'?8:3).map(item=>{
      const link=document.createElement('a');
      link.href=item.url;
      link.target='_blank';
      link.rel='noopener';
      link.setAttribute('aria-describedby','atlas-new-tab');
      link.textContent=item.label+' ↗';
      if(paired.has(item.id))link.dataset.studyGameLink='true';return link;
    }));
    related.parentElement?.classList.toggle('atlas-related--paired',paired.size>0);
  }
  function selectNode(id:string,orient=false){
    const node=nodeMap.get(id);if(!node)return;
    selected=id;root.dataset.focused='true';
    kind.textContent=domains.find(d=>d[0]===node.domain)![2];title.textContent=node.label;description.textContent=node.summary;
    open.href=node.url;open.hidden=false;relate(node);
    paused=true;motionCopy();
    if(orient){const v=vectors.get(id)!;yaw=-Math.atan2(v[0],v[2]);pitch=Math.asin(v[1]);}
    requestPaint();
  }
  function clearSelection(){selected='';delete root.dataset.focused;kind.textContent=words.selected;title.textContent=words.overviewTitle;description.textContent=words.overview;open.hidden=true;relate();}
  function updateFilter(){
    const found=graph.nodes.filter(matches),foundIds=new Set(found.map(node=>node.id));
    root.querySelector('[data-result-count]')!.textContent=String(found.length);
    root.querySelectorAll<HTMLElement>('[data-list-node]').forEach(row=>row.hidden=!foundIds.has(row.dataset.listNode!));
    root.querySelectorAll<HTMLElement>('[data-list-domain]').forEach(section=>section.hidden=!found.some(node=>node.domain===section.dataset.listDomain));
    root.querySelector<HTMLElement>('[data-no-results]')!.hidden=found.length>0;
    if(selected&&!foundIds.has(selected))clearSelection();
    if(!selected&&found.length)clearSelection();
    if(query)directory.open=true;
    if(!found.length){title.textContent=words.noResults;description.textContent='';open.hidden=true;related.replaceChildren();}
    requestPaint();
  }
  function resize(){
    const rect=world.getBoundingClientRect();width=rect.width;height=rect.height;
    const small=matchMedia('(max-width:52rem)').matches;
    const dpr=Math.min(devicePixelRatio||1,1.75);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    cx=width*(small?.5:.52);cy=height*.48;radius=Math.min(height,width*(small?.94:.58))*.43;
    requestPaint();
  }
  function draw(){
    ctx.clearRect(0,0,width,height);
    // A real spherical mesh and perspective camera. Back-facing lines remain faint.
    for(const line of mesh){
      for(let i=1;i<line.length;i++){
        const a=project(line[i-1]),b=project(line[i]);
        const alpha=(a.z+b.z)/2>0?.13:.035;
        ctx.strokeStyle=`rgba(161,185,195,${alpha})`;ctx.lineWidth=.55;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
    for(const point of dust){const p=project(point);ctx.fillStyle=`rgba(190,204,212,${p.z>0?.28:.09})`;ctx.beginPath();ctx.arc(p.x,p.y,p.z>0?.8:.5,0,Math.PI*2);ctx.fill();}
    const projected=new Map(graph.nodes.map(node=>[node.id,project(vectors.get(node.id)!)]));
    const filtered=filter!=='all'||Boolean(query);
    for(const edge of graph.edges){
      const source=nodeMap.get(edge.source)!,target=nodeMap.get(edge.target)!;
      const a=projected.get(edge.source)!,b=projected.get(edge.target)!;
      const active=(!filtered||matches(source)||matches(target))&&(selected===''||edge.source===selected||edge.target===selected||source.domain===nodeMap.get(selected)?.domain);
      const middle=normalize(vectors.get(edge.source)!.map((v,k)=>v+vectors.get(edge.target)![k]) as Vec).map(v=>v*1.045) as Vec;
      const c=project(middle);
      ctx.strokeStyle=`rgba(${edge.kind==='playable_seed'?'164,196,206':'205,180,135'},${active?(a.z+b.z>0?.35:.11):.035})`;
      ctx.lineWidth=edge.source===selected||edge.target===selected?1:.65;
      if(edge.kind==='playable_seed')ctx.setLineDash([2,4]);
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(c.x,c.y,b.x,b.y);ctx.stroke();ctx.setLineDash([]);
    }
    for(const node of [...graph.nodes].sort((a,b)=>projected.get(a.id)!.z-projected.get(b.id)!.z)){
      const p=projected.get(node.id)!,active=matches(node),color=colors.get(node.domain)!;
      const dot=(node.kind==='domain'?2.6:1.7)*p.scale;
      ctx.globalAlpha=active?(p.z>0?1:.34):.13;
      const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,dot*5);
      glow.addColorStop(0,color+'66');glow.addColorStop(1,color+'00');
      ctx.fillStyle=glow;ctx.beginPath();ctx.arc(p.x,p.y,dot*5,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,dot,0,Math.PI*2);ctx.fill();
      if(node.id===selected){ctx.strokeStyle=color;ctx.lineWidth=.7;ctx.beginPath();ctx.arc(p.x,p.y,dot+5,0,Math.PI*2);ctx.stroke();}
    }
    ctx.globalAlpha=1;
    const labels=graph.nodes.filter(node=>matches(node)&&projected.get(node.id)!.z>-.05).sort((a,b)=>(a.id===selected?-100:0)-(b.id===selected?-100:0)||(a.kind==='domain'?-10:0)-(b.kind==='domain'?-10:0)||projected.get(b.id)!.z-projected.get(a.id)!.z);
    const occupied:{x:number;y:number;w:number;h:number}[]=[];
    const maxLabels=width<700?8:13;
    let shown=0;
    buttons.forEach(button=>button.hidden=true);
    for(const node of labels){
      const p=projected.get(node.id)!,button=buttons.get(node.id)!;
      const w=Math.min(150,node.label.length*(node.kind==='domain'?8:5.5)+18),h=node.kind==='domain'?30:26;
      const leftSide=p.x>cx+.2*radius;
      const x=leftSide?p.x-w-8:p.x+8,y=p.y-h/2;
      const coreHit=!selected&&x<cx+90&&x+w>cx-90&&y<cy+48&&y+h>cy-48;
      const sideHit=width>832&&(x<215||x+w>width-230);
      if(shown>=maxLabels||coreHit||sideHit||x<8||x+w>width-8||y<8||y+h>height-32||occupied.some(b=>x<b.x+b.w+4&&x+w>b.x-4&&y<b.y+b.h+4&&y+h>b.y-4))continue;
      occupied.push({x,y,w,h});shown++;
      button.hidden=false;button.style.left=p.x+'px';button.style.top=p.y+'px';button.style.transform=leftSide?'translate(calc(-100% - .45rem), -50%)':'translate(.45rem, -50%)';
      button.style.setProperty('--node-color',colors.get(node.domain)!);button.style.opacity=String(.7+Math.max(0,p.z)*.3);
      button.toggleAttribute('data-selected',node.id===selected);
    }
    rendered++;if(rendered%15===1)root.dataset.frames=String(rendered);
  }
  function frame(time:number){
    raf=0;
    if(!visible||document.hidden)return;
    const moving=!paused&&!hover&&!focused&&!pointer;
    const delta=last?Math.min(time-last,50):0;last=time;
    if(moving)yaw+=delta*.000045;
    if(time-lastPaint>=30||!moving){draw();lastPaint=time;}
    if(moving)raf=requestAnimationFrame(frame);
  }

  buttons.forEach((button,id)=>button.addEventListener('click',()=>selectNode(id)));
  const allDoors=root.querySelector<HTMLButtonElement>('button[data-domain="all"]')!;
  const doorLinks=root.querySelectorAll<HTMLAnchorElement>('a[data-domain]');
  function showDomain(domain:string){
    filter=domain;
    allDoors.setAttribute('aria-pressed',String(domain==='all'));
    doorLinks.forEach(link=>link.toggleAttribute('data-active',link.dataset.domain===domain));
    if(domain==='all')clearSelection();else selectNode(domain,true);
    updateFilter();
  }
  allDoors.addEventListener('click',()=>showDomain('all'));
  doorLinks.forEach(link=>link.addEventListener('click',event=>{
    if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey) showDomain(link.dataset.domain!);
  }));
  search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();updateFilter();});
  search.addEventListener('keydown',event=>{if(event.key==='Enter'){const first=graph.nodes.find(matches);if(first)selectNode(first.id,true);}});
  root.querySelector('[data-action=motion]')!.addEventListener('click',()=>{paused=!paused;if(!paused){hover=false;focused=false;}motionCopy();last=0;requestPaint();});
  root.querySelector('[data-action=reset]')!.addEventListener('click',()=>{
    yaw=-.34;pitch=.05;zoom=1;query='';search.value='';showDomain('all');
    root.querySelector('.atlas-domains')!.scrollLeft=0;
  });
  for(const [action,amount] of [['zoom-in',.1],['zoom-out',-.1]] as const) root.querySelector(`[data-action=${action}]`)!.addEventListener('click',()=>{zoom=Math.max(.75,Math.min(1.3,zoom+amount));requestPaint();});
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,touch:event.pointerType==='touch',dragging:false};
    if(!pointer.touch)canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!pointer||event.pointerId!==pointer.id)return;
    const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
    if(!pointer.dragging){
      const totalX=event.clientX-pointer.startX,totalY=event.clientY-pointer.startY;
      if(Math.hypot(totalX,totalY)<5)return;
      if(pointer.touch&&Math.abs(totalY)>Math.abs(totalX)){pointer=null;return;}
      pointer.dragging=true;canvas.setPointerCapture(event.pointerId);paused=true;motionCopy();
    }
    yaw+=dx*.006;pitch=Math.max(-1.3,Math.min(1.3,pitch+dy*.005));pointer.x=event.clientX;pointer.y=event.clientY;requestPaint();
  });
  const endPointer=(event:PointerEvent)=>{
    if(!pointer||event.pointerId!==pointer.id)return;
    if(!pointer.dragging){
      const bounds=canvas.getBoundingClientRect(),x=event.clientX-bounds.left,y=event.clientY-bounds.top;
      const hit=graph.nodes.filter(matches).map(node=>({node,p:project(vectors.get(node.id)!)})).filter(({p})=>p.z>0&&Math.hypot(p.x-x,p.y-y)<20).sort((a,b)=>Math.hypot(a.p.x-x,a.p.y-y)-Math.hypot(b.p.x-x,b.p.y-y))[0];
      if(hit)selectNode(hit.node.id);
    }
    if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
    pointer=null;requestPaint();
  };
  canvas.addEventListener('pointerup',endPointer);
  canvas.addEventListener('pointercancel',()=>{pointer=null;requestPaint();});
  root.querySelector('.atlas-frame')!.addEventListener('pointerenter',event=>{if((event as PointerEvent).pointerType!=='touch')hover=true;});
  root.querySelector('.atlas-frame')!.addEventListener('pointerleave',()=>{hover=false;last=0;requestPaint();});
  root.addEventListener('focusin',()=>{focused=true;requestPaint();});
  root.addEventListener('focusout',()=>{queueMicrotask(()=>{focused=root.contains(document.activeElement);last=0;requestPaint();});});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else{last=0;requestPaint();}});
  reduced.addEventListener('change',event=>{if(event.matches)paused=true;motionCopy();requestPaint();});
  document.addEventListener('site-language-change',()=>queueMicrotask(refreshWords));
  new ResizeObserver(resize).observe(world);
  new IntersectionObserver(entries=>{
    visible=entries.some(entry=>entry.isIntersecting);
    if(!visible){cancelAnimationFrame(raf);raf=0;last=0;}else{last=0;requestPaint();}
  },{threshold:.05}).observe(world);
  root.dataset.state='interactive';root.dataset.renderer='native-3d-perspective';
  root.querySelectorAll<HTMLElement>('[data-enhanced]').forEach(item=>item.hidden=false);
  directory.open=false;open.hidden=true;relate();refreshWords();resize();
}
