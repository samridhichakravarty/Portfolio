// The note a visitor sends. The page, the sender and both emails all read it from here,
// so what is on screen is the same as what arrives.
import { SERVICES, type ServiceSlug } from "./services";

export type Note = {
  kind: "note" | "letter"; // "letter" is the box on the home page: an email address and free text
  services: ServiceSlug[]; // the service the visitor came from, if any
  name: string;
  email: string;
  about: string; // the words from the letter box
  message: string; // the words as the visitor saw them in the mail window
};

export const LIMITS = { name: 60, email: 254, about: 1500, message: 3000 };

const WANTS: Record<ServiceSlug, string> = {
  websites: "a website",
  saas: "a SaaS application",
  "blog-writing": "source-backed blog writing",
  "ai-integration": "AI features",
  "seo-management": "SEO management",
};

// The first words of the note, already written. The visitor can change every one of them.
export const opening = (about?: ServiceSlug) => (about ? `I'd like help with ${WANTS[about]}.` : "I'd like to talk about a project.");

// Short tags for the emails: "Websites", "SEO management".
export const tags = (note: Pick<Note, "services">) => SERVICES.filter((s) => note.services.includes(s.slug)).map((s) => s.name);

// Only the first word, only letters, so a greeting can never carry a link or an advert.
export function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{1,20}$/u.test(first) ? first : "";
}

// The first name as a greeting writes it, with a capital.
export function greetingName(name: string): string {
  const first = firstName(name);
  return first.charAt(0).toLocaleUpperCase("en") + first.slice(1);
}

// My answer to every note. The same words go to everyone, and both emails show them.
export const REPLY = "Thank you for your note. I'll read it and reply by email. If you'd like to talk sooner, pick a time for a free call below.";

// What the sender said: the words from the mail window or the letter box, or, if they cleared
// them, the line their page had written for them.
export function words(note: Note): string {
  const said = note.message || (note.kind === "letter" ? "" : opening(note.services[0]));
  return [said, note.about].filter(Boolean).join("\n\n");
}

// Links, addresses and long numbers are what a spammer would want delivered to a stranger,
// so the sender's copy drops them.
const HIDDEN = [
  /[^\s@]+@[^\s@]+\.[^\s@]+/g,
  /\b(?:https?:\/\/|www\.)\S*[^\s,.;:!?)]/gi,
  /\b(?:[a-z0-9-]+\.)+(?:com|net|org|io|in|co|uk|us|ca|au|de|fr|ru|cn|ai|app|dev|me|ly|gl|cc|to|xyz|top|info|biz|pro|page|shop|store|online|site|live|club|link|click|tech|vip|icu)\b(?:[/?#](?:\S*[^\s,.;:!?)])?)?/gi,
  /\+?\d(?:[\s().-]*\d){8,}/g,
];

export const withoutLinks = (text: string) => HIDDEN.reduce((clean, pattern) => clean.replace(pattern, "[removed]"), text);

export const cut = (text: string, most: number) => (text.length > most ? `${text.slice(0, most).trimEnd()}…` : text);

// The plain-text version, used for WhatsApp and the visitor's own email app.
export function plainNote(name: string, message: string): string {
  return ["Hi Samridhi,", "", message.trim() || opening(), name.trim() ? `\n${name.trim()}` : ""].join("\n").trim();
}

export const validEmail = (email: string) => email.length <= LIMITS.email && /^[^\s@,;:<>()"[\]\\]+@[^\s@,;:<>()"[\]\\]+\.[^\s@,;:<>()"[\]\\.]{2,}$/.test(email);

// Checks what the browser sent. Anything not expected is dropped.
export function readNote(input: unknown): { note: Note } | { error: string } {
  if (!input || typeof input !== "object") return { error: "empty" };
  const raw = input as Record<string, unknown>;
  const text = (key: string, max: number) =>
    typeof raw[key] === "string" ? (raw[key] as string).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max) : "";
  const asked = Array.isArray(raw.services) ? (raw.services as unknown[]) : [];

  const note: Note = {
    kind: raw.kind === "letter" ? "letter" : "note",
    services: SERVICES.map((s) => s.slug).filter((slug) => asked.includes(slug)),
    name: text("name", LIMITS.name).replace(/\s+/g, " "),
    email: text("email", LIMITS.email),
    about: text("about", LIMITS.about),
    message: text("message", LIMITS.message),
  };

  if (!validEmail(note.email)) return { error: "email" };
  if (!note.message && !note.about && !note.services.length) return { error: "empty" };
  return { note };
}
