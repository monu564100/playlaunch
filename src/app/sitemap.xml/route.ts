import { renderSitemapIndexXml } from "@/lib/sitemaps";

export const dynamic = "force-static";

export async function GET() {
  const xml = renderSitemapIndexXml();
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
