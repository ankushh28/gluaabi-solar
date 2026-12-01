import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().slice(0, 10);
  return [
    { url: abs("/"), lastModified: today, changeFrequency: "weekly", priority: 1 },
    { url: abs("/subsidy/"), lastModified: today, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/business/"), lastModified: today, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/blog/"), lastModified: today, changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map(p => ({
      url: abs(`/blog/${p.slug}/`),
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
