/* Additive capability ledger; capital/project records stay separate. */
(function(root){const d={
  "reviewed": "2026-12-01",
  "sources": [
    {
      "id": "C_ORCL_ID",
      "publisher": "Oracle",
      "title": "Annual meeting announcement: Oracle Corporation NYSE ORCL",
      "date": "2026-11-06",
      "type": "primary",
      "url": "https://investor.oracle.com/investor-news/news-details/2026/ORACLES-ANNUAL-MEETING-OF-STOCKHOLDERS-TO-BE-HELD-NOVEMBER-18-2026/default.aspx"
    },
    {
      "id": "C_ORCL_CAP",
      "publisher": "Oracle Investor Relations",
      "title": "Nov 30 closing quote and market capitalization",
      "date": "2026-11-30",
      "type": "primary",
      "url": "https://investor.oracle.com/stock-information/default.aspx?LanguageId=1&print=1",
      "retrieved": "2026-12-01",
      "capture_note": "Search-index extraction exposes 4:00 PM Nov30 quote $110.44 and cap333.94B; direct HTML extraction exposes headings only. Secondary dated history corroborates333.94B."
    },
    {
      "id": "C_ORCL_CAP_CHECK",
      "publisher": "Stock Analysis",
      "title": "Oracle market capitalization: conflicting headline versus dated history",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/orcl/market-cap/",
      "capture_note": "Headline344.32B; explicit Nov30 historical row333.94B. Primary IR333.94B selected; no false single-source precision."
    },
    {
      "id": "C_SBG_ID",
      "publisher": "SoftBank Group",
      "title": "General stock information:9984 TSE Prime",
      "date": "2026-09-30",
      "type": "primary",
      "url": "https://group.softbank/en/ir/stock/info",
      "date_kind": "share_information_asof",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_STARGATE",
      "publisher": "SoftBank Group / OpenAI",
      "title": "Announcing the Stargate Project",
      "date": "2025-01-22",
      "type": "primary",
      "url": "https://group.softbank/en/news/press/20250122"
    },
    {
      "id": "C_MGX_ID",
      "publisher": "MGX / WAM",
      "title": "Abu Dhabi creates MGX technology investment company",
      "date": "2024-03-12",
      "type": "primary",
      "url": "https://www.mgx.ae/news-insights/abu-dhabi-launches-comprehensive-global-investment-strategy-artificial-intelligence"
    },
    {
      "id": "C_GOOG_STARLINK",
      "publisher": "Google Cloud",
      "title": "Google Cloud and SpaceX Starlink connectivity agreement",
      "date": "2021-05-13",
      "type": "primary",
      "url": "https://www.googlecloudpresscorner.com/2021-05-13-Google-Cloud-and-SpaceXs-Starlink-to-Deliver-Secure,-Global-Connectivity"
    },
    {
      "id": "C_SUNCATCHER",
      "publisher": "Google Research",
      "title": "Project Suncatcher prototype satellite is in orbit",
      "date": "2026-10-01",
      "type": "primary",
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/"
    },
    {
      "id": "C_GOOG_CAPITAL",
      "publisher": "Reuters via Investing.com",
      "title": "SpaceX raises $1 billion in funding from Google and Fidelity",
      "date": "2015-01-20",
      "type": "secondary",
      "url": "https://www.investing.com/news/general/spacex-raises-%241-billion-in-funding-from-google%2C-fidelity-324319"
    },
    {
      "id": "C_GOOG_CAPITAL_REPRINT",
      "publisher": "GeekWire",
      "title": "Contemporaneous reproduction of SpaceX financing statement",
      "date": "2015-01-20",
      "type": "secondary",
      "url": "https://www.geekwire.com/2015/spacex-lands-1b-investment-google-fidelity-helping-fuel-seattle-based-satellite-venture/",
      "capture_note": "Contains original issuer statement, but secondary hosting; not upgraded to primary."
    },
    {
      "id": "C_MGX_INVEST",
      "publisher": "MGX",
      "title": "Board reviews additional Anthropic and SpaceX investments",
      "date": "2026-10-19",
      "type": "primary",
      "url": "https://www.mgx.ae/news-insights/mgx-board-reviews-expanded-ai-portfolio-with-additional-investments-in-anthropic-spacex-and-databricks"
    },
    {
      "id": "C_CAP_IBM",
      "publisher": "Stock Analysis",
      "title": "IBM dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/ibm/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_CRM",
      "publisher": "Stock Analysis",
      "title": "Salesforce dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/crm/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_NOW",
      "publisher": "Stock Analysis",
      "title": "ServiceNow dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/now/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_ANET",
      "publisher": "Stock Analysis",
      "title": "Arista Networks dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/anet/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_DELL",
      "publisher": "Stock Analysis",
      "title": "Dell Technologies dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/dell/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_APH",
      "publisher": "Stock Analysis",
      "title": "Amphenol dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/aph/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_VRT",
      "publisher": "Stock Analysis",
      "title": "Vertiv dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/vrt/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "C_CAP_NFLX",
      "publisher": "Stock Analysis",
      "title": "Netflix dated market-cap screen",
      "date": "2026-11-30",
      "type": "secondary",
      "url": "https://stockanalysis.com/stocks/nflx/market-cap/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "M7S01",
      "publisher": "Microsoft Azure",
      "title": "Visit Azure and AMD at Microsoft Ignite and SC26",
      "url": "https://techcommunity.microsoft.com/blog/azureinfrastructureblog/visit-azure-and-amd-at-microsoft-ignite-and-sc26/4570345",
      "date": "2026-11-12",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S02",
      "publisher": "Amazon Web Services",
      "title": "New general-purpose Amazon EC2 M8a instances are now available",
      "url": "https://aws.amazon.com/blogs/aws/new-general-purpose-amazon-ec2-m8a-instances-are-now-available/",
      "date": "2025-10-08",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S03",
      "publisher": "Google Cloud",
      "title": "C4D now GA: up to 80% higher performance for your business critical workloads",
      "url": "https://cloud.google.com/blog/products/compute/c4d-vms-unparalleled-performance-for-business-workloads",
      "date": "2025-06-16",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S04",
      "publisher": "Dell Technologies",
      "title": "Dell AI Platform With AMD Adds New Modular Configurations",
      "url": "https://www.dell.com/en-us/blog/dell-ai-platform-with-amd-adds-new-modular-configurations/",
      "date": "2026-11-18",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S05",
      "publisher": "Hewlett Packard Enterprise",
      "title": "HPE accelerates AI deployments with first AMD Helios AI rack-scale architecture",
      "url": "https://www.hpe.com/us/en/newsroom/press-release/2025/12/hpe-accelerates-ai-deployments-with-first-amd-helios-ai-rack-scale-architecture-with-open-scale-up-networking-built-with-broadcom.html",
      "date": "2025-12-02",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S06",
      "publisher": "Hewlett Packard Enterprise",
      "title": "HPE Networking Investor Day transcript",
      "url": "https://investors.hpe.com/~/media/Files/H/HP-Enterprise-IR/documents/hpe-networking-investor-day-transcript-09-30-2026.pdf",
      "date": "2026-09-30",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S07",
      "publisher": "Synopsys",
      "title": "Synopsys Expands the Industry's Highest Performance Hardware-Assisted Verification Portfolio",
      "url": "https://investor.synopsys.com/news/news-details/2025/Synopsys-Expands-the-Industrys-Highest-Performance-Hardware-Assisted-Verification-Portfolio-to-Propel-Next-Generation-Semiconductor-and-Design-Innovation/default.aspx",
      "date": "2025-02-13",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S08",
      "publisher": "Cadence",
      "title": "Cadence Unveils Palladium Z3 and Protium X3 Systems",
      "url": "https://www.cadence.com/en_US/home/company/newsroom/press-releases/pr/2024/cadence-unveils-palladium-z3-and-protium-x3-systems-to-usher-in.html",
      "date": "2024-04-17",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S09",
      "publisher": "Apple",
      "title": "Apple announces new American Manufacturing Program partners for iPhone Duo and iPhone 18 Pro",
      "url": "https://www.apple.com/newsroom/2026/10/apple-announces-american-manufacturing-program-partners-for-latest-iphone-lineup/",
      "date": "2026-10-20",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S10",
      "publisher": "Apple",
      "title": "Apple increases U.S. commitment to $600 billion, announces American Manufacturing Program",
      "url": "https://www.apple.com/newsroom/2025/08/apple-increases-us-commitment-to-600-billion-usd-announces-ambitious-program/",
      "date": "2025-08-06",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S11",
      "publisher": "Google and Apple",
      "title": "Joint statement from Google and Apple",
      "url": "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/",
      "date": "2026-01-12",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S12",
      "publisher": "Apple",
      "title": "Apple Intelligence now features Image Playground, Genmoji, and more",
      "url": "https://www.apple.com/newsroom/2024/12/apple-intelligence-now-features-image-playground-genmoji-and-more/",
      "date": "2024-12-11",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S13",
      "publisher": "Meta Platforms",
      "title": "Meta Partners With AWS on Graviton Chips to Power Agentic AI",
      "url": "https://about.fb.com/news/2026/04/meta-partners-with-aws-on-graviton-chips-to-power-agentic-ai/",
      "date": "2026-04-24",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S14",
      "publisher": "Amazon Web Services",
      "title": "Llama 4 models from Meta now available in Amazon Bedrock serverless",
      "url": "https://aws.amazon.com/blogs/aws/llama-4-models-from-meta-now-available-in-amazon-bedrock-serverless/",
      "date": "2025-04-28",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S15",
      "publisher": "Meta Platforms",
      "title": "Meta and Microsoft Introduce the Next Generation of Llama",
      "url": "https://about.fb.com/news/2023/07/llama-2/",
      "date": "2023-07-18",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S16",
      "publisher": "Meta Platforms",
      "title": "Introducing the New Ray-Ban Meta Smart Glasses",
      "url": "https://about.fb.com/news/2023/09/new-ray-ban-meta-smart-glasses/",
      "date": "2023-09-27",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S17",
      "publisher": "Yonhap News Agency",
      "title": "Musk says Samsung will produce Tesla's AI6 chip at U.S. plant",
      "url": "https://en.yna.co.kr/view/AEN20250728005500320",
      "date": "2025-07-28",
      "retrieved": "2026-12-01",
      "type": "secondary"
    },
    {
      "id": "M7S18",
      "publisher": "Reuters via Investing.com",
      "title": "Tesla-Samsung $16.5 billion supply deal may spur chipmaker's US contract business",
      "url": "https://www.investing.com/news/stock-market-news/samsung-elec-signs-165-billion-contract-to-supply-semiconductors-4154237",
      "date": "2025-07-28",
      "retrieved": "2026-12-01",
      "type": "secondary"
    },
    {
      "id": "M7S19",
      "publisher": "AMD / SEC",
      "title": "Form 8-K: OpenAI warrant and product purchase agreement",
      "url": "https://ir.amd.com/financial-information/sec-filings/content/0001193125-25-230895/d28189d8k.htm",
      "date": "2025-10-06",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S20",
      "publisher": "NVIDIA",
      "title": "NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design",
      "url": "https://nvidianews.nvidia.com/news/nvidia-and-synopsys-announce-strategic-partnership-to-revolutionize-engineering-and-design",
      "date": "2025-12-01",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S21",
      "publisher": "Microsoft / SEC",
      "title": "The next chapter of the Microsoft-OpenAI partnership",
      "url": "https://www.sec.gov/Archives/edgar/data/789019/000119312525256310/msft-ex99_2.htm",
      "date": "2025-10-28",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S22",
      "publisher": "Dell Technologies / SEC",
      "title": "Dell Technologies Delivers Third Quarter Fiscal 2027 Financial Results",
      "url": "https://investors.delltechnologies.com/sec-filings/all-sec-filings/content/0001571996-26-000050/exhibit991earnings8kq3fy27.htm",
      "date": "2026-11-24",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S23",
      "publisher": "Coherent",
      "title": "Coherent Corp. Reports First Quarter Fiscal 2027 Results",
      "url": "https://ir.coherent.com/news-releases/news-release-details/coherent-corp-reports-first-quarter-fiscal-2027-results",
      "date": "2026-11-04",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S24",
      "publisher": "GlobalFoundries / SEC",
      "title": "GlobalFoundries 2025 Form 20-F",
      "url": "https://www.sec.gov/Archives/edgar/data/1709048/000170904826000022/gfs-20251231.htm",
      "date": null,
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S25",
      "publisher": "Amkor / SEC",
      "title": "Amkor September 30, 2026 Form 10-Q",
      "url": "https://www.sec.gov/Archives/edgar/data/1047127/000104712726000052/amkr-20260930.htm",
      "date": "2026-10-27",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S26",
      "publisher": "Anthropic",
      "title": "Powering AI development with AWS",
      "url": "https://www.anthropic.com/news/anthropic-amazon-trainium",
      "date": "2024-11-22",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S27",
      "publisher": "Microsoft",
      "title": "What's New in Azure AI Foundry - April 2025 Edition",
      "url": "https://learn.microsoft.com/en-us/shows/ai-show/whats-new-in-azure-ai-foundry-april-2025-edition",
      "date": "2025-05-21",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S28",
      "publisher": "Tesla / SEC",
      "title": "Tesla third-quarter 2026 Form 10-Q, Note 13",
      "url": "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm",
      "date": null,
      "period_end": "2026-09-30",
      "retrieved": "2026-12-01",
      "type": "primary",
      "notes": "Publication day not separately resolved; period and historical investment month explicit. Do not substitute retrieval date for event date."
    },
    {
      "id": "M7S29",
      "publisher": "Scale AI",
      "title": "Scale AI announces next phase of company evolution",
      "url": "https://scale.com/blog/scale-ai-announces-next-phase-of-company-evolution",
      "date": "2025-06-12",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "M7S30",
      "publisher": "Anthropic",
      "title": "U.S. IPO prospectus",
      "url": "https://ipo.anthropic.com/documents/us/prospectus.pdf",
      "date": null,
      "retrieved": "2026-12-01",
      "type": "primary",
      "notes": "Indexed prospectus pp.192 supports dated Google and Amazon hosting commitments. Existing cloud relationships retained; exact cover publication day and current post-IPO ownership not re-audited in this subtask."
    },
    {
      "id": "PC20_BGOOG",
      "publisher": "Broadcom",
      "title": "Google long-term accelerator and supply-assurance agreements",
      "url": "https://investors.broadcom.com/static-files/c906d370-921b-4bc2-bb7b-57877dfcf1ae",
      "date": "2026-04-06",
      "type": "primary",
      "note": "Form 8-K names custom TPUs and networking/component supply through 2031; not fulfilled volume.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_BMETA",
      "publisher": "Meta",
      "title": "Meta and Broadcom co-develop custom AI silicon",
      "url": "https://about.fb.com/news/2026/04/meta-partners-with-broadcom-to-co-develop-custom-ai-silicon/",
      "date": "2026-04-14",
      "type": "primary",
      "note": "Multi-generation MTIA development, packaging and networking; no exclusive manufacturing allocation.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_MUANT",
      "publisher": "Micron",
      "title": "Micron and Anthropic strategic agreement",
      "url": "https://micron.gcs-web.com/news-releases/news-release-details/micron-and-anthropic-announce-strategic-agreement-scale-next",
      "date": "2026-06-22",
      "type": "primary",
      "note": "Separately identifies supply agreement, technical work, internal Claude deployment and Series H investment.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_PLNV",
      "publisher": "NVIDIA",
      "title": "Palantir sovereign intelligence and critical supply chains",
      "url": "https://nvidianews.nvidia.com/news/nvidia-and-palantir-bring-sovereign-intelligence-to-critical-supply-chains/",
      "date": "2026-09-10",
      "type": "primary",
      "note": "States first deployment inside NVIDIA supply chain; corporate claim, not independently measured productivity.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_PLMODELS",
      "publisher": "Palantir",
      "title": "September 2026 platform announcements",
      "url": "https://www.palantir.com/docs/foundry/announcements/2026-09",
      "date": "2026-09-29",
      "type": "primary",
      "note": "Dated entry describes commercial AIP model availability through Anthropic and AWS Bedrock; availability is not proof Palantir itself pays the model bill.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CSMICRO",
      "publisher": "Cisco",
      "title": "Secure AI Factory expands for rack-scale era",
      "url": "https://investor.cisco.com/news/news-details/2026/Cisco-Expands-Secure-AI-Factory-with-NVIDIA-for-the-Rack-Scale-Era/default.aspx",
      "date": "2026-08-25",
      "type": "primary",
      "note": "Supermicro rack systems offering announced to begin October; subsequent fulfillment not independently verified.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CSPL",
      "publisher": "Cisco",
      "title": "Deploying AI you control",
      "url": "https://blogs.cisco.com/news/deploying-ai-you-control-doesnt-need-to-be-so-hard",
      "date": "2026-09-10",
      "type": "primary",
      "note": "Names Palantir sovereign-AI integration and Cisco infrastructure, not merely ecosystem logos.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_PANV",
      "publisher": "Palo Alto Networks",
      "title": "Security support for NVIDIA Enterprise AI Factory",
      "url": "https://www.paloaltonetworks.com/blog/2026/01/support-nvidia-enterprise-ai-factory/",
      "date": "2026-01-05",
      "type": "primary",
      "note": "Prisma AIRS and BlueField integration included in validated reference design; not NVIDIA customer spend.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_INGOOG",
      "publisher": "Intel",
      "title": "Google collaboration advances AI infrastructure",
      "url": "https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/intel-google-deepen-collaboration-to-advance-ai-infrastructure.html",
      "date": "2026-04-09",
      "type": "primary",
      "note": "Distinguishes current Xeon 6 Google C4/N4 use from multi-year future CPU/IPU collaboration.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_GOOGIN",
      "publisher": "Intel",
      "title": "Google Cloud enterprise transformation collaboration",
      "url": "https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/intel-google-cloud-announce-collaboration-to-accelerate-intel-ai-enabled-enterprise-transformation.html",
      "date": "2026-07-16",
      "type": "primary",
      "note": "Planned Gemini Enterprise integration and cloud-enabled internal workflows; not completed company-wide rollout.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_INMS",
      "publisher": "Intel",
      "title": "Microsoft Azure infrastructure collaboration",
      "url": "https://www.intel.com/content/www/us/en/newsroom/news/corporate/microsoft-azure-infrastructure-collaboration.html",
      "date": "2026-11-18",
      "type": "primary",
      "note": "Xeon capacity agreement and separate EMIB advanced-packaging adoption; packaging is not a wafer-foundry award.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_AMMU",
      "publisher": "Applied Materials",
      "title": "Micron EPIC innovation partnership",
      "url": "https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-and-micron-partner-advance-us-innovation-next",
      "date": "2026-03-10",
      "type": "primary",
      "note": "Joint memory R&D; not purchase order or guaranteed manufacturing yield.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_AMSK",
      "publisher": "Applied Materials",
      "title": "SK hynix long-term R&D partnership",
      "url": "https://www.appliedmaterials.com/us/en/newsroom/press-releases/031026-applied-materials-and-sk-hynix-announce-long-term-rd-partnership.html",
      "date": "2026-03-10",
      "type": "primary",
      "note": "Joint EPIC development for next-generation memory.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_AMSAM",
      "publisher": "Applied Materials",
      "title": "Samsung joins EPIC collaboration",
      "url": "https://ir.appliedmaterials.com/node/28821/pdf",
      "date": "2026-02-11",
      "type": "primary",
      "note": "Joint materials engineering for advanced semiconductor and memory technology.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_LAM",
      "publisher": "Lam Research",
      "title": "Fiscal 2026 Form 10-K",
      "url": "https://investor.lamresearch.com/content/dam/investor/image/LRCX%20%28Lam%20Research%20Corporation%29%20%20%2810-K%29%202026-08-07.pdf_.pdf",
      "date": "2026-08-07",
      "type": "primary",
      "note": "Customer section names Micron, Samsung and SK hynix among significant customers during fiscal 2026, 2025 and 2024; not customer-specific annual revenue.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_ORNV",
      "publisher": "Oracle",
      "title": "Oracle and NVIDIA expand Vera Rubin to multi-gigawatt scale",
      "url": "https://www.oracle.com/news/announcement/ai-world-nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-2026-10-27/",
      "date": "2026-10-27",
      "type": "primary",
      "note": "Current OCI availability and OpenAI Abilene operation distinguished from future capacity expansion.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_ORAMD",
      "publisher": "Oracle",
      "title": "AMD next-generation AI scale partnership",
      "url": "https://www.oracle.com/news/announcement/ai-world-oracle-and-amd-expand-partnership-to-help-customers-achieve-next-generation-ai-scale-2025-10-14/",
      "date": "2025-10-14",
      "type": "primary",
      "note": "MI355X OCI availability documented; future MI450 schedule is not proof of completed deployment.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_ORGOOG",
      "publisher": "Oracle",
      "title": "Google TPUs on Oracle Cloud Infrastructure",
      "url": "https://www.oracle.com/news/announcement/ai-world-oracle-brings-google-tpus-to-oracle-cloud-infrastructure-2026-10-27/",
      "date": "2026-10-27",
      "type": "primary",
      "note": "TPU deployment planned for 2027, not available capacity at research cutoff.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_IBMOR",
      "publisher": "IBM",
      "title": "IBM and Oracle hybrid-cloud collaboration",
      "url": "https://www.ibm.com/new/announcements/ibm-oracle-partnership-unlocks-innovation-for-enterprises-with-innovative-solutions-for-ai-and-hybrid-cloud",
      "date": "2026-10-26",
      "type": "primary",
      "note": "RHEL/Red Hat products and Turbonomic integrations versus future Maximo connector.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_IBMANT",
      "publisher": "IBM",
      "title": "IBM Bob global availability",
      "url": "https://newsroom.ibm.com/2026-04-28-introducing-ibm-bob-ai-development-partner-that-takes-enterprises-from-ai-assisted-coding-to-production-ready-software",
      "date": "2026-04-28",
      "type": "primary",
      "note": "Generally available Bob routes tasks to Claude, among other models; commercial and internal deployment, not exclusivity.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CRMANT",
      "publisher": "Salesforce",
      "title": "Claudeforce partnership",
      "url": "https://investor.salesforce.com/news/news-details/2026/Salesforce-and-Anthropic-Announce-Claudeforce-The-1-AI-Meets-the-1-AI-CRM/",
      "date": "2026-08-26",
      "type": "primary",
      "note": "Selected-customer pilots and expected September beta are distinct from verified general availability.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CRNV",
      "publisher": "CrowdStrike",
      "title": "NVIDIA agent security from software to silicon",
      "url": "https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-and-nvidia-expand-ai-agent-security-software-silicon",
      "date": "2026-10-21",
      "type": "primary",
      "note": "OpenShell and planned Sentry integrations; announcement does not establish NVIDIA procurement.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CROAI",
      "publisher": "CrowdStrike",
      "title": "OpenAI agentic security partnership expansion",
      "url": "https://crowdstrike.gcs-web.com/news-releases/news-release-details/crowdstrike-and-openai-expand-partnership-secure-agentic-era",
      "date": "2026-09-02",
      "type": "primary",
      "note": "Falcon Guardian, Codex and GPT cybersecurity integration announcement; not OpenAI buying Falcon.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_IBMID",
      "publisher": "IBM",
      "title": "Investor general FAQs",
      "url": "https://www.ibm.com/investor/help/general-faqs",
      "date": null,
      "type": "primary",
      "note": "Undated issuer identity/listing reference; NYSE IBM. No market-cap figure inferred.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_CRMID",
      "publisher": "Salesforce",
      "title": "Stock information",
      "url": "https://investor.salesforce.com/stock-info/",
      "date": null,
      "type": "primary",
      "note": "Issuer listing reference: NYSE CRM. No market-cap figure inferred.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "PC20_SMCIID",
      "publisher": "Supermicro",
      "title": "Fiscal 2026 fourth-quarter and annual results",
      "url": "https://ir.supermicro.com/news/news-details/2026/Supermicro-Announces-Fourth-Quarter-and-Full-Fiscal-Year-2026-Financial-Results/default.aspx",
      "date": "2026-08-11",
      "type": "primary",
      "note": "Issuer identifies Nasdaq SMCI and AI server/rack-scale business. No valuation inferred.",
      "retrieved": "2026-12-01"
    }
  ],
  "relationships": [
    {
      "id": "C08",
      "from": "N_GOOG",
      "to": "N_SPACEX",
      "class": "Co-development",
      "label": "Google Cloud–Starlink groundstation interconnect",
      "detail": "2021 agreement planned Starlink groundstations on Google data-center properties and integrated connectivity using Google's private network.",
      "source_ids": [
        "C_GOOG_STARLINK"
      ],
      "date": "2021-05-13",
      "status": "historical",
      "stage": "historical_announced_interconnection",
      "grade": "A",
      "lane": "Cloud networking ↔ satellite ground infrastructure",
      "cash_model": "UNKNOWN",
      "amount": null,
      "propagation": false,
      "limits": "Collaboration direction is a display convention, not proof of a one-way paid supply. Commercial availability was expected later in2021; present uptime, continuity and procurement terms were not established. Not orbital AI compute.",
      "layer": "tech20",
      "phase": "U.S. AI/technology coverage review",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; applicable jurisdiction, product and end-use rules UNKNOWN."
    },
    {
      "id": "C09",
      "from": "N_SPACEX",
      "to": "N_GOOG",
      "class": "Launch / transport",
      "label": "Suncatcher prototype launch — completed event",
      "detail": "Google reports its Planet-built prototype launched on SpaceX Transporter18 and contact was established.",
      "source_ids": [
        "C_SUNCATCHER"
      ],
      "date": "2026-10-01",
      "status": "documented",
      "stage": "completed_one_off_prototype_launch",
      "grade": "A",
      "lane": "Launch transport → orbital AI research prototype",
      "flow_kind": "service",
      "cash_model": "UNKNOWN",
      "amount": null,
      "propagation": false,
      "limits": "Google project is the beneficiary; Planet built the satellite. Direct Google–SpaceX procurement and payer UNKNOWN. A completed one-off prototype launch is not an ongoing cloud service, commercial orbital data center or present launch-access dependency.",
      "layer": "tech20",
      "phase": "U.S. AI/technology coverage review",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; applicable jurisdiction, product and end-use rules UNKNOWN."
    },
    {
      "id": "M7_01",
      "from": "N_AMD",
      "to": "N_MSFT",
      "class": "Compute/IP",
      "label": "Instinct GPUs in Azure",
      "detail": "MI300X is generally available in Azure; MI455X and Helios integration is in development.",
      "source_ids": [
        "M7S01"
      ],
      "date": "2026-11-12",
      "status": "documented",
      "stage": "Commercial MI300X availability; next-generation system development",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_MSFT → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No MI455X delivery or contracted GPU quantity is asserted; Azure capacity purchases may pass through OEMs."
    },
    {
      "id": "M7_02",
      "from": "N_AMD",
      "to": "N_AMZN",
      "class": "Compute/IP",
      "label": "EPYC processors in EC2 M8a",
      "detail": "AWS launched M8a virtual machines using fifth-generation AMD EPYC processors.",
      "source_ids": [
        "M7S02"
      ],
      "date": "2025-10-08",
      "status": "historical",
      "stage": "Commercial availability attested in 2025",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AMZN → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical product evidence, not an expired relationship; current regional fleet size and direct purchasing entity are UNKNOWN."
    },
    {
      "id": "M7_03",
      "from": "N_AMD",
      "to": "N_GOOG",
      "class": "Compute/IP",
      "label": "EPYC processors in Google Cloud C4D",
      "detail": "Google announced general availability of AMD-powered C4D instances.",
      "source_ids": [
        "M7S03"
      ],
      "date": "2025-06-16",
      "status": "historical",
      "stage": "Commercial availability attested in 2025",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_GOOG → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical evidence does not establish December 2026 capacity or AMD's share of Google's fleet; OEM intermediation is possible."
    },
    {
      "id": "M7_04",
      "from": "N_AMD",
      "to": "N_DELL",
      "class": "Compute/IP",
      "label": "Instinct and EPYC in Dell AI systems",
      "detail": "Dell's November configurations use MI350P and EPYC; its earlier configuration uses MI355X GPUs.",
      "source_ids": [
        "M7S04"
      ],
      "date": "2026-11-18",
      "status": "documented",
      "stage": "Named commercial product configurations",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_DELL → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Configuration availability is not the number of systems delivered; unknown contract, volume and revenue."
    },
    {
      "id": "M7_05",
      "from": "N_AMD",
      "to": "N_HPE",
      "class": "Compute/IP",
      "label": "AMD Helios rack integration at HPE",
      "detail": "HPE announced Helios systems and subsequently reported a customer order for AMD Helios racks.",
      "source_ids": [
        "M7S05",
        "M7S06"
      ],
      "date": "2026-09-30",
      "status": "announced",
      "stage": "Product integration with downstream order attestation",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_HPE → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "The downstream Vultr order is not AMD revenue or proof of completed rack delivery. No Vultr node or inferred direct AMD sale is added."
    },
    {
      "id": "M7_06",
      "from": "N_AMD",
      "to": "N_SNPS",
      "class": "Compute/IP",
      "label": "Versal silicon inside verification systems",
      "detail": "Synopsys says its HAPS-200 and ZeBu-200 systems use AMD Versal VP1902 silicon.",
      "source_ids": [
        "M7S07"
      ],
      "date": "2025-02-13",
      "status": "historical",
      "stage": "Named hardware product integration",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_SNPS → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical integration; procurement path and chip volumes are undisclosed. This is not the reverse EDA service."
    },
    {
      "id": "M7_07",
      "from": "N_SNPS",
      "to": "N_AMD",
      "class": "EDA/tooling",
      "label": "Hardware-assisted design verification",
      "detail": "Synopsys names AMD among customers deploying its prototyping and emulation technologies.",
      "source_ids": [
        "M7S07"
      ],
      "date": "2025-02-13",
      "status": "historical",
      "stage": "Customer deployment attested in 2025",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AMD → N_SNPS",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No current license renewal, installed system count, or dependency concentration is established."
    },
    {
      "id": "M7_08",
      "from": "N_AMD",
      "to": "N_CDNS",
      "class": "Compute/IP",
      "label": "Versal FPGA in Cadence Protium",
      "detail": "Cadence incorporates AMD VP1902 in Protium X3 and qualifies EPYC host servers.",
      "source_ids": [
        "M7S08"
      ],
      "date": "2024-04-17",
      "status": "historical",
      "stage": "Product integration announced; EPYC hosts qualified",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_CDNS → N_AMD",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Only the FPGA integration supports component dependence; host qualification alone does not prove host purchases. Current quantities UNKNOWN."
    },
    {
      "id": "M7_09",
      "from": "N_CDNS",
      "to": "N_AMD",
      "class": "EDA/tooling",
      "label": "Palladium and Protium for AMD design",
      "detail": "AMD's named executive says the new Cadence systems add to AMD's presilicon verification capabilities.",
      "source_ids": [
        "M7S08"
      ],
      "date": "2024-04-17",
      "status": "historical",
      "stage": "Vendor/customer design-tool attestation",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AMD → N_CDNS",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No current licensing scope, renewal date, invoice or exclusivity. Distinct from AMD hardware used inside Cadence systems."
    },
    {
      "id": "M7_10",
      "from": "N_AVGO",
      "to": "N_AAPL",
      "class": "Component",
      "label": "Radio-frequency chips for Apple",
      "detail": "Apple confirms Broadcom RF component production and a multiyear supply expansion.",
      "source_ids": [
        "M7S09"
      ],
      "date": "2026-10-20",
      "status": "documented",
      "stage": "Existing production plus future expansion",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → N_AVGO",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "RF/connectivity is device infrastructure, not proof of Apple AI accelerator silicon. Future aggregate chips are not current shipments."
    },
    {
      "id": "M7_11",
      "from": "N_COHR",
      "to": "N_AAPL",
      "class": "Component",
      "label": "VCSEL lasers for Face ID sensing",
      "detail": "Apple names Coherent's Texas VCSEL supply for iPhone and iPad sensing.",
      "source_ids": [
        "M7S09"
      ],
      "date": "2026-10-20",
      "status": "documented",
      "stage": "Named component supply",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → N_COHR",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Device sensing link, not a claim that Coherent supplies Apple's AI data-center optical networking."
    },
    {
      "id": "M7_12",
      "from": "X_CORNING",
      "to": "N_AAPL",
      "class": "Component",
      "label": "Specialty cover glass",
      "detail": "Apple confirms Corning produces specialty cover glass for its devices.",
      "source_ids": [
        "M7S09"
      ],
      "date": "2026-10-20",
      "status": "documented",
      "stage": "Existing supply with future production-location expansion",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → X_CORNING",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Peripheral device/material dependency, not an AI compute chokepoint. End-2026 localization target not assumed completed."
    },
    {
      "id": "M7_13",
      "from": "N_AMKR",
      "to": "N_AAPL",
      "class": "Manufacturing",
      "label": "Planned chip packaging and test",
      "detail": "Apple identifies Amkor's Arizona facility as a future Apple packaging and test site.",
      "source_ids": [
        "M7S09",
        "M7S10"
      ],
      "date": "2026-10-20",
      "status": "announced",
      "stage": "Facility under construction; named future customer",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → N_AMKR",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No production at the new site is claimed. Apple construction funding is not automatically equity ownership or completed service delivery."
    },
    {
      "id": "M7_14",
      "from": "N_GFS",
      "to": "N_AAPL",
      "class": "Manufacturing",
      "label": "Wireless and power-management manufacturing",
      "detail": "Apple names its GlobalFoundries agreement for wireless and power-management manufacturing.",
      "source_ids": [
        "M7S10"
      ],
      "date": "2025-08-06",
      "status": "historical",
      "stage": "Manufacturing expansion agreement attested in 2025",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → N_GFS",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Do not infer that GlobalFoundries fabricates Apple's leading-edge application processors; no 2026 production completion confirmation."
    },
    {
      "id": "M7_15",
      "from": "U_nasdaq_TXN",
      "to": "N_AAPL",
      "class": "Component",
      "label": "Foundational analog semiconductors",
      "detail": "Apple names TI capacity expansion for foundational semiconductors in its products.",
      "source_ids": [
        "M7S10"
      ],
      "date": "2025-08-06",
      "status": "historical",
      "stage": "Existing partnership plus future capacity commitment",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AAPL → U_nasdaq_TXN",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical supplier statement; specific part allocation and AI-related revenue UNKNOWN."
    },
    {
      "id": "M7_16",
      "from": "N_AMAT",
      "to": "N_AAPL",
      "class": "Co-development",
      "label": "U.S. chip-equipment production collaboration",
      "detail": "Apple directly partners with Applied Materials to expand U.S. semiconductor-equipment production.",
      "source_ids": [
        "M7S10"
      ],
      "date": "2025-08-06",
      "status": "historical",
      "stage": "Manufacturing ecosystem collaboration",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "propagation": false,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Not evidence Apple purchases or owns wafer-fab tools. No equipment-delivery or cash direction is inferred."
    },
    {
      "id": "M7_17",
      "from": "N_GOOG",
      "to": "N_AAPL",
      "class": "Cloud/software",
      "label": "Gemini and cloud technology for Apple models",
      "detail": "The joint statement says next-generation Apple Foundation Models will use Google's Gemini models and cloud technology.",
      "source_ids": [
        "M7S11"
      ],
      "date": "2026-01-12",
      "status": "announced",
      "stage": "Multiyear technology collaboration for future Apple features",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No price, Google-hosted production workload, shipped Siri upgrade, or migration of Private Cloud Compute is established by the statement."
    },
    {
      "id": "M7_18",
      "from": "X_OPENAI",
      "to": "N_AAPL",
      "class": "Cloud/software",
      "label": "ChatGPT in Siri and Writing Tools",
      "detail": "Apple released ChatGPT access through Siri and Writing Tools.",
      "source_ids": [
        "M7S12"
      ],
      "date": "2024-12-11",
      "status": "historical",
      "stage": "Released model-service integration in 2024",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No Apple-to-OpenAI payment, current usage volume or exclusivity is shown. Free user integration is not proof of a free intercompany contract."
    },
    {
      "id": "M7_19",
      "from": "N_AMZN",
      "to": "N_META",
      "class": "Cloud/software",
      "label": "AWS Graviton compute for Meta agents",
      "detail": "Meta announces an AWS agreement for tens of millions of Graviton cores supporting agentic AI.",
      "source_ids": [
        "M7S13"
      ],
      "date": "2026-04-24",
      "status": "announced",
      "stage": "Cloud-compute agreement; initial deployment planned",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_META → N_AMZN",
      "amount": null,
      "propagation": true,
      "historical": false,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Cloud access, not a claim that AWS sells standalone Graviton chips. Deployment completion, contracted money and delivered cores UNKNOWN."
    },
    {
      "id": "M7_20",
      "from": "N_META",
      "to": "N_AMZN",
      "class": "Co-development",
      "label": "Llama model distribution in Bedrock",
      "detail": "AWS makes Meta Llama 4 Scout and Maverick available in managed Bedrock.",
      "source_ids": [
        "M7S14"
      ],
      "date": "2025-04-28",
      "status": "historical",
      "stage": "Model integration and distribution",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "propagation": false,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "An open-weight distribution/integration relationship does not prove an AWS payment to Meta or ongoing supply interruption on Meta removal."
    },
    {
      "id": "M7_21",
      "from": "N_META",
      "to": "N_MSFT",
      "class": "Co-development",
      "label": "Llama model integration in Azure",
      "detail": "Meta and Microsoft established Llama distribution in Azure; Microsoft's 2025 recap includes Llama 4.",
      "source_ids": [
        "M7S15",
        "M7S27"
      ],
      "date": "2025-05-21",
      "status": "historical",
      "stage": "Model integration and distribution",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "propagation": false,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "No royalty or ongoing procurement is established; do not count open-weight availability as a hardware supplier dependency."
    },
    {
      "id": "M7_22",
      "from": "N_QCOM",
      "to": "N_META",
      "class": "Compute/IP",
      "label": "Snapdragon silicon in AI glasses",
      "detail": "Meta explicitly identifies Snapdragon AR1 Gen1 in Ray-Ban Meta smart glasses.",
      "source_ids": [
        "M7S16"
      ],
      "date": "2023-09-27",
      "status": "historical",
      "stage": "Named device generation integration",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_META → N_QCOM",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical first-generation evidence only; not a claim that every 2026 glasses model uses the same chip. Buyer may be the manufacturing partner."
    },
    {
      "id": "M7_23",
      "from": "X_SAMSUNG",
      "to": "N_TSLA",
      "class": "Manufacturing",
      "label": "AI6 foundry supply agreement",
      "detail": "Reuters reports Tesla's Samsung agreement; Musk identified the planned Texas AI6 manufacturing program.",
      "source_ids": [
        "M7S17",
        "M7S18"
      ],
      "date": "2025-07-28",
      "status": "historical",
      "stage": "Reported multiyear contract for future AI6 production",
      "grade": "B",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_TSLA → X_SAMSUNG",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Grade B: Samsung's filing did not publicly name the customer; naming relies on Musk statements reported by the agencies. Not delivered AI6 silicon."
    },
    {
      "id": "M7_24",
      "from": "X_TSMC",
      "to": "N_TSLA",
      "class": "Manufacturing",
      "label": "Planned AI5 chip fabrication",
      "detail": "Yonhap reports Musk naming TSMC as the planned AI5 producer.",
      "source_ids": [
        "M7S17"
      ],
      "date": "2025-07-28",
      "status": "historical",
      "stage": "Reported named future fabrication plan",
      "grade": "B",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_TSLA → X_TSMC",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical plan, not evidence of current exclusivity or volume production. Later dual-sourcing/tape-out reporting requires refresh; no manufacturer inferred for a pictured sample."
    },
    {
      "id": "M7_25",
      "from": "N_NVDA",
      "to": "N_CDNS",
      "class": "Component",
      "label": "BlueField and InfiniBand in Cadence systems",
      "detail": "Cadence states its verification systems are powered by NVIDIA BlueField and Quantum InfiniBand.",
      "source_ids": [
        "M7S08"
      ],
      "date": "2024-04-17",
      "status": "historical",
      "stage": "Named verification-system hardware integration",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_CDNS → N_NVDA",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Kept because it reveals a material cross-vendor EDA hardware loop, not to pad NVIDIA degree. No quantity or current purchasing scope."
    },
    {
      "id": "M7_26",
      "from": "N_SNPS",
      "to": "N_NVDA",
      "class": "EDA/tooling",
      "label": "HAPS prototyping for NVIDIA designs",
      "detail": "NVIDIA's executive describes achieved HAPS-200 performance and plans to scale deployment.",
      "source_ids": [
        "M7S07"
      ],
      "date": "2025-02-13",
      "status": "historical",
      "stage": "Customer deployment with planned expansion",
      "grade": "A",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Balanced Mag7 and AMD supplier/customer/technical/capital review",
      "layer": "tech20",
      "review_date": "2026-12-01",
      "supersedes": [],
      "policy_ids": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_NVDA → N_SNPS",
      "amount": null,
      "propagation": true,
      "historical": true,
      "policy_exposure": "UNKNOWN; no present policy violation or jurisdiction-specific restriction inferred.",
      "limits": "Historical use of tools is separate from NVIDIA's later Synopsys equity investment and from AMD silicon inside those tools."
    },
    {
      "id": "PC20_01",
      "from": "N_AVGO",
      "to": "N_GOOG",
      "class": "Compute/IP",
      "label": "Custom TPU supply agreement",
      "detail": "Broadcom agreed to develop and supply future Google TPUs, alongside networking and component supply assurance.",
      "source_ids": [
        "PC20_BGOOG"
      ],
      "date": "2026-04-06",
      "status": "announced",
      "grade": "A",
      "stage": "announced commercial supply agreement",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "No delivered quantities, customer concentration or payment terms disclosed.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_02",
      "from": "N_AVGO",
      "to": "N_META",
      "class": "Co-development",
      "label": "MTIA custom-silicon partnership",
      "detail": "Meta and Broadcom announced multi-generation MTIA design, packaging and networking collaboration.",
      "source_ids": [
        "PC20_BMETA"
      ],
      "date": "2026-04-14",
      "status": "announced",
      "grade": "A",
      "stage": "announced joint development",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Does not prove production allocation, exclusivity or chip shipments.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_03",
      "from": "N_MU",
      "to": "X_ANTHROPIC",
      "class": "Component",
      "label": "AI memory and storage supply agreement",
      "detail": "Micron and Anthropic entered a datacenter memory and storage supply agreement.",
      "source_ids": [
        "PC20_MUANT"
      ],
      "date": "2026-06-22",
      "status": "announced",
      "grade": "A",
      "stage": "announced supply agreement",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Volumes, revenue recognition and delivery timing UNKNOWN.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_04",
      "from": "X_ANTHROPIC",
      "to": "N_MU",
      "class": "Cloud/software",
      "label": "Claude deployed internally",
      "detail": "Micron reports Claude deployment across software engineering, manufacturing and enterprise workflows.",
      "source_ids": [
        "PC20_MUANT"
      ],
      "date": "2026-06-22",
      "status": "documented",
      "grade": "A",
      "stage": "documented internal deployment",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Seats, utilization and commercial fees UNKNOWN.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_05",
      "from": "N_MU",
      "to": "X_ANTHROPIC",
      "class": "Co-development",
      "label": "Memory-stack optimization",
      "detail": "The companies will optimize HBM, DRAM and SSD architectures for Anthropic workloads.",
      "source_ids": [
        "PC20_MUANT"
      ],
      "date": "2026-06-22",
      "status": "announced",
      "grade": "A",
      "stage": "announced technical collaboration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Not a completed qualification or proven performance advantage.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_06",
      "from": "U_nasdaq_PLTR",
      "to": "N_NVDA",
      "class": "Cloud/software",
      "label": "Supply-chain intelligence deployment",
      "detail": "NVIDIA reports Palantir Foundry, AIP and Ontology being deployed in its supply chain.",
      "source_ids": [
        "PC20_PLNV"
      ],
      "date": "2026-09-10",
      "status": "documented",
      "grade": "A",
      "stage": "documented initial deployment",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Company-reported rollout, not independently verified savings or full production penetration.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_07",
      "from": "X_ANTHROPIC",
      "to": "U_nasdaq_PLTR",
      "class": "Cloud/software",
      "label": "Claude available in AIP",
      "detail": "Palantir documents Claude model availability for eligible commercial AIP environments.",
      "source_ids": [
        "PC20_PLMODELS"
      ],
      "date": "2026-09-29",
      "status": "documented",
      "grade": "A",
      "stage": "documented product integration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Access geography and hosting path vary; payment counterparty may be customer or cloud provider.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_08",
      "from": "N_AMZN",
      "to": "U_nasdaq_PLTR",
      "class": "Cloud/software",
      "label": "AWS Bedrock model access in AIP",
      "detail": "Palantir documents an AWS Bedrock route for Anthropic models within AIP.",
      "source_ids": [
        "PC20_PLMODELS"
      ],
      "date": "2026-09-29",
      "status": "documented",
      "grade": "A",
      "stage": "documented platform integration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Does not disclose Palantir cloud spend; customers may supply credentials or contracts.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_09",
      "from": "N_SMCI",
      "to": "U_nasdaq_CSCO",
      "class": "Compute/IP",
      "label": "Supermicro rack systems for Cisco AI factory",
      "detail": "Cisco announced Supermicro high-density liquid- and air-cooled systems in its rack-scale AI offering.",
      "source_ids": [
        "PC20_CSMICRO"
      ],
      "date": "2026-08-25",
      "status": "announced",
      "grade": "A",
      "stage": "announced commercial offering",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "October offering start was prospective in source; no subsequent shipment verification.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_10",
      "from": "U_nasdaq_CSCO",
      "to": "U_nasdaq_PLTR",
      "class": "Co-development",
      "label": "Sovereign AI infrastructure integration",
      "detail": "Cisco and Palantir combine secure AI infrastructure with Palantir's sovereign AI and cybersecurity stack.",
      "source_ids": [
        "PC20_CSPL"
      ],
      "date": "2026-09-10",
      "status": "announced",
      "grade": "A",
      "stage": "announced integration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "No named end-customer deployment or purchase commitment established.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_11",
      "from": "U_nasdaq_PANW",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "Validated AI security integration",
      "detail": "Prisma AIRS and BlueField network interception are included in NVIDIA's Enterprise AI Factory reference architecture.",
      "source_ids": [
        "PC20_PANV"
      ],
      "date": "2026-01-05",
      "status": "documented",
      "grade": "A",
      "stage": "documented validated architecture",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Compatibility and validation do not mean NVIDIA procures the security product.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_12",
      "from": "N_INTC",
      "to": "N_GOOG",
      "class": "Compute/IP",
      "label": "Xeon cloud compute and future capacity",
      "detail": "Intel identifies Xeon 6 in Google's C4/N4 services and a multi-year AI infrastructure collaboration.",
      "source_ids": [
        "PC20_INGOOG"
      ],
      "date": "2026-04-09",
      "status": "documented",
      "grade": "A",
      "stage": "documented deployment plus future supply",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Future CPU/IPU plans are not delivered capacity; no spend or market-share inference.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_13",
      "from": "N_GOOG",
      "to": "N_INTC",
      "class": "Cloud/software",
      "label": "Gemini and cloud transformation",
      "detail": "Intel plans to integrate Gemini Enterprise and Google Cloud into internal enterprise workflows.",
      "source_ids": [
        "PC20_GOOGIN"
      ],
      "date": "2026-07-16",
      "status": "announced",
      "grade": "A",
      "stage": "announced enterprise deployment",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Early pilots do not establish completion across the workforce.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_14",
      "from": "N_INTC",
      "to": "N_MSFT",
      "class": "Compute/IP",
      "label": "Azure Xeon and capacity agreement",
      "detail": "Intel and Microsoft announced multi-year Xeon capacity, alongside existing Azure Xeon 6 use.",
      "source_ids": [
        "PC20_INMS"
      ],
      "date": "2026-11-18",
      "status": "documented",
      "grade": "A",
      "stage": "documented deployment plus future supply",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Future Diamond Rapids capacity is not current shipment volume.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_15",
      "from": "N_INTC",
      "to": "N_MSFT",
      "class": "Manufacturing",
      "label": "EMIB packaging for Azure silicon",
      "detail": "Microsoft announced Intel Foundry EMIB adoption for future Azure first-party silicon.",
      "source_ids": [
        "PC20_INMS"
      ],
      "date": "2026-11-18",
      "status": "announced",
      "grade": "A",
      "stage": "announced advanced-packaging adoption",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Manufacturing",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "This is a packaging relationship, not proof of Intel wafer fabrication or production yield.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_16",
      "from": "N_AMAT",
      "to": "N_MU",
      "class": "Co-development",
      "label": "EPIC memory development",
      "detail": "Applied Materials and Micron announced joint memory-process development through EPIC and Micron facilities.",
      "source_ids": [
        "PC20_AMMU"
      ],
      "date": "2026-03-10",
      "status": "announced",
      "grade": "A",
      "stage": "announced joint R&D",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "No equipment purchase order, yield guarantee or research cost allocation inferred.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_17",
      "from": "N_AMAT",
      "to": "X_SKHYNIX",
      "class": "Co-development",
      "label": "EPIC next-generation memory R&D",
      "detail": "Applied and SK hynix announced a long-term memory technology R&D partnership.",
      "source_ids": [
        "PC20_AMSK"
      ],
      "date": "2026-03-10",
      "status": "announced",
      "grade": "A",
      "stage": "announced joint R&D",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Collaboration is not evidence of a specific production tool order.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_18",
      "from": "N_AMAT",
      "to": "X_SAMSUNG",
      "class": "Co-development",
      "label": "EPIC materials-engineering partnership",
      "detail": "Samsung joined Applied's EPIC collaboration for semiconductor materials and integration development.",
      "source_ids": [
        "PC20_AMSAM"
      ],
      "date": "2026-02-11",
      "status": "announced",
      "grade": "A",
      "stage": "announced joint R&D",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "No completed process qualification or production allocation inferred.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_19",
      "from": "N_LRCX",
      "to": "N_MU",
      "class": "EDA/tooling",
      "label": "Fab equipment and support",
      "detail": "Lam's fiscal 2026 filing names Micron among its significant customers during fiscal 2026, 2025 and 2024.",
      "source_ids": [
        "PC20_LAM"
      ],
      "date": "2026-08-07",
      "status": "documented",
      "grade": "A",
      "stage": "documented multi-year customer relationship",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Filing aggregates a three-year customer list; specific tools, latest orders and annual customer revenue UNKNOWN.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_20",
      "from": "N_LRCX",
      "to": "X_SAMSUNG",
      "class": "EDA/tooling",
      "label": "Fab equipment and support",
      "detail": "Lam's fiscal 2026 filing names Samsung among its significant customers during fiscal 2026, 2025 and 2024.",
      "source_ids": [
        "PC20_LAM"
      ],
      "date": "2026-08-07",
      "status": "documented",
      "grade": "A",
      "stage": "documented multi-year customer relationship",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Filing aggregates a three-year customer list; specific tools, latest orders and annual customer revenue UNKNOWN.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_21",
      "from": "N_LRCX",
      "to": "X_SKHYNIX",
      "class": "EDA/tooling",
      "label": "Fab equipment and support",
      "detail": "Lam's fiscal 2026 filing names SK hynix among its significant customers during fiscal 2026, 2025 and 2024.",
      "source_ids": [
        "PC20_LAM"
      ],
      "date": "2026-08-07",
      "status": "documented",
      "grade": "A",
      "stage": "documented multi-year customer relationship",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Filing aggregates a three-year customer list; specific tools, latest orders and annual customer revenue UNKNOWN.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_22",
      "from": "N_NVDA",
      "to": "N_ORCL",
      "class": "Compute/IP",
      "label": "Vera Rubin and Vera on OCI",
      "detail": "Oracle reports general availability of NVIDIA Vera Rubin NVL72 and Vera CPU infrastructure on OCI.",
      "source_ids": [
        "PC20_ORNV"
      ],
      "date": "2026-10-27",
      "status": "documented",
      "grade": "A",
      "stage": "documented general availability",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Announced multi-gigawatt expansion is future capacity, not verified installed scale.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_23",
      "from": "N_AMD",
      "to": "N_ORCL",
      "class": "Compute/IP",
      "label": "AMD Instinct cloud infrastructure",
      "detail": "Oracle documented general availability of MI355X-based OCI compute and plans for later MI450 deployments.",
      "source_ids": [
        "PC20_ORAMD"
      ],
      "date": "2025-10-14",
      "status": "historical",
      "grade": "A",
      "stage": "documented availability as of 2025-10-14",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Historical availability retained; the scheduled 2026 MI450 ramp was not independently verified as completed.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_24",
      "from": "N_GOOG",
      "to": "N_ORCL",
      "class": "Compute/IP",
      "label": "Future Google TPU on OCI",
      "detail": "Oracle announced Google TPU 8t and 8i deployment on OCI planned for 2027.",
      "source_ids": [
        "PC20_ORGOOG"
      ],
      "date": "2026-10-27",
      "status": "announced",
      "grade": "A",
      "stage": "announced future capacity",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Compute/IP",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Not live TPU availability at the December 2026 research cutoff.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_25",
      "from": "N_ORCL",
      "to": "X_OPENAI",
      "class": "Cloud/software",
      "label": "Operational Abilene AI capacity",
      "detail": "Oracle reports OpenAI trained and served models using OCI's Abilene Blackwell supercluster.",
      "source_ids": [
        "PC20_ORNV"
      ],
      "date": "2026-10-27",
      "status": "documented",
      "grade": "A",
      "stage": "documented operational customer deployment",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Corporate report, not audited utilization; future additional capacity and cash payments remain separate.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_26",
      "from": "N_IBM",
      "to": "N_ORCL",
      "class": "Co-development",
      "label": "Hybrid-cloud software interoperability",
      "detail": "IBM reports Red Hat software purchasing and marketplace availability on OCI, with Turbonomic deployment certification.",
      "source_ids": [
        "PC20_IBMOR"
      ],
      "date": "2026-10-26",
      "status": "documented",
      "grade": "A",
      "stage": "documented technical and marketplace integration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "No Oracle end-customer purchase or completed future Maximo connector inferred.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_27",
      "from": "X_ANTHROPIC",
      "to": "N_IBM",
      "class": "Cloud/software",
      "label": "Claude in IBM Bob",
      "detail": "IBM Bob became generally available with model orchestration including Anthropic Claude.",
      "source_ids": [
        "PC20_IBMANT"
      ],
      "date": "2026-04-28",
      "status": "documented",
      "grade": "A",
      "stage": "documented general availability",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Cloud/software",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Multi-model product, not exclusive dependence; pass-through usage does not disclose bilateral fees.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_28",
      "from": "N_CRM",
      "to": "X_ANTHROPIC",
      "class": "Co-development",
      "label": "Claudeforce enterprise workflow integration",
      "detail": "Salesforce and Anthropic announced Claude/Salesforce integration available to selected pilot customers.",
      "source_ids": [
        "PC20_CRMANT"
      ],
      "date": "2026-08-26",
      "status": "documented",
      "grade": "A",
      "stage": "documented pilot with future beta",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Expected September beta is not independently confirmed general availability.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_29",
      "from": "U_nasdaq_CRWD",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "Agent runtime security integration",
      "detail": "CrowdStrike and NVIDIA announced Falcon Guardian integration with OpenShell and further silicon-level security work.",
      "source_ids": [
        "PC20_CRNV"
      ],
      "date": "2026-10-21",
      "status": "announced",
      "grade": "A",
      "stage": "announced integration roadmap",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Future Sentry features are not fully deployed services; no NVIDIA purchase established.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "PC20_30",
      "from": "U_nasdaq_CRWD",
      "to": "X_OPENAI",
      "class": "Co-development",
      "label": "Agentic cybersecurity integration",
      "detail": "CrowdStrike and OpenAI announced expanded Codex and GPT cybersecurity integration with the Falcon platform.",
      "source_ids": [
        "PC20_CROAI"
      ],
      "date": "2026-09-02",
      "status": "announced",
      "grade": "A",
      "stage": "announced technical integration",
      "review_date": "2026-12-01",
      "phase": "U.S. AI/technology coverage review",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst exposure screen only; export classification, destination, licensing and legal applicability UNKNOWN.",
      "limits": "Not an investment or evidence OpenAI itself purchased Falcon.",
      "layer": "tech20",
      "supersedes": [],
      "policy_ids": []
    }
  ],
  "capital_relationships": [
    {
      "id": "C01",
      "from": "N_GOOG",
      "to": "N_SPACEX",
      "type": "equity_investment",
      "date": "2015-01-20",
      "status": "historical_documented",
      "grade": "B",
      "source_ids": [
        "C_GOOG_CAPITAL",
        "C_GOOG_CAPITAL_REPRINT"
      ],
      "label": "Google participated in SpaceX financing",
      "detail": "Contemporaneous reports identify Google and Fidelity as investors in a shared $1 billion round.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "Per-investor amount and current stake UNKNOWN. Combined round total is not Google's contribution; 2015 stake is not current ownership. Google Inc is represented under the current Alphabet issuer node.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C02",
      "from": "X_SOFTBANK_GROUP",
      "to": "X_STARGATE",
      "type": "announced_equity_funder",
      "date": "2025-01-22",
      "status": "announced",
      "grade": "A",
      "source_ids": [
        "C_STARGATE"
      ],
      "label": "Initial equity funder; financial lead",
      "detail": "Named in the original Stargate announcement.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "No per-party paid contribution or ownership percentage established. Project investment ambitions are not spent capital or delivered capacity.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C03",
      "from": "X_OPENAI",
      "to": "X_STARGATE",
      "type": "announced_equity_funder",
      "date": "2025-01-22",
      "status": "announced",
      "grade": "A",
      "source_ids": [
        "C_STARGATE"
      ],
      "label": "Initial equity funder; operational lead",
      "detail": "Named in the original Stargate announcement.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "No per-party paid contribution or ownership percentage established. Project investment ambitions are not spent capital or delivered capacity.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C04",
      "from": "N_ORCL",
      "to": "X_STARGATE",
      "type": "announced_equity_funder",
      "date": "2025-01-22",
      "status": "announced",
      "grade": "A",
      "source_ids": [
        "C_STARGATE"
      ],
      "label": "Initial equity funder",
      "detail": "Named in the original Stargate announcement.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "No per-party paid contribution or ownership percentage established. Project investment ambitions are not spent capital or delivered capacity.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C05",
      "from": "X_MGX",
      "to": "X_STARGATE",
      "type": "announced_equity_funder",
      "date": "2025-01-22",
      "status": "announced",
      "grade": "A",
      "source_ids": [
        "C_STARGATE"
      ],
      "label": "Initial equity funder",
      "detail": "Named in the original Stargate announcement.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "No per-party paid contribution or ownership percentage established. Project investment ambitions are not spent capital or delivered capacity.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C06",
      "from": "X_MGX",
      "to": "N_SPACEX",
      "type": "equity_investment",
      "date": "2026-10-19",
      "status": "documented",
      "grade": "A",
      "source_ids": [
        "C_MGX_INVEST"
      ],
      "label": "MGX reported SpaceX investment",
      "detail": "MGX's board update discussed its investment following SpaceX's IPO.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "Investment vehicle, purchase date, stake and individual consideration UNKNOWN; not a SpaceX customer contract.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "C07",
      "from": "X_MGX",
      "to": "X_ANTHROPIC",
      "type": "equity_investment",
      "date": "2026-10-19",
      "status": "documented",
      "grade": "A",
      "source_ids": [
        "C_MGX_INVEST"
      ],
      "label": "MGX participated in Anthropic Series H",
      "detail": "MGX reported participation in the pre-IPO Series H.",
      "amount": null,
      "currency": "USD",
      "ownership_percent": null,
      "limits": "Round total and valuation are not MGX's investment amount; post-IPO ownership UNKNOWN. No model-service procurement inferred.",
      "propagation": false,
      "layer": "capital",
      "cash_model": "NOT_APPLICABLE"
    },
    {
      "id": "M7C01",
      "from": "N_AMD",
      "to": "X_OPENAI",
      "type": "warrant grant",
      "date": "2025-10-05",
      "date_precision": "day",
      "status": "historical",
      "stage": "Conditional equity warrant issued; vesting/exercise not established",
      "source_ids": [
        "M7S19"
      ],
      "grade": "A",
      "amount": null,
      "shares_max": 160000000,
      "cash_model": "NOT_APPLICABLE",
      "propagation": false,
      "detail": "AMD granted OpenAI OpCo a warrant tied to GPU purchase and other milestones.",
      "limits": "Direction denotes grant of rights from issuer to holder, not cash investment. Not 160 million shares already owned; no December 2026 vesting amount inferred.",
      "layer": "capital"
    },
    {
      "id": "M7C02",
      "from": "N_NVDA",
      "to": "N_SNPS",
      "type": "equity investment",
      "date": "2025-12-01",
      "date_precision": "day",
      "status": "historical",
      "stage": "Announced completed common-stock investment",
      "source_ids": [
        "M7S20"
      ],
      "grade": "A",
      "amount": null,
      "cash_model": "NOT_APPLICABLE",
      "propagation": false,
      "detail": "NVIDIA announced purchasing Synopsys common stock.",
      "limits": "Historical capital transaction; current stake and control rights UNKNOWN. Kept separate from EDA/hardware relations; no cash-flow reversal.",
      "layer": "capital"
    },
    {
      "id": "M7C03",
      "from": "N_MSFT",
      "to": "X_OPENAI",
      "type": "ownership snapshot",
      "date": "2025-10-28",
      "date_precision": "day",
      "status": "historical",
      "stage": "Recapitalization ownership snapshot",
      "source_ids": [
        "M7S21"
      ],
      "grade": "A",
      "amount": null,
      "cash_model": "NOT_APPLICABLE",
      "propagation": false,
      "detail": "Microsoft reported roughly 27% as-converted diluted ownership following the recapitalization.",
      "limits": "Not a December 2026 ownership percentage; subsequent financings can dilute it. Not a new payment on the publication date.",
      "layer": "capital"
    },
    {
      "id": "M7C04",
      "from": "N_AMZN",
      "to": "X_ANTHROPIC",
      "type": "minority equity investment",
      "date": "2024-11-22",
      "date_precision": "day",
      "status": "historical",
      "stage": "Additional investment announcement",
      "source_ids": [
        "M7S26"
      ],
      "grade": "A",
      "amount": null,
      "cash_model": "NOT_APPLICABLE",
      "propagation": false,
      "detail": "Anthropic announced additional Amazon investment while describing Amazon as a minority investor.",
      "limits": "Historical only; not the current total invested or post-IPO ownership. Later funding exists and is not silently reconciled here.",
      "layer": "capital"
    },
    {
      "id": "M7C05",
      "from": "N_TSLA",
      "to": "N_SPACEX",
      "type": "equity investment",
      "date": "2026-03",
      "date_precision": "month",
      "status": "historical",
      "stage": "Completed common-stock investment reported in 2026 quarterly filing",
      "source_ids": [
        "M7S28"
      ],
      "grade": "A",
      "amount": null,
      "cash_model": "NOT_APPLICABLE",
      "propagation": false,
      "detail": "Tesla reports a March 2026 investment in SpaceX common stock, formerly an xAI preferred-share investment, under 1% at acquisition.",
      "limits": "Not evidence of chip sales, cloud capacity, shared treasury, or present ownership percentage. Exact event day not resolved by the selected quarterly filing.",
      "layer": "capital"
    },
    {
      "id": "PC20_CAP01",
      "from": "N_MU",
      "to": "X_ANTHROPIC",
      "class": "Investment",
      "label": "Series H equity investment",
      "detail": "Micron reports an investment in Anthropic's Series H financing.",
      "source_ids": [
        "PC20_MUANT"
      ],
      "date": "2026-06-22",
      "status": "documented",
      "grade": "A",
      "stage": "documented investment",
      "review_date": "2026-12-01",
      "phase": "us-tech20-expansion",
      "lane": "capital",
      "amount": null,
      "currency": null,
      "ownership_percentage": null,
      "cash_model": "NOT_APPLICABLE",
      "limits": "Amount and ownership stake UNKNOWN. Kept outside operational supply and reverse customer-payment flows.",
      "layer": "capital",
      "propagation": false
    }
  ],
  "additional_nodes": [
    {
      "id": "N_ORCL",
      "name": "Oracle",
      "legal_name": "Oracle Corporation",
      "symbol": "ORCL",
      "listed": true,
      "market": "U.S.-listed",
      "exchange": "NYSE",
      "country": "United States",
      "role": "Cloud infrastructure, database and enterprise AI platform",
      "source_ids": [
        "C_ORCL_ID"
      ],
      "limits": "Supplemental current node, not retroactive Nasdaq-100 member. Platforms research owns operating dependencies.",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "NYSE",
      "listing_sources": [
        "C_ORCL_ID"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Oracle Corporation"
    },
    {
      "id": "X_SOFTBANK_GROUP",
      "name": "SoftBank Group",
      "legal_name": "SoftBank Group Corp.",
      "symbol": "9984",
      "listed": true,
      "market": "Japan",
      "exchange": "Tokyo Stock Exchange Prime Market",
      "country": "Japan",
      "role": "AI investment holding company; Stargate financial lead",
      "source_ids": [
        "C_SBG_ID",
        "C_STARGATE"
      ],
      "limits": "Distinct legal issuer from A_SB SoftBank Corp9434. Do not merge their operational contracts or market caps.",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "Tokyo Stock Exchange Prime Market",
      "listing_sources": [
        "C_SBG_ID",
        "C_STARGATE"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "SoftBank Group Corp."
    },
    {
      "id": "X_STARGATE",
      "name": "Stargate project",
      "symbol": null,
      "listed": false,
      "market": "External / private",
      "country": "United States",
      "kind": "project",
      "role": "AI infrastructure investment/buildout venture",
      "source_ids": [
        "C_STARGATE"
      ],
      "limits": "Project/venture context, not an independently quoted operating company. Current legal contracting entities and capitalization require separate documents; no synthetic market cap.",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "Not separately listed",
      "listing_sources": [
        "C_STARGATE"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Stargate project"
    },
    {
      "id": "X_MGX",
      "name": "MGX",
      "symbol": null,
      "listed": false,
      "market": "External / private",
      "country": "United Arab Emirates",
      "kind": "investment_platform",
      "role": "Abu Dhabi AI investment platform",
      "source_ids": [
        "C_MGX_ID"
      ],
      "limits": "Contextual capital bridge. Specific fund/SPV making each investment is UNKNOWN; not equivalent to G42, Mubadala or MGX Fund Management Limited by default.",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "Not separately listed",
      "listing_sources": [
        "C_MGX_ID"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "MGX"
    },
    {
      "id": "N_DELL",
      "name": "Dell Technologies",
      "symbol": "DELL",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "role": "AI servers, enterprise storage and networking",
      "phase": "us-tech20",
      "provenance": "December U.S. AI/technology review",
      "listing_source_ids": [
        "M7S22"
      ],
      "listing_reviewed": "2026-12-01",
      "market_cap": null,
      "legal_scope": "Dell Technologies",
      "notes": "Issuer node represents named public parent; operating subsidiaries may provide the actual service.",
      "bridge_context": true,
      "listing_board": "NYSE",
      "listing_sources": [
        "M7S22"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Dell Technologies"
    },
    {
      "id": "N_HPE",
      "name": "Hewlett Packard Enterprise",
      "symbol": "HPE",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "role": "Enterprise AI/HPC systems and networking",
      "phase": "us-tech20",
      "provenance": "December U.S. AI/technology review",
      "listing_source_ids": [
        "M7S05"
      ],
      "listing_reviewed": "2026-12-01",
      "market_cap": null,
      "legal_scope": "Hewlett Packard Enterprise",
      "notes": "Issuer node represents named public parent; operating subsidiaries may provide the actual service.",
      "bridge_context": true,
      "listing_board": "NYSE",
      "listing_sources": [
        "M7S05"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Hewlett Packard Enterprise"
    },
    {
      "id": "N_COHR",
      "name": "Coherent",
      "symbol": "COHR",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "role": "Photonics, lasers and optical components",
      "phase": "us-tech20",
      "provenance": "December U.S. AI/technology review",
      "listing_source_ids": [
        "M7S23"
      ],
      "listing_reviewed": "2026-12-01",
      "market_cap": null,
      "legal_scope": "Coherent",
      "notes": "Issuer node represents named public parent; operating subsidiaries may provide the actual service.",
      "bridge_context": true,
      "listing_board": "NYSE",
      "listing_sources": [
        "M7S23"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Coherent"
    },
    {
      "id": "N_GFS",
      "name": "GlobalFoundries",
      "symbol": "GFS",
      "exchange": "Nasdaq",
      "market": "U.S.-listed",
      "listed": true,
      "role": "Specialty foundry manufacturing",
      "phase": "us-tech20",
      "provenance": "December U.S. AI/technology review",
      "listing_source_ids": [
        "M7S24"
      ],
      "listing_reviewed": "2026-12-01",
      "market_cap": null,
      "legal_scope": "GlobalFoundries",
      "notes": "U.S. listing is not a nationality or incorporation claim; GlobalFoundries issuer identity follows its Form 20-F.",
      "bridge_context": true,
      "listing_board": "Nasdaq",
      "listing_sources": [
        "M7S24"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "GlobalFoundries"
    },
    {
      "id": "N_AMKR",
      "name": "Amkor Technology",
      "symbol": "AMKR",
      "exchange": "Nasdaq",
      "market": "U.S.-listed",
      "listed": true,
      "role": "Semiconductor packaging and test",
      "phase": "us-tech20",
      "provenance": "December U.S. AI/technology review",
      "listing_source_ids": [
        "M7S25"
      ],
      "listing_reviewed": "2026-12-01",
      "market_cap": null,
      "legal_scope": "Amkor Technology",
      "notes": "Issuer node represents named public parent; operating subsidiaries may provide the actual service.",
      "bridge_context": true,
      "listing_board": "Nasdaq",
      "listing_sources": [
        "M7S25"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Amkor Technology"
    },
    {
      "id": "N_SMCI",
      "name": "Supermicro",
      "legal_name": "Super Micro Computer, Inc.",
      "symbol": "SMCI",
      "exchange": "Nasdaq",
      "market": "U.S.-listed",
      "listed": true,
      "sector": "AI servers",
      "role": "Server and rack-scale AI systems supplier",
      "source_ids": [
        "PC20_SMCIID"
      ],
      "universe_membership": "supplemental listed context; outside frozen universes",
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "phase": "us-tech20-expansion",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "Nasdaq",
      "listing_sources": [
        "PC20_SMCIID"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Super Micro Computer, Inc."
    },
    {
      "id": "N_IBM",
      "name": "IBM",
      "legal_name": "International Business Machines Corporation",
      "symbol": "IBM",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "sector": "Enterprise AI software",
      "role": "Hybrid-cloud and enterprise AI software platform",
      "source_ids": [
        "PC20_IBMID",
        "PC20_IBMANT"
      ],
      "universe_membership": "supplemental listed context; outside frozen universes",
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "phase": "us-tech20-expansion",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "NYSE",
      "listing_sources": [
        "PC20_IBMID",
        "PC20_IBMANT"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "International Business Machines Corporation"
    },
    {
      "id": "N_CRM",
      "name": "Salesforce",
      "legal_name": "Salesforce, Inc.",
      "symbol": "CRM",
      "exchange": "NYSE",
      "market": "U.S.-listed",
      "listed": true,
      "sector": "Enterprise AI software",
      "role": "CRM and enterprise-agent workflow platform",
      "source_ids": [
        "PC20_CRMID"
      ],
      "universe_membership": "supplemental listed context; outside frozen universes",
      "listing_status": "CONFIRMED",
      "market_cap_usd": null,
      "market_cap_status": "UNKNOWN",
      "review_date": "2026-12-01",
      "phase": "us-tech20-expansion",
      "bridge_context": true,
      "provenance": "December U.S. AI/technology review",
      "listing_board": "NYSE",
      "listing_sources": [
        "PC20_CRMID"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Salesforce, Inc."
    }
  ],
  "cohort": [
    {
      "rank": 1,
      "id": "N_AAPL",
      "name": "Apple",
      "symbol": "AAPL",
      "usd": 5140000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Devices, silicon and AI operating platform",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/aapl/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 2,
      "id": "N_NVDA",
      "name": "NVIDIA",
      "symbol": "NVDA",
      "usd": 3680000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Accelerated computing",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/nvda/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 3,
      "id": "N_MSFT",
      "name": "Microsoft",
      "symbol": "MSFT",
      "usd": 3620000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Cloud and enterprise AI platform",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/msft/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 4,
      "id": "N_GOOG",
      "name": "Alphabet",
      "symbol": "GOOG/GOOGL",
      "usd": 3610000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Cloud, models and custom compute",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/goog/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 5,
      "id": "N_AMZN",
      "name": "Amazon",
      "symbol": "AMZN",
      "usd": 2800000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "AWS cloud, custom compute and robotics; not retail-only eligibility",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/amzn/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 6,
      "id": "N_SPACEX",
      "name": "SpaceX",
      "symbol": "SPCX",
      "usd": 1870000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Satellite infrastructure and consolidated xAI; subsidiary not separately ranked",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/spcx/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 7,
      "id": "N_TSLA",
      "name": "Tesla",
      "symbol": "TSLA",
      "usd": 1640000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Autonomy, embodied AI and compute",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/tsla/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 8,
      "id": "N_META",
      "name": "Meta Platforms",
      "symbol": "META",
      "usd": 1620000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Frontier models and AI infrastructure",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/meta/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 9,
      "id": "N_AVGO",
      "name": "Broadcom",
      "symbol": "AVGO",
      "usd": 1550000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Networking and custom compute",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/avgo/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 10,
      "id": "X_ANTHROPIC",
      "name": "Anthropic",
      "symbol": "ANT",
      "usd": 1460000000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Frontier AI models",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/ant/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 11,
      "id": "N_MU",
      "name": "Micron",
      "symbol": "MU",
      "usd": 783630000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Memory",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/mu/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 12,
      "id": "N_AMD",
      "name": "AMD",
      "symbol": "AMD",
      "usd": 708540000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Compute",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/amd/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 13,
      "id": "U_nasdaq_PLTR",
      "name": "Palantir Technologies",
      "symbol": "PLTR",
      "usd": 405740000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Enterprise AI platform",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/pltr/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 14,
      "id": "U_nasdaq_CSCO",
      "name": "Cisco Systems",
      "symbol": "CSCO",
      "usd": 386870000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Networking and infrastructure security",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/csco/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 15,
      "id": "N_ORCL",
      "name": "Oracle",
      "symbol": "ORCL",
      "usd": 333940000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Cloud infrastructure and enterprise platform",
      "hq_scope": "United States",
      "source": "https://investor.oracle.com/stock-information/default.aspx?LanguageId=1&print=1",
      "provenance": "New dated cap; primary-index capture corroborated by dated vendor history"
    },
    {
      "rank": 16,
      "id": "U_nasdaq_PANW",
      "name": "Palo Alto Networks",
      "symbol": "PANW",
      "usd": 331650000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "AI-era enterprise security infrastructure",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/panw/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 17,
      "id": "N_INTC",
      "name": "Intel",
      "symbol": "INTC",
      "usd": 314650000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Compute and foundry",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/intc/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 18,
      "id": "N_AMAT",
      "name": "Applied Materials",
      "symbol": "AMAT",
      "usd": 263180000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Semiconductor manufacturing equipment",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/amat/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 19,
      "id": "U_nasdaq_TXN",
      "name": "Texas Instruments",
      "symbol": "TXN",
      "usd": 259910000000.00003,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Analog and embedded semiconductors",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/txn/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    },
    {
      "rank": 20,
      "id": "N_LRCX",
      "name": "Lam Research",
      "symbol": "LRCX",
      "usd": 247440000000,
      "asof": "2026-11-30",
      "eligibility": "SELECTED",
      "eligibility_reason": "Semiconductor manufacturing equipment",
      "hq_scope": "United States",
      "source": "https://stockanalysis.com/stocks/lrcx/market-cap/",
      "provenance": "Reused unchanged Nov30 frozen valuation row from priority28 snapshot; not refreshed"
    }
  ],
  "outcomes": [
    {
      "id": "N_AAPL",
      "name": "Apple",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_10",
            "M7_11",
            "M7_12",
            "M7_13",
            "M7_14",
            "M7_15",
            "M7_17",
            "M7_18"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_16"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "id": "N_AAPL",
          "name": "Apple",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "TSMC/Samsung/Bosch/TDK already mapped. Added Broadcom, Coherent, Corning, Amkor, GlobalFoundries and TI with product/facility scope.",
            "customers": "Consumer end users are outside company-to-company matrix; no fabricated corporate AI-service customer.",
            "technical": "Google Gemini/cloud agreement and released OpenAI integration; Applied Materials partnership is context only, not equipment purchases.",
            "capital": "Supplier capacity funding is not equity ownership. No named Apple investment in OpenAI is established by the reviewed announcements."
          },
          "source_ids": [
            "M7S09",
            "M7S10",
            "M7S11",
            "M7S12"
          ],
          "attempted_urls": [
            "https://www.apple.com/newsroom/2026/10/apple-announces-american-manufacturing-program-partners-for-latest-iphone-lineup/",
            "https://www.apple.com/newsroom/2025/08/apple-increases-us-commitment-to-600-billion-usd-announces-ambitious-program/",
            "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/",
            "https://www.apple.com/newsroom/2024/12/apple-intelligence-now-features-image-playground-genmoji-and-more/"
          ],
          "unresolved_reason": "Apple-specific EDA vendor licensing and current Google/OpenAI economics remain UNKNOWN; do not infer from job advertisements or industry ubiquity."
        }
      ],
      "remaining_gaps": "Apple-specific EDA vendor licensing and current Google/OpenAI economics remain UNKNOWN; do not infer from job advertisements or industry ubiquity."
    },
    {
      "id": "N_NVDA",
      "name": "NVIDIA",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_26",
            "PC20_06"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_25",
            "PC20_22"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_11",
            "PC20_29"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7C02"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_NVDA",
          "name": "NVIDIA",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "Named HAPS customer-use evidence adds Synopsys→NVIDIA tooling; current foundry/HBM/input records already numerous.",
            "customers": "Cadence's named BlueField/InfiniBand hardware integration is added because it exposes cross-vendor EDA dependencies, not generic ecosystem membership.",
            "technical": "The Cadence/AMD/Synopsys loop reveals inputs flowing both ways; no relation is assumed solely from joint membership.",
            "capital": "Synopsys common-stock investment recorded separately from tooling purchases."
          },
          "source_ids": [
            "M7S07",
            "M7S08",
            "M7S20"
          ],
          "attempted_urls": [
            "https://investor.synopsys.com/news/news-details/2025/Synopsys-Expands-the-Industrys-Highest-Performance-Hardware-Assisted-Verification-Portfolio-to-Propel-Next-Generation-Semiconductor-and-Design-Innovation/default.aspx",
            "https://www.cadence.com/en_US/home/company/newsroom/press-releases/pr/2024/cadence-unveils-palladium-z3-and-protium-x3-systems-to-usher-in.html",
            "https://nvidianews.nvidia.com/news/nvidia-and-synopsys-announce-strategic-partnership-to-revolutionize-engineering-and-design"
          ],
          "unresolved_reason": "No claim of exhaustive NVIDIA customer count or comprehensive economics. Existing graph degree reflects researched coverage, not market share or systemic importance by itself."
        }
      ],
      "remaining_gaps": "No claim of exhaustive NVIDIA customer count or comprehensive economics. Existing graph degree reflects researched coverage, not market share or systemic importance by itself."
    },
    {
      "id": "N_MSFT",
      "name": "Microsoft",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_01",
            "PC20_14",
            "PC20_15"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_21"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7C03"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_MSFT",
          "name": "Microsoft",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "AMD MI300X availability and separate MI455X development distinguish deployed from planned infrastructure; existing storage, energy and Anthropic edges retained.",
            "customers": "Existing Azure-to-OpenAI and enterprise links not duplicated; Palantir handled by other researcher.",
            "technical": "Meta Llama distribution added with no ongoing supplier-interruption propagation.",
            "capital": "Dated Microsoft/OpenAI recapitalization ownership snapshot separated from cloud services."
          },
          "source_ids": [
            "M7S01",
            "M7S15",
            "M7S21",
            "M7S27"
          ],
          "attempted_urls": [
            "https://techcommunity.microsoft.com/blog/azureinfrastructureblog/visit-azure-and-amd-at-microsoft-ignite-and-sc26/4570345",
            "https://about.fb.com/news/2023/07/llama-2/",
            "https://www.sec.gov/Archives/edgar/data/789019/000119312525256310/msft-ex99_2.htm",
            "https://learn.microsoft.com/en-us/shows/ai-show/whats-new-in-azure-ai-foundry-april-2025-edition"
          ],
          "unresolved_reason": "December 2026 ownership and Azure's fleet/vendor concentration UNKNOWN. Model availability does not establish royalties."
        }
      ],
      "remaining_gaps": "December 2026 ownership and Azure's fleet/vendor concentration UNKNOWN. Model availability does not establish royalties."
    },
    {
      "id": "N_GOOG",
      "name": "Alphabet",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "C09",
            "M7_03",
            "PC20_01",
            "PC20_12"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_17",
            "PC20_13",
            "PC20_24"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "C08"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "C01"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_GOOG",
          "name": "Alphabet",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "AMD EPYC C4D added; Broadcom TPU/networking assigned sibling. Existing energy suppliers and Anthropic capacity relationships retained.",
            "customers": "Apple model/cloud collaboration provides an explicit cross-Big-Tech link. Google–SpaceX assigned sibling.",
            "technical": "Apple statement preserves on-device and Private Cloud Compute boundaries; no inferred Google-hosted Siri production.",
            "capital": "Anthropic prospectus examined for existing supplier/financing distinction; current post-IPO Google stake not re-established."
          },
          "source_ids": [
            "M7S03",
            "M7S11",
            "M7S30"
          ],
          "attempted_urls": [
            "https://cloud.google.com/blog/products/compute/c4d-vms-unparalleled-performance-for-business-workloads",
            "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/",
            "https://ipo.anthropic.com/documents/us/prospectus.pdf"
          ],
          "unresolved_reason": "Google current Anthropic ownership and specific Apple hosting economics UNKNOWN; neither cloud spend nor TPU use is equity."
        }
      ],
      "remaining_gaps": "Google current Anthropic ownership and specific Apple hosting economics UNKNOWN; neither cloud spend nor TPU use is equity."
    },
    {
      "id": "N_AMZN",
      "name": "Amazon",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_02"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_19",
            "PC20_08"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_20"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7C04"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_AMZN",
          "name": "Amazon",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "AMD EPYC EC2 hardware input added; Marvell and named security partners already mapped.",
            "customers": "2026 Meta Graviton cloud agreement added rather than stale 2021 cloud label; existing OpenAI/Anthropic services retained.",
            "technical": "Llama 4 Bedrock integration modeled separately from Meta buying AWS capacity.",
            "capital": "2024 Amazon/Anthropic minority financing recorded only as historical; not substituted for current IPO ownership."
          },
          "source_ids": [
            "M7S02",
            "M7S13",
            "M7S14",
            "M7S26",
            "M7S30"
          ],
          "attempted_urls": [
            "https://aws.amazon.com/blogs/aws/new-general-purpose-amazon-ec2-m8a-instances-are-now-available/",
            "https://about.fb.com/news/2026/04/meta-partners-with-aws-on-graviton-chips-to-power-agentic-ai/",
            "https://aws.amazon.com/blogs/aws/llama-4-models-from-meta-now-available-in-amazon-bedrock-serverless/",
            "https://www.anthropic.com/news/anthropic-amazon-trainium",
            "https://ipo.anthropic.com/documents/us/prospectus.pdf"
          ],
          "unresolved_reason": "Deployment completion for Meta Graviton contract and current Anthropic ownership remain UNKNOWN."
        }
      ],
      "remaining_gaps": "Deployment completion for Meta Graviton contract and current Anthropic ownership remain UNKNOWN."
    },
    {
      "id": "N_SPACEX",
      "name": "SpaceX",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "C09"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "C08"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "C01",
            "C06",
            "M7C05"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [],
      "remaining_gaps": "Partner-side sources reviewed; no comprehensive procurement or current ownership inventory established."
    },
    {
      "id": "N_TSLA",
      "name": "Tesla",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_23",
            "M7_24"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7C05"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_TSLA",
          "name": "Tesla",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "Samsung AI6 contract and TSMC AI5 plan added with Grade B reported source and historical staging; CATL/Panasonic already mapped.",
            "customers": "No inferred commercial robot customer, autonomy licensing customer or SpaceX chip sale added.",
            "technical": "Terafab collaboration already present. AMD infotainment lead considered but not promoted as an autonomy or AI-training dependency.",
            "capital": "Tesla's completed SpaceX equity investment is distinct from Terafab and commercial service relations."
          },
          "source_ids": [
            "M7S17",
            "M7S18",
            "M7S28"
          ],
          "attempted_urls": [
            "https://en.yna.co.kr/view/AEN20250728005500320",
            "https://www.investing.com/news/stock-market-news/samsung-elec-signs-165-billion-contract-to-supply-semiconductors-4154237",
            "https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm",
            "https://www.tomshardware.com/tech-industry/semiconductors/musk-confirms-tesla-ai5-and-ai6-will-be-made-at-samsung-and-tsmc",
            "https://www.amd.com/en/newsroom.html"
          ],
          "unresolved_reason": "Current AI5 dual-foundry production and AI6 delivery have not been verified from named manufacturer filings. No inference from chip photographs or shared CEO."
        }
      ],
      "remaining_gaps": "Current AI5 dual-foundry production and AI6 delivery have not been verified from named manufacturer filings. No inference from chip photographs or shared CEO."
    },
    {
      "id": "N_META",
      "name": "Meta Platforms",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_19",
            "M7_22"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_20",
            "M7_21",
            "PC20_02"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "id": "N_META",
          "name": "Meta Platforms",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "AWS Graviton agreement plus historical Qualcomm AR1 device generation added. Existing AMD/NVIDIA chip and energy records not duplicated; Broadcom MTIA handled sibling.",
            "customers": "Clouds distribute Llama but are not assumed paying Meta customers.",
            "technical": "Azure and Bedrock model integrations flagged context-only; old Meta/PyTorch–AWS research partnership not added as redundant.",
            "capital": "Scale AI primary statement verifies minority investment. Not emitted as commercial edge or new company node solely to increase graph degree."
          },
          "source_ids": [
            "M7S13",
            "M7S14",
            "M7S15",
            "M7S16",
            "M7S29"
          ],
          "attempted_urls": [
            "https://about.fb.com/news/2026/04/meta-partners-with-aws-on-graviton-chips-to-power-agentic-ai/",
            "https://aws.amazon.com/blogs/aws/llama-4-models-from-meta-now-available-in-amazon-bedrock-serverless/",
            "https://about.fb.com/news/2023/07/llama-2/",
            "https://about.fb.com/news/2023/09/new-ray-ban-meta-smart-glasses/",
            "https://scale.com/blog/scale-ai-announces-next-phase-of-company-evolution"
          ],
          "unresolved_reason": "Scale AI capital ledger integration awaits exact optional node/parent policy; full 2026 smart-glasses chip mix and model royalties UNKNOWN.",
          "capital_candidates": [
            {
              "counterparty": "Scale AI, Inc.",
              "status": "historical",
              "date": "2025-06-12",
              "type": "minority equity investment",
              "source_ids": [
                "M7S29"
              ],
              "amount": null,
              "reason_not_in_graph": "No existing Scale AI identity node; ownership alone is not service procurement."
            }
          ]
        }
      ],
      "remaining_gaps": "Scale AI capital ledger integration awaits exact optional node/parent policy; full 2026 smart-glasses chip mix and model royalties UNKNOWN."
    },
    {
      "id": "N_AVGO",
      "name": "Broadcom",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_10",
            "PC20_01"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_02"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "N_AVGO",
          "name": "Broadcom",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_01",
            "PC20_02"
          ],
          "existing_edge_ids": [
            "B18",
            "I04",
            "DU_STX_AVGO_QUAL"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_01"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_02"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Broadcom Google Meta custom accelerator customer agreements 2026",
              "source_urls": [
                "https://investors.broadcom.com/static-files/c906d370-921b-4bc2-bb7b-57877dfcf1ae",
                "https://about.fb.com/news/2026/04/meta-partners-with-broadcom-to-co-develop-custom-ai-silicon/"
              ],
              "finding": "Added 2 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Supplier concentration, production volumes and foundry allocation remain UNKNOWN."
        }
      ],
      "remaining_gaps": "Supplier concentration, production volumes and foundry allocation remain UNKNOWN."
    },
    {
      "id": "X_ANTHROPIC",
      "name": "Anthropic",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_03"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_04",
            "PC20_07",
            "PC20_27"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_05",
            "PC20_28"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "C07",
            "M7C04",
            "PC20_CAP01"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [],
      "remaining_gaps": "Partner-side sources reviewed; no comprehensive procurement or current ownership inventory established."
    },
    {
      "id": "N_MU",
      "name": "Micron",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_04",
            "PC20_19"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_03"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_05",
            "PC20_16"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_CAP01"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "company_id": "N_MU",
          "name": "Micron",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_03",
            "PC20_04",
            "PC20_05",
            "PC20_16",
            "PC20_19"
          ],
          "existing_edge_ids": [
            "D01",
            "D02",
            "D03",
            "D04"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_04",
                "PC20_19"
              ],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_03"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_05",
                "PC20_16"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_CAP01"
              ],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Micron Anthropic memory supply investment Claude June 2026",
              "source_urls": [
                "https://micron.gcs-web.com/news-releases/news-release-details/micron-and-anthropic-announce-strategic-agreement-scale-next"
              ],
              "finding": "Added 5 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Memory and storage quantities, supply concentration and investment amount remain UNKNOWN."
        }
      ],
      "remaining_gaps": "Memory and storage quantities, supply concentration and investment amount remain UNKNOWN."
    },
    {
      "id": "N_AMD",
      "name": "AMD",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_07",
            "M7_09"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_01",
            "M7_02",
            "M7_03",
            "M7_04",
            "M7_05",
            "M7_06",
            "M7_08",
            "PC20_23"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7C01"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "id": "N_AMD",
          "name": "AMD",
          "status": "reviewed",
          "review_grid": {
            "suppliers": "TSMC/Samsung/Micron/Ibiden already mapped. Explicit Cadence/Synopsys tool usage now added.",
            "customers": "Azure/AWS/Google/Dell/HPE added; Meta/OpenAI/Lenovo/Tencent/Alibaba existing pairs not duplicated.",
            "technical": "AMD supplies FPGA hardware into both EDA vendors that supply AMD verification tools. Separate arrows document opposite capability directions, not redundant co-development.",
            "capital": "OpenAI warrant grant recorded separately, with maximum shares rather than assumed exercised ownership."
          },
          "source_ids": [
            "M7S01",
            "M7S02",
            "M7S03",
            "M7S04",
            "M7S05",
            "M7S06",
            "M7S07",
            "M7S08",
            "M7S19"
          ],
          "attempted_urls": [
            "https://techcommunity.microsoft.com/blog/azureinfrastructureblog/visit-azure-and-amd-at-microsoft-ignite-and-sc26/4570345",
            "https://aws.amazon.com/blogs/aws/new-general-purpose-amazon-ec2-m8a-instances-are-now-available/",
            "https://cloud.google.com/blog/products/compute/c4d-vms-unparalleled-performance-for-business-workloads",
            "https://www.dell.com/en-us/blog/dell-ai-platform-with-amd-adds-new-modular-configurations/",
            "https://www.hpe.com/us/en/newsroom/press-release/2025/12/hpe-accelerates-ai-deployments-with-first-amd-helios-ai-rack-scale-architecture-with-open-scale-up-networking-built-with-broadcom.html",
            "https://investors.hpe.com/~/media/Files/H/HP-Enterprise-IR/documents/hpe-networking-investor-day-transcript-09-30-2026.pdf",
            "https://investor.synopsys.com/news/news-details/2025/Synopsys-Expands-the-Industrys-Highest-Performance-Hardware-Assisted-Verification-Portfolio-to-Propel-Next-Generation-Semiconductor-and-Design-Innovation/default.aspx",
            "https://www.cadence.com/en_US/home/company/newsroom/press-releases/pr/2024/cadence-unveils-palladium-z3-and-protium-x3-systems-to-usher-in.html",
            "https://ir.amd.com/financial-information/sec-filings/content/0001193125-25-230895/d28189d8k.htm"
          ],
          "unresolved_reason": "Direct versus OEM-mediated chip purchasing, 2026 EDA renewals, gross contract values, shipment counts and exercised warrant tranche remain UNKNOWN; Oracle handled sibling."
        }
      ],
      "remaining_gaps": "Direct versus OEM-mediated chip purchasing, 2026 EDA renewals, gross contract values, shipment counts and exercised warrant tranche remain UNKNOWN; Oracle handled sibling."
    },
    {
      "id": "U_nasdaq_PLTR",
      "name": "Palantir Technologies",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_07",
            "PC20_08"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_06"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_10"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "U_nasdaq_PLTR",
          "name": "Palantir",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_06",
            "PC20_07",
            "PC20_08",
            "PC20_10"
          ],
          "existing_edge_ids": [
            "D17"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_07",
                "PC20_08"
              ],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_06"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_10"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Palantir NVIDIA supply chain; AIP Anthropic AWS Bedrock September 2026",
              "source_urls": [
                "https://nvidianews.nvidia.com/news/nvidia-and-palantir-bring-sovereign-intelligence-to-critical-supply-chains/",
                "https://www.palantir.com/docs/foundry/announcements/2026-09"
              ],
              "finding": "Added 4 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Which party pays underlying cloud/model fees varies with deployment; no exclusive model reliance established."
        }
      ],
      "remaining_gaps": "Which party pays underlying cloud/model fees varies with deployment; no exclusive model reliance established."
    },
    {
      "id": "U_nasdaq_CSCO",
      "name": "Cisco Systems",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_09"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_10"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "U_nasdaq_CSCO",
          "name": "Cisco",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_09",
            "PC20_10"
          ],
          "existing_edge_ids": [
            "D09"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_09"
              ],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_10"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Cisco Supermicro rack scale; Palantir sovereign AI 2026",
              "source_urls": [
                "https://investor.cisco.com/news/news-details/2026/Cisco-Expands-Secure-AI-Factory-with-NVIDIA-for-the-Rack-Scale-Era/default.aspx",
                "https://blogs.cisco.com/news/deploying-ai-you-control-doesnt-need-to-be-so-hard"
              ],
              "finding": "Added 2 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Actual Supermicro shipments and named sovereign-AI end customers remain UNKNOWN."
        }
      ],
      "remaining_gaps": "Actual Supermicro shipments and named sovereign-AI end customers remain UNKNOWN."
    },
    {
      "id": "N_ORCL",
      "name": "Oracle",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_22",
            "PC20_23",
            "PC20_24"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_25"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_26"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "CONFIRMED",
          "record_ids": [
            "C04"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        }
      },
      "original_research": [
        {
          "company_id": "N_ORCL",
          "name": "Oracle",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_22",
            "PC20_23",
            "PC20_24",
            "PC20_25",
            "PC20_26"
          ],
          "existing_edge_ids": [],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_22",
                "PC20_23",
                "PC20_24"
              ],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_25"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_26"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Oracle OpenAI Abilene NVIDIA AMD Google TPU 2026",
              "source_urls": [
                "https://www.oracle.com/news/announcement/ai-world-nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-2026-10-27/",
                "https://www.oracle.com/news/announcement/ai-world-oracle-and-amd-expand-partnership-to-help-customers-achieve-next-generation-ai-scale-2025-10-14/",
                "https://www.oracle.com/news/announcement/ai-world-oracle-brings-google-tpus-to-oracle-cloud-infrastructure-2026-10-27/",
                "https://www.ibm.com/new/announcements/ibm-oracle-partnership-unlocks-innovation-for-enterprises-with-innovative-solutions-for-ai-and-hybrid-cloud"
              ],
              "finding": "Added 5 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Current operational capacity separated from future TPU/rack expansion; contract pricing and utilization remain UNKNOWN."
        }
      ],
      "remaining_gaps": "Current operational capacity separated from future TPU/rack expansion; contract pricing and utilization remain UNKNOWN."
    },
    {
      "id": "U_nasdaq_PANW",
      "name": "Palo Alto Networks",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_11"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "U_nasdaq_PANW",
          "name": "Palo Alto Networks",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_11"
          ],
          "existing_edge_ids": [
            "DU_GOOG_TO_PANW",
            "DU_PANW_GOOG_SECURITY"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_11"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Palo Alto NVIDIA Enterprise AI Factory validated reference design 2026",
              "source_urls": [
                "https://www.paloaltonetworks.com/blog/2026/01/support-nvidia-enterprise-ai-factory/"
              ],
              "finding": "Added 1 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "No NVIDIA customer purchase or hardware supplier concentration established."
        }
      ],
      "remaining_gaps": "No NVIDIA customer purchase or hardware supplier concentration established."
    },
    {
      "id": "N_INTC",
      "name": "Intel",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_13"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_12",
            "PC20_14",
            "PC20_15"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "N_INTC",
          "name": "Intel",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_12",
            "PC20_13",
            "PC20_14",
            "PC20_15"
          ],
          "existing_edge_ids": [
            "R15",
            "R16",
            "R17",
            "R33",
            "E18",
            "AS26_10",
            "I08",
            "JP28_10",
            "TK28_02"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_13"
              ],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_12",
                "PC20_14",
                "PC20_15"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Intel Google Microsoft Xeon cloud EMIB capacity 2026",
              "source_urls": [
                "https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/intel-google-deepen-collaboration-to-advance-ai-infrastructure.html",
                "https://www.intel.com/content/www/us/en/newsroom/news/artificial-intelligence/intel-google-cloud-announce-collaboration-to-accelerate-intel-ai-enabled-enterprise-transformation.html",
                "https://www.intel.com/content/www/us/en/newsroom/news/corporate/microsoft-azure-infrastructure-collaboration.html"
              ],
              "finding": "Added 4 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Separate CPU sales, internal cloud purchases and future packaging. No wafer-fabrication award inferred from EMIB."
        }
      ],
      "remaining_gaps": "Separate CPU sales, internal cloud purchases and future packaging. No wafer-fabrication award inferred from EMIB."
    },
    {
      "id": "N_AMAT",
      "name": "Applied Materials",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "technical_collaborations": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_16",
            "PC20_16",
            "PC20_17",
            "PC20_18"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "N_AMAT",
          "name": "Applied Materials",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_16",
            "PC20_17",
            "PC20_18"
          ],
          "existing_edge_ids": [
            "A19",
            "R27"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_16",
                "PC20_17",
                "PC20_18"
              ],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Applied EPIC Micron Samsung SK hynix 2026",
              "source_urls": [
                "https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-and-micron-partner-advance-us-innovation-next",
                "https://www.appliedmaterials.com/us/en/newsroom/press-releases/031026-applied-materials-and-sk-hynix-announce-long-term-rd-partnership.html",
                "https://ir.appliedmaterials.com/node/28821/pdf"
              ],
              "finding": "Added 3 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "R&D collaborations establish named links but not current equipment orders or customer spend."
        }
      ],
      "remaining_gaps": "R&D collaborations establish named links but not current equipment orders or customer spend."
    },
    {
      "id": "U_nasdaq_TXN",
      "name": "Texas Instruments",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "M7_15"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "U_nasdaq_TXN",
          "name": "Texas Instruments",
          "status": "UNKNOWN",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [],
          "existing_edge_ids": [
            "D14"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Texas Instruments Hyundai Bosch Delta named supply collaboration 2026",
              "source_urls": [],
              "finding": "No additional edge promoted; existing NVIDIA co-development retained."
            }
          ],
          "remaining_gaps": "Bounded search did not establish an additional current named bilateral customer or supplier; old contracts and generic sector applications rejected."
        }
      ],
      "remaining_gaps": "Bounded search did not establish an additional current named bilateral customer or supplier; old contracts and generic sector applications rejected."
    },
    {
      "id": "N_LRCX",
      "name": "Lam Research",
      "reviewed": "2026-12-01",
      "review_scope": "Bounded four-category source review; unequal remaining coverage acknowledged",
      "grid": {
        "supplier_inputs": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "customer_outputs": {
          "status": "CONFIRMED",
          "record_ids": [
            "PC20_19",
            "PC20_20",
            "PC20_21"
          ],
          "meaning": "Named dated evidence; includes historical or announced stages, not necessarily current procurement"
        },
        "technical_collaborations": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        },
        "capital_context": {
          "status": "UNKNOWN",
          "record_ids": [],
          "meaning": "No additional evidence established in this bounded pass; not proof of no relationship"
        }
      },
      "original_research": [
        {
          "company_id": "N_LRCX",
          "name": "Lam Research",
          "status": "CONFIRMED",
          "coverage_scope": "Bounded named-counterparty research, not exhaustive coverage; status concerns this additive pass.",
          "relationship_ids": [
            "PC20_19",
            "PC20_20",
            "PC20_21"
          ],
          "existing_edge_ids": [
            "A20",
            "R28"
          ],
          "historical_only": false,
          "cohort_role": "core candidate subject to parent cohort ledger",
          "research_grid": {
            "supplier_inputs": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Named incoming operational capability only; lack of additions is not absence of suppliers."
            },
            "customer_outputs": {
              "status": "CONFIRMED",
              "relationship_ids": [
                "PC20_19",
                "PC20_20",
                "PC20_21"
              ],
              "note": "Named outgoing capability only; integration need not establish the recipient as paying customer."
            },
            "technical_collaborations": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Joint development/validated integration is not a procurement claim."
            },
            "capital_relationships": {
              "status": "UNKNOWN",
              "relationship_ids": [],
              "note": "Capital reviewed separately; no inferred investment from partnership language."
            }
          },
          "attempts": [
            {
              "query": "Lam 2026 Form 10-K significant customers Micron Samsung SK hynix",
              "source_urls": [
                "https://investor.lamresearch.com/content/dam/investor/image/LRCX%20%28Lam%20Research%20Corporation%29%20%20%2810-K%29%202026-08-07.pdf_.pdf"
              ],
              "finding": "Added 3 defensible operational records with stages distinguished."
            }
          ],
          "remaining_gaps": "Three-year named customer set does not provide specific latest orders or annual customer sales."
        }
      ],
      "remaining_gaps": "Three-year named customer set does not provide specific latest orders or annual customer sales."
    }
  ],
  "before": {
    "U_nasdaq_ADBE": {
      "records": 0,
      "peers": 0
    },
    "N_AMD": {
      "records": 9,
      "peers": 9
    },
    "U_nasdaq_ABNB": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ALNY": {
      "records": 0,
      "peers": 0
    },
    "N_GOOG": {
      "records": 10,
      "peers": 9
    },
    "N_AMZN": {
      "records": 11,
      "peers": 9
    },
    "U_nasdaq_AEP": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_AMGN": {
      "records": 0,
      "peers": 0
    },
    "N_ADI": {
      "records": 2,
      "peers": 2
    },
    "N_AAPL": {
      "records": 6,
      "peers": 6
    },
    "N_AMAT": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_APP": {
      "records": 0,
      "peers": 0
    },
    "N_ARM": {
      "records": 5,
      "peers": 5
    },
    "N_ASML": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_ADSK": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ADP": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_AXON": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_BKR": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_BKNG": {
      "records": 0,
      "peers": 0
    },
    "N_AVGO": {
      "records": 3,
      "peers": 3
    },
    "N_CDNS": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_CHTR": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CTAS": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CSCO": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_CCEP": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CTSH": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CMCSA": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CEG": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_CPRT": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CSGP": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_COST": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_CRWD": {
      "records": 2,
      "peers": 1
    },
    "U_nasdaq_CSX": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_DDOG": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_DXCM": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_FANG": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_DASH": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_EA": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_EXC": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_FAST": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_FER": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_FTNT": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_GEHC": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_GILD": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_HON": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_IDXX": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_INSM": {
      "records": 0,
      "peers": 0
    },
    "N_INTC": {
      "records": 9,
      "peers": 9
    },
    "U_nasdaq_INTU": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ISRG": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_KDP": {
      "records": 0,
      "peers": 0
    },
    "N_KLAC": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_KHC": {
      "records": 0,
      "peers": 0
    },
    "N_LRCX": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_LIN": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_MAR": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_MRVL": {
      "records": 2,
      "peers": 1
    },
    "U_nasdaq_MELI": {
      "records": 0,
      "peers": 0
    },
    "N_META": {
      "records": 3,
      "peers": 3
    },
    "U_nasdaq_MCHP": {
      "records": 3,
      "peers": 3
    },
    "N_MU": {
      "records": 4,
      "peers": 4
    },
    "N_MSFT": {
      "records": 9,
      "peers": 8
    },
    "U_nasdaq_MDLZ": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_MPWR": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_MNST": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_NFLX": {
      "records": 0,
      "peers": 0
    },
    "N_NVDA": {
      "records": 70,
      "peers": 66
    },
    "N_NXPI": {
      "records": 3,
      "peers": 3
    },
    "U_nasdaq_ORLY": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ODFL": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_PCAR": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_PLTR": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_PANW": {
      "records": 2,
      "peers": 1
    },
    "U_nasdaq_PAYX": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_PYPL": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_PDD": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_PEP": {
      "records": 0,
      "peers": 0
    },
    "N_QCOM": {
      "records": 7,
      "peers": 7
    },
    "U_nasdaq_REGN": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ROP": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_ROST": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_SNDK": {
      "records": 3,
      "peers": 3
    },
    "U_nasdaq_STX": {
      "records": 2,
      "peers": 2
    },
    "U_nasdaq_SHOP": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_SBUX": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_MSTR": {
      "records": 0,
      "peers": 0
    },
    "N_SNPS": {
      "records": 4,
      "peers": 4
    },
    "U_nasdaq_TMUS": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_TTWO": {
      "records": 0,
      "peers": 0
    },
    "N_TSLA": {
      "records": 3,
      "peers": 3
    },
    "U_nasdaq_TXN": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_TRI": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_VRSK": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_VRTX": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_WMT": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_WDC": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_WDAY": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_WBD": {
      "records": 0,
      "peers": 0
    },
    "U_nasdaq_XEL": {
      "records": 1,
      "peers": 1
    },
    "U_nasdaq_ZS": {
      "records": 1,
      "peers": 1
    },
    "H_SENSETIME": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_0135": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0144": {
      "records": 0,
      "peers": 0
    },
    "H_GEELY": {
      "records": 4,
      "peers": 4
    },
    "U_hkex_0241": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0267": {
      "records": 0,
      "peers": 0
    },
    "H_KINGDEE": {
      "records": 2,
      "peers": 2
    },
    "H_BYDE": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_0291": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0300": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0322": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0384": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0386": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0688": {
      "records": 0,
      "peers": 0
    },
    "H_TENCENT": {
      "records": 2,
      "peers": 2
    },
    "U_hkex_0728": {
      "records": 2,
      "peers": 2
    },
    "H_CHINAUNICOM": {
      "records": 2,
      "peers": 2
    },
    "U_hkex_0780": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0788": {
      "records": 3,
      "peers": 3
    },
    "U_hkex_0836": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0857": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0883": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_0939": {
      "records": 0,
      "peers": 0
    },
    "H_CHINAMOBILE": {
      "records": 2,
      "peers": 2
    },
    "U_hkex_0960": {
      "records": 0,
      "peers": 0
    },
    "H_SMIC": {
      "records": 5,
      "peers": 5
    },
    "H_LENOVO": {
      "records": 5,
      "peers": 5
    },
    "U_hkex_0998": {
      "records": 0,
      "peers": 0
    },
    "H_KUAISHOU": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1088": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1093": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1109": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1171": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1177": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1179": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1193": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1209": {
      "records": 0,
      "peers": 0
    },
    "H_BYD": {
      "records": 3,
      "peers": 3
    },
    "U_hkex_1288": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1336": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1339": {
      "records": 0,
      "peers": 0
    },
    "H_HUAHONG": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_1378": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1398": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1519": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1530": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1658": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1801": {
      "records": 0,
      "peers": 0
    },
    "H_XIAOMI": {
      "records": 3,
      "peers": 3
    },
    "U_hkex_1818": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1919": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_1929": {
      "records": 0,
      "peers": 0
    },
    "H_LIAUTO": {
      "records": 2,
      "peers": 2
    },
    "U_hkex_2020": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2057": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2313": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2318": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2319": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2328": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2331": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2359": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2367": {
      "records": 0,
      "peers": 0
    },
    "H_SUNNY": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_2423": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2601": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2611": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2618": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2628": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2688": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_2899": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3311": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3328": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3690": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3692": {
      "records": 0,
      "peers": 0
    },
    "H_CATL": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_3888": {
      "records": 1,
      "peers": 1
    },
    "U_hkex_3968": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3988": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_3993": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6030": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6160": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6181": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6618": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6690": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_6862": {
      "records": 0,
      "peers": 0
    },
    "H_JD": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9626": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9633": {
      "records": 0,
      "peers": 0
    },
    "H_HORIZON": {
      "records": 3,
      "peers": 3
    },
    "H_LEAPMOTOR": {
      "records": 1,
      "peers": 1
    },
    "H_NIO": {
      "records": 4,
      "peers": 4
    },
    "H_XPENG": {
      "records": 1,
      "peers": 1
    },
    "H_BAIDU": {
      "records": 3,
      "peers": 3
    },
    "U_hkex_9901": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9926": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9961": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9987": {
      "records": 0,
      "peers": 0
    },
    "H_ALIBABA": {
      "records": 7,
      "peers": 7
    },
    "U_hkex_9992": {
      "records": 0,
      "peers": 0
    },
    "U_hkex_9999": {
      "records": 0,
      "peers": 0
    },
    "X_TSMC": {
      "records": 26,
      "peers": 26
    },
    "X_SAMSUNG": {
      "records": 8,
      "peers": 7
    },
    "X_SKHYNIX": {
      "records": 6,
      "peers": 5
    },
    "X_ASE": {
      "records": 1,
      "peers": 1
    },
    "X_FOXCONN": {
      "records": 3,
      "peers": 2
    },
    "X_SONY": {
      "records": 1,
      "peers": 1
    },
    "X_BOSCH": {
      "records": 3,
      "peers": 3
    },
    "X_INFINEON": {
      "records": 2,
      "peers": 2
    },
    "X_TEL": {
      "records": 1,
      "peers": 1
    },
    "X_OPENAI": {
      "records": 8,
      "peers": 7
    },
    "X_ANTHROPIC": {
      "records": 7,
      "peers": 6
    },
    "X_XAI": {
      "records": 2,
      "peers": 2
    },
    "X_DEEPSEEK": {
      "records": 3,
      "peers": 3
    },
    "X_MOONSHOT": {
      "records": 1,
      "peers": 1
    },
    "X_FIGURE": {
      "records": 1,
      "peers": 1
    },
    "X_APPTRONIK": {
      "records": 1,
      "peers": 1
    },
    "X_AGILITY": {
      "records": 2,
      "peers": 2
    },
    "X_BOSTON": {
      "records": 2,
      "peers": 2
    },
    "X_UNITREE": {
      "records": 1,
      "peers": 1
    },
    "A_MTK": {
      "records": 1,
      "peers": 1
    },
    "A_DELTA": {
      "records": 2,
      "peers": 2
    },
    "A_QUANTA": {
      "records": 1,
      "peers": 1
    },
    "A_WISTRON": {
      "records": 1,
      "peers": 1
    },
    "A_HYUNDAI": {
      "records": 2,
      "peers": 2
    },
    "A_NAVER": {
      "records": 1,
      "peers": 1
    },
    "A_SKT": {
      "records": 1,
      "peers": 1
    },
    "A_ADV": {
      "records": 2,
      "peers": 2
    },
    "A_SCREEN": {
      "records": 1,
      "peers": 1
    },
    "A_TOYOTA": {
      "records": 3,
      "peers": 3
    },
    "A_FUJITSU": {
      "records": 1,
      "peers": 1
    },
    "A_SB": {
      "records": 1,
      "peers": 1
    },
    "A_RENESAS": {
      "records": 2,
      "peers": 2
    },
    "A_HONDA": {
      "records": 1,
      "peers": 1
    },
    "A_FANUC": {
      "records": 3,
      "peers": 3
    },
    "E_UMC": {
      "records": 2,
      "peers": 2
    },
    "E_ASUS": {
      "records": 1,
      "peers": 1
    },
    "E_GIGABYTE": {
      "records": 1,
      "peers": 1
    },
    "E_WIWYNN": {
      "records": 1,
      "peers": 1
    },
    "E_INVENTEC": {
      "records": 1,
      "peers": 1
    },
    "E_PEGATRON": {
      "records": 1,
      "peers": 1
    },
    "E_COMPAL": {
      "records": 2,
      "peers": 2
    },
    "E_ACER": {
      "records": 1,
      "peers": 1
    },
    "E_LITEON": {
      "records": 1,
      "peers": 1
    },
    "E_CHICONY": {
      "records": 0,
      "peers": 0
    },
    "E_ACBEL": {
      "records": 1,
      "peers": 1
    },
    "E_FSP": {
      "records": 2,
      "peers": 2
    },
    "E_VOLTRONIC": {
      "records": 1,
      "peers": 1
    },
    "E_NANYA": {
      "records": 2,
      "peers": 2
    },
    "E_WINBOND": {
      "records": 1,
      "peers": 1
    },
    "E_MACRONIX": {
      "records": 0,
      "peers": 0
    },
    "E_GUC": {
      "records": 1,
      "peers": 1
    },
    "E_ALCHIP": {
      "records": 1,
      "peers": 1
    },
    "E_FARADAY": {
      "records": 1,
      "peers": 1
    },
    "E_REALTEK": {
      "records": 0,
      "peers": 0
    },
    "E_NOVATEK": {
      "records": 0,
      "peers": 0
    },
    "E_UNIMICRON": {
      "records": 1,
      "peers": 1
    },
    "E_KINSUS": {
      "records": 1,
      "peers": 1
    },
    "E_SEMCO": {
      "records": 1,
      "peers": 1
    },
    "E_SDI": {
      "records": 1,
      "peers": 1
    },
    "E_LGES": {
      "records": 1,
      "peers": 1
    },
    "E_LGE": {
      "records": 1,
      "peers": 1
    },
    "E_LGINNOTEK": {
      "records": 0,
      "peers": 0
    },
    "E_LGDISPLAY": {
      "records": 0,
      "peers": 0
    },
    "E_LGCNS": {
      "records": 1,
      "peers": 1
    },
    "E_SDS": {
      "records": 2,
      "peers": 1
    },
    "E_KAKAO": {
      "records": 1,
      "peers": 1
    },
    "E_KT": {
      "records": 1,
      "peers": 1
    },
    "E_HANMI": {
      "records": 1,
      "peers": 1
    },
    "E_DBHITEK": {
      "records": 2,
      "peers": 2
    },
    "E_SFA": {
      "records": 0,
      "peers": 0
    },
    "E_HANA": {
      "records": 2,
      "peers": 2
    },
    "E_DOOSAN": {
      "records": 1,
      "peers": 1
    },
    "E_RAINBOW": {
      "records": 1,
      "peers": 1
    },
    "E_ROBOTIS": {
      "records": 1,
      "peers": 1
    },
    "E_NEUROMEKA": {
      "records": 1,
      "peers": 1
    },
    "E_MOBIS": {
      "records": 2,
      "peers": 2
    },
    "E_POSCOFM": {
      "records": 0,
      "peers": 0
    },
    "E_KEYENCE": {
      "records": 1,
      "peers": 1
    },
    "E_YASKAWA": {
      "records": 1,
      "peers": 1
    },
    "E_SMC": {
      "records": 1,
      "peers": 1
    },
    "E_THK": {
      "records": 1,
      "peers": 1
    },
    "E_HITACHI": {
      "records": 2,
      "peers": 1
    },
    "E_DAIFUKU": {
      "records": 1,
      "peers": 1
    },
    "E_OMRON": {
      "records": 1,
      "peers": 1
    },
    "E_MELCO": {
      "records": 1,
      "peers": 1
    },
    "E_KAWASAKI": {
      "records": 1,
      "peers": 1
    },
    "E_DENSO": {
      "records": 1,
      "peers": 1
    },
    "E_PANASONIC": {
      "records": 2,
      "peers": 2
    },
    "E_MURATA": {
      "records": 0,
      "peers": 0
    },
    "E_TDK": {
      "records": 1,
      "peers": 1
    },
    "E_ROHM": {
      "records": 1,
      "peers": 1
    },
    "E_SUMITOMO": {
      "records": 1,
      "peers": 1
    },
    "E_FURUKAWA": {
      "records": 1,
      "peers": 1
    },
    "E_FUJIKURA": {
      "records": 1,
      "peers": 1
    },
    "E_DISCO": {
      "records": 1,
      "peers": 1
    },
    "E_LASERTEC": {
      "records": 3,
      "peers": 3
    },
    "E_KOKUSAI": {
      "records": 1,
      "peers": 1
    },
    "E_ACCRETECH": {
      "records": 1,
      "peers": 1
    },
    "E_SHINETSU": {
      "records": 1,
      "peers": 1
    },
    "E_SUMCO": {
      "records": 1,
      "peers": 1
    },
    "E_IBIDEN": {
      "records": 3,
      "peers": 3
    },
    "E_NEC": {
      "records": 1,
      "peers": 1
    },
    "N_SPACEX": {
      "records": 4,
      "peers": 4
    },
    "N_STM": {
      "records": 2,
      "peers": 2
    },
    "X_CORNING": {
      "records": 1,
      "peers": 1
    },
    "X_NTT": {
      "records": 1,
      "peers": 1
    },
    "X_UR": {
      "records": 1,
      "peers": 1
    },
    "N_VRT": {
      "records": 1,
      "peers": 1
    },
    "E_KIOXIA": {
      "records": 1,
      "peers": 1
    },
    "P_HUAWEI": {
      "records": 3,
      "peers": 3
    },
    "P28_KINGSOFTCLOUD": {
      "records": 1,
      "peers": 1
    }
  },
  "selection": {
    "asof": "2026-11-30",
    "definition": "Selected U.S.-headquartered publicly listed suppliers/operators of AI infrastructure, core computing, enterprise AI/model platforms or autonomy. Not a universal GICS technology ranking and not the Nasdaq-100.",
    "selection": "Rank by frozen vendor-reported total issuer market capitalization; independently screen major missing NYSE candidates. One issuer per group: Alphabet share classes combined; SpaceX consolidated with xAI, not two market caps.",
    "baseline": "previews/us-asia-priority28-20261201/data/market-caps.js and valuation-supplement.js",
    "precision": "Rounded provider values, not independently reconstructed share counts. Oracle333.94B selected from dated issuer-hosted quote and vendor historical row; vendor headline344.32B conflicts, but both give rank15. Existing rows remain unchanged.",
    "limits": "Bounded candidate screen; no claim of an exhaustive exchange-wide sector taxonomy. Market cap is a research-priority selector, not dependency weight, supply concentration or investment advice. Unmapped links remain UNKNOWN."
  },
  "exclusions": [
    {
      "symbol": "NFLX",
      "usd": 252870000000,
      "asof": "2026-11-30",
      "source_ids": [
        "C_CAP_NFLX"
      ],
      "reason": "Entertainment distribution/content business excluded by explicit AI-system-provider scope. Including all tech-adjacent media would move Netflix above Lam; not hidden from candidate ordering."
    },
    {
      "symbol": "ASML",
      "reason": "Netherlands headquarters; U.S. listing alone does not satisfy U.S.-headquartered scope."
    },
    {
      "symbol": "ARM",
      "reason": "United Kingdom headquarters; retained in wider map, not this U.S. cohort."
    },
    {
      "symbol": "SHOP",
      "reason": "Canada headquarters."
    },
    {
      "symbol": "WMT/COST",
      "reason": "Retail operators using AI are not core AI-system providers under this selection."
    },
    {
      "symbol": "AMGN",
      "reason": "Biopharma issuer, not core AI infrastructure/provider scope."
    },
    {
      "symbol": "LIN",
      "reason": "Industrial gas issuer, outside selected core technology scope."
    }
  ],
  "candidate_screen": [
    {
      "symbol": "CRWD",
      "usd": 242440000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible; below Lam cutoff",
      "source_id": "frozen"
    },
    {
      "symbol": "IBM",
      "usd": 231780000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible; below cutoff",
      "source_id": "C_CAP_IBM"
    },
    {
      "symbol": "ANET",
      "usd": 230100000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible; below cutoff",
      "source_id": "C_CAP_ANET"
    },
    {
      "symbol": "DELL",
      "usd": 208800000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible; below cutoff",
      "source_id": "C_CAP_DELL"
    },
    {
      "symbol": "APH",
      "usd": 195760000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible component supplier; below cutoff",
      "source_id": "C_CAP_APH"
    },
    {
      "symbol": "CRM",
      "usd": 159300000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible enterprise AI; below cutoff",
      "source_id": "C_CAP_CRM"
    },
    {
      "symbol": "NOW",
      "usd": 94120000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible enterprise AI; below cutoff",
      "source_id": "C_CAP_NOW"
    },
    {
      "symbol": "VRT",
      "usd": 72290000000,
      "asof": "2026-11-30",
      "selected": false,
      "reason": "Eligible power/cooling supplier; below cutoff",
      "source_id": "C_CAP_VRT"
    }
  ],
  "rejected": [],
  "prior_nodes": 311,
  "prior_relationships": 224
};root.TECH20_DATA=d;root.ASIA_DATA={...root.ASIA_DATA,sources:[...root.ASIA_DATA.sources,...d.sources],relationships:[...root.ASIA_DATA.relationships,...d.relationships],additional_nodes:[...root.ASIA_DATA.additional_nodes,...d.additional_nodes]};root.MARKET_CAPS={...root.MARKET_CAPS,rows:[...root.MARKET_CAPS.rows,...[{"id":"N_ORCL","asof":"2026-11-30","usd":333940000000,"local_value":333940000000,"currency":"USD","status":"CONFIRMED","source":"https://investor.oracle.com/stock-information/default.aspx?LanguageId=1&print=1","reason":"Issuer-hosted Nov30 4pm quote via search extraction, corroborated by Stock Analysis Nov30 history. Vendor headline344.32B conflicts; record333.94B as dated source value, not an independently reconstructed cap.","source_ids":["C_ORCL_CAP","C_ORCL_CAP_CHECK"],"name":"Oracle","symbol":"ORCL"},{"id":"X_SOFTBANK_GROUP","name":"SoftBank Group","symbol":"9984","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"X_STARGATE","name":"Stargate project","symbol":null,"asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Context node, not a separately listed issuer","source":null},{"id":"X_MGX","name":"MGX","symbol":null,"asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Context node, not a separately listed issuer","source":null},{"id":"N_DELL","name":"Dell Technologies","symbol":"DELL","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_HPE","name":"Hewlett Packard Enterprise","symbol":"HPE","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_COHR","name":"Coherent","symbol":"COHR","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_GFS","name":"GlobalFoundries","symbol":"GFS","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_AMKR","name":"Amkor Technology","symbol":"AMKR","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_SMCI","name":"Supermicro","symbol":"SMCI","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_IBM","name":"IBM","symbol":"IBM","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null},{"id":"N_CRM","name":"Salesforce","symbol":"CRM","asof":"2026-11-30","usd":null,"local_value":null,"currency":null,"status":"UNKNOWN","reason":"Date-matched valuation not researched in this relationship pass","source":null}]]};})(window);
