"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { MergedHeader } from "@/components/navigation/MergedHeader";
import { Footer } from "@/components/layout/Footer";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProofNumbers } from "@/components/home/ProofNumbers";
import { HowCanWeHelp } from "@/components/home/HowCanWeHelp";
import { OneConnectedStack } from "@/components/home/OneConnectedStack";
import { PORTFOLIO_PROJECTS } from "@/lib/data/portfolio";
import { STATIC_POSTS, STATIC_CATEGORIES } from "@/lib/wordpress/static-posts";
import { resolvePostImageUrl } from "@/lib/wordpress/images";

const HERO_VERBS = ["design", "implement", "integrate", "automate"] as const;

const PROBLEM_CARDS = [
  {
    number: "01",
    title: "Lost leads.",
    description:
      "Enquiries arrive across website forms, WhatsApp, ads, and calls—and slip through before anyone logs them.",
    href: "/contact?solution=stop-losing-leads",
  },
  {
    number: "02",
    title: "Duplicate data.",
    description:
      "The same customer lives in three spreadsheets, two inboxes, and a legacy CRM with conflicting details.",
    href: "/services/crm-integrations",
  },
  {
    number: "03",
    title: "Manual work.",
    description:
      "Teams spend hours copying statuses, sending reminders, and rebuilding reports instead of serving clients.",
    href: "/services/ai-automation",
  },
  {
    number: "04",
    title: "Late follow-ups.",
    description:
      "Without automated SLAs and routing, high-intent prospects wait hours or days for a first response.",
    href: "/contact?solution=follow-up-faster",
  },
  {
    number: "05",
    title: "No management visibility.",
    description:
      "Leadership has to chase five people across five tools just to get one reliable pipeline or cashflow answer.",
    href: "/services/digital-growth",
  },
  {
    number: "06",
    title: "Teams working in silos.",
    description:
      "Sales, support, HR, and finance operate on disconnected software with broken handoffs between departments.",
    href: "/services/digital-transformation",
  },
];

const APPROACH_STEPS = [
  { step: "01", title: "Discover", desc: "Audit funnels, tools & bottlenecks" },
  { step: "02", title: "Architect", desc: "Design unified data & flow model" },
  { step: "03", title: "Build", desc: "Configure pipelines, apps & UX" },
  { step: "04", title: "Integrate", desc: "Connect CRM, ERP, WhatsApp & web" },
  { step: "05", title: "Automate", desc: "Eliminate manual handoffs & SLAs" },
  { step: "06", title: "Govern", desc: "Lock roles, security & data hygiene" },
  { step: "07", title: "Measure", desc: "Launch live executive KPIs" },
  { step: "08", title: "Optimize", desc: "Continuously refine as you scale" },
];

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function CxHomepage() {
  const [verbIndex, setVerbIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Closing CTA short form state (posts to /api/lead)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);

  // Respect prefers-reduced-motion for rotating hero verb
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % HERO_VERBS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  // Scroll-triggered reveal animations using GSAP if available, respecting reduced motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const win = window as Window & {
      gsap?: {
        fromTo: (
          targets: Element[] | NodeListOf<Element>,
          fromVars: Record<string, unknown>,
          toVars: Record<string, unknown>
        ) => void;
        registerPlugin?: (...args: unknown[]) => void;
      };
      ScrollTrigger?: unknown;
    };

    if (!win.gsap || !win.ScrollTrigger || !containerRef.current) return;
    win.gsap.registerPlugin?.(win.ScrollTrigger);

    const blocks = containerRef.current.querySelectorAll("[data-cx-reveal]");
    blocks.forEach((el) => {
      win.gsap?.fromTo(
        [el],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    });
  }, []);

  // Featured Case Study: Course Proxy (real verified project from PORTFOLIO_PROJECTS)
  const featuredStudy = PORTFOLIO_PROJECTS[1];

  // Latest 3 Insights articles from STATIC_POSTS
  const latestPosts = STATIC_POSTS.slice(0, 3).map((post) => {
    const catId = post.categories?.[0];
    const catName =
      STATIC_CATEGORIES.find((c) => c.id === catId)?.name || "Insights";
    const rawImg =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/images/blog01.webp";
    return {
      id: post.id,
      slug: post.slug,
      title: stripHtml(post.title.rendered),
      excerpt: stripHtml(post.excerpt?.rendered || "").slice(0, 140),
      category: catName,
      image: resolvePostImageUrl(rawImg, "/images/blog01.webp"),
    };
  });

  const handleClosingFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          message: formState.requirement,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFormError(data.message || "Please check your details and try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setFormError("Network error. Please try again or reach out via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-[#FAF5F0] text-[#1B1411]">
      {/* Approved Header (Untouched) */}
      <MergedHeader />

      <main className="flex-1 w-full">
        {/* =================================================================
            SECTION 01 – HERO (Acxiom-Inspired Layout, 100% BICX Styling)
           ================================================================= */}
        <section
          id="hero"
          className="relative bg-[#1B1411] text-[#FAF5F0] pt-36 pb-14 sm:pt-44 sm:pb-16 lg:pt-48 lg:pb-20 overflow-hidden"
          aria-labelledby="cx-hero-heading"
        >
          <div
            className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full opacity-[0.09] blur-3xl"
            style={{ background: "radial-gradient(circle, #CBFC6B 0%, transparent 70%)" }}
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
            {/* Oversized Staggered Multi-Line Headline */}
            <h1
              id="cx-hero-heading"
              className="w-full max-w-5xl text-[2.65rem] sm:text-[4.35rem] lg:text-[5.75rem] xl:text-[6.5rem] font-bold tracking-[-0.04em] leading-[0.98] select-none"
            >
              {/* Line 1: We [rotating verb] + small right dot-label */}
              <span className="flex flex-wrap items-center justify-center lg:justify-start lg:pl-6 gap-x-4 gap-y-2">
                <span className="bg-gradient-to-r from-[#FAF5F0] via-[#E5FDB4] to-[#CBFC6B] bg-clip-text text-transparent">
                  We
                </span>
                <span className="inline-flex items-center justify-center min-w-[5.2ch] sm:min-w-[8.8ch] px-3 sm:px-4 py-0.5 rounded-2xl bg-[#CBFC6B] text-[#1B1411] overflow-hidden">
                  <span
                    key={HERO_VERBS[verbIndex]}
                    className="inline-block animate-[fadeSlide_0.45s_ease]"
                  >
                    {HERO_VERBS[verbIndex]}
                  </span>
                </span>
                <span className="hidden md:inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8ABA3]/75 ml-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
                  Connected Systems
                </span>
              </span>

              {/* Line 2: small left dot-label + the system */}
              <span className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center lg:justify-end lg:pr-12 gap-x-5">
                <span className="hidden md:inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8ABA3]/75">
                  One Unified Stack
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
                </span>
                <span className="bg-gradient-to-r from-[#FAF5F0] via-[#E5FDB4] to-[#CBFC6B] bg-clip-text text-transparent">
                  the system
                </span>
              </span>

              {/* Line 3: your business runs on. + subtle centered dot-label */}
              <span className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-4">
                <span className="bg-gradient-to-r from-[#FAF5F0] via-[#E5FDB4] to-[#CBFC6B] bg-clip-text text-transparent">
                  your business runs on.
                </span>
                <span className="hidden xl:inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8ABA3]/75">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
                  Measurable ROI
                </span>
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-8 sm:mt-10 text-base sm:text-lg text-[#B8ABA3] max-w-xl leading-relaxed">
              Sales, service, operations, HR and finance connected in one place, so you stop chasing five tools for one answer.
            </p>

            {/* Centered CTAs (Existing BICX Button Components) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <BlobButton
                label="Talk to a CX Architect"
                onClick={() => openMarketingPlanModal()}
                variant="primary"
                size="lg"
              />
              <a
                href="#our-approach"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#FAF5F0] hover:text-[#CBFC6B] border-b border-white/30 hover:border-[#CBFC6B] pb-1 transition-colors"
              >
                <span>See How We Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 02 – TRUST STRIP
           ================================================================= */}
        <TrustStrip />

        {/* =================================================================
            SECTION 03 – PROOF NUMBERS
           ================================================================= */}
        <ProofNumbers />

        {/* =================================================================
            SECTION 04 – THE PROBLEM ("Sound familiar?")
           ================================================================= */}
        <section
          id="the-problem"
          className="bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-28"
          aria-labelledby="problem-heading"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="max-w-2xl mb-12 sm:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-3">
                The Problem
              </span>
              <h2
                id="problem-heading"
                className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0]"
              >
                Sound familiar?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROBLEM_CARDS.map((card) => (
                <div
                  key={card.number}
                  className="rounded-3xl bg-[#241C18] border border-white/10 p-7 sm:p-8 flex flex-col justify-between hover:border-[#CBFC6B]/40 transition-colors"
                >
                  <div>
                    <span className="text-xs font-semibold tracking-widest text-[#CBFC6B] tabular-nums">
                      {card.number}
                    </span>
                    <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-[#FAF5F0]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#B8ABA3] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#CBFC6B] hover:underline"
                    >
                      <span>Fix this →</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 05 – HOW CAN WE HELP?
           ================================================================= */}
        <HowCanWeHelp />

        {/* =================================================================
            SECTION 06 – OUR APPROACH (8-Step Horizontal Journey)
           ================================================================= */}
        <section
          id="our-approach"
          className="bg-[#EEE5DC] py-20 sm:py-28 border-b border-black/8"
          aria-labelledby="approach-heading"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-3">
                  Our Approach
                </span>
                <h2
                  id="approach-heading"
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1B1411]"
                >
                  We design the system around your business, not your business around the software.
                </h2>
              </div>
              <Link
                href="/services/practice/our-approach"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B1411] hover:underline flex-shrink-0"
              >
                <span>How we work →</span>
              </Link>
            </div>

            {/* Horizontal 8-step track (scrollable on tablet, 2-col/stack on mobile, 8-step grid on xl) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
              {APPROACH_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onMouseEnter={() => setActiveStepIndex(idx)}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between min-h-[150px] ${
                      isActive
                        ? "bg-[#1B1411] text-[#FAF5F0] border-[#1B1411] shadow-md"
                        : "bg-white text-[#1B1411] border-black/8 hover:border-black/25"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tracking-widest tabular-nums ${
                        isActive ? "text-[#CBFC6B]" : "text-[#66574F]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="mt-4">
                      <div className="text-base font-bold">{item.title}</div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isActive ? "text-[#B8ABA3]" : "text-[#66574F]"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 07 – ONE CONNECTED STACK
           ================================================================= */}
        <OneConnectedStack />

        {/* =================================================================
            SECTION 08 – FEATURED CASE STUDY
           ================================================================= */}
        <section
          id="featured-case-study"
          className="bg-[#FAF5F0] py-20 sm:py-28 border-b border-black/8"
          aria-labelledby="case-study-heading"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-3">
                  Featured Case Study
                </span>
                <h2
                  id="case-study-heading"
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1B1411]"
                >
                  {featuredStudy.clientName}
                </h2>
              </div>
              <Link
                href={`/work/${featuredStudy.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B1411] hover:underline"
              >
                <span>Read the case study →</span>
              </Link>
            </div>

            <div className="rounded-3xl bg-white border border-black/8 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-sm">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
                    Client Context
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#1B1411] leading-relaxed">
                    {featuredStudy.clientOverview}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#66574F] leading-relaxed">
                    {featuredStudy.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#66574F]">
                    Architecture &amp; Implementation
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#66574F] leading-relaxed">
                    {featuredStudy.solution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#EEE5DC]">
                  <img
                    src={featuredStudy.image}
                    alt={featuredStudy.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {featuredStudy.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#1B1411] text-[#FAF5F0] p-4"
                    >
                      <div className="text-xl sm:text-2xl font-bold text-[#CBFC6B] tabular-nums">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] text-[#B8ABA3] leading-snug">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 09 – TESTIMONIAL (Authentic Client Quote)
           ================================================================= */}
        <section
          id="testimonial"
          className="bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-24"
          aria-label="Client Testimonial"
        >
          <div className="max-w-5xl mx-auto text-center" data-cx-reveal>
            <Quote className="w-9 h-9 text-[#CBFC6B] mx-auto mb-6 opacity-80" />
            <blockquote className="text-2xl sm:text-4xl font-medium tracking-[-0.02em] leading-snug text-[#FAF5F0]">
              &ldquo;A truly collaborative partner. Better Insights modernized our patient management and diagnostic reporting infrastructure with zero disruption to daily clinical operations.&rdquo;
            </blockquote>
            <div className="mt-8">
              <div className="text-base font-semibold text-[#CBFC6B]">
                Dr. Rajesh Sharma
              </div>
              <div className="text-sm text-[#B8ABA3] mt-0.5">
                Medical Director, GT Diagnostics
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 10 – INSIGHTS (Latest 3 Articles)
           ================================================================= */}
        <section
          id="insights"
          className="bg-[#FAF5F0] py-20 sm:py-28 border-b border-black/8"
          aria-labelledby="insights-heading"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-3">
                  Insights &amp; Guides
                </span>
                <h2
                  id="insights-heading"
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1B1411]"
                >
                  Latest thinking on CX &amp; systems.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B1411] hover:underline"
              >
                <span>View all resources →</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  className="group rounded-3xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEE5DC]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#66574F] mb-2">
                        {post.category}
                      </span>
                      <h3 className="text-lg font-bold text-[#1B1411] group-hover:text-[#66574F] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#66574F] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2 text-sm font-semibold text-[#1B1411]">
                    Read more →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 11 – ABOUT STRIP
           ================================================================= */}
        <section
          id="about-strip"
          className="bg-[#EEE5DC] py-16 sm:py-20 border-b border-black/8"
          aria-label="About Better Insights CX"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-3xl">
                <p className="text-xl sm:text-2xl font-semibold text-[#1B1411] leading-snug">
                  Better Insights CX designs, implements, and integrates connected CRM, automation, and analytics systems for growth-focused organizations.
                </p>
                <p className="mt-2 text-sm font-medium text-[#66574F]">
                  A brand of Better Insights Group Private Limited
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B1411] text-[#FAF5F0] text-sm font-semibold hover:opacity-90 transition-opacity self-start lg:self-auto flex-shrink-0"
              >
                <span>About us →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 12 – CLOSING CTA (Requirement Form)
           ================================================================= */}
        <section
          id="closing-cta"
          className="bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-28"
          aria-labelledby="closing-cta-heading"
        >
          <div className="max-w-7xl mx-auto" data-cx-reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-3">
                  Start Your Architecture
                </span>
                <h2
                  id="closing-cta-heading"
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0] leading-tight"
                >
                  Ready to see your whole business in one place?
                </h2>
                <p className="mt-5 text-base text-[#B8ABA3] max-w-lg leading-relaxed">
                  Share your current stack and bottleneck in one line. A Lead CX Architect will review your workflow and respond within 24 hours.
                </p>
              </div>

              <div className="lg:col-span-6 rounded-3xl bg-[#241C18] border border-white/10 p-7 sm:p-9">
                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-[#CBFC6B] mx-auto" />
                    <h3 className="text-xl font-bold text-[#FAF5F0]">
                      Requirement received
                    </h3>
                    <p className="text-sm text-[#B8ABA3]">
                      Our CX Architecture team will review your requirement and reach out shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleClosingFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cx-name" className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                          Name *
                        </label>
                        <input
                          id="cx-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                        />
                      </div>
                      <div>
                        <label htmlFor="cx-email" className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                          Work email *
                        </label>
                        <input
                          id="cx-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cx-phone" className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                        Phone *
                      </label>
                      <input
                        id="cx-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                      />
                    </div>

                    <div>
                      <label htmlFor="cx-req" className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                        One-line business requirement *
                      </label>
                      <input
                        id="cx-req"
                        type="text"
                        required
                        value={formState.requirement}
                        onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                        placeholder="e.g., Unify Zoho CRM, WhatsApp, and invoicing across 3 sales teams"
                        className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                      />
                    </div>

                    {formError && (
                      <div className="flex items-center gap-2 text-xs text-red-400">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <BlobButton
                        type="submit"
                        label={submitting ? "Submitting..." : "Talk to a CX Architect"}
                        variant="primary"
                        size="lg"
                        fullWidth
                        disabled={submitting}
                        icon={submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "arrow-up-right"}
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          SECTION 13 – FOOTER (Existing Approved Footer, Untouched)
         ================================================================= */}
      <Footer onOpenLeadModal={() => openMarketingPlanModal()} />
    </div>
  );
}

