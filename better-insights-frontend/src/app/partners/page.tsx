import React from "react";
import type { Metadata } from "next";
import { CxTopicPage } from "@/components/sections/CxTopicPage";

export const metadata: Metadata = {
  title: "Partnerships (Zoho & Salesforce)",
  description: "Better Insights CX is a Zoho Authorised Partner and Salesforce Consulting Partner.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <CxTopicPage
      data={{
        slug: "partners",
        section: "Services",
        eyebrow: "Company · Partnerships",
        title: "Partnerships (Zoho & Salesforce)",
        description:
          "As both a Zoho Authorised Partner and a Salesforce Consulting Partner, we recommend and implement the right platform based on your business goals—never vendor bias.",
        highlights: [
          {
            title: "Zoho Authorised Partner",
            detail: "Full-suite Zoho One, CRM, Bigin, Desk, People, Payroll, Books, Inventory, and Analytics implementations.",
          },
          {
            title: "Salesforce Consulting Partner",
            detail: "Enterprise Sales Cloud, Service Cloud, Flows, and custom API integrations.",
          },
        ],
        deliverables: [
          "Objective platform selection (Zoho vs. Salesforce)",
          "Certified implementation & migration specialists",
          "Long-term managed optimization",
        ],
        parentHref: "/platforms/zoho-or-salesforce",
        parentLabel: "Platforms",
      }}
    />
  );
}

