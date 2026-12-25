import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import {
  SECTION_META,
  type ArticleRecord,
  type ArticleSummary,
} from "@/lib/content";
import { SITE_URL, siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MdxArticleRenderer } from "@/components/articles/MdxArticleRenderer";
import { ShareButtons } from "@/components/articles/ShareButtons";

export async function ArticleDetailView({
  article,
  related,
}: {
  article: ArticleRecord;
  related: ArticleSummary[];
}) {
  const meta = SECTION_META[article.section];
  const articlePath = `/${article.section}/${article.slug}`;
  const fullUrl = `${SITE_URL}${articlePath}`;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: meta.shortTitle, path: `/${article.section}` },
    {
      name: article.category,
      path: `/${article.section}/category/${article.categorySlug}`,
    },
    { name: article.title, path: articlePath },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": meta.schemaType,
    headline: article.title,
    description: article.description,
    image: [`${SITE_URL}${article.heroImage}`],
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
    author: {
      "@type": "Organization",
      name: article.author,
      url: `${SITE_URL}/about-the-team`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/icon-512.png`,
      },
    },
    keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <Navbar />
      <main className="overflow-x-clip bg-white">
        <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
          >
            <Link href="/" className="hover:text-[#0B1220]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/${article.section}`} className="hover:text-[#0B1220]">
              {meta.shortTitle}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/${article.section}/category/${article.categorySlug}`}
              className="hover:text-[#0B1220]"
            >
              {article.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate text-[#0B1220]">{article.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            {/* Main Article Column */}
            <div className="min-w-0 lg:col-span-8">
              <header className="border-b border-[#E6EAF2] pb-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5B6577]">
                  <Link
                    href={`/${article.section}/category/${article.categorySlug}`}
                    className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-[#1D56E0] hover:border-[#1D56E0]"
                  >
                    {article.category}
                  </Link>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readingTimeMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Published: {article.datePublished}
                  </span>
                  {article.dateModified !== article.datePublished && (
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[#00754B]">
                      Updated: {article.dateModified}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
                  {article.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00C07F] to-[#2F6BFF] text-xs font-bold text-white">
                      PL
                    </span>
                    <div>
                      <p className="font-semibold text-[#0B1220]">
                        {article.author}
                      </p>
                      <Link
                        href="/editorial-policy"
                        className="text-xs text-[#5B6577] hover:text-[#1D56E0]"
                      >
                        Fact-checked per PlayLaunch Editorial Policy
                      </Link>
                    </div>
                  </div>
                  <ShareButtons url={fullUrl} title={article.title} />
                </div>
              </header>

              {/* Hero Image (eager priority load) */}
              <figure className="mt-8 overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={article.heroImage}
                    alt={`${article.title} — ${article.primaryKeyword}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 760px"
                    className="object-cover"
                  />
                </div>
                {article.imageCredit && (
                  <figcaption className="border-t border-[#E6EAF2] bg-white px-4 py-2.5 text-xs text-[#5B6577]">
                    Image credit:{" "}
                    {article.imageSourceUrl ? (
                      <a
                        href={article.imageSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#1D56E0] hover:underline"
                      >
                        {article.imageCredit}
                      </a>
                    ) : (
                      <span>{article.imageCredit}</span>
                    )}
                  </figcaption>
                )}
              </figure>

              {/* Mobile TOC */}
              {article.headings.length > 0 && (
                <details className="mt-6 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 lg:hidden">
                  <summary className="cursor-pointer font-heading text-sm font-bold text-[#0B1220]">
                    Table of Contents
                  </summary>
                  <ul className="mt-3 space-y-2 border-t border-[#E6EAF2] pt-3">
                    {article.headings.map((h) => (
                      <li
                        key={h.id}
                        className={h.level === 3 ? "pl-4 text-xs" : "text-sm"}
                      >
                        <a
                          href={`#${h.id}`}
                          className="text-[#5B6577] hover:text-[#1D56E0]"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              {/* MDX Body */}
              <div className="mt-8">
                <MdxArticleRenderer
                  source={article.content}
                  articleTitle={article.title}
                />
              </div>

              {/* Structured FAQ Block (renders + emits FAQPage JSON-LD only when present) */}
              {article.faqs && article.faqs.length > 0 && (
                <section
                  aria-label="Frequently Asked Questions"
                  className="mt-10 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5 space-y-4">
                    {article.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-2xl border border-[#E6EAF2] bg-white p-5"
                      >
                        <h3 className="font-heading text-base font-bold text-[#0B1220]">
                          {faq.question}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Sources */}
              {article.sources.length > 0 && (
                <section
                  aria-label="Primary Sources"
                  className="mt-10 rounded-2xl border border-[#E6EAF2] bg-white p-6"
                >
                  <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                    Sources &amp; Official Documentation
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {article.sources.map((src) => (
                      <li key={src.url} className="text-sm">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#1D56E0] hover:underline"
                        >
                          <span>
                            {src.title}
                            {src.publisher ? ` (${src.publisher})` : ""}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Tags */}
              {article.tagSlugs.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {article.tagSlugs.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/${article.section}/tag/${t.slug}`}
                      className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#5B6577] hover:border-[#1D56E0] hover:text-[#0B1220]"
                    >
                      #{t.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* End-of-Article Service Links + WhatsApp CTA */}
              <div className="mt-10 rounded-[24px] border border-[#A7F3D0] bg-[#ECFDF5]/45 p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                  Ready to launch on Google Play without guesswork?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                  PlayLaunch audits your Android build, prepares ASO store
                  assets, publishes live via our established Play Console (target
                  2–3 days* after audit; Google review can take up to 7+ days),
                  and transfers complete ownership to your account typically in
                  under 48 hours* once Google processes the transfer.
                </p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    { label: "App Audit Service", href: "/app-audit" },
                    { label: "ASO Asset Design", href: "/aso-assets" },
                    {
                      label: "Play Store Publishing",
                      href: "/play-store-publishing",
                    },
                    {
                      label: "App Ownership Transfer",
                      href: "/app-ownership-transfer",
                    },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] hover:text-[#1D56E0]"
                      >
                        <Check className="h-4 w-4 text-[#00754B]" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Book a 30-Min Call on WhatsApp"
                    message={`Hi PlayLaunch! I read your article on "${article.title}" and want to launch my app.`}
                    location="subpage"
                  />
                  <Link
                    href={`/${article.section}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] hover:text-[#1D56E0]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>All {meta.shortTitle} articles</span>
                  </Link>
                </div>
                <p className="mt-3 text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote}
                </p>
              </div>

              {/* Author Box */}
              <div className="mt-8 rounded-[24px] border border-[#E6EAF2] bg-white p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00C07F] to-[#2F6BFF] font-heading text-base font-bold text-white">
                      PL
                    </span>
                    <div>
                      <p className="font-heading text-base font-bold text-[#0B1220]">
                        {article.author}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#5B6577]">
                        Android publishing specialists helping founders,
                        freelancers, and agencies pass Play policy checks, boost
                        ASO conversion, and transfer console ownership cleanly.
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-3 text-xs font-semibold">
                    <Link
                      href="/about-the-team"
                      className="rounded-xl border border-[#E6EAF2] px-3 py-2 text-[#0B1220] hover:border-[#1D56E0]"
                    >
                      About Team
                    </Link>
                    <Link
                      href="/editorial-policy"
                      className="rounded-xl border border-[#E6EAF2] px-3 py-2 text-[#0B1220] hover:border-[#1D56E0]"
                    >
                      Editorial Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Desktop Sidebar: TOC + Service Links */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 space-y-6">
                {article.headings.length > 0 && (
                  <div className="card-surface p-6">
                    <p className="font-heading text-sm font-bold text-[#0B1220]">
                      On this page
                    </p>
                    <ul className="mt-4 space-y-2.5 border-l border-[#E6EAF2] pl-4">
                      {article.headings.map((h) => (
                        <li
                          key={h.id}
                          className={h.level === 3 ? "pl-3 text-xs" : "text-sm"}
                        >
                          <a
                            href={`#${h.id}`}
                            className="block text-[#5B6577] transition-colors hover:text-[#1D56E0]"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="card-surface bg-[#F8FAFC] p-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#00754B]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Launch in 2–3 Days*</span>
                  </div>
                  <h2 className="mt-3 font-heading text-lg font-bold text-[#0B1220]">
                    Skip trial-and-error submissions
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B6577]">
                    Get an audit, ASO assets, live publishing, and official Play
                    Console transfer in under 48 hours* after transfer review.
                  </p>
                  <div className="mt-4 space-y-2 text-xs font-semibold">
                    <Link
                      href="/app-audit"
                      className="block text-[#1D56E0] hover:underline"
                    >
                      1. Pre-submission App Audit →
                    </Link>
                    <Link
                      href="/aso-assets"
                      className="block text-[#1D56E0] hover:underline"
                    >
                      2. Play Store ASO Assets →
                    </Link>
                    <Link
                      href="/play-store-publishing"
                      className="block text-[#1D56E0] hover:underline"
                    >
                      3. Play Store Publishing →
                    </Link>
                    <Link
                      href="/app-ownership-transfer"
                      className="block text-[#1D56E0] hover:underline"
                    >
                      4. Ownership Transfer (&lt;48h*) →
                    </Link>
                  </div>
                  <div className="mt-5">
                    <WhatsAppButton
                      label="Book on WhatsApp"
                      message={`Hi PlayLaunch! I read "${article.title}" and want to book a call.`}
                      location="subpage"
                      size="sm"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <section
              aria-label="Related articles"
              className="mt-16 border-t border-[#E6EAF2] pt-12"
            >
              <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                Related PlayLaunch Guides
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <article
                    key={`${item.section}-${item.slug}`}
                    className="card-surface flex flex-col justify-between p-5 transition-[border-color] hover:border-[#CFD8EA]"
                  >
                    <div>
                      <span className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D56E0]">
                        {item.section.toUpperCase()} · {item.category}
                      </span>
                      <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#0B1220]">
                        <Link
                          href={`/${item.section}/${item.slug}`}
                          className="hover:text-[#1D56E0]"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5B6577]">
                        {item.description}
                      </p>
                    </div>
                    <Link
                      href={`/${item.section}/${item.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D56E0] hover:text-[#0B1220]"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
