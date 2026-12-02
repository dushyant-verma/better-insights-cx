import React from "react";
import type { Metadata } from "next";
import { CxTopicPage } from "@/components/sections/CxTopicPage";

export const metadata: Metadata = {
  title: "Client Support",
  description: "Dedicated support channel for existing Better Insights CX clients.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <CxTopicPage
      data={{
        slug: "support",
        section: "Services",
        eyebrow: "Company · Client Support",
        title: "Client Support",
        description:
          "Existing Better Insights CX clients can submit enhancement requests, integration checks, or priority support tickets directly to their delivery squad.",
        highlights: [
          {
            title: "SLA-Backed Response",
            detail: "Priority triage for live production CRM, automation, and integration workflows.",
          },
          {
            title: "Direct Architect Escalation",
            detail: "Complex schema or API questions go straight to the team that architected your system.",
          },
        ],
        deliverables: [
          "Dedicated ticket & WhatsApp escalation channel",
          "Monthly health & optimization reviews",
          "Sandbox testing before production changes",
        ],
        parentHref: "/contact",
        parentLabel: "Contact Us",
      }}
    />
  );
}

