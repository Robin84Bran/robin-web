(function(root){
  'use strict';
  // These are analyst-selected capability channels, NOT regulatory classifications.
  const specs={
    'gpu-access':{
      title:'Interrupt U.S. GPU-platform access',
      premise:'Assume named GPU-platform deliveries or planned deployments become unavailable in the selected Asian cohort. This is broader than advanced-chip export law; product classification, end use and licences are UNKNOWN.',
      ids:['A07','A11','A12','A13','A14','A27','E01','E02','E03','E04','E05','E06','E07','E08'],
      basis:'Named GPU-based platforms or deployments; no automotive SoC, generic CPU or software catalogue is silently classified as a restricted advanced GPU.',
      anchor:'The January 15, 2026 rule provided conditional case-by-case review for certain chips. It is a dated anchor, not a complete December 1 legal determination.',
      sources:['W_GPU'],
      gap:'The ledger does not establish a qualifying direct advanced-GPU shipment to the China-facing cohort. Its cloud/software and automotive links cannot stand in for that missing evidence.'
    },
    'eda-support':{
      title:'Restrict EDA updates and support',
      premise:'Assume ongoing EDA/IP updates and engineering support are unavailable for selected foundry relationships. Broader Asia mode deliberately extends the hypothetical beyond China-facing links.',
      ids:['R25','R26','R31','A22','A23'],
      basis:'Named foundry design/IP enablement. Equipment purchases are not direct EDA-update targets; downstream traces start at the affected foundry.',
      anchor:'BIS described controls on selected semiconductor software and equipment in December 2024. A full EDA-support interruption across Asia is a scenario, not that rule.',
      sources:['W_EDA'],
      gap:'Historical mature-node relationships do not establish that updates or support remain active today.'
    },
    'connected-vehicle':{
      title:'Restrict connected-vehicle software',
      premise:'Assume cross-border vehicle-platform software and support stop on the selected links. Hardware/platform records are conditional exposure proxies, not proof of a covered software transaction.',
      ids:['R01','R02','R03','R04','R10','R20','R21','R35','R36','R37','A25','A28'],
      basis:'Named automotive compute/platform channels. General industrial robotics is excluded.',
      anchor:'The BIS overview describes PRC/Russia-nexus U.S. import/sale restrictions, including software from model year 2027. It is not a general ban on exporting U.S. software to every Asian OEM.',
      sources:['W_CV'],
      gap:'OEM jurisdiction, actual software provenance, vehicle market and certification status remain UNKNOWN for these records.'
    },
    'critical-materials':{
      title:'Restrict graphite / gallium exports',
      premise:'Assume graphite or gallium feedstock becomes unavailable. Do not use a finished battery, silicon-wafer or power-chip relationship as proof of the restricted material shipment.',
      ids:[],
      basis:'No named graphite/gallium supplier-to-recipient edge is established in the 128-record graph.',
      anchor:'USGS 2026 commodity summaries document material supply context. Export suspensions and licensing can change; current legal posture is UNKNOWN here.',
      sources:['W_MINERALS'],
      gap:'OBSERVABILITY GAP: no defensible direct target or second-order trace. CATL, Samsung SDI, LG Energy Solution and power-chip firms are research leads, not measured casualties.'
    },
    'cross-border-data':{
      title:'Tighten cross-border data rules',
      premise:'Assume cross-border data, telemetry or remote support becomes unavailable on selected cloud/model channels. Local model distribution alone does not prove any regulated data crosses a border.',
      ids:['R06','R07','R32','R33','B25','B26','B27','B28','A08','A15','A26','E24','E25'],
      basis:'Named cloud/model/service partnerships. Direct selections are screening candidates, conditional on an actual cross-border data flow.',
      anchor:'China’s March 2024 framework distinguished assessment requirements and exemptions. The stress case removes more access than that dated framework establishes.',
      sources:['W_DATA'],
      gap:'Data categories, controller/processor roles, server locations and the actual transfer path are not disclosed in these relationship records.'
    }
  };
  const sources=[
    {id:'W_GPU',publisher:'BIS / Federal Register',date:'2026-01-15',title:'Conditional semiconductor licence-review rule',url:'https://www.govinfo.gov/content/pkg/FR-2026-01-15/pdf/2026-00789.pdf'},
    {id:'W_EDA',publisher:'BIS',date:'2024-12-02',title:'Semiconductor equipment and software controls',url:'https://www.bis.gov/press-release/commerce-strengthens-export-controls-restrict-chinas-capability-produce-advanced-semiconductors-military'},
    {id:'W_CV',publisher:'BIS',date:null,title:'Connected-vehicle regulatory overview',url:'https://www.bis.gov/OICTS'},
    {id:'W_MINERALS',publisher:'USGS',date:'2026',title:'Mineral Commodity Summaries 2026',url:'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf'},
    {id:'W_DATA',publisher:'State Council / Xinhua',date:'2024-03-23',title:'Cross-border data framework and exemptions',url:'https://english.www.gov.cn/news/202403/23/content_WS65fe0f84c6d0868f4e8e5612.html'}
  ];
  root.WORKBENCH_DATA={reviewed:'2026-12-01',legal_status:'UNKNOWN',specs,sources,
    regionalSubstitutes:{'gpu-access':[
      {name:'AWS Trainium workload migration',kind:'Alternative accelerator architecture',readiness:'Documented partnership; availability UNKNOWN',coverage:'The Amazon–Anthropic record establishes a custom-accelerator compute pathway, not spare capacity for the firms in this scenario.',limits:'Only relevant where lawful cloud access remains. Porting, workload fit, data location and allocation must be checked; this is not a route around export restrictions.',source_ids:['S_ANTHROPIC_AMZN_26']},
      {name:'Google Cloud TPU workload migration',kind:'Alternative accelerator architecture',readiness:'Documented partnership; availability UNKNOWN',coverage:'The Google–Anthropic record establishes a TPU-based capacity pathway. It does not establish fungibility with a GPU cluster.',limits:'Requires lawful service access and workload revalidation. Regional access, queue capacity, pricing and model compatibility remain UNKNOWN.',source_ids:['S_ANTHROPIC_GOOG_25']}
    ]},
    substituteChecks:{S_HUAWEI_ASCEND_25:'Primary capability page reopened December 1; spare capacity and parity not verified.',S_EMPYREAN_FOUNDRY:'Primary product page reopened December 1; full-flow parity not verified.',S_USGS_MCS_26:'2026 official summary located December 1; current supplier availability not verified.',S_HORIZON_J6_26:'Historical capability source; original product URL returned 404 on December 1. Fresh availability UNKNOWN.'}}
})(typeof window==='undefined'?globalThis:window);
