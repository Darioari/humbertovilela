import type { MetadataRoute } from "next";
import { DOCTOR_INFO } from "@/data/doctor";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: ["GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: "/",
      },
    ],
    sitemap: `${DOCTOR_INFO.siteUrl}/sitemap.xml`,
  };
}
