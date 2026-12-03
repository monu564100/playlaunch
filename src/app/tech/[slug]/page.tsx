import type { Metadata } from "next";
import {
  buildArticlePageMetadata,
  getArticleParams,
  renderArticleDetail,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getArticleParams("tech");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildArticlePageMetadata("tech", slug);
}

export default async function TechArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderArticleDetail("tech", slug);
}
