"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Quote, ChevronLeft, ChevronRight, Mail, MessageCircle } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import { PageEyebrow } from "@/components/templates/shared/TemplateBlocks";
import { getPublicCaseStudies, type CxCaseStudyItem } from "@/lib/data/cx-case-studies";

export function CaseStudyTemplate({ study }: { study: CxCaseStudyItem }) {
  const [shareUrl, setShareUrl] = useState("");
  const [mobileSlide, setMobileSlide] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, []);

  const relatedStudies = getPublicCaseStudies().filter((cs) => cs.slug !== study.slug).slice(0, 3);
  const encodedUrl = encodeURIComponent(shareUrl || `https://betterinsights.in/case-studies/${study.slug}`);
  const encodedTitle = encodeURIComponent(study.headline);

  const shareLinks = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: null,
      glyph: "in",
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      icon: MessageCircle,
      glyph: "",
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: null,
      glyph: "𝕏",
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
      icon: Mail,
      glyph: "",
    },
  ];

  const handlePrevSlide = () => {
    setMobileSlide((prev) => (prev - 1 + relatedStudies.length) % relatedStudies.length);
  };

  const handleNextSlide = () => {
    setMobileSlide((prev) => (prev + 1) % relatedStudies.length);
  };

  return (
    <article className="bg-[#FAF5F0] text-[#1B1411]">
      {/* =================================================================
          SECTION 2 – CASE STUDY HERO (Minimal Editorial, No Hero Image)
         ================================================================= */}
      <section className="bg-[#FAF5F0] text-[#1B1411] pt-36 pb-14 sm:pt-44 sm:pb-20 border-b border-black/8">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#66574F]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1B1411]" aria-hidden="true" />
            <span>CASE STUDIES / {study.industry.toUpperCase()}</span>
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.035em] leading-[1.06] text-[#1B1411]">
            {study.headline}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#66574F] max-w-3xl leading-relaxed">
            {study.summaryLine}
          </p>

          {/* Social Sharing: LinkedIn, WhatsApp, X, Email */}
          <div className="mt-8 pt-6 border-t border-black/8 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#66574F] mr-2">
              Share
            </span>
            {shareLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Email" ? undefined : "_blank"}
                  rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={`Share on ${item.label}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-black/10 hover:border-[#1B1411] text-xs font-semibold text-[#1B1411] transition-colors"
                >
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : <span className="font-bold">{item.glyph}</span>}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3 – THE CHALLENGE (Narrow Centred Column, No Heading)
         ================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAF5F0]">
        <div className="max-w-3xl mx-auto space-y-7">
          <p className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-snug text-[#1B1411]">
            {study.challengeParagraph1}
          </p>
          <p className="text-xl sm:text-2xl font-normal tracking-[-0.015em] leading-relaxed text-[#66574F]">
            {study.challengeParagraph2}
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 4 – FULL-WIDTH VISUAL
         ================================================================= */}
      <section className="pb-16 sm:pb-24 bg-[#FAF5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-[#EEE5DC] border border-black/8 shadow-sm">
            <img
              src={study.featuredVisual}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5 – THE SOLVE: HOW WE HELPED (Dark Band + 3 Result Cards)
         ================================================================= */}
      <section className="py-20 sm:py-28 bg-[#1B1411] text-[#FAF5F0]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <PageEyebrow label="THE SOLVE" />
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0]">
              How we helped
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#B8ABA3] leading-relaxed">
              {study.howWeHelped}
            </p>
          </div>

          {/* Right Column: Three Prominent Result Cards (Stack vertically on mobile) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {study.results.map((r) => (
              <div
                key={r.label}
                className="rounded-2xl bg-[#241C18] border border-white/10 p-6 sm:p-7 flex flex-col justify-between min-h-[170px]"
              >
                <div className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#CBFC6B] tabular-nums leading-none">
                  {r.metric}
                </div>
                <p className="mt-6 text-sm text-[#B8ABA3] leading-snug">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6 – CLOSING STATEMENT
         ================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAF5F0] border-b border-black/8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-tight text-[#1B1411]">
            {study.closingStatementPrefix}
            <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[#CBFC6B] text-[#1B1411]">
              {study.closingStatementHighlight}
            </span>
            {study.closingStatementSuffix || ""}
          </p>
        </div>
      </section>

      {/* =================================================================
          SECTION 7 – CLIENT QUOTE (Optional — Omitted If Unapproved)
         ================================================================= */}
      {study.testimonial && (
        <section className="py-16 sm:py-20 bg-[#EEE5DC] border-b border-black/8">
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-8 h-8 text-[#1B1411]/40 mx-auto mb-5" />
            <blockquote className="text-xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1B1411] leading-snug">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <div className="mt-6">
              <div className="text-base font-bold text-[#1B1411]">
                {study.testimonial.name}
              </div>
              <div className="text-sm text-[#66574F]">
                {study.testimonial.designation}, {study.testimonial.organisation}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          SECTION 8 – CLOSING CTA BAND (Dark Gradient)
         ================================================================= */}
      <section className="py-20 sm:py-24 bg-[linear-gradient(135deg,#1B1411_0%,#2A201B_55%,#1B1411_100%)] text-[#FAF5F0]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
            Have a similar challenge?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#B8ABA3] max-w-xl mx-auto">
            Discuss your current tools and workflows with a BICX CX Architect.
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

      {/* =================================================================
          SECTION 9 – MORE CLIENT STORIES (3 Cards Desktop / Carousel Mobile)
         ================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAF5F0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
              See how we have helped others
            </h2>

            {/* Mobile Carousel Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous client story"
                className="w-9 h-9 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#1B1411] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next client story"
                className="w-9 h-9 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#1B1411] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop / Tablet: 3-column horizontal row */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {relatedStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group rounded-3xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEE5DC]">
                    <img
                      src={cs.featuredVisual}
                      alt={cs.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#66574F]">
                      {cs.industry}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#1B1411] leading-snug group-hover:text-[#66574F] transition-colors">
                      {cs.title}
                    </h3>
                  </div>
                </div>
                <div className="px-6 pb-6 text-xs text-[#66574F]">
                  {cs.publishedDate}
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile: Single-card carousel */}
          <div className="md:hidden">
            {relatedStudies[mobileSlide] && (
              <Link
                href={`/case-studies/${relatedStudies[mobileSlide].slug}`}
                className="block rounded-3xl bg-white border border-black/8 overflow-hidden shadow-sm"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEE5DC]">
                  <img
                    src={relatedStudies[mobileSlide].featuredVisual}
                    alt={relatedStudies[mobileSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#66574F]">
                    {relatedStudies[mobileSlide].industry}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#1B1411] leading-snug">
                    {relatedStudies[mobileSlide].title}
                  </h3>
                  <div className="mt-4 text-xs text-[#66574F]">
                    {relatedStudies[mobileSlide].publishedDate}
                  </div>
                </div>
              </Link>
            )}
            <div className="mt-4 flex justify-center gap-2">
              {relatedStudies.map((cs, idx) => (
                <button
                  key={cs.slug}
                  type="button"
                  onClick={() => setMobileSlide(idx)}
                  aria-label={`View story ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    mobileSlide === idx ? "w-6 bg-[#1B1411]" : "w-2 bg-black/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
