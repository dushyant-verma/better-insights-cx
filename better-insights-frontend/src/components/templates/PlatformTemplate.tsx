"use client";

import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import {
  MidPageCTA,
  RelatedServicesPlatforms,
  SiblingNavigation,
  ClosingCTA,
  type RelatedCardItem,
} from "@/components/templates/shared/TemplateBlocks";
import { PLATFORM_PAGES, type CxTopicPageData } from "@/lib/data/cx-pages";
import { getPublicCaseStudies } from "@/lib/data/cx-case-studies";

const PLATFORM_VISUALS: Record<
  string,
  {
    logoSrc?: string;
    heroImage: string;
    deliverablesImage: string;
    caseStudySlug: "the-ly" | "course-proxy" | "gt-diagnostics";
    relatedImages: [string, string, string];
  }
> = {
  "zoho-one": {
    logoSrc: "/logos/platforms/zoho.svg",
    heroImage: "/images/BUILT-FOR-BUSINESS-IMPACT.webp",
    deliverablesImage: "/images/Connecting-Technology-People-and-Process.webp",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/INTELLIGENT-BY-DESIGN.webp"],
  },
  "zoho-crm-bigin": {
    logoSrc: "/logos/platforms/zoho-crm.svg",
    heroImage: "/images/CRM-INTEGRATIONS.webp",
    deliverablesImage: "/images/photo-1559136555-9303baea8ebd.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/DIGITAL-GROWTH.webp"],
  },
  "zoho-desk": {
    logoSrc: "/logos/platforms/zoho-desk.svg",
    heroImage: "/images/BETTER-TOGETHER.webp",
    deliverablesImage: "/images/photo-1573496799652-408c2ac9fe98.jpg",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/AI-AUTOMATION.webp", "/images/MANAGED-TECHNOLOGY.webp"],
  },
  "zoho-people-payroll": {
    logoSrc: "/logos/platforms/zoho-people.svg",
    heroImage: "/images/photo-1573497019940-1c28c88b4f3e.jpg",
    deliverablesImage: "/images/BETTER-TOGETHER.webp",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/Connecting-Technology-People-and-Process.webp", "/images/MANAGED-TECHNOLOGY.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp"],
  },
  "zoho-books-inventory": {
    logoSrc: "/logos/platforms/zoho-books.svg",
    heroImage: "/images/photo-1573497491765-dccce02b29df.jpg",
    deliverablesImage: "/images/TECHNOLOGY-ENGINEERING.webp",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/DIGITAL-TRANSFORMATION.webp"],
  },
  "zoho-analytics": {
    logoSrc: "/logos/platforms/zoho-analytics.svg",
    heroImage: "/images/DIGITAL-GROWTH.webp",
    deliverablesImage: "/images/photo-1551836022-d5d88e9218df.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/INTELLIGENT-BY-DESIGN.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/thely-banner.jpg"],
  },
  "zoho-mail-backstage-pos": {
    logoSrc: "/logos/platforms/zoho-mail.svg",
    heroImage: "/images/Connecting-Technology-People-and-Process.webp",
    deliverablesImage: "/images/photo-1515187029135-18ee286d815b.jpg",
    caseStudySlug: "course-proxy",
    relatedImages: ["/images/CONNECTED-AUTOMATED.webp", "/images/Digital-Experiences-Built-to-Perform.webp", "/images/courseproxy-banner.jpg"],
  },
  salesforce: {
    logoSrc: "/logos/platforms/salesforce.svg",
    heroImage: "/images/INTELLIGENT-BY-DESIGN.webp",
    deliverablesImage: "/images/photo-1552664730-d307ca884978.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/TECHNOLOGY-ENGINEERING.webp", "/images/MANAGED-TECHNOLOGY.webp"],
  },
  whatsapp: {
    logoSrc: "/logos/platforms/zoho.svg",
    heroImage: "/images/AI-AUTOMATION.webp",
    deliverablesImage: "/images/courseproxy-banner.jpg",
    caseStudySlug: "course-proxy",
    relatedImages: ["/images/Intelligent-Automation-for-Modern-Business.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/courseproxy-banner.jpg"],
  },
  "telephony-ivr": {
    logoSrc: "/logos/platforms/zoho.svg",
    heroImage: "/images/photo-1573496799652-408c2ac9fe98.jpg",
    deliverablesImage: "/images/CONNECTED-AUTOMATED.webp",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/AI-AUTOMATION.webp", "/images/thely-banner.jpg"],
  },
  "payment-gateways": {
    logoSrc: "/logos/platforms/zoho-books.svg",
    heroImage: "/images/photo-1553877522-43269d4ea984.jpg",
    deliverablesImage: "/images/DIGITAL-TRANSFORMATION.webp",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/photo-1573496359142-b8d87734a5a2.jpg"],
  },
  "erp-accounting": {
    logoSrc: "/logos/platforms/zoho-inventory.svg",
    heroImage: "/images/TECHNOLOGY-ENGINEERING.webp",
    deliverablesImage: "/images/photo-1573164713988-8665fc963095.jpg",
    caseStudySlug: "gt-diagnostics",
    relatedImages: ["/images/CRM-INTEGRATIONS.webp", "/images/CONNECTED-AUTOMATED.webp", "/images/MANAGED-TECHNOLOGY.webp"],
  },
  "website-forms": {
    logoSrc: "/logos/platforms/zoho.svg",
    heroImage: "/images/Digital-Experiences-Built-to-Perform.webp",
    deliverablesImage: "/images/thely-banner.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/DIGITAL-GROWTH.webp", "/images/CRM-INTEGRATIONS.webp", "/images/thely-banner.jpg"],
  },
  "zoho-or-salesforce": {
    heroImage: "/images/Technology-That-Moves-Business-Forward.webp",
    deliverablesImage: "/images/photo-1531403009284-440f080d1e12.jpg",
    caseStudySlug: "the-ly",
    relatedImages: ["/images/BUILT-FOR-BUSINESS-IMPACT.webp", "/images/INTELLIGENT-BY-DESIGN.webp", "/images/CONNECTED-AUTOMATED.webp"],
  },
};

export function PlatformTemplate({ data }: { data: CxTopicPageData }) {
  const isSalesforce = data.slug === "salesforce";
  const isChooser = data.slug === "zoho-or-salesforce";

  const visuals = PLATFORM_VISUALS[data.slug] ?? PLATFORM_VISUALS["zoho-one"];
  const logoSrc = visuals.logoSrc ?? (isSalesforce ? "/logos/platforms/salesforce.svg" : "/logos/platforms/zoho.svg");

  const partnerBadge = isSalesforce
    ? "Salesforce Consulting Partner"
    : isChooser
      ? "Zoho Authorised Partner & Salesforce Consulting Partner"
      : "Zoho Authorised Partner";

  const publicStudies = getPublicCaseStudies();
  const featuredStudy =
    publicStudies.find((cs) => cs.slug === visuals.caseStudySlug) ?? publicStudies[0];

  const siblings = Object.values(PLATFORM_PAGES)
    .filter((p) => p.slug !== data.slug)
    .slice(0, 8)
    .map((p) => ({
      label: p.title,
      href: `/platforms/${p.slug}`,
      image: PLATFORM_VISUALS[p.slug]?.heroImage,
    }));

  const relatedCards: RelatedCardItem[] = [
    {
      category: "Service",
      title: "System Implementation",
      description: `Production rollout & blueprint setup for ${data.title}.`,
      href: "/services/system-implementation",
      image: visuals.relatedImages[0],
    },
    {
      category: "Service",
      title: "Systems Integration",
      description: "Connect WhatsApp, telephony, ERP, and payment gateways.",
      href: "/services/systems-integration",
      image: visuals.relatedImages[1],
    },
    {
      category: "Comparison",
      title: "Zoho or Salesforce?",
      description: "How we choose the right platform for your scale and goals.",
      href: "/platforms/zoho-or-salesforce",
      image: visuals.relatedImages[2],
    },
  ];

  const eyebrow = `PLATFORMS / ${data.title.toUpperCase()}`;

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      {/* 1. What the platform does + 4. Partner badge */}
      <InnerPageHero
        eyebrow={eyebrow}
        title={data.title}
        description={data.description}
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Platforms", href: "/platforms/zoho-one" },
          { label: data.title },
        ]}
      >
        <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.08] border border-white/15">
          {!isChooser && (
            <span className="w-14 h-6 rounded bg-white px-1.5 py-0.5 flex items-center justify-center">
              <img src={logoSrc} alt={data.title} className="w-full h-full object-contain" />
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBFC6B]">
            <Award className="w-3.5 h-3.5" />
            {partnerBadge}
          </span>
        </div>
      </InnerPageHero>

      {/* 2. Applications / Capabilities we implement */}
      <section className="py-16 sm:py-24 bg-[#FAF5F0] border-b border-black/8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block">
              Applications &amp; Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              What Better Insights CX Implements
            </h2>
            <div className="space-y-4 pt-2">
              {data.highlights.map((item) => (
                <div key={item.title} className="rounded-3xl bg-white p-6 border border-black/8 shadow-sm">
                  <h3 className="text-lg font-bold text-[#1B1411]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#66574F] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#1B1411] text-[#FAF5F0] overflow-hidden border border-white/10">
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
                Implementation Deliverables
              </span>
              <h3 className="text-xl font-bold mb-5">What you get</h3>
              <ul className="space-y-3.5">
                {data.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] mt-0.5 flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How it connects to the rest of your stack */}
      <section className="py-16 sm:py-20 bg-[#1B1411] text-[#FAF5F0] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-2">
            Connected Stack
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] mb-8">
            How {data.title} connects across your business
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {["Sales", "Support", "HR", "Finance", "Operations"].map((dept, idx) => (
              <div key={dept} className="rounded-2xl bg-[#241C18] border border-white/10 p-5">
                <span className="text-xs font-bold text-[#CBFC6B] tabular-nums">0{idx + 1}</span>
                <div className="text-lg font-bold text-[#FAF5F0] mt-1">{dept}</div>
                <p className="mt-1 text-xs text-[#B8ABA3]">
                  Two-way synchronized workflows &amp; reporting.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page CTA */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#1B1411]">
        <MidPageCTA contextLabel={data.title} />
      </div>

      {/* 5. Case study on this platform */}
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
                  Platform Case Study · {featuredStudy.industry}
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

      {/* Related Services & Platforms (3 cards) */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#EEE5DC]">
        <RelatedServicesPlatforms cards={relatedCards} />
      </div>

      {/* Sibling Navigation Grid */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#FAF5F0]">
        <SiblingNavigation heading="Explore other platforms & integrations" items={siblings} />
      </div>

      {/* 6. Universal Closing CTA */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#1B1411]">
        <ClosingCTA sourceContext={`Platforms / ${data.title}`} />
      </div>
    </div>
  );
}
