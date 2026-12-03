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

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How much does ${cat.title.toLowerCase()} development cost in India?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${cat.title} start at ${formatInr(minPrice)} for template-based Low Budget builds and scale into Mid-Range customized designs, backend dashboards, and API integrations, or scoped Advanced custom systems.`,
        },
      },
      {
        "@type": "Question",
        name: `How fast can PlayLaunch deliver ${cat.shortTitle} projects?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Prebuilt, tested ${cat.shortTitle} solutions with client content ready can ship in under 1 day* to 2–4 days, while custom Mid-Range builds and Google Play Store publishing target 2–3 days* for store review.`,
        },
      },
      {
        "@type": "Question",
        name: "Can PlayLaunch also publish my mobile app on Google Play and transfer ownership?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We provide a complete pre-submission app audit, ASO assets, live Google Play Store launch via our established organization console targeting 2–3 days*, and complete Play Console ownership transfer in under 48 hours*.",
        },
      },
    ],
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
          />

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
        </div>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
