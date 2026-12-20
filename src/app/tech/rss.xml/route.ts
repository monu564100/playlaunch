import { buildSectionRssXml } from "@/lib/rss";

export const dynamic = "force-static";

export async function GET() {
  const xml = buildSectionRssXml("tech");
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
