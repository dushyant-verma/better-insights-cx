"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";
import { SOLUTIONS_COLUMNS } from "@/lib/cx-navigation";

export type HelpTabKey = "CHALLENGES" | "INDUSTRIES" | "ROLES";

interface HelpSolutionItem {
  label: string;
  href: string;
  summary: string;
  image: string;
}

const ITEM_DETAILS: Record<string, { summary: string; image: string }> = {
  // Challenges (By Need)
  "Stop losing leads": {
    summary:
      "Capture every inbound enquiry from web, WhatsApp, ads, and telephony into one structured pipeline with instant assignment.",
    image: "/images/photo-1556761175-4b46a572b786.jpg",
  },
  "Follow up faster, keep more customers": {
    summary:
      "Enforce response SLAs, automated reminders, and lifecycle touchpoints so prospects and customers never feel neglected.",
    image: "/images/photo-1552664730-d307ca884978.jpg",
  },
  "Automate manual work": {
    summary:
      "Replace repetitive copy-pasting, approvals, and status updates with reliable workflow automation and AI agents.",
    image: "/images/photo-1531403009284-440f080d1e12.jpg",
  },
  "Connect your scattered tools": {
    summary:
      "Integrate CRM, helpdesk, telephony, WhatsApp, ERP, and accounting into a single synchronized operating layer.",
    image: "/images/photo-1553877522-43269d4ea984.jpg",
  },
  "See your whole business in one view": {
    summary:
      "Blend sales, service, marketing, and financial metrics into real-time executive dashboards built for decisions.",
    image: "/images/photo-1551836022-d5d88e9218df.jpg",
  },
  "Run sales, service, HR and finance on one stack": {
    summary:
      "Unify front-office revenue and back-office operations on one cohesive platform architecture.",
    image: "/images/photo-1515187029135-18ee286d815b.jpg",
  },
  "Move off spreadsheets and old systems": {
    summary:
      "Clean, deduplicate, and migrate legacy records into a modern, adoption-ready system without losing history.",
    image: "/images/photo-1559136555-9303baea8ebd.jpg",
  },
  "Get more from your Zoho or Salesforce": {
    summary:
      "Audit technical debt, streamline cluttered pipelines, and unlock capabilities your teams actually use.",
    image: "/images/photo-1573164713988-8665fc963095.jpg",
  },

  // Industries (7 approved industries)
  Education: {
    summary:
      "Manage admissions funnels, counselor follow-ups, multi-campus enquiries, and student onboarding in one place.",
    image: "/images/photo-1515187029135-18ee286d815b.jpg",
  },
  Healthcare: {
    summary:
      "Connect patient intake, appointment scheduling, diagnostics telemetry, and compliant follow-up workflows.",
    image: "/images/photo-1573496359142-b8d87734a5a2.jpg",
  },
  "Real Estate": {
    summary:
      "Track site visits, channel partners, unit inventory, payment milestones, and post-sales handovers seamlessly.",
    image: "/images/photo-1559136555-9303baea8ebd.jpg",
  },
  "Manufacturing & B2B": {
    summary:
      "Unify distributor pipelines, RFQs, quote-to-cash, ERP sync, and after-sales service tickets.",
    image: "/images/photo-1573164713988-8665fc963095.jpg",
  },
  "Professional Services": {
    summary:
      "Connect client acquisition, proposal approvals, project delivery milestones, and recurring billing.",
    image: "/images/photo-1552664730-d307ca884978.jpg",
  },
  "Wealth Management & Financial Services": {
    summary:
      "Govern high-trust client onboarding, KYC workflows, relationship reviews, and audit-ready communication logs.",
    image: "/images/photo-1551836022-d5d88e9218df.jpg",
  },
  "Veterinary & Pet Care": {
    summary:
      "Automate appointment reminders, pet health records, recurring care plans, and multi-clinic client support.",
    image: "/images/photo-1573497019940-1c28c88b4f3e.jpg",
  },

  // Roles
  "Founder / Business Owner": {
    summary:
      "Gain a single executive view of leads, conversions, delivery health, and cashflow without chasing five reports.",
    image: "/images/photo-1573496799652-408c2ac9fe98.jpg",
  },
  "Sales Head": {
    summary:
      "Eliminate lead leakage, enforce pipeline hygiene, and forecast revenue with accurate rep-level telemetry.",
    image: "/images/photo-1556761175-4b46a572b786.jpg",
  },
  "Operations Head": {
    summary:
      "Standardize cross-team handoffs, SLAs, and automated workflows so execution scales without extra headcount.",
    image: "/images/photo-1531403009284-440f080d1e12.jpg",
  },
  "Customer Service Head": {
    summary:
      "Unify omnichannel tickets, SLA escalations, and full customer context so agents resolve issues faster.",
    image: "/images/photo-1573497491765-dccce02b29df.jpg",
  },
  "HR Head": {
    summary:
      "Automate hiring pipelines, employee onboarding, attendance sync, and compliant payroll execution.",
    image: "/images/culture/hero-marketing-team.jpg",
  },
  "Finance Head": {
    summary:
      "Connect won deals directly to invoicing, payment gateways, AR tracking, and clean accounting reconciliation.",
    image: "/images/photo-1553877522-43269d4ea984.jpg",
  },
  "Marketing Head": {
    summary:
      "Track end-to-end UTM attribution from ad spend through closed revenue inside your CRM.",
    image: "/images/photo-1551836022-d5d88e9218df.jpg",
  },
};

function buildItems(rawItems: Array<{ label: string; href: string }>): HelpSolutionItem[] {
  return rawItems.map((item) => {
    const details = ITEM_DETAILS[item.label];
    return {
      label: item.label,
      href: item.href,
      summary:
        details?.summary ||
        "Structured CX architecture tailored to connect your teams, data, and customer touchpoints.",
      image: details?.image || "/images/photo-1531403009284-440f080d1e12.jpg",
    };
  });
}

const TAB_DATA: Record<HelpTabKey, HelpSolutionItem[]> = {
  CHALLENGES: buildItems(SOLUTIONS_COLUMNS[0].items),
  INDUSTRIES: buildItems(SOLUTIONS_COLUMNS[1].items.slice(0, 7)),
  ROLES: buildItems(SOLUTIONS_COLUMNS[2].items),
};

export function HowCanWeHelp() {
  const [activeTab, setActiveTab] = useState<HelpTabKey>("CHALLENGES");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = TAB_DATA[activeTab];
  const currentItem = items[selectedIndex] || items[0];

  const handleTabChange = (tab: HelpTabKey) => {
    setActiveTab(tab);
    setSelectedIndex(0);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="how-can-we-help"
      className="bg-[#1B1411] text-[#FAF5F0] pt-20 sm:pt-28 pb-16 sm:pb-20 border-t border-white/10"
      aria-labelledby="help-heading"
    >
      <div className="max-w-7xl mx-auto" data-cx-reveal>
        {/* Eyebrow, Heading & Tabs */}
        <div className="mb-10 sm:mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#CBFC6B] block mb-3">
            OUR APPROACH
          </span>
          <h2
            id="help-heading"
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0]"
          >
            How can we help?
          </h2>

          {/* 3 Interactive Tabs */}
          <div
            className="mt-6 flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter solutions by category"
          >
            {(["CHALLENGES", "INDUSTRIES", "ROLES"] as HelpTabKey[]).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#CBFC6B] text-[#1B1411] shadow-sm"
                      : "bg-[#241C18] text-[#FAF5F0]/75 border border-white/10 hover:border-white/25 hover:text-[#FAF5F0]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Interactive Layout (Acxiom featured-solutions-block) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Side: Large Featured Image + Frosted Overlay Content Panel */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-[#241C18] min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] border border-white/10">
            <img
              key={currentItem.image + currentItem.label}
              src={currentItem.image}
              alt={currentItem.label}
              className="absolute inset-0 w-full h-full object-cover animate-[fadeSlide_0.4s_ease]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1B1411]/85 via-[#1B1411]/35 to-transparent"
              aria-hidden="true"
            />

            {/* Overlay Content Panel (BICX Dark Glass Styling) */}
            <div className="relative z-10 h-full flex items-end p-5 sm:p-8">
              <div
                key={currentItem.label}
                className="w-full max-w-md rounded-2xl bg-[#1B1411]/85 backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-2xl animate-[fadeSlide_0.35s_ease]"
              >
                <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#FAF5F0] leading-snug">
                  {currentItem.label}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#B8ABA3] leading-relaxed line-clamp-3">
                  {currentItem.summary}
                </p>
                <div className="mt-5">
                  <BlobButton
                    label="Read More"
                    href={currentItem.href}
                    variant="primary"
                    size="sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Vertical Selection List with Thumbnails + Prev/Next Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div
              className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1"
              role="listbox"
              aria-label={`${activeTab} solutions`}
            >
              {items.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.label}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF5F0] text-[#1B1411] border-[#FAF5F0] shadow-md"
                        : "bg-[#241C18] text-[#FAF5F0]/85 border-white/10 hover:border-[#CBFC6B]/40 hover:bg-[#2A201C]"
                    }`}
                  >
                    <div className="w-14 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-[#14100E]">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-sm font-semibold leading-snug pr-2">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Up / Down Step Controls */}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous solution"
                className="w-9 h-9 rounded-xl bg-[#241C18] border border-white/12 text-[#FAF5F0] hover:border-[#CBFC6B] hover:text-[#CBFC6B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next solution"
                className="w-9 h-9 rounded-xl bg-[#241C18] border border-white/12 text-[#FAF5F0] hover:border-[#CBFC6B] hover:text-[#CBFC6B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

