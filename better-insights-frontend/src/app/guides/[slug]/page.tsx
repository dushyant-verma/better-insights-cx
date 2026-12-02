import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ResourceLeadTemplate } from "@/components/templates/ResourceCompanyTemplate";

const GUIDES: Record<string, { title: string; description: string; items: Array<{ title: string; detail: string }> }> = {
  "crm-readiness-checklist": {
    title: "CRM Implementation Readiness Checklist",
    description: "Everything leadership and ops teams should align before configuring Zoho or Salesforce.",
    items: [
      { title: "01 · Funnel & Lead Source Inventory", detail: "Document every inbound channel—web forms, WhatsApp, telephony, and paid ads." },
      { title: "02 · Ownership & SLA Rules", detail: "Define response targets and escalation paths before building pipelines." },
      { title: "03 · Data Hygiene Audit", detail: "Identify duplicate records and required fields across spreadsheets." },
    ],
  },
  "zoho-vs-salesforce-guide": {
    title: "Zoho vs. Salesforce Decision Guide",
    description: "Compare total cost of ownership, customization depth, and rollout speed objectively.",
    items: [
      { title: "01 · Multi-Department Suite vs. Enterprise Cloud", detail: "When Zoho One wins vs. when Salesforce Sales/Service Cloud fits best." },
      { title: "02 · Licensing & 3-Year TCO", detail: "Evaluate per-seat cost, add-ons, and integration maintenance." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(GUIDES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) return {};
  return { title: guide.title, description: guide.description, alternates: { canonical: `/guides/${slug}` } };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) notFound();
  return (
    <ResourceLeadTemplate
      eyebrow="Guides & Checklists"
      title={guide.title}
      description={guide.description}
      items={guide.items}
      formHeading="Download this guide"
    />
  );
}

