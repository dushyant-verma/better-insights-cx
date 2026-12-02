export type SolutionCategory = "by-need" | "by-industry" | "by-role" | "by-stage";

export interface SolutionPageData {
  slug: string;
  category: SolutionCategory;
  categoryLabel: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  problemTitle: string;
  problemPoints: string[];
  deliverablesTitle: string;
  deliverables: Array<{ title: string; detail: string }>;
  recommendedPlatforms: Array<{ label: string; href: string }>;
  recommendedServices: Array<{ label: string; href: string }>;
  outcomes: string[];
  relatedCaseStudySlug?: string;
}

export const SOLUTIONS_BY_NEED: SolutionPageData[] = [
  {
    slug: "stop-losing-leads",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Stop Losing Leads",
    headline: "Capture every enquiry automatically and route it in seconds.",
    description:
      "Eliminate lead leakage across website forms, WhatsApp, Google/Meta ads, and inbound calls with instant CRM capture and ownership rules.",
    problemTitle: "Where leads silently slip away",
    problemPoints: [
      "Enquiries sit unread in shared inboxes, WhatsApp chats, or ad-manager CSVs.",
      "No clear assignment rules mean hot prospects wait hours for a first response.",
      "Marketing cannot trace which campaigns actually produced closed revenue.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Omnichannel Lead Ingestion",
        detail: "Direct API & webhook capture from Next.js forms, WhatsApp Business API, telephony, and ad platforms.",
      },
      {
        title: "Instant Routing & SLA Alerts",
        detail: "Territory, product-line, or round-robin assignment with automated escalation if untouched.",
      },
      {
        title: "Full UTM Attribution",
        detail: "Every lead carries source, campaign, and landing-page metadata straight into your CRM.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "WhatsApp Integration", href: "/platforms/whatsapp" },
      { label: "Website & Forms", href: "/platforms/website-forms" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Systems Integration", href: "/services/crm-integrations" },
    ],
    outcomes: [
      "Zero unlogged inbound enquiries across channels",
      "Sub-5-minute first-response SLA tracking",
      "Clear campaign-to-revenue attribution",
    ],
    relatedCaseStudySlug: "the-ly",
  },
  {
    slug: "follow-up-faster",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    eyebrow_unused: undefined,
    title: "Follow Up Faster, Keep More Customers",
    headline: "Turn slow manual follow-ups into disciplined, automated cadences.",
    description:
      "Give sales and service teams automated reminders, WhatsApp/email sequences, and SLA visibility so no prospect or customer goes cold.",
    problemTitle: "Why deals and renewals stall",
    problemPoints: [
      "Reps rely on memory or sticky notes to schedule callbacks and proposal nudges.",
      "Customer onboarding and renewal dates are tracked inconsistently across teams.",
      "Managers have no early warning when high-value accounts go quiet.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Stage-Driven Blueprints",
        detail: "Enforced next-step tasks, required fields, and automated follow-up sequences inside CRM.",
      },
      {
        title: "WhatsApp & Email Cadences",
        detail: "Timely, personalized check-ins triggered by quote views, missed calls, or inactivity.",
      },
      {
        title: "Retention & Renewal Radar",
        detail: "Automated 90/60/30-day renewal alerts and health-score workflows for account managers.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Zoho Desk", href: "/platforms/zoho-desk" },
      { label: "Telephony / IVR", href: "/platforms/telephony-ivr" },
    ],
    recommendedServices: [
      { label: "Business Process Automation", href: "/services/ai-automation" },
      { label: "Managed Optimization Services", href: "/services/digital-transformation" },
    ],
    outcomes: [
      "Consistent follow-up discipline across every rep",
      "Faster quote-to-close cycle times",
      "Proactive renewal & retention workflows",
    ],
    relatedCaseStudySlug: "course-proxy",
  } as SolutionPageData,
  {
    slug: "automate-manual-work",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Automate Manual Work",
    headline: "Stop paying skilled teams to copy-paste between spreadsheets and tools.",
    description:
      "Replace repetitive status updates, approvals, document generation, and data entry with reliable workflow automation and AI agents.",
    problemTitle: "The hidden cost of manual operations",
    problemPoints: [
      "Hours lost every week copying lead, order, and invoice data across disconnected apps.",
      "Human errors in manual quotes, GST/tax entries, and onboarding checklists.",
      "Approvals stuck in email threads with zero audit trail.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Cross-App Workflow Automation",
        detail: "Event-driven triggers connecting CRM, Desk, Books, People, and external APIs.",
      },
      {
        title: "Automated Quote & Document Generation",
        detail: "One-click proposals, contracts, and invoices populated directly from verified CRM records.",
      },
      {
        title: "AI Triage & Routing",
        detail: "Intelligent classification, summarization, and response drafting for high-volume queues.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Salesforce", href: "/platforms/salesforce" },
    ],
    recommendedServices: [
      { label: "Business Process Automation", href: "/services/ai-automation" },
      { label: "Custom Application Development", href: "/services/website-development" },
    ],
    outcomes: [
      "Significant reduction in repetitive admin hours",
      "Fewer manual data-entry errors across departments",
      "Auditable approval & handoff trails",
    ],
  },
  {
    slug: "connect-scattered-tools",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Connect Your Scattered Tools",
    headline: "Unify your website, CRM, WhatsApp, telephony, and ERP into one flow.",
    description:
      "Bridge isolated SaaS tools with resilient, idempotent API integrations so every team works from the same live customer record.",
    problemTitle: "When every team has its own island of data",
    problemPoints: [
      "Sales uses one tool, support uses another, and finance reconciles everything manually.",
      "Fragile point-to-point scripts break silently without retry queues or error alerts.",
      "Leadership cannot trust conflicting numbers from different systems.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Resilient API & Webhook Architecture",
        detail: "Clean, monitored integrations with retry logic, deduplication, and error logging.",
      },
      {
        title: "Front-to-Back-Office Sync",
        detail: "Two-way synchronization between CRM, ERP/accounting, payment gateways, and support.",
      },
      {
        title: "Canonical Customer Identity",
        detail: "A single source of truth linking every interaction, ticket, and invoice to one account.",
      },
    ],
    recommendedPlatforms: [
      { label: "ERP & Accounting", href: "/platforms/erp-accounting" },
      { label: "Payment Gateways", href: "/platforms/payment-gateways" },
      { label: "WhatsApp", href: "/platforms/whatsapp" },
    ],
    recommendedServices: [
      { label: "Systems Integration", href: "/services/crm-integrations" },
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
    ],
    outcomes: [
      "Zero double-entry between sales and finance",
      "Real-time visibility across customer touchpoints",
      "Reliable, monitored integration pipelines",
    ],
  },
  {
    slug: "whole-business-one-view",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "See Your Whole Business in One View",
    headline: "One executive command center—no more chasing five tools for one answer.",
    description:
      "Blend pipeline, marketing attribution, support SLAs, HR capacity, and financial cashflow into live role-based dashboards.",
    problemTitle: "Why leadership flies blind",
    problemPoints: [
      "Weekly review meetings start with 30 minutes of arguing over whose spreadsheet is right.",
      "Metrics live in separate silos—ads, CRM, helpdesk, and accounting never meet.",
      "By the time a manual report is compiled, the data is already a week old.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Cross-System Data Blending",
        detail: "Automated pipelines pulling CRM, ad spend, support, and finance into unified models.",
      },
      {
        title: "Role-Specific Executive Cockpits",
        detail: "Tailored views for Founders, Sales Heads, Operations, and Finance with drill-downs.",
      },
      {
        title: "Automated Scheduled Digests",
        detail: "Daily/weekly KPI snapshots and threshold alerts delivered to leadership automatically.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho Analytics", href: "/platforms/zoho-analytics" },
      { label: "Zoho One", href: "/platforms/zoho-one" },
    ],
    recommendedServices: [
      { label: "Analytics & Business Intelligence", href: "/services/digital-growth" },
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
    ],
    outcomes: [
      "Single source of truth for leadership reviews",
      "Real-time visibility into unit economics & SLAs",
      "Faster, data-backed operational decisions",
    ],
  },
  {
    slug: "sales-service-hr-finance-one-stack",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Run Sales, Service, HR and Finance on One Stack",
    headline: "Replace patchwork SaaS sprawl with one cohesive operating system.",
    description:
      "Architect Zoho One or Salesforce + connected back-office modules so every department shares one identity, data model, and workflow.",
    problemTitle: "The compounding tax of disconnected SaaS",
    problemPoints: [
      "Per-seat costs balloon across 8–12 overlapping subscriptions.",
      "Every department runs its own login, permissions, and inconsistent naming.",
      "Cross-functional projects stall at department handoffs.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "End-to-End Stack Blueprint",
        detail: "Cohesive architecture spanning CRM, Desk, People, Payroll, Books, and Analytics.",
      },
      {
        title: "Automated Cross-Department Handoffs",
        detail: "Closed deals trigger project onboarding, invoicing, and support entitlements automatically.",
      },
      {
        title: "Unified Governance & Licensing",
        detail: "Centralized SSO, role permissions, and lower total cost of ownership.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Zoho or Salesforce?", href: "/platforms/zoho-or-salesforce" },
    ],
    recommendedServices: [
      { label: "Business Model & Systems Discovery", href: "/services/practice/systems-discovery" },
      { label: "System Implementation", href: "/services/practice/system-implementation" },
    ],
    outcomes: [
      "Consolidated licensing & lower SaaS overhead",
      "Seamless handoffs from quote to cash to support",
      "Scalable foundation ready for multi-unit growth",
    ],
  },
  {
    slug: "move-off-spreadsheets",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Move Off Spreadsheets and Old Systems",
    headline: "Migrate cleanly from fragile spreadsheets and legacy tools—with zero data loss.",
    description:
      "Clean, deduplicate, and transition historical leads, accounts, tickets, and invoices into a modern CX platform built for team adoption.",
    problemTitle: "Why teams stay trapped on spreadsheets",
    problemPoints: [
      "Critical business history is locked in local Excel/Google Sheets with broken formulas.",
      "Fear of losing notes, deals, or customer timelines delays modernization.",
      "Past CRM attempts failed because data was messy and UX wasn't tailored to the team.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Data Cleansing & Deduplication",
        detail: "Normalize contacts, merge duplicates, and validate fields before migration.",
      },
      {
        title: "Reconciled Dry-Run Migration",
        detail: "Sandbox rehearsal with row-count and relational-integrity checks before live cutover.",
      },
      {
        title: "Adoption-Focused Rollout",
        detail: "Clean role-based layouts and hands-on training so teams never revert to spreadsheets.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Salesforce", href: "/platforms/salesforce" },
    ],
    recommendedServices: [
      { label: "Data Migration", href: "/services/practice/data-migration" },
      { label: "System Implementation", href: "/services/practice/system-implementation" },
    ],
    outcomes: [
      "Clean, deduplicated customer records",
      "100% relational history preserved",
      "High team adoption from week one",
    ],
  },
  {
    slug: "get-more-from-zoho-salesforce",
    category: "by-need",
    categoryLabel: "By Need",
    eyebrow: "Solutions · By Need",
    title: "Get More from Your Zoho or Salesforce",
    headline: "Fix underperforming CRM setups, clear technical debt, and drive real adoption.",
    description:
      "You already pay for Zoho or Salesforce—we audit your org, simplify cluttered workflows, and connect the missing automations and reports.",
    problemTitle: "Why existing CRM investments underdeliver",
    problemPoints: [
      "Cluttered layouts and over-engineered fields cause reps to bypass the CRM.",
      "Broken Deluge scripts, Apex triggers, or half-built Flows create silent sync errors.",
      "Leadership still exports CSVs to Excel just to build weekly reports.",
    ],
    deliverablesTitle: "What BICX connects & delivers",
    deliverables: [
      {
        title: "Comprehensive Org Health Audit",
        detail: "Deep review of data model, automations, API limits, security, and user adoption.",
      },
      {
        title: "UX Simplification & Automation Cleanup",
        detail: "Streamline screens around daily rep workflows and refactor brittle custom code.",
      },
      {
        title: "Executive Dashboards & Ongoing Optimization",
        detail: "Deliver trusted native reporting and continuous improvement sprints.",
      },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Salesforce", href: "/platforms/salesforce" },
      { label: "Zoho or Salesforce?", href: "/platforms/zoho-or-salesforce" },
    ],
    recommendedServices: [
      { label: "Managed Optimization Services", href: "/services/digital-transformation" },
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
    ],
    outcomes: [
      "Higher daily CRM adoption across sales & service",
      "Elimination of brittle scripts and sync failures",
      "Full ROI from existing platform licenses",
    ],
  },
];

export const SOLUTIONS_BY_INDUSTRY: SolutionPageData[] = [
  {
    slug: "education",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Education",
    headline: "Unify student enquiries, counselor workflows, admissions, and reporting.",
    description:
      "Built for universities, EdTech platforms, and coaching networks managing high-volume admissions funnels across campuses and channels.",
    problemTitle: "Admissions & student journey challenges",
    problemPoints: [
      "High-volume enquiries from portals, fairs, and ads get lost before counselors call back.",
      "Manual counselor follow-ups and disconnected WhatsApp chats delay enrollment.",
      "Multi-campus leadership lacks live visibility into application-to-enrollment conversion.",
    ],
    deliverablesTitle: "Core Education Journey We Connect",
    deliverables: [
      { title: "Enquiry Capture & Counselor Routing", detail: "Instant assignment by program, campus, and intake cycle." },
      { title: "Automated Follow-Up & Counseling Cadence", detail: "WhatsApp, telephony, and email nudges from enquiry to fee payment." },
      { title: "Admissions & Campus Dashboards", detail: "Real-time funnel conversion by counselor, channel, and program." },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "WhatsApp", href: "/platforms/whatsapp" },
      { label: "Zoho Analytics", href: "/platforms/zoho-analytics" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Business Process Automation", href: "/services/ai-automation" },
    ],
    outcomes: [
      "Faster counselor response times on peak intake days",
      "Higher enquiry-to-enrollment conversion",
      "Live campus & program pipeline visibility",
    ],
    relatedCaseStudySlug: "course-proxy",
  },
  {
    slug: "healthcare",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Healthcare",
    headline: "Connect patient enquiries, appointments, follow-ups, and multi-location care.",
    description:
      "Designed for hospitals, diagnostics chains, and specialty clinics modernizing patient communication and operational coordination.",
    problemTitle: "Healthcare patient-experience bottlenecks",
    problemPoints: [
      "Inbound patient calls and WhatsApp enquiries go unlogged across front-desk teams.",
      "Missed appointment reminders and manual diagnostic report follow-ups hurt retention.",
      "Multi-location clinics lack unified visibility into OPD volume and patient feedback.",
    ],
    deliverablesTitle: "Core Healthcare Journey We Connect",
    deliverables: [
      { title: "Patient Enquiry & Appointment Intake", detail: "Centralized booking capture from web, telephony, and WhatsApp." },
      { title: "Automated Patient Communication", detail: "Compliant reminders, pre-visit instructions, and post-care follow-ups." },
      { title: "Multi-Location Operational Telemetry", detail: "Center-wise appointment, turnaround, and satisfaction dashboards." },
    ],
    recommendedPlatforms: [
      { label: "Zoho Desk", href: "/platforms/zoho-desk" },
      { label: "WhatsApp", href: "/platforms/whatsapp" },
      { label: "Telephony / IVR", href: "/platforms/telephony-ivr" },
    ],
    recommendedServices: [
      { label: "Systems Integration", href: "/services/crm-integrations" },
      { label: "Data Protection & Security", href: "/company/data-protection-security" },
    ],
    outcomes: [
      "Reduced appointment no-shows via automated reminders",
      "Faster patient query resolution across centers",
      "Unified multi-clinic operational reporting",
    ],
    relatedCaseStudySlug: "gt-diagnostics",
  },
  {
    slug: "real-estate",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Real Estate",
    headline: "Track enquiries, site visits, bookings, and payment milestones in one pipeline.",
    description:
      "Engineered for developers, brokerages, and commercial real estate teams managing long-cycle buyer journeys and channel partners.",
    problemTitle: "Real estate sales & post-sales friction",
    problemPoints: [
      "Portal and ad leads overlap across internal sales teams and channel partners.",
      "Site visits, unit holds, and follow-up schedules live in disconnected spreadsheets.",
      "Booking-to-milestone payment tracking lacks real-time coordination with finance.",
    ],
    deliverablesTitle: "Core Real Estate Journey We Connect",
    deliverables: [
      { title: "Portal & Channel Partner Attribution", detail: "Deduplicated lead capture with source & broker conflict protection." },
      { title: "Site Visit & Inventory Pipeline", detail: "Structured tracking from site visit scheduling through unit booking." },
      { title: "Booking & Payment Milestone Sync", detail: "Automated demand notes, receipts, and post-sales handover workflows." },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Zoho Books & Inventory", href: "/platforms/zoho-books-inventory" },
      { label: "Telephony / IVR", href: "/platforms/telephony-ivr" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Payment Gateways", href: "/platforms/payment-gateways" },
    ],
    outcomes: [
      "Zero channel-partner lead conflicts",
      "Higher site-visit-to-booking conversion",
      "Clean milestone & collection tracking",
    ],
  },
  {
    slug: "manufacturing-b2b",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Manufacturing & B2B",
    headline: "Connect leads, dealers, quotations, approvals, orders, and after-sales service.",
    description:
      "Built for industrial manufacturers, distributors, and B2B suppliers running multi-tier dealer networks and custom quoting.",
    problemTitle: "B2B & manufacturing operational gaps",
    problemPoints: [
      "RFQs and multi-level discount approvals stall in email threads.",
      "Dealer/distributor performance and stock availability aren't visible to sales reps.",
      "After-sales warranty and service tickets are disconnected from order history.",
    ],
    deliverablesTitle: "Core Manufacturing & B2B Journey We Connect",
    deliverables: [
      { title: "RFQ, Quoting & Approval Workflows", detail: "Tiered pricing rules, margin checks, and fast digital quote sign-offs." },
      { title: "Dealer Portal & Order Sync", detail: "Two-way integration between CRM, inventory, and ERP/accounting." },
      { title: "After-Sales Service & Warranty", detail: "Asset-linked ticketing and preventive maintenance schedules." },
    ],
    recommendedPlatforms: [
      { label: "ERP & Accounting", href: "/platforms/erp-accounting" },
      { label: "Zoho Books & Inventory", href: "/platforms/zoho-books-inventory" },
      { label: "Salesforce", href: "/platforms/salesforce" },
    ],
    recommendedServices: [
      { label: "Systems Integration", href: "/services/crm-integrations" },
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
    ],
    outcomes: [
      "Faster RFQ-to-quote turnaround",
      "Real-time dealer & order visibility",
      "Connected after-sales service history",
    ],
  },
  {
    slug: "professional-services",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Professional Services",
    headline: "Unify client acquisition, proposals, project delivery, and recurring billing.",
    description:
      "Tailored for consultancies, legal/accounting firms, and agencies where partner time and client retention drive profitability.",
    problemTitle: "Service-firm scaling bottlenecks",
    problemPoints: [
      "New client onboarding stalls between proposal acceptance and delivery kickoff.",
      "Time, milestones, and retainer utilization are tracked separately from invoicing.",
      "Partners lack visibility into client health and cross-sell opportunities.",
    ],
    deliverablesTitle: "Core Professional Services Journey We Connect",
    deliverables: [
      { title: "Pipeline-to-Project Handoff", detail: "Won proposals automatically spin up delivery workspaces and checklists." },
      { title: "Milestone & Retainer Billing", detail: "Sync project completion directly with Zoho Books / invoicing." },
      { title: "Client Relationship Intelligence", detail: "Unified history of engagements, communications, and renewals." },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Zoho Books & Inventory", href: "/platforms/zoho-books-inventory" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Business Process Automation", href: "/services/ai-automation" },
    ],
    outcomes: [
      "Smooth handoff from sales to delivery",
      "Faster milestone & retainer invoicing",
      "Clear account profitability visibility",
    ],
  },
  {
    slug: "wealth-management-financial-services",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Wealth Management & Financial Services",
    headline: "Govern high-trust client onboarding, reviews, and compliant advisory workflows.",
    description:
      "Architected for wealth advisors, NBFCs, and financial services firms requiring strict access governance and relationship continuity.",
    problemTitle: "Financial advisory operational risks",
    problemPoints: [
      "KYC document collection and onboarding checklists rely on manual email chasing.",
      "Relationship managers lack unified household and portfolio review histories.",
      "Audit trails and role-based data access controls are inconsistent across tools.",
    ],
    deliverablesTitle: "Core Financial Services Journey We Connect",
    deliverables: [
      { title: "Structured KYC & Onboarding", detail: "Automated document checklists, verification stages, and SLA alerts." },
      { title: "Household & RM Relationship View", detail: "Complete audit-logged history of client reviews and service requests." },
      { title: "Role-Based Security & Governance", detail: "Strict permission boundaries and encrypted audit trails." },
    ],
    recommendedPlatforms: [
      { label: "Salesforce", href: "/platforms/salesforce" },
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
    ],
    recommendedServices: [
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
      { label: "Data Protection & Security", href: "/company/data-protection-security" },
    ],
    outcomes: [
      "Faster, error-free client onboarding",
      "Audit-ready interaction & compliance logs",
      "Consistent quarterly review cadences",
    ],
  },
  {
    slug: "veterinary-pet-care",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Veterinary & Pet Care",
    headline: "Automate pet-parent reminders, clinic scheduling, and multi-branch care.",
    description:
      "Built for veterinary hospitals, pet clinics, and grooming/wellness chains delivering high-touch recurring pet care.",
    problemTitle: "Clinic & pet-care coordination gaps",
    problemPoints: [
      "Vaccination, dental, and wellness follow-ups are missed without automated reminders.",
      "Pet parents reach out across phone, Instagram, and WhatsApp without unified records.",
      "Multi-clinic groups struggle to track repeat visits and care-plan renewals.",
    ],
    deliverablesTitle: "Core Veterinary & Pet Care Journey We Connect",
    deliverables: [
      { title: "Pet & Owner Unified Profile", detail: "Link pet parents, multiple pets, visit history, and care plans in one record." },
      { title: "Automated Vaccination & Visit Reminders", detail: "Timely WhatsApp and SMS nudges that drive repeat clinic visits." },
      { title: "POS & Billing Sync", detail: "Connect in-clinic billing, pharmacy inventory, and loyalty tracking." },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Zoho Mail, Backstage & POS", href: "/platforms/zoho-mail-backstage-pos" },
      { label: "WhatsApp", href: "/platforms/whatsapp" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Business Process Automation", href: "/services/ai-automation" },
    ],
    outcomes: [
      "Higher repeat visit & wellness plan retention",
      "Unified multi-channel pet-parent communication",
      "Connected clinic billing & inventory",
    ],
  },
  {
    slug: "other-industries",
    category: "by-industry",
    categoryLabel: "By Industry",
    eyebrow: "Solutions · By Industry",
    title: "Don't See Yours? We Work Across Industries",
    headline: "We architect around your business model—not a rigid industry template.",
    description:
      "Whether you operate in logistics, SaaS, retail, hospitality, or specialized B2B, our discovery-first framework adapts to your exact workflows.",
    problemTitle: "Why off-the-shelf industry templates fall short",
    problemPoints: [
      "Generic templates force your commercial team to change how they win customers.",
      "Unique approval rules, multi-entity billing, or regional compliance get ignored.",
      "Cookie-cutter setups lead to low adoption and shadow spreadsheets.",
    ],
    deliverablesTitle: "How BICX approaches your industry",
    deliverables: [
      { title: "Discovery-First Mapping", detail: "We shadow your actual sales, service, and operations flows before configuring." },
      { title: "Platform-Agnostic Architecture", detail: "Objective recommendation across Zoho One, Salesforce, and custom apps." },
      { title: "Phased Value Delivery", detail: "Launch high-impact workflows first and expand cleanly across departments." },
    ],
    recommendedPlatforms: [
      { label: "Zoho or Salesforce?", href: "/platforms/zoho-or-salesforce" },
      { label: "Zoho One", href: "/platforms/zoho-one" },
    ],
    recommendedServices: [
      { label: "Business Model & Systems Discovery", href: "/services/practice/systems-discovery" },
      { label: "Our Approach (8-Step Framework)", href: "/services/practice/our-approach" },
    ],
    outcomes: [
      "System tailored to your exact commercial motion",
      "Clean integrations with your existing tools",
      "Measurable operational clarity",
    ],
  },
];

export const SOLUTIONS_BY_ROLE: SolutionPageData[] = [
  {
    slug: "founder-business-owner",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Founder / Business Owner",
    headline: "Run your company on live numbers—not five conflicting spreadsheets.",
    description:
      "Stop acting as the human router between sales, delivery, HR, and finance. Get one clear view of pipeline, execution, and cashflow.",
    problemTitle: "What founders deal with daily",
    problemPoints: [
      "Chasing department heads for updates because tools don't talk to each other.",
      "Paying for growing software sprawl while teams still rely on WhatsApp and Excel.",
      "Worrying that scaling revenue will break operational control.",
    ],
    deliverablesTitle: "What BICX recommends for Founders",
    deliverables: [
      { title: "Unified Operating Stack", detail: "Connect lead acquisition, delivery, HR, and finance on one governed architecture." },
      { title: "Executive Command Dashboard", detail: "Real-time visibility into revenue, margins, SLAs, and receivables." },
      { title: "Scalable Governance", detail: "Clean permissions and repeatable workflows that work without founder micromanagement." },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Zoho Analytics", href: "/platforms/zoho-analytics" },
    ],
    recommendedServices: [
      { label: "Business Model & Systems Discovery", href: "/services/practice/systems-discovery" },
      { label: "Our Approach", href: "/services/practice/our-approach" },
    ],
    outcomes: [
      "One trusted executive dashboard",
      "Reduced dependency on manual status chasing",
      "Scalable foundation for multi-team growth",
    ],
  },
  {
    slug: "sales-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Sales Head",
    headline: "Eliminate lead leakage, enforce follow-up discipline, and forecast accurately.",
    description:
      "Give your sales team a fast, friction-free CRM with automated lead capture, clear stage blueprints, and real-time rep telemetry.",
    problemTitle: "What Sales Heads battle every quarter",
    problemPoints: [
      "Reps complain the CRM takes too many clicks—so deals go unlogged.",
      "Inbound leads from ads, web, and WhatsApp aren't followed up within SLA.",
      "Pipeline forecasts are guesswork because stage criteria aren't enforced.",
    ],
    deliverablesTitle: "What BICX delivers for Sales Heads",
    deliverables: [
      { title: "Zero-Friction Lead Capture & Telephony", detail: "Auto-log calls, WhatsApp chats, and web forms directly onto deal records." },
      { title: "Stage Blueprints & SLA Escalations", detail: "Guide reps through qualification, quoting, and closing with clear guardrails." },
      { title: "Conversion & Velocity Dashboards", detail: "Track rep activity, stage drop-offs, and forecast accuracy live." },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Salesforce", href: "/platforms/salesforce" },
      { label: "Telephony / IVR", href: "/platforms/telephony-ivr" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Stop Losing Leads", href: "/solutions/by-need/stop-losing-leads" },
    ],
    outcomes: [
      "Faster speed-to-lead across every channel",
      "Higher rep CRM adoption",
      "Reliable weekly & quarterly pipeline forecasts",
    ],
  },
  {
    slug: "operations-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Operations Head",
    headline: "Standardize cross-team handoffs and automate repetitive operational glue.",
    description:
      "Connect sales, delivery, procurement, and support so workflows move smoothly without manual spreadsheets or constant escalations.",
    problemTitle: "Operational bottlenecks at scale",
    problemPoints: [
      "Handoffs between sales and delivery drop critical client requirements.",
      "Teams waste hours reconciling statuses across email, chat, and trackers.",
      "Exceptions and SLA breaches are discovered only after a client complains.",
    ],
    deliverablesTitle: "What BICX delivers for Operations Heads",
    deliverables: [
      { title: "Automated Cross-Team Handoffs", detail: "Trigger onboarding tasks, approvals, and resource allocation automatically." },
      { title: "SLA Monitoring & Exception Alerts", detail: "Surface bottlenecks early before they impact customer delivery." },
      { title: "Clean System Integrations", detail: "Connect CRM, inventory, ERP, and support into one reliable flow." },
    ],
    recommendedPlatforms: [
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "ERP & Accounting", href: "/platforms/erp-accounting" },
    ],
    recommendedServices: [
      { label: "Business Process Automation", href: "/services/ai-automation" },
      { label: "Systems Integration", href: "/services/crm-integrations" },
    ],
    outcomes: [
      "Predictable, repeatable delivery workflows",
      "Fewer manual coordination errors",
      "Higher throughput without linear headcount growth",
    ],
  },
  {
    slug: "customer-service-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Customer Service Head",
    headline: "Resolve tickets faster with omnichannel queues and full customer context.",
    description:
      "Unify email, WhatsApp, phone, and web support into SLA-driven queues connected directly to sales and billing history.",
    problemTitle: "Why support teams feel overwhelmed",
    problemPoints: [
      "Customer queries arrive across WhatsApp, email, and calls with no unified ticket history.",
      "Agents have to ask sales or finance for order/invoice status on every escalation.",
      "CSAT and SLA performance are tracked manually after the fact.",
    ],
    deliverablesTitle: "What BICX delivers for Customer Service Heads",
    deliverables: [
      { title: "Omnichannel Helpdesk Architecture", detail: "Route email, WhatsApp, chat, and telephony tickets into prioritized queues." },
      { title: "360° Account & Billing Context", detail: "Surface CRM deals, invoices, and past tickets right inside the agent view." },
      { title: "Self-Service & SLA Automation", detail: "Knowledge bases, auto-responses, and automated SLA escalation rules." },
    ],
    recommendedPlatforms: [
      { label: "Zoho Desk", href: "/platforms/zoho-desk" },
      { label: "WhatsApp", href: "/platforms/whatsapp" },
      { label: "Salesforce", href: "/platforms/salesforce" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Systems Integration", href: "/services/crm-integrations" },
    ],
    outcomes: [
      "Faster first-response & resolution times",
      "Higher agent productivity with full context",
      "Live SLA & CSAT visibility",
    ],
  },
  {
    slug: "hr-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "HR Head",
    headline: "Streamline onboarding, attendance, and payroll in one connected HR stack.",
    description:
      "Eliminate spreadsheet-driven attendance reconciliation and manual onboarding checklists with unified HR and payroll workflows.",
    problemTitle: "HR operational friction",
    problemPoints: [
      "New-hire onboarding requires chasing IT, admin, and finance across separate emails.",
      "Attendance, leave, and shift logs require manual cleanup before every payroll run.",
      "Employee records and appraisals are scattered across folders and sheets.",
    ],
    deliverablesTitle: "What BICX delivers for HR Heads",
    deliverables: [
      { title: "Automated Onboarding & Offboarding", detail: "Checklist-driven provisioning, document collection, and asset tracking." },
      { title: "Attendance-to-Payroll Sync", detail: "Direct connection between leave/biometric logs and compliant payroll." },
      { title: "Employee Self-Service", detail: "Clean portal for payslips, leave requests, tax declarations, and HR policies." },
    ],
    recommendedPlatforms: [
      { label: "Zoho People & Payroll", href: "/platforms/zoho-people-payroll" },
      { label: "Zoho One", href: "/platforms/zoho-one" },
    ],
    recommendedServices: [
      { label: "System Implementation", href: "/services/practice/system-implementation" },
      { label: "Data Migration", href: "/services/practice/data-migration" },
    ],
    outcomes: [
      "Error-free monthly payroll cycles",
      "Consistent onboarding experience across teams",
      "Centralized, compliant employee records",
    ],
  },
  {
    slug: "finance-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Finance Head",
    headline: "Connect sales quotes directly to invoicing, collections, and clean books.",
    description:
      "Eliminate manual invoice re-keying, reconcile payment gateways automatically, and give sales real-time AR visibility.",
    problemTitle: "Finance & revenue-ops disconnects",
    problemPoints: [
      "Finance manually re-enters won CRM deals into accounting software.",
      "Payment gateway settlements and bank feeds require hours of manual matching.",
      "Sales reps quote customers with overdue balances because AR isn't visible in CRM.",
    ],
    deliverablesTitle: "What BICX delivers for Finance Heads",
    deliverables: [
      { title: "Automated Quote-to-Cash", detail: "Convert approved CRM deals into compliant invoices and payment links." },
      { title: "ERP & Payment Gateway Reconciliation", detail: "Real-time webhook sync with Razorpay, Stripe, Zoho Books, or Tally/ERP." },
      { title: "AR Aging & Cashflow Dashboards", detail: "Automated payment reminders and live collections visibility." },
    ],
    recommendedPlatforms: [
      { label: "Zoho Books & Inventory", href: "/platforms/zoho-books-inventory" },
      { label: "Payment Gateways", href: "/platforms/payment-gateways" },
      { label: "ERP & Accounting", href: "/platforms/erp-accounting" },
    ],
    recommendedServices: [
      { label: "Systems Integration", href: "/services/crm-integrations" },
      { label: "Analytics & BI", href: "/services/digital-growth" },
    ],
    outcomes: [
      "Zero manual invoice re-entry",
      "Faster collections & automated reconciliation",
      "Real-time margin & cashflow reporting",
    ],
  },
  {
    slug: "marketing-head",
    category: "by-role",
    categoryLabel: "By Role",
    eyebrow: "Solutions · By Role",
    title: "Marketing Head",
    headline: "Prove campaign ROI by connecting ads and web forms straight to closed revenue.",
    description:
      "Stop optimizing for vanity clicks. Track multi-touch UTM attribution from ad spend through qualified pipeline and won deals.",
    problemTitle: "Marketing attribution blind spots",
    problemPoints: [
      "Ad platforms report leads, but sales says half of them never qualified.",
      "UTM parameters are stripped when forms or WhatsApp chats enter the CRM.",
      "Manual CSV exports make closed-loop ROI reporting slow and unreliable.",
    ],
    deliverablesTitle: "What BICX delivers for Marketing Heads",
    deliverables: [
      { title: "End-to-End UTM & Source Attribution", detail: "Capture campaign, ad set, keyword, and landing page on every CRM lead." },
      { title: "Lead Scoring & Nurture Automation", detail: "Route sales-ready leads immediately and nurture early-stage prospects." },
      { title: "Channel-to-Revenue Dashboards", detail: "Compare CAC, pipeline velocity, and ROAS across every acquisition channel." },
    ],
    recommendedPlatforms: [
      { label: "Website & Forms", href: "/platforms/website-forms" },
      { label: "Zoho Analytics", href: "/platforms/zoho-analytics" },
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
    ],
    recommendedServices: [
      { label: "Analytics & Business Intelligence", href: "/services/digital-growth" },
      { label: "Website Development", href: "/services/website-development" },
    ],
    outcomes: [
      "Closed-loop marketing-to-revenue attribution",
      "Higher lead-to-SQL conversion",
      "Clear budget allocation by true ROI",
    ],
  },
];

export const SOLUTIONS_BY_STAGE: SolutionPageData[] = [
  {
    slug: "were-firefighting",
    category: "by-stage",
    categoryLabel: "By Stage",
    eyebrow: "Solutions · By Stage",
    title: "We're Firefighting: Fix Our Foundation",
    headline: "Stabilize your messy stack, stop lead leakage, and regain operational control.",
    description:
      "Built for teams already running on spreadsheets, disconnected tools, or a half-configured CRM that is slowing everyone down.",
    problemTitle: "Signs your foundation needs urgent repair",
    problemPoints: [
      "Leads are getting lost across WhatsApp, spreadsheets, and shared inboxes.",
      "Your existing Zoho or Salesforce setup is cluttered, unused, or full of duplicates.",
      "Every department runs manual workarounds because systems don't sync.",
    ],
    deliverablesTitle: "How BICX stabilizes your foundation",
    deliverables: [
      { title: "Rapid Systems Audit & Triage", detail: "Identify the highest-impact leaks in lead capture, follow-ups, and data sync." },
      { title: "Data Cleanup & Stack Simplification", detail: "Deduplicate records, retire redundant tools, and streamline daily workflows." },
      { title: "Quick-Win Automation Rollout", detail: "Restore team trust within weeks through practical, adoption-first fixes." },
    ],
    recommendedPlatforms: [
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho-crm-bigin" },
      { label: "Zoho or Salesforce?", href: "/platforms/zoho-or-salesforce" },
    ],
    recommendedServices: [
      { label: "Data Migration", href: "/services/practice/data-migration" },
      { label: "Get More from Zoho or Salesforce", href: "/solutions/by-need/get-more-from-zoho-salesforce" },
    ],
    outcomes: [
      "Immediate reduction in lost leads & manual chaos",
      "Clean, trustworthy customer database",
      "Renewed team adoption of core systems",
    ],
  },
  {
    slug: "were-about-to-scale",
    category: "by-stage",
    categoryLabel: "By Stage",
    eyebrow: "Solutions · By Stage",
    title: "We're About to Scale: Build It Right First",
    headline: "Architect a unified CX and operations stack before growth multiplies complexity.",
    description:
      "Designed for leadership teams expanding into new markets, product lines, or headcount who want a clean, scalable foundation from day one.",
    problemTitle: "Why scaling on patchwork tools breaks",
    problemPoints: [
      "Adding more reps or locations onto ad-hoc processes multiplies errors and silos.",
      "Picking the wrong CRM or ERP now creates expensive re-platforming later.",
      "Leadership needs repeatable playbooks and live unit-economics telemetry to scale safely.",
    ],
    deliverablesTitle: "How BICX builds it right the first time",
    deliverables: [
      { title: "Future-Ready Architecture Blueprint", detail: "Design clean data models, permissions, and integrations built for 3–5x volume." },
      { title: "Objective Platform Selection", detail: "Choose the right fit between Zoho One, Salesforce, and custom components." },
      { title: "Phased, Governed Rollout", detail: "Launch core revenue workflows first and expand seamlessly across service, HR, and finance." },
    ],
    recommendedPlatforms: [
      { label: "Zoho or Salesforce?", href: "/platforms/zoho-or-salesforce" },
      { label: "Zoho One", href: "/platforms/zoho-one" },
      { label: "Salesforce", href: "/platforms/salesforce" },
    ],
    recommendedServices: [
      { label: "Business Architecture Design", href: "/services/practice/architecture-design" },
      { label: "Our Approach (8-Step Framework)", href: "/services/practice/our-approach" },
    ],
    outcomes: [
      "Zero costly re-platforming as volume grows",
      "Consistent onboarding for new teams & locations",
      "Executive visibility from day one of scale",
    ],
  },
];

export const ALL_SOLUTIONS: SolutionPageData[] = [
  ...SOLUTIONS_BY_NEED,
  ...SOLUTIONS_BY_INDUSTRY,
  ...SOLUTIONS_BY_ROLE,
  ...SOLUTIONS_BY_STAGE,
];

export function getSolutionBySlug(category: SolutionCategory, slug: string): SolutionPageData | undefined {
  return ALL_SOLUTIONS.find((s) => s.category === category && s.slug === slug);
}

