import type { Source } from "../blog/types";
import type { Faq } from "../faqs/types";
import type { SourceKey } from "./sources";

export type Region = "Americas" | "Europe" | "Middle East and Africa" | "Asia and Pacific";

export type Place = {
  slug: string;
  name: string;
  kind: "country" | "city";
  country: string;
  region: Region;
  // IANA time zone, used for the shared-hours strip. Countries with several zones name the one shown.
  zone: string;
  zoneName?: string;
  headline: string;
  description: string;
  intro: string;
  industries: { name: string; need: string }[];
  // Privacy and accessibility rules. Markers such as [1] point at the sources, in order.
  rules: string;
  sources: Source[];
  faqs: Faq[];
};

export type PlaceInput = Omit<Place, "sources"> & { sources: SourceKey[] };

export const q = (question: string, answer: string): Faq => ({ q: question, a: answer });
export const need = (name: string, text: string) => ({ name, need: text });
