import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicCaseStudies, getPublicCaseStudyBySlug } from "@/lib/data/cx-case-studies";
import { CaseStudyTemplate } from "@/components/templates/CaseStudyTemplate";

export function generateStaticParams() {
  return getPublicCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getPublicCaseStudyBySlug(slug);
  if (!study) return {};
  return { title: study.title, description: study.problem };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getPublicCaseStudyBySlug(slug);
  if (!study) notFound();
  return <CaseStudyTemplate study={study} />;
}
