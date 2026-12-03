import type { Metadata } from "next";
import {
  buildCategoryMetadata,
  getCategoryParams,
  renderCategoryArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getCategoryParams("blog");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return buildCategoryMetadata("blog", category);
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return renderCategoryArchive("blog", category);
}
