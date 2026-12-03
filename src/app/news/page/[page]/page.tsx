import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  getPaginationParams,
  renderSectionArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getPaginationParams("news");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return buildSectionIndexMetadata("news", Number(page) || 1);
}

export default async function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return renderSectionArchive("news", Number(page) || 1);
}
