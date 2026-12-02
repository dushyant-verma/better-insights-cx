"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Award,
  Layers,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

export interface RelatedCardItem {
  category: string;
  title: string;
  description: string;
  href: string;
  image?: string;
}

export interface SiblingLinkItem {
  label: string;
  href: string;
  image?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/* ============================================================================
   A. Eyebrow Label
   ============================================================================ */
export function PageEyebrow({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#CBFC6B]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
      {label}
    </span>
  );
}

/* ============================================================================
   B. Mid-Page CTA Band (Consistent Site-Wide Closing Line)
   ============================================================================ */
export function MidPageCTA({
  contextLabel,
}: {
  contextLabel?: string;
}) {
  return (
    <section className="py-12 sm:py-16 bg-[#1B1411] text-[#FAF5F0] border-y border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-2">
            Next Step{contextLabel ? ` · ${contextLabel}` : ""}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#FAF5F0]">
            Ready to see your whole business in one place?
          </h2>
        </div>
        <div className="flex-shrink-0">
          <BlobButton
            label="Talk to a CX Architect"
            onClick={() => openMarketingPlanModal()}
            variant="primary"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   C. Related Services & Platforms (Always 3 Dynamic Cards)
   ============================================================================ */
export function RelatedServicesPlatforms({
  cards,
  heading = "Related services & platforms",
}: {
  cards: RelatedCardItem[];
  heading?: string;
}) {
  const threeCards = cards.slice(0, 3);
  return (
    <section className="py-16 sm:py-20 bg-[#EEE5DC] border-b border-black/8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
            Connected Capabilities
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {threeCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-3xl bg-white overflow-hidden border border-black/8 hover:border-[#1B1411]/30 transition-all flex flex-col justify-between shadow-sm"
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
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#66574F]">
                    {card.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#1B1411] group-hover:text-[#66574F] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#66574F] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="mx-7 my-6 pt-4 border-t border-black/8 inline-flex items-center gap-2 text-sm font-semibold text-[#1B1411]">
                <span>Explore</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   D. FAQ Accordion
   ============================================================================ */
export function FAQAccordion({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: FaqItem[];
  heading?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-[#FAF5F0] border-b border-black/8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66574F] block mb-2">
            FAQs
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1B1411]">
            {heading}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-black/8 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#1B1411] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 flex-shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-[15px] text-[#66574F] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   E. Sibling Navigation Grid
   ============================================================================ */
export function SiblingNavigation({
  heading,
  items,
}: {
  heading: string;
  items: SiblingLinkItem[];
}) {
  if (!items || items.length === 0) return null;
  return (
    <section className="py-14 sm:py-16 bg-[#FAF5F0] border-b border-black/8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1B1411] mb-6">
          {heading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="group rounded-2xl bg-white border border-black/8 hover:border-[#1B1411]/35 overflow-hidden flex flex-col justify-between transition-colors"
            >
              {item.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEE5DC]">
                  <img
                    src={item.image}
                    alt={item.label}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
              )}
              <div className="px-4 py-3.5 flex items-center justify-between gap-2 text-sm font-semibold text-[#1B1411]">
                <span className="truncate">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#66574F] group-hover:text-[#1B1411] flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   F. Universal Closing CTA Block + Pre-Filled Requirement Form
   ============================================================================ */
export function ClosingCTA({
  headline = "Ready to see your whole business in one place?",
  ctaLabel = "Talk to a CX Architect",
  sourceContext,
}: {
  headline?: string;
  ctaLabel?: string;
  sourceContext: string;
}) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: `Interested in: ${sourceContext}`,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          website: sourceContext,
          message: formState.requirement,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Please check your details and try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="closing-cta"
      className="bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-24"
      aria-label="Requirement Form"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Headline + 3 Trust Points */}
        <div className="lg:col-span-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-3">
            Start Your Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0] leading-tight">
            {headline}
          </h2>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3 text-sm sm:text-[15px] text-[#B8ABA3]">
              <Award className="w-5 h-5 text-[#CBFC6B] flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#FAF5F0]">Certified Partner Expertise:</strong> Zoho Authorised Partner &amp; Salesforce Consulting Partner.
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-[15px] text-[#B8ABA3]">
              <Layers className="w-5 h-5 text-[#CBFC6B] flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#FAF5F0]">Verified Implementations Delivered:</strong> Proven CRM, automation &amp; analytics rollouts across industries.
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm sm:text-[15px] text-[#B8ABA3]">
              <ShieldCheck className="w-5 h-5 text-[#CBFC6B] flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#FAF5F0]">Data Protection &amp; Governance:</strong> Role-based access, audit trails, and clean migration standards.
              </span>
            </li>
          </ul>
        </div>

        {/* Right: Short Requirement Form (Pre-filled with arrival context) */}
        <div className="lg:col-span-6 rounded-3xl bg-[#241C18] border border-white/10 p-7 sm:p-9">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#CBFC6B] mx-auto" />
              <h3 className="text-xl font-bold text-[#FAF5F0]">Requirement received</h3>
              <p className="text-sm text-[#B8ABA3]">
                Our CX Architecture team received your context ({sourceContext}) and will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                    Work email *
                  </label>
                  <input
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
                <label className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#B8ABA3] mb-1.5">
                  One-line requirement *
                </label>
                <input
                  type="text"
                  required
                  value={formState.requirement}
                  onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                  className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-[#FAF5F0] placeholder:text-white/35 focus:outline-none focus:border-[#CBFC6B]"
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs text-red-400">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2">
                <BlobButton
                  type="submit"
                  label={submitting ? "Submitting..." : ctaLabel}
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
    </section>
  );
}

