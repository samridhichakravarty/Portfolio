import type { Block, Post } from "./types";

const textOf = (b: Block) => ("text" in b ? b.text : b.items.join(" "));

export const citedIds = (text: string) => [...text.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));

export const readingMinutes = (post: Post) =>
  Math.max(2, Math.round(post.body.map(textOf).join(" ").split(/\s+/).length / 200));

// What a book on the shelf needs to know about a post.
export type BookInfo = { slug: string; title: string; topic: string; date: string; description: string; minutes: number; sources: number };

export const summarise = (post: Post): BookInfo => ({
  slug: post.slug,
  title: post.title,
  topic: post.topic,
  date: post.date,
  description: post.description,
  minutes: readingMinutes(post),
  sources: post.sources.length,
});

// Newest first, so a post added later shows up at the front. Same-day posts keep their order.
export const newest = (posts: Post[]) => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const blockIds = (b: Block) => [...new Set(citedIds(textOf(b)))];

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
