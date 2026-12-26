import Link from "next/link";
import { ViewTransition } from "react";
import { formatDate, readingMinutes } from "@/lib/blog/helpers";
import type { Post } from "@/lib/blog/types";

const TONES: Record<string, string> = {
  SEO: "!bg-blush",
  "Local SEO": "!bg-blush",
  Content: "!bg-butter",
  AI: "!bg-lilac",
  Security: "!bg-sky-soft",
  "Privacy law": "!bg-sky-soft",
};

export function PostCard({ post, heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <article className="card card-lift rise group relative flex h-full flex-col p-6 md:p-7">
      <p className={`chip w-fit !min-h-0 !py-0.5 text-sm font-bold ${TONES[post.topic] ?? "!bg-butter"}`}>{post.topic}</p>
      <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
        <H className="mt-4 text-[1.5rem] leading-tight">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </H>
      </ViewTransition>
      <p className="mt-3 flex-1 text-[0.95rem] text-muted">{post.description}</p>
      <p className="mt-6 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/20 pt-3 text-sm text-dim">
        <span>{formatDate(post.date)}</span>
        <span>
          {readingMinutes(post)} min · {post.sources.length} {post.sources.length === 1 ? "source" : "sources"}
        </span>
      </p>
    </article>
  );
}
