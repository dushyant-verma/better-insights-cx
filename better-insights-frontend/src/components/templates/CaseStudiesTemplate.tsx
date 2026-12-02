"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Quote } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import { getPublicCaseStudies } from "@/lib/data/cx-case-studies";

const VERIFIED_TESTIMONIALS = [
  {
    quote:
      "A truly collaborative partner. Better Insights modernized our patient management and diagnostic reporting infrastructure with zero disruption to daily clinical operations.",
    author: "Dr. Rajesh Sharma",
    role: "Medical Director, GT Diagnostics",
  },
  {
    quote:
      "Their team transformed our digital presence into a high-performing online storefront. Seamless ordering, refined aesthetic, and genuine measurable revenue impact.",
    author: "Eileen Brennan",
    role: "Founder & Creative Director, Stylebar Ireland",
  },
  {
    quote:
      "An exceptional team that truly listens. They elevated our digital festival experience and gave thousands of attendees an effortless way to engage.",
    author: "David C. Gallagher",
    role: "Festival Director, Old Fort Quarter Festival",
  },
];

export function CaseStudiesListingTemplate() {
  const publicStudies = useMemo(() => getPublicCaseStudies(), []);

  const [industry, setIndustry] = useState<string>("All");
  const [need, setNeed] = useState<string>("All");
  const [platform, setPlatform] = useState<string>("All");

  const industries = useMemo(
    () => ["All", ...Array.from(new Set(publicStudies.map((cs) => cs.industry)))],
    [publicStudies]
  );
  const needs = useMemo(
    () => ["All", ...Array.from(new Set(publicStudies.map((cs) => cs.need)))],
    [publicStudies]
  );
  const platforms = useMemo(
    () => ["All", ...Array.from(new Set(publicStudies.map((cs) => cs.platform)))],
    [publicStudies]
  );

  const hasActiveFilters = industry !== "All" || need !== "All" || platform !== "All";

  const filtered = useMemo(
    () =>
      publicStudies.filter(
        (cs) =>
          (industry === "All" || cs.industry === industry) &&
          (need === "All" || cs.need === need) &&
          (platform === "All" || cs.platform === platform)
      ),
    [publicStudies, industry, need, platform]
  );

  const featuredStudy = useMemo(
    () => publicStudies.find((cs) => cs.featured) ?? publicStudies[0],
    [publicStudies]
  );

  const resetFilters = () => {
    setIndustry("All");
    setNeed("All");
    setPlatform("All");
  };

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      {/* 1. Hero */}
      <InnerPageHero
        eyebrow="Case Studies"
        title="Client stories"
        description="How businesses moved from scattered tools to one connected system."
        variant="dark"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
      />

      {/* 2. Filter Bar + 3. Featured Case Study + 4. Card Grid */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* 2. Filter bar: Industry · Need · Platform */}
          <div className="rounded-3xl bg-white p-6 border border-black/8 mb-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="filter-industry"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-2"
                >
                  Industry
                </label>
                <select
                  id="filter-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-[#FAF5F0] text-[#1B1411] focus:outline-none focus:ring-2 focus:ring-[#1B1411]"
                >
                  {industries.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-need"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-2"
                >
                  Need
                </label>
                <select
                  id="filter-need"
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-[#FAF5F0] text-[#1B1411] focus:outline-none focus:ring-2 focus:ring-[#1B1411]"
                >
                  {needs.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-platform"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-2"
                >
                  Platform
                </label>
                <select
                  id="filter-platform"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-[#FAF5F0] text-[#1B1411] focus:outline-none focus:ring-2 focus:ring-[#1B1411]"
                >
                  {platforms.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-black/8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#66574F]">
              <span>
                Showing <strong className="text-[#1B1411]">{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "client story" : "client stories"}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1B1411] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear filters</span>
                </button>
              )}
            </div>
          </div>

          {/* 3. Featured case study */}
          {!hasActiveFilters && featuredStudy && (
            <div className="mb-12 rounded-3xl bg-[#1B1411] text-[#FAF5F0] overflow-hidden border border-white/10 shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-[#261D19]">
                  <img
                    src={featuredStudy.featuredVisual}
                    alt={featuredStudy.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#CBFC6B]">
                      <span>Featured Case Study</span>
                      <span className="text-white/40">·</span>
                      <span className="text-[#D8CFC8]">{featuredStudy.industry}</span>
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl font-bold leading-tight text-[#FAF5F0]">
                      {featuredStudy.headline}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-[#D8CFC8] leading-relaxed">
                      {featuredStudy.summaryLine}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-end justify-between gap-6">
                    <div>
                      <div className="text-4xl sm:text-5xl font-bold text-[#CBFC6B] leading-none">
                        {featuredStudy.results[0].metric}
                      </div>
                      <div className="mt-1.5 text-xs sm:text-sm text-[#D8CFC8]">
                        {featuredStudy.results[0].label}
                      </div>
                    </div>
                    <Link
                      href={`/case-studies/${featuredStudy.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#CBFC6B] text-[#1B1411] px-5 py-2.5 text-sm font-semibold hover:bg-[#d8fd8c] transition-colors"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. Card grid, 3 per row on desktop, Acxiom card style */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-black/8 p-12 text-center">
              <p className="text-lg font-semibold text-[#1B1411]">
                No case studies match your selected filters.
              </p>
              <p className="mt-2 text-sm text-[#66574F]">
                Try broadening your Industry, Need, or Platform selection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1B1411] text-[#FAF5F0] px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset all filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((cs) => (
                <article
                  key={cs.slug}
                  className="group rounded-3xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    <Link href={`/case-studies/${cs.slug}`} className="block aspect-[16/10] bg-[#EEE5DC] overflow-hidden">
                      <img
                        src={cs.featuredVisual}
                        alt={cs.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </Link>
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#66574F]">
                        <span>CASE STUDY</span>
                        <span>{cs.publishedDate}</span>
                      </div>
                      <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#1B1411] leading-snug">
                        <Link href={`/case-studies/${cs.slug}`} className="hover:underline">
                          {cs.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm text-[#66574F] leading-relaxed line-clamp-2">
                        {cs.summaryLine}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-black/8 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#EEE5DC] text-[#1B1411] text-[11px] font-medium">
                        {cs.industry}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF5F0] border border-black/10 text-[#66574F] text-[11px] font-medium">
                        {cs.platform}
                      </span>
                    </div>
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B1411] hover:underline"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Testimonial strip */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEE5DC]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66574F]">
              Client Perspectives
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1B1411]">
              What clients say after go-live
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="rounded-3xl bg-white p-7 border border-black/8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-[#66574F] mb-3" />
                  <p className="text-sm sm:text-[15px] text-[#1B1411] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-black/8">
                  <div className="text-sm font-bold text-[#1B1411]">{item.author}</div>
                  <div className="text-xs text-[#66574F]">{item.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA band */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#1B1411] text-[#FAF5F0] text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Want one connected system across your business?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#D8CFC8]">
            Walk through your current tools and workflows with a CX Architect.
          </p>
          <div className="mt-7 flex justify-center">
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
