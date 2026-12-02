import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SOLUTIONS_BY_INDUSTRY, getSolutionBySlug } from "@/lib/data/solutions-catalog";
import { IndustryTemplate } from "@/components/templates/IndustryTemplate";

export function generateStaticParams() {
  return SOLUTIONS_BY_INDUSTRY.map((s) => ({ industry: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry } = await params;
  const data = getSolutionBySlug("by-industry", industry);
  if (!data) return {};
  return {
    title: `${data.title} CX & CRM Solutions`,
    description: data.description,
    alternates: { canonical: `/industries/${industry}` },
    openGraph: { title: data.title, description: data.description },
  };
}

export default async function IndustryCanonicalPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  const data = getSolutionBySlug("by-industry", industry);
  if (!data) notFound();
  return <IndustryTemplate data={data} />;
}

