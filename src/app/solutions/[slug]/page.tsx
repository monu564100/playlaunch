import type { Metadata } from "next";
import {
  buildKindItemMetadata,
  generateKindParams,
  renderKindItem,
} from "@/lib/programmatic-routes";

export function generateStaticParams() {
  return generateKindParams("solutions");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildKindItemMetadata("solutions", slug);
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderKindItem("solutions", slug);
}
