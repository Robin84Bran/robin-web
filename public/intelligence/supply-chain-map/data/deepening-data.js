/* Additive current evidence; frozen benchmark remains untouched. */
(function(root){
const d={
  "reviewed": "2026-12-01",
  "sources": [
    {
      "id": "DU_CRWD_AWS",
      "publisher": "Amazon Web Services",
      "title": "CrowdStrike and AWS Extend Strategic Partnership to Accelerate Cloud Security and AI Innovation",
      "url": "https://press.aboutamazon.com/aws/2024/5/crowdstrike-and-aws-extend-strategic-partnership-to-accelerate-cloud-security-and-ai-innovation",
      "date": "2024-05-02",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_DDOG_AWS",
      "publisher": "Datadog",
      "title": "Datadog Announces Expanded Collaboration Agreement, Highlights New Capabilities with AWS Across AI, Observability and Security at AWS re:Invent",
      "url": "https://www.datadoghq.com/newsroom/press-releases/datadog-announces-expanded-collaboration-agreement-highlights-new-capabilities-with-aws-across-ai-observability-and-security-at-aws-reinvent/",
      "date": "2025-12-03",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_PANW_GOOG",
      "publisher": "Palo Alto Networks",
      "title": "Palo Alto Networks and Google Cloud Forge Landmark Agreement to Help Customers Securely Accelerate Cloud and AI Initiatives",
      "url": "https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-and-google-cloud-forge-landmark-agreement-to-help-customers-securely-accelerate-cloud-and-ai-initiatives",
      "date": "2025-12-19",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_FTNT_NVDA",
      "publisher": "Fortinet",
      "title": "Fortinet Delivers Isolated Infrastructure Acceleration for the AI Factory with NVIDIA",
      "url": "https://investor.fortinet.com/news-releases/news-release-details/fortinet-delivers-isolated-infrastructure-acceleration-ai/",
      "date": "2025-12-16",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_STX_MSFT_AVGO",
      "publisher": "Seagate",
      "title": "Seagate Simplifies High-Capacity Storage Scaling for AI and Cloud Infrastructure",
      "url": "https://investors.seagate.com/news/news-details/2026/Seagate-Simplifies-High-Capacity-Storage-Scaling-for-AI-and-Cloud-Infrastructure/default.aspx",
      "date": "2026-10-26",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_MCHP_NVDA",
      "publisher": "Microchip Technology",
      "title": "Microchip Releases Custom Firmware For NVIDIA DGX Spark For Its MEC1723 Embedded Controllers",
      "url": "https://ir.microchip.com/news-events/press-releases/detail/1354/microchip-releases-custom-firmware-for-nvidia-dgx-spark-for-its-mec1723-embedded-controllers",
      "date": "2026-01-08",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_MCHP_TSMC",
      "publisher": "Microchip Technology",
      "title": "Microchip Technology Expands Partnership with TSMC to Strengthen Semiconductor Manufacturing Capacity",
      "url": "https://www.microchip.com/en-us/about/news-releases/corporate/microchip-technology-expands-partnership-with-tsmc-to-strengthen",
      "date": "2024-04-08",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_MCHP_DELTA",
      "publisher": "Microchip Technology via GlobeNewswire",
      "title": "Microchip Enters into Partnership Agreement with Delta Electronics on Silicon Carbide Solutions for the Future of Power Management",
      "url": "https://www.globenewswire.com/news-release/2025/07/17/3117162/0/en/Microchip-Enters-into-Partnership-Agreement-with-Delta-Electronics-on-Silicon-Carbide-Solutions-for-the-Future-of-Power-Management.html",
      "date": "2025-07-17",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_SNDK_HYNIX",
      "publisher": "Sandisk",
      "title": "Sandisk and SK hynix Advance Global Standardization of High Bandwidth Flash with Release of First OCP Technical Specification",
      "url": "https://www.sandisk.com/company/newsroom/press-releases/2026/2026-08-03-Sandisk-and-sk-hynix-advance-global-standardization-of-hbf",
      "date": "2026-08-03",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_WDC_SNDK",
      "publisher": "Western Digital",
      "title": "Western Digital Advances Ecosystem Collaboration, Innovation for AI Acceleration, Disaggregated Storage and SDS at Computex 2025",
      "url": "https://investor.wdc.com/news-releases/news-release-details/western-digital-advances-ecosystem-collaboration-innovation-ai",
      "date": "2025-05-19",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "DU_ZS_AWS",
      "publisher": "Zscaler",
      "title": "Zscaler and AWS Join Forces to Secure GenAI Across Government, Healthcare, and Education",
      "url": "https://ir.zscaler.com/news-releases/news-release-details/zscaler-and-aws-join-forces-secure-genai-across-government",
      "date": "2026-06-23",
      "retrieved": "2026-12-01",
      "type": "primary"
    },
    {
      "id": "AS26_TSMC",
      "publisher": "TSMC",
      "title": "2025 supplier awards: DISCO and Kokusai production support",
      "url": "https://pr.tsmc.com/english/news/3274",
      "date": "2025-11-28",
      "type": "primary",
      "note": "Page publication date; event held November25. Named award recipients establish supplier relationships, not machine models.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_SDS",
      "publisher": "Samsung SDS",
      "title": "OpenAI enterprise reseller agreement",
      "url": "https://www.samsungsds.com/en/news/openai-251224.html",
      "date": "2025-12-24",
      "type": "primary",
      "note": "Announcement explicitly identifies ChatGPT Enterprise and API implementation; no contract economics.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_STARGATE",
      "publisher": "OpenAI",
      "title": "Samsung and SK join Stargate",
      "url": "https://openai.com/index/samsung-and-sk-join-stargate/",
      "date": "2025-10-01",
      "type": "primary",
      "note": "Samsung SDS named in agreement to assess Korean data-center opportunities; not built capacity.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_LGCNS",
      "publisher": "LG CNS / LG",
      "title": "AWS and LG CNS launch joint generative AI center",
      "url": "https://www.lg.co.kr/media/release/28705",
      "date": "2025-03-04",
      "type": "primary",
      "note": "Korean-language company release names both parties' experts and AWS platform/model integration.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_LGE",
      "publisher": "LG Electronics",
      "title": "NVIDIA power and cooling preferred partnership and CDU qualification",
      "url": "https://www.lg.com/us/newsroom/b2b/lg-electronics-named-nvidia-preferred-partner-for-power-and-cooling-solutions",
      "date": "2026-09-28",
      "type": "primary",
      "note": "Specific CDU qualifications, not merely partner-logo placement. Does not establish NVIDIA as purchaser.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_SUMI",
      "publisher": "Sumitomo Electric Industries",
      "title": "FY2024 results briefing questions and answers",
      "url": "https://sumitomoelectric.com/jp/sites/japan/files/2025-06/download_documents/2024_IR_summaryofqa.pdf",
      "date": "2025-06-09",
      "type": "primary",
      "note": "Page1 names NVIDIA CPO partnership and prospective optical-device, connector and fiber-module roles.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_NV_CPO",
      "publisher": "NVIDIA",
      "title": "Spectrum-X Photonics co-packaged optics collaboration",
      "url": "https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Spectrum-X-Photonics-Co-Packaged-Optics-Networking-Switches-to-Scale-AI-Factories-to-Millions-of-GPUs/",
      "date": "2025-03-18",
      "type": "primary",
      "note": "Names Sumitomo Electric Industries in photonics ecosystem; role corroborated by supplier IR.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_TDK",
      "publisher": "Apple",
      "title": "American Manufacturing Program: TDK sensors",
      "url": "https://www.apple.com/newsroom/2026/03/apple-adds-new-partners-to-its-american-manufacturing-program/",
      "date": "2026-03-26",
      "type": "primary",
      "note": "Existing TDK supplier relationship and new U.S. production plan are distinct statements.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_IBIDEN",
      "publisher": "Ibiden",
      "title": "Audited consolidated statements FY ended March31,2025",
      "url": "https://www.ibiden.com/ir/items/FinancialReview2025.pdf",
      "date": "2025-03-31",
      "type": "primary",
      "note": "Date is fiscal period end, not publication. PDF page54 / printed page46 names Intel, AMD and NVIDIA as major customers.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_CAPACITY",
      "publisher": "NVIDIA",
      "title": "Supply-chain capacity agreements with Ibiden and Unimicron",
      "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-and-Supply-Chain-Partners-Expand-Capacity-to-Accelerate-AI-Infrastructure-Buildout/",
      "date": "2026-10-21",
      "type": "primary",
      "note": "Explicit capacity agreements, with future ramps. Reservation advances are not recognized customer revenue.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_HANMI",
      "publisher": "Yonhap News Agency",
      "title": "SK hynix orders TC bonders from Hanmi",
      "url": "https://en.yna.co.kr/view/AEN20260608012500320?section=economy-finance/economy",
      "date": "2026-06-08",
      "type": "secondary",
      "note": "Reports a named regulatory filing and TC Bonder4.5 order. Filing not independently retrieved; gradeB.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_HANA",
      "publisher": "Maeil Business Newspaper",
      "title": "Hana Micron Asan factory packaging and testing report",
      "url": "https://www.mk.co.kr/en/business/12036101",
      "date": "2026-05-05",
      "type": "secondary",
      "note": "On-site factory reporting names Samsung and SK hynix workloads. English page is publisher machine translation; primary current contract not retrieved.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "AS26_HANA_CORR",
      "publisher": "Seoul Economic Daily",
      "title": "IMM Credit invests in Hana Micron exchangeable bonds",
      "url": "https://en.sedaily.com/news/2026/08/04/imm-credit-invests-100-billion-won-in-hana-micron",
      "date": "2026-08-04",
      "type": "secondary",
      "note": "Identifies Samsung and SK hynix as OSAT counterparties; corroboration, not contract detail.",
      "retrieved": "2026-12-01"
    },
    {
      "id": "P_CEG_MSFT",
      "publisher": "Constellation / SEC",
      "title": "Crane Clean Energy Center restart and Microsoft PPA",
      "date": "2024-09-20",
      "type": "primary",
      "url": "https://www.sec.gov/Archives/edgar/data/1168165/000186827524000058/ceg-202409208kexh991.htm",
      "retrieved": "2026-12-01"
    },
    {
      "id": "P_CEG_META",
      "publisher": "Constellation",
      "title": "Meta twenty-year Clinton nuclear PPA",
      "date": "2025-06-03",
      "type": "primary",
      "url": "https://investors.constellationenergy.com/news-releases/news-release-details/constellation-meta-sign-20-year-deal-clean-reliable-nuclear",
      "retrieved": "2026-12-01"
    },
    {
      "id": "P_LIN_SAMSUNG",
      "publisher": "Linde",
      "title": "Expanded industrial-gas supply at Samsung Pyeongtaek",
      "date": "2025-04-29",
      "type": "primary",
      "url": "https://www.linde.com/news-and-media/2025/linde-to-expand-supply-of-industrial-gases-to-samsung-in-south-korea",
      "retrieved": "2026-12-01"
    },
    {
      "id": "P_XEL_GOOG",
      "publisher": "Xcel Energy",
      "title": "Agreement to power Google Pine Island data center",
      "date": "2026-02-24",
      "type": "primary",
      "url": "https://investors.xcelenergy.com/news-events/news-releases/news-details/2026/Xcel-Energy-to-Power-New-Google-Data-Center-in-Minnesota/default.aspx",
      "retrieved": "2026-12-01"
    },
    {
      "id": "P_HON_GOOG",
      "publisher": "Honeywell",
      "title": "Google Cloud collaboration for industrial AI agents",
      "date": "2024-10-21",
      "type": "primary",
      "url": "https://www.honeywell.com/us/en/news/press-releases/2024/10/honeywell-and-google-cloud-to-accelerate-autonomous-operations-with-ai-agents-for-the-industrial-sector",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_ANT_IPO",
      "publisher": "Anthropic",
      "title": "Closing of initial public offering",
      "date": "2026-11-20",
      "type": "primary",
      "url": "https://www.anthropic.com/news/ipo-close",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_ANT_NASDAQ",
      "publisher": "Nasdaq",
      "title": "Anthropic marks IPO at Nasdaq",
      "date": "2026-11-19",
      "type": "primary",
      "url": "https://www.nasdaq.com/newsroom/anthropic-marks-ipo-at-nasdaq",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_SPACEX_IPO",
      "publisher": "SpaceX Investor Relations",
      "title": "Closing of initial public offering",
      "date": "2026-06-15",
      "type": "primary",
      "url": "https://ir.spacex.com/updates/releases-details/2026/Space-Exploration-Technologies-Corp--Announces-Closing-of-Initial-Public-Offering-Including-Full-Exercise-of-Underwriters-Option-to-Purchase-Additional-Shares-2026-RgoR-Y1Vwh/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_SPACEX_10Q",
      "publisher": "SpaceX / SEC",
      "title": "Form 10-Q for quarter ended September 30, 2026",
      "date": "2026-09-30",
      "date_kind": "reporting_period_end",
      "type": "primary",
      "url": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_MSFT_ANT",
      "publisher": "Microsoft",
      "title": "Microsoft, NVIDIA and Anthropic announce strategic partnerships",
      "date": "2025-11-18",
      "type": "primary",
      "url": "https://blogs.microsoft.com/blog/2025/11/18/microsoft-nvidia-and-anthropic-announce-strategic-partnerships/",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_AVGO_ANT",
      "publisher": "Broadcom",
      "title": "Form 8-K: TPU supply and Anthropic capacity collaboration",
      "date": "2026-04-06",
      "type": "primary",
      "url": "https://investors.broadcom.com/static-files/c906d370-921b-4bc2-bb7b-57877dfcf1ae",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_QCOM_SPACEX",
      "publisher": "Qualcomm",
      "title": "SpaceX selects Qualcomm to accelerate Starlink Mobile's nationwide 5G network",
      "date": "2026-11-04",
      "type": "primary",
      "url": "https://www.qualcomm.com/news/releases/2026/11/spacex-selects-qualcomm-to-accelerate-starlink-mobile-s-nationwi",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_STM_SPACEX",
      "publisher": "STMicroelectronics / SEC",
      "title": "STMicroelectronics and SpaceX accelerate satellite communications",
      "date": "2025-12-15",
      "type": "primary",
      "url": "https://www.sec.gov/Archives/edgar/data/932787/000093278725000039/stmicroelectronicsandspace.htm",
      "retrieved": "2026-12-01"
    },
    {
      "id": "I_SPACEX_PROSPECTUS",
      "publisher": "SpaceX",
      "title": "EU prospectus approved June 5, 2026; Terafab framework, pages 83 and 98",
      "date": "2026-06-05",
      "type": "primary",
      "url": "https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20%28Approved%20by%20Bafin%29%20-%20June%205%2C%202026.pdf",
      "retrieved": "2026-12-01"
    }
  ],
  "relationships": [
    {
      "id": "DU_CRWD_TO_AMZN",
      "from": "U_nasdaq_CRWD",
      "to": "N_AMZN",
      "class": "Cloud/software",
      "label": "Falcon cybersecurity deployed at Amazon",
      "detail": "Amazon states it uses Falcon cloud security, logging protection and identity threat detection across its infrastructure.",
      "source_ids": [
        "DU_CRWD_AWS"
      ],
      "date": "2024-05-02",
      "status": "documented",
      "stage": "DEPLOYED_SERVICE",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "N_AMZN → U_nasdaq_CRWD",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Dated 2024 deployment evidence. Does not disclose current coverage, subscription spend or exclusivity; reverse cash is inferred, not a disclosed payment.",
      "policy_ids": []
    },
    {
      "id": "DU_AMZN_TO_CRWD",
      "from": "N_AMZN",
      "to": "U_nasdaq_CRWD",
      "class": "Cloud/software",
      "label": "AWS cloud and AI services for CrowdStrike",
      "detail": "CrowdStrike says it builds on AWS and uses Bedrock and SageMaker for security AI and model development.",
      "source_ids": [
        "DU_CRWD_AWS"
      ],
      "date": "2024-05-02",
      "status": "documented",
      "stage": "DEPLOYED_SERVICE",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_nasdaq_CRWD → N_AMZN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Separate reciprocal service from Amazon's Falcon purchase. No usage volume, pricing, dependency share or unchanged 2026 terms established.",
      "policy_ids": []
    },
    {
      "id": "DU_DDOG_AWS_INTEGRATION",
      "from": "U_nasdaq_DDOG",
      "to": "N_AMZN",
      "class": "Co-development",
      "label": "AWS observability and agent integrations",
      "detail": "Datadog signed an expanded collaboration and documented Bedrock-agent observability and S3 visibility; other announced capabilities were previews.",
      "source_ids": [
        "DU_DDOG_AWS"
      ],
      "date": "2025-12-03",
      "status": "documented",
      "stage": "PRODUCT_INTEGRATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Does not mean AWS buys Datadog for its own operations. Customer integrations and go-to-market are not procurement; preview features are not generally available deployments.",
      "policy_ids": []
    },
    {
      "id": "DU_GOOG_TO_PANW",
      "from": "N_GOOG",
      "to": "U_nasdaq_PANW",
      "class": "Cloud/software",
      "label": "Google cloud infrastructure and models",
      "detail": "Prisma Access runs on Google's network; Palo Alto Networks uses Vertex AI and Gemini for copilots and announced further internal-workload migration.",
      "source_ids": [
        "DU_PANW_GOOG"
      ],
      "date": "2025-12-19",
      "status": "documented",
      "stage": "DEPLOYED_SERVICE",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_nasdaq_PANW → N_GOOG",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Existing service use is explicit; the broader migration was announced, not proven completed. Contract cash schedule and revenue recognition UNKNOWN.",
      "policy_ids": []
    },
    {
      "id": "DU_PANW_GOOG_SECURITY",
      "from": "U_nasdaq_PANW",
      "to": "N_GOOG",
      "class": "Co-development",
      "label": "AI security integration expansion",
      "detail": "Expanded engineering agreement targets Prisma AIRS integration with Vertex AI, Agent Engine and Google's agent-development tools.",
      "source_ids": [
        "DU_PANW_GOOG"
      ],
      "date": "2025-12-19",
      "status": "announced",
      "stage": "INTEGRATION_ROADMAP",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Roadmap and joint customer offering, not evidence Google purchased security services. Existing cloud consumption is separately recorded; no double-counted contract value.",
      "policy_ids": []
    },
    {
      "id": "DU_FTNT_NVDA_SECURITY",
      "from": "U_nasdaq_FTNT",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "FortiGate security on BlueField DPUs",
      "detail": "Fortinet announced FortiGate VM running on BlueField-3, with supported configurations and a deployment guide for AI infrastructure.",
      "source_ids": [
        "DU_FTNT_NVDA"
      ],
      "date": "2025-12-16",
      "status": "documented",
      "stage": "PRODUCT_INTEGRATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Integration availability does not establish NVIDIA as a paying customer, deployment volume or exclusive dependency. Performance claims remain vendor claims.",
      "policy_ids": []
    },
    {
      "id": "DU_STX_AVGO_QUAL",
      "from": "U_nasdaq_STX",
      "to": "N_AVGO",
      "class": "Co-development",
      "label": "HAMR/SMR drive and HBA qualification",
      "detail": "Seagate's Mozaic HAMR/SMR drives joined Broadcom's approved list for its host bus adapter.",
      "source_ids": [
        "DU_STX_MSFT_AVGO"
      ],
      "date": "2026-10-26",
      "status": "documented",
      "stage": "QUALIFICATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Interoperability approval, not a disclosed Broadcom drive purchase. No unit volume, revenue or exclusive design established.",
      "policy_ids": []
    },
    {
      "id": "DU_STX_MSFT_QUAL",
      "from": "U_nasdaq_STX",
      "to": "N_MSFT",
      "class": "Co-development",
      "label": "Azure storage qualification",
      "detail": "Microsoft Azure Storage completed qualification of a Broadcom HBA configuration using Seagate HAMR/SMR drives.",
      "source_ids": [
        "DU_STX_MSFT_AVGO"
      ],
      "date": "2026-10-26",
      "status": "documented",
      "stage": "QUALIFICATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Qualification does not establish fleet rollout, an order, capacity supplied or payment. Not all Azure storage should be modeled as dependent on Seagate.",
      "policy_ids": []
    },
    {
      "id": "DU_MCHP_NVDA_FIRMWARE",
      "from": "U_nasdaq_MCHP",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "DGX Spark embedded-controller firmware",
      "detail": "Microchip released MEC1723 firmware tailored for NVIDIA DGX Spark, with NVIDIA-signed firmware and platform power/security functions.",
      "source_ids": [
        "DU_MCHP_NVDA"
      ],
      "date": "2026-01-08",
      "status": "documented",
      "stage": "PRODUCT_INTEGRATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Named platform engineering support, not disclosed component shipment volumes or direct purchasing counterparty. Classified collaboration until procurement evidence is available.",
      "policy_ids": []
    },
    {
      "id": "DU_TSMC_MCHP_CAPACITY",
      "from": "X_TSMC",
      "to": "U_nasdaq_MCHP",
      "class": "Manufacturing",
      "label": "JASM 40nm foundry capacity arrangement",
      "detail": "Microchip expanded its TSMC partnership to enable specialized 40nm manufacturing capacity at majority-owned JASM in Japan.",
      "source_ids": [
        "DU_MCHP_TSMC"
      ],
      "date": "2024-04-08",
      "status": "announced",
      "stage": "CAPACITY_ARRANGEMENT",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "DERIVED_DIRECTION",
      "cash_direction": "U_nasdaq_MCHP → X_TSMC",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Historical 2024 arrangement; current utilization, individual products, start of shipments and wafer volumes UNKNOWN. Cash direction is conditional on realized foundry purchases.",
      "policy_ids": []
    },
    {
      "id": "DU_MCHP_DELTA_SIC",
      "from": "U_nasdaq_MCHP",
      "to": "A_DELTA",
      "class": "Co-development",
      "label": "SiC power-design validation partnership",
      "detail": "Agreement prioritizes validation of Microchip mSiC products in Delta designs, supported by early samples and engineering assistance.",
      "source_ids": [
        "DU_MCHP_DELTA"
      ],
      "date": "2025-07-17",
      "status": "announced",
      "stage": "DESIGN_VALIDATION_AGREEMENT",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "No named Delta end-product, production launch, purchase volume or commercial shipment is disclosed. AI is one intended application among several.",
      "policy_ids": []
    },
    {
      "id": "DU_SNDK_HYNIX_HBF",
      "from": "U_nasdaq_SNDK",
      "to": "X_SKHYNIX",
      "class": "Co-development",
      "label": "High Bandwidth Flash standard",
      "detail": "Sandisk and SK hynix were primary contributors to the released OCP HBF specification for near-compute AI inference memory.",
      "source_ids": [
        "DU_SNDK_HYNIX"
      ],
      "date": "2026-08-03",
      "status": "documented",
      "stage": "PUBLISHED_TECHNICAL_STANDARD",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Standard publication is not HBF mass production, a supply agreement or interchangeable HBM replacement. Google participation alone is not expanded into a purchase edge.",
      "policy_ids": []
    },
    {
      "id": "DU_SNDK_WDC_SSD",
      "from": "U_nasdaq_SNDK",
      "to": "U_nasdaq_WDC",
      "class": "Co-development",
      "label": "SSD qualification for WDC storage platforms",
      "detail": "Western Digital names Sandisk among the SSD suppliers qualified for its multi-vendor OpenFlex storage-platform approach.",
      "source_ids": [
        "DU_WDC_SNDK"
      ],
      "date": "2025-05-19",
      "status": "documented",
      "stage": "QUALIFICATION",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Qualified compatibility, not a disclosed procurement amount or shipment. Other OCCL participant names alone were not converted into bilateral commercial dependencies.",
      "policy_ids": []
    },
    {
      "id": "DU_ZS_AWS_GENAI",
      "from": "U_nasdaq_ZS",
      "to": "N_AMZN",
      "class": "Co-development",
      "label": "Zero Trust and AWS GenAI collaboration",
      "detail": "Signed strategic collaboration combines Zscaler security with Bedrock and SageMaker through planned integrations, reference architectures and customer pilots.",
      "source_ids": [
        "DU_ZS_AWS"
      ],
      "date": "2026-06-23",
      "status": "announced",
      "stage": "INTEGRATION_AND_PILOT_AGREEMENT",
      "grade": "A",
      "phase": "December infrastructure deepening",
      "lane": "Storage, embedded control and AI cloud security",
      "review_date": "2026-12-01",
      "layer": "deepening",
      "supersedes": [],
      "cash_model": "UNKNOWN",
      "cash_direction": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; jurisdiction, product classification and legal applicability UNKNOWN",
      "limits": "Does not establish Amazon as a Zscaler customer, completed production pilots, revenue or exclusive cloud dependency.",
      "policy_ids": []
    },
    {
      "id": "AS26_01",
      "from": "E_DISCO",
      "to": "X_TSMC",
      "class": "EDA/tooling",
      "label": "Fab production tooling/support",
      "detail": "TSMC names DISCO as a supplier recognized for production support.",
      "source_ids": [
        "AS26_TSMC"
      ],
      "date": "2025-11-28",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Award establishes named supplier support, not tool SKU, current installed capacity or specific chip process.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_02",
      "from": "E_KOKUSAI",
      "to": "X_TSMC",
      "class": "EDA/tooling",
      "label": "Fab production tooling/support",
      "detail": "TSMC names Kokusai Electric as a supplier recognized for production support.",
      "source_ids": [
        "AS26_TSMC"
      ],
      "date": "2025-11-28",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "No tool model, contract volume, exclusive relationship or present wafer allocation inferred.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_03",
      "from": "X_OPENAI",
      "to": "E_SDS",
      "class": "Cloud/software",
      "label": "ChatGPT Enterprise reseller access",
      "detail": "Samsung SDS signed a reseller agreement for ChatGPT Enterprise and related technical implementation services.",
      "source_ids": [
        "AS26_SDS"
      ],
      "date": "2025-12-24",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Cloud/software",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Reseller rights are documented; cash arrow represents a commercial direction only, not disclosed transfer price, margin or settlement.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_04",
      "from": "E_SDS",
      "to": "X_OPENAI",
      "class": "Co-development",
      "label": "Korean data-center opportunity assessment",
      "detail": "OpenAI names Samsung SDS in an agreement to assess additional Korean data-center capacity.",
      "source_ids": [
        "AS26_STARGATE"
      ],
      "date": "2025-10-01",
      "status": "announced",
      "grade": "A",
      "stage": "assessment agreement",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Exploration, not a construction order, completed facility or cloud service delivered. Samsung group members are separate companies.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_05",
      "from": "E_LGCNS",
      "to": "N_AMZN",
      "class": "Co-development",
      "label": "AWS generative AI implementation center",
      "detail": "LG CNS and AWS established a joint Gen AI Launch Center with both companies' experts and AWS platform/model integration.",
      "source_ids": [
        "AS26_LGCNS"
      ],
      "date": "2025-03-04",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "AWS represented by listed parent Amazon; joint implementation work does not identify the customer's final provider or inter-party payment direction.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_06",
      "from": "E_LGE",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "AI-factory cooling qualification",
      "detail": "LG reports NVIDIA DSX qualification for its 2.6MW CDU and infrastructure qualification for 600kW and1MW units.",
      "source_ids": [
        "AS26_LGE"
      ],
      "date": "2026-09-28",
      "status": "documented",
      "grade": "A",
      "stage": "qualified technical integration",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Qualification and integration relationship only; does not mean NVIDIA bought LG cooling systems or prove deployment volumes.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_07",
      "from": "E_SUMITOMO",
      "to": "N_NVDA",
      "class": "Co-development",
      "label": "Co-packaged optics development",
      "detail": "Sumitomo Electric confirms NVIDIA CPO partnership and describes optical devices, connectors and fiber modules it can contribute.",
      "source_ids": [
        "AS26_SUMI",
        "AS26_NV_CPO"
      ],
      "date": "2025-06-09",
      "status": "documented",
      "grade": "A",
      "stage": "development partnership",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Co-development",
      "cash_model": "UNKNOWN",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Potential component contribution and technical collaboration; not confirmed shipped purchase orders or customer revenue.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_08",
      "from": "E_TDK",
      "to": "N_AAPL",
      "class": "Component",
      "label": "TMR sensing components and U.S. expansion",
      "detail": "Apple identifies TDK as a longstanding supplier of sensing technology and announces planned U.S. TMR-sensor production.",
      "source_ids": [
        "AS26_TDK"
      ],
      "date": "2026-03-26",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Existing supply is documented; U.S. expansion remains announced, not completion. iPhone sensors are device infrastructure, not an AI accelerator design win.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_09",
      "from": "E_IBIDEN",
      "to": "N_NVDA",
      "class": "Component",
      "label": "Package substrates and capacity reservation",
      "detail": "Ibiden's audited FY2025 statements name NVIDIA as a major customer. NVIDIA later names an Ibiden substrate-capacity reservation agreement.",
      "source_ids": [
        "AS26_IBIDEN",
        "AS26_CAPACITY"
      ],
      "date": "2026-10-21",
      "status": "documented",
      "grade": "A",
      "stage": "existing supply with announced expansion",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Customer relationship documented; new plant capacity remains planned for2028. No double-counted edge for the same counterparty; reservation funding is not shipment revenue.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_10",
      "from": "E_IBIDEN",
      "to": "N_INTC",
      "class": "Component",
      "label": "Electronic components / package substrates",
      "detail": "Ibiden's audited FY2025 major-customer table identifies Intel.",
      "source_ids": [
        "AS26_IBIDEN"
      ],
      "date": "2025-03-31",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Date is fiscal period end; dated sales evidence does not establish current2026 volumes or a specific CPU generation. Electronics classification is broader than a named SKU.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_11",
      "from": "E_IBIDEN",
      "to": "N_AMD",
      "class": "Component",
      "label": "Electronic components / package substrates",
      "detail": "Ibiden's audited FY2025 major-customer table identifies AMD.",
      "source_ids": [
        "AS26_IBIDEN"
      ],
      "date": "2025-03-31",
      "status": "documented",
      "grade": "A",
      "stage": "documented",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Date is fiscal period end; customer sales evidence does not prove a named MI-series design, exclusivity or2026 order backlog.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_12",
      "from": "E_UNIMICRON",
      "to": "N_NVDA",
      "class": "Component",
      "label": "Reserved substrate expansion",
      "detail": "NVIDIA names a capacity-reservation agreement supporting Unimicron's KF substrate expansion, with added capacity expected from2027.",
      "source_ids": [
        "AS26_CAPACITY"
      ],
      "date": "2026-10-21",
      "status": "announced",
      "grade": "A",
      "stage": "capacity reservation",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Component",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "Not completed production; capacity reservation is not recognized revenue. Contract economics and supplier allocation UNKNOWN.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_13",
      "from": "E_HANMI",
      "to": "X_SKHYNIX",
      "class": "EDA/tooling",
      "label": "Reported HBM thermo-compression bonder order",
      "detail": "Yonhap reports a Hanmi filing for TC Bonder4.5 Griffin supply to SK hynix through early September2026.",
      "source_ids": [
        "AS26_HANMI"
      ],
      "date": "2026-06-08",
      "status": "announced",
      "grade": "B",
      "stage": "reported order",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "EDA/tooling",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "GradeB: underlying filing not independently read. Contract announcement not delivery verification; no inferred unit count or direct Hanmi→NVIDIA supply.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_14",
      "from": "E_HANA",
      "to": "X_SAMSUNG",
      "class": "Manufacturing",
      "label": "Reported semiconductor packaging/testing",
      "detail": "Maeil's factory report identifies Samsung memory and system-semiconductor work at Hana Micron's Asan operation.",
      "source_ids": [
        "AS26_HANA",
        "AS26_HANA_CORR"
      ],
      "date": "2026-05-05",
      "status": "documented",
      "grade": "B",
      "stage": "reported operating relationship",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Manufacturing",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "GradeB reported service relationship; no inferred HBM subcontract or customer concentration. Publisher's English page is machine translated.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "AS26_15",
      "from": "E_HANA",
      "to": "X_SKHYNIX",
      "class": "Manufacturing",
      "label": "Reported Vietnam memory packaging/testing",
      "detail": "Maeil's factory report identifies SK hynix memory packaging work at Hana Micron's Vietnam operation.",
      "source_ids": [
        "AS26_HANA",
        "AS26_HANA_CORR"
      ],
      "date": "2026-05-05",
      "status": "documented",
      "grade": "B",
      "stage": "reported operating relationship",
      "review_date": "2026-12-01",
      "phase": "December infrastructure deepening",
      "lane": "Manufacturing",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "policy_exposure": "Analyst screen only; product classification, destination and legal applicability UNKNOWN.",
      "limits": "GradeB reported relationship; exact current product generation, HBM allocation, quantities and contract economics UNKNOWN.",
      "layer": "deepening",
      "supersedes": [],
      "policy_ids": []
    },
    {
      "id": "P01",
      "from": "U_nasdaq_CEG",
      "to": "N_MSFT",
      "class": "Energy/power",
      "label": "Crane nuclear-energy PPA",
      "detail": "Constellation signed a twenty-year agreement under which Microsoft would purchase energy from the restarted Crane plant to match data-center consumption in PJM.",
      "source_ids": [
        "P_CEG_MSFT"
      ],
      "date": "2024-09-20",
      "status": "announced",
      "lane": "Energy → cloud infrastructure",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Contracted future energy, not proof of completed restart, direct physical wiring to a Microsoft campus, current deliveries or payment amounts.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "P02",
      "from": "U_nasdaq_CEG",
      "to": "N_META",
      "class": "Energy/power",
      "label": "Clinton nuclear-energy PPA",
      "detail": "Constellation and Meta signed a twenty-year PPA for Clinton output, scheduled to begin June 2027 and support plant operation and expansion.",
      "source_ids": [
        "P_CEG_META"
      ],
      "date": "2025-06-03",
      "status": "announced",
      "lane": "Energy → cloud infrastructure",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Future PPA; source does not demonstrate delivery today, dedicated behind-the-meter supply or Meta-wide power dependence.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "P03",
      "from": "U_nasdaq_LIN",
      "to": "X_SAMSUNG",
      "class": "Materials",
      "label": "Ultra-high-purity fab gases",
      "detail": "Linde identifies itself as the main industrial-gas supplier at Samsung Pyeongtaek with operating on-site facilities and an agreement for an eighth air-separation unit.",
      "source_ids": [
        "P_LIN_SAMSUNG"
      ],
      "date": "2025-04-29",
      "status": "documented",
      "lane": "Fab materials → semiconductor manufacturing",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Existing supply is documented; the additional unit was planned for mid-2026 and is not separately confirmed commissioned. Site-specific relationship, not every Samsung fab or purchase concentration.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "documented",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "P04",
      "from": "U_nasdaq_XEL",
      "to": "N_GOOG",
      "class": "Energy/power",
      "label": "Pine Island electric-service agreement",
      "detail": "Xcel announced a signed agreement to supply Google's planned Minnesota data center, with an associated clean-energy buildout.",
      "source_ids": [
        "P_XEL_GOOG"
      ],
      "date": "2026-02-24",
      "status": "announced",
      "lane": "Energy → cloud infrastructure",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "The announcement says regulatory approval is required. Final approval, energization and actual supply as of December 1 are UNKNOWN; no automatic conversion from agreement to operating facility.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "P05",
      "from": "U_nasdaq_HON",
      "to": "N_GOOG",
      "class": "Co-development",
      "label": "Industrial AI-agent collaboration",
      "detail": "Honeywell and Google Cloud announced co-development combining Honeywell Forge industrial data with Gemini and Vertex AI for industrial operations.",
      "source_ids": [
        "P_HON_GOOG"
      ],
      "date": "2024-10-21",
      "status": "announced",
      "lane": "Industrial autonomy → cloud software",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Co-development, not a disclosed supplier invoice. Header date and body differ by one day; date follows the Oct 21 release dateline. Launch, adoption and revenue are not established here.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I01",
      "from": "N_MSFT",
      "to": "X_ANTHROPIC",
      "class": "Cloud/software",
      "label": "Azure compute commitment",
      "detail": "Anthropic committed to Azure compute capacity as part of the Microsoft partnership.",
      "source_ids": [
        "I_MSFT_ANT"
      ],
      "date": "2025-11-18",
      "status": "announced",
      "lane": "Cloud infrastructure → model training/inference",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Commitment is not delivery, utilization or realized revenue. Subsequent amendments exist; this source establishes the relationship, not a current contract total.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I02",
      "from": "X_ANTHROPIC",
      "to": "N_MSFT",
      "class": "Cloud/software",
      "label": "Claude on Foundry and Copilot",
      "detail": "Microsoft announced Claude model access through Foundry and continued model access across its Copilot family.",
      "source_ids": [
        "I_MSFT_ANT"
      ],
      "date": "2025-11-18",
      "status": "announced",
      "lane": "Models → enterprise cloud/software distribution",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Model distribution is distinct from Azure compute supply. Marketplace and licensing payout terms are not established; no automatic reverse-cash amount or margin.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I03",
      "from": "N_NVDA",
      "to": "X_ANTHROPIC",
      "class": "Co-development",
      "label": "Model and architecture optimization",
      "detail": "NVIDIA and Anthropic announced joint model optimization and future architecture engineering.",
      "source_ids": [
        "I_MSFT_ANT"
      ],
      "date": "2025-11-18",
      "status": "announced",
      "lane": "Accelerator architecture ↔ frontier model engineering",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Collaboration, not proof of direct hardware shipments to Anthropic or completed planned capacity. Render dashed, not as a delivered chip order.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I04",
      "from": "N_AVGO",
      "to": "X_ANTHROPIC",
      "class": "Cloud/software",
      "label": "TPU capacity access through Broadcom",
      "detail": "Broadcom disclosed expanded Google/Anthropic collaboration giving Anthropic access through Broadcom to next-generation TPU compute capacity beginning in 2027.",
      "source_ids": [
        "I_AVGO_ANT"
      ],
      "date": "2026-04-06",
      "status": "announced",
      "lane": "Custom compute capacity → model infrastructure",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Not a claim that Broadcom already delivered Anthropic-owned chips. Capacity consumption is conditional on commercial success; operational/financial partners and payment structure were still being discussed. Google-to-Anthropic is already mapped separately.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I05",
      "from": "N_QCOM",
      "to": "N_SPACEX",
      "class": "Compute/IP",
      "label": "Dragonwing platforms for Starlink Mobile",
      "detail": "SpaceX selected Qualcomm Dragonwing cellular infrastructure platforms and Layer 1 software for Starlink Mobile terrestrial 5G base stations, with rollout planned from 2027.",
      "source_ids": [
        "I_QCOM_SPACEX"
      ],
      "date": "2026-11-04",
      "status": "announced",
      "lane": "Telecom silicon/software → connectivity infrastructure",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Named multiyear supply selection, not proof the nationwide network is already operating. These are terrestrial cellular products, not NVIDIA-like AI training accelerators or a delivered 6G constellation.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I06",
      "from": "N_STM",
      "to": "N_SPACEX",
      "class": "Component",
      "label": "Starlink RF and embedded chips",
      "detail": "STMicroelectronics identifies delivered, co-designed BiCMOS chips for Starlink terminals and satellites, plus embedded controllers and other devices in Starlink products.",
      "source_ids": [
        "I_STM_SPACEX"
      ],
      "date": "2025-12-15",
      "status": "documented",
      "lane": "RF/embedded semiconductors → satellite connectivity",
      "cash_model": "DERIVED_DIRECTION",
      "amount": null,
      "limits": "Requires supplemental STM node. A documented component relationship does not establish purchase concentration, exclusivity, future AI satellite orders or contract value.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "documented",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I07",
      "from": "N_TSLA",
      "to": "N_SPACEX",
      "class": "Co-development",
      "label": "Terafab framework collaboration",
      "detail": "SpaceX's prospectus records a March 2026 Tesla collaboration and general framework for developing Terafab chip manufacturing.",
      "source_ids": [
        "I_SPACEX_PROSPECTUS"
      ],
      "date": "2026-06-05",
      "status": "announced",
      "lane": "Manufacturing engineering ↔ AI compute infrastructure",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "The prospectus states specific projects, spending and timelines require separate agreements; participation is not irrevocable. No delivered capacity or completed Tesla acquisition is inferred.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    },
    {
      "id": "I08",
      "from": "N_INTC",
      "to": "N_SPACEX",
      "class": "Co-development",
      "label": "Terafab design and fabrication collaboration",
      "detail": "SpaceX's prospectus says Intel joined Terafab in April 2026 to contribute chip design, fabrication and packaging expertise.",
      "source_ids": [
        "I_SPACEX_PROSPECTUS"
      ],
      "date": "2026-06-05",
      "status": "announced",
      "lane": "Semiconductor process expertise ↔ AI infrastructure",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Framework collaboration only. Not a verified Intel foundry shipment, installed production line or completed manufacturing milestone; subsequent production targets are forward-looking.",
      "layer": "deepening",
      "phase": "December infrastructure deepening",
      "review_date": "2026-12-01",
      "supersedes": [],
      "grade": "A",
      "stage": "announced",
      "policy_ids": [],
      "policy_exposure": "Analyst screen only; product classification, jurisdiction and legal applicability UNKNOWN."
    }
  ],
  "additional_nodes": [
    {
      "id": "N_SPACEX",
      "status": "VERIFIED",
      "name": "SpaceX",
      "legal_name": "Space Exploration Technologies Corp.",
      "symbol": "SPCX",
      "listed": true,
      "market": "U.S.-listed",
      "exchange": "Nasdaq Global Select Market and Nasdaq Texas",
      "security": "Class A common stock",
      "listing_date": "2026-06-12",
      "cik": "1181412",
      "source_ids": [
        "I_SPACEX_IPO",
        "I_SPACEX_10Q"
      ],
      "treatment": "Add supplemental current issuer node. Legal issuer confirmation prevents confusion with older securities sharing ticker text. Do not insert into the frozen Nasdaq-100 universe.",
      "role": "Space, satellite connectivity and AI operating group",
      "provenance": "December current identity supplement",
      "listing_board": "Nasdaq Global Select Market and Nasdaq Texas",
      "listing_sources": [
        "I_SPACEX_IPO",
        "I_SPACEX_10Q"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Space Exploration Technologies Corp."
    },
    {
      "id": "N_STM",
      "name": "STMicroelectronics",
      "legal_name": "STMicroelectronics N.V.",
      "symbol": "STM",
      "listed": true,
      "market": "U.S.-listed",
      "exchange": "NYSE",
      "source_ids": [
        "I_STM_SPACEX"
      ],
      "role": "Analog, power, embedded and RF semiconductor supplier",
      "limits": "Not currently in the 302-node integrated universe. Add only as a supplemental external/current node; not to the frozen Nasdaq-100. The issuer is also European-listed; U.S. listing is not incorporation geography.",
      "provenance": "December current identity supplement",
      "listing_board": "NYSE",
      "listing_sources": [
        "I_STM_SPACEX"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "STMicroelectronics N.V."
    }
  ],
  "node_overrides": [
    {
      "id": "X_ANTHROPIC",
      "status": "VERIFIED",
      "name": "Anthropic",
      "legal_name": "Anthropic, PBC",
      "symbol": "ANT",
      "listed": true,
      "market": "U.S.-listed",
      "exchange": "Nasdaq Global Select Market",
      "security": "Class A common stock",
      "listing_date": "2026-11-19",
      "cik": "2130357",
      "source_ids": [
        "I_ANT_IPO",
        "I_ANT_NASDAQ"
      ],
      "treatment": "Keep stable node ID and existing relationships. Overlay the current listed identity; preserve private classification inside the historical benchmark. Do not count the IPO's corporate investors as supply-chain customers merely because they invested.",
      "provenance": "December current identity supplement",
      "listing_board": "Nasdaq Global Select Market",
      "listing_sources": [
        "I_ANT_IPO",
        "I_ANT_NASDAQ"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "Anthropic, PBC"
    },
    {
      "id": "X_XAI",
      "status": "VERIFIED",
      "name": "xAI",
      "listed": false,
      "parent_id": "N_SPACEX",
      "parent_symbol": "SPCX",
      "ownership_since": "2026-02-02",
      "source_ids": [
        "I_SPACEX_10Q"
      ],
      "treatment": "Retain xAI as an operating subsidiary node. Its parent is publicly listed; xAI is not a separately listed SPCX security. Avoid parent/subsidiary market-cap double counting and do not replicate NVIDIA-to-xAI capacity edges as independent NVIDIA-to-SpaceX edges.",
      "provenance": "December current identity supplement",
      "listing_sources": [
        "I_SPACEX_10Q"
      ],
      "listing_checked": "2026-12-01",
      "operating_entity": "xAI"
    }
  ],
  "ownership": [
    {
      "from": "N_SPACEX",
      "to": "X_XAI",
      "type": "ownership",
      "status": "VERIFIED",
      "effective_date": "2026-02-02",
      "ownership_percent": 100,
      "source_ids": [
        "I_SPACEX_10Q"
      ],
      "detail": "The SEC filing says X.AI Holdings Corp. became a wholly owned subsidiary on acquisition. X Holdings Corp. was already inside xAI following the March 28, 2025 transaction.",
      "cash_model": "UNKNOWN",
      "amount": null,
      "limits": "Ownership context only; not a physical/service-flow edge, procurement relationship or automatic policy-shock dependency. The filing mentions consideration of a possible Tesla combination, not a completed merger."
    }
  ],
  "priorities": [
    {
      "id": "U_nasdaq_LIN",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_CEG",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_XEL",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_AEP",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_BKR",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_MCHP",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_STX",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_WDC",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_SNDK",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_UNIMICRON",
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
      "id": "E_HANMI",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_HANA",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_DBHITEK",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_DISCO",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_LASERTEC",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_KOKUSAI",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_ACCRETECH",
      "group": "Physical infrastructure"
    },
    {
      "id": "E_IBIDEN",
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
      "id": "E_SUMITOMO",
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
      "id": "E_TDK",
      "group": "Physical infrastructure"
    },
    {
      "id": "U_nasdaq_PANW",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_CRWD",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_DDOG",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_FTNT",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_ZS",
      "group": "Cloud and security"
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
      "id": "E_LGCNS",
      "group": "Cloud and security"
    },
    {
      "id": "E_SDS",
      "group": "Cloud and security"
    },
    {
      "id": "E_LGE",
      "group": "Cloud and security"
    },
    {
      "id": "U_nasdaq_HON",
      "group": "Industrial autonomy"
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
  "prior_nodes": 302,
  "prior_relationships": 145,
  "prior_unmapped": 194
};
root.DEEPENING_DATA=d;root.ASIA_DATA={...root.ASIA_DATA,sources:[...root.ASIA_DATA.sources,...d.sources],relationships:[...root.ASIA_DATA.relationships,...d.relationships],additional_nodes:d.additional_nodes,node_overrides:d.node_overrides};
})(window);
