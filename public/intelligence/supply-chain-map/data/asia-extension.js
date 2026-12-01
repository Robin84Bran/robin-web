/* Additive 290-issuer edition. Does not rewrite the 222-issuer snapshot. */
(function(root){
  'use strict';
  const base=root.ASIA_DATA, reviewed='2026-11-30', sources=[],companies=[],relationships=[];
  const source=(id,publisher,title,url,date=null)=>sources.push({id,publisher,title,url,date,retrieved:reviewed,type:'primary'});
  source('E_TW','Taiwan Stock Exchange','Listed-company master; data dated November 29, 2026','https://openapi.twse.com.tw/v1/opendata/t187ap03_L','2026-11-29');
  source('E_KR','Korea Exchange','KIND listed-company master, boards and principal products; retrieved November 30','https://kind.krx.co.kr/corpgeneral/corpList.do?method=download&searchType=13',null);
  source('E_JP','Japan Exchange Group','Listed issues at October 31, 2026 month-end','https://www.jpx.co.jp/markets/statistics-equities/misc/01.html','2026-10-31');
  source('E_RUBIN','NVIDIA','Named Vera Rubin system-building partners','https://nvidianews.nvidia.com/news/vera-rubin-full-production-agentic-ai-factory','2026-05-31');
  source('E_SPARK','NVIDIA','DGX Spark and partner systems','https://nvidianews.nvidia.com/news/nvidia-dgx-spark-arrives-for-worlds-ai-developers','2025-10-13');
  source('E_JPROBOT','NVIDIA','Japanese industrial physical-AI integrations','https://nvidianews.nvidia.com/news/japans-robotics-and-manufacturing-leaders-build-on-nvidia-cosmos-to-advance-physical-ai-frontier','2026-07-15');
  source('E_UMC','Intel','UMC 12nm process collaboration','https://download.intel.com/newsroom/archive/2025/en-us-2024-01-25-intel-and-umc-announce-new-foundry-collaboration.pdf','2024-01-25');
  source('E_GUC','Global Unichip','ASIC services and TSMC relationship','https://www.guc-asic.com/en/about/us');
  source('E_ALCHIP','Alchip','Optical interconnect collaboration using TSMC technology','https://www.alchip.com/public/index.php/jp/Newsroom/AyarLabsandAlchiptoScaleAIInfrastructure','2025-09-08');
  source('E_FARADAY','Faraday','2026 annual report: 2025 IP and ASIC activities','https://www.faraday-tech.com/resources/PDFFile/IR/AnnualReport/Faraday_AnnualReport_2026_A4_eng.pdf','2026');
  source('E_LITEON','LITEON','Power and cooling collaboration for NVIDIA AI platforms','https://www.liteon.com/en/news/press-center/content/liteon-ocp-2025','2025-10');
  source('E_CHICONY','Chicony','Company profile and camera product lines','https://www.chicony.com/chicony/en/about/profile');
  source('E_ACBEL','Compal','Integrated rack architecture using AcBel power systems','https://www.compal.com/en-us/media/313/ren-bao-yu-nvidia-gtc-2026-zhan-shi-yi-ti-hua-he','2026-03');
  source('E_FSP','FSP','AI-era networking and industrial power products','https://www.fsp-group.com/en/news-203.html','2025-05-12');
  source('E_VOLTRONIC','Voltronic Power','UPS, inverter and energy-storage company profile','https://voltronicpower.com/en-US/Company');
  source('E_NANYA','Nanya Technology','DRAM applications in enterprise and industrial systems','https://www.nanya.com/en/Application');
  source('E_WINBOND','Winbond','DRAM product portfolio','https://www.winbond.com/export/sites/winbond/product/files/Flyer_1216_V03.pdf',null);
  source('E_MACRONIX','Macronix','Nonvolatile memory product portfolio','https://www.macronix.com/en-us/Pages/default.aspx');
  source('E_REALTEK','Realtek','Connectivity and edge-AI products','https://www.realtek.com/');
  source('E_NOVATEK','Novatek','Display-driver IC and SoC portfolio','https://www.novatek.com.tw/en-global/Home/Index');
  source('E_UNIMICRON','Unimicron subsidiary / HKEX','Draft listing document: group PCB and IC-substrate activities','https://www1.hkexnews.hk/app/sehk/2026/108620/documents/sehk26060800899.pdf','2026-06-08');
  source('E_KEYENCE','KEYENCE','Sensors, machine vision and measurement products','https://www.keyence.com/');
  source('E_SMC','SMC','Pneumatic and robot-related automation products','https://www.smcworld.com/en-jp/');
  source('E_THK','THK','Motion components and automation systems','https://www.thk.com/jp/en/');
  source('E_DAIFUKU','Daifuku','Intralogistics, cleanroom and guided-vehicle solutions','https://www.daifuku.com/solution/');
  source('E_MELCO','Mitsubishi Electric','Factory automation systems and industrial robots','https://us.mitsubishielectric.com/en/products-solutions/factory-automation/');
  source('E_DENSO','DENSO','Automotive and semiconductor business portfolio','https://www.denso.com/global/en/business/');
  source('E_PANASONIC','Panasonic Energy','Battery products; subsidiary of Panasonic Holdings','https://www.panasonic.com/global/energy/products.html');
  source('E_MURATA','Murata','Passive components, sensors and power products','https://www.murata.com/en-global/products');
  source('E_TDK','TDK','Electronic components, sensors and power product portals','https://product.tdk.com/en/products/index.html');
  source('E_ROHM','ROHM','Silicon-carbide power devices','https://www.rohm.com/products/sic-power-devices');
  source('E_SUMITOMO','Sumitomo Electric','Optical fibers for communication networks','https://sumitomoelectric.com/products/optical-fibers');
  source('E_FURUKAWA','Furukawa Electric','Optical and digital infrastructure products','https://www.furukawaelectric.com/en/product/');
  source('E_FUJIKURA','Fujikura','Telecommunication fiber-optic solutions','https://www.optic-product.fujikura.com/');
  source('E_DISCO','DISCO','Wafer dicing and processing equipment','https://www.disco.co.jp/eg/');
  source('E_LASERTEC','Lasertec','Semiconductor mask and wafer inspection products','https://www.lasertec.co.jp/en/products/semiconductor/');
  source('E_KOKUSAI','Kokusai Electric','Deposition and treatment process equipment','https://www.kokusai-electric.com/en/company/business');
  source('E_ACCRETECH','Tokyo Seimitsu','Semiconductor processing and metrology products','https://www.accretech.com/en/');
  source('E_SHINETSU','Shin-Etsu Chemical','Semiconductor materials product portfolio','https://www.shinetsu.co.jp/jp/products/');
  source('E_SUMCO','SUMCO','Silicon-wafer product portfolio','https://www.sumcosi.com/english/products/');
  source('E_IBIDEN','Ibiden','Integrated Report 2026: IC package substrates','https://www.ibiden.com/ir/items/IntegratedReport2026_en.pdf','2026');
  source('E_KAKAO','Kakao','ChatGPT in KakaoTalk launch','https://www.kakaocorp.com/page/detail/11794?lang=ENG','2025-10-28');
  source('E_KT','Microsoft','KT five-year AI and cloud partnership','https://news.microsoft.com/source/asia/2024/09/28/kt-corporation-and-microsoft-take-giant-step-to-accelerate-ai-innovation-in-korea-2/','2024-09-28');
  source('E_RAINBOW','Samsung Electronics','Rainbow Robotics investment and robotics collaboration','https://news.samsung.com/au/samsung-electronics-to-become-largest-shareholder-in-rainbow-robotics-accelerating-future-robot-development','2025-01-06');
  source('E_SDI','Samsung SDI','Hyundai battery supply agreement for 2026–2032','https://www.samsungsdi.com/sdi-now/sdi-news/3442.html?idx=3442','2023-10-23');
  source('E_LGES','Toyota','LG Energy Solution battery supply agreement','https://pressroom.toyota.com/lg-energy-solution-and-toyota-sign-long-term-battery-supply-agreement-to-power-electric-vehicles-in-the-u-s/','2023-10-04');
  const add=(market,rows)=>rows.forEach(([id,name,symbol,sector,role,roleSource,entity])=>companies.push({id:'E_'+id,name,symbol,market,sector,role,role_sources:[roleSource],operating_entity:entity||name,listing_sources:[{Taiwan:'E_TW','South Korea':'E_KR',Japan:'E_JP'}[market]],listing_checked:reviewed,phase:'Asia-290-20261130'}));
  add('Taiwan',[
    ['UMC','United Microelectronics','2303','Foundry','Mature-node foundry and process development','E_UMC'],
    ['ASUS','ASUSTeK Computer','2357','Systems','AI server and local-compute systems','E_RUBIN'],
    ['GIGABYTE','GIGABYTE Technology','2376','Systems','AI server and local-compute systems','E_RUBIN'],
    ['WIWYNN','Wiwynn','6669','Systems','Cloud and AI server infrastructure','E_RUBIN'],
    ['INVENTEC','Inventec','2356','Systems','Server and AI hardware integration','E_RUBIN'],
    ['PEGATRON','Pegatron','4938','Systems','AI system manufacturing','E_RUBIN'],
    ['COMPAL','Compal Electronics','2324','Systems','Integrated AI racks and systems','E_ACBEL'],
    ['ACER','Acer','2353','Systems','Local AI developer systems','E_SPARK'],
    ['LITEON','LITEON Technology','2301','Power','Data-center power and liquid cooling','E_LITEON'],
    ['CHICONY','Chicony Electronics','2385','Sensors','Camera modules and imaging peripherals','E_CHICONY'],
    ['ACBEL','AcBel Polytech','6282','Power','AI rack power systems','E_ACBEL'],
    ['FSP','FSP Technology','3015','Power','Networking and industrial power supplies','E_FSP'],
    ['VOLTRONIC','Voltronic Power','6409','Power','UPS, inverters and energy-storage systems','E_VOLTRONIC'],
    ['NANYA','Nanya Technology','2408','Memory','DRAM for computing and embedded systems','E_NANYA'],
    ['WINBOND','Winbond Electronics','2344','Memory','Specialty DRAM for embedded devices','E_WINBOND'],
    ['MACRONIX','Macronix International','2337','Memory','Nonvolatile memory for embedded systems','E_MACRONIX'],
    ['GUC','Global Unichip','3443','Chip design','ASIC design services for AI and HPC','E_GUC'],
    ['ALCHIP','Alchip Technologies','3661','Chip design','ASIC and advanced-packaging design','E_ALCHIP'],
    ['FARADAY','Faraday Technology','3035','Chip design','ASIC services and interface IP','E_FARADAY'],
    ['REALTEK','Realtek Semiconductor','2379','Chip design','Connectivity, multimedia and edge-AI ICs','E_REALTEK'],
    ['NOVATEK','Novatek Microelectronics','3034','Chip design','Display-driver ICs and multimedia SoCs','E_NOVATEK'],
    ['UNIMICRON','Unimicron Technology','3037','Packaging','PCBs and IC substrates','E_UNIMICRON'],
    ['KINSUS','Kinsus Interconnect Technology','3189','Packaging','Semiconductor package substrates','A_CAPACITY']
  ]);
  add('South Korea',[
    ['SEMCO','Samsung Electro-Mechanics','009150','Packaging','Electronic components and package substrates','E_KR'],
    ['SDI','Samsung SDI','006400','Batteries','Rechargeable batteries','E_KR'],
    ['LGES','LG Energy Solution','373220','Batteries','Rechargeable batteries for vehicles and storage','E_KR'],
    ['LGE','LG Electronics','066570','Systems','Consumer electronics and appliances','E_KR'],
    ['LGINNOTEK','LG Innotek','011070','Component','Electronic components','E_KR'],
    ['LGDISPLAY','LG Display','034220','Displays','Display panels for device interfaces','E_KR'],
    ['LGCNS','LG CNS','064400','Cloud','IT integration and services','E_KR'],
    ['SDS','Samsung SDS','018260','Cloud','IT services and logistics platforms','E_KR'],
    ['KAKAO','Kakao','035720','Cloud','Digital services and AI distribution','E_KAKAO'],
    ['KT','KT Corporation','030200','Cloud','Telecom, cloud and enterprise AI','E_KT'],
    ['HANMI','Hanmi Semiconductor','042700','Equipment','Semiconductor manufacturing equipment','E_KR'],
    ['DBHITEK','DB HiTek','000990','Foundry','Semiconductor manufacturing','E_KR'],
    ['SFA','SFA Engineering','056190','Equipment','Factory and display production automation','E_KR'],
    ['HANA','Hana Micron','067310','Packaging','Semiconductor packaging','E_KR'],
    ['DOOSAN','Doosan Robotics','454910','Robotics','Collaborative robots','E_KR'],
    ['RAINBOW','Rainbow Robotics','277810','Robotics','Robotics platforms and collaborative robots','E_KR'],
    ['ROBOTIS','ROBOTIS','108490','Robotics','Robot components and systems','E_KR'],
    ['NEUROMEKA','Neuromeka','348340','Robotics','Industrial automation and collaborative robots','E_KR'],
    ['MOBIS','Hyundai Mobis','012330','Autonomy','Vehicle modules and components','E_KR'],
    ['POSCOFM','POSCO Future M','003670','Materials','Battery materials and industrial materials','E_KR']
  ]);
  add('Japan',[
    ['KEYENCE','KEYENCE','6861','Sensors','Machine vision, sensors and metrology','E_KEYENCE'],
    ['YASKAWA','Yaskawa Electric','6506','Robotics','Industrial robotics and motion control','E_JPROBOT'],
    ['SMC','SMC Corporation','6273','Robotics','Pneumatic actuators and automation components','E_SMC'],
    ['THK','THK','6481','Robotics','Precision motion components and automation','E_THK'],
    ['HITACHI','Hitachi','6501','Systems','Industrial AI and computing infrastructure','E_JPROBOT','Hitachi group; server relationship belongs to Hitachi Vantara'],
    ['DAIFUKU','Daifuku','6383','Robotics','Warehouse and cleanroom material handling','E_DAIFUKU'],
    ['OMRON','OMRON','6645','Robotics','Factory automation and machine vision','E_JPROBOT'],
    ['MELCO','Mitsubishi Electric','6503','Robotics','Factory controls, drives and industrial robots','E_MELCO'],
    ['KAWASAKI','Kawasaki Heavy Industries','7012','Robotics','Industrial robotics and physical-AI research','E_JPROBOT'],
    ['DENSO','DENSO','6902','Autonomy','Automotive electronics and semiconductors','E_DENSO'],
    ['PANASONIC','Panasonic Holdings','6752','Batteries','Battery and energy products','E_PANASONIC','Panasonic Energy, subsidiary of Panasonic Holdings'],
    ['MURATA','Murata Manufacturing','6981','Component','Passive components, sensors and power','E_MURATA'],
    ['TDK','TDK','6762','Component','Electronic components, sensors and power','E_TDK'],
    ['ROHM','ROHM','6963','Power','Power semiconductors including SiC','E_ROHM'],
    ['SUMITOMO','Sumitomo Electric Industries','5802','Optics','Optical fibers and communications components','E_SUMITOMO'],
    ['FURUKAWA','Furukawa Electric','5801','Optics','Optical and digital infrastructure components','E_FURUKAWA'],
    ['FUJIKURA','Fujikura','5803','Optics','Optical fiber and connectivity systems','E_FUJIKURA'],
    ['DISCO','DISCO','6146','Equipment','Wafer dicing, grinding and processing','E_DISCO'],
    ['LASERTEC','Lasertec','6920','Equipment','Semiconductor mask and wafer inspection','E_LASERTEC'],
    ['KOKUSAI','Kokusai Electric','6525','Equipment','Deposition and film-treatment equipment','E_KOKUSAI'],
    ['ACCRETECH','Tokyo Seimitsu','7729','Equipment','Wafer processing, probing and metrology','E_ACCRETECH'],
    ['SHINETSU','Shin-Etsu Chemical','4063','Materials','Silicon wafers and semiconductor materials','E_SHINETSU','Shin-Etsu Handotai is the supplier named by TSMC'],
    ['SUMCO','SUMCO','3436','Materials','Silicon wafers','E_SUMCO'],
    ['IBIDEN','Ibiden','4062','Packaging','IC package substrates for advanced servers','E_IBIDEN'],
    ['NEC','NEC Corporation','6701','Cloud','Enterprise systems and industrial physical AI','E_JPROBOT']
  ]);
  const edge=(from,to,kind,label,detail,date,ids,status='documented',cash='UNKNOWN',limits='No contract value, current volume or exclusivity is established.',policy='Technology / end-use and destination controls')=>relationships.push({id:'E'+String(relationships.length+1).padStart(2,'0'),from,to,class:kind,label,detail,date,source_ids:ids,status,cash_model:cash,limits,policy_exposure:policy,policy_basis:'Analyst screening category only; no fresh entity-specific prohibition or licence determination.',evidence:'A',amount:null,reviewed,phase:'Asia-290-20261130',lane:kind,supersedes:[]});
  ['ASUS','GIGABYTE','WIWYNN','INVENTEC','PEGATRON','COMPAL'].forEach(id=>edge('N_NVDA','E_'+id,'Compute/IP','Vera Rubin system integration','NVIDIA names this company among Vera Rubin system builders.','2026-05-31',['E_RUBIN'],'documented','DERIVED_DIRECTION','Reported platform integration; intermediary, delivered quantities and current allocation remain unknown.'));
  edge('N_NVDA','E_HITACHI','Compute/IP','Hitachi Vantara platform integration','NVIDIA names Hitachi Vantara among Vera Rubin infrastructure partners.','2026-05-31',['E_RUBIN'],'documented','UNKNOWN','Group-level display: the named entity is Hitachi Vantara. Its partner category does not establish a bilateral hardware purchase.');
  edge('N_NVDA','E_ACER','Compute/IP','GB10 local AI systems','NVIDIA names Acer among GB10 system partners.','2025-10-13',['E_SPARK'],'announced','DERIVED_DIRECTION','Product launch announcement; present shipment volumes and procurement intermediaries unknown.');
  edge('E_KINSUS','N_NVDA','Component','Substrate capacity agreement','NVIDIA names Kinsus in substrate capacity commitments.','2026-11-17',['A_CAPACITY'],'announced','DERIVED_DIRECTION','Future capacity commitment, not proof of delivery or revenue.');
  edge('E_SEMCO','N_NVDA','Component','Substrate supply agreement','NVIDIA names Samsung Electro-Mechanics in an amended substrate agreement.','2026-11-17',['A_CAPACITY'],'announced','DERIVED_DIRECTION','Distinct issuer from Samsung Electronics. Current shipment volume is unknown.');
  ['YASKAWA','KAWASAKI'].forEach(id=>edge('N_NVDA','E_'+id,'Co-development','Physical-AI development','NVIDIA describes Japanese robotics ecosystem work with this company.','2026-07-15',['E_JPROBOT'],'announced','UNKNOWN','Exploration and coalition intent are not completed commercial deployments.'));
  ['OMRON','NEC','HITACHI'].forEach(id=>edge('N_NVDA','E_'+id,'Cloud/software','Physical-AI software integration','NVIDIA describes this company using Cosmos or its physical-AI stack.','2026-07-15',['E_JPROBOT'],'documented','UNKNOWN','Technical use does not establish a paid licence, customer deployment or cash direction.'));
  edge('E_SHINETSU','X_TSMC','Materials','Supplier production support','TSMC recognizes Shin-Etsu Handotai as a supplier.','2025-11-28',['A_TSMC_SUP','E_SHINETSU'],'documented','DERIVED_DIRECTION','Supplier is Shin-Etsu Handotai. Award does not establish a new order, wafer specification or parent-company revenue.');
  edge('E_SUMCO','X_TSMC','Materials','Supplier production support','TSMC recognizes SUMCO as a supplier.','2025-11-28',['A_TSMC_SUP','E_SUMCO'],'documented','DERIVED_DIRECTION','Supplier award does not establish a new order, wafer specification or current volume.');
  edge('E_UMC','N_INTC','Co-development','12nm process development','Intel and UMC agreed to jointly develop a 12nm process platform.','2024-01-25',['E_UMC'],'announced','UNKNOWN','Historical development agreement; no assertion of production completion or bilateral payments.');
  edge('X_TSMC','E_GUC','Technology enablement','ASIC manufacturing ecosystem','GUC describes its TSMC relationship across ASIC design and manufacturing.',null,['E_GUC'],'documented','UNKNOWN','Undated company profile reviewed November 30; not a newly dated contract, joint development agreement or disclosed foundry purchase.');
  edge('X_TSMC','E_ALCHIP','Technology enablement','Optical packaging ecosystem','Alchip describes optical-engine work using TSMC packaging and process technologies.','2025-09-08',['E_ALCHIP'],'announced','UNKNOWN','The announced collaboration is with Ayar Labs. TSMC supplies enabling technology; no joint development agreement or bilateral fees are established.');
  edge('E_UMC','E_FARADAY','Technology enablement','22ULP interface-IP enablement','Faraday reports interface IP on the UMC 22ULP process.','2026',['E_FARADAY'],'documented','UNKNOWN','Technical enablement, not proof of a direct royalty, joint development agreement or current wafer order.');
  edge('E_LITEON','N_NVDA','Co-development','AI rack power and cooling','LITEON describes power and cooling solutions for NVIDIA platforms.','2025-10',['E_LITEON'],'documented','UNKNOWN','Platform alignment does not establish NVIDIA as the paying equipment buyer.');
  edge('E_ACBEL','E_COMPAL','Component','Power-rack integration','Compal’s demonstrated integrated rack uses an AcBel-designed power rack.','2026-03',['E_ACBEL'],'documented','UNKNOWN','A demonstrated design does not prove a purchase contract, commercial delivery or cash direction.');
  edge('X_OPENAI','E_KAKAO','Co-development','ChatGPT distribution integration','Kakao announced ChatGPT inside KakaoTalk.','2025-10-28',['E_KAKAO'],'documented','UNKNOWN','Product launch does not disclose revenue sharing, licence fees or user monetization.','Cross-border data / cloud governance');
  edge('N_MSFT','E_KT','Co-development','AI and cloud partnership','Microsoft and KT announced a five-year AI and cloud partnership.','2024-09-28',['E_KT'],'announced','UNKNOWN','Investment commitments are not the same as customer payments; deployment and bilateral fee splits unknown.','Cross-border data / cloud governance');
  edge('E_RAINBOW','X_SAMSUNG','Co-development','Robotics collaboration','Samsung describes robotics collaboration alongside its Rainbow investment.','2025-01-06',['E_RAINBOW'],'announced','UNKNOWN','Equity investment is not supplier revenue. No reverse-cash arrow is inferred; separate listings are not independent group exposures.');
  edge('E_SDI','A_HYUNDAI','Component','Planned prismatic battery supply','Samsung SDI agreed to supply Hyundai with batteries for 2026–2032.','2023-10-23',['E_SDI'],'announced','DERIVED_DIRECTION','Historical supply agreement; no fresh verification that scheduled 2026 shipments began.','Battery materials / trade and localization rules');
  edge('E_LGES','A_TOYOTA','Component','Planned North American battery supply','LG Energy Solution and Toyota announced a long-term battery agreement.','2023-10-04',['E_LGES'],'announced','DERIVED_DIRECTION','Operating customer is Toyota Motor North America. Planned start is not verified production or payment.','Battery materials / trade and localization rules');
  root.ASIA_BASE_DATA=base;
  root.ASIA_EXTENSION={reviewed,companies,relationships,sources};
  root.ASIA_DATA={...base,schema:'asia-expansion-v2',selection:'Purposive 90-listing Asia research universe; role evidence does not imply a bilateral dependency.',companies:[...base.companies,...companies],relationships:[...base.relationships,...relationships].map(e=>({...e,lane:e.lane||e.class})),sources:[...base.sources,...sources]};
})(typeof window==='undefined'?globalThis:window);
