import {
  SITEMAP_PARTITIONS,
  getUrlsForPartition,
  renderUrlsetXml,
  type SitemapPartition,
} from "@/lib/sitemaps";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SITEMAP_PARTITIONS.map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!SITEMAP_PARTITIONS.includes(slug as SitemapPartition)) {
    return new Response("Sitemap partition not found", { status: 404 });
  }
  const urls = getUrlsForPartition(slug as SitemapPartition);
  const xml = renderUrlsetXml(urls);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "X-Robots-Tag": "noindex, follow",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
