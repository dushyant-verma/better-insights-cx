import type { SolutionPageData } from "./solutions-catalog";

export interface Section10Stat {
  value: string;
  label: string;
  source: string;
}

export interface Section10Outcome {
  title: string;
  detail: string;
  image?: string;
}

export interface Section10RelatedLink {
  title: string;
  description: string;
  href: string;
  image?: string;
}

export interface Section10InsightLink {
  tag: string;
  title: string;
  summary: string;
  href: string;
  image?: string;
}

export interface SolutionSection10Config {
  heroHeadline: string;
  heroPromise: string;
  heroImage?: string;
  measuredOn?: string[];
  beforeItems: string[];
  afterLabel: string;
  stats: [Section10Stat, Section10Stat, Section10Stat];
  painHeading?: string;
  painPoints: string[];
  subSegments?: string[];
  outcomeCards: [Section10Outcome, Section10Outcome, Section10Outcome];
  roleDeliverable?: {
    title: string;
    description: string;
    metrics: string[];
  };
  architecture: {
    sources: string[];
    coreHub: string;
    outputs: string[];
  };
  industryJourney?: string[];
  dataProtectionNote?: string;
  stagePhases?: Array<{ phase: string; title: string; detail: string }>;
  relatedCaseStudySlug: "the-ly" | "course-proxy" | "gt-diagnostics";
  relatedService: Section10RelatedLink;
  relatedPlatform: Section10RelatedLink;
  relatedIndustry: Section10RelatedLink;
  faqs: Array<{ question: string; answer: string }>;
  insights: [Section10InsightLink, Section10InsightLink, Section10InsightLink];
}

export function getSolutionHref(s: SolutionPageData): string {
  if (s.category === "by-role") return `/roles/${s.slug}`;
  if (s.category === "by-industry") return `/industries/${s.slug}`;
  if (s.slug === "were-about-to-scale") return "/solutions/build-before-you-scale";
  return `/solutions/${s.slug}`;
}

const DEFAULT_INSIGHTS: [Section10InsightLink, Section10InsightLink, Section10InsightLink] = [
  {
    tag: "Guide",
    title: "CRM Implementation Readiness Checklist",
    summary: "What leadership and operations teams should align before configuring Zoho or Salesforce.",
    href: "/guides/crm-readiness-checklist",
    image: "/images/blog01.webp",
  },
  {
    tag: "Decision Guide",
    title: "Zoho vs. Salesforce Decision Guide",
    summary: "Compare total cost of ownership, customization depth, and rollout fit objectively.",
    href: "/guides/zoho-vs-salesforce-guide",
    image: "/images/blog02.webp",
  },
  {
    tag: "Framework",
    title: "Our 8-Step CX Architecture Approach",
    summary: "How we move from Systems Discovery to governed, high-adoption workflows.",
    href: "/approach",
    image: "/images/blog03.webp",
  },
];

function standardFaqs(subject: string): Array<{ question: string; answer: string }> {
  return [
    {
      question: `How is cost decided for ${subject}?`,
      answer:
        "Cost is scoped after a Systems Discovery audit based on the number of workflows, third-party integrations, data migration volume, and user roles involved.",
    },
    {
      question: "How long does implementation take?",
      answer:
        "We share an exact phased schedule during Architecture Design so core revenue workflows go live first without disrupting ongoing operations.",
    },
    {
      question: "Can we keep our existing tools?",
      answer:
        "Yes. We integrate tools that are working well via APIs and webhooks, and consolidate only where disconnected software creates manual double-entry.",
    },
    {
      question: "Is our business and customer data safe?",
      answer:
        "Every implementation enforces role-based access control, encrypted API communication, and dry-run validated data migration.",
    },
  ];
}

export const SECTION_10_CONFIGS: Record<string, SolutionSection10Config> = {
  /* ============================================================================
     BY NEED (8 PAGES)
     ============================================================================ */
  "stop-losing-leads": {
    heroHeadline: "Stop losing leads.",
    heroPromise:
      "Every enquiry from your website, ads, WhatsApp and calls lands in one pipeline, assigned and followed up.",
    beforeItems: ["Website Forms", "Meta & Google Ads", "WhatsApp Groups", "Missed Calls"],
    afterLabel: "One CRM Pipeline + Instant Routing",
    stats: [
      {
        value: "7x",
        label: "More likely to qualify a lead when contacted within an hour vs. waiting longer.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
      {
        value: "71%",
        label: "Of internet leads are never contacted or followed up effectively by sales teams.",
        source: "Harvard Business Review — Lead Response Audit",
      },
      {
        value: "+340%",
        label: "Increase in qualified international leads after connecting funnels directly to Zoho CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
    ],
    painPoints: [
      "Enquiries sit in WhatsApp groups or shared inboxes before reaching sales.",
      "Leads wait hours for a first call while competitors respond in minutes.",
      "Nobody knows which ad campaign or landing page actually brought the sale.",
    ],
    outcomeCards: [
      {
        title: "Capture Every Lead",
        detail: "Direct webhook and API ingestion from website forms, Meta/Google ads, WhatsApp Business, and IVR calls.",
      },
      {
        title: "Assign Instantly",
        detail: "Automatic territory, round-robin, or product-line routing with real-time notifications to the right rep.",
      },
      {
        title: "Never Miss a Follow-up",
        detail: "Automated SLA timers, WhatsApp/email reminders, and manager escalations if an enquiry stays untouched.",
      },
    ],
    architecture: {
      sources: ["Website Forms", "Meta & Google Ads", "WhatsApp Business", "Cloud Telephony / IVR"],
      coreHub: "Zoho CRM or Bigin",
      outputs: ["Assigned Sales Team", "Manager SLA Dashboard", "Campaign Attribution View"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Business Process Automation",
      description: "Automate lead routing, SLA alerts, and follow-up cadences.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Centralized pipeline management built for zero lead leakage.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Education",
      description: "High-volume enquiry capture, counseling, and admissions pipelines.",
      href: "/industries/education",
    },
    faqs: standardFaqs("lead capture and routing"),
    insights: DEFAULT_INSIGHTS,
  },

  "follow-up-faster": {
    heroHeadline: "Follow up faster, keep more customers.",
    heroPromise:
      "Turn slow manual check-ins into disciplined, automated cadences across sales and account management.",
    beforeItems: ["Sticky Notes", "Forgotten Callbacks", "Silent Renewals", "Manual Emails"],
    afterLabel: "Automated Blueprints & Renewal Radar",
    stats: [
      {
        value: "7x",
        label: "Higher qualification likelihood when teams respond within the first hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
      {
        value: "70%",
        label: "Of a sales rep's week is spent on non-selling admin and manual follow-up tracking.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "2.8x",
        label: "Lift in prospect engagement using guided discovery and automated WhatsApp counseling.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painPoints: [
      "Sales reps rely on memory or spreadsheets to remember who needs a callback today.",
      "Warm proposals go cold because nobody followed up after the quote was sent.",
      "Customer renewals sneak up unnoticed until the client has already churned.",
    ],
    outcomeCards: [
      {
        title: "Enforce Next Steps",
        detail: "CRM stage blueprints require clear next-action dates and automate follow-up task creation.",
      },
      {
        title: "Automate Multi-Channel Nudges",
        detail: "Trigger timely WhatsApp and email check-ins when quotes are viewed or calls are missed.",
      },
      {
        title: "Spot Quiet Accounts Early",
        detail: "Automated inactivity alerts and 90/60/30-day renewal reminders keep retention proactive.",
      },
    ],
    architecture: {
      sources: ["Inbound Enquiries", "Sent Quotes & Proposals", "Missed Call Logs", "Renewal Dates"],
      coreHub: "Zoho CRM / Salesforce Cadences",
      outputs: ["Rep Daily Follow-up Queue", "Automated WhatsApp Nudges", "Retention Radar"],
    },
    relatedCaseStudySlug: "course-proxy",
    relatedService: {
      title: "Business Process Automation",
      description: "Stage-driven reminders and multi-channel follow-up workflows.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "WhatsApp Integration",
      description: "Official WhatsApp Business API cadences logged directly to CRM.",
      href: "/platforms/whatsapp",
    },
    relatedIndustry: {
      title: "Professional Services",
      description: "Proposal follow-ups, onboarding milestones, and retainer renewals.",
      href: "/industries/professional-services",
    },
    faqs: standardFaqs("follow-up automation"),
    insights: DEFAULT_INSIGHTS,
  },

  "automate-manual-work": {
    heroHeadline: "Automate manual work.",
    heroPromise:
      "Eliminate copy-pasting between forms, spreadsheets, quotes, and billing so your team focuses on customers.",
    beforeItems: ["Spreadsheet Re-entry", "Manual PDF Quotes", "Copy-Paste Handoffs", "Email Approvals"],
    afterLabel: "Event-Driven Cross-App Workflows",
    stats: [
      {
        value: "70%",
        label: "Of sales time goes to administrative tasks rather than direct customer work.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "1.8 hrs",
        label: "Spent daily by knowledge workers searching for and consolidating scattered information.",
        source: "McKinsey Global Institute",
      },
      {
        value: "60%",
        label: "Reduction in manual course-matching time through guided workflows and automation.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painPoints: [
      "Staff copy-paste the same customer details across three different tools every day.",
      "Generating quotes, onboarding checklists, and invoices takes hours of manual formatting.",
      "Approvals sit buried in email threads while customers wait for a response.",
    ],
    outcomeCards: [
      {
        title: "Automate Cross-App Handoffs",
        detail: "Won deals automatically create onboarding tasks, support portals, and draft invoices.",
      },
      {
        title: "One-Click Quotes & Docs",
        detail: "Generate branded proposals, contracts, and diagnostic reports directly from live CRM data.",
      },
      {
        title: "Rule-Based Approvals",
        detail: "Discount, credit, and exception approvals route to the right manager with full audit logs.",
      },
    ],
    architecture: {
      sources: ["CRM Deal Stage Changes", "Customer Form Inputs", "Support Tickets", "Approval Rules"],
      coreHub: "Zoho Flow / Deluge / Salesforce Flow",
      outputs: ["Auto-Generated Quotes & Invoices", "Automated Onboarding Tasks", "Ops Exception Alerts"],
    },
    relatedCaseStudySlug: "course-proxy",
    relatedService: {
      title: "Business Process Automation",
      description: "Eliminate repetitive data entry and manual handoffs across teams.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Unified suite connecting CRM, Desk, Books, and Flow natively.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Healthcare",
      description: "Automated patient intake and encrypted report distribution.",
      href: "/industries/healthcare",
    },
    faqs: standardFaqs("process automation"),
    insights: DEFAULT_INSIGHTS,
  },

  "connect-scattered-tools": {
    heroHeadline: "Connect your scattered tools.",
    heroPromise:
      "Replace manual file exports and disconnected apps so sales, support, and accounts always share the same customer picture.",
    beforeItems: ["Isolated Billing App", "Separate Helpdesk", "Website Silos", "Weekly CSV Exports"],
    afterLabel: "API-Synced Canonical Customer Hub",
    stats: [
      {
        value: "1.8 hrs",
        label: "Lost per employee every day searching across disconnected systems and files.",
        source: "McKinsey Global Institute",
      },
      {
        value: "28%",
        label: "Lower blended cost per lead achieved when regional funnels connect directly to CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "100%",
        label: "Encrypted report distribution synchronized across clinical operations with zero downtime.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    painPoints: [
      "Sales, support, and accounts each hold a different version of the customer's details.",
      "Teams export spreadsheets every Friday just to reconcile orders, payments, or tickets.",
      "Your website or customer portal doesn't pass updates to your sales team automatically.",
    ],
    outcomeCards: [
      {
        title: "One Customer Record",
        detail: "Synchronize canonical customer, deal, and invoice IDs across CRM, helpdesk, and ERP.",
      },
      {
        title: "Real-Time Webhooks",
        detail: "Replace fragile manual CSV imports with instant, retry-safe API and webhook pipelines.",
      },
      {
        title: "Full Operational Context",
        detail: "Support sees open invoices; sales sees open tickets; finance sees approved quotes.",
      },
    ],
    architecture: {
      sources: ["Custom Web Portals", "Payment Gateways", "Helpdesk & Telephony", "Accounting / ERP"],
      coreHub: "Integration Middleware & CRM",
      outputs: ["Unified Customer 360", "Reconciled Billing Sync", "Error-Monitored Logs"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Systems Integration",
      description: "Resilient API, webhook, and ERP/accounting integrations.",
      href: "/services/crm-integrations",
    },
    relatedPlatform: {
      title: "Website & Forms",
      description: "Connect custom web applications directly to your CRM backbone.",
      href: "/platforms/website-forms",
    },
    relatedIndustry: {
      title: "Manufacturing & B2B",
      description: "Sync CRM quotes, dealer portals, inventory, and ERP orders.",
      href: "/industries/manufacturing-b2b",
    },
    faqs: standardFaqs("systems integration"),
    insights: DEFAULT_INSIGHTS,
  },

  "whole-business-one-view": {
    heroHeadline: "See your whole business in one view.",
    heroPromise:
      "Replace Monday morning spreadsheet consolidation with live dashboards across sales, service, and finance.",
    beforeItems: ["5 Team Spreadsheets", "Delayed Monday Reports", "Conflicting Numbers", "Manual Pivots"],
    afterLabel: "Live Executive BI & KPI Cockpits",
    stats: [
      {
        value: "1.8 hrs",
        label: "Spent daily by teams gathering and reconciling scattered data into reports.",
        source: "McKinsey Global Institute",
      },
      {
        value: "3.2x",
        label: "Return on ad spend tracked end-to-end after connecting attribution into Zoho.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "1",
        label: "Unified portal uniting counselor workflows and student telemetry.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painPoints: [
      "You wait until Monday afternoon for managers to stitch together weekly Excel reports.",
      "Sales, marketing, and finance bring three different revenue numbers to the same meeting.",
      "By the time a bottleneck shows up in a report, the month is already over.",
    ],
    outcomeCards: [
      {
        title: "Single Source of Truth",
        detail: "Blend CRM, support, marketing, and accounting data into one governed analytics layer.",
      },
      {
        title: "Role-Specific Cockpits",
        detail: "Give founders, sales heads, ops, and finance the exact KPIs they are measured on.",
      },
      {
        title: "Automated Digest Alerts",
        detail: "Schedule daily or weekly executive snapshots and instant anomaly alerts.",
      },
    ],
    architecture: {
      sources: ["CRM Pipeline Data", "Support SLA Metrics", "Ad Spend & Attribution", "Finance & AR Aging"],
      coreHub: "Zoho Analytics / BI Layer",
      outputs: ["Founder Command View", "Sales & Marketing Funnel", "Cashflow & Ops Health"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Analytics & Business Intelligence",
      description: "Cross-system data blending and executive KPI dashboards.",
      href: "/services/analytics-business-intelligence",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Built-in cross-department analytics powered by Zoho Analytics.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Real Estate",
      description: "Live site-visit, inventory, booking, and collection dashboards.",
      href: "/industries/real-estate",
    },
    faqs: standardFaqs("business intelligence and dashboards"),
    insights: DEFAULT_INSIGHTS,
  },

  "sales-service-hr-finance-one-stack": {
    heroHeadline: "Run Sales, Service, HR and Finance on one stack.",
    heroPromise:
      "Unite every department on one connected operating architecture instead of paying for overlapping silos.",
    beforeItems: ["Disconnected CRM", "Standalone Helpdesk", "HR Spreadsheets", "Isolated Accounting"],
    afterLabel: "One Connected Operating Stack",
    stats: [
      {
        value: "45+",
        label: "Integrated business applications available inside the Zoho One ecosystem.",
        source: "Zoho One Platform Specification",
      },
      {
        value: "70%",
        label: "Of team time lost to manual coordination when departments run on siloed tools.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "Zero",
        label: "Disruption to daily clinical operations during infrastructure modernization.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    painPoints: [
      "You pay for five separate software subscriptions that still don't share customer data.",
      "Customer handoffs from sales to delivery to billing break down every time volume grows.",
      "Managing user permissions across disconnected apps creates security and onboarding headaches.",
    ],
    outcomeCards: [
      {
        title: "End-to-End Stack Blueprint",
        detail: "Map Sales, Support, HR, Finance, and Operations onto one coherent Zoho or Salesforce architecture.",
      },
      {
        title: "Seamless Department Handoffs",
        detail: "Trigger service onboarding, project kickoff, and invoicing automatically when deals close.",
      },
      {
        title: "Unified Governance",
        detail: "Centralize user provisioning, role permissions, and cross-department reporting.",
      },
    ],
    architecture: {
      sources: ["Sales & Marketing", "Customer Support", "HR & Payroll", "Finance & Operations"],
      coreHub: "Zoho One / Salesforce Core",
      outputs: ["Cross-Department Automation", "Unified Permissions", "Whole-Business Analytics"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Business Architecture Design",
      description: "Design a unified multi-department operating model before configuring tools.",
      href: "/services/practice/architecture-design",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Sales, Service, HR, Finance, and Operations on one unified platform.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Manufacturing & B2B",
      description: "Connect dealer sales, order operations, finance, and after-sales service.",
      href: "/industries/manufacturing-b2b",
    },
    faqs: standardFaqs("full-stack unification"),
    insights: DEFAULT_INSIGHTS,
  },

  "move-off-spreadsheets": {
    heroHeadline: "Move off spreadsheets and old systems.",
    heroPromise:
      "Bring years of messy customer records into one clean, dependable system without losing any history.",
    beforeItems: ["20+ Excel Files", "Duplicate Contacts", "Broken Legacy DB", "Fear of Data Loss"],
    afterLabel: "Clean, Deduplicated Modern CRM",
    stats: [
      {
        value: "1.8 hrs",
        label: "Spent daily by staff hunting through scattered spreadsheets and legacy folders.",
        source: "McKinsey Global Institute",
      },
      {
        value: "Zero",
        label: "Disruption to ongoing daily operations during our phased modernization rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "60%",
        label: "Faster lookup and matching once fragmented records are unified and indexed.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painPoints: [
      "Critical customer history lives in 15 different Excel sheets on people's laptops.",
      "You've delayed switching to a proper system because moving old data feels too risky.",
      "Duplicate contacts and inconsistent formats make current reports unreliable.",
    ],
    outcomeCards: [
      {
        title: "Clean & Deduplicate First",
        detail: "Normalize phone numbers, emails, owners, and deal histories before anything enters the new system.",
      },
      {
        title: "Reconciled Dry-Run Migration",
        detail: "Test mappings in staging and verify parent-child relationships across accounts, deals, and notes.",
      },
      {
        title: "Adoption-First Cutover",
        detail: "Role-based training and clean layouts ensure teams never revert back to Excel.",
      },
    ],
    architecture: {
      sources: ["Excel / Google Sheets", "Legacy CRMs", "Accounting Exports", "Email Archives"],
      coreHub: "Validated Migration Pipeline",
      outputs: ["Clean Zoho / Salesforce Org", "Preserved Deal History", "Role-Ready Team Views"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Data Migration",
      description: "Deduplication, relational mapping, and dry-run validated cutover.",
      href: "/services/practice/data-migration",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Clean, structured pipelines that replace fragile spreadsheets.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Wealth Management & Financial Services",
      description: "Clean client records with audit trails and role permissions.",
      href: "/industries/wealth-management-financial-services",
    },
    faqs: standardFaqs("data migration and spreadsheet replacement"),
    insights: DEFAULT_INSIGHTS,
  },

  "get-more-from-zoho-salesforce": {
    heroHeadline: "Get more from your Zoho or Salesforce.",
    heroPromise:
      "Turn an underused, cluttered system back into a fast, trusted workspace your team actually uses every day.",
    beforeItems: ["Unused Licenses", "Cluttered Layouts", "Broken Automations", "Low Team Adoption"],
    afterLabel: "Optimized, High-Adoption CRM",
    stats: [
      {
        value: "70%",
        label: "Of sales rep time is still lost to manual admin when CRM workflows aren't optimized.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "+340%",
        label: "Qualified lead growth unlocked by aligning acquisition and CRM workflows on Zoho.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "-28%",
        label: "Reduction in blended cost per lead through clean CRM attribution.",
        source: "BICX Verified Case Study — The Ly International",
      },
    ],
    painPoints: [
      "You already pay for Zoho or Salesforce, but reps still track real deals in WhatsApp or Excel.",
      "Years of ad-hoc fields and broken rules have made the system slow and confusing.",
      "Leadership still cannot pull a trustworthy pipeline or forecast report without manual cleanup.",
    ],
    outcomeCards: [
      {
        title: "Full Org Health Audit",
        detail: "Pinpoint unused modules, conflicting automations, permission gaps, and adoption blockers.",
      },
      {
        title: "Simplify Rep UX",
        detail: "Declutter page layouts, automate data entry, and build role-specific views teams want to use.",
      },
      {
        title: "Unlock Advanced Capabilities",
        detail: "Turn on Blueprints, Cadences, Analytics, and native integrations you already pay for.",
      },
    ],
    architecture: {
      sources: ["Existing Zoho / Salesforce Org", "Rep Friction Points", "Disconnected Add-ons"],
      coreHub: "BICX Optimization & Governance Sprint",
      outputs: ["Decluttered Rep Views", "Repaired Automations", "Trusted Executive Reports"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Managed Optimization Services",
      description: "Ongoing CX Architect cadence, cleanup, and continuous enablement.",
      href: "/services/managed-optimization-services",
    },
    relatedPlatform: {
      title: "Salesforce Consulting",
      description: "Expert Sales Cloud, Service Cloud, and Flow optimization.",
      href: "/platforms/salesforce",
    },
    relatedIndustry: {
      title: "Education",
      description: "High-adoption admissions and counseling CRM workflows.",
      href: "/industries/education",
    },
    faqs: standardFaqs("Zoho or Salesforce optimization"),
    insights: DEFAULT_INSIGHTS,
  },

  /* ============================================================================
     BY INDUSTRY (8 PAGES)
     ============================================================================ */
  education: {
    heroHeadline: "Education",
    heroPromise:
      "Capture every student enquiry from ads, portals, and WhatsApp and guide them cleanly from counselling to admission.",
    beforeItems: ["Portal CSVs", "Counselor Spreadsheets", "Missed Parent Calls", "Blind Ad Spend"],
    afterLabel: "One Admissions & Counselling CRM",
    stats: [
      {
        value: "+340%",
        label: "Increase in qualified international student leads after connecting funnels to Zoho CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "60%",
        label: "Faster course-matching time for prospective students via guided discovery.",
        source: "BICX Verified Case Study — Course Proxy",
      },
      {
        value: "2.8x",
        label: "Higher student engagement with automated WhatsApp counselling workflows.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    subSegments: ["Schools", "Colleges", "Universities", "Training Institutes", "EdTech Platforms"],
    painPoints: [
      "Student enquiries from Shiksha, Collegedunia, ads, and walk-ins sit in separate spreadsheets.",
      "Counselors spend hours chasing cold leads while high-intent applicants wait for a callback.",
      "Leadership has no live view of campus-wise or program-wise conversion rates.",
    ],
    outcomeCards: [
      {
        title: "Unified Enquiry Capture",
        detail: "Ingest leads automatically from website forms, education portals, WhatsApp, and telephony.",
      },
      {
        title: "Counselor Routing & Cadences",
        detail: "Auto-assign by campus, program, or region with automated WhatsApp and call follow-up reminders.",
      },
      {
        title: "Admissions Funnel Visibility",
        detail: "Track enquiry-to-counselling-to-enrolment conversion and true ROAS per campaign.",
      },
    ],
    industryJourney: ["Enquiry", "Counselling", "Application", "Admission", "Alumni"],
    architecture: {
      sources: ["Education Portals", "Meta & Google Ads", "WhatsApp & IVR", "Campus Walk-ins"],
      coreHub: "Zoho CRM / Bigin Admissions",
      outputs: ["Campus Counselors", "Application & Fee Status", "Admissions Leadership Dashboard"],
    },
    dataProtectionNote:
      "Student, guardian, and applicant records are governed with strict counselor-level access permissions and encrypted document storage.",
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "System Implementation",
      description: "Custom admissions pipelines, counselor routing, and campus dashboards.",
      href: "/services/practice/system-implementation",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Admissions CRM built for multi-campus counselling teams.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Stop Losing Leads",
      description: "Capture every inbound enquiry automatically and route in seconds.",
      href: "/solutions/stop-losing-leads",
    },
    faqs: standardFaqs("Education admissions CRM"),
    insights: DEFAULT_INSIGHTS,
  },

  healthcare: {
    heroHeadline: "Healthcare",
    heroPromise:
      "Connect patient enquiries, appointment scheduling, and diagnostic reporting with zero disruption to clinical care.",
    beforeItems: ["Phone Booking Logs", "Manual Report Emails", "Missed Follow-ups", "Multi-Clinic Silos"],
    afterLabel: "Automated Patient Intake & Reporting",
    stats: [
      {
        value: "Zero",
        label: "Disruption to daily clinical operations during infrastructure modernization.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "100%",
        label: "Encrypted diagnostic report distribution automated across clinical workflows.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "7x",
        label: "Higher likelihood of converting inbound enquiries when responded to within an hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
    ],
    subSegments: ["Hospitals", "Clinics", "Diagnostic Centres", "Specialty Care Networks"],
    painPoints: [
      "Patient enquiries on WhatsApp and phone lines get missed during peak OPD hours.",
      "Front-desk teams manually send appointment reminders and diagnostic reports one by one.",
      "Multi-location clinics lack a unified view of appointment volume and turnaround times.",
    ],
    outcomeCards: [
      {
        title: "Centralized Patient Intake",
        detail: "Capture bookings from web, WhatsApp, and telephony into one organized scheduling queue.",
      },
      {
        title: "Encrypted Report & Reminder Flow",
        detail: "Automate pre-visit instructions, appointment confirmations, and secure report delivery.",
      },
      {
        title: "Multi-Center Telemetry",
        detail: "Monitor center-wise appointments, diagnostic turnaround, and patient follow-ups live.",
      },
    ],
    industryJourney: ["Enquiry", "Appointment", "Consultation", "Diagnostics", "Follow-up"],
    architecture: {
      sources: ["Website Booking", "WhatsApp Patient Desk", "Clinic Telephony", "Lab / Diagnostic Systems"],
      coreHub: "Patient CRM & Secure Automation",
      outputs: ["Front-Desk Coordinators", "Encrypted Patient Reports", "Center Operations Dashboard"],
    },
    dataProtectionNote:
      "Patient intake, appointment logs, and diagnostic communication workflows follow strict role-based access and encrypted transmission standards.",
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Custom Application Development",
      description: "Secure patient portals and encrypted diagnostic reporting pipelines.",
      href: "/services/custom-application-development",
    },
    relatedPlatform: {
      title: "WhatsApp Integration",
      description: "Automated appointment confirmations and secure patient updates.",
      href: "/platforms/whatsapp",
    },
    relatedIndustry: {
      title: "Automate Manual Work",
      description: "Remove manual report distribution and repetitive front-desk admin.",
      href: "/solutions/automate-manual-work",
    },
    faqs: standardFaqs("Healthcare patient & diagnostic workflows"),
    insights: DEFAULT_INSIGHTS,
  },

  "real-estate": {
    heroHeadline: "Real Estate",
    heroPromise:
      "Track every portal lead, site visit, channel partner, and payment milestone in one unified pipeline.",
    beforeItems: ["99acres / MagicBricks CSVs", "Broker Conflicts", "Unlogged Site Visits", "Manual Demand Notes"],
    afterLabel: "Unified Lead, Site-Visit & Booking CRM",
    stats: [
      {
        value: "7x",
        label: "Higher qualification rate when property enquiries receive a response within an hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
      {
        value: "70%",
        label: "Of sales time spent on manual admin when portal leads aren't auto-logged.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "+340%",
        label: "Qualified lead growth achieved by connecting paid acquisition directly to Zoho CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
    ],
    subSegments: ["Residential Developers", "Commercial Real Estate", "Brokerages", "Channel Partner Networks"],
    painPoints: [
      "Portal leads from MagicBricks, 99acres, and Meta ads aren't deduplicated, causing broker disputes.",
      "Site visits are scheduled on WhatsApp with no reliable follow-up or inventory tracking.",
      "Post-booking payment milestones and handover checklists live in separate accounting sheets.",
    ],
    outcomeCards: [
      {
        title: "Deduplicated Portal Capture",
        detail: "Automatically ingest and deduplicate leads across property portals, ads, and channel partners.",
      },
      {
        title: "Site Visit & Inventory Flow",
        detail: "Track scheduled visits, unit availability, and pre-sales follow-ups in real time.",
      },
      {
        title: "Booking-to-Handover Sync",
        detail: "Automate payment milestone reminders, receipts, and post-sales documentation.",
      },
    ],
    industryJourney: ["Enquiry", "Site Visit", "Pipeline", "Booking", "Payments & Handover"],
    architecture: {
      sources: ["Property Portals", "Meta & Google Ads", "Channel Partners", "Walk-in Tablets"],
      coreHub: "Zoho CRM / Salesforce Real Estate",
      outputs: ["Pre-Sales & Site Team", "Unit Inventory Status", "Collections & ROAS Dashboard"],
    },
    dataProtectionNote:
      "Lead source attribution, channel partner boundaries, and buyer KYC records are isolated with role-level visibility rules.",
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Systems Integration",
      description: "Connect property portals, telephony, and booking/accounting systems.",
      href: "/services/crm-integrations",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Multi-project pipelines with channel partner attribution.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Stop Losing Leads",
      description: "Eliminate portal lead leakage and slow site-visit callbacks.",
      href: "/solutions/stop-losing-leads",
    },
    faqs: standardFaqs("Real Estate CRM & site-visit pipelines"),
    insights: DEFAULT_INSIGHTS,
  },

  "manufacturing-b2b": {
    heroHeadline: "Manufacturing & B2B",
    heroPromise:
      "Connect incoming quote requests, dealer orders, live inventory, and after-sales service in one smooth flow.",
    beforeItems: ["Email RFQs", "Delayed Quote Approvals", "Disconnected ERP", "Manual Warranty Logs"],
    afterLabel: "Connected RFQ, Dealer & Service Stack",
    stats: [
      {
        value: "1.8 hrs",
        label: "Lost daily per employee reconciling quotes, dealer orders, and inventory sheets.",
        source: "McKinsey Global Institute",
      },
      {
        value: "70%",
        label: "Of B2B sales time consumed by non-selling quote and order administration.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "Zero",
        label: "Operational disruption during BICX infrastructure modernization rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    subSegments: ["Industrial Manufacturers", "Distributors", "Wholesale Suppliers", "OEM Networks"],
    painPoints: [
      "Quote requests arrive by email and take days to price because approvals sit in silos.",
      "Sales teams cannot see real-time factory stock or dealer credit limits when quoting.",
      "After-sales warranty and service tickets are tracked separately from customer purchase history.",
    ],
    outcomeCards: [
      {
        title: "Fast RFQ & Margin Approvals",
        detail: "Standardize tiered dealer pricing, BOM quoting, and automated discount approvals.",
      },
      {
        title: "CRM-to-ERP Order Sync",
        detail: "Sync won quotes, stock availability, and invoices cleanly with your ERP or Tally/Books.",
      },
      {
        title: "Asset & Warranty Service",
        detail: "Link installed equipment serial numbers directly to support tickets and AMC renewals.",
      },
    ],
    industryJourney: ["Lead", "Dealer / RFQ", "Quotation & Approval", "Order", "After-Sales Service"],
    architecture: {
      sources: ["B2B RFQs & IndiaMART", "Dealer Portals", "Field Sales Reps", "ERP / Inventory"],
      coreHub: "Zoho CRM / Salesforce + ERP Sync",
      outputs: ["Approved Quotations", "Synced Production Orders", "Dealer & AMC Dashboards"],
    },
    dataProtectionNote:
      "Dealer pricing tiers, BOM/quote approvals, and ERP order syncs run over authenticated APIs with full audit logging.",
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Systems Integration",
      description: "Two-way integration between CRM, dealer portals, and ERP/accounting.",
      href: "/services/crm-integrations",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Unite CRM, Books/Inventory, and Desk for B2B manufacturing.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Connect Scattered Tools",
      description: "Bridge sales quoting, inventory, and service without CSV exports.",
      href: "/solutions/connect-scattered-tools",
    },
    faqs: standardFaqs("Manufacturing & B2B CRM/ERP integration"),
    insights: DEFAULT_INSIGHTS,
  },

  "professional-services": {
    heroHeadline: "Professional Services",
    heroPromise:
      "Connect proposals, client onboarding, project delivery, and retainer billing without manual handoffs.",
    beforeItems: ["Static Word Proposals", "Lost Onboarding Context", "Unbilled Scope Creep", "Manual Retainers"],
    afterLabel: "Pipeline-to-Delivery-to-Billing Flow",
    stats: [
      {
        value: "70%",
        label: "Of client-facing time is eroded by manual admin and fragmented project updates.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "1.8 hrs",
        label: "Spent daily hunting across emails and folders for client briefs and files.",
        source: "McKinsey Global Institute",
      },
      {
        value: "60%",
        label: "Faster matching and intake turnaround through structured digital workflows.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    subSegments: ["Consultancies", "Legal & Advisory Firms", "Accounting Practices", "Digital Agencies"],
    painPoints: [
      "When a deal closes, the delivery team has to ask the client the same questions sales already asked.",
      "Project milestones and retainer renewals aren't linked to invoicing, causing billing delays.",
      "Partners lack a single view of utilization, pipeline, and client profitability.",
    ],
    outcomeCards: [
      {
        title: "Seamless Won-to-Delivery",
        detail: "Approved proposals automatically create delivery projects, checklists, and client folders.",
      },
      {
        title: "Milestone & Retainer Billing",
        detail: "Sync project sign-offs directly to Zoho Books or invoicing for faster collections.",
      },
      {
        title: "Partner Relationship View",
        detail: "See every email, meeting, deliverable, and invoice on one unified client timeline.",
      },
    ],
    industryJourney: ["Enquiry", "Proposal", "Onboarding", "Delivery", "Retainer Billing"],
    architecture: {
      sources: ["Inbound Briefs", "Proposals & SOWs", "Time & Milestones", "Client Portals"],
      coreHub: "Zoho One / CRM + Projects + Books",
      outputs: ["Automated Onboarding", "Milestone Invoicing", "Partner Profitability View"],
    },
    dataProtectionNote:
      "Client engagement files, NDAs, and billing records are segmented by partner and project permissions.",
    relatedCaseStudySlug: "course-proxy",
    relatedService: {
      title: "Business Process Automation",
      description: "Automate proposal-to-project handoffs and milestone billing.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "CRM, Projects, Sign, and Books working together natively.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "See Your Whole Business in One View",
      description: "Unify pipeline, delivery capacity, and receivables in one view.",
      href: "/solutions/whole-business-one-view",
    },
    faqs: standardFaqs("Professional Services delivery & billing"),
    insights: DEFAULT_INSIGHTS,
  },

  "wealth-management-financial-services": {
    heroHeadline: "Wealth Management & Financial Services",
    heroPromise:
      "Run compliant client onboarding, KYC tracking, and advisory follow-ups with complete audit trails.",
    beforeItems: ["Scattered KYC Docs", "Missed Review Dates", "Unlogged Advisor Calls", "Audit Gaps"],
    afterLabel: "Compliant Advisory & KYC Pipeline",
    stats: [
      {
        value: "100%",
        label: "Encrypted document and report distribution achieved in regulated client workflows.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "Zero",
        label: "Operational disruption during BICX system transitions.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "7x",
        label: "Higher prospect conversion when advisory enquiries are contacted within one hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
    ],
    subSegments: ["Wealth Advisors", "NBFCs", "Insurance & Broking", "Financial Planners"],
    painPoints: [
      "Client KYC documents and onboarding checklists are scattered across emails and WhatsApp.",
      "Relationship managers miss scheduled portfolio review cadences as client books grow.",
      "Leadership needs strict access controls and clear audit logs across every client interaction.",
    ],
    outcomeCards: [
      {
        title: "Structured KYC & Onboarding",
        detail: "Guide advisors through compliant document collection and verification stages.",
      },
      {
        title: "Automated Review Cadences",
        detail: "Schedule quarterly portfolio reviews and renewal alerts automatically.",
      },
      {
        title: "Role-Governed Audit Trails",
        detail: "Restrict client visibility by advisor/branch with immutable activity logging.",
      },
    ],
    industryJourney: ["Lead", "KYC & Onboarding", "Advisory", "Portfolio Review", "Compliance Log"],
    architecture: {
      sources: ["Referral & Web Leads", "KYC Document Uploads", "Advisor Meetings", "Review Schedules"],
      coreHub: "Zoho Bigin / CRM / Salesforce",
      outputs: ["Advisor Action Queue", "Compliance Audit Trail", "AUM & Retention Cockpit"],
    },
    dataProtectionNote:
      "Financial and KYC workflows enforce strict role-based permissions, immutable audit trails, and encrypted data-at-rest policies.",
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Business Architecture Design",
      description: "Design role-governed, audit-ready financial advisory workflows.",
      href: "/services/practice/architecture-design",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Clean, disciplined pipelines tailored for advisory teams.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Move Off Spreadsheets",
      description: "Migrate client books cleanly with zero history lost.",
      href: "/solutions/move-off-spreadsheets",
    },
    faqs: standardFaqs("Wealth Management CRM & compliance"),
    insights: DEFAULT_INSIGHTS,
  },

  "veterinary-pet-care": {
    heroHeadline: "Veterinary & Pet Care",
    heroPromise:
      "Connect pet-parent bookings, vaccination reminders, and multi-clinic billing into one caring experience.",
    beforeItems: ["Paper Vaccination Cards", "Missed Follow-ups", "Phone Queue Chaos", "Clinic Silos"],
    afterLabel: "Connected Pet-Parent & Clinic CRM",
    stats: [
      {
        value: "Zero",
        label: "Disruption to daily clinical care during BICX modernization rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "2.8x",
        label: "Higher engagement using automated WhatsApp guidance and reminders.",
        source: "BICX Verified Case Study — Course Proxy",
      },
      {
        value: "7x",
        label: "Higher booking conversion when inbound enquiries are answered within the hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
    ],
    subSegments: ["Veterinary Hospitals", "Pet Clinics", "Grooming & Boarding", "Multi-Branch Pet Care"],
    painPoints: [
      "Pet parents forget upcoming vaccination or grooming dates without automated WhatsApp nudges.",
      "Front-desk staff juggle phone calls, walk-ins, and boarding bookings on separate registers.",
      "Multi-branch owners cannot see repeat visit rates or clinic performance in one place.",
    ],
    outcomeCards: [
      {
        title: "Unified Appointment Intake",
        detail: "Capture clinic, grooming, and boarding bookings from web, WhatsApp, and phone in one view.",
      },
      {
        title: "Automated Vaccination & Care Reminders",
        detail: "Send timely WhatsApp reminders for boosters, deworming, and annual checkups.",
      },
      {
        title: "Pet-Parent & Branch History",
        detail: "Keep pet profiles, visit notes, and invoices accessible across every branch.",
      },
    ],
    industryJourney: ["Enquiry", "Appointment", "Consultation", "Vaccination Plan", "Renewal"],
    architecture: {
      sources: ["Website & Google Maps", "WhatsApp Pet Desk", "Clinic Front Desk", "Billing System"],
      coreHub: "Zoho CRM / Bigin + WhatsApp",
      outputs: ["Clinic Schedule", "Automated Care Reminders", "Branch Retention View"],
    },
    dataProtectionNote:
      "Pet-parent contact details, medical histories, and clinic billing records are protected under centralized role permissions.",
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Business Process Automation",
      description: "Automated appointment confirmations and recurring care reminders.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "WhatsApp Integration",
      description: "Friendly, automated pet-care reminders logged to every profile.",
      href: "/platforms/whatsapp",
    },
    relatedIndustry: {
      title: "Follow Up Faster",
      description: "Turn one-time clinic visits into lifelong pet-parent retention.",
      href: "/solutions/follow-up-faster",
    },
    faqs: standardFaqs("Veterinary & Pet Care CRM"),
    insights: DEFAULT_INSIGHTS,
  },

  "other-industries": {
    heroHeadline: "Custom & Emerging Industries",
    heroPromise:
      "Design a tailored CX and operations stack around your exact workflows instead of forcing generic templates.",
    beforeItems: ["Niche Workflows", "Manual Workarounds", "Rigid SaaS Tools", "Fragmented Data"],
    afterLabel: "Tailored Zoho, Salesforce & Custom Stack",
    stats: [
      {
        value: "60%",
        label: "Faster matching and intake turnaround with custom-architected discovery flows.",
        source: "BICX Verified Case Study — Course Proxy",
      },
      {
        value: "Zero",
        label: "Disruption to ongoing daily operations during system transitions.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "45+",
        label: "Modular Zoho One applications available to compose around niche workflows.",
        source: "Zoho One Platform Specification",
      },
    ],
    subSegments: ["Logistics & Supply Chain", "SaaS & Technology", "Retail & D2C", "Hospitality"],
    painPoints: [
      "Off-the-shelf software templates don't match how your operations actually deliver value.",
      "Your team relies on custom spreadsheets because standard software lacks key steps.",
      "You need custom customer portals connected cleanly with your sales and billing tools.",
    ],
    outcomeCards: [
      {
        title: "First-Principles Discovery",
        detail: "We map your actual revenue and delivery workflows before recommending any software.",
      },
      {
        title: "Right-Sized Platform Mix",
        detail: "Combine Zoho, Salesforce, and custom Next.js/Node.js apps where each fits best.",
      },
      {
        title: "Built to Evolve",
        detail: "Clean data models and documented APIs let your stack grow as your model scales.",
      },
    ],
    industryJourney: ["Capture", "Qualify", "Deliver", "Bill", "Retain"],
    architecture: {
      sources: ["Custom Portals", "Web & Ad Channels", "Partner APIs", "Operations Inputs"],
      coreHub: "Tailored CRM + Custom Stack",
      outputs: ["Team Workflows", "Automated Billing", "Executive KPI Dashboard"],
    },
    dataProtectionNote:
      "Every custom architecture embeds role-based access control, API authentication, and clean data-governance boundaries.",
    relatedCaseStudySlug: "course-proxy",
    relatedService: {
      title: "Custom Application Development",
      description: "Modern web portals and custom integrations synced to your CRM.",
      href: "/services/custom-application-development",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Flexible operating suite customizable for specialized industries.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Connect Scattered Tools",
      description: "Unify custom portals, CRM, and back-office billing.",
      href: "/solutions/connect-scattered-tools",
    },
    faqs: standardFaqs("custom industry architecture"),
    insights: DEFAULT_INSIGHTS,
  },

  /* ============================================================================
     BY ROLE (7 PAGES)
     ============================================================================ */
  "founder-business-owner": {
    heroHeadline: "For Founders & Business Owners",
    heroPromise:
      "Step out of daily firefighting with one connected operating stack and live visibility across every department.",
    measuredOn: ["Revenue Growth", "Operating Margin", "Cashflow & Receivables", "Scalable Execution"],
    beforeItems: ["Founder Bottlenecks", "5 Weekly Excels", "Blind Departmental Handoffs", "Tool Sprawl"],
    afterLabel: "Founder Command View & Governed Ops",
    stats: [
      {
        value: "1.8 hrs",
        label: "Lost daily across teams searching for scattered updates and spreadsheets.",
        source: "McKinsey Global Institute",
      },
      {
        value: "+340%",
        label: "Qualified lead growth achieved through unified funnel-to-CRM architecture.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "Zero",
        label: "Disruption to daily operations during BICX modernization rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    painPoints: [
      "You only find out about dropped leads or delayed deliveries after a customer complains.",
      "Every department runs on its own spreadsheet, forcing you to chase updates manually.",
      "You want the business to scale without every escalation landing back on your desk.",
    ],
    outcomeCards: [
      {
        title: "One Operating Backbone",
        detail: "Connect lead capture, sales, delivery, HR, and finance onto one governed system.",
      },
      {
        title: "Accountability Without Micromanaging",
        detail: "Clear ownership, automated SLA escalations, and standardized handoffs across teams.",
      },
      {
        title: "Live Executive Visibility",
        detail: "See pipeline health, collections, and team performance without waiting for Friday reports.",
      },
    ],
    roleDeliverable: {
      title: "Founder Command Dashboard",
      description:
        "A single live executive cockpit consolidating revenue pipeline, marketing ROAS, delivery SLAs, and AR collections.",
      metrics: ["Live Revenue Pipeline", "Channel ROAS & CAC", "SLA Breach Alerts", "Cashflow & AR Aging"],
    },
    architecture: {
      sources: ["Sales & Marketing", "Service & Delivery", "HR & Operations", "Finance & Billing"],
      coreHub: "Unified Zoho / Salesforce Stack",
      outputs: ["Founder Command Cockpit", "Departmental Accountability", "Automated Exception Alerts"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Business Architecture Design",
      description: "Design your end-to-end operating blueprint before scaling headcount.",
      href: "/services/practice/architecture-design",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Run your entire company on one connected platform.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Professional Services",
      description: "Unified pipeline, delivery, and retainer visibility.",
      href: "/industries/professional-services",
    },
    faqs: standardFaqs("Founder & Executive architecture"),
    insights: DEFAULT_INSIGHTS,
  },

  "sales-head": {
    heroHeadline: "For Sales Heads",
    heroPromise:
      "Give your reps a zero-friction pipeline where every call, WhatsApp, and follow-up logs automatically.",
    measuredOn: ["Pipeline Velocity", "Win Rate", "Speed-to-Lead", "Forecast Accuracy"],
    beforeItems: ["Unlogged Rep Calls", "Stale Deal Stages", "Slow First Response", "Guesswork Forecasts"],
    afterLabel: "High-Adoption Sales Pipeline & Forecast",
    stats: [
      {
        value: "7x",
        label: "Higher lead qualification when reps respond within one hour.",
        source: "Harvard Business Review — The Short Life of Online Sales Leads",
      },
      {
        value: "70%",
        label: "Of sales rep time is consumed by manual CRM data entry and admin.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "+340%",
        label: "Qualified lead scale delivered with automated Zoho CRM routing.",
        source: "BICX Verified Case Study — The Ly International",
      },
    ],
    painPoints: [
      "Reps hate updating deal trackers manually, so your pipeline stages are always out of date.",
      "Hot inbound leads wait too long for a first call while reps work old spreadsheets.",
      "Weekly forecast meetings turn into status-chasing instead of deal coaching.",
    ],
    outcomeCards: [
      {
        title: "Zero-Friction Activity Capture",
        detail: "Auto-log calls, WhatsApp chats, and emails onto deal timelines so reps sell more.",
      },
      {
        title: "Instant Routing & SLA Guardrails",
        detail: "Assign leads in seconds and escalate untouched opportunities before they go cold.",
      },
      {
        title: "Trustworthy Stage Blueprints",
        detail: "Standardize qualification criteria so every deal in your forecast is real.",
      },
    ],
    roleDeliverable: {
      title: "Sales Head Conversion & Velocity Cockpit",
      description:
        "Real-time visibility into rep speed-to-lead, stage-by-stage drop-offs, activity leaderboard, and weighted forecast.",
      metrics: ["Speed-to-Lead SLA", "Stage Conversion Funnel", "Rep Activity & Calls", "Weighted Monthly Forecast"],
    },
    architecture: {
      sources: ["Web & Ad Leads", "Cloud Telephony", "WhatsApp Business", "Quote & Proposal Tools"],
      coreHub: "Zoho CRM / Salesforce Sales Cloud",
      outputs: ["Sales Head Cockpit", "Rep Daily Action Queue", "Automated Deal Escalations"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "System Implementation",
      description: "High-adoption CRM pipelines, blueprints, and telephony sync.",
      href: "/services/practice/system-implementation",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Fast, rep-friendly sales pipelines with native telephony and WhatsApp.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Real Estate",
      description: "High-velocity pre-sales, site visits, and booking pipelines.",
      href: "/industries/real-estate",
    },
    faqs: standardFaqs("Sales Head CRM & forecasting"),
    insights: DEFAULT_INSIGHTS,
  },

  "operations-head": {
    heroHeadline: "For Operations Heads",
    heroPromise:
      "Eliminate manual handoffs, broken spreadsheets, and hidden bottlenecks from deal-won to delivery.",
    measuredOn: ["Turnaround Time", "SLA Adherence", "Handoff Accuracy", "Process Efficiency"],
    beforeItems: ["Broken Sales-to-Ops Handoffs", "Manual Checklists", "Delayed Escalations", "Tool Silos"],
    afterLabel: "Automated Cross-Team Operations Flow",
    stats: [
      {
        value: "Zero",
        label: "Disruption to daily clinical operations during BICX modernization.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "60%",
        label: "Faster matching and workflow turnaround through automated routing.",
        source: "BICX Verified Case Study — Course Proxy",
      },
      {
        value: "1.8 hrs",
        label: "Lost daily per team member hunting for scattered operational updates.",
        source: "McKinsey Global Institute",
      },
    ],
    painPoints: [
      "Sales closes a deal and sends a messy email or WhatsApp message to operations to start delivery.",
      "You discover delivery bottlenecks only after a customer deadline has already been missed.",
      "Ops staff spend hours re-entering order details between sales, project tools, and billing.",
    ],
    outcomeCards: [
      {
        title: "Automated Won-to-Delivery",
        detail: "Closed deals automatically spin up onboarding tasks, resource assignments, and client portals.",
      },
      {
        title: "Proactive SLA Exception Alerts",
        detail: "Spot stalled tasks and overdue milestones early before customers feel the delay.",
      },
      {
        title: "Single Operational Backbone",
        detail: "Connect CRM, inventory/ERP, support, and billing via reliable webhooks.",
      },
    ],
    roleDeliverable: {
      title: "Operations SLA & Bottleneck Monitor",
      description:
        "Live operational dashboard tracking active handoffs, stage turnaround times, overdue SLAs, and team workload.",
      metrics: ["Stage Turnaround Time", "SLA Breach Queue", "Active Delivery Load", "Handoff Error Logs"],
    },
    architecture: {
      sources: ["Closed CRM Deals", "Client Onboarding Forms", "ERP / Inventory", "Support Queues"],
      coreHub: "Zoho Flow / Projects / Custom Ops",
      outputs: ["Operations Command View", "Automated Task Routing", "Exception Alerts"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Business Process Automation",
      description: "Automate cross-department handoffs and SLA monitoring.",
      href: "/services/business-process-automation",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Connect CRM, Projects, Inventory, and Desk seamlessly.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Healthcare",
      description: "Zero-disruption clinical intake and automated reporting.",
      href: "/industries/healthcare",
    },
    faqs: standardFaqs("Operations workflow automation"),
    insights: DEFAULT_INSIGHTS,
  },

  "customer-service-head": {
    heroHeadline: "For Customer Service Heads",
    heroPromise:
      "Bring email, WhatsApp, chat, and calls into one helpdesk with full customer and billing context.",
    measuredOn: ["First Response Time", "Resolution SLA", "CSAT / Retention", "Ticket Backlog"],
    beforeItems: ["Shared Gmail Chaos", "Unlogged WhatsApp Support", "Zero Deal Context", "Missed SLAs"],
    afterLabel: "Omnichannel Helpdesk + Customer 360",
    stats: [
      {
        value: "1.8 hrs",
        label: "Wasted daily by agents switching tabs to find customer order or billing history.",
        source: "McKinsey Global Institute",
      },
      {
        value: "100%",
        label: "Automated encrypted delivery replacing manual distribution bottlenecks.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "2.8x",
        label: "Higher engagement with structured WhatsApp workflows.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painPoints: [
      "Support requests land in shared inboxes and personal WhatsApps with no clear ownership.",
      "Agents have to ask sales or finance for basic order or invoice details before replying.",
      "Managers lack clear visibility into overdue replies and recurring product issues.",
    ],
    outcomeCards: [
      {
        title: "Omnichannel Ticket Routing",
        detail: "Capture email, WhatsApp, web forms, and calls into prioritized, SLA-tracked queues.",
      },
      {
        title: "360° Account Context",
        detail: "Display CRM deals, invoices, and past tickets right inside the support agent's screen.",
      },
      {
        title: "Self-Service & Escalations",
        detail: "Deflect repeat questions with knowledge bases and automate SLA breach alerts.",
      },
    ],
    roleDeliverable: {
      title: "Service Head SLA & CSAT Dashboard",
      description:
        "Live view of open ticket backlog, first-response compliance, agent resolution times, and top issue categories.",
      metrics: ["First-Response SLA %", "Resolution Time", "Backlog by Priority", "CSAT & Repeat Issues"],
    },
    architecture: {
      sources: ["Support Email", "WhatsApp Support", "Web Portal / Chat", "Cloud Telephony"],
      coreHub: "Zoho Desk / Salesforce Service Cloud",
      outputs: ["Service Head SLA Dashboard", "Agent 360° Workspace", "Automated Escalations"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Systems Integration",
      description: "Connect your helpdesk directly with CRM deals and billing.",
      href: "/services/crm-integrations",
    },
    relatedPlatform: {
      title: "WhatsApp Integration",
      description: "Turn WhatsApp support into tracked, SLA-governed tickets.",
      href: "/platforms/whatsapp",
    },
    relatedIndustry: {
      title: "Manufacturing & B2B",
      description: "Asset-linked after-sales service and warranty ticketing.",
      href: "/industries/manufacturing-b2b",
    },
    faqs: standardFaqs("Customer Service & Helpdesk"),
    insights: DEFAULT_INSIGHTS,
  },

  "hr-head": {
    heroHeadline: "For HR Heads",
    heroPromise:
      "Automate employee onboarding, attendance-to-payroll sync, and self-service without chasing spreadsheets.",
    measuredOn: ["Onboarding Speed", "Payroll Accuracy", "Employee Experience", "Compliance Readiness"],
    beforeItems: ["Manual Onboarding Emails", "Attendance CSVs", "Scattered Leave Sheets", "Payslip Queries"],
    afterLabel: "Connected HR, Attendance & Payroll",
    stats: [
      {
        value: "45+",
        label: "Connected apps in Zoho One including People, Payroll, and Recruit.",
        source: "Zoho One Platform Specification",
      },
      {
        value: "1.8 hrs",
        label: "Lost daily across teams searching for policies, leave records, and documents.",
        source: "McKinsey Global Institute",
      },
      {
        value: "Zero",
        label: "Operational disruption during BICX system rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    painPoints: [
      "New-hire onboarding requires manual email chains across HR, IT, and department heads.",
      "Month-end payroll means manually reconciling biometric logs and leave spreadsheets.",
      "Employees ping HR constantly for payslips, leave balances, and policy documents.",
    ],
    outcomeCards: [
      {
        title: "Checklist-Driven Onboarding",
        detail: "Automate offer letters, document collection, IT provisioning, and offboarding tasks.",
      },
      {
        title: "Attendance-to-Payroll Sync",
        detail: "Connect leave approvals and biometric attendance directly to compliant payroll runs.",
      },
      {
        title: "Employee Self-Service Portal",
        detail: "Give staff instant access to payslips, leave requests, and tax declarations.",
      },
    ],
    roleDeliverable: {
      title: "HR People & Payroll Operations View",
      description:
        "Centralized view of onboarding completion, attendance exceptions, leave balances, and headcount metrics.",
      metrics: ["Onboarding Checklist %", "Attendance & Leave Sync", "Headcount & Attrition", "Payroll Readiness"],
    },
    architecture: {
      sources: ["Hiring / Offer Acceptance", "Biometric / Attendance", "Leave Requests", "IT Asset Logs"],
      coreHub: "Zoho People & Zoho Payroll",
      outputs: ["HR Operations View", "Employee Self-Service", "Finance Payroll Sync"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "System Implementation",
      description: "Configure Zoho People, Payroll, and automated onboarding flows.",
      href: "/services/practice/system-implementation",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Run HR, Payroll, and Finance on one unified employee directory.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Professional Services",
      description: "Track utilization, onboarding, and team capacity cleanly.",
      href: "/industries/professional-services",
    },
    faqs: standardFaqs("HR & Payroll automation"),
    insights: DEFAULT_INSIGHTS,
  },

  "finance-head": {
    heroHeadline: "For Finance Heads",
    heroPromise:
      "Connect approved quotes, automated invoicing, payment gateways, and receivables into one reconciled view.",
    beforeItems: ["Manual Invoice Entry", "Unreconciled Gateways", "Delayed AR Follow-ups", "Sales-Finance Gap"],
    afterLabel: "Automated Quote-to-Cash & AR Sync",
    measuredOn: ["DSO & Collections", "Reconciliation Accuracy", "Quote-to-Invoice Speed", "Audit Readiness"],
    stats: [
      {
        value: "1.8 hrs",
        label: "Lost daily reconciling disconnected sales orders, payments, and ledgers.",
        source: "McKinsey Global Institute",
      },
      {
        value: "70%",
        label: "Of team time spent on manual admin when quote-to-cash isn't automated.",
        source: "Salesforce — State of Sales Report",
      },
      {
        value: "100%",
        label: "Automated encrypted document distribution in BICX production rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
    ],
    painPoints: [
      "Finance re-types closed sales deals into accounting software manually, risking billing errors.",
      "Payment gateway settlements take hours of manual matching against open invoices.",
      "Collections follow-ups happen ad-hoc instead of on an automated overdue schedule.",
    ],
    outcomeCards: [
      {
        title: "Automated Quote-to-Cash",
        detail: "Convert approved CRM deals into compliant invoices and payment links automatically.",
      },
      {
        title: "Gateway & ERP Reconciliation",
        detail: "Sync Razorpay, Stripe, Zoho Books, and ERP/Tally via reliable webhooks.",
      },
      {
        title: "AR Aging & Reminder Cadences",
        detail: "Automate polite overdue payment reminders and surface live cashflow projections.",
      },
    ],
    roleDeliverable: {
      title: "Finance Head Quote-to-Cash & AR Cockpit",
      description:
        "Live visibility into billed vs. collected revenue, AR aging buckets, upcoming renewals, and gateway reconciliation.",
      metrics: ["AR Aging Buckets", "DSO & Collection Rate", "Quote-to-Invoice Lag", "Reconciled Gateway Sync"],
    },
    architecture: {
      sources: ["Approved CRM Quotes", "Razorpay / Stripe", "Bank / ERP Exports", "Renewal Milestones"],
      coreHub: "Zoho Books / ERP + CRM Sync",
      outputs: ["Finance AR Cockpit", "Automated Payment Nudges", "Audit-Ready Ledgers"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Systems Integration",
      description: "Two-way sync between CRM, payment gateways, and accounting.",
      href: "/services/crm-integrations",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Native CRM-to-Books quote-to-cash with automated reconciliation.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Wealth Management & Financial Services",
      description: "Audit-ready client billing and compliant workflows.",
      href: "/industries/wealth-management-financial-services",
    },
    faqs: standardFaqs("Finance quote-to-cash & integration"),
    insights: DEFAULT_INSIGHTS,
  },

  "marketing-head": {
    heroHeadline: "For Marketing Heads",
    heroPromise:
      "Prove which campaigns actually drive closed revenue by tracking every enquiry from ad click to sale.",
    measuredOn: ["Lead Quality", "CAC & ROAS", "Campaign Attribution", "MQL-to-SQL Conversion"],
    beforeItems: ["Ad Clicks Without Sales Data", "Lost UTM Parameters", "Slow Sales Follow-up", "Blind Budget Spend"],
    afterLabel: "Closed-Loop Ad-to-Revenue Attribution",
    stats: [
      {
        value: "+340%",
        label: "Qualified leads achieved by connecting localized funnels directly to Zoho CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "3.2x",
        label: "Return on ad spend (ROAS) tracked end-to-end in Zoho CRM.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "-28%",
        label: "Reduction in blended cost per lead via attribution-led optimization.",
        source: "BICX Verified Case Study — The Ly International",
      },
    ],
    painPoints: [
      "Ad platforms report clicks and form fills, but you can't see which campaigns actually closed deals.",
      "Marketing sends leads to sales, only for half of them to sit uncalled or marked 'junk' without context.",
      "Campaign source, ad set, and keyword details get lost before reaching your sales team.",
    ],
    outcomeCards: [
      {
        title: "Full UTM & Source Capture",
        detail: "Preserve campaign, ad set, keyword, and landing page on every inbound CRM lead.",
      },
      {
        title: "Lead Scoring & Nurture",
        detail: "Route high-intent leads straight to sales and nurture early-stage enquiries automatically.",
      },
      {
        title: "Channel-to-Revenue Dashboards",
        detail: "Compare CAC, pipeline velocity, and true ROAS across Meta, Google, and organic channels.",
      },
    ],
    roleDeliverable: {
      title: "Marketing Head Attribution & ROAS View",
      description:
        "Closed-loop dashboard connecting ad spend, lead quality, sales-accepted pipeline, and closed-won revenue by channel.",
      metrics: ["Closed-Won by Campaign", "True Channel ROAS", "MQL-to-SQL Acceptance", "Blended Cost Per Lead"],
    },
    architecture: {
      sources: ["Meta & Google Ads", "Next.js Landing Pages", "UTM & Webhook Capture", "WhatsApp Campaigns"],
      coreHub: "Zoho CRM / Salesforce Attribution",
      outputs: ["Marketing ROAS Cockpit", "Sales-Ready Lead Routing", "Automated Nurture Flows"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Analytics & Business Intelligence",
      description: "Closed-loop marketing attribution and ROAS dashboards.",
      href: "/services/analytics-business-intelligence",
    },
    relatedPlatform: {
      title: "Website & Forms",
      description: "Capture hidden UTMs and conversion telemetry into CRM.",
      href: "/platforms/website-forms",
    },
    relatedIndustry: {
      title: "Education",
      description: "High-volume multi-channel acquisition and attribution.",
      href: "/industries/education",
    },
    faqs: standardFaqs("Marketing attribution & CRM"),
    insights: DEFAULT_INSIGHTS,
  },

  /* ============================================================================
     BY STAGE (2 PAGES)
     ============================================================================ */
  "were-firefighting": {
    heroHeadline: "We're firefighting: fix our foundation.",
    heroPromise:
      "Stop daily operational leaks in lead capture, follow-ups, and spreadsheets with practical, quick-win fixes.",
    beforeItems: ["Dropped Enquiries", "Messy Spreadsheets", "Manual Follow-ups", "Broken Handoffs"],
    afterLabel: "Stabilized, Trusted Core Foundation",
    stats: [
      {
        value: "71%",
        label: "Of inbound leads go unworked when teams lack a governed capture foundation.",
        source: "Harvard Business Review — Lead Response Audit",
      },
      {
        value: "Zero",
        label: "Disruption to ongoing daily operations during BICX stabilization rollouts.",
        source: "BICX Verified Case Study — GT Diagnostics",
      },
      {
        value: "60%",
        label: "Faster matching and response turnaround once core workflows are structured.",
        source: "BICX Verified Case Study — Course Proxy",
      },
    ],
    painHeading: "We're firefighting every day.",
    painPoints: [
      "Every day feels reactive: chasing lost enquiries, fixing broken sheets, and putting out customer fires.",
      "Your team doesn't trust your current tools or reports, so everyone keeps side spreadsheets.",
      "You need immediate relief without shutting down operations for a long overhaul.",
    ],
    outcomeCards: [
      {
        title: "Triage the Biggest Leaks",
        detail: "Audit lead capture, follow-up delays, and data silos to fix the highest-impact gaps first.",
      },
      {
        title: "Clean & Simplify the Stack",
        detail: "Deduplicate messy records, retire redundant tools, and simplify rep screens.",
      },
      {
        title: "Restore Team Trust Fast",
        detail: "Launch practical, high-adoption workflows that save your team hours every week.",
      },
    ],
    stagePhases: [
      {
        phase: "Phase 1 · Triage & Quick Wins",
        title: "Stop Lead & Follow-up Leaks",
        detail: "Connect inbound channels to one clean pipeline and turn on instant assignment and reminders.",
      },
      {
        phase: "Phase 2 · Data & Workflow Cleanup",
        title: "Consolidate Spreadsheets",
        detail: "Deduplicate customer records, simplify CRM layouts, and automate repetitive handoffs.",
      },
      {
        phase: "Phase 3 · Visibility & Rhythm",
        title: "Stabilize Reporting",
        detail: "Roll out live team and manager dashboards so firefighting turns into predictable execution.",
      },
    ],
    architecture: {
      sources: ["Scattered Lead Channels", "Side Spreadsheets", "Disconnected Inboxes"],
      coreHub: "Stabilized CRM Foundation",
      outputs: ["Zero Dropped Leads", "Clean Customer Records", "Daily Action Queues"],
    },
    relatedCaseStudySlug: "gt-diagnostics",
    relatedService: {
      title: "Business Model & Systems Discovery",
      description: "Rapid audit to pinpoint and prioritize your highest-impact operational leaks.",
      href: "/services/practice/systems-discovery",
    },
    relatedPlatform: {
      title: "Zoho CRM & Bigin",
      description: "Fast, clean foundation to replace reactive spreadsheets.",
      href: "/platforms/zoho-crm-bigin",
    },
    relatedIndustry: {
      title: "Healthcare",
      description: "Modernized patient operations with zero daily disruption.",
      href: "/industries/healthcare",
    },
    faqs: standardFaqs("Foundation stabilization"),
    insights: DEFAULT_INSIGHTS,
  },

  "were-about-to-scale": {
    heroHeadline: "We're about to scale: build it right first.",
    heroPromise:
      "Architect a clean, governed Zoho or Salesforce stack before hiring more reps or doubling ad spend.",
    beforeItems: ["Outgrowing Current Tools", "Hiring New Teams", "Multi-City Expansion", "Need Clean Governance"],
    afterLabel: "Scale-Ready Multi-Department Architecture",
    stats: [
      {
        value: "+340%",
        label: "Qualified lead growth supported cleanly on a governed Zoho CRM architecture.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "3.2x",
        label: "Return on ad spend sustained while scaling across 14 regional funnels.",
        source: "BICX Verified Case Study — The Ly International",
      },
      {
        value: "45+",
        label: "Integrated Zoho One apps ready to activate as new departments come online.",
        source: "Zoho One Platform Specification",
      },
    ],
    painHeading: "We're about to scale.",
    painPoints: [
      "You're about to double sales headcount, open new branches, or scale ad spend—and current tools will crack.",
      "You want to choose between Zoho One, Salesforce, and custom apps objectively before committing.",
      "You don't want to rebuild your systems from scratch a year from now.",
    ],
    outcomeCards: [
      {
        title: "Future-Ready Data Model",
        detail: "Design clean territories, role hierarchies, and canonical IDs built for multi-year growth.",
      },
      {
        title: "Objective Platform Selection",
        detail: "Evaluate Zoho One vs. Salesforce vs. custom components based on TCO and workflow fit.",
      },
      {
        title: "Phased, Governed Rollout",
        detail: "Launch core revenue pipelines first, then expand cleanly into service, HR, and finance.",
      },
    ],
    stagePhases: [
      {
        phase: "Phase 1 · Architecture Blueprint",
        title: "Design Before Configuring",
        detail: "Map territories, permissions, data models, and platform selection for multi-fold growth.",
      },
      {
        phase: "Phase 2 · Core Revenue Stack",
        title: "Launch Sales, Marketing & Billing",
        detail: "Deploy attribution, CRM blueprints, and quote-to-cash with clean governance.",
      },
      {
        phase: "Phase 3 · Cross-Department Expansion",
        title: "Connect Service, HR & BI",
        detail: "Extend the same governed backbone across support, HR, and executive analytics.",
      },
    ],
    architecture: {
      sources: ["Regional Acquisition", "Multi-Branch Teams", "Product / Service Lines"],
      coreHub: "Scale-Ready Zoho / Salesforce Stack",
      outputs: ["Governed Territories", "Automated Handoffs", "Executive Growth Cockpit"],
    },
    relatedCaseStudySlug: "the-ly",
    relatedService: {
      title: "Business Architecture Design",
      description: "Design a scale-ready blueprint before expanding teams or ad spend.",
      href: "/services/practice/architecture-design",
    },
    relatedPlatform: {
      title: "Zoho One",
      description: "Modular operating suite built to expand across departments.",
      href: "/platforms/zoho-one",
    },
    relatedIndustry: {
      title: "Education",
      description: "Multi-corridor acquisition and admissions scaling on Zoho.",
      href: "/industries/education",
    },
    faqs: standardFaqs("Scale-ready architecture"),
    insights: DEFAULT_INSIGHTS,
  },
};

const SOLUTION_VISUALS: Record<
  string,
  {
    heroImage: string;
    outcomeImages: [string, string, string];
    relatedImages: [string, string, string];
  }
> = {
  // By Need (8)
  "stop-losing-leads": {
    heroImage: "/images/thely-banner.jpg",
    outcomeImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/AI-AUTOMATION.webp"],
    relatedImages: ["/images/Intelligent-Automation-for-Modern-Business.webp", "/images/CRM-INTEGRATIONS.webp", "/images/courseproxy-banner.jpg"],
  },
  "follow-up-faster": {
    heroImage: "/images/hero-marketing-team.jpg",
    outcomeImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/AI-AUTOMATION.webp", "/images/DIGITAL-GROWTH.webp"],
    relatedImages: ["/images/Intelligent-Automation-for-Modern-Business.webp", "/images/Connecting-Technology-People-and-Process.webp", "/images/photo-1552664730-d307ca884978.jpg"],
  },
  "automate-manual-work": {
    heroImage: "/images/Intelligent-Automation-for-Modern-Business.webp",
    outcomeImages: ["/images/AI-AUTOMATION.webp", "/images/DIGITAL-TRANSFORMATION.webp", "/images/TECHNOLOGY-ENGINEERING.webp"],
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
  "connect-scattered-tools": {
    heroImage: "/images/CRM-INTEGRATIONS.webp",
    outcomeImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/TECHNOLOGY-ENGINEERING.webp", "/images/Connecting-Technology-People-and-Process.webp"],
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/Digital-Experiences-Built-to-Perform.webp", "/images/photo-1573164713988-8665fc963095.jpg"],
  },
  "whole-business-one-view": {
    heroImage: "/images/BUILT-FOR-BUSINESS-IMPACT.webp",
    outcomeImages: ["/images/INTELLIGENT-BY-DESIGN.webp", "/images/DIGITAL-GROWTH.webp", "/images/MANAGED-TECHNOLOGY.webp"],
    relatedImages: ["/images/Technology-That-Moves-Business-Forward.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/photo-1551836022-d5d88e9218df.jpg"],
  },
  "sales-service-hr-finance-one-stack": {
    heroImage: "/images/Connecting-Technology-People-and-Process.webp",
    outcomeImages: ["/images/BETTER-TOGETHER.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/MANAGED-TECHNOLOGY.webp"],
    relatedImages: ["/images/DIGITAL-TRANSFORMATION.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/photo-1556761175-4b46a572b786.jpg"],
  },
  "move-off-spreadsheets": {
    heroImage: "/images/DIGITAL-TRANSFORMATION.webp",
    outcomeImages: ["/images/TECHNOLOGY-ENGINEERING.webp", "/images/CRM-INTEGRATIONS.webp", "/images/BETTER-TOGETHER.webp"],
    relatedImages: ["/images/MANAGED-TECHNOLOGY.webp", "/images/CRM-INTEGRATIONS.webp", "/images/photo-1553877522-43269d4ea984.jpg"],
  },
  "get-more-from-zoho-salesforce": {
    heroImage: "/images/MANAGED-TECHNOLOGY.webp",
    outcomeImages: ["/images/INTELLIGENT-BY-DESIGN.webp", "/images/Digital-Experiences-Built-to-Perform.webp", "/images/DIGITAL-GROWTH.webp"],
    relatedImages: ["/images/MANAGED-TECHNOLOGY.webp", "/images/CRM-INTEGRATIONS.webp", "/images/thely-banner.jpg"],
  },
  // By Industry (8)
  education: {
    heroImage: "/images/courseproxy-banner.jpg",
    outcomeImages: ["/images/thely-banner.jpg", "/images/CONNECTED-AUTOMATED.webp", "/images/DIGITAL-GROWTH.webp"],
    relatedImages: ["/images/Technology-That-Moves-Business-Forward.webp", "/images/CRM-INTEGRATIONS.webp", "/images/hero-marketing-team.jpg"],
  },
  healthcare: {
    heroImage: "/images/photo-1573496359142-b8d87734a5a2.jpg",
    outcomeImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/AI-AUTOMATION.webp", "/images/MANAGED-TECHNOLOGY.webp"],
    relatedImages: ["/images/Digital-Experiences-Built-to-Perform.webp", "/images/Connecting-Technology-People-and-Process.webp", "/images/Intelligent-Automation-for-Modern-Business.webp"],
  },
  "real-estate": {
    heroImage: "/images/photo-1515187029135-18ee286d815b.jpg",
    outcomeImages: ["/images/CRM-INTEGRATIONS.webp", "/images/DIGITAL-GROWTH.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/CRM-INTEGRATIONS.webp", "/images/thely-banner.jpg"],
  },
  "manufacturing-b2b": {
    heroImage: "/images/photo-1573164713988-8665fc963095.jpg",
    outcomeImages: ["/images/TECHNOLOGY-ENGINEERING.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/MANAGED-TECHNOLOGY.webp"],
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/DIGITAL-TRANSFORMATION.webp"],
  },
  "professional-services": {
    heroImage: "/images/photo-1552664730-d307ca884978.jpg",
    outcomeImages: ["/images/BETTER-TOGETHER.webp", "/images/Connecting-Technology-People-and-Process.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
    relatedImages: ["/images/Intelligent-Automation-for-Modern-Business.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/DIGITAL-GROWTH.webp"],
  },
  "wealth-management-financial-services": {
    heroImage: "/images/photo-1553877522-43269d4ea984.jpg",
    outcomeImages: ["/images/INTELLIGENT-BY-DESIGN.webp", "/images/MANAGED-TECHNOLOGY.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
    relatedImages: ["/images/DIGITAL-TRANSFORMATION.webp", "/images/CRM-INTEGRATIONS.webp", "/images/Connecting-Technology-People-and-Process.webp"],
  },
  "veterinary-pet-care": {
    heroImage: "/images/photo-1556761175-4b46a572b786.jpg",
    outcomeImages: ["/images/BETTER-TOGETHER.webp", "/images/AI-AUTOMATION.webp", "/images/Connecting-Technology-People-and-Process.webp"],
    relatedImages: ["/images/Intelligent-Automation-for-Modern-Business.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/hero-marketing-team.jpg"],
  },
  "other-industries": {
    heroImage: "/images/Digital-Experiences-Built-to-Perform.webp",
    outcomeImages: ["/images/TECHNOLOGY-ENGINEERING.webp", "/images/DIGITAL-TRANSFORMATION.webp", "/images/Technology-That-Moves-Business-Forward.webp"],
    relatedImages: ["/images/TECHNOLOGY-ENGINEERING.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/CRM-INTEGRATIONS.webp"],
  },
  // By Role (7)
  "founder-business-owner": {
    heroImage: "/images/photo-1551836022-d5d88e9218df.jpg",
    outcomeImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/Connecting-Technology-People-and-Process.webp", "/images/INTELLIGENT-BY-DESIGN.webp"],
    relatedImages: ["/images/DIGITAL-TRANSFORMATION.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/photo-1552664730-d307ca884978.jpg"],
  },
  "sales-head": {
    heroImage: "/images/photo-1559136555-9303baea8ebd.jpg",
    outcomeImages: ["/images/CRM-INTEGRATIONS.webp", "/images/DIGITAL-GROWTH.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
    relatedImages: ["/images/Technology-That-Moves-Business-Forward.webp", "/images/CRM-INTEGRATIONS.webp", "/images/photo-1515187029135-18ee286d815b.jpg"],
  },
  "operations-head": {
    heroImage: "/images/photo-1531403009284-440f080d1e12.jpg",
    outcomeImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/Intelligent-Automation-for-Modern-Business.webp", "/images/TECHNOLOGY-ENGINEERING.webp"],
    relatedImages: ["/images/AI-AUTOMATION.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
  "customer-service-head": {
    heroImage: "/images/photo-1573496799652-408c2ac9fe98.jpg",
    outcomeImages: ["/images/BETTER-TOGETHER.webp", "/images/Connecting-Technology-People-and-Process.webp", "/images/AI-AUTOMATION.webp"],
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/photo-1573164713988-8665fc963095.jpg"],
  },
  "hr-head": {
    heroImage: "/images/photo-1573497019940-1c28c88b4f3e.jpg",
    outcomeImages: ["/images/BETTER-TOGETHER.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/MANAGED-TECHNOLOGY.webp"],
    relatedImages: ["/images/Technology-That-Moves-Business-Forward.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/photo-1552664730-d307ca884978.jpg"],
  },
  "finance-head": {
    heroImage: "/images/photo-1573497491765-dccce02b29df.jpg",
    outcomeImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/CRM-INTEGRATIONS.webp", "/images/INTELLIGENT-BY-DESIGN.webp"],
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/photo-1553877522-43269d4ea984.jpg"],
  },
  "marketing-head": {
    heroImage: "/images/hero-redesign-bg.jpg",
    outcomeImages: ["/images/DIGITAL-GROWTH.webp", "/images/AI-AUTOMATION.webp", "/images/INTELLIGENT-BY-DESIGN.webp"],
    relatedImages: ["/images/DIGITAL-GROWTH.webp", "/images/Digital-Experiences-Built-to-Perform.webp", "/images/courseproxy-banner.jpg"],
  },
  // By Stage (2)
  "were-firefighting": {
    heroImage: "/images/Technology-That-Moves-Business-Forward.webp",
    outcomeImages: ["/images/CRM-INTEGRATIONS.webp", "/images/MANAGED-TECHNOLOGY.webp", "/images/BETTER-TOGETHER.webp"],
    relatedImages: ["/images/Connecting-Technology-People-and-Process.webp", "/images/CRM-INTEGRATIONS.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
  "were-about-to-scale": {
    heroImage: "/images/INTELLIGENT-BY-DESIGN.webp",
    outcomeImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/DIGITAL-TRANSFORMATION.webp", "/images/DIGITAL-GROWTH.webp"],
    relatedImages: ["/images/DIGITAL-TRANSFORMATION.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/thely-banner.jpg"],
  },
};

export function getSolutionHeroImage(slug: string): string {
  return SOLUTION_VISUALS[slug]?.heroImage ?? "/images/BUILT-FOR-BUSINESS-IMPACT.webp";
}

export function getSection10Config(data: SolutionPageData): SolutionSection10Config {
  const base = SECTION_10_CONFIGS[data.slug] ?? SECTION_10_CONFIGS["stop-losing-leads"];
  const visuals = SOLUTION_VISUALS[data.slug] ?? SOLUTION_VISUALS["stop-losing-leads"];

  return {
    ...base,
    heroImage: base.heroImage ?? visuals.heroImage,
    outcomeCards: [
      { ...base.outcomeCards[0], image: base.outcomeCards[0].image ?? visuals.outcomeImages[0] },
      { ...base.outcomeCards[1], image: base.outcomeCards[1].image ?? visuals.outcomeImages[1] },
      { ...base.outcomeCards[2], image: base.outcomeCards[2].image ?? visuals.outcomeImages[2] },
    ],
    relatedService: { ...base.relatedService, image: base.relatedService.image ?? visuals.relatedImages[0] },
    relatedPlatform: { ...base.relatedPlatform, image: base.relatedPlatform.image ?? visuals.relatedImages[1] },
    relatedIndustry: { ...base.relatedIndustry, image: base.relatedIndustry.image ?? visuals.relatedImages[2] },
  };
}
