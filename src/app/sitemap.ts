import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const staticRoutes = [
    "",
    "/pricing",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/acceptable-use",
    "/report-abuse",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/pricing" ? 0.9 : 0.7,
  }));
}
