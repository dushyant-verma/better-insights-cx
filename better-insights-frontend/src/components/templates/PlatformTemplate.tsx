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
import { PORTFOLIO_PROJECTS } from "@/lib/data/portfolio";

export function PlatformTemplate({ data }: { data: CxTopicPageData }) {
  const isSalesforce = data.slug === "salesforce";
  const isChooser = data.slug === "zoho-or-salesforce";

  const logoSrc = isSalesforce
    ? "/logos/platforms/salesforce.svg"
    : "/logos/platforms/zoho.svg";

  const partnerBadge = isSalesforce
    ? "Salesforce Consulting Partner"
    : isChooser
      ? "Zoho Authorised Partner & Salesforce Consulting Partner"
      : "Zoho Authorised Partner";

  const featuredStudy = PORTFOLIO_PROJECTS[0];

  const siblings = Object.values(PLATFORM_PAGES)
    .filter((p) => p.slug !== data.slug)
    .slice(0, 8)
    .map((p) => ({
      label: p.title,
      href: `/platforms/${p.slug}`,
    }));

  const relatedCards: RelatedCardItem[] = [
    {
      category: "Service",
      title: "System Implementation",
      description: `Production rollout & blueprint setup for ${data.title}.`,
      href: "/services/practice/system-implementation",
    },
    {
      category: "Service",
      title: "Systems Integration",
      description: "Connect WhatsApp, telephony, ERP, and payment gateways.",
      href: "/services/practice/systems-integration",
    },
    {
      category: "Comparison",
      title: "Zoho or Salesforce?",
      description: "How we choose the right platform for your scale and goals.",
      href: "/platforms/zoho-or-salesforce",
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
      <section className="py-16 sm:py-24 bg-[#FAF5F0] border-b border-black/8">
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

          <div className="lg:col-span-5 rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-7 sm:p-9">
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
      </section>

      {/* 3. How it connects to the rest of your stack */}
      <section className="py-16 sm:py-20 bg-[#1B1411] text-[#FAF5F0]">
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
      <MidPageCTA contextLabel={data.title} />

      {/* 5. Case study on this platform */}
      <section className="py-14 sm:py-16 bg-[#FAF5F0] border-b border-black/8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-white border border-black/8 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
              Platform Case Study
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[#1B1411]">{featuredStudy.title}</h3>
            <p className="mt-2 text-sm text-[#66574F]">{featuredStudy.cardOverview}</p>
          </div>
          <Link
            href={`/case-studies/${featuredStudy.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B1411] text-[#FAF5F0] text-sm font-semibold flex-shrink-0"
          >
            <span>Read Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Related Services & Platforms (3 cards) */}
      <RelatedServicesPlatforms cards={relatedCards} />

      {/* Sibling Navigation Grid */}
      <SiblingNavigation heading="Explore other platforms & integrations" items={siblings} />

      {/* 6. Universal Closing CTA */}
      <ClosingCTA sourceContext={`Platforms / ${data.title}`} />
    </div>
  );
}

