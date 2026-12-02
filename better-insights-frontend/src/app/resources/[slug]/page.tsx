import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RESOURCE_PAGES } from "@/lib/data/cx-pages";
import { ResourceLeadTemplate } from "@/components/templates/ResourceCompanyTemplate";

export function generateStaticParams() {
  return Object.keys(RESOURCE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = RESOURCE_PAGES[slug];
  if (!data) return {};
  return { title: data.title, description: data.description };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = RESOURCE_PAGES[slug];
  if (!data) notFound();
  return (
    <ResourceLeadTemplate
      eyebrow={data.eyebrow}
      title={data.title}
      description={data.description}
      items={data.highlights}
      formHeading={
        slug === "newsletter"
          ? "Subscribe to the BICX Newsletter"
          : slug === "webinars-events"
            ? "Register for Upcoming Sessions"
            : "Download Guides & Checklists"
      }
    />
  );
}
