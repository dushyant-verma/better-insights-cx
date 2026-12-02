"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import type { CxTopicPageData } from "@/lib/data/cx-pages";

export function CxTopicPage({ data }: { data: CxTopicPageData }) {
  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow={data.eyebrow}
        title={data.title}
        description={data.description}
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: data.parentLabel, href: data.parentHref },
          { label: data.title },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B1411]">
              How Better Insights CX Delivers This
            </h2>
            <div className="grid grid-cols-1 gap-5">
              {data.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white p-6 sm:p-7 border border-black/8 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-[#1B1411] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#66574F] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-7 sm:p-9 border border-white/10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#CBFC6B] mb-3">
              Key Deliverables
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">
              What you get with BICX
            </h3>
            <ul className="space-y-3.5 mb-8">
              {data.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[14.5px] text-white/85">
                  <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] mt-1 flex-shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-white/15 space-y-3">
              <button
                type="button"
                onClick={() => openMarketingPlanModal()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#CBFC6B] text-[#111113] font-semibold text-sm px-6 py-3.5 hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>Talk to a CX Architect</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href={data.parentHref}
                className="block text-center text-xs text-white/65 hover:text-[#CBFC6B] transition-colors pt-1"
              >
                Explore all {data.parentLabel} →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

