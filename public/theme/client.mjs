import { adaptPaint, defaultChoice } from './palette.mjs';
const html=document.documentElement;
const KEY='iamrobin-theme';
const storage={get(){try{return localStorage.getItem(KEY);}catch{return null;}},set(value){try{localStorage.setItem(KEY,value);}catch{/* Works for this visit. */}}};
// Read author colors with no override applied, synchronously before the next paint.
const savedTone=html.dataset.siteTone,savedTheme=html.dataset.siteTheme;
delete html.dataset.siteTone;delete html.dataset.siteTheme;
const body=getComputedStyle(document.body),base=getComputedStyle(html);
function isDark(color){const parts=color.match(/[\d.]+/g)?.map(Number);return parts&&parts.length>=3&&parts[3]!==0 ? parts[0]*.2126+parts[1]*.7152+parts[2]*.0722<128 : null;}
const native=(isDark(body.backgroundColor)??isDark(base.backgroundColor)??base.colorScheme.includes('dark'))?'night':'day';
html.dataset.siteNative=native;
if(savedTone)html.dataset.siteTone=savedTone;
if(savedTheme)html.dataset.siteTheme=savedTheme;
let choice=defaultChoice(location.pathname,storage.get());
let override;
const mapToggle=document.querySelector('button.theme-toggle#themeToggle');
const pacToggle=location.pathname.startsWith('/meaning/Bran_lab/PacMan/')?document.querySelector('input#themeToggle'):null;
let bridging=false,mounted=false;
const originals=[...document.styleSheets].filter(sheet=>!sheet.href?.includes('/theme/')&&!sheet.href?.includes('/language/'));
function adaptSheet(sheet,target){
  let rules;try{rules=sheet.cssRules;}catch{return '';}
  return [...rules].map(rule=>{
    if(rule.selectorText&&rule.style){
      // The globe is a night-sky illustration in either reading mode. The new
      // masthead, controls and Flash Crash timeline define their own palettes.
      if(/atlas-|sphere-node|knowledge-atlas|home-stage|home-masthead|home-name|home-portrait|\.timeline-player\b/.test(rule.selectorText))return '';
      // A shorthand containing var() reports empty longhands in CSSOM. Include
      // the actual shorthand too, so its literal gradient colors are adapted.
      const properties=new Set([...rule.style,'background','border','border-top','border-right','border-bottom','border-left','outline']);
      const declarations=[...properties].filter(name=>name.startsWith('--')||/^(?:color|background(?:-color|-image)?|(?:border|outline)(?:-.*)?|(?:box|text)-shadow|text-decoration-color|caret-color|scrollbar-color)$/.test(name)).flatMap(name=>{
        const value=rule.style.getPropertyValue(name),next=adaptPaint(value,target);
        return value===next?[]:[`${name}:${next} !important`];
      });
      return declarations.length?`${rule.selectorText}{${declarations.join(';')}}`:'';
    }
    if(rule.cssRules){
      const inner=adaptSheet(rule,target);
      return inner?rule.cssText.slice(0,rule.cssText.indexOf('{'))+'{'+inner+'}':'';
    }
    return '';
  }).join('\n');
}
const cache=new Map();
function paint(){
  const nativeControl=mapToggle||pacToggle;
  const nativeTone=mapToggle?(html.dataset.theme==='dark'?'night':'day'):pacToggle?(pacToggle.checked?'day':'night'):native;
  const tone=choice==='native'?nativeTone:choice;
  override?.remove();
  // These tools already have a complete, chart-aware theme engine. Reuse it
  // through its existing control, rather than recoloring the tool a second time.
  if(nativeControl&&tone!==nativeTone){bridging=true;nativeControl.click();bridging=false;}
  // Original day/night designs have zero palette rewrites. On a different
  // reading mode, reuse their own CSS colors rather than maintaining every tool.
  if(!nativeControl&&tone!==native){
    if(!cache.has(tone))cache.set(tone,originals.map(sheet=>adaptSheet(sheet,tone)).join('\n'));
    override=document.createElement('style');override.dataset.sitePalette= tone;override.textContent=cache.get(tone);document.head.append(override);
  }
  html.dataset.siteTheme=choice;html.dataset.siteTone=tone;
  html.style.colorScheme=tone==='night'?'dark':'light';
  const button=document.getElementById('site-theme');
  if(button){
    const lang=html.lang.toLowerCase();
    const labels=lang.startsWith('zh')?['日间','夜间']:lang.startsWith('ja')?['昼','夜']:['Day','Night'];
    const next=tone==='night'?labels[0]:labels[1];
    button.setAttribute('aria-pressed',String(tone==='night'));
    button.setAttribute('aria-label',lang.startsWith('en')||!lang?`Switch to ${next} mode`:`${next} ☀ / ☾`);
    button.title=button.getAttribute('aria-label');
    button.querySelector('[data-theme-icon]').textContent=tone==='night'?'☾':'☀';
  }
  document.dispatchEvent(new CustomEvent('site-theme-change',{detail:{tone,choice}}));
}
function attach(){
  const button=document.getElementById('site-theme');
  if(!button)return;
  button.disabled=false;
  mounted=true;html.dataset.siteControlsReady='true';
  button.addEventListener('click',()=>{choice=html.dataset.siteTone==='night'?'day':'night';storage.set(choice);paint();});
  paint();
}
if(document.readyState==='complete')attach();
else document.addEventListener('DOMContentLoaded',attach,{once:true});
function nativeChanged(){
  if(!mounted||bridging)return;
  if(choice!=='native'){
    choice=mapToggle?(html.dataset.theme==='dark'?'night':'day'):(pacToggle.checked?'day':'night');
    storage.set(choice);
  }
  paint();
}
if(mapToggle)window.addEventListener('map-theme-change',nativeChanged);
pacToggle?.addEventListener('change',nativeChanged);
document.addEventListener('site-language-change',()=>queueMicrotask(paint));
window.addEventListener('storage',event=>{if(event.key===KEY){choice=defaultChoice(location.pathname,event.newValue);paint();}});
