import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PLATFORM_PAGES, type CxTopicPageData } from "@/lib/data/cx-pages";
import { PlatformTemplate } from "@/components/templates/PlatformTemplate";

const NESTED_PLATFORM_MAP: Record<string, Record<string, string>> = {
  zoho: {
    one: "zoho-one",
    crm: "zoho-crm-bigin",
    bigin: "zoho-crm-bigin",
    desk: "zoho-desk",
    people: "zoho-people-payroll",
    payroll: "zoho-people-payroll",
    books: "zoho-books-inventory",
    inventory: "zoho-books-inventory",
    analytics: "zoho-analytics",
    mail: "zoho-mail-backstage-pos",
    backstage: "zoho-mail-backstage-pos",
    pos: "zoho-mail-backstage-pos",
  },
  integrations: {
    whatsapp: "whatsapp",
    "telephony-ivr": "telephony-ivr",
    "payment-gateways": "payment-gateways",
    "erp-accounting": "erp-accounting",
    "website-forms": "website-forms",
  },
};

function resolveNestedPlatform(platform: string, app: string): CxTopicPageData | undefined {
  const key = NESTED_PLATFORM_MAP[platform]?.[app];
  return key ? PLATFORM_PAGES[key] : undefined;
}

export function generateStaticParams() {
  const params: Array<{ slug: string; app: string }> = [];
  for (const [platform, apps] of Object.entries(NESTED_PLATFORM_MAP)) {
    for (const app of Object.keys(apps)) {
      params.push({ slug: platform, app });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; app: string }>;
}): Promise<Metadata> {
  const { slug, app } = await params;
  const data = resolveNestedPlatform(slug, app);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/platforms/${slug}/${app}` },
  };
}

export default async function PlatformAppPage({
  params,
}: {
  params: Promise<{ slug: string; app: string }>;
}) {
  const { slug, app } = await params;
  const data = resolveNestedPlatform(slug, app);
  if (!data) notFound();
  return <PlatformTemplate data={data} />;
}

