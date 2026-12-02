"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Headphones,
  Users,
  Receipt,
  BarChart3,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";

interface StackApp {
  id: string;
  name: string;
  logo: string;
  href: string;
  department: string;
}

interface DepartmentNode {
  id: string;
  step: string;
  name: "Sales" | "Support" | "HR" | "Finance" | "Operations";
  icon: React.ComponentType<{ className?: string }>;
  handoff: string;
  href: string;
  apps: Array<{ name: string; logo: string }>;
}

const ZOHO_ECOSYSTEM_APPS: StackApp[] = [
  { id: "zoho-crm", name: "Zoho CRM", logo: "/logos/platforms/zoho-crm.svg", href: "/platforms/zoho-crm-bigin", department: "Sales" },
  { id: "zoho-desk", name: "Zoho Desk", logo: "/logos/platforms/zoho-desk.svg", href: "/platforms/zoho-desk", department: "Support" },
  { id: "zoho-people", name: "Zoho People", logo: "/logos/platforms/zoho-people.svg", href: "/platforms/zoho-people-payroll", department: "HR" },
  { id: "zoho-books", name: "Zoho Books", logo: "/logos/platforms/zoho-books.svg", href: "/platforms/zoho-books-inventory", department: "Finance" },
  { id: "zoho-inventory", name: "Zoho Inventory", logo: "/logos/platforms/zoho-inventory.svg", href: "/platforms/zoho-books-inventory", department: "Finance" },
  { id: "zoho-analytics", name: "Zoho Analytics", logo: "/logos/platforms/zoho-analytics.svg", href: "/platforms/zoho-analytics", department: "Operations" },
  { id: "zoho-mail", name: "Zoho Mail", logo: "/logos/platforms/zoho-mail.svg", href: "/platforms/zoho-mail-backstage-pos", department: "Sales" },
];

const DEPARTMENT_NODES: DepartmentNode[] = [
  {
    id: "sales",
    step: "01",
    name: "Sales",
    icon: TrendingUp,
    handoff: "Leads captured, qualified & closed with zero leakage.",
    href: "/platforms/zoho-crm-bigin",
    apps: [
      { name: "Zoho CRM", logo: "/logos/platforms/zoho-crm.svg" },
      { name: "Zoho Mail", logo: "/logos/platforms/zoho-mail.svg" },
      { name: "Salesforce", logo: "/logos/platforms/salesforce.svg" },
    ],
  },
  {
    id: "support",
    step: "02",
    name: "Support",
    icon: Headphones,
    handoff: "Won deals auto-trigger onboarding & SLA-backed service.",
    href: "/platforms/zoho-desk",
    apps: [
      { name: "Zoho Desk", logo: "/logos/platforms/zoho-desk.svg" },
      { name: "Salesforce", logo: "/logos/platforms/salesforce.svg" },
    ],
  },
  {
    id: "hr",
    step: "03",
    name: "HR",
    icon: Users,
    handoff: "Team capacity, onboarding & payroll aligned to growth.",
    href: "/platforms/zoho-people-payroll",
    apps: [
      { name: "Zoho People", logo: "/logos/platforms/zoho-people.svg" },
    ],
  },
  {
    id: "finance",
    step: "04",
    name: "Finance",
    icon: Receipt,
    handoff: "Quotes convert directly into invoices, stock & collections.",
    href: "/platforms/zoho-books-inventory",
    apps: [
      { name: "Zoho Books", logo: "/logos/platforms/zoho-books.svg" },
      { name: "Zoho Inventory", logo: "/logos/platforms/zoho-inventory.svg" },
    ],
  },
  {
    id: "operations",
    step: "05",
    name: "Operations",
    icon: BarChart3,
    handoff: "Live cross-department telemetry in one executive view.",
    href: "/platforms/zoho-analytics",
    apps: [
      { name: "Zoho Analytics", logo: "/logos/platforms/zoho-analytics.svg" },
    ],
  },
];

export function OneConnectedStack() {
  const [activeDept, setActiveDept] = useState<string>("sales");

  const activeNode =
    DEPARTMENT_NODES.find((d) => d.id === activeDept) || DEPARTMENT_NODES[0];

  return (
    <section
      id="connected-stack"
      className="relative bg-[#1B1411] text-[#FAF5F0] py-20 sm:py-28 overflow-hidden"
      aria-labelledby="stack-heading"
    >
      <div className="max-w-7xl mx-auto relative z-10" data-cx-reveal>
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBFC6B] block mb-3">
              One Connected Stack
            </span>
            <h2
              id="stack-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAF5F0]"
            >
              Zoho and Salesforce, unified around your workflow.
            </h2>
            <p className="mt-4 text-base text-[#B8ABA3] leading-relaxed">
              We connect Sales, Support, HR, Finance, and Operations into one synchronized architecture so data moves automatically across departments.
            </p>
          </div>

          <div className="flex-shrink-0">
            <BlobButton
              label="Explore Platforms"
              href="/platforms/zoho-one"
              variant="primary"
              size="md"
            />
          </div>
        </div>

        {/* Central Connected Diagram Container */}
        <div className="rounded-3xl bg-[#14100E] border border-white/10 p-6 sm:p-8 lg:p-10">
          {/* Top Core Platform Hubs: Zoho + Salesforce */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/platforms/zoho-one"
              className="group rounded-2xl bg-[#1E1714] border border-white/10 hover:border-[#CBFC6B]/50 p-6 flex items-center justify-between gap-5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-24 h-12 rounded-xl bg-white px-3 py-2 flex items-center justify-center flex-shrink-0">
                  <img
                    src="/logos/platforms/zoho.svg"
                    alt="Zoho"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#CBFC6B]">
                    Zoho Authorised Partner
                  </span>
                  <h3 className="text-lg font-bold text-[#FAF5F0] mt-0.5">
                    Zoho One Ecosystem
                  </h3>
                  <p className="text-xs text-[#B8ABA3] mt-1">
                    Unified CRM, Desk, People, Books, Inventory, Analytics &amp; Mail.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#CBFC6B] flex-shrink-0 transition-colors" />
            </Link>

            <Link
              href="/platforms/salesforce"
              className="group rounded-2xl bg-[#1E1714] border border-white/10 hover:border-[#CBFC6B]/50 p-6 flex items-center justify-between gap-5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-24 h-12 rounded-xl bg-white px-3 py-2 flex items-center justify-center flex-shrink-0">
                  <img
                    src="/logos/platforms/salesforce.svg"
                    alt="Salesforce"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#CBFC6B]">
                    Salesforce Consulting Partner
                  </span>
                  <h3 className="text-lg font-bold text-[#FAF5F0] mt-0.5">
                    Salesforce Platform
                  </h3>
                  <p className="text-xs text-[#B8ABA3] mt-1">
                    Sales Cloud, Service Cloud, Flows &amp; enterprise integrations.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#CBFC6B] flex-shrink-0 transition-colors" />
            </Link>
          </div>

          {/* Animated SVG Bus Connecting Platforms -> Department Pipeline */}
          <div className="hidden lg:block my-2" aria-hidden="true">
            <svg
              viewBox="0 0 1000 56"
              className="w-full h-14 overflow-visible"
              fill="none"
            >
              {/* Left & Right platform feeds into central bus */}
              <path
                d="M 250 0 L 250 24 L 500 24"
                stroke="rgba(203,252,107,0.45)"
                strokeWidth="1.5"
                className="cx-flow-line"
              />
              <path
                d="M 750 0 L 750 24 L 500 24"
                stroke="rgba(203,252,107,0.45)"
                strokeWidth="1.5"
                className="cx-flow-line"
              />
              {/* Horizontal distribution bus across 5 departments */}
              <path
                d="M 100 24 L 900 24"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.5"
              />
              {[100, 300, 500, 700, 900].map((x) => (
                <g key={x}>
                  <path
                    d={`M ${x} 24 L ${x} 56`}
                    stroke="rgba(203,252,107,0.55)"
                    strokeWidth="1.5"
                    className="cx-flow-line"
                  />
                  <circle cx={x} cy="24" r="4" fill="#CBFC6B" />
                </g>
              ))}
            </svg>
          </div>

          <div className="flex lg:hidden justify-center my-4 text-[#CBFC6B]/70" aria-hidden="true">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* 5-Department Connected Workflow: Sales -> Support -> HR -> Finance -> Operations */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3.5 relative">
            {DEPARTMENT_NODES.map((node, index) => {
              const Icon = node.icon;
              const isSelected = activeDept === node.id;
              return (
                <div key={node.id} className="relative flex flex-col">
                  <Link
                    href={node.href}
                    onMouseEnter={() => setActiveDept(node.id)}
                    onFocus={() => setActiveDept(node.id)}
                    className={`flex-1 rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#241C18] border-[#CBFC6B] shadow-[0_0_24px_rgba(203,252,107,0.12)]"
                        : "bg-[#1B1411] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#CBFC6B] tabular-nums">
                          <Icon className="w-4 h-4" />
                          {node.step}
                        </span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-colors ${
                            isSelected ? "text-[#CBFC6B]" : "text-white/35"
                          }`}
                        />
                      </div>

                      <h3 className="text-lg font-bold text-[#FAF5F0]">
                        {node.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#B8ABA3] leading-relaxed">
                        {node.handoff}
                      </p>
                    </div>

                    {/* Connected App Icons Inside Department Node */}
                    <div className="mt-5 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2">
                      {node.apps.map((app) => (
                        <span
                          key={app.name}
                          title={app.name}
                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/95 text-[#1B1411] text-[10px] font-semibold"
                        >
                          <img
                            src={app.logo}
                            alt={app.name}
                            className="w-3.5 h-3.5 object-contain"
                            loading="lazy"
                          />
                          <span>{app.name.replace("Zoho ", "")}</span>
                        </span>
                      ))}
                    </div>
                  </Link>

                  {/* Mobile/Tablet directional connector */}
                  {index < DEPARTMENT_NODES.length - 1 && (
                    <div className="flex lg:hidden justify-center py-1.5 text-[#CBFC6B]/60" aria-hidden="true">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* All 7 Zoho Applications Strip (Highlights synced with active department) */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8ABA3]">
                Implemented Zoho Applications
              </span>
              <span className="text-xs text-[#CBFC6B]">
                Active stage: {activeNode.name} — {activeNode.handoff}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {ZOHO_ECOSYSTEM_APPS.map((app) => {
                const isDeptMatch =
                  app.department.toLowerCase() === activeNode.name.toLowerCase();
                return (
                  <Link
                    key={app.id}
                    href={app.href}
                    className={`rounded-xl px-3 py-2.5 border transition-all flex items-center gap-2.5 ${
                      isDeptMatch
                        ? "bg-[#241C18] border-[#CBFC6B]/70 text-[#FAF5F0]"
                        : "bg-[#1B1411] border-white/10 text-[#B8ABA3] hover:border-white/25 hover:text-[#FAF5F0]"
                    }`}
                  >
                    <span className="w-6 h-6 rounded-md bg-white p-1 flex items-center justify-center flex-shrink-0">
                      <img
                        src={app.logo}
                        alt={app.name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </span>
                    <span className="text-xs font-medium truncate">
                      {app.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

