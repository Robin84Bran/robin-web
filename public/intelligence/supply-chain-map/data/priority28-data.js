/* Dated additive research, not a frozen-universe replacement. */
(function(root){const d={
  "reviewed": "2026-12-01",
  "sources": [
    {
      "id": "JP28_KEYENCE",
      "publisher": "KEYENCE",
      "title": "VS Series vision-guided robotics: FANUC manuals and robot programs",
      "url": "https://www.keyence.co.uk/support/user/vision/vs/robotvision-2d/manual/",
      "date": "2025-08-05",
      "type": "primary",
      "note": "FANUC program bundle last-updated date; documents an implemented interface, not a purchase contract.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_SMC",
      "publisher": "SMC Singapore",
      "title": "SMC and Universal Robots collaboration: LEHR gripper in training",
      "url": "https://www.smcsing.com.sg/wp-content/uploads/2025/02/SMC-x-UR-WEBSITE.pdf",
      "date": "2025-02",
      "type": "primary",
      "note": "Month inferred from publication path, exact day UNKNOWN. Search-indexed full PDF text inspected; direct fetch timed out.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_SMC_PRODUCTS",
      "publisher": "SMC",
      "title": "Universal Robots application products",
      "url": "https://www.smcusa.com/solutions/applications/universal-robots",
      "date": null,
      "type": "primary",
      "note": "Current undated official product support page; named UR-certified grippers and URCap integration. Not a dated shipment disclosure.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_THK",
      "publisher": "THK",
      "title": "THK Monitoring AI Solution Now Connects with FANUC CNC",
      "url": "https://www.thk.com/eu/en/news/products/article-18112025-1.html",
      "date": "2025-11-18",
      "type": "primary",
      "note": "Product release documents direct CNC connectivity, not FANUC procurement of THK hardware.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_TSMC",
      "publisher": "TSMC",
      "title": "2026 Supply Chain Management Forum supplier awards",
      "url": "https://pr.tsmc.com/system/files/newspdf/attachment/47285b694a7d058b0fb829dd41a31a2f569036e7/2026%20Supply%20Chain%20Management%20Forum%20Press%20Release%20(E)-final_wmn.pdf",
      "date": "2026-11-17",
      "type": "primary",
      "note": "Release dateline and named supplier awards for Daifuku and Lasertec. Exact tool models and contract amounts absent.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_MELCO",
      "publisher": "Mitsubishi Electric",
      "title": "NVIDIA AI infrastructure-compatible reference designs",
      "url": "https://mm.mitsubishielectric.com/en/pr/global/2026/0924_pu/",
      "date": "2026-09-24",
      "type": "primary",
      "note": "MEPPI subsidiary released Chip-to-Grid DSX reference designs for Vera Rubin NVL72. Not a NVIDIA purchase order.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_DENSO",
      "publisher": "Horizon Robotics",
      "title": "Horizon Robotics and DENSO strategic partnership",
      "url": "https://www.horizon.auto/en/news/horizon-news/475",
      "date": "2025-04-24",
      "type": "primary",
      "note": "Named collaboration on integrated assisted driving for China; issuer-syndicated counterpart also available via PRNewswire.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_DENSO_2026",
      "publisher": "DENSO",
      "title": "Integrated Report 2026: strategic alliance with Horizon Robotics",
      "url": "https://www.denso.com/global/en/-/media/Global/investors/annual-report/2026/integrated-report-doc-2026-viewing-en.pdf?rev=02806889d5f9498fa7e205fe0481b511",
      "date": null,
      "type": "primary",
      "note": "2026 report, page 60, corroborates alliance. Exact publication day UNKNOWN; no production milestone inferred.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_FURUKAWA",
      "publisher": "Furukawa Electric / NTT and project partners",
      "title": "Optoelectronic chiplet mass-production technology joint development",
      "url": "https://www.furukawaelectric.com/release/2026/comp_20261020.html",
      "date": "2026-10-20",
      "type": "primary",
      "note": "NEDO-selected joint project explicitly allocates optical-semiconductor process work to Furukawa, manufacturing/testing to NTT Innovative Devices, advisory coordination to NTT.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_FUJIKURA",
      "publisher": "Fujikura",
      "title": "TitaniaBend PANDA PM Fiber sample announcement",
      "url": "https://www.fujikura.co.jp/en/news/pressrelease/20250304titaniabend_panda_pm_fiber.html",
      "date": "2025-03-04",
      "type": "primary",
      "note": "Names joint development with Corning and FY2025 sample-shipment plan for 800 Gbit/s-plus optical transceivers.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_LASERTEC_FILING",
      "publisher": "Lasertec filing reproduced by EDINET DB",
      "title": "FY2026 annual securities report, major customers, document S100Z32V",
      "url": "https://edinetdb.jp/company/E01991/text?fy=2026",
      "date": "2026-09-24",
      "type": "secondary",
      "note": "Third-party transcription of an identified regulatory filing, not original regulator copy. FY ended 2026-06-30 table explicitly names TSMC, Intel and Samsung; grade B until original verified.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_LASERTEC_INTEL",
      "publisher": "Lasertec",
      "title": "Technology and Quality: Intel 2025 EPIC supplier award",
      "url": "https://www.lasertec.co.jp/en/sustainability/quality.html",
      "date": null,
      "type": "primary",
      "note": "Undated corporate page explicitly states 2025 Intel EPIC supplier award; confirms named customer support, not FY2026 product mix.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_ACCRETECH",
      "publisher": "Tokyo Seimitsu / ACCRETECH",
      "title": "FY2026/3 third-quarter earnings conference Q&A",
      "url": "https://www.accretech.com/en/ir/news/news-9159357013268312500/main/0/link/QA_2026_3q_E.pdf",
      "date": "2026-02-06",
      "type": "primary",
      "note": "Conference date. Page 2 question 4 records December 2025 joint development of die-level probers with Advantest; not delivered revenue.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_CORNING_ID",
      "publisher": "Corning / SEC",
      "title": "Corning 2025 Form 10-K listing identity",
      "url": "https://www.sec.gov/Archives/edgar/data/24741/000002474126000124/glw-20251231.htm",
      "date": null,
      "type": "primary",
      "note": "FY2025 annual filing cover identifies common stock NYSE GLW. Used for issuer identity, not market capitalization.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_NTT_ID",
      "publisher": "NTT",
      "title": "Investor FAQ: listing and securities code",
      "url": "https://group.ntt/en/ir/faq/",
      "date": null,
      "type": "primary",
      "note": "Tokyo Stock Exchange Prime 9432. FAQ states NYSE ADR delisting effective April 3, 2017.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "JP28_UR_ID",
      "publisher": "Teradyne",
      "title": "2025 Form 10-K subsidiary exhibit, filed February 19, 2026",
      "url": "https://investors.teradyne.com/sec-filings/all-sec-filings/content/0001193125-26-059002/ter-ex21_1.htm",
      "date": "2026-02-19",
      "type": "primary",
      "note": "Teradyne Robotics A/S, successor to merger of Universal Robots A/S and Mobile Industrial Robots A/S, is listed as 100%-owned. UR node represents operating brand, not separately traded issuer.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "TK28_VOLTRONIC_CEO",
      "publisher": "William Blair Investment Management; original interview with Voltronic president/chairman Alex Hsieh",
      "title": "SuiteTalk episode55: Alex Hsieh, President and Chairman of Voltronic",
      "url": "https://im.williamblair.com/insights/podcasts/alex-hsieh",
      "date": "2025-08-07",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Original interview transcript directly identifies Vertiv as an ODM customer. Primary management testimony on a third-party publisher, not an independently audited contract; publisher discloses holding Voltronic. As-of testimony, not December2026 continuity proof."
    },
    {
      "id": "TK28_VERTIV_ID",
      "publisher": "Vertiv Holdings Co / SEC",
      "title": "October28 third-quarter2026 earnings release filed as Exhibit99.1",
      "url": "https://www.sec.gov/Archives/edgar/data/1674101/000162828026067707/q32026exhibit991vrt10282026.htm",
      "date": "2026-10-28",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Dated issuer release verifies Vertiv Holdings Co, NYSE:VRT and digital-infrastructure business. The separate 10-Q cover at https://www.sec.gov/Archives/edgar/data/1674101/000162828026067893/R1.htm corroborates ClassA common-stock listing. Identity sources do not validate the Voltronic relationship."
    },
    {
      "id": "TK28_FSP_BOM",
      "publisher": "FSP",
      "title": "MEGA PM 1200W product specifications",
      "url": "https://www.fsplifestyle.com/en/product/MEGAPM1200W.html",
      "date": null,
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Undated current product page explicitly names Infineon CoolMOS MOSFETs and CoolSiC diodes. Observation date is not launch date; GPU compatibility elsewhere on this page is not a customer relationship."
    },
    {
      "id": "TK28_FSP_INTEL",
      "publisher": "Intel Technology",
      "title": "FSP x Intel at Computex 2025: A 12VO PSU 30 Years in the Making",
      "url": "https://www.youtube.com/watch?v=U2J4ahN_SGc",
      "date": "2025-05-22",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Official channel's indexed description explicitly calls the TFX 12VO PSU co-development. Video playback was not reviewed; direct open was throttled."
    },
    {
      "id": "TK28_FSP_INTEL_CORR",
      "publisher": "FSP Power Solution GmbH",
      "title": "Powering the Future: FSP and Intel Drive Next-Gen Sustainable Power Solutions",
      "url": "https://www.fsp-ps.de/en/knowledge-217-FSP-Intel-Next-gen-power-solution.html",
      "date": "2025-04-30",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "FSP regional issuer page corroborates strategic development and 12VO architecture work, not Intel procurement."
    },
    {
      "id": "TK28_NANYA_SNDK",
      "publisher": "Sandisk Corporation",
      "title": "Form 8-K: Nanya subscription and concurrent DRAM supply arrangement",
      "url": "https://investor.sandisk.com/static-files/c5ce24db-b748-4930-a0d8-7bb86d48679e",
      "date": "2026-03-25",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Page2 separates equity subscription by Sandisk Technologies Inc. from concurrent multiyear DRAM supply arrangement. Equity subscription dollars are not supply contract value."
    },
    {
      "id": "TK28_NANYA_KIOXIA",
      "publisher": "Kioxia Holdings Corporation",
      "title": "Notice Regarding Subscription to Nanya Third-Party Allotment and Long-Term DRAM Supply Agreement",
      "url": "https://ssl4.eir-parts.net/doc/285A/tdnet/2780644/00.pdf",
      "date": "2026-03-25",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Issuer IR-hosted disclosure names operating subsidiary Kioxia Corporation, DRAM for SSD supply, and separately equity investment. Identifies listed parent as 285A, TSE Prime. Linked from Kioxia Holdings news archive."
    },
    {
      "id": "TK28_WINBOND_ST",
      "publisher": "Winbond",
      "title": "Winbond and STMicroelectronics partner on memory for STM32 applications",
      "url": "https://www.winbond.com/hq/about-winbond/news-and-events/news/2023_0308_winbond_stmicroelectronics_partner_combine_highperformance_memory_stm32_smart_industrial_consumer_applications.html?__locale=en",
      "date": "2023-03-08",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Dated technical integration announcement, corroborated by a current partner page. Does not establish ST as memory buyer."
    },
    {
      "id": "TK28_WINBOND_ST_CURRENT",
      "publisher": "STMicroelectronics",
      "title": "Winbond: STM32 companion memory and validated DRAM",
      "url": "https://www.st.com/content/st_com/en/partner/partner-program/partnerpage/Winbond.html",
      "date": null,
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Specific STM32 memory integration and linked validation resources, beyond a logo. Page disclaims legal partnership and notes partner-supplied content. Current observation does not redate the 2023 announcement."
    },
    {
      "id": "TK28_DB_IP",
      "publisher": "DB HiTek",
      "title": "IP and Library ecosystem",
      "url": "https://www.dbhitek.com/en/customer-support/ecosystem/ip-library",
      "date": null,
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Current indexed primary page names Arm memory libraries and Synopsys memory/NVM IP, with process-family tables. Repeated direct opens timed out; indexed full page was read. No contract pricing or term disclosed."
    },
    {
      "id": "TK28_DOOSAN_NV",
      "publisher": "Doosan",
      "title": "Doosan and NVIDIA physical AI collaboration expansion",
      "url": "https://www.doosan.com/en/media-center/press-release_view?id=20172799&page=7",
      "date": "2026-06-08",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Robotics-specific paragraphs identify Agentic Robot OS, Isaac Sim/Lab, Cosmos, Newton and Jetson Thor. Other paragraphs concern Doosan Enerbility and Doosan Corporation and are excluded from this Robotics issuer edge."
    },
    {
      "id": "TK28_ROBOTIS_NV",
      "publisher": "NVIDIA",
      "title": "Isaac ROS 5.0 advances agentic open-source robotics",
      "url": "https://blogs.nvidia.com/blog/isaac-ros-5-0-agentic-open-source-robotics/",
      "date": "2026-09-22",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Names ROBOTIS AI Worker integrating Isaac ROS perception and cuMotion manipulation. Open-source software use is not GPU purchase evidence."
    },
    {
      "id": "TK28_NEUROMEKA_IR",
      "publisher": "Neuromeka",
      "title": "April 2026 IR summary, page19 GPU holdings and plans",
      "url": "https://s3.ap-northeast-2.amazonaws.com/landing.neuromeka.com/upload/IRBook/NRMK_IRBook_260407_KOR_summary.pdf",
      "date": "2026-04-07",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Document date from issuer filename. Korean page19 downloaded and visually checked: eight RTX PRO6000 Blackwell GPUs owned, additional RTX5090-class GPUs, and separate expansion plans. No direct NVIDIA contract asserted."
    },
    {
      "id": "TK28_MOBIS_BOSTON",
      "publisher": "Hyundai Mobis",
      "title": "Strategic collaboration framework with Boston Dynamics",
      "url": "https://www.mobis.com/en/aboutus/press.do?category=press&idx=6159",
      "date": "2026-01-08",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Posted Jan8, event Jan7. Explicit agreement to supply actuators for Atlas, identifying first robotics customer; future mass production not counted as deliveries."
    },
    {
      "id": "TK28_MOBIS_QCOM",
      "publisher": "Hyundai Mobis",
      "title": "Comprehensive agreement with Qualcomm on SDV architecture for ADAS",
      "url": "https://www.mobis.com/en/aboutus/press.do?category=press&idx=6160",
      "date": "2026-01-08",
      "type": "primary",
      "retrieved": "2026-12-01",
      "note": "Posted Jan8, MOU Jan7. Snapdragon Ride Flex integrated driving and parking solution co-development, not a confirmed vehicle production award."
    },
    {
      "id": "P28U_AEP_GOOG",
      "publisher": "American Electric Power",
      "title": "AEP Advances Innovative Energy Solution for Google with 702MW of Bloom Fuel Cells",
      "url": "https://www.aep.com/news/stories/view/12314/",
      "date": "2026-10-14",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_BKR_GOOG",
      "publisher": "Baker Hughes",
      "title": "Baker Hughes Develops AI-Enabled Power Optimization and Sustainability Solutions for Data Centers with Google Cloud Technology",
      "url": "https://investors.bakerhughes.com/news/press-releases/news-details/2026/Baker-Hughes-Develops-AI-Enabled-Power-Optimization-and-Sustainability-Solutions-for-Data-Centers-with-Google-Cloud-Technology/default.aspx",
      "date": "2026-03-24",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_GEHC_NVDA",
      "publisher": "GE HealthCare",
      "title": "GE HealthCare introduces advanced imaging solutions powered by NVIDIA technology to support timely diagnoses and streamlined clinical workflows",
      "url": "https://investor.gehealthcare.com/news-releases/news-release-details/ge-healthcare-introduces-advanced-imaging-solutions-powered",
      "date": "2025-12-02",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_ISRG_NVDA",
      "publisher": "MedTech Dive",
      "title": "Intuitive CEO drills down on da Vinci 5 rollout, force feedback debate",
      "url": "https://www.medtechdive.com/news/Intuitive-Surgical-da-Vinci-5-robot-JP-Morgan/737575/",
      "date": "2025-01-16",
      "retrieved": "2026-12-01",
      "type": "secondary"
    },
    {
      "id": "P28U_SENSE_HUAWEI",
      "publisher": "SenseTime",
      "title": "SenseTime Group Reports Record High Revenue of Over RMB 5 billion in 2025; Second Half EBITDA Turns Positive",
      "url": "https://sensetime.com/en/news/51170581",
      "date": "2026-03-26",
      "retrieved": "2026-12-01",
      "type": "primary",
      "notes": "Article header dated March 26; legacy newsroom index dated March 25. Use article-header date; neither is the event date of all reported 2025 integrations."
    },
    {
      "id": "P28U_KINGDEE_MODELS",
      "publisher": "Kingdee International",
      "title": "Kingdee International Announces FY2025 Annual Results: Cloud Subscription Revenue Increased by 20.9%; Adjusted Net Profit Reached RMB232 Million",
      "url": "https://www.kingdee.com/global/2026/03/23/kingdee-international-announces-fy2025-annual-results-cloud-subscription-revenue-increased-by-20-9-adjusted-net-profit-reached-rmb232-million/",
      "date": "2026-03-23",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_TELECOM_HUAWEI",
      "publisher": "Huawei",
      "title": "China Telecom and Huawei Debut 5G-A Intelligent Ultra Pooling Uplink Technology",
      "url": "https://www.huawei.com/en/news/2025/6/5g-a-mobileai-ai-centric",
      "date": "2025-06-19",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_TOWER_2025",
      "publisher": "China Tower via HKEX",
      "title": "Interim Report 2025 — Notes 1 and 22: named telecom shareholders and related-party services",
      "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0827/2025082700391.pdf",
      "date": "2025-08-27",
      "retrieved": "2026-12-01",
      "type": "primary",
      "alternate_url": "https://doc.irasia.com/listco/hk/chinatower/interim/2025/intrep.pdf"
    },
    {
      "id": "P28U_KC_2025",
      "publisher": "Kingsoft Cloud Holdings Limited / SEC",
      "title": "Kingsoft Cloud Holdings Limited — 2025 Form 20-F",
      "url": "https://www.sec.gov/Archives/edgar/data/1795589/000110465926047100/kc-20251231x20f.htm",
      "date": "2026-04-23",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "P28U_HUAWEI_ID",
      "publisher": "Huawei",
      "title": "Corporate Information",
      "url": "https://www.huawei.com/en/corporate-information",
      "date": null,
      "retrieved": "2026-12-01",
      "type": "primary",
      "notes": "Undated live corporate identity page; retrieved December 1, 2026. No listing inferred from location; page explicitly describes employee private ownership."
    },
    {
      "id": "P28U_HUAWEI_LEGAL",
      "publisher": "United Nations Global Compact",
      "title": "Huawei Technologies Co. Ltd. — participant register",
      "url": "https://unglobalcompact.org/what-is-gc/participants/4968",
      "date": null,
      "retrieved": "2026-12-01",
      "type": "primary",
      "notes": "Undated current organization register explicitly identifies legal name, China and privately held ownership; not a listing-exchange verification."
    }
  ],
  "relationships": [
    {
      "id": "JP28_01",
      "from": "E_KEYENCE",
      "to": "A_FANUC",
      "class": "Co-development",
      "label": "VS vision / FANUC robot integration",
      "detail": "KEYENCE publishes FANUC-specific VS vision-system connection manuals and robot programs.",
      "source_ids": [
        "JP28_KEYENCE"
      ],
      "date": "2025-08-05",
      "status": "documented",
      "grade": "A",
      "stage": "published technical integration",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Interface support only: no assertion of joint R&D, FANUC purchasing cameras, commercial volume or autonomous-robot performance.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_02",
      "from": "E_SMC",
      "to": "X_UR",
      "class": "Co-development",
      "label": "LEHR gripper / UR cobot training integration",
      "detail": "SMC Singapore reports collaboration using its LEHR electric gripper in Universal Robots training; SMC also documents UR-certified product integration.",
      "source_ids": [
        "JP28_SMC",
        "JP28_SMC_PRODUCTS"
      ],
      "date": "2025-02",
      "status": "documented",
      "grade": "A",
      "stage": "training and certified product integration",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Month-level date only. Training integration is not evidence of UR buying grippers for all cobots; cash terms UNKNOWN.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_03",
      "from": "E_THK",
      "to": "A_FANUC",
      "class": "Co-development",
      "label": "Tool-monitoring AI / FANUC CNC integration",
      "detail": "THK released direct FANUC CNC connectivity for tool-monitoring AI, combining controller data with current-sensor measurements.",
      "source_ids": [
        "JP28_THK"
      ],
      "date": "2025-11-18",
      "status": "documented",
      "grade": "A",
      "stage": "published technical integration",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Not a supply contract or assertion that FANUC buys THK linear-motion parts. Product integration does not establish installed fleet size.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_04",
      "from": "E_DAIFUKU",
      "to": "X_TSMC",
      "class": "EDA/tooling",
      "label": "Fab automation equipment and support",
      "detail": "TSMC identifies Daifuku as its 2026 award recipient for fab automation.",
      "source_ids": [
        "JP28_TSMC"
      ],
      "date": "2026-11-17",
      "status": "documented",
      "grade": "A",
      "stage": "named supplier support",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Award confirms supplier relationship, not named fab deployment, model, volume, exclusivity or payment amount.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_05",
      "from": "E_MELCO",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "Chip-to-Grid power/cooling reference designs",
      "detail": "Mitsubishi Electric's MEPPI subsidiary released reference designs supporting NVIDIA Vera Rubin NVL72 infrastructure.",
      "source_ids": [
        "JP28_MELCO"
      ],
      "date": "2026-09-24",
      "status": "documented",
      "grade": "A",
      "stage": "published reference-design integration",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Design enablement, not NVIDIA procurement or completed data-center delivery; end-customer demand and contract values UNKNOWN.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_06",
      "from": "E_DENSO",
      "to": "H_HORIZON",
      "class": "Co-development",
      "label": "China assisted-driving joint development",
      "detail": "DENSO and Horizon announced integrated assisted-driving collaboration tailored to China's road conditions; DENSO's 2026 report retains the alliance.",
      "source_ids": [
        "JP28_DENSO",
        "JP28_DENSO_2026"
      ],
      "date": "2025-04-24",
      "status": "announced",
      "grade": "A",
      "stage": "strategic development alliance",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "No inference of production rollout, specific vehicle customer, exclusive chip sourcing or recognized revenue.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_07",
      "from": "E_FURUKAWA",
      "to": "X_NTT",
      "class": "Co-development",
      "label": "Optical-chiplet process R&D",
      "detail": "Furukawa and NTT-group participants joined an optical-chiplet production-technology project: Furukawa contributes compound-semiconductor process work; NTT Innovative Devices handles manufacturing/testing and NTT advises.",
      "source_ids": [
        "JP28_FURUKAWA"
      ],
      "date": "2026-10-20",
      "status": "announced",
      "grade": "A",
      "stage": "NEDO-selected joint process development",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Group-level NTT node includes explicitly named subsidiary. Pilot-line development is not qualified volume output or a customer purchase; funding allocations UNKNOWN.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_08",
      "from": "E_FUJIKURA",
      "to": "X_CORNING",
      "class": "Co-development",
      "label": "800G-plus transceiver fiber development",
      "detail": "Fujikura and Corning jointly developed TitaniaBend PANDA polarization-maintaining fiber and announced FY2025 samples.",
      "source_ids": [
        "JP28_FUJIKURA"
      ],
      "date": "2025-03-04",
      "status": "announced",
      "grade": "A",
      "stage": "joint product development / sample launch",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "No assertion of current mass-production volume, hyperscaler buyers, sales concentration or one-way fiber procurement.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_09",
      "from": "E_LASERTEC",
      "to": "X_TSMC",
      "class": "EDA/tooling",
      "label": "Inspection/metrology production support",
      "detail": "TSMC's November 2026 awards identify Lasertec as a production-support supplier; the FY2026 filing transcription also names TSMC as a customer.",
      "source_ids": [
        "JP28_TSMC",
        "JP28_LASERTEC_FILING"
      ],
      "date": "2026-11-17",
      "status": "documented",
      "grade": "A",
      "stage": "named supplier support",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "No specific ACTIS generation, fab-node allocation, exclusivity or cash receipts inferred.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_10",
      "from": "E_LASERTEC",
      "to": "N_INTC",
      "class": "EDA/tooling",
      "label": "Inspection/metrology supply and support",
      "detail": "Lasertec identifies Intel's 2025 EPIC supplier recognition; the FY2026 filing transcription names Intel in customer sales.",
      "source_ids": [
        "JP28_LASERTEC_INTEL",
        "JP28_LASERTEC_FILING"
      ],
      "date": "2026-09-24",
      "status": "documented",
      "grade": "B",
      "stage": "reported FY2026 customer; primary 2025 supplier corroboration",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Primary award evidence is from 2025; FY2026 corroboration is a third-party filing transcription. Does not identify exact tool model or payment timing.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_11",
      "from": "E_LASERTEC",
      "to": "X_SAMSUNG",
      "class": "EDA/tooling",
      "label": "Inspection/metrology equipment and services",
      "detail": "The FY2026 securities-report transcription lists Samsung Electronics among Lasertec's named customers.",
      "source_ids": [
        "JP28_LASERTEC_FILING"
      ],
      "date": "2026-09-24",
      "status": "documented",
      "grade": "B",
      "stage": "reported regulatory-filing customer disclosure",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "Original filing copy not retrieved in this pass; third-party transcription clearly marked. Customer totals do not reveal product mix, factories, future orders or actual cash receipts.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "JP28_12",
      "from": "E_ACCRETECH",
      "to": "A_ADV",
      "class": "Co-development",
      "label": "Die-level prober joint development",
      "detail": "ACCRETECH's February 2026 earnings Q&A confirms its December 2025 joint-development announcement with Advantest for die-level probers.",
      "source_ids": [
        "JP28_ACCRETECH"
      ],
      "date": "2026-02-06",
      "status": "announced",
      "grade": "A",
      "stage": "joint product development",
      "review_date": "2026-12-01",
      "phase": "December priority-28 research",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; applicable product classification, destination, license and end-use restrictions UNKNOWN.",
      "limits": "No assumption of finished product qualification or shipments. Management declined to quantify anticipated market size.",
      "layer": "priority28",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "TK28_13",
      "from": "E_VOLTRONIC",
      "to": "N_VRT",
      "class": "Manufacturing",
      "label": "Power-electronics ODM customer (2025 testimony)",
      "detail": "Voltronic's president/chairman names Vertiv among its design-and-manufacturing customers in an August2025 interview.",
      "source_ids": [
        "TK28_VOLTRONIC_CEO"
      ],
      "date": "2025-08-07",
      "status": "documented",
      "stage": "dated_management_customer_attestation",
      "grade": "A",
      "lane": "Power-electronics ODM to infrastructure brands",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Relationship attested as of August2025; December2026 continuity UNKNOWN. Exact product, SKU, volume, contract entity and AI data-center deployment UNKNOWN. Reverse cash is directional inference, not a disclosed payment.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_01",
      "from": "X_INFINEON",
      "to": "E_FSP",
      "class": "Component",
      "label": "CoolMOS and CoolSiC power components",
      "detail": "FSP specifies Infineon switching devices in its MEGA PM 1200W PSU.",
      "source_ids": [
        "TK28_FSP_BOM"
      ],
      "date": "2026-12-01",
      "date_kind": "observation",
      "status": "documented",
      "stage": "named_component_in_product",
      "grade": "A",
      "lane": "Power conversion components",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Undated product specification; quantity, direct procurement channel and payment terms UNKNOWN. This is an ATX PSU design, not proof of hyperscaler rack-power orders.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_02",
      "from": "N_INTC",
      "to": "E_FSP",
      "class": "Co-development",
      "label": "12VO TFX PSU co-development",
      "detail": "Intel and FSP describe joint development of a new 12VO TFX power supply.",
      "source_ids": [
        "TK28_FSP_INTEL",
        "TK28_FSP_INTEL_CORR"
      ],
      "date": "2025-05-22",
      "status": "documented",
      "stage": "co_development",
      "grade": "A",
      "lane": "Power architecture integration",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Technical collaboration, not Intel purchasing PSUs. No completed volume ramp or paid licensing inferred.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_03",
      "from": "E_NANYA",
      "to": "U_nasdaq_SNDK",
      "class": "Component",
      "label": "Multiyear DRAM sourcing agreement",
      "detail": "Sandisk Technologies entered a concurrent arrangement for Nanya to supply DRAM products.",
      "source_ids": [
        "TK28_NANYA_SNDK"
      ],
      "date": "2026-03-25",
      "status": "announced",
      "stage": "supply_agreement",
      "grade": "A",
      "lane": "DRAM to storage systems",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Counterparty is Sandisk's subsidiary, represented by listed parent. Supply value, volume and shipments UNKNOWN. Separate equity financing is not reversed into product cash flow.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_04",
      "from": "E_NANYA",
      "to": "E_KIOXIA",
      "class": "Component",
      "label": "Long-term DRAM for SSDs",
      "detail": "Kioxia Corporation disclosed a long-term DRAM supply agreement with Nanya to support its SSD business.",
      "source_ids": [
        "TK28_NANYA_KIOXIA"
      ],
      "date": "2026-03-25",
      "status": "announced",
      "stage": "supply_agreement",
      "grade": "A",
      "lane": "DRAM to storage systems",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Operating subsidiary represented by Kioxia Holdings. No shipment quantity, realized revenue, exclusive allocation or contract economics inferred from equity investment.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_05",
      "from": "E_WINBOND",
      "to": "N_STM",
      "class": "Co-development",
      "label": "STM32 memory integration and validation",
      "detail": "Winbond memory is integrated and validated for named STM32 MCU and MPU platforms.",
      "source_ids": [
        "TK28_WINBOND_ST",
        "TK28_WINBOND_ST_CURRENT"
      ],
      "date": "2023-03-08",
      "status": "documented",
      "stage": "validated_technical_integration",
      "grade": "A",
      "lane": "Memory and embedded edge platforms",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Original 2023 relationship remains corroborated on a current undated page; not a 2026 launch. Common end-customer integration does not establish ST as buyer or prove bilateral revenue.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_06",
      "from": "N_ARM",
      "to": "E_DBHITEK",
      "class": "Compute/IP",
      "label": "Arm foundry memory libraries",
      "detail": "DB HiTek names Arm among verified IP providers and shows Arm libraries for foundry process families.",
      "source_ids": [
        "TK28_DB_IP"
      ],
      "date": "2026-12-01",
      "date_kind": "observation",
      "status": "documented",
      "stage": "verified_ip_library_availability",
      "grade": "A",
      "lane": "IP to foundry ecosystem",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Current undated technical directory, not a newly dated license award. Licensing payer, royalty economics, use by a particular chip customer and renewal term UNKNOWN.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN.",
      "propagation": false,
      "propagation_reason": "Installed use or technical availability only; an ongoing commercial flow requiring interruption is UNKNOWN."
    },
    {
      "id": "TK28_07",
      "from": "N_SNPS",
      "to": "E_DBHITEK",
      "class": "Compute/IP",
      "label": "Synopsys memory and NVM IP",
      "detail": "DB HiTek identifies Synopsys verified memory libraries and nonvolatile-memory IP for its foundry ecosystem.",
      "source_ids": [
        "TK28_DB_IP"
      ],
      "date": "2026-12-01",
      "date_kind": "observation",
      "status": "documented",
      "stage": "verified_ip_library_availability",
      "grade": "A",
      "lane": "IP to foundry ecosystem",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Not evidence for all Synopsys EDA tool purchases. Directory observation date is not contract date; financial terms and direct purchaser UNKNOWN.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN.",
      "propagation": false,
      "propagation_reason": "Installed use or technical availability only; an ongoing commercial flow requiring interruption is UNKNOWN."
    },
    {
      "id": "TK28_08",
      "from": "N_NVDA",
      "to": "E_DOOSAN",
      "class": "Co-development",
      "label": "Agentic Robot OS integration",
      "detail": "Doosan Robotics is developing its robot platform with NVIDIA simulation, physical-AI tools and Jetson Thor edge computing.",
      "source_ids": [
        "TK28_DOOSAN_NV"
      ],
      "date": "2026-06-08",
      "status": "announced",
      "stage": "robotics_platform_development",
      "grade": "A",
      "lane": "Simulation and compute to robotics",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Development disclosure does not prove production deployment or GPU procurement. This node is Doosan Robotics; other Doosan affiliates' power or copper-clad laminate relationships are excluded.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_09",
      "from": "N_NVDA",
      "to": "E_ROBOTIS",
      "class": "Cloud/software",
      "label": "Isaac ROS and cuMotion integration",
      "detail": "ROBOTIS integrates NVIDIA robot perception and manipulation software into its AI Worker system.",
      "source_ids": [
        "TK28_ROBOTIS_NV"
      ],
      "date": "2026-09-22",
      "status": "documented",
      "stage": "software_integration",
      "grade": "A",
      "lane": "Software to robot autonomy",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Named software integration, not a GPU purchase order or revenue commitment; the release describes free open-source tooling.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN.",
      "propagation": false,
      "propagation_reason": "Installed use or technical availability only; an ongoing commercial flow requiring interruption is UNKNOWN."
    },
    {
      "id": "TK28_10",
      "from": "N_NVDA",
      "to": "E_NEUROMEKA",
      "class": "Compute/IP",
      "label": "Blackwell GPU research infrastructure",
      "detail": "Neuromeka reports owning eight RTX PRO6000 Blackwell GPUs and other RTX5090-class hardware for physical-AI research.",
      "source_ids": [
        "TK28_NEUROMEKA_IR"
      ],
      "date": "2026-04-07",
      "status": "documented",
      "stage": "installed_compute_use",
      "grade": "A",
      "lane": "Compute to robotics research",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "End-user hardware use is verified; direct NVIDIA supplier contract versus system integrator/distributor UNKNOWN. Additional servers and data-center plans are not counted as installed capacity.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN.",
      "propagation": false,
      "propagation_reason": "Installed use or technical availability only; an ongoing commercial flow requiring interruption is UNKNOWN."
    },
    {
      "id": "TK28_11",
      "from": "E_MOBIS",
      "to": "X_BOSTON",
      "class": "Component",
      "label": "Atlas actuator supply framework",
      "detail": "Hyundai Mobis agreed to supply actuators for Boston Dynamics' next-generation Atlas robot.",
      "source_ids": [
        "TK28_MOBIS_BOSTON"
      ],
      "date": "2026-01-08",
      "status": "announced",
      "stage": "supply_framework",
      "grade": "A",
      "lane": "Actuators to humanoid robotics",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Future supply relationship; realized delivery, order volume and cash payments UNKNOWN. Hyundai group robot-factory targets are not current demand.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "TK28_12",
      "from": "N_QCOM",
      "to": "E_MOBIS",
      "class": "Co-development",
      "label": "Snapdragon Ride Flex ADAS collaboration",
      "detail": "Qualcomm Technologies and Hyundai Mobis agreed to jointly develop integrated driving, parking and SDV solutions.",
      "source_ids": [
        "TK28_MOBIS_QCOM"
      ],
      "date": "2026-01-08",
      "status": "announced",
      "stage": "mou_co_development",
      "grade": "A",
      "lane": "Compute and software to autonomy",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Qualcomm operating subsidiary represented by listed parent. MOU and target markets do not establish signed vehicle customer orders or production shipments.",
      "layer": "priority28",
      "phase": "December priority-28 research",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product, destination, license and end-use applicability UNKNOWN."
    },
    {
      "id": "P28U01",
      "from": "U_nasdaq_AEP",
      "to": "N_GOOG",
      "class": "Component",
      "label": "Contracted future data-center electricity",
      "detail": "AEP announced a 20-year PPA: Google will buy electricity from Cheyenne Fuel Cell LLC, which AEP owns and controls at 92%. The project uses 702 MW of Bloom fuel cells; full operation is planned for end-2028.",
      "source_ids": [
        "P28U_AEP_GOOG"
      ],
      "date": "2026-10-14",
      "status": "announced",
      "stage": "CONTRACTED_FUTURE_SUPPLY",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Power supply for AI data centers",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_GOOG → U_nasdaq_AEP",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "No present electricity delivery inferred. This is not a tariff-participation edge; the named PPA is the evidence. AEP-level mapping represents its controlled project entity. Capital investment is not customer cash; payment amounts and milestones remain UNKNOWN.",
      "policy_ids": []
    },
    {
      "id": "P28U02",
      "from": "U_nasdaq_BKR",
      "to": "N_GOOG",
      "class": "Co-development",
      "label": "Data-center power optimization R&D",
      "detail": "Baker Hughes and Google Cloud announced development of AI-enabled data-center power-optimization and sustainability solutions, combining Baker Hughes energy-domain capabilities with Google Cloud AI and analytics.",
      "source_ids": [
        "P28U_BKR_GOOG"
      ],
      "date": "2026-03-24",
      "status": "announced",
      "stage": "ANNOUNCED_SOLUTION_DEVELOPMENT",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "AI data-center energy optimization",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Not a turbine purchase by Google, deployed customer project or evidence of revenue. Commercial terms and completed deployment remain UNKNOWN.",
      "policy_ids": []
    },
    {
      "id": "P28U03",
      "from": "N_NVDA",
      "to": "U_nasdaq_GEHC",
      "class": "Compute/IP",
      "label": "GPU integration in medical imaging",
      "detail": "GE HealthCare disclosed that Vivid Pioneer uses two professional NVIDIA GPUs for imaging workloads; its Pristina Recon DL reconstruction also uses NVIDIA accelerated computing.",
      "source_ids": [
        "P28U_GEHC_NVDA"
      ],
      "date": "2025-12-02",
      "status": "historical",
      "stage": "DOCUMENTED_PRODUCT_INTEGRATION",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Accelerated compute for imaging and clinical AI",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_nasdaq_GEHC → N_NVDA",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Historical product disclosure, not proof of unchanged December 2026 sourcing. Other products mentioned in the same release were pending FDA clearance; they are excluded from this claim. Contracting intermediary, quantities and payments UNKNOWN.",
      "policy_ids": []
    },
    {
      "id": "P28U04",
      "from": "N_NVDA",
      "to": "U_nasdaq_ISRG",
      "class": "Co-development",
      "label": "Reported da Vinci 5 compute collaboration",
      "detail": "MedTech Dive's report of CEO Gary Guthart's January 2025 investor presentation says da Vinci 5's expanded computing capability was built with NVIDIA to support machine learning and AI.",
      "source_ids": [
        "P28U_ISRG_NVDA"
      ],
      "date": "2025-01-16",
      "status": "historical",
      "stage": "REPORTED_PLATFORM_CO_DEVELOPMENT",
      "grade": "B",
      "phase": "December priority-28 research",
      "lane": "Surgical robotics compute",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Grade B: named counterparty reported by an industry publication, not independently confirmed in a primary named-supplier document during this pass. No GPU SKU, current order, autonomy claim or volume inferred.",
      "policy_ids": []
    },
    {
      "id": "P28U05",
      "from": "P_HUAWEI",
      "to": "H_SENSETIME",
      "class": "Co-development",
      "label": "SenseCore computing-platform integration",
      "detail": "SenseTime's FY2025 results identify Huawei Ascend among the chip partners with which SenseCore launched its Computing Power Mall.",
      "source_ids": [
        "P28U_SENSE_HUAWEI"
      ],
      "date": "2026-03-26",
      "status": "documented",
      "stage": "REPORTED_OPERATIONAL_PLATFORM_INTEGRATION",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Domestic accelerator and AI-cloud integration",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Company-reported collaboration for 2025; not a disclosed chip supply order, procurement quantity, exclusivity or evidence that all SenseCore capacity is Huawei-based.",
      "policy_ids": []
    },
    {
      "id": "P28U06",
      "from": "H_ALIBABA",
      "to": "H_KINGDEE",
      "class": "Co-development",
      "label": "Large-model integration into enterprise AI",
      "detail": "Kingdee's FY2025 results name Alibaba Cloud as a partner in integrating mainstream large-model capabilities into Kingdee's AI product ecosystem.",
      "source_ids": [
        "P28U_KINGDEE_MODELS"
      ],
      "date": "2026-03-23",
      "status": "documented",
      "stage": "REPORTED_PRODUCT_ECOSYSTEM_INTEGRATION",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Enterprise AI model and cloud integration",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Named integration collaboration, not a disclosed cloud-purchase contract or model royalty. No supplier exclusivity, exact model SKU or transaction amount established.",
      "policy_ids": []
    },
    {
      "id": "P28U07",
      "from": "P_HUAWEI",
      "to": "H_KINGDEE",
      "class": "Co-development",
      "label": "Cloud and model integration into enterprise AI",
      "detail": "Kingdee's FY2025 results also name Huawei Cloud in its cooperation to integrate large-model capabilities into enterprise AI products.",
      "source_ids": [
        "P28U_KINGDEE_MODELS"
      ],
      "date": "2026-03-23",
      "status": "documented",
      "stage": "REPORTED_PRODUCT_ECOSYSTEM_INTEGRATION",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Enterprise AI model and cloud integration",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Huawei Cloud is represented within the Huawei group bridge node. The release does not disclose a hardware purchase, commercial payment or exact model SKU.",
      "policy_ids": []
    },
    {
      "id": "P28U08",
      "from": "P_HUAWEI",
      "to": "U_hkex_0728",
      "class": "Co-development",
      "label": "5G-A intelligent uplink technology",
      "detail": "China Telecom and Huawei jointly launched intelligent ultra-pooling uplink technology using AI-assisted orchestration for 5G-A mobile-AI applications.",
      "source_ids": [
        "P28U_TELECOM_HUAWEI"
      ],
      "date": "2025-06-19",
      "status": "historical",
      "stage": "JOINT_TECHNOLOGY_LAUNCH",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Network infrastructure enabling mobile and embodied AI",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Historical joint technology launch. Not evidence of fleet-wide installed equipment, deployment counts or a procurement award. Cash and ongoing December 2026 scope UNKNOWN.",
      "policy_ids": []
    },
    {
      "id": "P28U09",
      "from": "U_hkex_0788",
      "to": "U_hkex_0728",
      "class": "Component",
      "label": "Tower and DAS services to China Telecom",
      "detail": "China Tower's interim report documents tower and distributed-antenna services under its 2023–2027 agreements with the three named telecom shareholders; actual first-half 2025 related-party service activity is reported.",
      "source_ids": [
        "P28U_TOWER_2025"
      ],
      "date": "2025-08-27",
      "status": "historical",
      "stage": "OPERATING_SERVICE_FRAMEWORK",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Physical telecom infrastructure beneath cloud and edge AI",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_hkex_0728 → U_hkex_0788",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Historical service evidence; contract term through 2027 is not proof of December 2026 volumes. Exact counterparty: China Telecom Corporation Limited. No AI-specific traffic attribution or payment amount inferred.",
      "policy_ids": []
    },
    {
      "id": "P28U10",
      "from": "U_hkex_0788",
      "to": "H_CHINAMOBILE",
      "class": "Component",
      "label": "Tower and DAS services to China Mobile",
      "detail": "China Tower's interim report documents tower and distributed-antenna services under its 2023–2027 agreements with the three named telecom shareholders; actual first-half 2025 related-party service activity is reported.",
      "source_ids": [
        "P28U_TOWER_2025"
      ],
      "date": "2025-08-27",
      "status": "historical",
      "stage": "OPERATING_SERVICE_FRAMEWORK",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Physical telecom infrastructure beneath cloud and edge AI",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "H_CHINAMOBILE → U_hkex_0788",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Historical service evidence; contract term through 2027 is not proof of December 2026 volumes. Exact counterparty: China Mobile Communication Company Limited and provincial entities, mapped to the listed group rather than ultimate state owner. No AI-specific traffic attribution or payment amount inferred.",
      "policy_ids": []
    },
    {
      "id": "P28U11",
      "from": "U_hkex_0788",
      "to": "H_CHINAUNICOM",
      "class": "Component",
      "label": "Tower and DAS services to China Unicom",
      "detail": "China Tower's interim report documents tower and distributed-antenna services under its 2023–2027 agreements with the three named telecom shareholders; actual first-half 2025 related-party service activity is reported.",
      "source_ids": [
        "P28U_TOWER_2025"
      ],
      "date": "2025-08-27",
      "status": "historical",
      "stage": "OPERATING_SERVICE_FRAMEWORK",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Physical telecom infrastructure beneath cloud and edge AI",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": true,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "H_CHINAUNICOM → U_hkex_0788",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Historical service evidence; contract term through 2027 is not proof of December 2026 volumes. Exact counterparty: China United Network Communications Corporation Limited and provincial entities, mapped to the listed group rather than ultimate state owner. No AI-specific traffic attribution or payment amount inferred.",
      "policy_ids": []
    },
    {
      "id": "P28U12",
      "from": "P28_KINGSOFTCLOUD",
      "to": "U_hkex_3888",
      "class": "Cloud/software",
      "label": "Cloud services to Kingsoft Group",
      "detail": "Kingsoft Cloud's 2025 Form 20-F reports public-cloud and enterprise-cloud service revenue from Kingsoft Group, its related-party customer.",
      "source_ids": [
        "P28U_KC_2025"
      ],
      "date": "2026-04-23",
      "status": "documented",
      "stage": "REPORTED_SERVICE_REVENUE",
      "grade": "A",
      "phase": "December priority-28 research",
      "lane": "Distinct cloud operating entity and enterprise software customer",
      "review_date": "2026-12-01",
      "layer": "priority28",
      "supersedes": [],
      "historical": false,
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_hkex_3888 → P28_KINGSOFTCLOUD",
      "amount": null,
      "policy_exposure": "Analyst screening only; no policy restriction, exemption or scenario loss is established by this relationship source. Product, entity and jurisdiction-specific exposure remains UNKNOWN.",
      "limits": "Kingsoft Cloud (KC / 3896) is a separately listed issuer and associate, not automatically a consolidated unit of Kingsoft Corporation (3888). This edge represents disclosed 2025 services only; revenue is not cash received. No borrowing of the cloud issuer's supplier relationships into the parent.",
      "policy_ids": []
    }
  ],
  "additional_nodes": [
    {
      "id": "X_CORNING",
      "name": "Corning",
      "legal_name": "Corning Incorporated",
      "symbol": "GLW",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "sector": "Optical fiber and connectivity",
      "role": "Optical fiber/materials counterparty to Fujikura joint development",
      "universe_membership": "external listed supplement; outside frozen Nasdaq-100 and HKEX Core-100",
      "source_ids": [
        "JP28_CORNING_ID",
        "JP28_FUJIKURA"
      ],
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "NYSE",
      "listing_sources": [
        "JP28_CORNING_ID",
        "JP28_FUJIKURA"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Corning Incorporated"
    },
    {
      "id": "X_NTT",
      "name": "NTT",
      "legal_name": "NTT, Inc.",
      "symbol": "9432",
      "exchange": "TSE Prime",
      "market": "Japan",
      "listed": true,
      "sector": "Telecom / photonics / data infrastructure",
      "role": "NTT group optical-chiplet R&D; subsidiary NTT Innovative Devices explicitly named",
      "universe_membership": "external listed supplement; outside frozen universes",
      "source_ids": [
        "JP28_NTT_ID",
        "JP28_FURUKAWA"
      ],
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "TSE Prime",
      "listing_sources": [
        "JP28_NTT_ID",
        "JP28_FURUKAWA"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "NTT, Inc."
    },
    {
      "id": "X_UR",
      "name": "Universal Robots",
      "legal_name": "Universal Robots operating brand within Teradyne Robotics A/S",
      "symbol": null,
      "exchange": null,
      "market": "External / private",
      "listed": false,
      "sector": "Collaborative robotics",
      "role": "Cobot product platform and training integration with SMC",
      "parent": "Teradyne, Inc.",
      "universe_membership": "external private operating-business context; not a separately listed issuer",
      "source_ids": [
        "JP28_UR_ID",
        "JP28_SMC"
      ],
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "limits": "Teradyne's 2026 exhibit calls Teradyne Robotics A/S the successor to the Universal Robots A/S / Mobile Industrial Robots A/S merger. Do not present UR as an independent public company.",
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "Not separately listed",
      "listing_sources": [
        "JP28_UR_ID",
        "JP28_SMC"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Universal Robots operating brand within Teradyne Robotics A/S"
    },
    {
      "id": "N_VRT",
      "name": "Vertiv",
      "legal_name": "Vertiv Holdings Co",
      "symbol": "VRT",
      "exchange": "New York Stock Exchange",
      "market": "U.S.-listed",
      "country": "United States",
      "role": "Critical digital infrastructure power, cooling and services; named Voltronic ODM customer",
      "listing_status": "CONFIRMED",
      "identity_source_ids": [
        "TK28_VERTIV_ID"
      ],
      "listing_evidence_date": "2026-10-28",
      "market_cap_usd": null,
      "phase": "priority28-20261201",
      "reason": "Essential named customer bridging Voltronic into the infrastructure network; additive issuer only, not inserted into frozen Nasdaq-100.",
      "listed": true,
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "New York Stock Exchange",
      "listing_sources": [
        "TK28_VERTIV_ID"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Vertiv Holdings Co"
    },
    {
      "id": "E_KIOXIA",
      "name": "Kioxia Holdings",
      "legal_name": "Kioxia Holdings Corporation",
      "symbol": "285A",
      "exchange": "Tokyo Stock Exchange Prime",
      "market": "Japan",
      "country": "Japan",
      "role": "NAND flash and SSD supplier; Nanya DRAM customer through Kioxia Corporation",
      "listing_status": "CONFIRMED",
      "identity_source_ids": [
        "TK28_NANYA_KIOXIA"
      ],
      "listing_evidence_date": "2026-03-25",
      "market_cap_usd": null,
      "phase": "priority28-20261201",
      "reason": "Essential named counterparty for Nanya's current long-term DRAM supply agreement; subsidiary scope preserved, no addition to either frozen universe.",
      "listed": true,
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "Tokyo Stock Exchange Prime",
      "listing_sources": [
        "TK28_NANYA_KIOXIA"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Kioxia Holdings Corporation"
    },
    {
      "id": "P_HUAWEI",
      "name": "Huawei",
      "legal_name": "Huawei Technologies Co., Ltd.",
      "symbol": "Private",
      "listed": false,
      "market": "External / private",
      "country_or_region": "China",
      "entity_scope": "Huawei operating group; Ascend and Huawei Cloud are named business lines, not separate listed securities.",
      "role": "Accelerators, telecommunications equipment and cloud infrastructure",
      "layer": "external-bridge",
      "phase": "December-priority28",
      "source_ids": [
        "P28U_HUAWEI_ID",
        "P28U_HUAWEI_LEGAL"
      ],
      "listing_status": "CONFIRMED",
      "listing_note": "Company corporate page and UN Global Compact participant register identify private ownership. Node is not assigned an exchange or public-market capitalization.",
      "market_cap": null,
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "Not separately listed",
      "listing_sources": [
        "P28U_HUAWEI_ID",
        "P28U_HUAWEI_LEGAL"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Huawei Technologies Co., Ltd."
    },
    {
      "id": "P28_KINGSOFTCLOUD",
      "name": "Kingsoft Cloud",
      "legal_name": "Kingsoft Cloud Holdings Limited",
      "symbol": "3896 / KC",
      "listed": true,
      "market": "China / Hong Kong-listed",
      "country_or_region": "Cayman Islands incorporated; principal executive office Beijing, China",
      "entity_scope": "Separate listed cloud issuer including consolidated operating subsidiaries and VIEs; not Kingsoft Corporation 3888.",
      "role": "Public and enterprise cloud infrastructure services",
      "layer": "external-bridge",
      "phase": "December-priority28",
      "source_ids": [
        "P28U_KC_2025"
      ],
      "listing_status": "CONFIRMED",
      "listings": [
        {
          "exchange": "HKEX",
          "symbol": "3896",
          "security_type": "ordinary shares"
        },
        {
          "exchange": "Nasdaq Global Select Market",
          "symbol": "KC",
          "security_type": "ADS; each represents 15 ordinary shares"
        }
      ],
      "listing_note": "SEC 2025 Form 20-F Item 9 explicitly confirms both listings; record is as disclosed April 2026, not an independently refreshed December exchange admission check.",
      "market_cap": null,
      "bridge_context": true,
      "provenance": "December priority-28 bridge supplement",
      "listing_board": "HKEX / Nasdaq Global Select Market",
      "listing_sources": [
        "P28U_KC_2025"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Kingsoft Cloud Holdings Limited"
    }
  ],
  "outcomes": [
    {
      "company_id": "E_KEYENCE",
      "status": "CONFIRMED",
      "coverage_scope": "Published technical integration only",
      "relationship_ids": [
        "JP28_01"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "KEYENCE FANUC VS robot vision manuals 2025",
          "source_urls": [
            "https://www.keyence.co.uk/support/user/vision/vs/robotvision-2d/manual/"
          ],
          "finding": "Named FANUC connection manual/programs last updated 2025-08-05."
        },
        {
          "query": "KEYENCE Toyota / NVIDIA customer deployment",
          "source_urls": [
            "https://www.keyence.co.uk/support/user/vision/vs/robotvision-2d/manual/"
          ],
          "finding": "No defensible current named purchase found in bounded search. Old Universal Robots 2018 tutorial not used as fresh customer evidence."
        }
      ],
      "remaining_gaps": [
        "Specific buyers and installed camera volumes remain UNKNOWN.",
        "Compatibility is not procurement or bilateral co-development."
      ],
      "id": "E_KEYENCE",
      "edge_ids": [
        "JP28_01"
      ],
      "reason": "Published technical integration only"
    },
    {
      "company_id": "E_SMC",
      "status": "CONFIRMED",
      "coverage_scope": "Training collaboration and certified cobot attachments",
      "relationship_ids": [
        "JP28_02"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "SMC Universal Robots collaboration LEHR training",
          "source_urls": [
            "https://www.smcsing.com.sg/wp-content/uploads/2025/02/SMC-x-UR-WEBSITE.pdf"
          ],
          "finding": "Dated publication-path PDF names real training integration, not just partner logo."
        },
        {
          "query": "SMC Universal Robots certified gripper products",
          "source_urls": [
            "https://www.smcusa.com/solutions/applications/universal-robots",
            "https://investors.teradyne.com/sec-filings/all-sec-filings/content/0001193125-26-059002/ter-ex21_1.htm"
          ],
          "finding": "Current product support and ownership identified; exact sales/customer volumes unavailable."
        }
      ],
      "remaining_gaps": [
        "Exact release day UNKNOWN; only month established.",
        "End-customer orders and UR direct purchases UNKNOWN."
      ],
      "id": "E_SMC",
      "edge_ids": [
        "JP28_02"
      ],
      "reason": "Training collaboration and certified cobot attachments"
    },
    {
      "company_id": "E_THK",
      "status": "CONFIRMED",
      "coverage_scope": "Published AI-monitoring/CNC integration",
      "relationship_ids": [
        "JP28_03"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "THK FANUC AI monitoring 2025",
          "source_urls": [
            "https://www.thk.com/eu/en/news/products/article-18112025-1.html"
          ],
          "finding": "November 2025 release documents direct CNC data integration."
        },
        {
          "query": "THK NVIDIA / robotics named customer supply",
          "source_urls": [
            "https://www.thk.com/eu/en/news/products/article-18112025-1.html"
          ],
          "finding": "No named purchase used; earlier FANUC FIELD material unnecessary once current product release established."
        }
      ],
      "remaining_gaps": [
        "Hardware supply contracts to FANUC remain UNKNOWN."
      ],
      "id": "E_THK",
      "edge_ids": [
        "JP28_03"
      ],
      "reason": "Published AI-monitoring/CNC integration"
    },
    {
      "company_id": "E_DAIFUKU",
      "status": "CONFIRMED",
      "coverage_scope": "Direct named foundry supplier",
      "relationship_ids": [
        "JP28_04"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "Daifuku TSMC award 2026",
          "source_urls": [
            "https://pr.tsmc.com/system/files/newspdf/attachment/47285b694a7d058b0fb829dd41a31a2f569036e7/2026%20Supply%20Chain%20Management%20Forum%20Press%20Release%20(E)-final_wmn.pdf"
          ],
          "finding": "TSMC November 17 primary supplier award confirms fab automation link."
        },
        {
          "query": "Daifuku December 1 2026 TSMC official news",
          "source_urls": [
            "https://pr.tsmc.com/system/files/newspdf/attachment/47285b694a7d058b0fb829dd41a31a2f569036e7/2026%20Supply%20Chain%20Management%20Forum%20Press%20Release%20(E)-final_wmn.pdf"
          ],
          "finding": "Daifuku local-language release also surfaced; TSMC PDF chosen because directly retrievable and buyer-authored."
        }
      ],
      "remaining_gaps": [
        "Tool models, installed fab locations and current order amounts UNKNOWN."
      ],
      "id": "E_DAIFUKU",
      "edge_ids": [
        "JP28_04"
      ],
      "reason": "Direct named foundry supplier"
    },
    {
      "company_id": "E_MELCO",
      "status": "CONFIRMED",
      "coverage_scope": "Published power/cooling reference integration",
      "relationship_ids": [
        "JP28_05"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "Mitsubishi Electric NVIDIA 2026 Chip-to-Grid",
          "source_urls": [
            "https://mm.mitsubishielectric.com/en/pr/global/2026/0924_pu/"
          ],
          "finding": "Named Vera Rubin infrastructure reference design via MEPPI."
        },
        {
          "query": "Mitsubishi Electric NVIDIA purchase versus reference design",
          "source_urls": [
            "https://mm.mitsubishielectric.com/en/pr/global/2026/0924_pu/"
          ],
          "finding": "No NVIDIA procurement inferred; end customers are not identified in this evidence."
        }
      ],
      "remaining_gaps": [
        "Named operator purchasing these reference-design systems UNKNOWN."
      ],
      "id": "E_MELCO",
      "edge_ids": [
        "JP28_05"
      ],
      "reason": "Published power/cooling reference integration"
    },
    {
      "company_id": "E_DENSO",
      "status": "CONFIRMED",
      "coverage_scope": "Strategic assisted-driving co-development",
      "relationship_ids": [
        "JP28_06"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "DENSO Horizon Robotics April 2025 partnership",
          "source_urls": [
            "https://www.horizon.auto/en/news/horizon-news/475"
          ],
          "finding": "Names both companies and China-oriented assisted-driving development."
        },
        {
          "query": "DENSO integrated report 2026 Horizon",
          "source_urls": [
            "https://www.denso.com/global/en/-/media/Global/investors/annual-report/2026/integrated-report-doc-2026-viewing-en.pdf?rev=02806889d5f9498fa7e205fe0481b511"
          ],
          "finding": "2026 issuer report corroborates alliance; old Toyota/MIRISE agreements not substituted for current deployment."
        }
      ],
      "remaining_gaps": [
        "Vehicle program, production SOP and contract economics UNKNOWN."
      ],
      "id": "E_DENSO",
      "edge_ids": [
        "JP28_06"
      ],
      "reason": "Strategic assisted-driving co-development"
    },
    {
      "company_id": "E_FURUKAWA",
      "status": "CONFIRMED",
      "coverage_scope": "Optical-chiplet process development",
      "relationship_ids": [
        "JP28_07"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "Furukawa NTT photonics 2026 joint development",
          "source_urls": [
            "https://www.furukawaelectric.com/release/2026/comp_20261020.html"
          ],
          "finding": "Release allocates roles to Furukawa, NTT Innovative Devices and NTT."
        },
        {
          "query": "NTT listing 9432 official investor FAQ",
          "source_urls": [
            "https://group.ntt/en/ir/faq/"
          ],
          "finding": "NTT external context node verified. No customer revenue inferred from NEDO selection."
        }
      ],
      "remaining_gaps": [
        "Production qualification, capacity and NTT purchases UNKNOWN."
      ],
      "id": "E_FURUKAWA",
      "edge_ids": [
        "JP28_07"
      ],
      "reason": "Optical-chiplet process development"
    },
    {
      "company_id": "E_FUJIKURA",
      "status": "CONFIRMED",
      "coverage_scope": "Named optical-fiber joint product development",
      "relationship_ids": [
        "JP28_08"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "Fujikura Corning TitaniaBend 2025",
          "source_urls": [
            "https://www.fujikura.co.jp/en/news/pressrelease/20250304titaniabend_panda_pm_fiber.html"
          ],
          "finding": "Explicit bilateral development; samples planned from FY2025."
        },
        {
          "query": "Fujikura hyperscaler customer names 2026",
          "source_urls": [
            "https://www.fujikura.co.jp/en/news/pressrelease/20250304titaniabend_panda_pm_fiber.html",
            "https://www.sec.gov/Archives/edgar/data/24741/000002474126000124/glw-20251231.htm"
          ],
          "finding": "Unnamed hyperscaler reports cannot establish buyer edges; Corning named and listing verified."
        }
      ],
      "remaining_gaps": [
        "Mass production and named hyperscaler customer orders UNKNOWN.",
        "2026 separate US Conec licenses do not imply Fujikura supplies Corning."
      ],
      "id": "E_FUJIKURA",
      "edge_ids": [
        "JP28_08"
      ],
      "reason": "Named optical-fiber joint product development"
    },
    {
      "company_id": "E_LASERTEC",
      "status": "CONFIRMED",
      "coverage_scope": "Three named semiconductor customers",
      "relationship_ids": [
        "JP28_09",
        "JP28_10",
        "JP28_11"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "Lasertec 2026 annual report main customers TSMC Intel Samsung",
          "source_urls": [
            "https://edinetdb.jp/company/E01991/text?fy=2026"
          ],
          "finding": "Identified filing S100Z32V contains FY2026 named sales table; original company page dynamically rendered; mirror retained at grade B."
        },
        {
          "query": "TSMC 2026 Lasertec award / Intel EPIC 2025",
          "source_urls": [
            "https://pr.tsmc.com/system/files/newspdf/attachment/47285b694a7d058b0fb829dd41a31a2f569036e7/2026%20Supply%20Chain%20Management%20Forum%20Press%20Release%20(E)-final_wmn.pdf",
            "https://www.lasertec.co.jp/en/sustainability/quality.html"
          ],
          "finding": "Primary supplier corroboration available for TSMC and Intel; not used to upgrade Samsung provenance."
        }
      ],
      "remaining_gaps": [
        "Obtain original regulator/company PDF to upgrade Samsung grade B.",
        "No model-specific dependency or future orders inferred from annual sales."
      ],
      "id": "E_LASERTEC",
      "edge_ids": [
        "JP28_09",
        "JP28_10",
        "JP28_11"
      ],
      "reason": "Three named semiconductor customers"
    },
    {
      "company_id": "E_ACCRETECH",
      "status": "CONFIRMED",
      "coverage_scope": "Named tester/prober co-development",
      "relationship_ids": [
        "JP28_12"
      ],
      "historical_only": false,
      "attempts": [
        {
          "query": "ACCRETECH Advantest die-level prober December 2025",
          "source_urls": [
            "https://www.accretech.com/en/ir/news/news-9159357013268312500/main/0/link/QA_2026_3q_E.pdf"
          ],
          "finding": "February 2026 company Q&A explicitly confirms joint development."
        },
        {
          "query": "ACCRETECH HBM named customers earnings 2026",
          "source_urls": [
            "https://www.accretech.com/en/ir/news/news-9159357013268312500/main/0/link/QA_2026_3q_E.pdf"
          ],
          "finding": "HBM/logic market sales do not identify buyer; generic growth numbers not turned into foundry links."
        }
      ],
      "remaining_gaps": [
        "Commercial shipment date, qualified customers and revenue UNKNOWN."
      ],
      "id": "E_ACCRETECH",
      "edge_ids": [
        "JP28_12"
      ],
      "reason": "Named tester/prober co-development"
    },
    {
      "id": "E_FSP",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_01",
        "TK28_02"
      ],
      "attempted_urls": [
        "https://www.fsplifestyle.com/en/product/MEGAPM1200W.html",
        "https://www.youtube.com/watch?v=U2J4ahN_SGc",
        "https://www.fsp-group.com/en/news-216.html"
      ],
      "reason": "Named Infineon product contents and Intel technical co-development found. Computex co-exhibitor names and GPU compatibility alone were not promoted.",
      "resolution": "Additional server-customer edges need named commercial evidence, not a booth-partner list.",
      "remaining_gaps": [
        "Additional server-customer edges need named commercial evidence, not a booth-partner list."
      ]
    },
    {
      "id": "E_VOLTRONIC",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_13"
      ],
      "attempted_urls": [
        "https://voltronicpower.com/en-US/Company",
        "https://www.twse.com.tw/pdf/en/6409_en.pdf",
        "https://finmoconf.diveinvest.net/en/voltronic/2026-q1",
        "https://financialfilings.com/filings/voltronic-6409/annual-report/2026/48075272/",
        "https://im.williamblair.com/insights/podcasts/alex-hsieh"
      ],
      "reason": "Initial bounded product/filing leads lacked a named customer. Follow-up original management interview establishes Vertiv customer relationship as of August2025. Future GPU-rack compatibility still does not establish a NVIDIA supply award.",
      "resolution": "Current contract or customer confirmation needed to establish December2026 continuity and specific products/sites. Historical semiconductor-shortage anecdotes were not promoted.",
      "remaining_gaps": [
        "Current contract or customer confirmation needed to establish December2026 continuity and specific products/sites. Historical semiconductor-shortage anecdotes were not promoted."
      ]
    },
    {
      "id": "E_NANYA",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_03",
        "TK28_04"
      ],
      "attempted_urls": [
        "https://investor.sandisk.com/static-files/c5ce24db-b748-4930-a0d8-7bb86d48679e",
        "https://ssl4.eir-parts.net/doc/285A/tdnet/2780644/00.pdf",
        "https://www.nanya.com/Content/InvestorCalendar/5692_20260413_1Q26_Investor%20Conference_EG.pdf"
      ],
      "reason": "Two issuers disclose actual DRAM supply arrangements alongside separate equity subscriptions. Old Micron technology ties and unnamed private-placement participants were not promoted.",
      "resolution": "Shipment and revenue evidence required to advance agreement stage; no equity dollars assigned to product flows.",
      "remaining_gaps": [
        "Shipment and revenue evidence required to advance agreement stage; no equity dollars assigned to product flows."
      ]
    },
    {
      "id": "E_WINBOND",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_05"
      ],
      "attempted_urls": [
        "https://www.winbond.com/hq/about-winbond/news-and-events/news/2023_0308_winbond_stmicroelectronics_partner_combine_highperformance_memory_stm32_smart_industrial_consumer_applications.html?__locale=en",
        "https://www.st.com/content/st_com/en/partner/partner-program/partnerpage/Winbond.html",
        "https://www.nxp.com/webapp/connect/displayPartnerProfile.sp?offeringId=48025&partnerId=15620"
      ],
      "reason": "Dated STM32 cooperation corroborated by current specific validation resources. Generic NXP profile was insufficient for a second relationship.",
      "resolution": "Customer procurement or supply agreement needed before any commercial cash direction.",
      "remaining_gaps": [
        "Customer procurement or supply agreement needed before any commercial cash direction."
      ]
    },
    {
      "id": "E_DBHITEK",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_06",
        "TK28_07"
      ],
      "attempted_urls": [
        "https://www.dbhitek.com/en/customer-support/ecosystem/ip-library",
        "https://financialfilings.com/filings/db-hitek-coltd/annual-report/2026/32956006/",
        "https://dbhitek-recruit.com/duty.php?scode=0003"
      ],
      "reason": "Specific verified IP libraries establish Arm and Synopsys enablement. Recruiting software names were rejected. Mirrored annual-report raw-material suppliers remain leads, not promoted edges without original filing review.",
      "resolution": "Obtain dated original DART raw-material disclosure for Shin-Etsu/Siltron lead and dated license terms if available. Current directory direct-open timeout recorded.",
      "remaining_gaps": [
        "Obtain dated original DART raw-material disclosure for Shin-Etsu/Siltron lead and dated license terms if available. Current directory direct-open timeout recorded."
      ]
    },
    {
      "id": "E_DOOSAN",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_08"
      ],
      "attempted_urls": [
        "https://www.doosan.com/en/media-center/press-release_view?id=20172799&page=7",
        "https://www.doosanrobotics.com/en/"
      ],
      "reason": "Group release explicitly separates Doosan Robotics platform work from other group companies. Only the Robotics scope was promoted.",
      "resolution": "Deployment/customer milestones needed before reclassifying development as delivered automation.",
      "remaining_gaps": [
        "Deployment/customer milestones needed before reclassifying development as delivered automation."
      ]
    },
    {
      "id": "E_ROBOTIS",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_09"
      ],
      "attempted_urls": [
        "https://blogs.nvidia.com/blog/isaac-ros-5-0-agentic-open-source-robotics/",
        "https://www.robotis.com/en/board/view.php?id=174&type=newsroom"
      ],
      "reason": "NVIDIA explicitly documents AI Worker integration. ROBOTIS October6 corroboration was indexed but direct page body was dynamically unavailable.",
      "resolution": "Separate paid compute procurement and real customer deployments from open-source integration.",
      "remaining_gaps": [
        "Separate paid compute procurement and real customer deployments from open-source integration."
      ]
    },
    {
      "id": "E_NEUROMEKA",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_10"
      ],
      "attempted_urls": [
        "https://s3.ap-northeast-2.amazonaws.com/landing.neuromeka.com/upload/IRBook/NRMK_IRBook_260407_KOR_summary.pdf",
        "https://us.neuromeka.com/company",
        "https://www.just-auto.com/news/posco-partners-with-neuromeka-to-lift-plant-automation/"
      ],
      "reason": "GPU holdings independently visually checked in issuer IR. POSCO joint lab is a credible additional lead, but POSCO Holdings/steel is not existing node POSCO Future M; no identity substitution made.",
      "resolution": "Add separately verified POSCO Holdings identity in a future bounded pass if its robotics relationship is desired. Samsung Display references in the IR relate to specific group product scopes and were not generalized to Samsung Electronics.",
      "remaining_gaps": [
        "Add separately verified POSCO Holdings identity in a future bounded pass if its robotics relationship is desired. Samsung Display references in the IR relate to specific group product scopes and were not generalized to Samsung Electronics."
      ]
    },
    {
      "id": "E_MOBIS",
      "status": "CONFIRMED",
      "edge_ids": [
        "TK28_11",
        "TK28_12"
      ],
      "attempted_urls": [
        "https://www.mobis.com/en/aboutus/press.do?category=press&idx=6159",
        "https://www.mobis.com/en/aboutus/press.do?category=press&idx=6160",
        "https://www.mobis.com/en/aboutus/press.do?category=press&idx=6245"
      ],
      "reason": "Two explicit agreements distinguish actuator supply from Qualcomm SDV co-development. Generic innovation-event participants were excluded.",
      "resolution": "Track Atlas delivered actuators and ADAS customer production awards separately.",
      "remaining_gaps": [
        "Track Atlas delivered actuators and ADAS customer production awards separately."
      ]
    },
    {
      "id": "U_nasdaq_AEP",
      "name": "American Electric Power",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U01"
      ],
      "attempted_urls": [
        "https://www.aep.com/news/stories/view/12314/",
        "https://pr.aep.com/news/releases/read/12330/AEP-Partners-with-Amazon-and-Xenergy-to-Explore-Advanced-Nuclear-Energy-in-Indiana"
      ],
      "unresolved_reason": "Google edge is future contracted power, not present supply. Amazon/X-energy exploratory funding was found but not promoted: a power purchase remains conditional and additional scope adds less value than the verified Google PPA.",
      "reason": "Google edge is future contracted power, not present supply. Amazon/X-energy exploratory funding was found but not promoted: a power purchase remains conditional and additional scope adds less value than the verified Google PPA.",
      "remaining_gaps": [
        "Google edge is future contracted power, not present supply. Amazon/X-energy exploratory funding was found but not promoted: a power purchase remains conditional and additional scope adds less value than the verified Google PPA."
      ]
    },
    {
      "id": "U_nasdaq_BKR",
      "name": "Baker Hughes",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U02"
      ],
      "attempted_urls": [
        "https://investors.bakerhughes.com/news/press-releases/news-details/2026/Baker-Hughes-Develops-AI-Enabled-Power-Optimization-and-Sustainability-Solutions-for-Data-Centers-with-Google-Cloud-Technology/default.aspx",
        "https://s21.q4cdn.com/548121662/files/doc_news/Baker-Hughes-Receives-Gas-Turbine-Order-from-Twenty20-Energy-to-Power-U-S--Data-Center-Infrastructure-2026.pdf"
      ],
      "unresolved_reason": "Google evidence supports development only. A separate named Twenty20 Energy turbine order was examined, but Twenty20 is not in the baseline and was not added solely to increase edge count. A 2018 NVIDIA demo was not treated as current business.",
      "reason": "Google evidence supports development only. A separate named Twenty20 Energy turbine order was examined, but Twenty20 is not in the baseline and was not added solely to increase edge count. A 2018 NVIDIA demo was not treated as current business.",
      "remaining_gaps": [
        "Google evidence supports development only. A separate named Twenty20 Energy turbine order was examined, but Twenty20 is not in the baseline and was not added solely to increase edge count. A 2018 NVIDIA demo was not treated as current business."
      ]
    },
    {
      "id": "U_nasdaq_GEHC",
      "name": "GE HealthCare",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U03"
      ],
      "attempted_urls": [
        "https://investor.gehealthcare.com/news-releases/news-release-details/ge-healthcare-introduces-advanced-imaging-solutions-powered",
        "https://nvidianews.nvidia.com/news/nvidia-and-ge-healthcare-collaborate-to-advance-the-development-of-autonomous-diagnostic-imaging-with-physical-ai",
        "https://www.gehealthcare.com.sg/en/about/newsroom/press-releases/ge-healthcare-and-aws-announce-strategic-collaboration-to-accelerate-healthcare-transformation-with-generative-ai"
      ],
      "unresolved_reason": "Product integration selected over an additional same-pair R&D edge. AWS collaboration lead not added without a separate date and service-stage review. No regulatory clearance inferred for other announced products.",
      "reason": "Product integration selected over an additional same-pair R&D edge. AWS collaboration lead not added without a separate date and service-stage review. No regulatory clearance inferred for other announced products.",
      "remaining_gaps": [
        "Product integration selected over an additional same-pair R&D edge. AWS collaboration lead not added without a separate date and service-stage review. No regulatory clearance inferred for other announced products."
      ]
    },
    {
      "id": "U_nasdaq_ISRG",
      "name": "Intuitive Surgical",
      "status": "CONFIRMED",
      "evidence_grade": "B",
      "edge_ids": [
        "P28U04"
      ],
      "attempted_urls": [
        "https://www.medtechdive.com/news/Intuitive-Surgical-da-Vinci-5-robot-JP-Morgan/737575/",
        "https://isrg.intuitive.com/news-releases/news-release-details/intuitive-introduces-real-time-surgical-insights-da-vinci-5",
        "https://isrg.intuitive.com/static-files/d01bbc25-f8cf-433b-8ebb-b5afc1926236"
      ],
      "unresolved_reason": "Named NVIDIA relationship is secondary CEO-reporting only. Primary company material corroborates platform computing and surgical features, but no primary named-chip source was found in this bounded pass. Applied Intuition was rejected as a different entity.",
      "reason": "Named NVIDIA relationship is secondary CEO-reporting only. Primary company material corroborates platform computing and surgical features, but no primary named-chip source was found in this bounded pass. Applied Intuition was rejected as a different entity.",
      "remaining_gaps": [
        "Named NVIDIA relationship is secondary CEO-reporting only. Primary company material corroborates platform computing and surgical features, but no primary named-chip source was found in this bounded pass. Applied Intuition was rejected as a different entity."
      ]
    },
    {
      "id": "H_SENSETIME",
      "name": "SenseTime",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U05"
      ],
      "attempted_urls": [
        "https://sensetime.com/en/news/51170581",
        "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0427/2026042700722.pdf"
      ],
      "unresolved_reason": "Named integration mapped, not hardware orders or a share of total installed compute. Full annual-report retrieval exceeded tool size; primary results-release text was readable. Header and legacy index dates differ by one day.",
      "reason": "Named integration mapped, not hardware orders or a share of total installed compute. Full annual-report retrieval exceeded tool size; primary results-release text was readable. Header and legacy index dates differ by one day.",
      "remaining_gaps": [
        "Named integration mapped, not hardware orders or a share of total installed compute. Full annual-report retrieval exceeded tool size; primary results-release text was readable. Header and legacy index dates differ by one day."
      ]
    },
    {
      "id": "H_KINGDEE",
      "name": "Kingdee",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U06",
        "P28U07"
      ],
      "attempted_urls": [
        "https://www.kingdee.com/global/2026/03/23/kingdee-international-announces-fy2025-annual-results-cloud-subscription-revenue-increased-by-20-9-adjusted-net-profit-reached-rmb232-million/",
        "https://www.kingdee.com/global/2025/03/28/go-global-kingdee-shares-insight-at-2025-huawei-summit/"
      ],
      "unresolved_reason": "Partnership integration does not reveal cloud spend, chip procurement or workload concentration. Volcano Engine was named but another private bridge was not needed to resolve this priority.",
      "reason": "Partnership integration does not reveal cloud spend, chip procurement or workload concentration. Volcano Engine was named but another private bridge was not needed to resolve this priority.",
      "remaining_gaps": [
        "Partnership integration does not reveal cloud spend, chip procurement or workload concentration. Volcano Engine was named but another private bridge was not needed to resolve this priority."
      ]
    },
    {
      "id": "U_hkex_0728",
      "name": "China Telecom",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U08",
        "P28U09"
      ],
      "attempted_urls": [
        "https://www.huawei.com/en/news/2025/6/5g-a-mobileai-ai-centric",
        "https://www.zte.com.cn/global/about/news/zte-and-china-telecom-debut-premium-pon-gateway-a-smart-campus-solution-blending-all-optical-networks-security-and-ai-computing.html",
        "https://www.chinatelecom-h.com/en/ir/report/annual2025.pdf"
      ],
      "unresolved_reason": "Huawei edge is a joint technology launch. Broad compute capacity does not identify a supplier. ZTE gateway launch was examined but no ZTE node exists in this baseline, so no additional bridge was added.",
      "reason": "Huawei edge is a joint technology launch. Broad compute capacity does not identify a supplier. ZTE gateway launch was examined but no ZTE node exists in this baseline, so no additional bridge was added.",
      "remaining_gaps": [
        "Huawei edge is a joint technology launch. Broad compute capacity does not identify a supplier. ZTE gateway launch was examined but no ZTE node exists in this baseline, so no additional bridge was added."
      ]
    },
    {
      "id": "U_hkex_0788",
      "name": "China Tower",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U09",
        "P28U10",
        "P28U11"
      ],
      "attempted_urls": [
        "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0827/2025082700391.pdf",
        "https://doc.irasia.com/listco/hk/chinatower/interim/2025/intrep.pdf",
        "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0416/2025041600301.pdf"
      ],
      "unresolved_reason": "Operating service evidence is dated to H1 2025 with a framework term ending 2027. No December 2026 volumes or AI-specific traffic share established. Counterparty branches and subsidiaries are grouped only within the named listed issuers.",
      "reason": "Operating service evidence is dated to H1 2025 with a framework term ending 2027. No December 2026 volumes or AI-specific traffic share established. Counterparty branches and subsidiaries are grouped only within the named listed issuers.",
      "remaining_gaps": [
        "Operating service evidence is dated to H1 2025 with a framework term ending 2027. No December 2026 volumes or AI-specific traffic share established. Counterparty branches and subsidiaries are grouped only within the named listed issuers."
      ]
    },
    {
      "id": "U_hkex_3888",
      "name": "Kingsoft Corporation",
      "status": "CONFIRMED",
      "edge_ids": [
        "P28U12"
      ],
      "attempted_urls": [
        "https://www.sec.gov/Archives/edgar/data/1795589/000110465926047100/kc-20251231x20f.htm",
        "https://ir.kingsoft.com/static-files/999c2fb6-9739-4c00-a3d7-ec00dc5430b6"
      ],
      "unresolved_reason": "KC/3896 is a separately listed associate, not 3888 itself. SEC filing supports a customer relationship with Kingsoft Group. Parent annual-report fetch returned 401; the readable SEC filing is used. No automatic transitive edge from Kingsoft Cloud suppliers to the parent.",
      "reason": "KC/3896 is a separately listed associate, not 3888 itself. SEC filing supports a customer relationship with Kingsoft Group. Parent annual-report fetch returned 401; the readable SEC filing is used. No automatic transitive edge from Kingsoft Cloud suppliers to the parent.",
      "remaining_gaps": [
        "KC/3896 is a separately listed associate, not 3888 itself. SEC filing supports a customer relationship with Kingsoft Group. Parent annual-report fetch returned 401; the readable SEC filing is used. No automatic transitive edge from Kingsoft Cloud suppliers to the parent."
      ]
    }
  ],
  "priorities": [
    {
      "id": "U_nasdaq_AEP",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_BKR",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_NANYA",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_WINBOND",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_DBHITEK",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_LASERTEC",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_ACCRETECH",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_FUJIKURA",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_FURUKAWA",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_FSP",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_VOLTRONIC",
      "group": "Physical infrastructure"
    },
    {
      "id": "H_SENSETIME",
      "group": "Cloud and security"
    },
    {
      "id": "H_KINGDEE",
      "group": "Cloud and security"
    },
    {
      "id": "U_hkex_0728",
      "group": "Cloud and security"
    },
    {
      "id": "U_hkex_0788",
      "group": "Cloud and security"
    },
    {
      "id": "U_hkex_3888",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_ISRG",
      "group": "Industrial autonomy"
    },
    {
      "id": "U_nasdaq_GEHC",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_DENSO",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_MELCO",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_DAIFUKU",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_SMC",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_THK",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_DOOSAN",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_ROBOTIS",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_NEUROMEKA",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_MOBIS",
      "group": "Industrial autonomy"
    },
    {
      "id": "E_KEYENCE",
      "group": "Industrial autonomy"
    }
  ],
  "prior_nodes": 304,
  "prior_relationships": 187,
  "prior_unmapped": 170
};
root.PRIORITY28_DATA=d;root.ASIA_DATA={...root.ASIA_DATA,sources:[...root.ASIA_DATA.sources,...d.sources],relationships:[...root.ASIA_DATA.relationships,...d.relationships],additional_nodes:[...root.ASIA_DATA.additional_nodes,...d.additional_nodes]};
root.MARKET_CAPS={...root.MARKET_CAPS,rows:[...root.MARKET_CAPS.rows,...[{"id":"X_CORNING","name":"Corning","symbol":"GLW","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Nov 30 valuation not researched in this relationship-only pass","source":null},{"id":"X_NTT","name":"NTT","symbol":"9432","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Nov 30 valuation not researched in this relationship-only pass","source":null},{"id":"X_UR","name":"Universal Robots","symbol":null,"asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Not a separately listed issuer; no public market capitalization","source":null},{"id":"N_VRT","name":"Vertiv","symbol":"VRT","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Nov 30 valuation not researched in this relationship-only pass","source":null},{"id":"E_KIOXIA","name":"Kioxia Holdings","symbol":"285A","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Nov 30 valuation not researched in this relationship-only pass","source":null},{"id":"P_HUAWEI","name":"Huawei","symbol":"Private","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Not a separately listed issuer; no public market capitalization","source":null},{"id":"P28_KINGSOFTCLOUD","name":"Kingsoft Cloud","symbol":"3896 / KC","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Nov 30 valuation not researched in this relationship-only pass","source":null}]]};
})(window);
