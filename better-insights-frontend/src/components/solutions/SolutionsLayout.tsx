"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Database,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import {
  ClosingCTA,
  FAQAccordion,
  type FaqItem,
} from "@/components/templates/shared/TemplateBlocks";
import { getPublicCaseStudies } from "@/lib/data/cx-case-studies";
import type { SolutionPageData } from "@/lib/data/solutions-catalog";
import {
  getSection10Config,
  getSolutionHeroImage,
  getSolutionHref,
} from "@/lib/data/solutions-section10";

interface SolutionsLayoutProps {
  data: SolutionPageData;
  allSolutions: SolutionPageData[];
}

export function SolutionsLayout({ data, allSolutions }: SolutionsLayoutProps) {
  const cfg = getSection10Config(data);
  const publicStudies = getPublicCaseStudies();
  const caseStudy =
    publicStudies.find((cs) => cs.slug === cfg.relatedCaseStudySlug) ?? publicStudies[0];

  const isIndustry = data.category === "by-industry";
  const isRole = data.category === "by-role";
  const isStage = data.category === "by-stage";

  const eyebrow = `SOLUTIONS / ${data.title.toUpperCase()}`;

  const painHeading = isIndustry
    ? `Where ${data.title} businesses leak`
    : isStage && cfg.painHeading
      ? cfg.painHeading
      : "Sound familiar?";

  const outcomesHeading = isRole ? "How we help you win" : "How we solve it";

  const siblings = allSolutions
    .filter((s) => s.category === data.category && s.slug !== data.slug)
    .map((s) => ({
      title: s.title,
      description: s.description,
      href: getSolutionHref(s),
      image: getSolutionHeroImage(s.slug),
    }));

  const siblingHeading =
    data.category === "by-need"
      ? "Other Needs"
      : data.category === "by-industry"
        ? "More Industries"
        : data.category === "by-role"
          ? "Other Roles"
          : "Other Stage";

  const faqs: FaqItem[] = cfg.faqs;

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411] overflow-x-hidden">
      {/* 01 & 02. Eyebrow / Breadcrumb + Hero Section */}
      <section className="relative bg-[#1B1411] text-[#FAF5F0] pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          {/* 01. Eyebrow & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#CBFC6B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
              {eyebrow}
            </span>
            <nav aria-label="Breadcrumb" className="text-xs text-[#B8ABA3] flex items-center gap-2">
              <Link href="/" className="hover:text-[#FAF5F0] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/solutions" className="hover:text-[#FAF5F0] transition-colors">
                Solutions
              </Link>
              <span>/</span>
              <span>{data.categoryLabel}</span>
              <span>/</span>
              <span className="text-[#FAF5F0] font-medium">{data.title}</span>
            </nav>
          </div>

          {/* 02. Hero Content + Before/After Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#FAF5F0]">
                {cfg.heroHeadline}
              </h1>
              <p className="mt-5 text-base sm:text-xl text-[#D8CFC8] leading-relaxed max-w-2xl">
                {cfg.heroPromise}
              </p>

              {/* Role-specific: what the role is measured on */}
              {isRole && cfg.measuredOn && cfg.measuredOn.length > 0 && (
                <div className="mt-6 rounded-2xl bg-[#241C18] border border-white/10 p-4 sm:p-5 max-w-2xl">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#CBFC6B] mb-2.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>What you are measured on</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cfg.measuredOn.map((metric) => (
                      <span
                        key={metric}
                        className="px-3 py-1 rounded-full bg-[#14100E] border border-white/10 text-xs text-[#FAF5F0]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BlobButton
                  label="Talk to a CX Architect"
                  onClick={() => openMarketingPlanModal()}
                  variant="primary"
                  size="lg"
                />
                {caseStudy && (
                  <Link
                    href={`/case-studies/${caseStudy.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-[#FAF5F0] hover:border-[#CBFC6B] hover:text-[#CBFC6B] transition-colors"
                  >
                    <span>See a case study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Small Before / After Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#241C18] border border-white/12 overflow-hidden shadow-xl">
                {cfg.heroImage && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#14100E]">
                    <img
                      src={cfg.heroImage}
                      alt={cfg.heroHeadline}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241C18] via-[#241C18]/35 to-transparent" />
                    <span className="absolute bottom-3 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBFC6B]">
                      Before → After Transformation
                    </span>
                  </div>
                )}

                <div className="p-6 sm:p-7">
                  {/* Before: Scattered Sources */}
                  <div className="rounded-2xl bg-[#14100E] border border-white/10 p-4">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-amber-300/90 mb-2.5">
                      Before · Scattered &amp; Manual
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {cfg.beforeItems.map((item) => (
                        <div
                          key={item}
                          className="rounded-lg bg-[#241C18] border border-white/8 px-3 py-2 text-xs text-[#D8CFC8] truncate"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Animated Connector */}
                  <div className="my-3 flex items-center justify-center">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#CBFC6B]/15 border border-[#CBFC6B]/30 text-[11px] font-semibold text-[#CBFC6B]">
                      <Workflow className="w-3.5 h-3.5" />
                      <span>BICX Connected Architecture</span>
                    </div>
                  </div>

                  {/* After: Unified Pipeline */}
                  <div className="rounded-2xl bg-[#14100E] border border-[#CBFC6B]/40 p-4">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#CBFC6B] mb-2">
                      After · Governed &amp; Live
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#FAF5F0]">{cfg.afterLabel}</span>
                      <CheckCircle2 className="w-5 h-5 text-[#CBFC6B] flex-shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Statistics Band */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#EEE5DC] border-b border-black/8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.stats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-black/8 p-7 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B1411]">
                    {stat.value}
                  </div>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#1B1411] leading-relaxed">
                    {stat.label}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-black/8 text-[11px] font-medium text-[#66574F]">
                  Source: {stat.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Sound Familiar? (or Where [Industry] Businesses Leak / Stage Situation) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
              {isIndustry ? `${data.title} Friction Points` : isStage ? "Current Reality" : "The Reality"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              {painHeading}
            </h2>
          </div>

          {/* Industry Sub-Segments Row */}
          {isIndustry && cfg.subSegments && cfg.subSegments.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#66574F] mr-1">
                Sub-segments we serve:
              </span>
              {cfg.subSegments.map((seg) => (
                <span
                  key={seg}
                  className="px-3.5 py-1.5 rounded-full bg-[#EEE5DC] text-[#1B1411] text-xs font-semibold border border-black/8"
                >
                  {seg}
                </span>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.painPoints.map((point, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-black/8 p-7 shadow-sm flex flex-col gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-[#1B1411]" />
                <p className="text-base font-medium text-[#1B1411] leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. How We Solve It (Exactly 3 Outcome Cards + Role "What you'll get") */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#1B1411] text-[#FAF5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-2">
              Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#FAF5F0]">
              {outcomesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.outcomeCards.map((card, idx) => (
              <div
                key={card.title}
                className="group rounded-3xl bg-[#241C18] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-[#CBFC6B]/50 transition-colors"
              >
                {card.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#14100E]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#241C18]/80 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-7 sm:p-8 flex-1">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#CBFC6B] text-[#1B1411] text-xs font-bold mb-5">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-[#FAF5F0]">{card.title}</h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#D8CFC8] leading-relaxed">
                    {card.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Role-specific: What you'll get */}
          {isRole && cfg.roleDeliverable && (
            <div className="mt-10 rounded-3xl bg-[#241C18] border border-[#CBFC6B]/35 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#CBFC6B] mb-2">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>What You&apos;ll Get</span>
                </div>
                <h3 className="text-2xl font-bold text-[#FAF5F0]">{cfg.roleDeliverable.title}</h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#D8CFC8] leading-relaxed">
                  {cfg.roleDeliverable.description}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cfg.roleDeliverable.metrics.map((m) => (
                  <div
                    key={m}
                    className="rounded-2xl bg-[#14100E] border border-white/10 px-4 py-3 text-xs font-medium text-[#FAF5F0] flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] flex-shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 06. What We Connect (System Architecture Diagram + Industry Journey + Data Protection) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
              System Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              What we connect
            </h2>
          </div>

          {/* Industry Typical Customer Journey */}
          {isIndustry && cfg.industryJourney && cfg.industryJourney.length > 0 && (
            <div className="mb-8 rounded-3xl bg-[#EEE5DC] border border-black/8 p-6 sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-4">
                Typical {data.title} Customer Journey
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {cfg.industryJourney.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="px-4 py-2 rounded-full bg-white border border-black/10 text-sm font-semibold text-[#1B1411]">
                      {step}
                    </span>
                    {idx < cfg.industryJourney!.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#66574F] flex-shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Connected Diagram: Sources -> Core CRM/Stack -> Dashboards & Teams */}
          <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-center">
              {/* Left: Sources */}
              <div className="lg:col-span-4 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-3">
                  1. Sources &amp; Inputs
                </div>
                {cfg.architecture.sources.map((src) => (
                  <div
                    key={src}
                    className="rounded-xl bg-[#FAF5F0] border border-black/10 px-4 py-3 text-sm font-medium text-[#1B1411] flex items-center justify-between"
                  >
                    <span>{src}</span>
                    <ArrowRight className="w-4 h-4 text-[#66574F] hidden lg:block" />
                  </div>
                ))}
              </div>

              {/* Center: Core Hub */}
              <div className="lg:col-span-3 flex flex-col items-center justify-center">
                <div className="w-full rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-6 text-center border-2 border-[#CBFC6B] shadow-md">
                  <Database className="w-7 h-7 text-[#CBFC6B] mx-auto mb-3" />
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#CBFC6B] mb-1">
                    2. Core System
                  </div>
                  <div className="text-base sm:text-lg font-bold">{cfg.architecture.coreHub}</div>
                </div>
              </div>

              {/* Right: Dashboards & Teams */}
              <div className="lg:col-span-4 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#66574F] mb-3">
                  3. Teams &amp; Dashboards
                </div>
                {cfg.architecture.outputs.map((out) => (
                  <div
                    key={out}
                    className="rounded-xl bg-[#EEE5DC] border border-black/10 px-4 py-3 text-sm font-medium text-[#1B1411] flex items-center gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1B1411] flex-shrink-0" />
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Industry Data Protection Note */}
          {isIndustry && cfg.dataProtectionNote && (
            <div className="mt-6 rounded-2xl bg-[#EEE5DC] border border-black/10 px-5 py-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1B1411] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#1B1411] leading-relaxed">
                <strong className="font-semibold">Data Protection:</strong> {cfg.dataProtectionNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 07. How It Works (4 Steps + Our Approach Link, or Phased Plan for Stage) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEE5DC] border-y border-black/8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
                {isStage ? "Phased Execution Plan" : "Delivery Framework"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
                {isStage ? "How we execute this stage" : "How it works"}
              </h2>
            </div>
            <Link
              href="/approach"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B1411] hover:underline"
            >
              <span>Explore Our Approach</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isStage && cfg.stagePhases ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cfg.stagePhases.map((p) => (
                <div key={p.phase} className="rounded-3xl bg-white border border-black/8 p-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#66574F]">
                    {p.phase}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#1B1411]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#66574F] leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  step: "01",
                  title: "Discover",
                  detail: "Map your current channels, bottlenecks, and team handoffs.",
                },
                {
                  step: "02",
                  title: "Architect",
                  detail: "Design the unified data model, rules, and platform blueprint.",
                },
                {
                  step: "03",
                  title: "Build & Integrate",
                  detail: "Configure CRM, automations, and live API connections.",
                },
                {
                  step: "04",
                  title: "Optimize",
                  detail: "Train teams, monitor adoption, and refine workflows continuously.",
                },
              ].map((item) => (
                <div key={item.step} className="rounded-3xl bg-white border border-black/8 p-6">
                  <span className="text-xs font-bold text-[#66574F]">{item.step}</span>
                  <h3 className="mt-2 text-lg font-bold text-[#1B1411]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#66574F] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 08. Case Study Teaser */}
      {caseStudy && (
        <section id="case-study-teaser" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="rounded-3xl bg-[#1B1411] text-[#FAF5F0] overflow-hidden border border-white/10 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 min-h-[240px] bg-[#241C18]">
                <img
                  src={caseStudy.featuredVisual}
                  alt={caseStudy.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBFC6B]">
                    Case Study · {caseStudy.industry}
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#FAF5F0] leading-tight">
                    {caseStudy.headline}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#D8CFC8]">
                    {caseStudy.clientLabel} — {caseStudy.summaryLine}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-[#CBFC6B]">
                      {caseStudy.results[0].metric}
                    </span>
                    <span className="text-xs text-[#D8CFC8]">{caseStudy.results[0].label}</span>
                  </div>
                  <Link
                    href={`/case-studies/${caseStudy.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#CBFC6B] text-[#1B1411] px-5 py-2.5 text-sm font-semibold hover:bg-[#d9fd8f] transition-colors"
                  >
                    <span>Read the story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 09. Mid-page CTA Band (Consistent across all 25 Solutions pages) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#1B1411] text-[#FAF5F0] border-y border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-2">
              Next Step · {data.title}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#FAF5F0]">
              Ready to stop losing leads?
            </h2>
          </div>
          <BlobButton
            label="Talk to a CX Architect"
            onClick={() => openMarketingPlanModal()}
            variant="primary"
            size="md"
          />
        </div>
      </section>

      {/* 10. Related Services & Platforms (3 cards: Service, Platform, Industry) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEE5DC] border-b border-black/8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
              Connected Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              Related services &amp; platforms
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { category: "Related Service", ...cfg.relatedService },
              { category: "Related Platform", ...cfg.relatedPlatform },
              { category: isIndustry ? "Related Solution" : "Related Industry", ...cfg.relatedIndustry },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-3xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between hover:border-[#1B1411]/30 transition-all shadow-sm"
              >
                <div>
                  {card.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF5F0]">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-7 pb-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#66574F]">
                      <Layers className="w-3.5 h-3.5" />
                      {card.category}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-[#1B1411] group-hover:underline">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#66574F] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
                <div className="p-7 pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B1411]">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      <div className="px-4 sm:px-6 lg:px-8">
        <FAQAccordion faqs={faqs} heading={`FAQs · ${data.title}`} />
      </div>

      {/* 12. Insights (3 related articles or guides) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEE5DC] border-t border-black/8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
              Insights &amp; Guides
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B1411]">
              Related reading for {data.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.insights.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="group rounded-3xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between hover:border-[#1B1411]/30 transition-all"
              >
                <div>
                  {article.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF5F0]">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-7 pb-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#66574F]">
                      <BookOpen className="w-3.5 h-3.5" />
                      {article.tag}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#1B1411] group-hover:underline">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#66574F] leading-relaxed">{article.summary}</p>
                  </div>
                </div>
                <span className="p-7 pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B1411]">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Other Needs / More Industries / Other Roles / Other Stage */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
              Explore Further
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B1411]">{siblingHeading}</h2>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              siblings.length === 1 ? "lg:grid-cols-1 max-w-2xl" : "lg:grid-cols-3"
            } gap-5`}
          >
            {siblings.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-white border border-black/10 overflow-hidden flex flex-col justify-between hover:border-[#1B1411] transition-colors"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEE5DC]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#1B1411] group-hover:underline">
                        {item.title}
                      </h3>
                      <Sparkles className="w-4 h-4 text-[#66574F] flex-shrink-0" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#66574F] line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="p-6 pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1411]">
                  <span>View solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Final CTA: Short Requirement Form (Pre-filled) */}
      <div className="px-4 sm:px-6 lg:px-8 bg-[#1B1411]">
        <ClosingCTA
          headline={`Ready to solve "${data.title}"?`}
          sourceContext={`${data.categoryLabel}: ${data.title}`}
          ctaLabel="Talk to a CX Architect"
        />
      </div>
    </div>
  );
}
