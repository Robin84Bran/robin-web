(function(root){
  'use strict';
  function create(model,baseline,data){
    const sources=new Map([...model.sources,...data.sources.map(s=>[s.id,s])]);
    const asia=new Set(['Taiwan','South Korea','Japan','China / Hong Kong-listed']);
    const china=new Set([...model.nodes.values()].filter(n=>n.market==='China / Hong Kong-listed').map(n=>n.id).concat(['X_DEEPSEEK','X_MOONSHOT','X_UNITREE']));
    const eligible=(e,o={})=>(o.historical||e.status!=='historical')&&(o.announced||e.status!=='announced');
    const directed=e=>e.class!=='Co-development'&&e.propagation!==false;
    const cohort=(id,region)=>region==='china'?china.has(id):asia.has(model.nodes.get(id)?.market)||china.has(id);
    function shock(id,o={}){
      const spec=data.specs[id];if(!spec)throw new Error('Unknown scenario');
      const options={region:'asia',announced:true,historical:false,second:true,...o};
      if(!['asia','china'].includes(options.region))throw new Error('Unknown cohort');
      for(const key of ['announced','historical','second'])if(typeof options[key]!=='boolean')throw new Error('Scenario switches must be Boolean');
      const seed=new Set(spec.ids);
      const direct=model.edges.filter(e=>seed.has(e.id)&&e.propagation!==false&&eligible(e,options)&&(cohort(e.from,options.region)||cohort(e.to,options.region)));
      const recipients=new Set(direct.map(e=>e.to)),suppliers=new Set(direct.map(e=>e.from));
      const immediate=new Set([...recipients,...suppliers]),directIds=new Set(direct.map(e=>e.id));
      const paths=[];
      if(options.second)for(const first of direct)for(const next of model.edges){
        if(next.from!==first.to||!directed(next)||directIds.has(next.id)||!eligible(next,options)||next.to===first.from||next.to===first.to)continue;
        paths.push({from:first.from,via:first.to,to:next.to,edges:[first.id,next.id]});
      }
      const downstream=new Set(paths.map(p=>p.to).filter(id=>!immediate.has(id)));
      const frozen=baseline.shockScenarios.find(s=>s.id===id);
      const substitutes=[...frozen.substitutes,...(options.region==='asia'?(data.regionalSubstitutes[id]||[]):[])];
      return {id,spec,options,direct,paths,recipients:[...recipients],suppliers:[...suppliers],immediate:[...immediate],downstream:[...downstream],delay:frozen.delay,substitutes,gainers:frozen.gainers};
    }
    function pair(a,b,o={historical:true,announced:true}){return model.edges.filter(e=>e.from===a&&e.to===b&&eligible(e,o));}
    function motifs(via,o={announced:true,historical:false}){
      const edges=model.edges.filter(e=>eligible(e,o)&&directed(e));const rows=[];
      for(const a of edges.filter(e=>e.to===via))for(const b of edges.filter(e=>e.from===via&&e.to!==a.from))rows.push({from:a.from,via,to:b.to,edges:[a.id,b.id]});
      return rows;
    }
    const legacy=new Set([...baseline.externalNodes.map(n=>n.id),...model.nodes.values()].map(n=>typeof n==='string'?n:n.bridge_context?n.id:null).filter(Boolean));
    function bridges(kind='external',o={announced:true,historical:true}){return model.edges.filter(e=>eligible(e,o)&&(kind==='external'?[e.from,e.to].some(id=>!model.nodes.get(id).listed):kind==='promoted'?[e.from,e.to].some(id=>legacy.has(id)&&model.nodes.get(id).listed):[e.from,e.to].some(id=>legacy.has(id))));}
    function roster(region){return [...model.nodes.values()].filter(n=>region==='all'||n.market===region).sort((a,b)=>a.name.localeCompare(b.name));}
    return {model,sources,shock,pair,motifs,bridges,roster,eligible,directed};
  }
  root.WorkbenchModel={create};if(typeof module!=='undefined')module.exports={create};
})(typeof window==='undefined'?globalThis:window);
