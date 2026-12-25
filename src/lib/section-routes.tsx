import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ARTICLES_PER_PAGE,
  SECTION_META,
  getArticleBySlug,
  getArticlesForSection,
  getCategoriesForSection,
  getRelatedArticles,
  getTagsForSection,
  paginateArticles,
  type ContentSection,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/config/site";
import { SectionArchiveView } from "@/components/articles/SectionArchiveView";
import { ArticleDetailView } from "@/components/articles/ArticleDetailView";

export function buildSectionIndexMetadata(
  section: ContentSection,
  pageNum = 1
): Metadata {
  const meta = SECTION_META[section];
  const suffix = pageNum > 1 ? ` — Page ${pageNum}` : "";
  const description =
    pageNum > 1 ? `Page ${pageNum}: ${meta.description}` : meta.description;
  return buildPageMetadata({
    title: `${meta.title}${suffix}`,
    description,
    path: pageNum > 1 ? `/${section}/page/${pageNum}` : `/${section}`,
  });
}

export function renderSectionArchive(section: ContentSection, pageNum = 1) {
  const all = getArticlesForSection(section);
  const categories = getCategoriesForSection(section);
  const tags = getTagsForSection(section);
  const { items, currentPage, totalPages } = paginateArticles(
    all,
    pageNum,
    ARTICLES_PER_PAGE
  );
  if (pageNum > totalPages && all.length > 0) notFound();

  return (
    <SectionArchiveView
      section={section}
      articles={items}
      categories={categories}
      tags={tags}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}

export function getPaginationParams(section: ContentSection) {
  const total = getArticlesForSection(section).length;
  const totalPages = Math.max(1, Math.ceil(total / ARTICLES_PER_PAGE));
  if (totalPages <= 1) return [];
  return Array.from({ length: totalPages - 1 }, (_, i) => ({
    page: String(i + 2),
  }));
}

export function getCategoryParams(section: ContentSection) {
  return getCategoriesForSection(section).map((c) => ({ category: c.slug }));
}

export function getTagParams(section: ContentSection) {
  return getTagsForSection(section).map((t) => ({ tag: t.slug }));
}

export function getArticleParams(section: ContentSection) {
  return getArticlesForSection(section).map((a) => ({ slug: a.slug }));
}

export function buildCategoryMetadata(
  section: ContentSection,
  categorySlug: string
): Metadata {
  const meta = SECTION_META[section];
  const cat = getCategoriesForSection(section).find(
    (c) => c.slug === categorySlug
  );
  const label = cat?.name ?? categorySlug;
  const base = buildPageMetadata({
    title: `${label} | PlayLaunch ${meta.shortTitle}`,
    description: `Browse ${label} articles and guides in PlayLaunch ${meta.shortTitle}.`,
    path: `/${section}/category/${categorySlug}`,
  });
  return {
    ...base,
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}

export function renderCategoryArchive(
  section: ContentSection,
  categorySlug: string
) {
  const all = getArticlesForSection(section);
  const categories = getCategoriesForSection(section);
  const tags = getTagsForSection(section);
  const cat = categories.find((c) => c.slug === categorySlug);
  const filtered = all.filter((a) => a.categorySlug === categorySlug);
  if (!cat && filtered.length === 0) notFound();

  return (
    <SectionArchiveView
      section={section}
      articles={filtered}
      categories={categories}
      tags={tags}
      currentPage={1}
      totalPages={1}
      filterLabel={cat?.name ?? categorySlug}
      filterType="category"
    />
  );
}

export function buildTagMetadata(
  section: ContentSection,
  tagSlug: string
): Metadata {
  const meta = SECTION_META[section];
  const tag = getTagsForSection(section).find((t) => t.slug === tagSlug);
  const label = tag?.name ?? tagSlug;
  const base = buildPageMetadata({
    title: `#${label} | PlayLaunch ${meta.shortTitle}`,
    description: `Articles tagged with ${label} in PlayLaunch ${meta.shortTitle}.`,
    path: `/${section}/tag/${tagSlug}`,
  });
  return {
    ...base,
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}

export function renderTagArchive(section: ContentSection, tagSlug: string) {
  const all = getArticlesForSection(section);
  const categories = getCategoriesForSection(section);
  const tags = getTagsForSection(section);
  const tag = tags.find((t) => t.slug === tagSlug);
  const filtered = all.filter((a) =>
    a.tagSlugs.some((t) => t.slug === tagSlug)
  );
  if (!tag && filtered.length === 0) notFound();

  return (
    <SectionArchiveView
      section={section}
      articles={filtered}
      categories={categories}
      tags={tags}
      currentPage={1}
      totalPages={1}
      filterLabel={tag?.name ?? tagSlug}
      filterType="tag"
    />
  );
}

export function buildArticlePageMetadata(
  section: ContentSection,
  slug: string
): Metadata {
  const article = getArticleBySlug(section, slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found | PlayLaunch",
      description: "PlayLaunch Google Play publishing and ASO resources.",
      path: `/${section}`,
    });
  }

  const generatedOgFile = path.resolve(
    process.cwd(),
    "public",
    "og",
    `${article.slug}.png`
  );
  const ogImageUrl = fs.existsSync(generatedOgFile)
    ? `${SITE_URL}/og/${article.slug}.png`
    : article.heroImage.startsWith("/")
      ? `${SITE_URL}${article.heroImage}`
      : `${SITE_URL}/images/og-image.png`;

  const baseMeta = buildPageMetadata({
    title: article.metaTitle ?? article.title,
    description: article.description,
    path: `/${section}/${article.slug}`,
    type: "article",
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
  });

  return {
    ...baseMeta,
    openGraph: {
      ...baseMeta.openGraph,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export async function renderArticleDetail(
  section: ContentSection,
  slug: string
) {
  const article = getArticleBySlug(section, slug);
  if (!article) notFound();
  const related = getRelatedArticles(section, slug, 3);
  return <ArticleDetailView article={article} related={related} />;
}
