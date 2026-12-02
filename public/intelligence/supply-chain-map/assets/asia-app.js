(function() {
  'use strict';
  const model = window.AsiaModel.build(window.MAP_DATA,window.ASIA_DATA);
  const state={focus:'X_TSMC',kind:'all',layer:'all',view:'dependency',edge:'A01'};
  const el=id=>document.getElementById(id);
  const esc=s=>String(s??'UNKNOWN').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const name=id=>model.nodes.get(id)?.name||id;
  const market=n=>n.listing_board||({Taiwan:'TWSE',Japan:'TSE','South Korea':'KRX'})[n.market]||n.market;
  const relation=e=>e.grade==='B'?`Reported${e.status==='historical'?' · historical evidence':''} · ${e.stage||e.status} · ${e.date}`:e.layer==='frozen'?`Frozen · ${e.date || 'date not supplied'}`:`${e.status==='announced'?'Announced':e.status==='historical'?'Historical evidence':'Documented'}${e.stage&&e.stage.toLowerCase()!==e.status?.toLowerCase()?' · '+e.stage.replaceAll('_',' ').toLowerCase():''} · ${e.date||'source undated'}${e.date_kind==='observation'?' (observed; publication date UNKNOWN)':''}`;
  const links=ids=>ids.map(id=>{const s=model.sources.get(id);return s?`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.publisher)} — ${esc(s.title)} ↗</a><small>Source date: ${esc(s.date||'not stated')} · ${esc(s.id)} · ${s.type==='secondary'?'Reported secondary source':'Primary source'}</small></li>`:`<li>UNKNOWN source: ${esc(id)}</li>`;}).join('');
  function focus(id) {state.focus=id;state.edge=null;el('asiaFocus').value=id;render();}
  function init() {
    const groups=new Map();
    for(const n of model.nodes.values()){if(!groups.has(n.market))groups.set(n.market,[]);groups.get(n.market).push(n);}
    for(const [region,ns] of groups){const g=document.createElement('optgroup');g.label=region;ns.sort((a,b)=>a.name.localeCompare(b.name)).forEach(n=>{const o=document.createElement('option');o.value=n.id;o.textContent=`${n.name} · ${n.symbol||'private'}`;g.append(o);});el('asiaFocus').append(g);}
    for(const kind of [...new Set(model.edges.map(e=>e.class))].sort()){const o=document.createElement('option');o.value=kind;o.textContent=kind;el('asiaClass').append(o);}
    el('asiaFocus').value=state.focus;
    el('asiaFocus').addEventListener('change',e=>focus(e.target.value));
    el('asiaClass').addEventListener('change',e=>{state.kind=e.target.value;render();});
    el('asiaEvidence').addEventListener('change',e=>{state.layer=e.target.value;render();});
    document.querySelectorAll('[data-asia-view]').forEach(b=>b.addEventListener('click',()=>{state.view=b.dataset.asiaView;render();}));
    el('asiaReset').addEventListener('click',()=>{Object.assign(state,{focus:'X_TSMC',kind:'all',layer:'all',view:'dependency',edge:'A01'});el('asiaFocus').value=state.focus;el('asiaClass').value='all';el('asiaEvidence').value='all';render();});
    el('asiaMode').addEventListener('click',()=>edition(true));el('baselineMode').addEventListener('click',()=>edition(false));
    const listed=[...model.nodes.values()].filter(n=>n.listed).length;
    el('asiaMetrics').innerHTML=[[listed,'listed issuers in scope'],[model.edges.length,'source-backed relationships'],[window.ASIA_DATA.companies.length,'Asia listing identities checked'],[window.TECH20_DATA.relationships.length,'new U.S. AI/technology records']].map(([value,label])=>`<div><strong>${value}</strong><span>${label}</span></div>`).join('');
    for(const sector of [...new Set(window.ASIA_DATA.companies.map(n=>n.sector))].sort()){const o=document.createElement('option');o.value=sector;o.textContent=sector;el('asiaRosterSector').append(o);}
    ['asiaRosterSearch','asiaRosterMarket','asiaRosterSector','asiaRosterCoverage'].forEach(id=>el(id).addEventListener(id==='asiaRosterSearch'?'input':'change',roster));
    el('asiaRosterReset').addEventListener('click',()=>{el('asiaRosterSearch').value='';['asiaRosterMarket','asiaRosterSector','asiaRosterCoverage'].forEach(id=>el(id).value='all');roster();});
    roster();
    el('asiaRoster').addEventListener('click',e=>{const b=e.target.closest('[data-focus]');if(b){focus(b.dataset.focus);el('asiaFocusTitle').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}});
    el('asiaEdges').addEventListener('click',e=>{const b=e.target.closest('[data-edge]');if(b){state.edge=b.dataset.edge;render();}});
    edition(true);render();
  }
  function roster(){
    const query=el('asiaRosterSearch').value.trim().toLowerCase(),region=el('asiaRosterMarket').value,sector=el('asiaRosterSector').value,coverage=el('asiaRosterCoverage').value;
    const rows=window.ASIA_DATA.companies.filter(n=>{const linked=model.select({focus:n.id}).length>0;return(region==='all'||n.market===region)&&(sector==='all'||n.sector===sector)&&(coverage==='all'||(coverage==='linked'?linked:!linked))&&`${n.name} ${n.symbol} ${n.role}`.toLowerCase().includes(query);});
    const linked=rows.filter(n=>model.select({focus:n.id}).length).length;
    el('asiaRosterCount').textContent=`${rows.length} of ${window.ASIA_DATA.companies.length} issuers · ${linked} linked · ${rows.length-linked} awaiting relationship evidence`;
    el('asiaRoster').innerHTML=rows.length?['Taiwan','South Korea','Japan'].filter(r=>rows.some(n=>n.market===r)).map(r=>`<article><h3>${r} <span>${rows.filter(n=>n.market===r).length} issuers</span></h3>${rows.filter(n=>n.market===r).sort((a,b)=>a.name.localeCompare(b.name)).map(n=>`<button type="button" data-focus="${n.id}"><span>${esc(n.name)}<small>${esc(n.role)}</small><small>${model.select({focus:n.id}).length?'Sourced relationships':'Relationship research pending'}</small></span><b>${esc(market(n))} ${esc(n.symbol)}</b></button>`).join('')}</article>`).join(''):'<p class="asia-empty">No issuers match these filters. Clear filters to return to all 90.</p>';
  }
  function edition(asia){el('asiaPanel').hidden=!asia;el('baselinePanel').hidden=asia;el('asiaMode').setAttribute('aria-pressed',String(asia));el('baselineMode').setAttribute('aria-pressed',String(!asia));const listed=[...model.nodes.values()].filter(n=>n.listed).length;el('headerCompanies').textContent=asia?`${listed} listed issuers + ${model.nodes.size-listed} context nodes`:'200 frozen listed issuers';el('headerScope').textContent=asia?'U.S. · China / Hong Kong · Taiwan · South Korea · Japan':'100 Nasdaq + 100 HKEX · July / August 2026 archive';if(!asia)window.dispatchEvent(new Event('resize'));}
  function render() {
    const edges=model.select(state);
    if(!edges.some(e=>e.id===state.edge))state.edge=edges[0]?.id||null;
    document.querySelectorAll('[data-asia-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.asiaView===state.view)));
    el('asiaExplanation').textContent={dependency:'Solid arrows show the named product or service direction. Dashed links are collaborations or planned relationships, not proof of delivered goods. No link means NOT_ESTABLISHED in this dataset—not no business relationship.',cash:'Arrows reverse supplier → customer as an economic model, not proof of payment. New amounts are UNKNOWN; two older disclosed contract/order values remain labelled historical. Unknown payer directions are excluded. Announced plans imply only conditional future cash.',policy:'Screening view: highlighted exposure categories are analyst annotations, not legal determinations or a claim that trade is prohibited. Use Policy Shock Simulator to test conditional interruptions on the combined graph. No complete current sanctions or licence determination is claimed.'}[state.view];
    const n=model.nodes.get(state.focus);el('asiaFocusTitle').textContent=`${n.name} · ${n.symbol||'context node'}`;
    const all=model.select({...state,view:'dependency'});
    el('asiaEdgeCount').textContent=`${edges.length} relationships${state.view==='cash'?` · ${all.length-edges.length} unknown directions omitted`:''}`;
    graph(edges);
    el('asiaEdges').innerHTML=edges.length?edges.map(e=>{const d=model.directed(e,state.view);return `<button type="button" style="border-left:5px solid ${IntegratedModel.color(e.class)}" data-edge="${e.id}" aria-pressed="${e.id===state.edge}"><span class="asia-edge-id">${e.id}</span><span><strong>${esc(name(d.from))} ${e.class==='Co-development'&&state.view!=='cash'?'↔':'→'} ${esc(name(d.to))}</strong><small>${esc(e.class)} · ${esc(e.label)}</small></span><span class="asia-edge-tag">${esc(relation(e))}</span></button>`;}).join(''):'<p class="asia-empty">NOT_ESTABLISHED — no relationship meets these filters. Broaden the filters or select another company; absence here is not evidence of independence.</p>';
    detail(model.edges.find(e=>e.id===state.edge));
  }
  function graph(edges) {
    if(!edges.length){el('asiaGraph').style.height='180px';el('asiaGraph').innerHTML='<div class="int-gap"><strong>A research gap, not an isolated business.</strong><p>No relationship evidence matches this selection. The diagram is deliberately withheld rather than presenting this company as independent. Try all evidence layers and relationship types.</p></div>';return;}
    const incoming=[],outgoing=[];
    for(const e of edges){const d=model.directed(e,state.view);const other=d.from===state.focus?d.to:d.from;const list=d.from===state.focus?outgoing:incoming;if(!list.includes(other))list.push(other);}
    const rows=Math.max(incoming.length,outgoing.length,1),height=Math.max(280,rows*63+62),width=900;
    const points=new Map([[state.focus,[450,height/2]]]);
    incoming.forEach((id,i)=>points.set(id,[140,52+i*63]));outgoing.forEach((id,i)=>{if(!points.has(id))points.set(id,[760,52+i*63]);});
    // A peer can both supply and buy. Keep one node; both directed paths remain visible.
    let svg=`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Company relationship diagram"><defs><marker id="asiaArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs><text class="asia-col-label" x="24" y="18">${state.view==='cash'?'CASH ORIGIN':'INPUTS / COLLABORATORS'}</text><text class="asia-col-label" x="664" y="18">${state.view==='cash'?'CASH DESTINATION':'OUTPUTS / COLLABORATORS'}</text>`;
    for(const e of edges){const d=model.directed(e,state.view),a=points.get(d.from),b=points.get(d.to);if(!a||!b)continue;const delta=b[0]>a[0]?1:-1,x1=a[0]+delta*113,x2=b[0]-delta*113,collab=e.class==='Co-development'&&state.view!=='cash';svg+=`<path class="asia-link ${e.id===state.edge?'is-selected':''} ${state.view==='policy'?'is-policy':''}" d="M${x1},${a[1]} C${(x1+x2)/2},${a[1]} ${(x1+x2)/2},${b[1]} ${x2},${b[1]}" ${collab||e.status==='announced'?'stroke-dasharray="5 5"':''} ${collab?'':'marker-end="url(#asiaArrow)"'}/>`;}
    svg+='</svg>';
    el('asiaGraph').style.height=`${height}px`;
    el('asiaGraph').innerHTML=svg+[...points].map(([id,[x,y]])=>{const n=model.nodes.get(id);return `<button type="button" class="asia-node ${id===state.focus?'is-focus':''}" data-focus="${esc(id)}" style="left:${x/9}%;top:${y}px"><strong>${esc(n.name)}</strong><small>${esc(n.symbol||'private')} · ${esc(market(n))}</small></button>`;}).join('');
    el('asiaGraph').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>focus(b.dataset.focus)));
    el('asiaGraph').querySelectorAll('.asia-link').forEach((path,i)=>{const c=IntegratedModel.color(edges[i].class);path.style.stroke=c;path.style.color=c;});
    el('asiaGraph').querySelectorAll('.asia-node').forEach(b=>{const stripe=document.createElement('span');stripe.className='int-node-stripe';stripe.style.background=IntegratedModel.gradient(edges.filter(e=>e.from===b.dataset.focus||e.to===b.dataset.focus));b.prepend(stripe);});
  }
  function detail(e) {
    const n=model.nodes.get(state.focus);
    const role=n.role_sources?`<details><summary>Business-role evidence</summary><p>${esc(n.role)}. Inclusion is an analyst research choice, not a claim of AI revenue or an established customer link.</p><ul>${links(n.role_sources)}</ul></details>`:'';
    const ownership=(window.DEEPENING_DATA.ownership||[]).filter(o=>o.from===n.id||o.to===n.id).map(o=>`<details open><summary>Ownership context · not a supply arrow</summary><p>${esc(name(o.from))} owns ${esc(name(o.to))} (${o.ownership_percent}%), effective ${esc(o.effective_date)}.</p><p>${esc(o.limits)}</p><ul>${links(o.source_ids)}</ul></details>`).join('');
    const listing=(n.listing_sources?`<details><summary>Listing &amp; legal-entity evidence</summary><p>${esc(n.operating_entity)}</p><p>${esc(market(n))} · ${esc(n.symbol)} · reviewed ${esc(n.listing_checked)}. Source dates below may be earlier; this is identity verification, not a real-time tradability check.</p><ul>${links(n.listing_sources)}</ul></details>`:`<p class="asia-provenance">${esc(n.provenance)} · no new listing review</p>`)+role+ownership+(window.TECH20_DATA.capital_relationships.filter(x=>x.from===n.id||x.to===n.id).map(x=>`<details><summary>Capital / project context · separate ledger</summary><p>${esc(x.label)}</p><p>${esc(x.limits)}</p><button data-capital-evidence="${esc(x.id)}">Inspect capital evidence</button></details>`).join(''));
    if(!e){el('asiaDetail').innerHTML=`<p class="kicker">Company record</p><h3>${esc(n.name)}</h3><p>${esc(n.role||n.sector||'Frozen universe member')}</p>${listing}<p>Relationship evidence: UNKNOWN for the selected filters.</p>`;return;}
    const policy=e.policy_exposure||(e.policy_ids||[]).map(id=>model.policies.get(id)?.title||model.policies.get(id)?.name||id).join(' · ')||'UNKNOWN';
    const historicalAmount={DISCLOSED_HISTORICAL_GT_100M_USD:'Over US$100m agreement (2002)',DISCLOSED_HISTORICAL_1_2B_USD:'US$1.2bn purchase orders (2020–2021)'}[e.amount];
    const cash=e.cash_model==='SOURCE_DISCLOSED_HISTORICAL'?`${esc(name(e.to))} → ${esc(name(e.from))}<br>${esc(historicalAmount)}; not proof of cash paid or current revenue`:e.cash_model==='DERIVED_DIRECTION'?`${esc(name(e.to))} → ${esc(name(e.from))}<br>Derived model; amount UNKNOWN${e.status==='announced'?'; conditional on execution':''}`:'UNKNOWN — no bilateral payment inferred';
    el('asiaDetail').innerHTML=`<p class="kicker">${esc(e.id)} · ${e.layer==='frontier'?'Frontier AI lab review':e.layer==='tech20'?'U.S. AI/technology review':e.layer==='priority28'?'Priority-28 research':e.layer==='deepening'?'Infrastructure deepening':e.layer==='december'?'December evidence repair':e.layer==='new'?'November evidence review':'Frozen baseline evidence'}</p><h3>${esc(e.label)}</h3><p>${esc(e.detail)}</p><dl><dt>Evidence date / stage</dt><dd>${esc(relation(e))}</dd><dt>Physical / service direction</dt><dd>${esc(name(e.from))} ${e.class==='Co-development'?'↔':'→'} ${esc(name(e.to))}</dd><dt>Cash direction</dt><dd>${cash}</dd><dt>Policy exposure · analyst screen</dt><dd>${esc(policy)}</dd></dl><p class="asia-caution">${esc(e.limits||'No additional quantification established.')} Policy exposure is not a prohibition finding.</p><details open><summary>${['deepening','priority28','tech20'].includes(e.layer)?(e.grade==='B'?'Reported evidence · grade B':'Primary evidence · grade A'):'Source evidence'} (${e.source_ids.length})</summary><ul>${links(e.source_ids)}</ul></details>${listing}`;
  }
  window.AsiaUI={focus:(id)=>{state.kind='all';state.layer='all';state.view='dependency';el('asiaClass').value='all';el('asiaEvidence').value='all';focus(id);}};
  init();
})();
