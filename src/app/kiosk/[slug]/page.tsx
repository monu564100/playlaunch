import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Cpu,
  ExternalLink,
  Layers,
  MapPin,
} from "lucide-react";
import {
  KIOSK_LIVE_URLS,
  KIOSK_SOLUTIONS,
  getKioskSolutionBySlug,
} from "@/config/kiosk";
import { SITE_URL, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { KioskInteractiveStudio } from "@/components/kiosk/KioskInteractiveStudio";

export function generateStaticParams() {
  return KIOSK_SOLUTIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = getKioskSolutionBySlug(slug);
  if (!sol) {
    return buildPageMetadata({
      title: "3D Kiosk Solution Not Found | PlayLaunch",
      description: "Explore PlayLaunch interactive 3D storefront kiosk solutions.",
      path: "/kiosk",
      noIndex: true,
    });
  }

  const base = buildPageMetadata({
    title: sol.seoTitle,
    description: sol.seoDescription,
    path: `/kiosk/${sol.slug}`,
    keywords: [sol.targetKeyword, ...sol.secondaryKeywords],
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      url: `${SITE_URL}/kiosk/${sol.slug}`,
      title: sol.seoTitle,
      description: sol.seoDescription,
      images: [
        {
          url: `${SITE_URL}${sol.ogImage}`,
          width: 1200,
          height: 630,
          alt: sol.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: sol.seoTitle,
      description: sol.seoDescription,
      images: [`${SITE_URL}${sol.ogImage}`],
    },
  };
}

export default async function KioskSolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getKioskSolutionBySlug(slug);
  if (!sol) notFound();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "3D Kiosk Service", path: "/kiosk" },
    { name: sol.shortTitle, path: `/kiosk/${sol.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: sol.h1,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    serviceType: sol.targetKeyword,
    areaServed: "India",
    description: sol.seoDescription,
    url: `${SITE_URL}/kiosk/${sol.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sol.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const relatedSolutions = KIOSK_SOLUTIONS.filter((s) => s.slug !== sol.slug).slice(0, 3);
  const defaultDemoTab =
    sol.slug === "automobile-ev-showroom-3d-kiosk"
      ? "live-stage"
      : sol.slug === "retail-showroom-3d-kiosk"
        ? "furniture-stage"
        : sol.slug === "real-estate-3d-walkthrough-kiosk"
          ? "realestate-stage"
          : sol.slug === "education-museum-3d-kiosk"
            ? "electronics-stage"
            : sol.slug === "healthcare-dental-3d-kiosk"
              ? "kiosk-studio"
              : "marketplace";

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
      <main id="main-content" className="bg-white text-[#0B1220]">
        {/* Hero */}
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20">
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
              <Link href="/kiosk" className="hover:text-[#0B1220]">
                3D Kiosk Service
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-[#0B1220]">{sol.shortTitle}</span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full border border-[#2F6BFF]/25 bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D56E0]">
                  {sol.eyebrow}
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                  {sol.h1}
                </h1>
                <p className="mt-4 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 text-sm sm:text-base leading-relaxed text-[#334155]">
                  {sol.directAnswer}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <WhatsAppButton
                    label="Book Industry Kiosk on WhatsApp"
                    message={sol.whatsappMessage}
                    location="kiosk"
                    size="lg"
                  />
                  <a
                    href={sol.liveViewerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3.5 text-sm font-bold text-[#0B1220] hover:border-[#2F6BFF]"
                  >
                    <span>Try Live 3D Viewer</span>
                    <ExternalLink className="h-4 w-4 text-[#1D56E0]" />
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#5B6577]">
                  <span>
                    <strong className="text-[#0B1220]">Benchmark Scope:</strong>{" "}
                    {sol.indicativeStartingRange}
                  </span>
                  <span>·</span>
                  <span>
                    <strong className="text-[#0B1220]">WhatsApp:</strong>{" "}
                    {siteConfig.brand.whatsappDisplay}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-3 shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-white">
                    <Image
                      src={sol.heroImage}
                      alt={sol.heroImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store Benefits + Interactive Capabilities */}
        <section className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Why Showrooms Deploy This 3D Touchscreen Kiosk
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#5B6577]">
              {sol.summary}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {sol.storeBenefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-[24px] border border-[#E6EAF2] bg-white p-6"
                >
                  <h3 className="font-heading text-lg font-bold text-[#0B1220]">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008A5B]">
                  <Layers className="h-4 w-4" />
                  <span>Visitor Touch Capabilities</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                  {sol.interactiveFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D56E0]">
                  <Cpu className="h-4 w-4" />
                  <span>Recommended Kiosk Hardware &amp; Software Specs</span>
                </div>
                <dl className="mt-4 divide-y divide-[#E6EAF2] text-sm">
                  {sol.hardwareSpecs.map((row) => (
                    <div
                      key={row.spec}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between"
                    >
                      <dt className="font-bold text-[#0B1220]">{row.spec}</dt>
                      <dd className="text-[#5B6577] sm:text-right">
                        {row.recommendation}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Live 3D Sandbox Section */}
        <section className="border-b border-[#E6EAF2] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                Try the Live 3D Kiosk &amp; Template Gallery in Your Browser
              </h2>
              <p className="mt-2 text-sm text-[#5B6577]">
                Interact with{" "}
                <a
                  href={KIOSK_LIVE_URLS.viewer3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D56E0] hover:underline"
                >
                  viewer.xerod.net/3d-kiosk
                </a>{" "}
                or browse every showroom kit inside{" "}
                <a
                  href={KIOSK_LIVE_URLS.marketplace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D56E0] hover:underline"
                >
                  viewer.xerod.net/marketplace
                </a>
                .
              </p>
            </div>
            <KioskInteractiveStudio defaultTab={defaultDemoTab} />
          </div>
        </section>

        {/* 3-Step Rollout + City Coverage */}
        <section className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              How PlayLaunch Launches Your Store 3D Kiosk in 3 Steps
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {sol.deploymentSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-[24px] border border-[#E6EAF2] bg-white p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1220] font-heading text-xs font-extrabold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0B1220]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white p-4 text-xs text-[#5B6577]">
              <MapPin className="h-4 w-4 text-[#00C07F]" />
              <strong className="text-[#0B1220]">Top Deployment Cities:</strong>
              {sol.useCaseCities.map((c) => (
                <span
                  key={c}
                  className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 font-medium text-[#334155]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SSR FAQs */}
        <section className="border-b border-[#E6EAF2] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-7 space-y-4">
              {sol.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6"
                >
                  <h3 className="font-heading text-base font-bold text-[#0B1220] sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>

            {/* Related Kiosk Verticals + Hub Link */}
            <div className="mt-10 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-base font-extrabold text-[#0B1220]">
                  Other Interactive 3D Kiosk Verticals
                </h3>
                <Link
                  href="/kiosk"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D56E0] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to 3D Kiosk Service Hub</span>
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {relatedSolutions.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/kiosk/${rel.slug}`}
                    className="rounded-xl border border-[#E6EAF2] bg-white p-3.5 text-xs font-bold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                  >
                    {rel.shortTitle} →
                  </Link>
                ))}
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
