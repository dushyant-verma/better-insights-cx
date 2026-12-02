import { MetadataRoute } from "next";
import { getPosts } from "@/lib/wordpress/api";
import { SOLUTIONS_BY_NEED, SOLUTIONS_BY_INDUSTRY, SOLUTIONS_BY_ROLE } from "@/lib/data/solutions-catalog";
import { SERVICE_PRACTICE_PAGES } from "@/lib/data/cx-pages";
import { getPublicCaseStudies } from "@/lib/data/cx-case-studies";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://betterinsights.in").replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${siteUrl}/approach`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/platforms/zoho/one`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/platforms/salesforce`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/platforms/zoho-or-salesforce`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/case-studies`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/testimonials`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/insights`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${siteUrl}/guides/crm-readiness-checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/events/fixing-lead-leakage`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/resources/faqs`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/how-we-work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/partners`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/data-protection`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms-and-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const needRoutes: MetadataRoute.Sitemap = [
    ...SOLUTIONS_BY_NEED.map((s) => ({
      url: `${siteUrl}/solutions/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/solutions/were-firefighting`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/solutions/build-before-you-scale`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];

  const industryRoutes: MetadataRoute.Sitemap = SOLUTIONS_BY_INDUSTRY.map((s) => ({
    url: `${siteUrl}/industries/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const roleRoutes: MetadataRoute.Sitemap = SOLUTIONS_BY_ROLE.map((s) => ({
    url: `${siteUrl}/roles/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = Object.keys(SERVICE_PRACTICE_PAGES)
    .filter((slug) => slug !== "our-approach")
    .map((slug) => ({
      url: `${siteUrl}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const caseStudyRoutes: MetadataRoute.Sitemap = getPublicCaseStudies().map((cs) => ({
    url: `${siteUrl}/case-studies/${cs.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const { posts } = await getPosts({ perPage: 100 });
    postRoutes = posts.map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: new Date(post.modified || post.date),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    // Fallback
  }

  return [
    ...staticRoutes,
    ...needRoutes,
    ...industryRoutes,
    ...roleRoutes,
    ...serviceRoutes,
    ...caseStudyRoutes,
    ...postRoutes,
  ];
}
