import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SOLUTIONS_BY_ROLE, getSolutionBySlug } from "@/lib/data/solutions-catalog";
import { SolutionTemplate } from "@/components/templates/SolutionTemplate";

export function generateStaticParams() {
  return SOLUTIONS_BY_ROLE.map((s) => ({ role: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role } = await params;
  const data = getSolutionBySlug("by-role", role);
  if (!data) return {};
  return {
    title: `${data.title} Solutions`,
    description: data.description,
    alternates: { canonical: `/roles/${role}` },
    openGraph: { title: data.title, description: data.description },
  };
}

export default async function RoleCanonicalPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  const data = getSolutionBySlug("by-role", role);
  if (!data) notFound();
  return <SolutionTemplate data={data} />;
}

