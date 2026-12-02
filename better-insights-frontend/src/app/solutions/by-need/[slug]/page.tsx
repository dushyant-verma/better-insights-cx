import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SOLUTIONS_BY_NEED, getSolutionBySlug } from "@/lib/data/solutions-catalog";
import { SolutionTemplate } from "@/components/templates/SolutionTemplate";

export function generateStaticParams() {
  return SOLUTIONS_BY_NEED.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getSolutionBySlug("by-need", slug);
  if (!data) return {};
  return { title: data.title, description: data.description };
}

export default async function SolutionByNeedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getSolutionBySlug("by-need", slug);
  if (!data) notFound();
  return <SolutionTemplate data={data} />;
}

