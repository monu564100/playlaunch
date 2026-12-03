import type { Metadata } from "next";
import {
  buildTagMetadata,
  getTagParams,
  renderTagArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getTagParams("blog");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return buildTagMetadata("blog", tag);
}

export default async function BlogTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  return renderTagArchive("blog", tag);
}
