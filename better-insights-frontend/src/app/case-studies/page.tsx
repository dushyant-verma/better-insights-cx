import React from "react";
import type { Metadata } from "next";
import { CaseStudiesListingTemplate } from "@/components/templates/CaseStudiesTemplate";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore verified Better Insights CX implementations across Education, Healthcare, and multi-vertical organizations.",
};

export default function CaseStudiesPage() {
  return <CaseStudiesListingTemplate />;
}

