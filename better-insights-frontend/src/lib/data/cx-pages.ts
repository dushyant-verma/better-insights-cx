export interface CxTopicPageData {
  slug: string;
  section: "Services" | "Platforms" | "Resources";
  eyebrow: string;
  title: string;
  description: string;
  highlights: Array<{ title: string; detail: string }>;
  deliverables: string[];
  parentHref: string;
  parentLabel: string;
}

export const SERVICE_PRACTICE_PAGES: Record<string, CxTopicPageData> = {
  "systems-discovery": {
    slug: "systems-discovery",
    section: "Services",
    eyebrow: "Services · Plan",
    title: "Business Model & Systems Discovery",
    description:
      "Map your revenue workflows, customer touchpoints, data silos, and operational bottlenecks before writing a single line of configuration.",
    highlights: [
      {
        title: "End-to-End Funnel Audit",
        detail: "Trace every lead from first touch through qualification, handoff, onboarding, and renewal.",
      },
      {
        title: "Stack & Data Inventory",
        detail: "Identify redundant tools, manual spreadsheet bridges, and broken syncs across departments.",
      },
      {
        title: "Prioritized Modernization Roadmap",
        detail: "Receive a phased blueprint ranked by business impact, risk, and implementation velocity.",
      },
    ],
    deliverables: [
      "Current-state systems & data flow diagram",
      "Gap analysis across sales, service, HR, and finance",
      "Phased implementation roadmap & TCO estimate",
      "Executive readout with a Lead CX Architect",
    ],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "architecture-design": {
    slug: "architecture-design",
    section: "Services",
    eyebrow: "Services · Plan",
    title: "Business Architecture Design",
    description:
      "Design a unified, scalable customer-experience and operations architecture across CRM, ERP, automation, and analytics.",
    highlights: [
      {
        title: "Unified Data Model",
        detail: "Establish clean object relationships, naming standards, and single-source-of-truth ownership.",
      },
      {
        title: "Platform Selection & Fit",
        detail: "Objective architecture decisions across Zoho One, Salesforce, and custom microservices.",
      },
      {
        title: "Security & Governance Built In",
        detail: "Role-based access, audit trails, and compliance boundaries designed from day one.",
      },
    ],
    deliverables: [
      "Target-state CX & enterprise data schema",
      "Integration contract & API orchestration spec",
      "Role permissions & governance matrix",
      "Build-ready technical specification",
    ],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "our-approach": {
    slug: "our-approach",
    section: "Services",
    eyebrow: "Services · Plan",
    title: "Our Approach (The 8-Step Framework)",
    description:
      "Our structured 8-step delivery methodology takes organizations from fragmented tools to a measurable, automated operating system.",
    highlights: [
      {
        title: "1–4: Discover, Architect, Model, Prototype",
        detail: "Align stakeholders, lock data models, and validate workflows before full-scale buildout.",
      },
      {
        title: "5–6: Integrate, Migrate & Automate",
        detail: "Connect CRM, telephony, WhatsApp, and finance with clean historical data migration.",
      },
      {
        title: "7–8: Enable, Measure & Optimize",
        detail: "Role-based team training, executive dashboards, and ongoing optimization sprints.",
      },
    ],
    deliverables: [
      "8-step milestone tracker & governance cadence",
      "Zero-downtime cutover & UAT sign-off",
      "Role-specific team enablement playbooks",
      "Post-launch KPI & adoption reviews",
    ],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "system-implementation": {
    slug: "system-implementation",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "System Implementation",
    description:
      "Precision rollout of Zoho, Salesforce, and connected operational platforms tailored to how your teams actually sell and deliver.",
    highlights: [
      {
        title: "Custom Modules & Pipelines",
        detail: "Stages, SLAs, validation rules, and layouts engineered around your exact commercial motion.",
      },
      {
        title: "Cross-Team Alignment",
        detail: "Seamless handoffs between marketing, sales, delivery, support, and finance.",
      },
      {
        title: "Adoption-First Rollout",
        detail: "Clean UX and automated capture so teams spend time with customers, not data entry.",
      },
    ],
    deliverables: [
      "Production-configured CRM & operational modules",
      "Automated SLA, routing, and approval rules",
      "UAT test suite & admin documentation",
      "Live launch support & hypercare",
    ],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "data-migration": {
    slug: "data-migration",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Data Migration",
    description:
      "Clean, deduplicated, zero-loss migration from spreadsheets, legacy CRMs, and fragmented databases into your modern CX stack.",
    highlights: [
      {
        title: "Deduplication & Normalization",
        detail: "Resolve duplicate accounts, standardize phone/email formats, and enrich missing fields.",
      },
      {
        title: "Relational Integrity Preserved",
        detail: "Keep notes, deals, tickets, invoices, and activity history accurately linked.",
      },
      {
        title: "Dry-Run Validation",
        detail: "Full sandbox rehearsal with row-count and checksum reconciliation before cutover.",
      },
    ],
    deliverables: [
      "Field mapping & transformation ruleset",
      "Data cleansing & deduplication report",
      "Reconciled sandbox & production migration",
      "Rollback & archival safety snapshot",
    ],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "systems-integration": {
    slug: "systems-integration",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Systems Integration",
    description:
      "Connect CRM, ERP, WhatsApp, telephony, payment gateways, and web portals with resilient, idempotent API pipelines.",
    highlights: [
      { title: "Event-Driven Sync", detail: "Eliminate manual CSV imports with real-time webhooks and scheduled reconciliation." },
      { title: "Error-Safe Queues", detail: "Retry logic, dead-letter alerts, and audit logs prevent silent data drops." },
    ],
    deliverables: ["API & webhook integration layer", "Field mapping & deduplication rules", "Monitoring & retry alerts"],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "business-process-automation": {
    slug: "business-process-automation",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Business Process Automation",
    description:
      "Automate lead routing, approvals, quote-to-cash handoffs, and AI-assisted workflows across departments.",
    highlights: [
      { title: "Cross-Department Triggers", detail: "Won deals automatically initiate onboarding, invoicing, and support entitlements." },
      { title: "SLA & Escalation Rules", detail: "Ensure no high-value enquiry or ticket sits idle." },
    ],
    deliverables: ["Automated workflow blueprints", "Approval & SLA escalation rules", "AI triage & notification flows"],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "custom-application-development": {
    slug: "custom-application-development",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Custom Application Development",
    description:
      "Build bespoke web portals, Next.js customer experiences, and Zoho Creator / custom apps when off-the-shelf modules aren't enough.",
    highlights: [
      { title: "Modern Full-Stack Engineering", detail: "Next.js, React, Node.js, and MongoDB applications built for speed and security." },
      { title: "Native CRM Connectivity", detail: "Every portal syncs directly with your Zoho or Salesforce backbone." },
    ],
    deliverables: ["Custom portal or web application", "Authenticated client/partner workflows", "Two-way CRM & ERP sync"],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "analytics-business-intelligence": {
    slug: "analytics-business-intelligence",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Analytics & Business Intelligence",
    description:
      "Blend CRM, marketing, support, and finance data into live executive dashboards so leadership sees the whole business in one view.",
    highlights: [
      { title: "Single Source of Truth", detail: "Standardize KPI definitions across sales, operations, and finance." },
      { title: "Role-Based Cockpits", detail: "Tailored views for Founders, Sales Heads, Operations, and Finance." },
    ],
    deliverables: ["Unified data blending pipelines", "Executive & department dashboards", "Automated KPI digest alerts"],
    parentHref: "/services",
    parentLabel: "Services",
  },
  "managed-optimization-services": {
    slug: "managed-optimization-services",
    section: "Services",
    eyebrow: "Services · Build and Run",
    title: "Managed Optimization Services",
    description:
      "Ongoing architecture governance, org health audits, new feature rollouts, and continuous process optimization as your business evolves.",
    highlights: [
      { title: "Dedicated CX Architect Cadence", detail: "Proactive roadmap reviews, release management, and technical debt cleanup." },
      { title: "Continuous Adoption & Training", detail: "Keep teams aligned as pipelines, products, and territories expand." },
    ],
    deliverables: ["Monthly org health & SLA review", "Priority enhancements & automation sprints", "Ongoing user enablement"],
    parentHref: "/services",
    parentLabel: "Services",
  },
};

export const PLATFORM_PAGES: Record<string, CxTopicPageData> = {
  "zoho-one": {
    slug: "zoho-one",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho One (Overview)",
    description:
      "Run sales, customer service, HR, finance, and analytics on one unified operating system configured for your business model.",
    highlights: [
      {
        title: "Unified Operating System",
        detail: "Connect 45+ Zoho apps under a single identity, data model, and governance layer.",
      },
      {
        title: "Cross-Departmental Workflows",
        detail: "Automatically trigger onboarding, invoicing, and support tickets when a deal closes.",
      },
      {
        title: "Lower Total Cost of Ownership",
        detail: "Eliminate overlapping SaaS subscriptions and fragile third-party glue.",
      },
    ],
    deliverables: [
      "Zoho One suite architecture & licensing plan",
      "Cross-app Deluge & Flow automations",
      "Single sign-on & role-based access control",
      "Executive Zoho Analytics command center",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "zoho-crm-bigin": {
    slug: "zoho-crm-bigin",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho CRM & Bigin",
    description:
      "Capture every lead, enforce disciplined follow-ups, and give sales leaders real-time pipeline and forecast visibility.",
    highlights: [
      {
        title: "Zero Lead Leakage",
        detail: "Auto-capture from website forms, WhatsApp, ads, and telephony with instant assignment.",
      },
      {
        title: "Blueprint & Cadence Enforcement",
        detail: "Guide reps through every stage with required fields, SLAs, and automated reminders.",
      },
      {
        title: "Right-Sized for Your Stage",
        detail: "Deploy Bigin for lean teams or full Zoho CRM Enterprise for multi-pipeline scale.",
      },
    ],
    deliverables: [
      "Custom pipelines, blueprints & scoring",
      "Omnichannel lead capture integrations",
      "Sales rep & manager dashboards",
      "Team onboarding & playbooks",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "zoho-desk": {
    slug: "zoho-desk",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho Desk",
    description:
      "Deliver fast, context-rich customer support with omnichannel ticketing, SLA tracking, and full CRM visibility.",
    highlights: [
      {
        title: "Omnichannel Ticket Routing",
        detail: "Unify email, WhatsApp, chat, and phone tickets into prioritized queues.",
      },
      {
        title: "SLA & Escalation Automation",
        detail: "Prevent breaches with automated escalations and customer-tier routing.",
      },
      {
        title: "360° Customer Context",
        detail: "Give agents full deal, invoice, and interaction history inside every ticket.",
      },
    ],
    deliverables: [
      "Helpdesk departments, SLAs & macros",
      "Self-service knowledge base portal",
      "CRM & WhatsApp two-way sync",
      "CSAT & resolution time reporting",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "zoho-people-payroll": {
    slug: "zoho-people-payroll",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho People & Payroll",
    description:
      "Streamline employee onboarding, attendance, leave, appraisals, and compliant payroll in one connected HR stack.",
    highlights: [
      {
        title: "Automated Onboarding & Offboarding",
        detail: "Standardize document collection, asset allocation, and access provisioning.",
      },
      {
        title: "Attendance & Leave Sync",
        detail: "Connect biometric/shift logs directly to payroll runs without manual spreadsheets.",
      },
      {
        title: "Compliant Payroll Execution",
        detail: "Accurate statutory deductions, payslips, and finance ledger reconciliation.",
      },
    ],
    deliverables: [
      "Configured Zoho People org & workflows",
      "Payroll structure & statutory compliance setup",
      "Employee self-service portal",
      "HR & finance reporting",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "zoho-books-inventory": {
    slug: "zoho-books-inventory",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho Books & Inventory",
    description:
      "Connect quotes, orders, stock levels, GST/tax compliance, and accounting directly to your CRM pipeline.",
    highlights: [
      {
        title: "Quote-to-Cash Automation",
        detail: "Convert won CRM deals into estimates, sales orders, and invoices automatically.",
      },
      {
        title: "Multi-Warehouse Stock Visibility",
        detail: "Track batches, reorder points, and fulfillment status in real time.",
      },
      {
        title: "Automated Collections & Reconciliation",
        detail: "Payment gateway links, automated reminders, and clean bank feeds.",
      },
    ],
    deliverables: [
      "Chart of accounts & tax configuration",
      "CRM-to-Books two-way synchronization",
      "Inventory & vendor workflow setup",
      "P&L, cashflow & AR aging dashboards",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "zoho-analytics": {
    slug: "zoho-analytics",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho Analytics",
    description:
      "See your whole business in one view by blending CRM, finance, marketing, and operational data into live executive dashboards.",
    highlights: [
      {
        title: "Cross-System Data Blending",
        detail: "Combine Zoho, ad platforms, ERP, and SQL data into unified KPI models.",
      },
      {
        title: "Executive & Department Cockpits",
        detail: "Role-specific views for Founders, Sales Heads, Operations, and Finance.",
      },
      {
        title: "Scheduled & Alerted Reporting",
        detail: "Automated executive digests and anomaly alerts delivered on schedule.",
      },
    ],
    deliverables: [
      "Unified data warehouse & sync pipelines",
      "Custom SQL/formula KPI definitions",
      "Interactive executive dashboards",
      "Row-level security & scheduled digests",
    ],
    parentHref: "/services/digital-growth",
    parentLabel: "Platforms",
  },
  "zoho-mail-backstage-pos": {
    slug: "zoho-mail-backstage-pos",
    section: "Platforms",
    eyebrow: "Platforms · Zoho",
    title: "Zoho Mail, Backstage & POS",
    description:
      "Extend your Zoho ecosystem across enterprise email, event management, and retail point-of-sale operations.",
    highlights: [
      {
        title: "Zoho Mail & Workplace",
        detail: "Secure domain email, calendars, and CRM contextual email syncing.",
      },
      {
        title: "Zoho Backstage",
        detail: "Event registrations, ticketing, and attendee check-ins synced to CRM.",
      },
      {
        title: "Zoho POS",
        detail: "In-store billing and customer loyalty connected to Zoho Inventory and Books.",
      },
    ],
    deliverables: [
      "DNS, DKIM/SPF & Mail migration",
      "Backstage event-to-CRM lead pipelines",
      "POS terminal & inventory integration",
      "Unified customer purchase history",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  salesforce: {
    slug: "salesforce",
    section: "Platforms",
    eyebrow: "Platforms · Salesforce",
    title: "Salesforce Overview",
    description:
      "Enterprise-grade Salesforce Sales Cloud, Service Cloud, and custom integrations architected for complex, high-scale teams.",
    highlights: [
      {
        title: "Sales & Service Cloud Architecture",
        detail: "Custom objects, Flows, territory management, and enterprise SLA governance.",
      },
      {
        title: "API & Middleware Integrations",
        detail: "Connect Salesforce cleanly with ERPs, billing, WhatsApp, and data warehouses.",
      },
      {
        title: "Org Health & Optimization",
        detail: "Clean up technical debt, improve adoption, and streamline legacy Apex/Flows.",
      },
    ],
    deliverables: [
      "Salesforce org audit & architecture blueprint",
      "Custom Flows, objects & Lightning UX",
      "External system REST/webhook integrations",
      "Executive reports & adoption training",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  whatsapp: {
    slug: "whatsapp",
    section: "Platforms",
    eyebrow: "Platforms · Integrations",
    title: "WhatsApp Business Integration",
    description:
      "Turn WhatsApp into a structured, trackable revenue and support channel synced directly with your CRM and helpdesk.",
    highlights: [
      {
        title: "Official WhatsApp Business API",
        detail: "Compliant template messaging, automated follow-ups, and two-way agent inbox.",
      },
      {
        title: "Instant Lead Capture & Routing",
        detail: "Every inbound chat creates or updates a CRM record with full conversation history.",
      },
      {
        title: "Automated Notifications",
        detail: "Order updates, appointment reminders, and payment links triggered by CRM events.",
      },
    ],
    deliverables: [
      "WABA API & template approval setup",
      "CRM/Desk two-way chat integration",
      "Automated drip & reminder workflows",
      "Response time & conversion tracking",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "telephony-ivr": {
    slug: "telephony-ivr",
    section: "Platforms",
    eyebrow: "Platforms · Integrations",
    title: "Telephony & IVR Integration",
    description:
      "Click-to-call, intelligent IVR routing, call recording, and automatic call logging inside your CRM.",
    highlights: [
      {
        title: "Screen-Pop & Click-to-Call",
        detail: "Agents see caller context before answering and dial directly from lead records.",
      },
      {
        title: "Smart IVR & Missed-Call Capture",
        detail: "Route calls by region, owner, or VIP tier and auto-create follow-up tasks for missed calls.",
      },
      {
        title: "Recording & QA Analytics",
        detail: "Attach call recordings and disposition outcomes to every deal and ticket.",
      },
    ],
    deliverables: [
      "Cloud telephony / SIP / IVR integration",
      "CRM screen-pop & auto-logging",
      "Missed-call & callback automation",
      "Call volume & connect-rate dashboards",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "payment-gateways": {
    slug: "payment-gateways",
    section: "Platforms",
    eyebrow: "Platforms · Integrations",
    title: "Payment Gateway Integrations",
    description:
      "Automate payment links, subscription billing, and instant invoice reconciliation across Razorpay, Stripe, and PayU.",
    highlights: [
      {
        title: "CRM-Triggered Payment Links",
        detail: "Generate and send payment links via email or WhatsApp when proposals are approved.",
      },
      {
        title: "Real-Time Webhook Reconciliation",
        detail: "Automatically mark invoices paid and trigger onboarding workflows on settlement.",
      },
      {
        title: "Subscription & Renewal Tracking",
        detail: "Handle recurring billing, failed-payment retries, and renewal alerts.",
      },
    ],
    deliverables: [
      "Razorpay / Stripe / PayU webhook integration",
      "Automated invoice & receipt generation",
      "Failed-payment & dunning workflows",
      "Revenue & settlement reporting",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "erp-accounting": {
    slug: "erp-accounting",
    section: "Platforms",
    eyebrow: "Platforms · Integrations",
    title: "ERP & Accounting Integrations",
    description:
      "Bridge front-office CRM with back-office ERP and accounting (Tally, Zoho Books, SAP, NetSuite) with zero double-entry.",
    highlights: [
      {
        title: "Two-Way Customer & Order Sync",
        detail: "Eliminate manual re-keying between sales quotes, dispatch, and finance.",
      },
      {
        title: "Credit Limit & AR Visibility",
        detail: "Surface overdue balances and credit holds right inside your sales reps' CRM view.",
      },
      {
        title: "Idempotent Error-Safe Sync",
        detail: "Retry queues, audit logs, and conflict resolution for mission-critical financial data.",
      },
    ],
    deliverables: [
      "Bi-directional ERP/accounting connector",
      "Master data & tax code mapping",
      "Sync monitoring & alert logs",
      "Reconciliation audit dashboard",
    ],
    parentHref: "/services/crm-integrations",
    parentLabel: "Platforms",
  },
  "website-forms": {
    slug: "website-forms",
    section: "Platforms",
    eyebrow: "Platforms · Integrations",
    title: "Website & Forms Integration",
    description:
      "Connect Next.js, landing pages, and web forms to your CRM with UTM attribution, spam filtering, and instant routing.",
    highlights: [
      {
        title: "Full Attribution Capture",
        detail: "Preserve UTM parameters, referrer, landing page, and campaign data on every lead.",
      },
      {
        title: "Instant Routing & Enrichment",
        detail: "Assign leads by territory, product line, or round-robin within seconds of submission.",
      },
      {
        title: "Spam-Protected & Reliable",
        detail: "Server-side validation, rate limiting, and guaranteed delivery to your CRM.",
      },
    ],
    deliverables: [
      "Web-to-CRM API & webhook pipeline",
      "UTM & multi-touch attribution tracking",
      "Instant email/WhatsApp auto-responders",
      "Lead source ROI reporting",
    ],
    parentHref: "/services/website-development",
    parentLabel: "Platforms",
  },
  "zoho-or-salesforce": {
    slug: "zoho-or-salesforce",
    section: "Platforms",
    eyebrow: "Platforms · Platform Selection",
    title: "Zoho or Salesforce? How We Choose the Right Platform",
    description:
      "We are both a Zoho Authorised Partner and a Salesforce Consulting Partner—so our recommendation is based on your requirements, scale, and long-term goals, never vendor bias.",
    highlights: [
      {
        title: "When Zoho One Fits Best",
        detail: "Ideal when you want Sales, Support, HR, Finance, and Analytics unified under one predictable operating suite with rapid time-to-value.",
      },
      {
        title: "When Salesforce Fits Best",
        detail: "Ideal for complex enterprise sales hierarchies, deep multi-cloud customization, and specialized AppExchange ecosystems.",
      },
      {
        title: "Objective Architecture Scoring",
        detail: "During Discovery, we evaluate total cost of ownership, team adoption, integration complexity, and 3-year scale before recommending.",
      },
    ],
    deliverables: [
      "Side-by-side TCO & licensing comparison",
      "Workflow fit & customization assessment",
      "Integration & data migration roadmap",
      "Objective recommendation from a CX Architect",
    ],
    parentHref: "/platforms/zoho-one",
    parentLabel: "Platforms",
  },
};

export const RESOURCE_PAGES: Record<string, CxTopicPageData> = {
  "guides-checklists": {
    slug: "guides-checklists",
    section: "Resources",
    eyebrow: "Resources",
    title: "Guides & Checklists",
    description:
      "Practical architecture playbooks, CRM readiness checklists, and data migration templates built from real enterprise rollouts.",
    highlights: [
      {
        title: "CRM Implementation Readiness Checklist",
        detail: "Everything leadership and ops teams should align before configuring a new CRM.",
      },
      {
        title: "Zoho vs. Salesforce Decision Guide",
        detail: "Compare total cost of ownership, customization depth, and team velocity.",
      },
      {
        title: "Zero-Loss Data Migration Playbook",
        detail: "Step-by-step deduplication, mapping, and sandbox reconciliation framework.",
      },
    ],
    deliverables: [
      "Downloadable readiness & audit templates",
      "Platform comparison scorecards",
      "Governance & adoption checklists",
      "Direct walkthrough with a CX Architect",
    ],
    parentHref: "/insights",
    parentLabel: "Resources",
  },
  "webinars-events": {
    slug: "webinars-events",
    section: "Resources",
    eyebrow: "Resources",
    title: "Webinars & Events",
    description:
      "Live architecture sessions, platform deep-dives, and executive roundtables on unifying customer experience and operations.",
    highlights: [
      {
        title: "Fixing Lead Leakage & Follow-Up Speed",
        detail: "Live breakdown of omnichannel capture, SLA routing, and WhatsApp automation.",
      },
      {
        title: "Running Sales, Service & Finance on One Stack",
        detail: "Real-world architecture walkthroughs for growing multi-department teams.",
      },
      {
        title: "Executive Q&A with CX Architects",
        detail: "Bring your toughest stack bottlenecks and get practical architectural feedback.",
      },
    ],
    deliverables: [
      "Upcoming live session schedule",
      "On-demand architecture recordings",
      "Interactive Q&A registration",
      "Private team briefing option",
    ],
    parentHref: "/insights",
    parentLabel: "Resources",
  },
  newsletter: {
    slug: "newsletter",
    section: "Resources",
    eyebrow: "Resources",
    title: "BICX Executive Newsletter",
    description:
      "Monthly, no-fluff briefings on CX architecture, Zoho & Salesforce patterns, AI automation, and measurable revenue operations.",
    highlights: [
      {
        title: "Architecture Patterns That Scale",
        detail: "Real system designs and lessons learned from complex B2B and enterprise deployments.",
      },
      {
        title: "Platform & Integration Updates",
        detail: "What actually matters in Zoho, Salesforce, WhatsApp API, and AI workflow tooling.",
      },
      {
        title: "Actionable Checklists & Benchmarks",
        detail: "Concise takeaways you can apply with your operations and revenue teams immediately.",
      },
    ],
    deliverables: [
      "Monthly curated CX engineering digest",
      "Early access to guides & live roundtables",
      "Zero spam — unsubscribe anytime",
      "Direct reply access to our architects",
    ],
    parentHref: "/insights",
    parentLabel: "Resources",
  },
};

