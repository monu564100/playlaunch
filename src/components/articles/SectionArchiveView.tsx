import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, Rss } from "lucide-react";
import {
  SECTION_META,
  type ArticleSummary,
  type ContentSection,
} from "@/lib/content";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";

interface SectionArchiveViewProps {
  section: ContentSection;
  articles: ArticleSummary[];
  categories: Array<{ name: string; slug: string; count: number }>;
  tags: Array<{ name: string; slug: string; count: number }>;
  currentPage: number;
  totalPages: number;
  filterLabel?: string;
  filterType?: "category" | "tag";
}

export function SectionArchiveView({
  section,
  articles,
  categories,
  tags,
  currentPage,
  totalPages,
  filterLabel,
  filterType,
}: SectionArchiveViewProps) {
  const meta = SECTION_META[section];
  const basePath = `/${section}`;

  const heading = filterLabel
    ? `${meta.shortTitle}: ${filterLabel}`
    : meta.shortTitle === "Blog"
      ? "PlayLaunch SEO & App Launch Guides"
      : meta.shortTitle === "News"
        ? "Android & Google Play Policy News"
        : "Android Publishing Technical Guides";

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: meta.shortTitle, path: basePath },
    ...(filterLabel
      ? [
          {
            name: filterLabel,
            path: `${basePath}/${filterType}/${filterLabel.toLowerCase()}`,
          },
        ]
      : []),
  ];

  const breadcrumbJsonLd = getBreadcrumbJsonLd(breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white">
        <section className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              {filterLabel ? (
                <>
                  <Link href={basePath} className="hover:text-[#0B1220]">
                    {meta.shortTitle}
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span className="text-[#0B1220]">{filterLabel}</span>
                </>
              ) : (
                <span className="text-[#0B1220]">{meta.shortTitle}</span>
              )}
            </nav>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold text-[#1D56E0]">
                  {meta.eyebrow}
                </p>
                <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {heading}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
                  {meta.description}
                </p>
              </div>

              <a
                href={meta.rssPath}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E6EAF2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1220] hover:border-[#1D56E0] hover:text-[#1D56E0]"
              >
                <Rss className="h-4 w-4 text-[#00754B]" />
                <span>{meta.shortTitle} RSS Feed</span>
              </a>
            </div>

            {categories.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <Link
                  href={basePath}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    !filterLabel
                      ? "bg-[#0B1220] text-white"
                      : "border border-[#E6EAF2] bg-white text-[#5B6577] hover:text-[#0B1220]"
                  }`}
                >
                  All Articles
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`${basePath}/category/${cat.slug}`}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      filterType === "category" &&
                      filterLabel?.toLowerCase() === cat.name.toLowerCase()
                        ? "bg-[#1D56E0] text-white"
                        : "border border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#1D56E0] hover:text-[#0B1220]"
                    }`}
                  >
                    {cat.name} ({cat.count})
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {articles.length === 0 ? (
              <div className="card-surface p-10 text-center">
                <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                  No published articles in this view yet
                </h2>
                <p className="mt-2 text-sm text-[#5B6577]">
                  Browse other PlayLaunch sections or check back after the next
                  editorial run.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((post) => (
                  <article
                    key={`${post.section}-${post.slug}`}
                    className="card-surface flex flex-col justify-between overflow-hidden transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#CFD8EA]"
                  >
                    <div>
                      <Link
                        href={`/${post.section}/${post.slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#E6EAF2] bg-[#F8FAFC]"
                      >
                        <Image
                          src={post.heroImage}
                          alt={post.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6577]">
                          <Link
                            href={`/${post.section}/category/${post.categorySlug}`}
                            className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-0.5 font-semibold text-[#1D56E0] hover:border-[#1D56E0]"
                          >
                            {post.category}
                          </Link>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {post.readingTimeMinutes} min read
                          </span>
                        </div>

                        <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-[#0B1220]">
                          <Link
                            href={`/${post.section}/${post.slug}`}
                            className="hover:text-[#1D56E0]"
                          >
                            {post.title}
                          </Link>
                        </h2>

                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5B6577]">
                          {post.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E6EAF2] px-6 py-4 text-xs text-[#5B6577]">
                      <span>{post.datePublished}</span>
                      <Link
                        href={`/${post.section}/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#1D56E0] hover:text-[#0B1220]"
                      >
                        <span>Read guide</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination */}
            {!filterLabel && totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-12 flex items-center justify-center gap-2"
              >
                {currentPage > 1 && (
                  <Link
                    href={
                      currentPage === 2
                        ? basePath
                        : `${basePath}/page/${currentPage - 1}`
                    }
                    className="rounded-xl border border-[#E6EAF2] bg-white px-4 py-2 text-sm font-semibold text-[#0B1220] hover:border-[#1D56E0]"
                  >
                    Previous
                  </Link>
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <Link
                      key={pageNum}
                      href={
                        pageNum === 1
                          ? basePath
                          : `${basePath}/page/${pageNum}`
                      }
                      aria-current={pageNum === currentPage ? "page" : undefined}
                      className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                        pageNum === currentPage
                          ? "bg-[#0B1220] text-white"
                          : "border border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#1D56E0]"
                      }`}
                    >
                      {pageNum}
                    </Link>
                  )
                )}
                {currentPage < totalPages && (
                  <Link
                    href={`${basePath}/page/${currentPage + 1}`}
                    className="rounded-xl border border-[#E6EAF2] bg-white px-4 py-2 text-sm font-semibold text-[#0B1220] hover:border-[#1D56E0]"
                  >
                    Next
                  </Link>
                )}
              </nav>
            )}

            {/* Tag directory */}
            {tags.length > 0 && (
              <div className="mt-14 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8">
                <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                  Topics &amp; Tags in {meta.shortTitle}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag.slug}
                      href={`${basePath}/tag/${tag.slug}`}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        filterType === "tag" &&
                        filterLabel?.toLowerCase() === tag.name.toLowerCase()
                          ? "bg-[#1D56E0] text-white"
                          : "border border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#1D56E0] hover:text-[#0B1220]"
                      }`}
                    >
                      #{tag.name} ({tag.count})
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
