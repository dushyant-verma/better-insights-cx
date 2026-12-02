import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICE_PRACTICE_PAGES } from "@/lib/data/cx-pages";
import { ServiceTemplate } from "@/components/templates/ServiceTemplate";

export function generateStaticParams() {
  return Object.keys(SERVICE_PRACTICE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = SERVICE_PRACTICE_PAGES[slug];
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function ServicePracticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = SERVICE_PRACTICE_PAGES[slug];
  if (!data) notFound();
  return <ServiceTemplate data={data} />;
}

