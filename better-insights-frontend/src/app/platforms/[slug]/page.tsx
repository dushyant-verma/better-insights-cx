import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PLATFORM_PAGES } from "@/lib/data/cx-pages";
import { PlatformTemplate } from "@/components/templates/PlatformTemplate";

export function generateStaticParams() {
  return [
    ...Object.keys(PLATFORM_PAGES).map((slug) => ({ slug })),
    { slug: "zoho" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug = slug === "zoho" ? "zoho-one" : slug;
  const data = PLATFORM_PAGES[resolvedSlug];
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/platforms/${slug}` },
  };
}

export default async function PlatformDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolvedSlug = slug === "zoho" ? "zoho-one" : slug;
  const data = PLATFORM_PAGES[resolvedSlug];
  if (!data) notFound();
  return <PlatformTemplate data={data} />;
}

