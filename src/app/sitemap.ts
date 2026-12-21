import type { MetadataRoute } from "next";
import { getAllSitemapUrls } from "@/lib/sitemaps";

export default function sitemap(): MetadataRoute.Sitemap {
  return getAllSitemapUrls().map((item) => ({
    url: item.url,
    lastModified: item.lastModified,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
    ...(item.alternates ? { alternates: item.alternates } : {}),
  }));
}
