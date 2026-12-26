// Your working terms. FAQs, service pages and the quote section all read from here,
// so change a term once and the whole site follows.

export const TERMS = {
  firstCall: "The first call is free.",
  payment: "Payment is 50% to start and 50% on delivery.",
  ownership: "After the final payment you own the code, the domain and the content.",
  nda: "I'll sign an NDA if you ask.",
  updates: "Every week you get a live preview link and a short progress note.",
  bugfix: "The free bug-fix period is agreed for each project and written into your quote.",
  quote: "Every project gets its own written quote, shaped around what you need.",
} as const;

export const TERM_LINES = [
  { label: "First call", value: "Free" },
  { label: "Payment", value: "50% to start, 50% on delivery" },
  { label: "Ownership", value: "Yours after final payment" },
  { label: "NDA", value: "Signed on request" },
  { label: "Updates", value: "Weekly preview link" },
  { label: "Bug fixes", value: "Period agreed per project" },
] as const;

export const TIMINGS = ["As soon as possible", "Within a month", "In 1 to 3 months", "Flexible"] as const;
