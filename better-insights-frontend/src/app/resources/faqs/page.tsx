import React from "react";
import type { Metadata } from "next";
import { FaqsPageTemplate } from "@/components/templates/ResourceCompanyTemplate";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Better Insights CX architecture, Zoho, Salesforce, and integrations.",
};

export default function ResourcesFaqsPage() {
  return <FaqsPageTemplate />;
}

