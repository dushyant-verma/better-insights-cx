import React from "react";
import type { Metadata } from "next";
import { SERVICE_PRACTICE_PAGES } from "@/lib/data/cx-pages";
import { ServiceTemplate } from "@/components/templates/ServiceTemplate";

export const metadata: Metadata = {
  title: "Our Approach – The 8-Step Framework",
  description:
    "Discover, Architect, Build, Integrate, Automate, Govern, Measure, and Optimize: how Better Insights CX builds connected business systems.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return <ServiceTemplate data={SERVICE_PRACTICE_PAGES["our-approach"]} />;
}

