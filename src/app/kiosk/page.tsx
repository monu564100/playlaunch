import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Check,
  ChevronRight,
  Cpu,
  ExternalLink,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { SITE_URL, siteConfig } from "@/config/site";
import {
  KIOSK_COMPARISON_ROWS,
  KIOSK_HUB_FAQS,
  KIOSK_HUB_METADATA,
  KIOSK_LIVE_URLS,
  KIOSK_PACKAGE_TIERS,
  KIOSK_SOLUTIONS,
  KIOSK_TEMPLATES,
  buildKioskWhatsAppUrl,
} from "@/config/kiosk";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { KioskInteractiveStudio } from "@/components/kiosk/KioskInteractiveStudio";
import { KioskConfigurator } from "@/components/kiosk/KioskConfigurator";

const baseMeta = buildPageMetadata({
  title: KIOSK_HUB_METADATA.title,
  description: KIOSK_HUB_METADATA.description,
  path: "/kiosk",
  keywords: KIOSK_HUB_METADATA.keywords,
});

export const metadata: Metadata = {
  ...baseMeta,
  openGraph: {
    ...baseMeta.openGraph,
    url: `${SITE_URL}/kiosk`,
    title: KIOSK_HUB_METADATA.title,
    description: KIOSK_HUB_METADATA.description,
    images: [
      {
        url: `${SITE_URL}/og/kiosk-india.png`,
        width: 1200,
        height: 630,
        alt: "PlayLaunch India's First Interactive 3D Model Kiosk Service for Stores & Showrooms",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: KIOSK_HUB_METADATA.title,
    description: KIOSK_HUB_METADATA.description,
    images: [`${SITE_URL}/og/kiosk-india.png`],
  },
};

export default function KioskServiceHubPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "3D Kiosk Service India", path: "/kiosk" },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/kiosk#service`,
    name: "PlayLaunch Interactive 3D Storefront & Showroom Kiosk Service India",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Bengaluru" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Delhi" },
      { "@type": "City", name: "Hyderabad" },
    ],
    serviceType: [
      "3D Model Kiosk Service India",
      "Interactive Showroom Touchscreen Kiosk Software",
      "Retail Endless-Aisle 3D Kiosk Deployment",
      "Real Estate 3D Sales Gallery Kiosk",
      "Automobile & Jewellery 3D Configurator Kiosk",
    ],
    description: KIOSK_HUB_METADATA.description,
    url: `${SITE_URL}/kiosk`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KIOSK_HUB_FAQS.map((faq) => ({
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
      <main id="main-content" className="bg-white text-[#0B1220]">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#E6EAF2] bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-[#00C07F]/15 via-[#2F6BFF]/10 to-transparent blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-[#0B1220]">
                3D Kiosk Service India
              </span>
            </nav>

            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-4 py-1.5 text-xs font-bold text-[#00754B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>India&apos;s Interactive 3D Model Kiosk Service Provider</span>
                </span>

                <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  Turn Your Storefront &amp; Showroom Into an{" "}
                  <span className="bg-gradient-to-r from-[#00C07F] via-[#2F6BFF] to-[#7C5CFF] bg-clip-text text-transparent">
                    Interactive 3D Kiosk
                  </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569]">
                  <strong>PlayLaunch</strong> delivers complete storefront and showroom 3D touchscreen kiosk setups across India—combining hardware guidance, custom 3D model conversion, and real-time touch software (powered by{" "}
                  <a
                    href={KIOSK_LIVE_URLS.viewer3d}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1D56E0] underline decoration-[#2F6BFF]/30 underline-offset-4 hover:decoration-[#2F6BFF]"
                  >
                    viewer.xerod.net
                  </a>
                  ). Visitors spin products 360°, change colors &amp; parts live, scan QR for phone AR, and book on WhatsApp.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <WhatsAppButton
                    label="Book Kiosk on WhatsApp"
                    message={buildKioskWhatsAppUrl().split("text=")[1]
                      ? decodeURIComponent(buildKioskWhatsAppUrl().split("text=")[1])
                      : undefined}
                    location="kiosk"
                    size="lg"
                    magnetic
                  />
                  <a
                    href="#live-demo"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] px-6 py-4 text-sm sm:text-base font-bold text-[#0B1220] transition-colors hover:border-[#2F6BFF] hover:bg-white"
                  >
                    <Box className="h-4 w-4 text-[#2F6BFF]" />
                    <span>Try Live 3D Kiosk Below</span>
                  </a>
                </div>

                {/* Quick Trust & Capability Chips */}
                <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                  {[
                    "GLB · FBX · OBJ · STL",
                    "EN + हिन्दी Bilingual UI",
                    "Offline Cache Safe",
                    "QR Phone AR + UPI Quote",
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#00C07F]" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#5B6577]">
                  Call or WhatsApp <strong className="text-[#0B1220]">{siteConfig.brand.whatsappDisplay}</strong> · Bengaluru HQ · Pan-India deployment
                </p>
              </div>

              {/* Hero Interactive Hardware Visual Showcase */}
              <div className="lg:col-span-6">
                <div className="relative rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-3 sm:p-4 shadow-[0_30px_70px_-30px_rgba(11,18,32,0.18)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E6EAF2] bg-white">
                    <Image
                      src="/images/kiosk/xerod-3d-kiosk-desktop-960.webp"
                      alt="Interactive 3D Car Showroom Kiosk live display powered by XeroD viewer"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Floating Live Badges Below Visual */}
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={KIOSK_LIVE_URLS.viewer3d}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3 text-xs transition-colors hover:border-[#2F6BFF]"
                    >
                      <div>
                        <div className="font-bold text-[#0B1220]">Try 3D Kiosk Viewer</div>
                        <div className="text-[#5B6577]">viewer.xerod.net/3d-kiosk</div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#1D56E0]" />
                    </a>

                    <a
                      href={KIOSK_LIVE_URLS.marketplace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3 text-xs transition-colors hover:border-[#00C07F]"
                    >
                      <div>
                        <div className="font-bold text-[#0B1220]">Browse 3D Marketplace</div>
                        <div className="text-[#5B6577]">viewer.xerod.net/marketplace</div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#008A5B]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE LIVE 3D DEMO STUDIO */}
        <section
          id="live-demo"
          className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-[#2F6BFF]/25 bg-white px-3.5 py-1 text-xs font-bold text-[#1D56E0]">
                Hands-On Interactive Sandbox
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                Try the Live 3D Store Kiosk &amp; Template Marketplace Right Now
              </h2>
              <p className="mt-3 text-base text-[#5B6577]">
                Click <strong className="text-[#0B1220]">Start Interactive 3D Viewer</strong> below to test touch controls in wide showroom or upright store-totem mode—directly powered by{" "}
                <a
                  href={KIOSK_LIVE_URLS.viewer3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D56E0] hover:underline"
                >
                  viewer.xerod.net/3d-kiosk
                </a>{" "}
                and{" "}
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

            <div className="mt-10">
              <KioskInteractiveStudio defaultTab="live-stage" />
            </div>
          </div>
        </section>

        {/* 3. REAL LIVE SCREENSHOT GALLERY & WHAT VISITORS CAN DO */}
        <section className="border-b border-[#E6EAF2] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#008A5B]">
                  Verified Real-Time Capabilities
                </span>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                  Built for High-Conversion Storefloors &amp; Walk-By Traffic
                </h2>
                <p className="mt-3 text-base text-[#5B6577]">
                  Every template runs cleanly inside Chrome or Edge kiosk mode on Windows, Android, Linux, ChromeOS, or smart touch screens (8 GB RAM minimum).
                </p>
              </div>
              <a
                href={KIOSK_LIVE_URLS.marketplace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2.5 text-xs font-bold text-[#1D56E0] hover:bg-white"
              >
                <span>Open Full Marketplace</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {KIOSK_TEMPLATES.map((tpl) => (
                <article
                  key={tpl.id}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full border-b border-[#E6EAF2] bg-white">
                    <Image
                      src={tpl.image}
                      alt={tpl.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D56E0]">
                      {tpl.brandDemo}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-extrabold text-[#0B1220]">
                      {tpl.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6577]">
                      {tpl.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#E6EAF2] pt-4 text-xs text-[#334155]">
                      {tpl.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#00C07F]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={tpl.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D56E0] hover:underline"
                    >
                      <span>Open Live 3D Template</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* 4 Key Architectural Strengths */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Cpu,
                  title: "8 GB RAM + Browser Runtime",
                  body: "Runs cleanly inside locked Chrome/Edge kiosk mode on Windows 11, Android, Linux, ChromeOS, or Mac—zero proprietary hardware lock-in.",
                },
                {
                  icon: WifiOff,
                  title: "Offline Storefront Safe",
                  body: "Caches 3D assets locally after first load so intermittent mall or expo Wi-Fi never freezes live product demos.",
                },
                {
                  icon: Smartphone,
                  title: "QR-to-Phone AR Placement",
                  body: "Shoppers scan any kiosk screen QR with iOS or Android phones to place the item at 1:1 scale in their own room—zero app download.",
                },
                {
                  icon: Layers,
                  title: "Upload Your Own CAD / 3D",
                  body: "Supports GLB, GLTF, STL, OBJ, and FBX meshes with automated mesh reduction—or let our team model products from studio photos.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E6EAF2] bg-white p-5"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D56E0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-heading text-base font-bold text-[#0B1220]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B6577]">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. 6 INDUSTRY 3D KIOSK SOLUTIONS (/kiosk/[slug]) */}
        <section
          id="industries"
          className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D56E0]">
                Industry-Dedicated Showroom Blueprints
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                Interactive 3D Kiosk Solutions Across 6 Indian Industries
              </h2>
              <p className="mt-3 text-base text-[#5B6577]">
                Select your storefront or showroom vertical to inspect tailored screen sizes, hardware benchmarks, interactive features, and deployment steps.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {KIOSK_SOLUTIONS.map((sol) => (
                <Link
                  key={sol.slug}
                  href={`/kiosk/${sol.slug}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#E6EAF2] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#2F6BFF]/50 hover:shadow-xl"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#1D56E0]">
                      {sol.eyebrow}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-extrabold text-[#0B1220] group-hover:text-[#1D56E0]">
                      {sol.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {sol.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E6EAF2] pt-4">
                    <div className="text-xs font-semibold text-[#008A5B]">
                      {sol.indicativeStartingRange}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs font-bold text-[#0B1220]">
                      <span>View Hardware &amp; 3D Specs</span>
                      <ArrowRight className="h-4 w-4 text-[#2F6BFF] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. COMPARISON TABLE */}
        <section className="border-b border-[#E6EAF2] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#008A5B]">
                Why Interactive 3D Wins
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                Print Standees vs Looping TV Ads vs PlayLaunch 3D Kiosk
              </h2>
            </div>

            <div className="mt-10 overflow-x-auto rounded-[24px] border border-[#E6EAF2] bg-white shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs font-bold uppercase tracking-wider text-[#5B6577]">
                    <th className="p-4 sm:p-5">Storefront Criterion</th>
                    <th className="p-4 sm:p-5">Printed Standee / Poster</th>
                    <th className="p-4 sm:p-5">Passive 2D Digital Signage</th>
                    <th className="p-4 sm:p-5 bg-[#ECFDF5]/60 text-[#00754B]">
                      PlayLaunch 3D Touch Kiosk
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EAF2]">
                  {KIOSK_COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F8FAFC]/60">
                      <td className="p-4 sm:p-5 font-semibold text-[#0B1220]">
                        {row.feature}
                      </td>
                      <td className="p-4 sm:p-5 text-[#5B6577]">{row.printStandee}</td>
                      <td className="p-4 sm:p-5 text-[#5B6577]">{row.videoSignage}</td>
                      <td className="p-4 sm:p-5 bg-[#ECFDF5]/35 font-semibold text-[#0B1220]">
                        {row.playlaunch3d}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. PACKAGES + INTERACTIVE CONFIGURATOR */}
        <section
          id="kiosk-pricing"
          className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D56E0]">
                Transparent India Benchmarks &amp; Turnkey Scopes
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                Choose Software-Only or Full Store Hardware + 3D Setup
              </h2>
              <p className="mt-3 text-base text-[#5B6577]">
                Bring an existing commercial touch screen or bundle 43&quot;–65&quot; showroom totem recommendations tailored to your budget and 3D SKU count.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {KIOSK_PACKAGE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-[26px] border p-7 ${
                    tier.featured
                      ? "border-[#00C07F] bg-white shadow-[0_24px_60px_-24px_rgba(0,192,127,0.3)] ring-1 ring-[#00C07F]/40"
                      : "border-[#E6EAF2] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          tier.featured
                            ? "bg-[#00C07F]/15 text-[#00754B]"
                            : "bg-[#F8FAFC] text-[#5B6577] border border-[#E6EAF2]"
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-[#0B1220]">
                      {tier.name}
                    </h3>
                    <div className="mt-2 text-sm font-bold text-[#1D56E0]">
                      {tier.indicativeRange}
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#5B6577]">
                      {tier.screenSpec}
                    </p>
                    <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#334155]">
                      <strong>Ideal for:</strong> {tier.bestFor}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E6EAF2]">
                    <WhatsAppButton
                      label="Get Quote on WhatsApp"
                      message={tier.whatsappMessage}
                      location="kiosk"
                      variant={tier.featured ? "primary" : "outline"}
                      className="w-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Kiosk Spec & Quote Builder */}
            <div className="mt-12">
              <KioskConfigurator />
            </div>
          </div>
        </section>

        {/* 7. COMPANION PLAY STORE & ANDROID BRIDGE + CITY REACH */}
        <section className="border-b border-[#E6EAF2] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 rounded-[28px] border border-[#E6EAF2] bg-gradient-to-br from-[#F8FAFC] via-white to-[#EFF6FF]/60 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6BFF]/10 px-3 py-1 text-xs font-bold text-[#1D56E0]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Full-Stack Store + Mobile App Ecosystem</span>
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  Need a Consumer Android App Alongside Your Store Kiosk?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
                  Unlike hardware-only kiosk dealers, <strong>PlayLaunch</strong> pairs your storefront 3D kiosk directly with custom ecommerce or showroom Android/Web apps—plus compliant{" "}
                  <Link href="/play-store-publishing" className="font-semibold text-[#1D56E0] hover:underline">
                    Google Play Store publishing
                  </Link>{" "}
                  (target 2–3 days* after audit) and official{" "}
                  <Link href="/app-ownership-transfer" className="font-semibold text-[#1D56E0] hover:underline">
                    Play Console ownership transfer
                  </Link>
                  . Also explore our{" "}
                  <Link href="/services" className="font-semibold text-[#1D56E0] hover:underline">
                    203 Website &amp; Mobile App Catalogue
                  </Link>
                  .
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#5B6577]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#0B1220]">
                    <MapPin className="h-3.5 w-3.5 text-[#00C07F]" />
                    Serving India Showrooms:
                  </span>
                  {["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai", "Surat", "Ahmedabad", "Jaipur"].map(
                    (c) => (
                      <span key={c} className="rounded-lg border border-[#E6EAF2] bg-white px-2.5 py-1 font-medium text-[#334155]">
                        {c}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 rounded-2xl border border-[#E6EAF2] bg-white p-6">
                <h3 className="font-heading text-base font-extrabold text-[#0B1220]">
                  Related Guides &amp; Playbooks
                </h3>
                <Link
                  href="/blog/interactive-3d-kiosk-service-india-showroom-guide"
                  className="text-sm font-semibold text-[#1D56E0] hover:underline"
                >
                  Interactive 3D Kiosk Service in India: Showroom Pricing &amp; ROI Guide →
                </Link>
                <Link
                  href="/tech/deploy-3d-model-touchscreen-kiosk-for-stores"
                  className="text-sm font-semibold text-[#1D56E0] hover:underline"
                >
                  How to Deploy a 3D Model Touchscreen Kiosk (WebGL, GLB &amp; Lockdown) →
                </Link>
                <Link
                  href="/services/ecommerce-websites"
                  className="text-sm font-semibold text-[#1D56E0] hover:underline"
                >
                  Custom Ecommerce Websites &amp; Android Storefront Bundles →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ SECTION (SSR-RENDERED MATCHING FAQPAGE JSON-LD) */}
        <section
          id="kiosk-faq"
          className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D56E0]">
                Answers Before You Call
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                Frequently Asked Questions About 3D Kiosks in India
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {KIOSK_HUB_FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-[#E6EAF2] bg-white p-6"
                >
                  <h3 className="font-heading text-base font-bold text-[#0B1220] sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {faq.answer}
                  </p>
                </article>
              ))}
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
