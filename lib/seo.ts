import type { Metadata } from "next";
import { SITE } from "./site";

type PageMeta = { title: string; description: string; path: string; type?: "website" | "article"; absolute?: boolean };

// One place for titles, canonicals and social cards. Share images come from each route's opengraph-image file.
export function pageMeta({ title, description, path, type = "website", absolute }: PageMeta): Metadata {
  // Google shows about 60 characters, so a long title drops the name instead of being cut off.
  const branded = `${title} | ${SITE.name}`;
  const full = absolute || branded.length > 60 ? title : branded;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/blog/feed.xml" } },
    openGraph: { type, locale: "en_GB", siteName: SITE.name, url: path, title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
