"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ArrowRight, Layers, Wrench } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import type { SolutionPageData } from "@/lib/data/solutions-catalog";
import { PORTFOLIO_PROJECTS } from "@/lib/data/portfolio";

export function SolutionPageTemplate({ data }: { data: SolutionPageData }) {
  const relatedStudy = data.relatedCaseStudySlug
    ? PORTFOLIO_PROJECTS.find((p) => p.slug === data.relatedCaseStudySlug)
    : undefined;

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow={data.eyebrow}
        title={data.headline}
        description={data.description}
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions/by-need/stop-losing-leads" },
          { label: data.categoryLabel },
          { label: data.title },
        ]}
      />

      {/* Business Problem & What BICX Connects */}
      <section className="py-16 sm:py-24 border-b border-black/8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Problem Statement */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-7 sm:p-9 border border-white/10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#CBFC6B] mb-4">
              <AlertTriangle className="w-4 h-4" />
              The Business Challenge
            </span>
            <h2 className="text-2xl font-bold text-[#FAF5F0] mb-5">
              {data.problemTitle}
            </h2>
            <ul className="space-y-4">
              {data.problemPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#B8ABA3] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B] mt-2 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: What BICX Delivers */}
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block">
              BICX Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1B1411]">
              {data.deliverablesTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 pt-2">
              {data.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 border border-black/8 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-[#1B1411]">{item.title}</h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#66574F] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Platforms, Services & Outcomes */}
      <section className="py-16 sm:py-20 bg-[#EEE5DC] border-b border-black/8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Platforms */}
          <div className="rounded-3xl bg-white p-7 border border-black/8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-4">
              <Layers className="w-4 h-4 text-[#1B1411]" />
              Recommended Platforms
            </span>
            <div className="space-y-2.5">
              {data.recommendedPlatforms.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAF5F0] hover:bg-[#1B1411] hover:text-[#FAF5F0] text-sm font-semibold transition-colors"
                >
                  <span>{p.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="rounded-3xl bg-white p-7 border border-black/8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-4">
              <Wrench className="w-4 h-4 text-[#1B1411]" />
              Relevant Services
            </span>
            <div className="space-y-2.5">
              {data.recommendedServices.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAF5F0] hover:bg-[#1B1411] hover:text-[#FAF5F0] text-sm font-semibold transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Business Outcomes */}
          <div className="rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-7">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#CBFC6B] mb-4">
              Business Outcomes
            </span>
            <ul className="space-y-3.5">
              {data.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] mt-0.5 flex-shrink-0" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Case Study (When Verified) */}
      {relatedStudy && (
        <section className="py-16 sm:py-20 bg-[#FAF5F0] border-b border-black/8">
          <div className="max-w-7xl mx-auto">
            <div className="rounded-3xl bg-white border border-black/8 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
                  Verified Case Study
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#1B1411]">
                  {relatedStudy.title}
                </h3>
                <p className="mt-2 text-sm text-[#66574F] leading-relaxed">
                  {relatedStudy.cardOverview}
                </p>
              </div>
              <Link
                href={`/case-studies/${relatedStudy.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B1411] text-[#FAF5F0] text-sm font-semibold hover:opacity-90 flex-shrink-0"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="py-16 sm:py-24 bg-[#1B1411] text-[#FAF5F0]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
            Ready to solve {data.title.toLowerCase()}?
          </h2>
          <p className="mt-4 text-base text-[#B8ABA3] max-w-xl mx-auto">
            Speak directly with a BICX CX Architect to map your current tools and design a unified solution.
          </p>
          <div className="mt-8 flex justify-center">
            <BlobButton
              label="Talk to a CX Architect"
              onClick={() => openMarketingPlanModal()}
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

