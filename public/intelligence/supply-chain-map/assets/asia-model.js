(function(root) {
  'use strict';
  function build(baseline, expansion) {
    const nodes = new Map();
    const pilot = new Map(baseline.pilot.map(n => [`${n.side}:${n.symbol}`, n]));
    for (const [side, universe] of Object.entries(baseline.universes)) {
      for (const company of universe.companies) {
        const n = pilot.get(`${side}:${company.symbol}`);
        const id = n?.id || `U_${side}_${company.symbol}`;
        nodes.set(id, { ...company, ...n, id, market: side === 'nasdaq' ? 'U.S.-listed' : 'China / Hong Kong-listed', listed: true, provenance: 'Frozen universe' });
      }
    }
    for (const n of baseline.externalNodes) nodes.set(n.id, {...n, market:'External / private', listed:false, provenance:'Frozen bridge'});
    for (const n of expansion.companies) nodes.set(n.id, {...n, listed:true, provenance:'Asia listing review'});
    // Current identity is additive: stable IDs and frozen universe membership survive an IPO.
    for (const n of expansion.additional_nodes||[]) {if(nodes.has(n.id))throw new Error('Duplicate supplemental node '+n.id);nodes.set(n.id,{...n});}
    for (const n of expansion.node_overrides||[]) {if(!nodes.has(n.id))throw new Error('Unknown identity override '+n.id);nodes.set(n.id,{...nodes.get(n.id),...n});}
    const superseded = new Set(expansion.relationships.flatMap(e => e.supersedes));
    const frozen = [...baseline.relationships,...baseline.bridgeRelationships].filter(e => !superseded.has(e.id)).map(e => ({...e, layer:'frozen', review_date:'2026-07-25'}));
    const annotations = new Map((expansion.frontier_annotations||[]).map(a=>[a.id,a]));
    const edges = [...frozen, ...expansion.relationships.map(e => ({...e,layer:e.layer||'new',review_date:e.review_date||expansion.reviewed}))].map(e=>{const a=annotations.get(e.id);return a?{...e,family:a.family,frontier_stage:a.frontier_stage,status:a.status||e.status,annotation:a.reason,annotation_sources:a.source_ids,...Object.fromEntries(['propagation','resource_group','relationship_scope'].filter(k=>Object.hasOwn(a,k)).map(k=>[k,a[k]]))}:e;});
    const sources = new Map([...baseline.sources, ...expansion.sources].map(s => [s.id,s]));
    const policies = new Map(baseline.policies.map(p => [p.id,p]));
    function select({focus,kind='all',layer='all',view='dependency'}) {
      return edges.filter(e => (e.from===focus || e.to===focus) && (kind==='all'||e.class===kind) && (layer==='all'||e.layer===layer) && (view!=='cash'||['DERIVED_DIRECTION','SOURCE_DISCLOSED_HISTORICAL'].includes(e.cash_model)));
    }
    function directed(e,view) {return view==='cash' ? {from:e.to,to:e.from} : {from:e.from,to:e.to};}
    return {nodes,edges,sources,policies,superseded,select,directed};
  }
  root.AsiaModel={build};
  if(typeof module!=='undefined') module.exports={build};
})(typeof window==='undefined'?globalThis:window);
