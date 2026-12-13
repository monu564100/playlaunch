import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { CATALOGUE_CATEGORIES } from "@/config/catalogue";
import { REGION_CONFIGS } from "@/config/regions";
import {
  ARTICLES_PER_PAGE,
  getArticlesForSection,
  getCategoriesForSection,
  getTagsForSection,
  type ContentSection,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const freshMod = new Date("2026-12-13T00:00:00Z");
  const catalogMod = new Date("2026-12-07T00:00:00Z");
  const legalMod = new Date("2026-12-02T00:00:00Z");

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const, lastMod: freshMod },
    { path: "/services", priority: 0.95, changeFrequency: "weekly" as const, lastMod: freshMod },
    {
      path: "/compare/testerscommunity-vs-playlaunch",
      priority: 0.92,
      changeFrequency: "weekly" as const,
      lastMod: freshMod,
    },
    {
      path: "/compare/testers-community-alternatives",
      priority: 0.92,
      changeFrequency: "weekly" as const,
      lastMod: freshMod,
    },
    ...REGION_CONFIGS.map((r) => ({
      path: `/${r.slug}`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastMod: catalogMod,
    })),
    ...CATALOGUE_CATEGORIES.map((c) => ({
      path: `/services/${c.slug}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      lastMod: catalogMod,
    })),
    { path: "/app-audit", priority: 0.9, changeFrequency: "monthly" as const, lastMod: freshMod },
    { path: "/aso-assets", priority: 0.9, changeFrequency: "monthly" as const, lastMod: freshMod },
    {
      path: "/play-store-publishing",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastMod: freshMod,
    },
    {
      path: "/app-ownership-transfer",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastMod: freshMod,
    },
    {
      path: "/about-the-team",
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastMod: catalogMod,
    },
    {
      path: "/editorial-policy",
      priority: 0.6,
      changeFrequency: "monthly" as const,
      lastMod: catalogMod,
    },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastMod: legalMod,
    },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const, lastMod: legalMod },
    {
      path: "/refund-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastMod: legalMod,
    },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.lastMod,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const defaultMod = catalogMod;

  const sections: ContentSection[] = ["blog", "news", "tech"];

  for (const section of sections) {
    const articles = getArticlesForSection(section);
    const latestMod =
      articles.length > 0
        ? new Date(articles[0].dateModified || articles[0].datePublished)
        : defaultMod;

    entries.push({
      url: `${SITE_URL}/${section}`,
      lastModified: latestMod,
      changeFrequency: section === "news" ? "daily" : "weekly",
      priority: 0.85,
    });

    const totalPages = Math.max(
      1,
      Math.ceil(articles.length / ARTICLES_PER_PAGE)
    );
    for (let p = 2; p <= totalPages; p++) {
      entries.push({
        url: `${SITE_URL}/${section}/page/${p}`,
        lastModified: latestMod,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }

    for (const cat of getCategoriesForSection(section)) {
      entries.push({
        url: `${SITE_URL}/${section}/category/${cat.slug}`,
        lastModified: latestMod,
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }

    for (const tag of getTagsForSection(section)) {
      entries.push({
        url: `${SITE_URL}/${section}/tag/${tag.slug}`,
        lastModified: latestMod,
        changeFrequency: "weekly",
        priority: 0.55,
      });
    }

    for (const post of articles) {
      entries.push({
        url: `${SITE_URL}/${section}/${post.slug}`,
        lastModified: new Date(post.dateModified || post.datePublished),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
