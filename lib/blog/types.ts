import type { Faq } from "../faqs/types";
import type { ServiceSlug } from "../services";

export type Source = { id: number; title: string; publisher: string; url: string };

// Citation markers such as [1] inside text point at Source ids.
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  topic: string;
  service: ServiceSlug;
  date: string;
  accessed: string;
  sources: Source[];
  body: Block[];
  faqs: Faq[];
};

export const p = (text: string): Block => ({ type: "p", text });
export const h = (text: string): Block => ({ type: "h2", text });
export const ul = (...items: string[]): Block => ({ type: "ul", items });
export const ol = (...items: string[]): Block => ({ type: "ol", items });
export const note = (text: string): Block => ({ type: "note", text });
