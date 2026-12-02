import type { MetadataRoute } from "next";
import { SITE_URL, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02T00:00:00Z");

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/app-audit", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/aso-assets", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/play-store-publishing",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/app-ownership-transfer",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    {
      path: "/refund-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const blogRoutes = siteConfig.blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...blogRoutes,
  ];
}
