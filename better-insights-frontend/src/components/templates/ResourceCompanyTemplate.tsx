"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, CheckCircle2, ArrowRight } from "lucide-react";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

export interface FaqCategory {
  category: string;
  items: Array<{ q: string; a: string }>;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "Architecture & Approach",
    items: [
      {
        q: "Do you only implement Zoho, or Salesforce as well?",
        a: "We are both a Zoho Authorised Partner and a Salesforce Consulting Partner. Our discovery process recommends the platform that best fits your scale, budget, and integration roadmap.",
      },
      {
        q: "How does your 8-step framework work?",
        a: "Every engagement follows Discover → Architect → Build → Integrate → Automate → Govern → Measure → Optimize so workflows are designed around your business before configuration begins.",
      },
    ],
  },
  {
    category: "Migration & Integrations",
    items: [
      {
        q: "Can you migrate our data from spreadsheets or an old CRM without losing history?",
        a: "Yes. We clean, deduplicate, and run full sandbox dry-run migrations with row-count and relational reconciliation before live cutover.",
      },
      {
        q: "Which tools do you commonly integrate?",
        a: "We integrate official WhatsApp Business API, cloud telephony/IVR, Razorpay/Stripe payment gateways, Tally/ERP accounting systems, and Next.js website forms.",
      },
    ],
  },
];

export function FaqsPageTemplate() {
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow="Resources · FAQs"
        title="Frequently Asked Questions"
        description="Plain answers on platform selection, implementation timelines, data migration, and ongoing optimization."
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources/insights" },
          { label: "FAQs" },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto space-y-10">
          {FAQ_CATEGORIES.map((cat, cIdx) => (
            <div key={cat.category}>
              <h2 className="text-xl font-bold text-[#1B1411] mb-4">{cat.category}</h2>
              <div className="space-y-3">
                {cat.items.map((item, iIdx) => {
                  const key = `${cIdx}-${iIdx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={item.q} className="rounded-2xl bg-white border border-black/8 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#1B1411] cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#66574F] leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-8 text-center">
            <h3 className="text-2xl font-bold">Still have questions about your stack?</h3>
            <div className="mt-6 flex justify-center">
              <BlobButton
                label="Talk to a CX Architect"
                onClick={() => openMarketingPlanModal()}
                variant="primary"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ResourceLeadTemplate({
  eyebrow,
  title,
  description,
  items,
  formHeading,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: Array<{ title: string; detail: string }>;
  formHeading: string;
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name || "Resource Subscriber",
        email,
        phone: "0000000000",
        message: `Requested resource: ${title}`,
      }),
    });
    setSent(true);
  };

  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources/insights" },
          { label: title },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            {items.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 border border-black/8">
                <h2 className="text-lg font-bold text-[#1B1411]">{item.title}</h2>
                <p className="mt-1.5 text-sm text-[#66574F] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#1B1411] text-[#FAF5F0] p-7 sm:p-9 h-fit">
            <h3 className="text-xl font-bold mb-4">{formHeading}</h3>
            {sent ? (
              <div className="py-6 flex items-center gap-3 text-[#CBFC6B] text-sm font-medium">
                <CheckCircle2 className="w-5 h-5" />
                <span>Thank you! We have sent your access details.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-white"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full rounded-xl bg-[#14100E] border border-white/15 px-4 py-3 text-sm text-white"
                />
                <BlobButton type="submit" label="Get Instant Access" variant="primary" size="md" fullWidth />
              </form>
            )}
            <div className="mt-6 pt-5 border-t border-white/10">
              <Link href="/resources/insights" className="inline-flex items-center gap-1.5 text-xs text-[#CBFC6B] hover:underline">
                <span>Browse Insights Blog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

