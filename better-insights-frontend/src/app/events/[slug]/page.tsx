import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ResourceLeadTemplate } from "@/components/templates/ResourceCompanyTemplate";

const EVENTS: Record<string, { title: string; description: string; items: Array<{ title: string; detail: string }> }> = {
  "fixing-lead-leakage": {
    title: "Live Session: Fixing Lead Leakage & Follow-Up Speed",
    description: "Architecture walkthrough covering omnichannel capture, SLA routing, and WhatsApp automation.",
    items: [
      { title: "Session Focus", detail: "Connecting website forms, WhatsApp Business API, and telephony into CRM." },
      { title: "Who Should Attend", detail: "Founders, Sales Heads, and Operations Heads." },
    ],
  },
  "one-connected-stack-roundtable": {
    title: "Executive Roundtable: Sales, Service & Finance on One Stack",
    description: "Practical blueprint for unifying Zoho One or Salesforce with accounting and analytics.",
    items: [
      { title: "Session Focus", detail: "Eliminating duplicate data and manual handoffs between front and back office." },
      { title: "Interactive Q&A", detail: "Live architecture review with BICX Lead CX Architects." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(EVENTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ev = EVENTS[slug];
  if (!ev) return {};
  return { title: ev.title, description: ev.description, alternates: { canonical: `/events/${slug}` } };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ev = EVENTS[slug];
  if (!ev) notFound();
  return (
    <ResourceLeadTemplate
      eyebrow="Webinars & Events"
      title={ev.title}
      description={ev.description}
      items={ev.items}
      formHeading="Reserve your seat"
    />
  );
}

