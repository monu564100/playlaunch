import type { Metadata } from "next";
import {
  buildArticlePageMetadata,
  getArticleParams,
  renderArticleDetail,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getArticleParams("news");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildArticlePageMetadata("news", slug);
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderArticleDetail("news", slug);
}
