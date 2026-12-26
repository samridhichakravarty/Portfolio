import { aiAnswers } from "./posts/ai-answers";
import { aiChatbot } from "./posts/ai-chatbot";
import { coreWebVitals } from "./posts/core-web-vitals";
import { dpdpRules } from "./posts/dpdp-rules";
import { faqSchema } from "./posts/faq-schema";
import { imageSeo } from "./posts/image-seo";
import { localSearch } from "./posts/local-search";
import { owaspTop10 } from "./posts/owasp-top-10";
import { passkeys } from "./posts/passkeys";
import { peopleFirst } from "./posts/people-first-content";
import { serverComponents } from "./posts/server-components";
import { wcag22 } from "./posts/wcag-22";
import type { Post } from "./types";

// Newest and most useful to clients first. The home page shows the first three.
export const POSTS: Post[] = [
  aiAnswers,
  coreWebVitals,
  dpdpRules,
  owaspTop10,
  localSearch,
  aiChatbot,
  peopleFirst,
  wcag22,
  passkeys,
  serverComponents,
  imageSeo,
  faqSchema,
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
