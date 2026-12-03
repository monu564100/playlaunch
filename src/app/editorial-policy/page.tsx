import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Policy & Fact-Checking Standards | PlayLaunch",
  description:
    "How PlayLaunch researches Google Play policy updates, verifies technical facts against primary Android docs, and updates guides.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Editorial Policy", path: "/editorial-policy" },
  ]);

  const sections = [
    {
      title: "1. Primary-Source Verification",
      body: "Every policy explainer, Play Console guide, and news summary published on PlayLaunch is grounded in official primary documentation — including Google Play Console Help pages, Android Developers Blog announcements, and Google Play Developer Program Policy pages.",
    },
    {
      title: "2. Automated Policy Watch & Scope Clarity",
      body: "Google Play rules (such as closed-testing requirements for personal developer accounts created after November 13, 2023, target API mandates, and Data Safety declarations) change over time. Whenever PlayLaunch states a rule, we specify who the rule applies to and monitor official policy pages for changes.",
    },
    {
      title: "3. No Fabricated Numbers, Testimonials, or Loopholes",
      body: "We never publish invented statistics, unverified review metrics, fake case studies, or claims of guaranteed approval, guaranteed ranking, or 'bypassing Google review'. Operational timeframes (such as our 2–3 day target launch window and under-48-hour transfer window) always note that timelines depend on app readiness and Google review times.",
    },
    {
      title: "4. Original Writing & Attribution",
      body: "All articles are written cleanly in original prose from retrieved primary sources. Any direct quotation is strictly capped under 15 words with a direct citation link, and photography/visuals include proper creator and source attribution.",
    },
    {
      title: "5. Corrections & Refresh Cadence",
      body: "When official Android or Play Console guidance changes, existing articles are updated in place with a refreshed Updated date rather than publishing duplicate pages that compete for the same search intent.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
          >
            <Link href="/" className="hover:text-[#0B1220]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0B1220]">Editorial Policy</span>
          </nav>

          <p className="mt-6 text-sm font-semibold text-[#00754B]">
            Accuracy &amp; Transparency
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
            PlayLaunch Editorial &amp; Fact-Checking Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B6577]">
            Our guides in{" "}
            <Link href="/blog" className="font-semibold text-[#1D56E0]">
              /blog
            </Link>
            ,{" "}
            <Link href="/news" className="font-semibold text-[#1D56E0]">
              /news
            </Link>
            , and{" "}
            <Link href="/tech" className="font-semibold text-[#1D56E0]">
              /tech
            </Link>{" "}
            follow strict editorial standards so Android teams can trust every
            checklist before submitting to Google Play.
          </p>

          <div className="mt-10 space-y-6 border-t border-[#E6EAF2] pt-8">
            {sections.map((s) => (
              <section key={s.title} className="card-surface p-6">
                <h2 className="flex items-center gap-2.5 font-heading text-lg font-bold text-[#0B1220]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00754B]" />
                  <span>{s.title}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                  {s.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-6 text-sm text-[#5B6577]">
            {siteConfig.brand.disclaimer} Spot an outdated Google Play rule?
            Email{" "}
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="font-semibold text-[#1D56E0] hover:underline"
            >
              {siteConfig.brand.email}
            </a>{" "}
            or message us on WhatsApp ({siteConfig.brand.whatsappDisplay}).
          </div>
        </div>
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
