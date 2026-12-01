import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/pricing", "/about", "/contact", "/privacy", "/terms", "/acceptable-use", "/w/"],
        disallow: ["/dashboard/", "/api/", "/login", "/signup", "/verify-request"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
