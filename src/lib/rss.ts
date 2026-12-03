import {
  SECTION_META,
  getArticlesForSection,
  type ContentSection,
} from "@/lib/content";
import { SITE_URL, siteConfig } from "@/config/site";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSectionRssXml(section: ContentSection): string {
  const meta = SECTION_META[section];
  const articles = getArticlesForSection(section).slice(0, 40);
  const feedUrl = `${SITE_URL}/${section}/rss.xml`;
  const sectionUrl = `${SITE_URL}/${section}`;

  const itemsXml = articles
    .map((post) => {
      const link = `${SITE_URL}/${section}/${post.slug}`;
      const pubDate = new Date(post.datePublished).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(meta.title)}</title>
    <link>${escapeXml(sectionUrl)}</link>
    <description>${escapeXml(meta.description)}</description>
    <language>en</language>
    <copyright>${escapeXml(siteConfig.brand.disclaimer)}</copyright>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
