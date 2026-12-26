// Every public page. The sitemap, the content check and the link check all read this list.
import { POSTS } from "./blog";
import { PROJECTS, ROLE_PAGES } from "./data";
import { CITIES, COUNTRIES, placeHref } from "./places";
import { SERVICES } from "./services";
import { SITE } from "./site";

export type Route = { path: string; priority: number; changed: string };

const fixed: [string, number][] = [
  ["/", 1],
  ["/services", 0.9],
  ["/quote", 0.9],
  ["/contact", 0.8],
  ["/work", 0.8],
  ["/blog", 0.8],
  ["/about", 0.7],
  ["/experience", 0.7],
  ["/process", 0.6],
  ["/cities", 0.6],
  ["/skills", 0.5],
  ["/resume", 0.5],
  ["/privacy", 0.2],
];

const dated = (path: string, priority: number, changed = SITE.contentDate) => ({ path, priority, changed });

export const ROUTES: Route[] = [
  ...fixed.map(([path, priority]) => dated(path, priority)),
  ...SERVICES.map((s) => dated(`/services/${s.slug}`, 0.9)),
  ...COUNTRIES.map((p) => dated(placeHref(p), 0.7)),
  ...CITIES.map((p) => dated(placeHref(p), 0.6)),
  ...PROJECTS.map((p) => dated(`/work/${p.slug}`, 0.6)),
  ...ROLE_PAGES.map((r) => dated(`/experience/${r.slug}`, 0.5)),
  ...POSTS.map((p) => dated(`/blog/${p.slug}`, 0.7, p.date)),
];
