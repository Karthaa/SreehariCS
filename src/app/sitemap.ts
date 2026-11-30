import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/business";
import { gallery } from "@/content/occasions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/sadya", "/packages", "/occasions", "/occasions/wedding-sadya", "/occasions/onam-sadya", "/services", "/about", "/reviews", "/contact", "/privacy"];
  if (gallery.length) paths.push("/gallery");
  return paths.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p === "/privacy" ? 0.2 : 0.8 }));
}
