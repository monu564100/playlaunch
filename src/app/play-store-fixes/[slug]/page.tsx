import type { Metadata } from "next";
import {
  buildKindItemMetadata,
  generateKindParams,
  renderKindItem,
} from "@/lib/programmatic-routes";

export function generateStaticParams() {
  return generateKindParams("play-store-fixes");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildKindItemMetadata("play-store-fixes", slug);
}

export default async function FixDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderKindItem("play-store-fixes", slug);
}
