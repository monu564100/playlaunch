import type { Metadata } from "next";
import {
  buildKindItemMetadata,
  generateKindParams,
  renderKindItem,
} from "@/lib/programmatic-routes";

export function generateStaticParams() {
  return generateKindParams("playbooks");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildKindItemMetadata("playbooks", slug);
}

export default async function PlaybookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderKindItem("playbooks", slug);
}
