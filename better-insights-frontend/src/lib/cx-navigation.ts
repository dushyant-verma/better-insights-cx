export type MegaMenuKey =
  | "solutions"
  | "services"
  | "platforms"
  | "case-studies"
  | "resources"
  | "company";

export interface CxMenuItem {
  label: string;
  href: string;
  desc?: string;
}

export interface CxMenuColumn {
  heading: string;
  items: CxMenuItem[];
}

export const SOLUTIONS_COLUMNS: CxMenuColumn[] = [
  {
    heading: "By Need",
    items: [
      { label: "Stop losing leads", href: "/solutions/stop-losing-leads" },
      { label: "Follow up faster, keep more customers", href: "/solutions/follow-up-faster" },
      { label: "Automate manual work", href: "/solutions/automate-manual-work" },
      { label: "Connect your scattered tools", href: "/solutions/connect-scattered-tools" },
      { label: "See your whole business in one view", href: "/solutions/whole-business-one-view" },
      { label: "Run sales, service, HR and finance on one stack", href: "/solutions/sales-service-hr-finance-one-stack" },
      { label: "Move off spreadsheets and old systems", href: "/solutions/move-off-spreadsheets" },
      { label: "Get more from your Zoho or Salesforce", href: "/solutions/get-more-from-zoho-salesforce" },
    ],
  },
  {
    heading: "By Industry",
    items: [
      { label: "Education", href: "/industries/education" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Manufacturing & B2B", href: "/industries/manufacturing-b2b" },
      { label: "Professional Services", href: "/industries/professional-services" },
      { label: "Wealth Management & Financial Services", href: "/industries/wealth-management-financial-services" },
      { label: "Veterinary & Pet Care", href: "/industries/veterinary-pet-care" },
      {
        label: "Don't see yours? We work across industries →",
        href: "/industries/other-industries",
      },
    ],
  },
  {
    heading: "By Role",
    items: [
      { label: "Founder / Business Owner", href: "/roles/founder-business-owner" },
      { label: "Sales Head", href: "/roles/sales-head" },
      { label: "Operations Head", href: "/roles/operations-head" },
      { label: "Customer Service Head", href: "/roles/customer-service-head" },
      { label: "HR Head", href: "/roles/hr-head" },
      { label: "Finance Head", href: "/roles/finance-head" },
      { label: "Marketing Head", href: "/roles/marketing-head" },
    ],
  },
  {
    heading: "By Stage",
    items: [
      { label: "We're firefighting: fix our foundation", href: "/solutions/were-firefighting" },
      { label: "We're about to scale: build it right first", href: "/solutions/build-before-you-scale" },
    ],
  },
];

export const SERVICES_COLUMNS: CxMenuColumn[] = [
  {
    heading: "Plan",
    items: [
      { label: "Business Model & Systems Discovery", href: "/services/systems-discovery" },
      { label: "Business Architecture Design", href: "/services/architecture-design" },
      { label: "Our Approach (the 8-step framework)", href: "/approach" },
    ],
  },
  {
    heading: "Build and Run",
    items: [
      { label: "System Implementation", href: "/services/system-implementation" },
      { label: "Data Migration", href: "/services/data-migration" },
      { label: "Systems Integration", href: "/services/systems-integration" },
      { label: "Business Process Automation", href: "/services/business-process-automation" },
      { label: "Custom Application Development", href: "/services/custom-application-development" },
      { label: "Analytics & Business Intelligence", href: "/services/analytics-business-intelligence" },
      { label: "Managed Optimization Services", href: "/services/managed-optimization-services" },
    ],
  },
];

export const PLATFORMS_COLUMNS: CxMenuColumn[] = [
  {
    heading: "Zoho",
    items: [
      { label: "Zoho One (overview)", href: "/platforms/zoho/one" },
      { label: "Zoho CRM & Bigin", href: "/platforms/zoho/crm" },
      { label: "Zoho Desk", href: "/platforms/zoho/desk" },
      { label: "Zoho People & Payroll", href: "/platforms/zoho/people" },
      { label: "Zoho Books & Inventory", href: "/platforms/zoho/books" },
      { label: "Zoho Analytics", href: "/platforms/zoho/analytics" },
      { label: "Zoho Mail, Backstage, POS", href: "/platforms/zoho/mail" },
    ],
  },
  {
    heading: "Salesforce",
    items: [
      { label: "Salesforce overview", href: "/platforms/salesforce" },
      { label: "Zoho or Salesforce? How we choose →", href: "/platforms/zoho-or-salesforce" },
    ],
  },
  {
    heading: "Integrations",
    items: [
      { label: "WhatsApp", href: "/platforms/integrations/whatsapp" },
      { label: "Telephony / IVR", href: "/platforms/integrations/telephony-ivr" },
      { label: "Payment gateways", href: "/platforms/integrations/payment-gateways" },
      { label: "ERP and accounting", href: "/platforms/integrations/erp-accounting" },
      { label: "Website and forms", href: "/platforms/integrations/website-forms" },
    ],
  },
];

export const CASE_STUDIES_ITEMS: CxMenuItem[] = [
  {
    label: "All case studies",
    href: "/case-studies",
    desc: "Browse outcomes filtered by industry, need, and platform",
  },
  {
    label: "Featured: Education admissions CRM",
    href: "/case-studies/course-proxy",
    desc: "Unified admissions discovery and automated counseling workflows",
  },
  {
    label: "Featured: Healthcare clinical operations",
    href: "/case-studies/gt-diagnostics",
    desc: "Modernized patient intake and encrypted diagnostic reporting with zero disruption",
  },
  {
    label: "Featured: International lead funnel",
    href: "/case-studies/the-ly",
    desc: "High-volume regional acquisition and CRM attribution",
  },
  {
    label: "Client testimonials",
    href: "/testimonials",
    desc: "Verified client stories and leadership endorsements",
  },
];

export const RESOURCES_ITEMS: CxMenuItem[] = [
  {
    label: "Insights (Blog)",
    href: "/insights",
    desc: "CX architecture, CRM strategy, and automation perspectives",
  },
  {
    label: "Guides & Checklists",
    href: "/guides/crm-readiness-checklist",
    desc: "Practical implementation playbooks and readiness checklists",
  },
  {
    label: "Webinars & Events",
    href: "/events/fixing-lead-leakage",
    desc: "Live walkthroughs and executive CX architecture sessions",
  },
  {
    label: "Newsletter",
    href: "/resources/newsletter",
    desc: "Monthly briefings on Zoho, Salesforce, and CX automation",
  },
  {
    label: "FAQs",
    href: "/resources/faqs",
    desc: "Plain answers on scope, timelines, and engagement models",
  },
];

export const COMPANY_ITEMS: CxMenuItem[] = [
  {
    label: "About Better Insights CX",
    href: "/about",
    desc: "Our story, leadership, and customer-experience engineering focus",
  },
  {
    label: "How We Work (Engagement Process)",
    href: "/how-we-work",
    desc: "From systems discovery to architecture, build, and optimization",
  },
  {
    label: "Partnerships (Zoho, Salesforce)",
    href: "/partners",
    desc: "Certified platform expertise across Zoho and Salesforce ecosystems",
  },
  {
    label: "Data Protection & Security",
    href: "/data-protection",
    desc: "Security practices, governance, and privacy commitments",
  },
  {
    label: "Careers",
    href: "/careers",
    desc: "Join our CX architects, engineers, and consultants",
  },
  {
    label: "Contact Us",
    href: "/contact",
    desc: "Connect with our team for project and advisory enquiries",
  },
];
