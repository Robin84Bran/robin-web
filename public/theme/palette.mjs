// Adapt CSS paint only. No filters: images, video, canvas pixels, chart data and
// game logic remain untouched. Original style sheets are never edited.
export function remapColor(hex, target) {
  let value=hex.slice(1);
  if(value.length===3||value.length===4)value=[...value].map(v=>v+v).join('');
  const rgb=[0,2,4].map(i=>parseInt(value.slice(i,i+2),16)/255);
  const max=Math.max(...rgb),min=Math.min(...rgb),delta=max-min,light=(max+min)/2;
  let hue=0,sat=delta ? delta/(1-Math.abs(2*light-1)) : 0;
  if(delta){hue=max===rgb[0]?(rgb[1]-rgb[2])/delta+(rgb[1]<rgb[2]?6:0):max===rgb[1]?(rgb[2]-rgb[0])/delta+2:(rgb[0]-rgb[1])/delta+4;hue*=60;}
  // Neutral surfaces stay quiet; useful accent hues keep their identity.
  const neutral=delta<.12;
  const nextLight=target==='night' ? .09+(1-light)*.8 : .15+(1-light)*.81;
  if(neutral){hue=target==='night'?(nextLight<.5?215:38):38;sat=nextLight<.5?.2:.16;}
  else sat=Math.min(sat,.6);
  const alpha=value.length===8?parseInt(value.slice(6),16)/255:1;
  return `hsl(${hue.toFixed(1)} ${(sat*100).toFixed(1)}% ${(nextLight*100).toFixed(1)}% / ${alpha.toFixed(3)})`;
}
export function adaptPaint(value,target) {
  // Do not rewrite a URL, quoted text, selector, scientific value or asset name.
  return value.replace(/url\([^)]*\)|"[^"]*"|'[^']*'|#[\da-f]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black|ivory|whitesmoke|gainsboro|snow|beige)\b/gi, token=>{
    const named={white:'#ffffff',black:'#000000',ivory:'#fffff0',whitesmoke:'#f5f5f5',gainsboro:'#dcdcdc',snow:'#fffafa',beige:'#f5f5dc'}[token.toLowerCase()];
    if(named)return remapColor(named,target);
    if(token.startsWith('#'))return /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(token)?remapColor(token,target):token;
    if(!/^rgba?\(/i.test(token))return token;
    const parts=token.slice(token.indexOf('(')+1,-1).trim().split(/[\s,/]+/);
    if(parts.length<3||parts.some(p=>!/^\d*\.?\d+%?$/.test(p)))return token;
    const rgb=parts.slice(0,3).map(p=>Math.max(0,Math.min(255,Math.round(parseFloat(p)*(p.endsWith('%')?2.55:1)))));
    const alpha=parts[3]===undefined?255:Math.round(parseFloat(parts[3])*(parts[3].endsWith('%')?2.55:255));
    return remapColor('#'+[...rgb,Math.max(0,Math.min(255,alpha))].map(n=>n.toString(16).padStart(2,'0')).join(''),target);
  });
}
export function defaultChoice(path,saved) {
  if(saved==='day'||saved==='night')return saved;
  const local=path.replace(/^\/(?:zh-hans|zh-hant|ja)(?=\/|$)/,'')||'/';
  return local==='/'||/^\/asymmetry(?:\/|$)/.test(local)?'night':'native';
}
