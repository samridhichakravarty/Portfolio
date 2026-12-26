import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE.url}${r.path === "/" ? "" : r.path}`,
    lastModified: r.changed,
    priority: r.priority,
    // Lists the photograph for image search.
    images: r.path === "/about" ? [`${SITE.url}${SITE.photo}`] : undefined,
  }));
}
