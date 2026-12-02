export interface CxCaseStudyTestimonial {
  quote: string;
  name: string;
  designation: string;
  organisation: string;
}

export interface CxCaseStudyCollectionChecklist {
  permissionAgreedInWriting: boolean;
  baselineNumbersCaptured: boolean;
  postGoLiveNumbersMeasured: boolean;
  beforeAfterDiagramsSaved: boolean;
  maskedScreenshotsCollected: boolean;
  clientQuoteCollected: boolean;
  finalDraftApprovedByClient: boolean;
}

export interface CxCaseStudyItem {
  slug: string;
  title: string;
  headline: string;
  summaryLine: string;
  clientLabel: string;
  displayName: string;
  clientLogo?: string;
  industry: "Education" | "Healthcare" | "Multi-Vertical" | "SaaS" | "Financial Services";
  need: "Stop Losing Leads" | "Automate Manual Work" | "See Whole Business in One View" | "One Stack";
  platform: "Zoho" | "Salesforce" | "Custom & Integrations";
  publishedDate: string;
  featuredVisual: string;
  featured?: boolean;
  permissionLevel: "A" | "B" | "C";
  approvalStatus: "approved" | "pending" | "draft";
  challengeParagraph1: string;
  challengeParagraph2: string;
  howWeHelped: string;
  problem: string;
  architecture: string;
  implementation: string;
  results: [
    { metric: string; label: string },
    { metric: string; label: string },
    { metric: string; label: string },
  ];
  closingStatementPrefix: string;
  closingStatementHighlight: string;
  closingStatementSuffix?: string;
  testimonial?: CxCaseStudyTestimonial;
  pendingApproval?: boolean;
  collectionChecklist?: CxCaseStudyCollectionChecklist;
}

export const CX_CASE_STUDIES: CxCaseStudyItem[] = [
  {
    slug: "the-ly",
    title: "How an international education consultancy scaled qualified leads by 340%",
    headline: "How an international education consultancy scaled qualified leads by 340% on Zoho",
    summaryLine:
      "The Ly International worked with Better Insights CX to connect localized regional acquisition funnels directly to Zoho CRM admissions workflows.",
    clientLabel: "The Ly International",
    displayName: "The Ly International",
    industry: "Education",
    need: "Stop Losing Leads",
    platform: "Zoho",
    publishedDate: "October 2026",
    featuredVisual: "/images/thely-banner.jpg",
    featured: true,
    permissionLevel: "A",
    approvalStatus: "approved",
    challengeParagraph1:
      "Expanding student acquisition across European and Asian corridors created high bounce rates on unlocalized landing pages and left regional enquiries disconnected from admissions counselors.",
    challengeParagraph2:
      "Leadership wanted to lower blended cost per qualified enquiry while tracking true attribution from initial ad click through counselor placement on Zoho.",
    howWeHelped:
      "We audited regional search intent, architected 14 localized conversion funnels, and integrated real-time webhook telemetry into Zoho CRM with automated counselor assignment and attribution tracking.",
    problem:
      "High bounce rates and unlogged regional enquiries inflated acquisition cost across European and Asian student corridors.",
    architecture:
      "Localized conversion landing pages integrated via real-time webhooks directly into admissions CRM pipelines.",
    implementation:
      "Rolled out 14 regional funnels with automated lead scoring, routing, and closed-loop attribution telemetry.",
    results: [
      { metric: "+340%", label: "Qualified international leads" },
      { metric: "3.2x", label: "Return on ad spend (ROAS)" },
      { metric: "-28%", label: "Blended cost per lead" },
    ],
    closingStatementPrefix: "Connecting regional acquisition directly to Zoho CRM delivered ",
    closingStatementHighlight: "340% more qualified leads at 28% lower cost.",
    collectionChecklist: {
      permissionAgreedInWriting: true,
      baselineNumbersCaptured: true,
      postGoLiveNumbersMeasured: true,
      beforeAfterDiagramsSaved: true,
      maskedScreenshotsCollected: true,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: true,
    },
  },
  {
    slug: "course-proxy",
    title: "How an EdTech platform cut course-matching time by 60%",
    headline: "How an EdTech platform cut course-matching time by 60% and lifted student engagement 2.8x",
    summaryLine:
      "Course Proxy partnered with Better Insights CX to build an intelligent course discovery portal and automated WhatsApp counseling workflow on custom web architecture.",
    clientLabel: "Course Proxy",
    displayName: "Course Proxy",
    industry: "Education",
    need: "Automate Manual Work",
    platform: "Custom & Integrations",
    publishedDate: "October 2026",
    featuredVisual: "/images/courseproxy-banner.jpg",
    permissionLevel: "A",
    approvalStatus: "approved",
    challengeParagraph1:
      "Prospective students navigating thousands of university programs faced severe decision fatigue on legacy discovery tools, causing high drop-off rates before speaking with a counselor.",
    challengeParagraph2:
      "Management wanted a fast, guided discovery experience that matched students to relevant programs in minutes and routed qualified applicants straight into counselor workflows.",
    howWeHelped:
      "We discovered the key friction points across student intake, architected a faceted full-text search and recommendation engine, and built automated WhatsApp qualification bots integrated with counselor portals.",
    problem:
      "Prospective students dropped off while navigating thousands of university programs manually without guided counseling.",
    architecture:
      "Faceted discovery engine paired with automated WhatsApp counseling workflows and counselor CRM routing.",
    implementation:
      "Deployed high-speed program indexing, automated qualification bots, and real-time counselor collaboration portals.",
    results: [
      { metric: "2.8x", label: "Student engagement lift" },
      { metric: "60%", label: "Faster course match time" },
      { metric: "1", label: "Unified counselor & student portal" },
    ],
    closingStatementPrefix: "Guided discovery and automated counseling turned fragmented student enquiries into ",
    closingStatementHighlight: "2.8x higher engagement.",
    collectionChecklist: {
      permissionAgreedInWriting: true,
      baselineNumbersCaptured: true,
      postGoLiveNumbersMeasured: true,
      beforeAfterDiagramsSaved: true,
      maskedScreenshotsCollected: true,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: true,
    },
  },
  {
    slug: "gt-diagnostics",
    title: "How GT Diagnostics modernized patient intake and reporting with zero disruption",
    headline: "How GT Diagnostics modernized patient intake and diagnostic reporting with zero clinical disruption",
    summaryLine:
      "GT Diagnostics partnered with Better Insights CX to automate patient management and encrypted diagnostic report distribution across clinical operations.",
    clientLabel: "GT Diagnostics",
    displayName: "GT Diagnostics",
    industry: "Healthcare",
    need: "Automate Manual Work",
    platform: "Custom & Integrations",
    publishedDate: "September 2026",
    featuredVisual: "/images/photo-1573496359142-b8d87734a5a2.jpg",
    permissionLevel: "A",
    approvalStatus: "approved",
    challengeParagraph1:
      "Manual patient intake and fragmented diagnostic report distribution created daily operational bottlenecks for clinical staff and delayed patient follow-ups.",
    challengeParagraph2:
      "Medical leadership wanted a reliable, secure patient-management and reporting pipeline that could go live without interrupting ongoing daily diagnostics.",
    howWeHelped:
      "We mapped clinical intake and lab-reporting handoffs, architected encrypted report distribution workflows, and rolled out automated patient notifications with zero downtime.",
    problem:
      "Manual patient intake and report distribution created operational bottlenecks across daily clinical workflows.",
    architecture:
      "Automated patient management and encrypted diagnostic report distribution integrated with clinical operations.",
    implementation:
      "Modernized patient intake and automated reporting pipelines with zero disruption to daily clinical care.",
    results: [
      { metric: "Zero", label: "Disruption to daily clinical care" },
      { metric: "100%", label: "Encrypted report distribution" },
      { metric: "24/7", label: "Automated diagnostic report delivery" },
    ],
    closingStatementPrefix: "Modernized patient intake and automated reporting delivered ",
    closingStatementHighlight: "zero disruption to daily clinical operations.",
    testimonial: {
      quote:
        "A truly collaborative partner. Better Insights modernized our patient management and diagnostic reporting infrastructure with zero disruption to daily clinical operations.",
      name: "Dr. Rajesh Sharma",
      designation: "Medical Director",
      organisation: "GT Diagnostics",
    },
    collectionChecklist: {
      permissionAgreedInWriting: true,
      baselineNumbersCaptured: true,
      postGoLiveNumbersMeasured: true,
      beforeAfterDiagramsSaved: true,
      maskedScreenshotsCollected: true,
      clientQuoteCollected: true,
      finalDraftApprovedByClient: true,
    },
  },
  // Section 9.4 — Initial Case Studies (Level C / Pending Approval until permission level confirmed)
  {
    slug: "university-admissions-crm",
    title: "Multi-campus university admissions CRM implementation",
    headline: "Multi-campus university admissions CRM implementation on Zoho",
    summaryLine:
      "Dr. P. A. Inamdar University — admissions CRM implementation connecting enquiry intake, counselling, and enrolment workflows.",
    clientLabel: "Dr. P. A. Inamdar University",
    displayName: "a multi-campus university in Pune",
    industry: "Education",
    need: "Stop Losing Leads",
    platform: "Zoho",
    publishedDate: "Pending",
    featuredVisual: "/images/photo-1551836022-d5d88e9218df.jpg",
    permissionLevel: "C",
    approvalStatus: "pending",
    pendingApproval: true,
    challengeParagraph1:
      "Admissions enquiries across multiple campuses and departments were tracked in disconnected sheets without unified counselling visibility.",
    challengeParagraph2:
      "University leadership required a single admissions CRM to capture every enquiry, assign counsellors, and monitor conversion stages.",
    howWeHelped:
      "Architected a unified Zoho admissions CRM connecting enquiry capture, counselling follow-ups, and department-level dashboards.",
    problem: "Fragmented multi-campus enquiry tracking delayed counsellor follow-up.",
    architecture: "Centralised Zoho admissions CRM with automated lead routing and stage governance.",
    implementation: "Deployed unified admissions pipelines across campus counselling teams.",
    results: [
      { metric: "[Pending]", label: "First response time improvement" },
      { metric: "[Pending]", label: "Counsellor enquiry coverage" },
      { metric: "[Pending]", label: "Enrolment conversion visibility" },
    ],
    closingStatementPrefix: "Unified admissions CRM architecture awaits ",
    closingStatementHighlight: "client permission confirmation.",
    collectionChecklist: {
      permissionAgreedInWriting: false,
      baselineNumbersCaptured: false,
      postGoLiveNumbersMeasured: false,
      beforeAfterDiagramsSaved: false,
      maskedScreenshotsCollected: false,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: false,
    },
  },
  {
    slug: "workspan-global",
    title: "One CRM across two verticals: Eduspan and Talentspan",
    headline: "One CRM across two verticals, Eduspan and Talentspan, for Workspan Global",
    summaryLine:
      "Workspan Global — one CRM across two verticals, Eduspan and Talentspan (multi-vertical business group).",
    clientLabel: "Workspan Global",
    displayName: "a multi-vertical education and talent group",
    industry: "Multi-Vertical",
    need: "See Whole Business in One View",
    platform: "Zoho",
    publishedDate: "Pending",
    featuredVisual: "/images/photo-1551836022-d5d88e9218df.jpg",
    permissionLevel: "C",
    approvalStatus: "pending",
    pendingApproval: true,
    challengeParagraph1:
      "Eduspan and Talentspan operated on separate pipelines and reporting tools, limiting cross-vertical visibility for group leadership.",
    challengeParagraph2:
      "Management wanted one shared CRM architecture supporting distinct vertical workflows alongside consolidated executive reporting.",
    howWeHelped:
      "Designed a unified multi-vertical CRM data model separating vertical pipelines while consolidating group-level reporting.",
    problem: "Separate vertical tools prevented unified executive pipeline visibility.",
    architecture: "Unified Zoho CRM architecture spanning Eduspan and Talentspan verticals.",
    implementation: "Configured shared data governance with vertical-specific views and leadership rollups.",
    results: [
      { metric: "[Pending]", label: "Verticals unified in one CRM" },
      { metric: "[Pending]", label: "Reporting consolidation time" },
      { metric: "[Pending]", label: "Lead handoff visibility" },
    ],
    closingStatementPrefix: "Multi-vertical CRM consolidation awaits ",
    closingStatementHighlight: "client permission confirmation.",
    collectionChecklist: {
      permissionAgreedInWriting: false,
      baselineNumbersCaptured: false,
      postGoLiveNumbersMeasured: false,
      beforeAfterDiagramsSaved: false,
      maskedScreenshotsCollected: false,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: false,
    },
  },
  {
    slug: "airmeet-bigin-analytics",
    title: "Bigin with an analytics dashboard for SaaS pipeline visibility",
    headline: "Airmeet — Bigin implementation with a custom executive analytics dashboard",
    summaryLine:
      "Airmeet — Bigin with an analytics dashboard (SaaS).",
    clientLabel: "Airmeet",
    displayName: "a global B2B SaaS platform",
    industry: "SaaS",
    need: "See Whole Business in One View",
    platform: "Zoho",
    publishedDate: "Pending",
    featuredVisual: "/images/photo-1551836022-d5d88e9218df.jpg",
    permissionLevel: "C",
    approvalStatus: "pending",
    pendingApproval: true,
    challengeParagraph1:
      "Fast-moving SaaS pipeline metrics needed lightweight CRM execution paired with executive analytics.",
    challengeParagraph2:
      "Leadership wanted structured deal tracking in Bigin connected to real-time funnel analytics.",
    howWeHelped:
      "Implemented Zoho Bigin workflows integrated with an executive analytics dashboard for pipeline and conversion tracking.",
    problem: "Disconnected pipeline tracking slowed SaaS revenue visibility.",
    architecture: "Zoho Bigin paired with automated executive analytics dashboards.",
    implementation: "Configured deal stages, activity tracking, and live KPI dashboards.",
    results: [
      { metric: "[Pending]", label: "Pipeline visibility lift" },
      { metric: "[Pending]", label: "Reporting turnaround" },
      { metric: "[Pending]", label: "Forecasting accuracy" },
    ],
    closingStatementPrefix: "Bigin + analytics implementation awaits ",
    closingStatementHighlight: "client permission confirmation.",
    collectionChecklist: {
      permissionAgreedInWriting: false,
      baselineNumbersCaptured: false,
      postGoLiveNumbersMeasured: false,
      beforeAfterDiagramsSaved: false,
      maskedScreenshotsCollected: false,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: false,
    },
  },
  {
    slug: "wealth-management-bigin",
    title: "Bigin implementation for a wealth-management firm",
    headline: "Bigin implementation for structured client advisory workflows",
    summaryLine:
      "Wealth-management firm — Bigin implementation (Financial services).",
    clientLabel: "Wealth-management firm",
    displayName: "a wealth-management firm",
    industry: "Financial Services",
    need: "One Stack",
    platform: "Zoho",
    publishedDate: "Pending",
    featuredVisual: "/images/photo-1551836022-d5d88e9218df.jpg",
    permissionLevel: "C",
    approvalStatus: "pending",
    pendingApproval: true,
    challengeParagraph1:
      "Advisory teams needed disciplined client onboarding and follow-up tracking without heavyweight CRM complexity.",
    challengeParagraph2:
      "Partners wanted a structured, compliant Bigin pipeline for prospect and client lifecycle tracking.",
    howWeHelped:
      "Implemented Zoho Bigin tailored for financial advisory pipelines, relationship handoffs, and review reminders.",
    problem: "Manual relationship tracking risked missed advisory follow-ups.",
    architecture: "Structured Zoho Bigin client lifecycle and onboarding workflows.",
    implementation: "Rolled out tailored advisory pipelines and automated follow-up reminders.",
    results: [
      { metric: "[Pending]", label: "Follow-up adherence" },
      { metric: "[Pending]", label: "Onboarding turnaround" },
      { metric: "[Pending]", label: "Client visibility" },
    ],
    closingStatementPrefix: "Wealth-management Bigin implementation awaits ",
    closingStatementHighlight: "client permission confirmation.",
    collectionChecklist: {
      permissionAgreedInWriting: false,
      baselineNumbersCaptured: false,
      postGoLiveNumbersMeasured: false,
      beforeAfterDiagramsSaved: false,
      maskedScreenshotsCollected: false,
      clientQuoteCollected: false,
      finalDraftApprovedByClient: false,
    },
  },
];

function sanitizePublicCaseStudy(study: CxCaseStudyItem): CxCaseStudyItem {
  const { collectionChecklist: _checklist, ...rest } = study;

  if (study.permissionLevel === "B") {
    return {
      ...rest,
      clientLabel: study.displayName,
      clientLogo: undefined,
      testimonial: study.testimonial
        ? {
            ...study.testimonial,
            name: study.testimonial.designation,
            organisation: study.displayName,
          }
        : undefined,
    };
  }

  return rest;
}

export function getPublicCaseStudies(): CxCaseStudyItem[] {
  return CX_CASE_STUDIES.filter(
    (study) => study.approvalStatus === "approved" && study.permissionLevel !== "C"
  ).map(sanitizePublicCaseStudy);
}

export function getPublicCaseStudyBySlug(slug: string): CxCaseStudyItem | undefined {
  const match = CX_CASE_STUDIES.find(
    (study) =>
      study.slug === slug &&
      study.approvalStatus === "approved" &&
      study.permissionLevel !== "C"
  );
  return match ? sanitizePublicCaseStudy(match) : undefined;
}
