import type { Metadata } from "next";
import {
  buildCategoryMetadata,
  getCategoryParams,
  renderCategoryArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getCategoryParams("news");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return buildCategoryMetadata("news", category);
}

export default async function NewsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return renderCategoryArchive("news", category);
}
