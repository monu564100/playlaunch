import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Languages,
  ShieldCheck,
} from "lucide-react";
import {
  INTL_LANGUAGE_SWITCHER,
  INTL_PUBLISH_PAGES,
  type IntlLocaleSlug,
} from "@/config/intl";
import { REGION_CONFIGS } from "@/config/regions";
import { SITE_URL, siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function LocalizedPublishPageView({ slug }: { slug: IntlLocaleSlug }) {
  const page = INTL_PUBLISH_PAGES[slug];
  const isRtl = page.dir === "rtl";
  const BreadcrumbArrow = isRtl ? ChevronLeft : ChevronRight;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: page.ui.homeLabel, path: "/" },
    { name: page.ui.breadcrumbCurrent, path: `/${page.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.seoDescription,
    inLanguage: page.langTag,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
      telephone: siteConfig.brand.whatsappNumber,
    },
    areaServed: {
      "@type": "Place",
      name: page.countryFocus,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: "39",
      url: `${SITE_URL}/${page.slug}`,
      availability: "https://schema.org/InStock",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const englishDesks = REGION_CONFIGS.filter((r) =>
    ["publish-app-usa", "publish-app-uk", "publish-app-uae", "publish-app-nigeria"].includes(r.slug)
  );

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
      <main
        id="main-content"
        lang={page.langTag}
        dir={page.dir}
        className="bg-white"
      >
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-12 sm:py-16">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
              >
                <Link href="/" className="hover:text-[#0B1220]">
                  {page.ui.homeLabel}
                </Link>
                <BreadcrumbArrow className="h-3.5 w-3.5" />
                <span className="text-[#0B1220]">{page.ui.breadcrumbCurrent}</span>
              </nav>

              {/* Compact hreflang Language Switcher */}
              <div
                aria-label={page.ui.languageSwitcherLabel}
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B6577]">
                  <Languages className="h-3.5 w-3.5 text-[#1D56E0]" />
                  <span>{page.ui.languageSwitcherLabel}</span>
                </span>
                {INTL_LANGUAGE_SWITCHER.map((item) => {
                  const active = item.href === `/${page.slug}`;
                  return (
                    <Link
                      key={item.hreflang}
                      href={item.href}
                      hrefLang={item.hreflang}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        active
                          ? "bg-[#0B1220] text-white"
                          : "border border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#2F6BFF] hover:text-[#0B1220]"
                      }`}
                    >
                      {item.nativeLabel}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#00754B]">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>{page.ui.eyebrow}</span>
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {page.h1}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                  {page.intro}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {page.trustChips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] shadow-xs"
                    >
                      <Check className="h-3.5 w-3.5 text-[#00C07F]" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label={page.ui.primaryCtaLabel}
                    message={page.whatsappMessage}
                    location="subpage"
                    size="lg"
                  />
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                  >
                    <span>{page.ui.secondaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4 text-[#1D56E0]" />
                  </Link>
                </div>

                <p className="mt-4 text-xs text-[#5B6577]">
                  * {page.ui.timelineFootnote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-sm">
                  <Image
                    src={page.heroImage}
                    alt={page.h1}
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

        {/* 4-Step PlayLaunch Flow */}
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {page.ui.stepsHeading}
              </h2>
              <p className="mt-2 text-base text-[#5B6577]">
                {page.ui.stepsSubheading}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((step) => (
                <article
                  key={step.stepNum}
                  className="flex flex-col rounded-[24px] border border-[#E6EAF2] bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-extrabold tracking-widest text-[#1D56E0]">
                      {step.stepNum}
                    </span>
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#00754B]">
                      {step.timing}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {step.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Market Compliance Context & Transparent Pricing */}
        <section className="border-y border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              {page.ui.localHeading}
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {page.localPoints.map((pt) => (
                <article
                  key={pt.title}
                  className="rounded-[24px] border border-[#E6EAF2] bg-white p-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#00754B]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                    {pt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {pt.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  {page.ui.pricingHeading}
                </h2>
                <p className="mt-2 text-sm text-[#5B6577]">
                  {page.ui.pricingSubheading}
                </p>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {page.pricingCards.map((card) => (
                  <div
                    key={card.tier}
                    className="rounded-[24px] border border-[#E6EAF2] bg-white p-6"
                  >
                    <p className="text-xs font-bold text-[#1D56E0]">{card.badge}</p>
                    <h3 className="mt-2 font-heading text-base font-bold text-[#0B1220]">
                      {card.tier}
                    </h3>
                    <p className="mt-2 font-heading text-lg font-extrabold text-[#00754B]">
                      {card.estimate}
                    </p>
                    <p className="mt-3 flex items-start gap-2 text-sm text-[#5B6577]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                      <span>{card.includes}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Native FAQs + Cross-Locale Links */}
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              {page.ui.faqHeading}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {page.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-[#E6EAF2] bg-white p-6"
                >
                  <h3 className="font-heading text-base font-bold text-[#0B1220]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14 border-t border-[#E6EAF2] pt-10">
              <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                {page.ui.englishMarketsHeading}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {englishDesks.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${r.slug}`}
                    className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                  >
                    {r.countryName} ({r.hreflang})
                  </Link>
                ))}
                <Link
                  href="/play-store-publishing"
                  className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                >
                  Global Play Store Publishing (EN)
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
