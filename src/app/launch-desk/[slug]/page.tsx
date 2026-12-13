import type { Metadata } from "next";
import {
  buildKindItemMetadata,
  generateKindParams,
  renderKindItem,
} from "@/lib/programmatic-routes";

export function generateStaticParams() {
  return generateKindParams("launch-desk");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildKindItemMetadata("launch-desk", slug);
}

export default async function LaunchDeskDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderKindItem("launch-desk", slug);
}
