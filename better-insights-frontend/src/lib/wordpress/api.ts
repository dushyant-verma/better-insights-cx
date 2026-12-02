import { WPPost, WPPage, WPCategory, WPCaseStudy, WPSearchResult } from "@/types/wordpress";
import { STATIC_POSTS, STATIC_CATEGORIES } from "./static-posts";

/**
 * Return all locally configured pages.
 */
export async function getPages(): Promise<WPPage[]> {
  return [];
}

/**
 * Return a single page by its slug.
 */
export async function getPageBySlug(_slug: string): Promise<WPPage | null> {
  return null;
}

/**
 * Fetch published posts with pagination and category filtering from local data.
 */
export async function getPosts(options: {
  page?: number;
  perPage?: number;
  category?: number;
  search?: string;
} = {}): Promise<{ posts: WPPost[]; total: number }> {
  const { page = 1, perPage = 12, category, search } = options;

  let filtered = [...STATIC_POSTS];
  if (category) {
    filtered = filtered.filter((p) => p.categories && p.categories.includes(category));
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.rendered.toLowerCase().includes(q) ||
        (p.excerpt?.rendered && p.excerpt.rendered.toLowerCase().includes(q))
    );
  }

  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);
  return { posts: paginated, total: filtered.length };
}

/**
 * Fetch a single post by slug from local data.
 */
export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const post = STATIC_POSTS.find((p) => p.slug === slug);
  return post || null;
}

/**
 * Fetch all categories from local data.
 */
export async function getCategories(): Promise<WPCategory[]> {
  return STATIC_CATEGORIES;
}

/**
 * Return all case studies.
 */
export async function getCaseStudies(): Promise<WPCaseStudy[]> {
  return [];
}

/**
 * Return a single case study by slug.
 */
export async function getCaseStudyBySlug(_slug: string): Promise<WPCaseStudy | null> {
  return null;
}

/**
 * Search content across local posts.
 */
export async function searchContent(query: string): Promise<WPSearchResult[]> {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return STATIC_POSTS.filter(
    (p) =>
      p.title.rendered.toLowerCase().includes(q) ||
      (p.excerpt?.rendered && p.excerpt.rendered.toLowerCase().includes(q))
  ).map((p) => ({
    id: p.id,
    title: p.title.rendered,
    url: `/insights/${p.slug}`,
    type: "post",
    subtype: "post",
  }));
}
