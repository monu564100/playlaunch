import type { Metadata } from "next";
import {
  buildArticlePageMetadata,
  getArticleParams,
  renderArticleDetail,
} from "@/lib/section-routes";
import { FreePublishConversionPopup } from "@/components/content/FreePublishConversionPopup";

export function generateStaticParams() {
  return getArticleParams("blog");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildArticlePageMetadata("blog", slug);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articleView = await renderArticleDetail("blog", slug);

  return (
    <>
      {articleView}
      {slug === "how-to-publish-app-on-google-play-for-free" && (
        <FreePublishConversionPopup />
      )}
    </>
  );
}
