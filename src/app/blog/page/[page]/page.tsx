import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  getPaginationParams,
  renderSectionArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getPaginationParams("blog");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return buildSectionIndexMetadata("blog", Number(page) || 1);
}

export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return renderSectionArchive("blog", Number(page) || 1);
}
