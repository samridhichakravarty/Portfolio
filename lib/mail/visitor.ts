// The copy the visitor gets. It holds only what they tapped, never anything they typed,
// so the form can't be used to send someone else's message to a stranger.
import { firstName, tags, type Note } from "../note";
import { SITE } from "../site";
import { button, escape, frame, heading, para, tagRow, title, type Mail } from "./shell";

const WAYS = { email: "by email", whatsapp: "on WhatsApp", call: "to arrange a call" } as const;

export function visitorMail(note: Note, base?: string): Mail {
  const first = firstName(note.name);
  const subject = `Got your note${first ? `, ${first}` : ""}!`;
  const picked = note.kind === "letter" ? [] : tags(note);
  const next = [
    `I read your note and get back to you ${WAYS[note.replyBy]}.`,
    "We talk through what you need on a free first call.",
    "You get a written quote. Nothing starts until you agree.",
  ];
  const host = new URL(SITE.url).host.replace(/^www\./, "");

  const body = [
    title(first ? `Thanks, ${first}!` : "Thanks!"),
    para(picked.length ? "Your note has landed in my inbox. Here's what you picked:" : "Your note has landed in my inbox."),
    tagRow(picked),
    heading("What happens next"),
    ...next.map((line, i) => `<p style="margin:0 0 6px"><span style="color:${["#ff2d8d", "#4561ff", "#b80f62"][i]}">&#10047;</span> ${escape(line)}</p>`),
    `<p style="margin:18px 0 0">${button("Book a free call", SITE.bookingUrl)}</p>`,
    para("Something to add? Just reply to this email."),
  ].join("");

  const text = [
    first ? `Thanks, ${first}!` : "Thanks!",
    "",
    "Your note has landed in my inbox.",
    picked.length ? `You picked: ${picked.join(", ")}` : "",
    "",
    "What happens next",
    ...next.map((line) => `- ${line}`),
    "",
    `Book a free call: ${SITE.bookingUrl}`,
    "",
    "Samridhi",
    SITE.url,
  ]
    .filter((line, i, all) => line || all[i - 1])
    .join("\n");

  return {
    subject,
    text,
    html: frame({
      subject,
      preheader: "Your note is in my inbox. Here's what happens next.",
      header: "got-note",
      alt: "Got your note!",
      body,
      footer: `${escape(SITE.name)}, ${escape(SITE.role.toLowerCase().replace("seo", "SEO"))}<br><a href="${SITE.url}" style="color:#253fc7">${host}</a><br><br>You're getting this because this address was entered in the form on ${host}. If that wasn't you, ignore it and nothing else will arrive.`,
      base,
    }),
  };
}
