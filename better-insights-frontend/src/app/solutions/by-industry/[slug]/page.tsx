import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SOLUTIONS_BY_INDUSTRY, getSolutionBySlug } from "@/lib/data/solutions-catalog";
import { IndustryTemplate } from "@/components/templates/IndustryTemplate";

export function generateStaticParams() {
  return SOLUTIONS_BY_INDUSTRY.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getSolutionBySlug("by-industry", slug);
  if (!data) return {};
  return { title: data.title, description: data.description };
}

export default async function SolutionByIndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getSolutionBySlug("by-industry", slug);
  if (!data) notFound();
  return <IndustryTemplate data={data} />;
}

