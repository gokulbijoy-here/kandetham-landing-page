import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  // A real canonical origin must be configured before listing public URLs.
  return url ? [{ url: url.href, changeFrequency: "monthly", priority: 1 }] : [];
}
