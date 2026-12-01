(function(root){
  'use strict';
  const colors={'Compute/IP':'#55d6a6','Cloud/software':'#7cb6ff','Co-development':'#b7a0ff','Manufacturing':'#ffbf66','Component':'#ff9a7a','EDA/tooling':'#f07068','Launch / transport':'#79c9d5'};
  const family=k=>({'Packaging':'Manufacturing','Materials':'Component','Energy/power':'Component','Technology enablement':'Co-development'})[k]||k;
  const color=k=>colors[family(k)]||'#888';
  const gradient=edges=>{const cs=[...new Set(edges.map(e=>color(e.class)))];return cs.length?`linear-gradient(90deg,${cs.flatMap((c,i)=>[`${c} ${100*i/cs.length}%`,`${c} ${100*(i+1)/cs.length}%`]).join(',')})`:'none';};
  function create(m,caps){
    const capById=new Map(caps.rows.map(r=>[r.id,r]));
    const stats=id=>{const es=m.select({focus:id});return {id,records:es.length,peers:[...new Set(es.map(e=>e.from===id?e.to:e.from))],incoming:es.filter(e=>e.to===id&&e.class!=='Co-development').length,outgoing:es.filter(e=>e.from===id&&e.class!=='Co-development').length,collaborations:es.filter(e=>e.class==='Co-development').length,kinds:[...new Set(es.map(e=>e.class))]};};
    const compare=(sort)=>(a,b)=>{const x=stats(a.id),y=stats(b.id);if(sort==='cap'){const av=capById.get(a.id)?.usd,bv=capById.get(b.id)?.usd;if(av==null||bv==null)return av==null&&bv==null?a.name.localeCompare(b.name):av==null?1:-1;return bv-av||a.name.localeCompare(b.name);}if(sort==='complexity')return y.peers.length-x.peers.length||y.records-x.records||a.name.localeCompare(b.name);if(sort==='records')return y.records-x.records||a.name.localeCompare(b.name);return a.name.localeCompare(b.name);};
    const top=()=>[...m.nodes.values()].sort(compare('complexity')).slice(0,10);
    function removal(id,includeAnnounced=true){if(!m.nodes.has(id))throw new Error('Unknown company');if(typeof includeAnnounced!=='boolean')throw new Error('Boolean expected');const eligible=e=>e.status!=='historical'&&(includeAnnounced||e.status!=='announced');const allIncident=m.select({focus:id}).filter(eligible),context=allIncident.filter(e=>e.propagation===false),incident=allIncident.filter(e=>e.propagation!==false),outgoing=incident.filter(e=>e.from===id&&e.class!=='Co-development'),incoming=incident.filter(e=>e.to===id&&e.class!=='Co-development'),collaborations=incident.filter(e=>e.class==='Co-development');const neighbors=new Set(incident.map(e=>e.from===id?e.to:e.from));const paths=[];for(const a of outgoing)for(const b of m.edges)if(b.from===a.to&&b.to!==id&&b.class!=='Co-development'&&b.propagation!==false&&eligible(b))paths.push({from:id,via:a.to,to:b.to,edges:[a.id,b.id]});return{id,incident,context,outgoing,incoming,collaborations,neighbors:[...neighbors],paths,downstream:[...new Set(paths.map(p=>p.to).filter(x=>!neighbors.has(x)&&x!==id))],remaining:m.edges.filter(e=>e.from!==id&&e.to!==id).length};}
    return{stats,compare,top,removal,capById};
  }
  root.IntegratedModel={create,colors,family,color,gradient};if(typeof module!=='undefined')module.exports=root.IntegratedModel;
})(typeof window==='undefined'?globalThis:window);
