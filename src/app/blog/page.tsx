import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Google Play Launch & ASO Blog | PlayLaunch",
  description:
    "Practical guides on Google Play app rejections, Android ASO checklists, and Play Console app ownership transfers by PlayLaunch.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="bg-white">
        <section className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#5B6577]"
            >
              <Link href="/" className="hover:text-[#0B1220]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#0B1220]">Blog</span>
            </nav>

            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
              PlayLaunch Guides &amp; Playbooks
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[#5B6577]">
              Actionable guides on avoiding Google Play rejections, structuring
              high-CTR Android ASO assets, and transferring app ownership safely.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {siteConfig.blogPosts.map((post) => (
              <article
                key={post.slug}
                className="card-surface flex flex-col justify-between p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#CFD8EA]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5B6577]">
                    <span className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-0.5 font-semibold text-[#1D56E0]">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-[#0B1220]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#1D56E0]"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E6EAF2] pt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D56E0] hover:text-[#0B1220]"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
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
