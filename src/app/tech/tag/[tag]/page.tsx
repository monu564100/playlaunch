import type { Metadata } from "next";
import {
  buildTagMetadata,
  getTagParams,
  renderTagArchive,
} from "@/lib/section-routes";

export function generateStaticParams() {
  return getTagParams("tech");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return buildTagMetadata("tech", tag);
}

export default async function TechTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  return renderTagArchive("tech", tag);
}
