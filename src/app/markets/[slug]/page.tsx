import type { Metadata } from "next";
import {
  buildKindItemMetadata,
  generateKindParams,
  renderKindItem,
} from "@/lib/programmatic-routes";

export function generateStaticParams() {
  return generateKindParams("markets");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildKindItemMetadata("markets", slug);
}

export default async function MarketDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderKindItem("markets", slug);
}
