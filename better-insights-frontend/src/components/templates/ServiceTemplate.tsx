"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import {
  MidPageCTA,
  RelatedServicesPlatforms,
  SiblingNavigation,
  FAQAccordion,
  ClosingCTA,
  type RelatedCardItem,
  type FaqItem,
} from "@/components/templates/shared/TemplateBlocks";
import { SERVICE_PRACTICE_PAGES, type CxTopicPageData } from "@/lib/data/cx-pages";
import { getPublicCaseStudies } from "@/lib/data/cx-case-studies";

const EIGHT_STEP_FRAMEWORK = [
  { step: "01", title: "Discover", detail: "Audit current funnels, tools, spreadsheets & operational leaks." },
  { step: "02", title: "Architect", detail: "Design unified data model, permissions & integration contracts." },
  { step: "03", title: "Build", detail: "Configure CRM, Desk, People, Books & custom modules." },
  { step: "04", title: "Integrate", detail: "Connect WhatsApp, telephony, ERP, payment gateways & web." },
  { step: "05", title: "Automate", detail: "Eliminate manual handoffs with SLA & workflow automation." },
  { step: "06", title: "Govern", detail: "Enforce role-based security, validation rules & data hygiene." },
  { step: "07", title: "Measure", detail: "Launch live executive & department KPI dashboards." },
  { step: "08", title: "Optimize", detail: "Continuous improvement sprints as your team & volume scale." },
];

const SERVICE_VISUALS: Record<
  string,
  {
    heroImage: string;
    deliverablesImage: string;
    caseStudySlug: "the-ly" | "course-proxy" | "gt-diagnostics";
    relatedImages: [string, string, string];
  }
> = {
  "systems-discovery": {
    heroImage: "/images/Connecting-Technology-People-and-Process.webp",
    deliverablesImage: "/images/photo-1552664730-d307ca884978.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/CRM-INTEGRATIONS.webp", "/images/thely-banner.jpg"],
  },
  "architecture-design": {
    heroImage: "/images/INTELLIGENT-BY-DESIGN.webp",
    deliverablesImage: "/images/photo-1531403009284-440f080d1e12.jpg",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/CRM-INTEGRATIONS.webp", "/images/Connecting-Technology-People-and-Process.webp"],
  },
  "our-approach": {
    heroImage: "/images/Technology-That-Moves-Business-Forward.webp",
    deliverablesImage: "/images/photo-1551836022-d5d88e9218df.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/CRM-INTEGRATIONS.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
  },
  "system-implementation": {
    heroImage: "/images/BUILT-FOR-BUSINESS-IMPACT.webp",
    deliverablesImage: "/images/photo-1559136555-9303baea8ebd.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/thely-banner.jpg"],
  },
  "data-migration": {
    heroImage: "/images/DIGITAL-TRANSFORMATION.webp",
    deliverablesImage: "/images/photo-1553877522-43269d4ea984.jpg",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/TECHNOLOGY-ENGINEERING.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
  "systems-integration": {
    heroImage: "/images/CRM-INTEGRATIONS.webp",
    deliverablesImage: "/images/CONNECTED-AUTOMATED.webp",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/TECHNOLOGY-ENGINEERING.webp", "/images/Digital-Experiences-Built-to-Perform.webp"],
  },
  "business-process-automation": {
    heroImage: "/images/Intelligent-Automation-for-Modern-Business.webp",
    deliverablesImage: "/images/AI-AUTOMATION.webp",
    caseStudySlug: "course-proxy",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/AI-AUTOMATION.webp", "/images/courseproxy-banner.jpg"],
  },
  "custom-application-development": {
    heroImage: "/images/Digital-Experiences-Built-to-Perform.webp",
    deliverablesImage: "/images/TECHNOLOGY-ENGINEERING.webp",
    caseStudySlug: "course-proxy",
    relatedImages: ["/images/TECHNOLOGY-ENGINEERING.webp", "/images/CRM-INTEGRATIONS.webp", "/images/courseproxy-banner.jpg"],
  },
  "analytics-business-intelligence": {
    heroImage: "/images/DIGITAL-GROWTH.webp",
    deliverablesImage: "/images/photo-1551836022-d5d88e9218df.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/thely-banner.jpg"],
  },
  "managed-optimization-services": {
    heroImage: "/images/MANAGED-TECHNOLOGY.webp",
    deliverablesImage: "/images/BETTER-TOGETHER.webp",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/MANAGED-TECHNOLOGY.webp", "/images/CRM-INTEGRATIONS.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
};

export function ServiceTemplate({ data }: { data: CxTopicPageData }) {
  const isOurApproach = data.slug === "our-approach";
  const visuals = SERVICE_VISUALS[data.slug] ?? SERVICE_VISUALS["systems-discovery"];
  const publicStudies = getPublicCaseStudies();
  const featuredStudy =
    publicStudies.find((cs) => cs.slug === visuals.caseStudySlug) ?? publicStudies[0];

  const siblings = Object.values(SERVICE_PRACTICE_PAGES)
    .filter((s) => s.slug !== data.slug)
    .slice(0, 8)
    .map((s) => ({
      label: s.title,
      href: s.slug === "our-approach" ? "/approach" : `/services/${s.slug}`,
      image: SERVICE_VISUALS[s.slug]?.heroImage,
    }));

  const relatedCards: RelatedCardItem[] = [
    {
      category: "Platform",
      title: "Zoho One Operating System",
      description: "Unified CRM, Desk, People, Books, Inventory & Analytics.",
      href: "/platforms/zoho-one",
      image: visuals.relatedImages[0],
    },
    {
      category: "Platform",
      title: "Salesforce Platform",
      description: "Enterprise Sales & Service Cloud architecture and Flows.",
      href: "/platforms/salesforce",
      image: visuals.relatedImages[1],
    },
    {
      category: "Solution",
      title: "Connect Your Scattered Tools",
      description: "Unify website, CRM, WhatsApp, telephony, and ERP.",
      href: "/solutions/connect-scattered-tools",
      image: visuals.relatedImages[2],
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: `When should an organization invest in ${data.title}?`,
      answer:
        "When teams are losing leads, duplicating manual work across spreadsheets, or preparing to scale operations without adding headcount.",
    },
    {
      question: "What does the team receive at the end of this engagement?",
      answer: `You receive ${data.deliverables.join(", ").toLowerCase()}, along with full team enablement.`,
    },
    {
      question: "Can this integrate with our existing Zoho, Salesforce, or ERP tools?",
      answer:
        "Yes. Every BICX service is architected to connect cleanly with your existing CRM, accounting, telephony, and web stack.",
    },
  ];

  const eyebrow = `SERVICES / ${data.title.toUpperCase()}`;

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      {/* 1. What it is – one-line explanation */}
      <InnerPageHero
        eyebrow={eyebrow}
        title={data.title}
        description={data.description}
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: data.title },
        ]}
      />

      {/* 2. When you need it & 3. What you receive – deliverables */}
      <section className="py-16 sm:py-24 bg-[#FAF5F0] border-b border-black/8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block">
              When You Need It
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              Built for teams ready to replace manual chaos with clarity.
            </h2>
            <div className="space-y-3 pt-2">
              {data.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl bg-white p-5 border border-black/8">
                  <h3 className="text-base font-bold text-[#1B1411]">{h.title}</h3>
                  <p className="mt-1 text-sm text-[#66574F] leading-relaxed">{h.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#1B1411] text-[#FAF5F0] overflow-hidden border border-white/10">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#241C18]">
              <img
                src={visuals.deliverablesImage}
                alt={`${data.title} deliverables`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1411] via-[#1B1411]/35 to-transparent" />
            </div>
            <div className="p-7 sm:p-9">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CBFC6B] block mb-2">
                What You Receive
              </span>
              <h2 className="text-2xl font-bold mb-6">Structured Deliverables</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.deliverables.map((d) => (
                  <div
                    key={d}
                    className="rounded-2xl bg-[#241C18] border border-white/10 p-5 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-white/90 leading-snug">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How it runs – implementation steps */}
      <section className="py-16 sm:py-20 bg-[#EEE5DC] border-b border-black/8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
            How It Runs
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411] mb-8">
            {isOurApproach
              ? "The 8-Step Framework: Discover → Optimize"
              : "Implementation Sequence"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(isOurApproach ? EIGHT_STEP_FRAMEWORK : EIGHT_STEP_FRAMEWORK.slice(0, 4)).map((st) => (
              <div key={st.step} className="rounded-2xl bg-white p-6 border border-black/8">
                <span className="text-xs font-bold text-[#66574F] tabular-nums">{st.step}</span>
                <h3 className="mt-2 text-lg font-bold text-[#1B1411]">{st.title}</h3>
                <p className="mt-1.5 text-sm text-[#66574F] leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page CTA */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#1B1411]">
        <MidPageCTA contextLabel={data.title} />
      </div>

      {/* 5. Related solutions & 3 cards */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#EEE5DC]">
        <RelatedServicesPlatforms cards={relatedCards} />
      </div>

      {/* 6. Case study */}
      {featuredStudy && (
        <section className="py-14 sm:py-16 bg-[#FAF5F0] border-b border-black/8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto rounded-3xl bg-white border border-black/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="lg:col-span-5 min-h-[220px] bg-[#EEE5DC] overflow-hidden">
              <img
                src={featuredStudy.featuredVisual}
                alt={featuredStudy.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
                  Verified Case Study · {featuredStudy.industry}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#1B1411]">{featuredStudy.title}</h3>
                <p className="mt-2 text-sm text-[#66574F] leading-relaxed">
                  {featuredStudy.summaryLine}
                </p>
              </div>
              <div>
                <Link
                  href={`/case-studies/${featuredStudy.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B1411] text-[#FAF5F0] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQs */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#FAF5F0]">
        <FAQAccordion faqs={faqs} />
      </div>

      {/* Sibling Navigation Grid */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#FAF5F0]">
        <SiblingNavigation heading="Other services" items={siblings} />
      </div>

      {/* 8. Closing CTA */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#1B1411]">
        <ClosingCTA sourceContext={`Services / ${data.title}`} />
      </div>
    </div>
  );
}
