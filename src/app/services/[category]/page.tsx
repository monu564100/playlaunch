import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import {
  CATALOGUE_CATEGORIES,
  formatInr,
  getCategoryBySlug,
} from "@/config/catalogue";
import { SITE_URL, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { ServiceCatalogueClient } from "@/components/catalogue/ServiceCatalogueClient";

export function generateStaticParams() {
  return CATALOGUE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) {
    return buildPageMetadata({
      title: "Service Category Not Found | PlayLaunch",
      description: "Browse all website and mobile app development categories.",
      path: "/services",
    });
  }

  const base = buildPageMetadata({
    title: cat.seoTitle,
    description: cat.seoDescription,
    path: `/services/${cat.slug}`,
    keywords: cat.keywords,
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [
        {
          url: `${SITE_URL}${cat.ogImage}`,
          width: 1200,
          height: 630,
          alt: cat.title,
        },
      ],
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const minPrice = Math.min(...cat.items.map((i) => i.lowBudgetInr));
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Service Catalogue", path: "/services" },
    { name: cat.title, path: `/services/${cat.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: cat.title,
    description: cat.seoDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
    },
    areaServed: "IN",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: minPrice,
      offerCount: cat.items.length,
    },
  };

  const catIndex = CATALOGUE_CATEGORIES.findIndex((c) => c.slug === cat.slug);
  const siblingCategories = CATALOGUE_CATEGORIES.filter(
    (c) => c.slug !== cat.slug
  )
    .slice(catIndex % Math.max(1, CATALOGUE_CATEGORIES.length - 4), (catIndex % Math.max(1, CATALOGUE_CATEGORIES.length - 4)) + 3);

  const categoryFaqs = [
    {
      question: `How much does ${cat.title.toLowerCase()} development cost in India?`,
      answer: `${cat.title} start at ${formatInr(minPrice)} for template-based Low Budget builds and scale into Mid-Range customized designs, backend dashboards, and API integrations, or scoped Advanced custom systems.`,
    },
    {
      question: `How fast can PlayLaunch deliver ${cat.shortTitle} projects?`,
      answer: `Prebuilt, tested ${cat.shortTitle} solutions with client content ready follow a 2–4 day* delivery target, while Google Play Store review targets 2–3 days* after audit (Google review can take up to 7 days or longer).`,
    },
    {
      question:
        "Can PlayLaunch also publish my mobile app on Google Play and transfer ownership?",
      answer:
        "Yes. We provide a complete pre-submission app audit, ASO assets, live Google Play Store launch via our established organization console (target 2–3 days* after audit; Google review can take up to 7 days or longer), and complete Play Console ownership transfer typically in under 48 hours* once Google processes the transfer.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categoryFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main id="main-content" className="bg-white">
        <section className="border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/services" className="hover:text-[#0B1220]">
                Service Catalogue
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">{cat.title}</span>
            </nav>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full border border-[#BFDBFE] bg-white px-3 py-1 text-xs font-bold text-[#1D56E0]">
                  {cat.code} · Starting at {formatInr(minPrice)}
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {cat.title}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[#5B6577]">
                  {cat.tagline}
                </p>

                <ul className="mt-5 space-y-2">
                  {cat.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#293244]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D56E0] hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to all 15 service categories
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-sm">
                  <Image
                    src={cat.heroImage}
                    alt={`${cat.title} — India INR Pricing & Features`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ServiceCatalogueClient
            initialCategorySlug={cat.slug}
            hidePublicPackages
            categoryOnlyMode
          />

          {/* Category-Specific Architecture & Google Play Launch Readiness */}
          <section
            aria-labelledby="category-architecture-heading"
            className="mt-14 rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-white px-3 py-1 text-xs font-semibold text-[#1D56E0]">
                  Category {cat.code} · {cat.items.length} Prebuilt Modules
                </span>
                <h2
                  id="category-architecture-heading"
                  className="mt-3 font-heading text-2xl font-extrabold text-[#0B1220]"
                >
                  {cat.shortTitle}: Engineering Scope &amp; Store Compliance
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577]">
                  {cat.tagline} Starting from {formatInr(minPrice)}, each{" "}
                  {cat.shortTitle.toLowerCase()} build is delivered with clean
                  documentation, responsive breakpoints, and security checks
                  calibrated for{" "}
                  {cat.track === "mobile-apps" || cat.track === "bundles"
                    ? "Android 16 (API 36), Play Store Data Safety disclosures, signed release AAB builds, and 2–3 day Organization Console launch plus <48-hour ownership transfer."
                    : cat.track === "ai"
                      ? "bounded streaming LLM endpoints, usage quota controls, privacy-safe prompt telemetry, and web + Android store readiness."
                      : "Core Web Vitals (LCP < 2.0s), schema markup, SSL deployment, and conversion-focused lead capture."}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E6EAF2] bg-white p-4">
                    <p className="text-xs font-bold text-[#1D56E0] uppercase">
                      Entry Build
                    </p>
                    <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                      {cat.items[0].name}
                    </p>
                    <p className="mt-1 text-xs text-[#5B6577]">
                      Low budget from {formatInr(cat.items[0].lowBudgetInr)} · Mid-range{" "}
                      {formatInr(cat.items[0].midRangeInr)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6EAF2] bg-white p-4">
                    <p className="text-xs font-bold text-[#00754B] uppercase">
                      Popular Workflow
                    </p>
                    <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                      {cat.items[Math.min(cat.items.length - 1, 2)].name}
                    </p>
                    <p className="mt-1 text-xs text-[#5B6577]">
                      Low budget from{" "}
                      {formatInr(
                        cat.items[Math.min(cat.items.length - 1, 2)].lowBudgetInr
                      )}{" "}
                      · Mid-range{" "}
                      {formatInr(
                        cat.items[Math.min(cat.items.length - 1, 2)].midRangeInr
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E6EAF2] bg-white p-6 lg:col-span-5">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0B1220]">
                    Pair {cat.shortTitle} With Play Store Launch
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#5B6577]">
                    <li>
                      • Pre-submission <Link href="/app-audit" className="font-semibold text-[#1D56E0] hover:underline">App Audit &amp; Policy Check</Link> against API 36 &amp; Data Safety rules
                    </li>
                    <li>
                      • Conversion-tuned <Link href="/aso-assets" className="font-semibold text-[#1D56E0] hover:underline">ASO Screenshots &amp; Feature Graphic</Link> pack
                    </li>
                    <li>
                      • <Link href="/app-ownership-transfer" className="font-semibold text-[#1D56E0] hover:underline">Full Ownership Transfer</Link> to your verified Play Console (typically &lt;48h* once Google processes the transfer)
                    </li>
                  </ul>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.keywords.slice(0, 4).map((kw) => (
                    <span
                      key={kw}
                      className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#293244]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Horizontal SEO Internal Links */}
          <section
            aria-labelledby="related-categories-heading"
            className="mt-16 border-t border-[#E6EAF2] pt-12"
          >
            <h2
              id="related-categories-heading"
              className="font-heading text-2xl font-extrabold text-[#0B1220]"
            >
              Explore Related Development &amp; Play Store Services
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siblingCategories.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/services/${sib.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white p-5 transition-colors hover:border-[#2F6BFF]"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#1D56E0]">
                      {sib.code}
                    </span>
                    <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                      {sib.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5B6577]" />
                </Link>
              ))}
              <Link
                href="/play-store-publishing"
                className="flex items-center justify-between rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-5 transition-colors hover:border-[#00C07F]"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#00754B]">
                    PLAY LAUNCH 2–3 DAYS*
                  </span>
                  <p className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                    Google Play Publishing + Ownership Transfer
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#00754B]" />
              </Link>
            </div>
          </section>

          {/* Visible Server-Rendered Category FAQs matching FAQPage Schema */}
          <section
            aria-labelledby="category-faq-heading"
            className="mt-14 border-t border-[#E6EAF2] pt-12"
          >
            <h2
              id="category-faq-heading"
              className="font-heading text-2xl font-extrabold text-[#0B1220]"
            >
              Common Questions About {cat.shortTitle}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {categoryFaqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC]/70 p-6"
                >
                  <h3 className="font-heading text-base font-bold text-[#0B1220]">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
