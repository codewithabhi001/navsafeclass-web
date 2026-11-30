export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

export const BRAND = {
  name: "NavSafe Classification & Survey",
  shortName: "NAVSAFE",
  tagline: "Independent Ship Classification, Statutory Survey & Marine Technical Authority",
  hqAddress: "13 London Wall, London 5PD, UK",
  shortLocation: "13 London Wall, London 5PD, UK",
  email: "info@navsafeclass.com",
  copyrightYear: 2026,
};

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "All Technical Services",
        href: "/services",
        description: "Integrated classification, statutory, and advisory scope",
      },
      {
        label: "Classification",
        href: "/classification",
        description: "Structural rules, newbuilding & periodical class surveys",
      },
      {
        label: "Statutory",
        href: "/statutory",
        description: "SOLAS, MARPOL, Load Line, ISM, ISPS & MLC certification",
      },
      {
        label: "Certification",
        href: "/certification-of-components",
        description: "Materials, pressure equipment, welding & factory audits",
      },
      {
        label: "Training",
        href: "/training",
        description: "SMS auditing, ISM DPA & ISPS security officer courses",
      },
    ],
  },
  { label: "Verification", href: "/verification" },
  { label: "Contact", href: "/contact" },
];

export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export const HERO_SLIDES = [
  {
    id: "statutory-compliance",
    eyebrow: "Statutory Audits & Component Approval",
    title: "Delegated Statutory & Flag State Compliance Without Compromise.",
    subtitle:
      "Comprehensive convention certification, ISM and ISPS management system audits, and marine component approvals anchored from London across international and coastal ports.",
    image: "/images/hero-vessel-ocean.jpg",
    imageAlt: "Deep-sea container vessel underway verified under NavSafe statutory standards",
    primaryCta: { label: "Our Statutory Services", href: "/statutory" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
  {
    id: "drydock-survey",
    eyebrow: "Hull, Propulsion & Dry-Dock Surveys",
    title: "Precision Dry-Dock & Structural Integrity Assurance.",
    subtitle:
      "From keel laying and sea trials to special renewal surveys and damage appraisals, our naval architects and marine surveyors safeguard operational seaworthiness.",
    image: "/images/hero-drydock-hull.jpg",
    imageAlt: "NavSafe surveyors inspecting vessel hull and bronze propeller inside dry dock",
    primaryCta: { label: "Classification Scope", href: "/classification" },
    secondaryCta: { label: "Request Survey", href: "/contact" },
  },
  {
    id: "ocean-class",
    eyebrow: "Independent Maritime Classification Society",
    title: "Technical Rigor Across Every Global & Coastal Voyage.",
    subtitle:
      "Headquartered at 13 London Wall, London 5PD, UK, NavSafe Classification & Survey establishes and verifies hull, machinery, and statutory safety standards throughout vessel life.",
    image: "/images/hero-vessel-ocean.jpg",
    imageAlt: "Commercial fleet operating under NavSafe classification rules",
    primaryCta: { label: "Verify Certificate", href: "/verification" },
    secondaryCta: { label: "About NavSafe", href: "/about" },
  },
];

export const HERO_ASSURANCE_CARDS = [
  {
    id: "statutory",
    title: "Statutory Compliance",
    summary: "Regulatory audits and delegated statutory services.",
    href: "/statutory",
  },
  {
    id: "convention",
    title: "Convention Certification",
    summary: "Full-scope certification under applicable IMO conventions.",
    href: "/classification",
  },
  {
    id: "component",
    title: "Component Approval",
    summary: "Evaluation and approval of marine components and systems.",
    href: "/certification-of-components",
  },
  {
    id: "coverage",
    title: "Global & Port Coverage",
    summary: "Headquartered at 13 London Wall, London 5PD, UK with coastal port support.",
    href: "/contact",
  },
];

export const CORE_PILLARS = [
  {
    id: "safety",
    title: "Safety is Our Priority",
    summary:
      "Every hull rule, machinery inspection, and statutory audit is structured to protect crew, vessels, cargo, and navigable waters.",
    href: "/classification",
  },
  {
    id: "leadership",
    title: "Technical Independence",
    summary:
      "Combining naval engineering expertise with Formal Safety Assessment (FSA), FMEA, and HAZOP methodologies free from commercial pressure.",
    href: "/about",
  },
  {
    id: "network",
    title: "London HQ & Port Stations",
    summary:
      "Headquartered at 13 London Wall, London 5PD, UK with coordinated marine survey desks supporting vessel attendance at berth or dry dock.",
    href: "/contact",
  },
];

export const SERVICE_DISCIPLINES = [
  {
    title: "Ship Classification",
    slug: "/classification",
    summary:
      "Technical rules and field verification for hull structural strength, stability, propulsion machinery, and essential shipboard systems.",
    highlights: ["Class Entry & Newbuilding", "Annual & Special Surveys", "Dry-Dock & Tailshaft Checks"],
  },
  {
    title: "Statutory Certification",
    slug: "/statutory",
    summary:
      "Statutory plan appraisal, onboard inspections, and management audits under SOLAS, MARPOL, Load Line, ISM, ISPS, and MLC 2006.",
    highlights: ["Flag Administration Audits", "HSSC Harmonized Surveys", "Stability & Fire Plan Review"],
  },
  {
    title: "Certification of Components",
    slug: "/certification-of-components",
    summary:
      "Factory approvals, metallurgical testing, pressure vessel compliance (PED/ASME), and vendor witness testing for marine hardware.",
    highlights: ["Works & Foundry Approvals", "Boilers & Pressure Piping", "Welding & NDT Qualification"],
  },
  {
    title: "Maritime Training",
    slug: "/training",
    summary:
      "Applied maritime compliance programs covering Safety Management System (SMS) auditing, ISM implementation, and ISPS security.",
    highlights: ["SMS Lead Auditor Course", "ISM & DPA Workshops", "ISPS SSO / CSO Training"],
  },
];

export const ABOUT_ACCORDION_ITEMS = [
  {
    id: "rules",
    title: "Administration of Rules and Guidelines",
    lead: "NavSafe maintains continuously updated technical rules covering hull girder strength, watertight integrity, propulsion machinery, electrical systems, and fire safety.",
    points: [
      "Technical rules undergo periodic engineering review to reflect advances in vessel design, propulsion efficiency, and marine materials.",
      "Plan appraisal teams verify structural calculations and engineering drawings prior to newbuilding keel laying or major vessel conversions.",
      "On-site surveyor verification during shipyard construction confirms alignment between approved plans and built hardware.",
    ],
  },
  {
    id: "public-interest",
    title: "Serving the Interest of the Public",
    lead: "As an independent classification and survey organization, NavSafe operates free from shipowner, builder, or underwriter commercial conflicts.",
    points: [
      "Survey findings and class status determinations are governed strictly by physical condition and documented regulatory compliance.",
      "Transparent Conditions of Class and timely statutory tracking protect seafarers and marine ecosystems across coastal and ocean routes.",
      "Every surveyor is bound by a strict Code of Technical Independence and impartial reporting governance.",
    ],
  },
  {
    id: "flag-auth",
    title: "Authorized by Maritime Administrations",
    lead: "NavSafe executes statutory plan reviews, onboard verification surveys, and safety management audits under international maritime standards.",
    points: [
      "Harmonized System of Survey and Certification (HSSC) scheduling reduces vessel port-stay delays while maintaining full compliance.",
      "Plan appraisals cover intact and damage stability booklets, fire control plans, SOPEP, SEEMP, and Ballast Water Management plans.",
      "Clear technical documentation supports vessel owners during Port State Control and domestic port clearances.",
    ],
  },
  {
    id: "safeguarding",
    title: "Safeguarding Your Operations",
    lead: "Maintaining classification is a continuous engineering partnership stretching from specification review through decades of commercial trading.",
    points: [
      "Proactive survey window scheduling alerts fleet superintendents ahead of annual, intermediate, dry-dock, and special survey dates.",
      "Prompt damage attendance and repair approval minimize off-hire disruption following hull contact or machinery casualties.",
      "Public QR-backed certificate verification lets charterers, port authorities, and insurers confirm certificate validity instantly.",
    ],
  },
];

export const CLASSIFICATION_STAGES = [
  {
    step: "01",
    title: "Rule & Plan Appraisal",
    description:
      "Independent review of structural scantlings, general arrangement, longitudinal strength, piping, and electrical load balances.",
  },
  {
    step: "02",
    title: "Materials & Equipment Testing",
    description:
      "Mill-certificate validation, ultrasonic steel checks, and workshop testing of propulsion engines, shafting, and pressure vessels.",
  },
  {
    step: "03",
    title: "Newbuilding Supervision",
    description:
      "Stage-by-stage yard attendance covering hull assembly, weld NDT inspection, tank pressure testing, and outfitting.",
  },
  {
    step: "04",
    title: "Sea Trials & Assignment",
    description:
      "Witnessed inclining experiments, dock trials, propulsion endurance runs, emergency steering checks, and Certificate of Class issuance.",
  },
  {
    step: "05",
    title: "Periodical Maintenance",
    description:
      "Scheduled Annual, Intermediate, Dry-Docking, Tailshaft, Boiler, and 5-year Special Renewal surveys throughout service life.",
  },
];

export const SURVEY_CATEGORIES = [
  {
    id: "entry",
    title: "Class Entry Survey",
    summary:
      "Baseline assessment conducted upon completion of supervised newbuilding construction or when an existing vessel enters NavSafe Class.",
    details: [
      "Verification of prior class records, ultrasonic thickness gauging (UTG), and statutory certificates during Transfer of Class.",
      "Internal structural inspection of cargo holds, ballast tanks, double bottoms, machinery spaces, and watertight closing appliances.",
      "Operational testing of propulsion machinery, generators, bilge/ballast systems, and emergency controls.",
    ],
  },
  {
    id: "periodical",
    title: "Periodical Surveys",
    summary:
      "Scheduled interval surveys confirming the vessel remains free from excessive corrosion, structural fatigue, or machinery wear.",
    details: [
      "Annual Surveys: Conducted within +/-3 months of each anniversary date for hull, hatch covers, watertight doors, fire safety, and machinery.",
      "Intermediate Surveys: Expanded examination at the 2nd or 3rd Annual Survey including ballast tank checks and thickness gaugings.",
      "Special / Renewal Surveys: Comprehensive 5-year structural, tank, and machinery survey with close-up examinations and pressure tests.",
      "Bottom / Dry-Docking & In-Water Surveys: Twice in every 5-year cycle (max 36-month interval) inspecting underwater plating, rudder clearances, sea chests, and tailshaft wear-down.",
      "Machinery, Tailshaft & Boiler Surveys: Continuous Machinery Survey cycles, propeller shaft inspections, and boiler pressure testing.",
    ],
  },
  {
    id: "occasional",
    title: "Occasional & Damage Surveys",
    summary:
      "Rapid deployment of NavSafe surveyors when hull damage, machinery failure, grounding, collision, or structural alterations occur.",
    details: [
      "Physical damage assessment and approval of temporary or permanent shipyard repair specifications.",
      "Issuance and verification clearance of Conditions of Class after repairs and NDT checks.",
      "Modification and retrofit appraisals including scrubber or ballast water treatment installations.",
    ],
  },
  {
    id: "advisory",
    title: "Pre-Purchase & Condition Surveys",
    summary:
      "Objective condition evaluations requested by shipowners, Indian maritime financiers, or insurers prior to acquisition or chartering.",
    details: [
      "Physical evaluation of hull coatings, cargo handling gear, navigation bridge equipment, and engine logs.",
      "Review of open statutory observations and upcoming dry-dock maintenance forecasts.",
      "Structured technical inspection report delivered promptly upon completion of vessel attendance.",
    ],
  },
];

export const STATUTORY_CONVENTIONS = [
  {
    code: "SOLAS 74/88",
    title: "Safety of Life at Sea",
    scope:
      "Cargo Ship Safety Construction, Safety Equipment, Safety Radio, Fire Protection, Lifesaving Appliances, and Stability compliance.",
  },
  {
    code: "MARPOL 73/78",
    title: "Prevention of Marine Pollution",
    scope:
      "Annex I (Oil / IOPP), Annex II (NLS), Annex IV (Sewage), Annex V (Garbage), and Annex VI (Air Emissions, IAPP, EEXI, CII & SEEMP).",
  },
  {
    code: "ILLC 1966/88",
    title: "International Load Lines",
    scope:
      "Freeboard computation, draught mark verification, hatch coaming integrity, freeing ports, and seasonal load line assignments.",
  },
  {
    code: "ITC 1969",
    title: "Tonnage Measurement",
    scope:
      "Gross and Net Tonnage volume calculation and issuance of International Tonnage Certificates across vessel types.",
  },
  {
    code: "ISM CODE",
    title: "International Safety Management",
    scope:
      "Company Document of Compliance (DOC) and vessel Safety Management Certificate (SMC) initial, intermediate, and renewal audits.",
  },
  {
    code: "ISPS CODE",
    title: "Ship & Port Facility Security",
    scope:
      "Ship Security Plan (SSP) review and verification audits for the International Ship Security Certificate (ISSC).",
  },
  {
    code: "MLC 2006",
    title: "Maritime Labour Convention",
    scope:
      "Review of DMLC Part II and onboard inspection of crew accommodation, medical care, contracts, and welfare standards.",
  },
  {
    code: "BWM & AFS",
    title: "Ballast Water & Anti-Fouling",
    scope:
      "Ballast Water Management Plan approval, D-1/D-2 system commissioning checks, and organotin-free anti-fouling compliance.",
  },
];

export const COMPONENT_CERTIFICATION_PILLARS = [
  {
    title: "Factory & Works Approval Audits",
    description:
      "Initial qualification and periodic surveillance audits of Indian and international foundries, steel mills, valve manufacturers, and marine equipment plants.",
    standards: ["ISO 9001 Alignment", "NavSafe Material Rules", "Traceability Audits"],
  },
  {
    title: "Pressure Equipment, Boilers & Piping",
    description:
      "Design appraisal, hydrostatic pressure witnessing, and non-destructive testing for marine pressure vessels and high-pressure steam or hydraulic lines.",
    standards: ["PED 2014/68/EU", "ASME Boiler & PV Code", "Class I-III Piping"],
  },
  {
    title: "Hull Steels, Forgings & Castings",
    description:
      "Witnessing tensile, Charpy impact, bend, and chemical tests for hull structural plates, rudder stocks, stern frames, and crankshafts.",
    standards: ["Grade A-FH40 Steels", "Ultrasonic Testing", "Mill Test Endorsement"],
  },
  {
    title: "Welding Materials & Qualification",
    description:
      "Approval of welding consumables, Welding Procedure Specifications (WPS/PQR), and individual marine welder qualification records.",
    standards: ["AWS / EN ISO 15614", "Radiographic & UT Review", "Yard Qualifications"],
  },
  {
    title: "Propulsion, Steering & Deck Machinery",
    description:
      "Factory Acceptance Testing (FAT) of diesel engines, gearboxes, thrusters, steering gears, windlasses, and cargo cranes.",
    standards: ["Bench Load Trials", "Safety Trip Tests", "Type Approval"],
  },
  {
    title: "Electrical, Switchboards & Automation",
    description:
      "Dielectric tests, ingress protection (IP) validation, environmental testing, and fail-safe checks for marine switchboards and bridge consoles.",
    standards: ["IEC 60092 / 60533", "UMS Fail-Safe Checks", "Hazardous Zone Ex"],
  },
];

export const TRAINING_COURSES = [
  {
    id: "sms-auditor",
    duration: "3 Days · Intensive",
    format: "Classroom / Virtual Maritime Session",
    title: "Auditing Maritime Safety Management Systems (SMS)",
    summary:
      "Designed by lead NavSafe ISM/ISPS auditors, this course prepares superintendents, masters, and internal auditors to plan, execute, and close out SMS audits against IMO Resolution A.1118(30) and ISO 19011 guidelines.",
    objectives: [
      "Interpret functional requirements of the ISM Code across shore management and shipboard operations.",
      "Plan risk-focused internal audits, prepare evidence checklists, and run opening and closing meetings.",
      "Distinguish observations, non-conformities, and major non-conformities using objective audit evidence.",
      "Evaluate corrective action plans (CAPA) for root-cause effectiveness rather than superficial closure.",
    ],
    audience: [
      "Designated Persons Ashore (DPA) and Assistant DPAs",
      "Technical & Marine Superintendents",
      "Senior Deck & Engine Officers (Masters, Chief Engineers)",
      "Internal HSEQ & Fleet Compliance Auditors",
    ],
  },
  {
    id: "ism-training",
    duration: "2 Days · Applied",
    format: "Fleet Workshop (Mumbai / Chennai / Kochi)",
    title: "ISM Code Implementation & Shore-Ship Governance",
    summary:
      "Operational workshop focused on maintaining resilient Safety Management Systems ready for Port State Control, Indian coastal authority inspections, and emergency contingencies.",
    objectives: [
      "Establish clear lines of authority and reporting between shipboard command and shore offices.",
      "Structure emergency preparedness drills, hazardous occurrence reporting, and near-miss analysis.",
      "Maintain critical equipment readiness checklists and planned maintenance traceability.",
      "Prepare vessel crews and office teams for DOC and SMC verification audits.",
    ],
    audience: [
      "Shipboard Masters, Chief Officers, and Chief Engineers",
      "Fleet Safety & Crewing Managers",
      "Newly appointed Designated Persons Ashore",
      "Marine Operations & Chartering Coordinators",
    ],
  },
  {
    id: "isps-training",
    duration: "2 Days · Certification Prep",
    format: "Classroom & Scenario Simulation",
    title: "ISPS Code Security Officer (SSO / CSO) Compliance",
    summary:
      "Maritime security training covering Ship Security Assessments, confidential Ship Security Plans (SSP), port-interface protocols, and MARSEC Level 1-3 escalation procedures.",
    objectives: [
      "Execute Ship Security Assessments addressing access control, stowaways, piracy, and cyber-navigation risks.",
      "Maintain and audit Ship Security Plans under SOLAS Chapter XI-2 and the ISPS Code.",
      "Coordinate Declarations of Security (DoS) with Port Facility Security Officers during port calls.",
      "Conduct onboard security drills and calibrate security monitoring equipment.",
    ],
    audience: [
      "Company Security Officers (CSO) and Deputy CSOs",
      "Ship Security Officers (SSO) across coastal and deep-sea vessels",
      "Port Facility Security Personnel & Operations Staff",
      "Fleet Compliance & Risk Specialists",
    ],
  },
];

export interface RegionalDesk {
  id: string;
  region: string;
  city: string;
  role: string;
  email: string;
  timezone: string;
  coordinates: string;
}

export const REGIONAL_DESKS: RegionalDesk[] = [
  {
    id: "london",
    region: "Global Headquarters (United Kingdom)",
    city: "London",
    role: "13 London Wall, London 5PD, UK · Central Governance & Statutory Desk",
    email: "info@navsafeclass.com",
    timezone: "GMT / BST (UTC+0)",
    coordinates: "13 London Wall, London 5PD, UK",
  },
  {
    id: "mumbai",
    region: "West Coast Port Desk",
    city: "Mumbai",
    role: "Plan Appraisal & West Coast Survey Coordination",
    email: "info@navsafeclass.com",
    timezone: "IST (UTC+5:30)",
    coordinates: "18.9369° N, 72.8404° E",
  },
  {
    id: "kandla",
    region: "Kandla & Mundra Survey Station",
    city: "Kandla",
    role: "Tanker, Bulk Terminal & Dry-Dock Survey Station",
    email: "info@navsafeclass.com",
    timezone: "IST (UTC+5:30)",
    coordinates: "23.0258° N, 70.2194° E",
  },
  {
    id: "chennai",
    region: "East Coast Port Desk",
    city: "Chennai",
    role: "Port Survey, Statutory Audit & Container Desk",
    email: "info@navsafeclass.com",
    timezone: "IST (UTC+5:30)",
    coordinates: "13.0928° N, 80.2921° E",
  },
  {
    id: "kochi",
    region: "Southern Coast Station",
    city: "Kochi",
    role: "Shipyard Newbuilding, Dry-Dock & Offshore Survey Station",
    email: "info@navsafeclass.com",
    timezone: "IST (UTC+5:30)",
    coordinates: "9.9564° N, 76.2691° E",
  },
  {
    id: "visakhapatnam",
    region: "Bay of Bengal Station",
    city: "Visakhapatnam",
    role: "Shipyard & Component Certification Desk",
    email: "info@navsafeclass.com",
    timezone: "IST (UTC+5:30)",
    coordinates: "17.6868° N, 83.2837° E",
  },
];
