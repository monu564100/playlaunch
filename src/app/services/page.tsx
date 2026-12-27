import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Zap } from "lucide-react";
import { SITE_URL, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { CATALOGUE_CATEGORIES, PUBLIC_PACKAGES } from "@/config/catalogue";
import { Navbar } from "@/components/sections/Navbar";
import { ExpressDeliveryHook } from "@/components/sections/ExpressDeliveryHook";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { ServiceCatalogueClient } from "@/components/catalogue/ServiceCatalogueClient";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Website & App Catalogue (203 Services) | PlayLaunch",
    description:
      "Compare 203 website, Android app, quick-commerce, SaaS & AI builds in India from ₹999 (web) & ₹4,999 (apps) with INR calculator & 2–4d* express.",
    path: "/services",
    keywords: [
      "website development cost india",
      "website development cost calculator india",
      "android app development cost india",
      "quick commerce app development",
      "ecommerce website and app bundle India",
      "AI mobile app development india",
    ],
  }),
  openGraph: {
    title: "Website & App Service Catalogue (INR Pricing) | PlayLaunch",
    description:
      "Compare Low Budget, Mid-Range, and Advanced custom development across 15 website and mobile app categories—plus Play Store publishing & transfer.",
    url: `${SITE_URL}/services`,
    siteName: siteConfig.brand.name,
    images: [
      {
        url: `${SITE_URL}/og/services-catalogue.png`,
        width: 1200,
        height: 630,
        alt: "PlayLaunch Website & Mobile App Service Catalogue",
      },
    ],
  },
};

export default function ServicesCataloguePage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Service Catalogue", path: "/services" },
  ]);

  const offerCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "PlayLaunch Website & Mobile App Development Catalogue",
    url: `${SITE_URL}/services`,
    numberOfItems: CATALOGUE_CATEGORIES.length,
    itemListElement: CATALOGUE_CATEGORIES.map((cat, idx) => ({
      "@type": "OfferCatalog",
      position: idx + 1,
      name: cat.title,
      url: `${SITE_URL}/services/${cat.slug}`,
    })),
  };

  const servicesFaqs = [
    {
      question: "How do Low Budget, Mid-Range, and Advanced tiers differ?",
      answer:
        "Low Budget builds use tested templates, reusable backend modules, 1–2 user roles, and 7-day support. Mid-Range adds customized UI/branding, extended database schemas, advanced admin panels, multiple integrations, and 30-day support. Advanced systems with complex multi-role workflows are individually scoped.",
    },
    {
      question:
        "Can you build quick-commerce and hyperlocal delivery apps cleanly on a fast budget?",
      answer:
        "Yes. Our food, grocery, milk, medicine, and hyperlocal delivery app stacks support dark-store dispatch, rider partner apps, live ETA tracking, and WhatsApp alerts with 2–4 day* prebuilt delivery targets once content is ready.",
    },
    {
      question:
        "Are Play Store publishing and Google developer fees included in app development prices?",
      answer:
        "Google developer account fees ($25 one-time), hosting, domains, paid plugins, and AI model API usage are billed separately. Play Store publishing assistance (₹2,999) and PlayLaunch's full audit + ASO + publishing (target 2–3 days* after audit; Google review can take up to 7+ days) + official transfer workflow are available transparently.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: servicesFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main id="main-content" className="bg-white">
        <section className="border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">Service Catalogue</span>
            </nav>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#00754B]">
                  <Zap className="h-3.5 w-3.5" />
                  Hyperlocal Speed · Reusable Foundations · 15 Categories
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  Complete Website &amp; Mobile App Service Catalogue
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                  From ₹999 portfolio websites and quick-commerce delivery apps
                  engineered to deliver faster than Flipkart and Amazon, to AI
                  assistants and full Play Store launch + ownership transfer.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {PUBLIC_PACKAGES.map((p) => (
                    <a
                      key={p.id}
                      href="#quotation-calculator"
                      className="rounded-full border border-[#E6EAF2] bg-white px-3 py-1 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]"
                    >
                      {p.name}: {p.startingPrice}
                    </a>
                  ))}
                  <Link
                    href="/kiosk"
                    className="rounded-full border border-[#00C07F]/40 bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#00754B] hover:bg-[#D1FAE5]"
                  >
                    Interactive 3D Showroom Kiosks →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ExpressDeliveryHook />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ServiceCatalogueClient />

          <section
            aria-labelledby="services-faq-heading"
            className="mt-16 border-t border-[#E6EAF2] pt-12"
          >
            <h2
              id="services-faq-heading"
              className="font-heading text-2xl font-extrabold text-[#0B1220]"
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {servicesFaqs.map((faq) => (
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
