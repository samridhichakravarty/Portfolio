"use client";

import { useEffect, useState } from "react";
import type { Source } from "@/lib/blog/types";

// Sits beside the article and lights up the sources behind the paragraph you're reading.
export function SourceRail({ sources }: { sources: Source[] }) {
  const [lit, setLit] = useState<number[]>([]);

  useEffect(() => {
    const blocks = [...document.querySelectorAll<HTMLElement>("#article [data-cites]")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.38;
      let current: HTMLElement | null = null;
      for (const b of blocks) {
        const r = b.getBoundingClientRect();
        if (r.top <= line) current = b;
        if (r.top > line) break;
      }
      const ids = current?.dataset.cites?.split(",").map(Number) ?? [];
      setLit((prev) => (prev.join() === ids.join() ? prev : ids));
      document.querySelectorAll<HTMLElement>("#article .cite").forEach((c) => {
        c.classList.toggle("is-lit", !!current && current.contains(c));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <aside aria-label="Sources for the section you are reading" className="hidden lg:block">
      <div className="sticky top-28">
        <p className="eyebrow">Sources</p>
        <ol className="mt-5 space-y-2.5">
          {sources.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                data-lit={lit.includes(s.id)}
                className="block rounded-2xl border-2 border-ink/20 bg-surface p-3.5 transition-all duration-500 data-[lit=true]:-translate-x-2 data-[lit=true]:border-ink data-[lit=true]:bg-butter data-[lit=true]:shadow-[4px_4px_0_var(--color-ink)]"
              >
                <span className="font-display text-sm font-bold text-pink-deep">
                  [{s.id}] {s.publisher}
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted">{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
