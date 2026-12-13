import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "GoogleOther",
          "Bingbot",
          "BingPreview",
          "Applebot",
          "DuckDuckBot",
        ],
        allow: ["/", "/llm.md", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "DuckAssistBot",
          "YouBot",
          "MistralAI-User",
        ],
        allow: ["/", "/llm.md", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "anthropic-ai",
          "Google-Extended",
          "Google-CloudVertexBot",
          "Applebot-Extended",
          "meta-externalagent",
          "Meta-ExternalFetcher",
          "Amazonbot",
          "CCBot",
        ],
        allow: ["/", "/llm.md", "/llms.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
