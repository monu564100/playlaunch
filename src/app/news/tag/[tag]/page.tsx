import type { Metadata } from "next";
import {
  buildTagMetadata,
  getTagParams,
  renderTagArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getTagParams("news");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return buildTagMetadata("news", tag);
}

export default async function NewsTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  return renderTagArchive("news", tag);
}
