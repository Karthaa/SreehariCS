import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/business";
import { gallery } from "@/content/occasions";

export const dynamic = "force-static";

/** Date the page content last changed. Update it when a page's text changes. */
const updated = "2026-12-09";

export const sitemapPaths = [
  "/",
  "/kerala-sadya-catering",
  "/sadya",
  "/wedding-catering",
  "/onam-sadya-catering",
  "/housewarming-catering",
  "/family-function-catering",
  "/pure-vegetarian-catering",
  "/areas",
  "/occasions",
  "/packages",
  "/services",
  "/about",
  "/reviews",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...sitemapPaths];
  if (gallery.length) paths.push("/gallery");
  return paths.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/privacy" ? 0.2 : 0.8,
    ...(p === "/" || p === "/gallery" ? { images: [`${siteUrl}/photos/sadya-service-dining-hall.webp`] } : {}),
  }));
}
