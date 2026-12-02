import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { SITE_URL, siteConfig } from "@/config/site";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import {
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function generateStaticParams() {
  return siteConfig.blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = siteConfig.blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | PlayLaunch",
      description: "PlayLaunch Android app launch resources.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: `${post.title} | PlayLaunch`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: [...post.keywords],
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = siteConfig.blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      logo: `${SITE_URL}/images/icon-512.png`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />
      <main className="bg-white">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6577]"
          >
            <Link href="/" className="hover:text-[#0B1220]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-[#0B1220]">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0B1220]">{post.category}</span>
          </nav>

          <header className="mt-6 border-b border-[#E6EAF2] pb-8">
            <div className="flex items-center gap-3 text-xs font-semibold text-[#5B6577]">
              <span className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-[#1D56E0]">
                {post.category}
              </span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#5B6577]">
              {post.excerpt}
            </p>
          </header>

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#5B6577]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-[#0B1220]">
              Want PlayLaunch to handle this for your app?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
              Book a quick under-30-minute call on WhatsApp to audit your build,
              prep ASO assets, and publish cleanly.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                label="Book on WhatsApp"
                message={`Hi PlayLaunch! I just read "${post.title}" and want help launching my app.`}
                location="subpage"
              />
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] hover:text-[#1D56E0]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All articles</span>
              </Link>
            </div>
          </div>
        </article>
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
