"use client";

import { useState } from "react";
import { Book } from "@/components/blog/Book";
import type { BookInfo } from "@/lib/blog/helpers";

const PAGE = 12;

// Every article on the shelf. Every link is in the page's HTML; search and topics only hide books.
export function BlogShelf({ posts }: { posts: BookInfo[] }) {
  const [topic, setTopic] = useState("All");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const topics = ["All", ...new Set(posts.map((p) => p.topic))];

  const words = search.trim().toLowerCase();
  const found = posts.filter((p) => (topic === "All" || p.topic === topic) && `${p.title} ${p.description}`.toLowerCase().includes(words));
  const shown = new Set(found.slice(0, limit).map((p) => p.slug));
  const pick = (next: string) => {
    setTopic(next);
    setLimit(PAGE);
  };

  return (
    <div className="wrap">
      <div className="shelf-tools">
        <ul className="shelf-topics" aria-label="Topics">
          {topics.map((t) => (
            <li key={t}>
              <button type="button" aria-pressed={t === topic} onClick={() => pick(t)}>
                {t}
              </button>
            </li>
          ))}
        </ul>
        <label className="shelf-search">
          <span className="sr-only">Search the articles</span>
          <input
            type="search"
            placeholder="Search the articles"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setLimit(PAGE);
            }}
          />
        </label>
      </div>

      <p className="sr-only" role="status">
        {found.length} {found.length === 1 ? "article" : "articles"}
      </p>

      <ul className="shelf-grid">
        {posts.map((post) => (
          <Book key={post.slug} post={post} heading="h2" detail hidden={!shown.has(post.slug)} />
        ))}
      </ul>

      {found.length === 0 && <p className="shelf-empty">Nothing on the shelf matches that yet.</p>}
      {found.length > limit && (
        <p className="shelf-more">
          <button type="button" className="toy toy-lemon" onClick={() => setLimit(limit + PAGE)}>
            Show more books
          </button>
        </p>
      )}
    </div>
  );
}
