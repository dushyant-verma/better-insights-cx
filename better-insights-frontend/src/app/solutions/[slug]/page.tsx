import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  SOLUTIONS_BY_NEED,
  SOLUTIONS_BY_STAGE,
  type SolutionPageData,
} from "@/lib/data/solutions-catalog";
import { SolutionTemplate } from "@/components/templates/SolutionTemplate";

const NEED_AND_STAGE: SolutionPageData[] = [
  ...SOLUTIONS_BY_NEED,
  ...SOLUTIONS_BY_STAGE,
];

function resolveSolution(slug: string): SolutionPageData | undefined {
  if (slug === "build-before-you-scale") {
    return SOLUTIONS_BY_STAGE.find((s) => s.slug === "were-about-to-scale");
  }
  return NEED_AND_STAGE.find((s) => s.slug === slug);
}

export function generateStaticParams() {
  return [
    ...NEED_AND_STAGE.map((s) => ({ slug: s.slug })),
    { slug: "build-before-you-scale" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = resolveSolution(slug);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/solutions/${slug}` },
    openGraph: { title: data.title, description: data.description },
  };
}

export default async function SolutionCanonicalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = resolveSolution(slug);
  if (!data) notFound();
  return <SolutionTemplate data={data} />;
}

