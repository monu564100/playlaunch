import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ContentSection = "blog" | "news" | "tech";

export interface ContentSource {
  title: string;
  url: string;
  publisher?: string;
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface ArticleFrontmatter {
  title: string;
  metaTitle?: string;
  description: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  tags: string[];
  datePublished: string;
  dateModified: string;
  author: string;
  heroImage: string;
  imageCredit: string;
  imageSourceUrl: string;
  sources: ContentSource[];
  faqs?: ContentFaq[];
  pillar?: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleSummary extends ArticleFrontmatter {
  section: ContentSection;
  readingTimeMinutes: number;
  wordCount: number;
  categorySlug: string;
  tagSlugs: Array<{ name: string; slug: string }>;
}

export interface ArticleRecord extends ArticleSummary {
  content: string;
  headings: TocHeading[];
}

export const SECTION_META: Record<
  ContentSection,
  {
    title: string;
    shortTitle: string;
    description: string;
    eyebrow: string;
    rssPath: string;
    schemaType: "BlogPosting" | "NewsArticle";
  }
> = {
  blog: {
    title: "Google Play Launch & ASO Guides | PlayLaunch Blog",
    shortTitle: "Blog",
    description:
      "Evergreen guides on publishing Android apps on Google Play, fixing rejections, ASO store creatives, and Play Console ownership transfer.",
    eyebrow: "Evergreen SEO Guides",
    rssPath: "/blog/rss.xml",
    schemaType: "BlogPosting",
  },
  news: {
    title: "Android & Google Play Policy News | PlayLaunch News",
    shortTitle: "News",
    description:
      "Verified updates and developer policy briefings sourced directly from Android Developers Blog and official Google Play Console announcements.",
    eyebrow: "Sourced Play & Android Updates",
    rssPath: "/news/rss.xml",
    schemaType: "NewsArticle",
  },
  tech: {
    title: "Android Publishing Technical Guides | PlayLaunch Tech",
    shortTitle: "Tech",
    description:
      "Deep technical walkthroughs covering Android App Bundles, target API levels, Play App Signing, Data Safety SDK audits, and Play Console transfers.",
    eyebrow: "Technical Playbooks",
    rssPath: "/tech/rss.xml",
    schemaType: "BlogPosting",
  },
};

export const ARTICLES_PER_PAGE = 9;

const CONTENT_ROOT = path.resolve(process.cwd(), "content");

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => String(item ?? "").trim())
    .filter(Boolean);
}

function normalizeSources(val: unknown): ContentSource[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => {
      if (typeof item === "string") {
        return { title: item, url: item };
      }
      if (item && typeof item === "object") {
        const rec = item as Record<string, unknown>;
        const title = String(rec.title ?? rec.url ?? "").trim();
        const url = String(rec.url ?? "").trim();
        const publisher = rec.publisher
          ? String(rec.publisher).trim()
          : undefined;
        if (title && url) {
          return { title, url, publisher };
        }
      }
      return null;
    })
    .filter((s): s is ContentSource => s !== null);
}

function normalizeFaqs(val: unknown): ContentFaq[] | undefined {
  if (!Array.isArray(val)) return undefined;
  const parsed = val
    .map((item) => {
      if (item && typeof item === "object") {
        const rec = item as Record<string, unknown>;
        const question = String(rec.question ?? "").trim();
        const answer = String(rec.answer ?? "").trim();
        if (question && answer) return { question, answer };
      }
      return null;
    })
    .filter((f): f is ContentFaq => f !== null);
  return parsed.length > 0 ? parsed : undefined;
}

function validateFrontmatter(
  raw: Record<string, unknown>,
  fallbackSlug: string,
  section: ContentSection
): ArticleFrontmatter {
  const title = String(raw.title ?? "").trim();
  const metaTitle = raw.metaTitle ? String(raw.metaTitle).trim() : undefined;
  const description = String(raw.description ?? "").trim();
  const slug = String(raw.slug ?? fallbackSlug).trim() || fallbackSlug;
  const primaryKeyword = String(raw.primaryKeyword ?? "").trim();
  const secondaryKeywords = normalizeStringArray(raw.secondaryKeywords);
  const category = String(raw.category ?? "General").trim() || "General";
  const tags = normalizeStringArray(raw.tags);
  const datePublished = String(raw.datePublished ?? "").trim();
  const dateModified = String(raw.dateModified ?? datePublished).trim();
  const author =
    String(raw.author ?? "PlayLaunch Editorial Team").trim() ||
    "PlayLaunch Editorial Team";
  const heroImage =
    String(raw.heroImage ?? "/images/step-golive.webp").trim() ||
    "/images/step-golive.webp";
  const imageCredit = String(raw.imageCredit ?? "PlayLaunch").trim();
  const imageSourceUrl = String(raw.imageSourceUrl ?? "").trim();
  const sources = normalizeSources(raw.sources);
  const faqs = normalizeFaqs(raw.faqs);
  const pillar = raw.pillar ? String(raw.pillar).trim() : undefined;

  if (!title || !description || !primaryKeyword || !datePublished) {
    throw new Error(
      `Invalid MDX frontmatter in /content/${section}/${fallbackSlug}.mdx: missing required fields.`
    );
  }

  return {
    title,
    metaTitle,
    description,
    slug,
    primaryKeyword,
    secondaryKeywords,
    category,
    tags,
    datePublished,
    dateModified,
    author,
    heroImage,
    imageCredit,
    imageSourceUrl,
    sources,
    faqs,
    pillar,
  };
}

export function extractHeadings(markdownBody: string): TocHeading[] {
  const lines = markdownBody.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inCodeFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim();
    if (!rawText) continue;

    const baseId = slugify(rawText) || "section";
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;
    headings.push({ id, text: rawText, level });
  }

  return headings;
}

function countWords(markdownBody: string): number {
  const plain = markdownBody
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>\[\]()!-]/g, " ");
  const tokens = plain.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

export function getSectionDirectory(section: ContentSection): string {
  return path.join(CONTENT_ROOT, section);
}

const _sectionCache = new Map<ContentSection, ArticleRecord[]>();
let _allSummariesCache: ArticleSummary[] | null = null;

export function getArticlesForSection(section: ContentSection): ArticleRecord[] {
  if (process.env.NODE_ENV === "production") {
    const cached = _sectionCache.get(section);
    if (cached) return cached;
  }

  const dir = getSectionDirectory(section);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .sort();

  const records: ArticleRecord[] = files.map((fileName) => {
    const filePath = path.join(dir, fileName);
    const rawFile = fs.readFileSync(filePath, "utf8");
    const parsed = matter(rawFile);
    const fallbackSlug = fileName.replace(/\.(mdx|md)$/i, "");
    const fm = validateFrontmatter(
      parsed.data as Record<string, unknown>,
      fallbackSlug,
      section
    );
    const wordCount = countWords(parsed.content);
    const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));
    const headings = extractHeadings(parsed.content);

    return {
      ...fm,
      section,
      content: parsed.content,
      headings,
      wordCount,
      readingTimeMinutes,
      categorySlug: slugify(fm.category),
      tagSlugs: fm.tags.map((t) => ({ name: t, slug: slugify(t) })),
    };
  });

  const sorted = records.sort((a, b) => {
    const da = new Date(a.datePublished).getTime();
    const db = new Date(b.datePublished).getTime();
    return db - da;
  });

  if (process.env.NODE_ENV === "production") {
    _sectionCache.set(section, sorted);
  }
  return sorted;
}

export function getArticleBySlug(
  section: ContentSection,
  slug: string
): ArticleRecord | null {
  const all = getArticlesForSection(section);
  return all.find((a) => a.slug === slug) ?? null;
}

export function getAllArticleSummaries(): ArticleSummary[] {
  if (process.env.NODE_ENV === "production" && _allSummariesCache) {
    return _allSummariesCache;
  }

  const sections: ContentSection[] = ["blog", "news", "tech"];
  const result = sections
    .flatMap((sec) =>
      getArticlesForSection(sec).map((record) => {
        const { content, headings, ...summary } = record;
        void content;
        void headings;
        return summary;
      })
    )
    .sort(
      (a, b) =>
        new Date(b.datePublished).getTime() -
        new Date(a.datePublished).getTime()
    );

  if (process.env.NODE_ENV === "production") {
    _allSummariesCache = result;
  }
  return result;
}

export function paginateArticles<T>(
  items: T[],
  page: number,
  pageSize = ARTICLES_PER_PAGE
) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage: safePage,
    totalPages,
    totalItems,
  };
}

export function getCategoriesForSection(section: ContentSection) {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of getArticlesForSection(section)) {
    const existing = map.get(post.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
        count: 1,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export function getTagsForSection(section: ContentSection) {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of getArticlesForSection(section)) {
    for (const tag of post.tagSlugs) {
      const existing = map.get(tag.slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(tag.slug, { name: tag.name, slug: tag.slug, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export function getRelatedArticles(
  section: ContentSection,
  currentSlug: string,
  limit = 3
): ArticleSummary[] {
  const current = getArticleBySlug(section, currentSlug);
  const pool = getAllArticleSummaries().filter(
    (item) => !(item.section === section && item.slug === currentSlug)
  );
  if (!current) return pool.slice(0, limit);

  const scored = pool.map((candidate) => {
    let score = 0;
    if (candidate.section === section) score += 2;
    if (candidate.categorySlug === current.categorySlug) score += 3;
    if (candidate.pillar && candidate.pillar === current.pillar) score += 3;
    const sharedTags = candidate.tagSlugs.filter((t) =>
      current.tagSlugs.some((ct) => ct.slug === t.slug)
    );
    score += sharedTags.length * 2;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.candidate);
}
