import type { Metadata } from "next";
import {
  buildCategoryMetadata,
  getCategoryParams,
  renderCategoryArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getCategoryParams("tech");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return buildCategoryMetadata("tech", category);
}

export default async function TechCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return renderCategoryArchive("tech", category);
}
