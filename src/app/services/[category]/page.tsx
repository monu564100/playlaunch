import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, ArrowLeft } from "lucide-react";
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
        </div>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
