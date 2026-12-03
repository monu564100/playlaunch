import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  getPaginationParams,
  renderSectionArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getPaginationParams("tech");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return buildSectionIndexMetadata("tech", Number(page) || 1);
}

export default async function TechPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return renderSectionArchive("tech", Number(page) || 1);
}
