import { SITE_URL } from "@/config/site";
import { CATALOGUE_CATEGORIES } from "@/config/catalogue";
import {
  INTL_PUBLISH_PAGES,
  PLAY_STORE_PUBLISHING_HREFLANG,
  type IntlLocaleSlug,
} from "@/config/intl";
import { REGION_CONFIGS } from "@/config/regions";
import { GUIDES_DATA } from "@/config/guides";
import { KIOSK_SOLUTIONS } from "@/config/kiosk";
import {
  getProgrammaticCatalog,
  isProgrammaticPageIndexable,
} from "@/config/seo/programmatic";
import {
  ARTICLES_PER_PAGE,
  getArticlesForSection,
  type ContentSection,
} from "@/lib/content";

export interface SitemapUrlItem {
  url: string;
  lastModified: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  alternates?: {
    languages: Record<string, string>;
  };
}

export const SITEMAP_PARTITIONS = [
  "core.xml",
  "fixes-and-stacks.xml",
  "playbooks.xml",
  "markets.xml",
] as const;

export type SitemapPartition = (typeof SITEMAP_PARTITIONS)[number];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isoDate(val: string | Date): string {
  const d = typeof val === "string" ? new Date(val) : val;
  if (Number.isNaN(d.getTime())) return "2026-12-13T00:00:00.000Z";
  return d.toISOString();
}

function staggeredIso(seed: string, windowDays = 16): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const offsetDays = hash % windowDays;
  const baseMs = Date.UTC(2026, 11, 20, 12, 0, 0); // 2026-12-20T12:00:00Z
  return new Date(baseMs - offsetDays * 86_400_000).toISOString();
}

export function getUrlsForPartition(partition: SitemapPartition): SitemapUrlItem[] {
  const catalog = getProgrammaticCatalog();
  const todayMod = "2026-12-20T12:00:00.000Z";
  const freshMod = "2026-12-16T00:00:00.000Z";
  const catalogMod = "2026-12-07T00:00:00.000Z";
  const legalMod = "2026-12-02T00:00:00.000Z";

  if (partition === "core.xml") {
    const urls: SitemapUrlItem[] = [
      { url: `${SITE_URL}/`, lastModified: todayMod, changeFrequency: "weekly", priority: 1.0 },
      { url: `${SITE_URL}/kiosk`, lastModified: "2026-12-27T00:00:00.000Z", changeFrequency: "weekly", priority: 0.95 },
      ...KIOSK_SOLUTIONS.map((k) => ({
        url: `${SITE_URL}/kiosk/${k.slug}`,
        lastModified: "2026-12-27T00:00:00.000Z",
        changeFrequency: "weekly" as const,
        priority: 0.88,
      })),
      { url: `${SITE_URL}/services`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.95 },
      { url: `${SITE_URL}/sitemap`, lastModified: todayMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/play-store-fixes`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/deploy`, lastModified: todayMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/launch-desk`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/aso-for`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/playbooks`, lastModified: todayMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/markets`, lastModified: todayMod, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/compare/testerscommunity-vs-playlaunch`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.92 },
      { url: `${SITE_URL}/compare/testers-community-alternatives`, lastModified: freshMod, changeFrequency: "weekly", priority: 0.92 },
      { url: `${SITE_URL}/app-audit`, lastModified: freshMod, changeFrequency: "monthly", priority: 0.9 },
      { url: `${SITE_URL}/aso-assets`, lastModified: freshMod, changeFrequency: "monthly", priority: 0.9 },
      {
        url: `${SITE_URL}/play-store-publishing`,
        lastModified: "2026-12-21T18:00:00.000Z",
        changeFrequency: "monthly",
        priority: 0.92,
        alternates: { languages: PLAY_STORE_PUBLISHING_HREFLANG },
      },
      ...(Object.keys(INTL_PUBLISH_PAGES) as IntlLocaleSlug[]).map((slug) => ({
        url: `${SITE_URL}/${slug}`,
        lastModified: "2026-12-21T18:00:00.000Z",
        changeFrequency: "weekly" as const,
        priority: 0.9,
        alternates: { languages: PLAY_STORE_PUBLISHING_HREFLANG },
      })),
      { url: `${SITE_URL}/app-ownership-transfer`, lastModified: freshMod, changeFrequency: "monthly", priority: 0.9 },
      { url: `${SITE_URL}/publish-app-without-14-days-testing`, lastModified: "2026-12-21T12:00:00.000Z", changeFrequency: "weekly", priority: 0.93 },
      { url: `${SITE_URL}/organization-console-vs-12-testers`, lastModified: "2026-12-21T12:00:00.000Z", changeFrequency: "weekly", priority: 0.91 },
      { url: `${SITE_URL}/tools/12-testers-readiness-checker`, lastModified: "2026-12-21T12:00:00.000Z", changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/guides`, lastModified: "2026-12-25T12:00:00.000Z", changeFrequency: "weekly", priority: 0.9 },
      ...Object.values(GUIDES_DATA).map((g) => ({
        url: `${SITE_URL}/guides/${g.slug}`,
        lastModified: "2026-12-25T12:00:00.000Z",
        changeFrequency: "weekly" as const,
        priority: g.slug === "publish-app-in-playstore" ? 0.95 : 0.9,
      })),
      ...REGION_CONFIGS.map((r) => ({
        url: `${SITE_URL}/${r.slug}`,
        lastModified: staggeredIso(r.slug, 10),
        changeFrequency: "monthly" as const,
        priority: 0.88,
      })),
      ...CATALOGUE_CATEGORIES.map((c) => ({
        url: `${SITE_URL}/services/${c.slug}`,
        lastModified: todayMod,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      })),
      { url: `${SITE_URL}/about-the-team`, lastModified: catalogMod, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/editorial-policy`, lastModified: catalogMod, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/privacy-policy`, lastModified: todayMod, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/terms`, lastModified: legalMod, changeFrequency: "yearly", priority: 0.3 },
      { url: `${SITE_URL}/refund-policy`, lastModified: todayMod, changeFrequency: "yearly", priority: 0.3 },
    ];

    const sections: ContentSection[] = ["blog", "news", "tech"];
    for (const section of sections) {
      const articles = getArticlesForSection(section);
      const latestMod =
        articles.length > 0
          ? isoDate(articles[0].dateModified || articles[0].datePublished)
          : freshMod;

      urls.push({
        url: `${SITE_URL}/${section}`,
        lastModified: latestMod,
        changeFrequency: section === "news" ? "daily" : "weekly",
        priority: 0.85,
      });

      const totalPages = Math.max(1, Math.ceil(articles.length / ARTICLES_PER_PAGE));
      for (let p = 2; p <= totalPages; p++) {
        urls.push({
          url: `${SITE_URL}/${section}/page/${p}`,
          lastModified: latestMod,
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }

      for (const post of articles) {
        urls.push({
          url: `${SITE_URL}/${section}/${post.slug}`,
          lastModified: isoDate(post.dateModified || post.datePublished),
          changeFrequency: "monthly",
          priority: 0.82,
        });
      }
    }

    return urls;
  }

  if (partition === "fixes-and-stacks.xml") {
    return [
      ...catalog.byKind["play-store-fixes"],
      ...catalog.byKind.deploy,
      ...catalog.byKind["launch-desk"],
      ...catalog.byKind["aso-for"],
    ].map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: staggeredIso(p.path, 14),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  }

  if (partition === "playbooks.xml") {
    return catalog.byKind.playbooks.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: staggeredIso(p.path, 14),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));
  }

  const indexableMarkets = catalog.byKind.markets.filter((p) =>
    isProgrammaticPageIndexable("markets", p.slug)
  );
  return indexableMarkets.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: staggeredIso(p.path, 14),
    changeFrequency: "monthly" as const,
    priority: 0.78,
  }));
}

export function renderUrlsetXml(items: SitemapUrlItem[]): string {
  const hasAlternates = items.some((i) => i.alternates?.languages);
  const rows = items
    .map((item) => {
      const altLinks = item.alternates?.languages
        ? Object.entries(item.alternates.languages)
            .map(
              ([lang, href]) =>
                `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}"/>`
            )
            .join("\n") + "\n"
        : "";
      return (
        `  <url>\n` +
        `    <loc>${escapeXml(item.url)}</loc>\n` +
        altLinks +
        `    <lastmod>${escapeXml(item.lastModified)}</lastmod>\n` +
        `    <changefreq>${item.changeFrequency}</changefreq>\n` +
        `    <priority>${item.priority.toFixed(2)}</priority>\n` +
        `  </url>`
      );
    })
    .join("\n");

  const xmlnsXhtml = hasAlternates
    ? ` xmlns:xhtml="http://www.w3.org/1999/xhtml"`
    : "";

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${xmlnsXhtml}>\n` +
    `${rows}\n` +
    `</urlset>\n`
  );
}

export function renderSitemapIndexXml(): string {
  const lastMod = "2026-12-13T00:00:00.000Z";
  const children = SITEMAP_PARTITIONS.map(
    (part) =>
      `  <sitemap>\n` +
      `    <loc>${escapeXml(`${SITE_URL}/sitemaps/${part}`)}</loc>\n` +
      `    <lastmod>${lastMod}</lastmod>\n` +
      `  </sitemap>`
  ).join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${children}\n` +
    `</sitemapindex>\n`
  );
}

export function getAllSitemapUrls(): SitemapUrlItem[] {
  const seen = new Set<string>();
  const combined: SitemapUrlItem[] = [];
  for (const part of SITEMAP_PARTITIONS) {
    for (const item of getUrlsForPartition(part)) {
      if (!seen.has(item.url)) {
        seen.add(item.url);
        combined.push(item);
      }
    }
  }
  return combined;
}
