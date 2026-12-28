"use client";

import { useEffect, useRef, useState } from "react";

export type Jump = { id: string; label: string };

// A small bar under the header on long pages: it names the sections and marks the one being read.
export function JumpBar({ items }: { items: Jump[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState("");

  useEffect(() => {
    const update = () => {
      let current = "";
      for (const { id } of items) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < innerHeight * 0.45) current = id;
      }
      setAt(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [items]);

  // on a narrow screen the bar scrolls sideways, so keep the marked name in sight
  useEffect(() => {
    const bar = list.current;
    const link = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && link) bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [at]);

  return (
    <nav aria-label="On this page" className="jump">
      <ul ref={list}>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={at === item.id ? "true" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
