// The note a visitor builds by tapping. The page, the sender and both emails all read it from here,
// so the preview on screen is the same as what arrives.
import { SERVICES, type ServiceSlug } from "./services";
import { TIMINGS } from "./terms";

type Option = { id: string; label: string; says: string };

export const AUDIENCE: Option[] = [
  { id: "clinic", label: "Clinic", says: "my clinic" },
  { id: "shop", label: "Shop", says: "my shop" },
  { id: "food", label: "Café or restaurant", says: "my café or restaurant" },
  { id: "startup", label: "Startup", says: "my startup" },
  { id: "creator", label: "Creator or coach", says: "my work as a creator or coach" },
  { id: "school", label: "School", says: "my school" },
  { id: "other", label: "Something else", says: "my project" },
];

export const ACTIONS: Option[] = [
  { id: "book", label: "Book", says: "make a booking" },
  { id: "buy", label: "Buy or order", says: "buy or order" },
  { id: "enquire", label: "Send an enquiry", says: "send an enquiry" },
  { id: "read", label: "Read", says: "read what I publish" },
  { id: "signin", label: "Sign in", says: "sign in to their own account" },
];

export const SITE_NOW: Option[] = [
  { id: "fresh", label: "Starting fresh", says: "I'm starting fresh." },
  { id: "redesign", label: "Needs a redesign", says: "My current website needs a redesign." },
  { id: "fixes", label: "Needs fixes or SEO", says: "My current website needs fixes or SEO work." },
  { id: "social", label: "Only social media", says: "So far I only have social media." },
];

export const HAVE: Option[] = [
  { id: "logo", label: "Logo", says: "a logo" },
  { id: "text", label: "Text", says: "the text" },
  { id: "photos", label: "Photos", says: "photos" },
  { id: "domain", label: "Domain", says: "a domain" },
  { id: "nothing", label: "Nothing yet", says: "" },
];

export const REPLY_BY = [
  { id: "email", label: "Email" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "call", label: "A call" },
] as const;

export const TIME_OF_DAY: Option[] = [
  { id: "morning", label: "Morning", says: "in the morning" },
  { id: "afternoon", label: "Afternoon", says: "in the afternoon" },
  { id: "evening", label: "Evening", says: "in the evening" },
];

export type ReplyBy = (typeof REPLY_BY)[number]["id"];

export type Choices = {
  services: ServiceSlug[];
  features: string[];
  audience: string;
  actions: string[];
  siteNow: string;
  have: string[];
  timing: string;
  replyBy: ReplyBy;
  timeOfDay: string;
};

export type Note = Choices & {
  kind: "note" | "letter"; // "letter" is the box on the home page: an email address and free text
  name: string;
  email: string;
  phone: string;
  about: string;
  message: string; // the note's words as the visitor saw them in the compose window
};

export const NO_CHOICES: Choices = {
  services: [],
  features: [],
  audience: "",
  actions: [],
  siteNow: "",
  have: [],
  timing: "",
  replyBy: "email",
  timeOfDay: "",
};

export const LIMITS = { name: 60, email: 254, phone: 24, about: 1500, message: 3000 };

const pick = (list: Option[], id: string) => list.find((o) => o.id === id);
const labels = (list: Option[], ids: string[]) => list.filter((o) => ids.includes(o.id));

// "a", "a and b", "a, b and c"
const join = (words: string[]) => (words.length < 2 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`);

const WANTS: Record<ServiceSlug, string> = {
  websites: "a website",
  saas: "a SaaS application",
  "blog-writing": "source-backed blog writing",
  "ai-integration": "AI features",
  "seo-management": "SEO management",
};

const lowerFirst = (text: string) => (/^[A-Z][a-z]/.test(text) ? text[0].toLowerCase() + text.slice(1) : text);

export const chosenServices = (c: Choices) => SERVICES.filter((s) => c.services.includes(s.slug));
export const featureOptions = (c: Choices) => chosenServices(c).flatMap((s) => s.features);

// Each sentence keeps a key, so the preview can animate the one that just changed.
export function sentences(c: Choices): { key: string; text: string }[] {
  const out: { key: string; text: string }[] = [];
  const say = (key: string, text: string) => out.push({ key, text });

  const wants = chosenServices(c).map((s) => WANTS[s.slug]);
  const audience = pick(AUDIENCE, c.audience);
  if (wants.length) say("wants", `I'd like help with ${join(wants)}${audience ? ` for ${audience.says}` : ""}.`);
  else if (audience) say("wants", `This is for ${audience.says}.`);

  const features = c.features.filter((f) => featureOptions(c).includes(f));
  if (features.length) say("features", `Must-haves: ${features.map((f) => lowerFirst(f.replace("your site", "my site"))).join(", ")}.`);

  const actions = labels(ACTIONS, c.actions);
  if (actions.length) say("actions", `People should be able to ${join(actions.map((a) => a.says))}.`);

  const siteNow = pick(SITE_NOW, c.siteNow);
  if (siteNow) say("siteNow", siteNow.says);

  if (c.have.includes("nothing")) say("have", "I don't have any material yet.");
  else {
    const have = labels(HAVE, c.have);
    if (have.length) say("have", `I already have ${join(have.map((h) => h.says))}.`);
  }

  if (c.timing) say("timing", c.timing === "Flexible" ? "The timing is flexible." : `I'd like it ${lowerFirst(c.timing)}.`);

  const when = pick(TIME_OF_DAY, c.timeOfDay)?.says;
  if (c.replyBy === "whatsapp") say("reply", `Please WhatsApp me${when ? ` ${when}` : ""}.`);
  if (c.replyBy === "call") say("reply", `Please call me${when ? ` ${when}` : ""}.`);

  return out;
}

// Short tags for the emails: "Websites", "Clinic", "Within a month".
export function tags(c: Choices): string[] {
  return [
    ...chosenServices(c).map((s) => s.name),
    pick(AUDIENCE, c.audience)?.label ?? "",
    ...c.features.filter((f) => featureOptions(c).includes(f)),
    ...labels(ACTIONS, c.actions).map((a) => a.label),
    c.timing,
  ].filter(Boolean);
}

export function summary(c: Choices): string {
  const names = chosenServices(c).map((s) => s.name);
  if (!names.length) return "Hello";
  const audience = pick(AUDIENCE, c.audience);
  return [`${names.join(" + ")}${audience && audience.id !== "other" ? ` for a ${audience.label.toLowerCase()}` : ""}`, c.timing.toLowerCase()].filter(Boolean).join(", ");
}

// Only the first word, only letters, so a greeting can never carry a link or an advert.
export function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{1,20}$/u.test(first) ? first : "";
}

// The note's words as the taps write them, before the visitor changes anything.
export const written = (c: Choices) => sentences(c).map((s) => s.text).join(" ");

// The plain-text version, used for WhatsApp and the visitor's own email app.
export function plainNote(c: Choices, name: string, message: string): string {
  return ["Hi Samridhi,", "", message.trim() || written(c) || "I'd like to talk about a project.", name.trim() ? `\n${name.trim()}` : ""].join("\n").trim();
}

export const validEmail = (email: string) => email.length <= LIMITS.email && /^[^\s@,;:<>()"[\]\\]+@[^\s@,;:<>()"[\]\\]+\.[^\s@,;:<>()"[\]\\.]{2,}$/.test(email);

export const validPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return /^[+\d][\d\s().-]*$/.test(phone) && digits.length >= 7 && digits.length <= 15;
};

// Checks what the browser sent. Anything not on a list above is dropped.
export function readNote(input: unknown): { note: Note } | { error: string } {
  if (!input || typeof input !== "object") return { error: "empty" };
  const raw = input as Record<string, unknown>;
  const text = (key: string, max: number) =>
    typeof raw[key] === "string" ? (raw[key] as string).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max) : "";
  const one = (key: string, list: readonly { id: string }[]) => (list.some((o) => o.id === raw[key]) ? (raw[key] as string) : "");
  const many = (key: string, allowed: string[]) => (Array.isArray(raw[key]) ? allowed.filter((a) => (raw[key] as unknown[]).includes(a)) : []);

  const services = many(
    "services",
    SERVICES.map((s) => s.slug),
  ) as ServiceSlug[];
  const have = many(
    "have",
    HAVE.map((o) => o.id),
  );
  const note: Note = {
    kind: raw.kind === "letter" ? "letter" : "note",
    services,
    features: many(
      "features",
      SERVICES.filter((s) => services.includes(s.slug)).flatMap((s) => s.features),
    ),
    audience: one("audience", AUDIENCE),
    actions: many(
      "actions",
      ACTIONS.map((o) => o.id),
    ),
    siteNow: one("siteNow", SITE_NOW),
    have: have.includes("nothing") ? ["nothing"] : have,
    timing: (TIMINGS as readonly string[]).includes(raw.timing as string) ? (raw.timing as string) : "",
    replyBy: (one("replyBy", REPLY_BY) || "email") as ReplyBy,
    timeOfDay: one("timeOfDay", TIME_OF_DAY),
    name: text("name", LIMITS.name).replace(/\s+/g, " "),
    email: text("email", LIMITS.email),
    phone: text("phone", LIMITS.phone),
    about: text("about", LIMITS.about),
    message: text("message", LIMITS.message),
  };

  if (!validEmail(note.email)) return { error: "email" };
  if (note.replyBy !== "email" && !validPhone(note.phone)) return { error: "phone" };
  if (!note.message && !note.about && !sentences(note).length) return { error: "empty" };
  return { note };
}
