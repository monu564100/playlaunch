import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import {
  REGION_CONFIGS,
  getRegionBySlug,
  type RegionConfig,
} from "@/config/regions";
import { SITE_URL, siteConfig } from "@/config/site";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import { ExpressDeliveryHook } from "@/components/sections/ExpressDeliveryHook";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function RegionLandingTemplate({ slug }: { slug: string }) {
  const region: RegionConfig | undefined = getRegionBySlug(slug);
  if (!region) notFound();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: `Google Play Publishing (${region.countryName})`, path: `/${region.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Google Play App Publishing & Ownership Transfer — ${region.countryName}`,
    description: region.seoDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
      telephone: siteConfig.brand.whatsappNumber,
    },
    areaServed: {
      "@type": "Country",
      name: region.countryName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: "39",
      url: `${SITE_URL}/${region.slug}`,
      availability: "https://schema.org/InStock",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: region.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const otherRegions = REGION_CONFIGS.filter((r) => r.slug !== region.slug);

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
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-gradient-to-b from-[#F8FAFC] to-white py-12 sm:py-16">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">
                Google Play Launch · {region.countryName}
              </span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#00754B]">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>{region.eyebrow}</span>
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {region.h1}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
                  {region.intro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label={`Book ${region.countryName} Launch Call`}
                    message={region.whatsappMessage}
                    location="subpage"
                    size="lg"
                  />
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
                  >
                    <span>Explore 170+ App &amp; Web Services</span>
                    <ArrowRight className="h-4 w-4 text-[#1D56E0]" />
                  </Link>
                </div>

                <p className="mt-4 text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-sm">
                  <Image
                    src={region.heroImage}
                    alt={`Publish App on Google Play from ${region.countryName} — Audit, ASO, Launch & Ownership Transfer`}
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

        {/* Local Compliance Context */}
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-wider text-[#1D56E0] uppercase">
                {region.cityFocus} · Market-Specific Strategy
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {region.localContext.heading}
              </h2>
              <p className="mt-3 text-base text-[#5B6577]">
                {region.localContext.summary}
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {region.localContext.points.map((pt) => (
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
          </div>
        </section>

        {/* Dual USD & INR Pricing + Express Hook */}
        <section className="border-y border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  Transparent Pricing for {region.countryName} Builders (USD &amp; INR)
                </h2>
                <p className="mt-2 text-sm text-[#5B6577]">
                  Illustrative USD equivalents for international teams. Final
                  quotation is locked transparently during our under-30-minute
                  WhatsApp call.
                </p>

                <div className="mt-6 space-y-4">
                  {region.pricingSummary.map((row) => (
                    <div
                      key={row.tier}
                      className="rounded-2xl border border-[#E6EAF2] bg-white p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-[#0B1220]">
                          {row.tier}
                        </h3>
                        <span className="font-heading text-lg font-extrabold text-[#00754B]">
                          {row.usdEstimate}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#1D56E0]">
                        {row.inrReference}
                      </p>
                      <p className="mt-2 flex items-start gap-2 text-sm text-[#5B6577]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                        <span>{row.includes}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ExpressDeliveryHook compact />
                <div className="mt-5 rounded-2xl border border-[#E6EAF2] bg-white p-5">
                  <p className="font-heading text-sm font-bold text-[#0B1220]">
                    Compare Core 4-Step Services
                  </p>
                  <div className="mt-3 grid gap-2 text-xs font-semibold text-[#1D56E0]">
                    <Link href="/app-audit" className="hover:underline">
                      1. Pre-Submission App Audit →
                    </Link>
                    <Link href="/aso-assets" className="hover:underline">
                      2. Play Store ASO Assets (Icon, Banner, Screenshots) →
                    </Link>
                    <Link href="/play-store-publishing" className="hover:underline">
                      3. Organization Console Publishing (2–3 Days*) →
                    </Link>
                    <Link href="/app-ownership-transfer" className="hover:underline">
                      4. Official Console Ownership Transfer (&lt;48h*) →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs & Cross-Region Links */}
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Frequently Asked Questions ({region.countryName})
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {region.faqs.map((faq) => (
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

            {/* Sibling Regions Horizontal Links */}
            <div className="mt-14 border-t border-[#E6EAF2] pt-10">
              <h2 className="font-heading text-lg font-bold text-[#0B1220]">
                Other Global Launch Desks Served by PlayLaunch
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {otherRegions.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/${other.slug}`}
                    className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                  >
                    {other.countryName} ({other.hreflang}) →
                  </Link>
                ))}
                <Link
                  href="/"
                  className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                >
                  India / Global Home →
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
