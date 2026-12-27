import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Globe2, Layers } from "lucide-react";
import { CATALOGUE_CATEGORIES } from "@/config/catalogue";
import { KIOSK_SOLUTIONS } from "@/config/kiosk";
import { REGION_CONFIGS } from "@/config/regions";
import { INTL_LANGUAGE_SWITCHER } from "@/config/intl";
import { getProgrammaticCatalog } from "@/config/seo/programmatic";
import { HUB_CONFIGS } from "@/lib/programmatic-routes";
import { getArticlesForSection } from "@/lib/content";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Complete HTML Sitemap & Resource Directory | PlayLaunch",
  description:
    "Browse every PlayLaunch Google Play launch guide, error fix, framework deployment tutorial, ASO blueprint, country desk & website/app solution.",
  path: "/sitemap",
});

export default function HtmlSitemapPage() {
  const catalog = getProgrammaticCatalog();
  const blogs = getArticlesForSection("blog");
  const news = getArticlesForSection("news");
  const tech = getArticlesForSection("tech");

  const totalCount =
    17 +
    KIOSK_SOLUTIONS.length +
    REGION_CONFIGS.length +
    CATALOGUE_CATEGORIES.length +
    blogs.length +
    news.length +
    tech.length +
    catalog.all.length;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Site Directory", path: "/sitemap" },
  ]);

  const sections = [
    {
      title: "Play Store Rejections, Permissions & Error Fixes",
      hub: "/play-store-fixes",
      items: catalog.byKind["play-store-fixes"].map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "Android Frameworks & No-Code Builders Deployment Guides",
      hub: "/deploy",
      items: catalog.byKind.deploy.map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "Global Country & Tech City Developer Launch Desks",
      hub: "/launch-desk",
      items: catalog.byKind["launch-desk"].map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "Google Play ASO & Vertical Launch Blueprints",
      hub: "/aso-for",
      items: catalog.byKind["aso-for"].map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "203 Express Website, SaaS & Mobile App Solutions",
      hub: "/solutions",
      items: catalog.byKind.solutions.map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "360 Framework × Play Console Technical Playbooks",
      hub: "/playbooks",
      items: catalog.byKind.playbooks.map((i) => ({ label: i.h1, href: i.path })),
    },
    {
      title: "300 Country × App Vertical Market Playbooks",
      hub: "/markets",
      items: catalog.byKind.markets.map((i) => ({ label: i.h1, href: i.path })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white">
        <section className="relative border-b border-[#E6EAF2] bg-white pt-10 pb-12 sm:pt-14">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">Site Directory</span>
            </nav>

            <div className="mt-6 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3.5 py-1 text-xs font-bold text-[#00754B]">
                <Globe2 className="h-3.5 w-3.5" />
                Crawlable Index · {totalCount}+ Pages Listed in XML Sitemap Index
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
                PlayLaunch Resource & Deployment Directory
              </h1>
              <p className="mt-4 text-base text-[#5B6577] sm:text-lg">
                Direct index links across every Play Store launch service, competitor comparison, policy fix playbook, stack tutorial, country desk, and prebuilt solution.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#1D56E0]">
                <a href="/sitemap.xml" className="rounded-lg border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 hover:bg-white">
                  XML Sitemap Index (/sitemap.xml)
                </a>
                <a href="/llms.txt" className="rounded-lg border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 hover:bg-white">
                  AI Directory (/llms.txt)
                </a>
                <a href="/llm.md" className="rounded-lg border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1.5 hover:bg-white">
                  Markdown Summary (/llm.md)
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Core Pillars & Articles */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
                <h2 className="font-heading text-lg font-extrabold text-[#0B1220]">
                  Core Services & Comparisons
                </h2>
                <ul className="mt-4 space-y-2 text-xs font-medium text-[#1D56E0]">
                  <li><Link href="/app-audit" className="hover:underline">Pre-Launch App Audit</Link></li>
                  <li><Link href="/aso-assets" className="hover:underline">ASO Assets & Screenshots</Link></li>
                  <li><Link href="/play-store-publishing" className="hover:underline">Play Store Publishing (2–3 Days*)</Link></li>
                  <li><Link href="/app-ownership-transfer" className="hover:underline">Ownership Transfer (&lt;48h*)</Link></li>
                  <li><Link href="/services" className="hover:underline">200+ Website & App Catalogue</Link></li>
                  <li><Link href="/kiosk" className="font-bold text-[#00754B] hover:underline">3D Storefront &amp; Showroom Kiosk Service India</Link></li>
                  {KIOSK_SOLUTIONS.map((k) => (
                    <li key={k.slug}>
                      <Link href={`/kiosk/${k.slug}`} className="hover:underline">
                        {k.shortTitle}
                      </Link>
                    </li>
                  ))}
                  <li><Link href="/compare/testerscommunity-vs-playlaunch" className="hover:underline">Testers Community vs PlayLaunch</Link></li>
                  <li><Link href="/compare/testers-community-alternatives" className="hover:underline">5 Best Testers Community Alternatives</Link></li>
                  <li><Link href="/publish-app-without-14-days-testing" className="hover:underline">Publish Without 14 Days Testing</Link></li>
                  <li><Link href="/organization-console-vs-12-testers" className="hover:underline">Organization Console vs 12 Testers</Link></li>
                  <li><Link href="/tools/12-testers-readiness-checker" className="hover:underline">12-Tester Readiness Checker Tool</Link></li>
                  <li><Link href="/guides" className="hover:underline">Visual Play Console Guides (/guides)</Link></li>
                  <li><Link href="/guides/publish-app-in-playstore" className="hover:underline">How to Publish App in Play Store (9-Step Guide)</Link></li>
                  <li><Link href="/guides/google-play-app-content-data-safety-walkthrough" className="hover:underline">App Content &amp; Data Safety Walkthrough</Link></li>
                  <li><Link href="/guides/google-play-closed-testing-to-production-walkthrough" className="hover:underline">Closed Testing to Production Walkthrough</Link></li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
                <h2 className="font-heading text-lg font-extrabold text-[#0B1220]">
                  Editorial Blog, News & Tech ({blogs.length + news.length + tech.length})
                </h2>
                <ul className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  {[...blogs, ...news, ...tech].map((a) => (
                    <li key={a.slug}>
                      <Link href={`/${a.section}/${a.slug}`} className="font-medium text-[#1D56E0] hover:underline">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6">
                <h2 className="font-heading text-lg font-extrabold text-[#0B1220]">
                  Regional Hubs & Resource Indexes
                </h2>
                <ul className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  {REGION_CONFIGS.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="font-medium text-[#1D56E0] hover:underline">
                        Publish App from {r.countryName}
                      </Link>
                    </li>
                  ))}
                  {INTL_LANGUAGE_SWITCHER.filter((i) => i.href !== "/play-store-publishing").map((i) => (
                    <li key={i.hreflang}>
                      <Link href={i.href} className="font-medium text-[#1D56E0] hover:underline">
                        {i.nativeLabel} — {i.regionLabel} ({i.hreflang})
                      </Link>
                    </li>
                  ))}
                  {Object.values(HUB_CONFIGS).map((h) => (
                    <li key={h.path}>
                      <Link href={h.path} className="font-semibold text-[#00754B] hover:underline">
                        {h.h1}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* All 7 Programmatic Taxonomies (Featured Preview + Hub Directory Links) */}
            {sections.map((sec) => (
              <div key={sec.hub} className="rounded-[24px] border border-[#E6EAF2] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6EAF2] pb-4">
                  <h2 className="flex items-center gap-2 font-heading text-xl font-extrabold text-[#0B1220]">
                    <Layers className="h-5 w-5 text-[#00C07F]" />
                    <span>{sec.title} ({sec.items.length})</span>
                  </h2>
                  <Link href={sec.hub} className="text-xs font-bold text-[#1D56E0] hover:underline">
                    Browse all {sec.items.length} guides in {sec.hub} →
                  </Link>
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {sec.items.slice(0, 12).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="truncate text-xs font-medium text-[#334155] hover:text-[#1D56E0] hover:underline"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
