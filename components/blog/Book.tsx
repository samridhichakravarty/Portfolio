import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import type { BookInfo } from "@/lib/blog/helpers";

// Cover colour and the text colour that reads on it, by topic.
const COVERS: Record<string, [string, string]> = {
  SEO: ["#ff4f9f", "#fff"],
  "Local SEO": ["#ffb3d5", "#181818"],
  Content: ["#ffd84d", "#181818"],
  AI: ["#b992ff", "#181818"],
  Security: ["#4561ff", "#fff"],
  "Privacy law": ["#8cc8ff", "#181818"],
  Accessibility: ["#7fe0c4", "#181818"],
  Performance: ["#ffb084", "#181818"],
  "Web development": ["#7a86ff", "#181818"],
};

type Props = { post: BookInfo; detail?: boolean; pop?: boolean; heading?: "h2" | "h3"; hidden?: boolean };

// One article, standing on the shelf as a book.
export function Book({ post, detail = false, pop = false, heading: Heading = "h3", hidden = false }: Props) {
  const [cover, ink] = COVERS[post.topic] ?? COVERS.SEO;
  return (
    <li className="book" style={{ "--cover": cover, "--ink": ink } as CSSProperties} data-pop={pop ? true : undefined} hidden={hidden}>
      <Link href={`/blog/${post.slug}`}>
        <span className="book-topic">{post.topic}</span>
        <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
          <Heading className="book-title">{post.title}</Heading>
        </ViewTransition>
        {detail && <span className="book-about">{post.description}</span>}
        <span className="book-meta">
          {post.minutes} min read · {post.sources} {post.sources === 1 ? "source" : "sources"}
        </span>
      </Link>
    </li>
  );
}
