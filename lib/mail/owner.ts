// The email that brings a visitor's note to Samridhi.
import { REPLY, greetingName, tags, words, type Note } from "../note";
import { SITE } from "../site";
import { header } from "./header";
import { button, card, escape, frame, linkLines, links, tagRow, type Mail } from "./shell";

export async function ownerMail(note: Note, base: string = SITE.url): Promise<Mail> {
  const first = greetingName(note.name);
  const who = first || "them";
  const letter = note.kind === "letter";
  const picked = tags(note);
  const subject = letter
    ? `New letter${first ? ` from ${first}` : " from your site"}`
    : `New note${first ? ` from ${first}` : " from your site"}${picked.length ? `: ${picked.join(" + ")}` : ""}`;
  const said = words(note);
  const sign = note.name || note.email;
  const hello = first ? `Dear ${first},` : "Hello,";
  const answer = `mailto:${note.email}?subject=${encodeURIComponent("Re: your note")}&body=${encodeURIComponent(`Hi ${first || "there"},\n\n`)}`;

  const details = [
    ["Name", note.name],
    ["Email", note.email],
  ].filter(([, value]) => value);

  const body = [
    letter ? "" : tagRow(picked),
    card(`${first || "They"} wrote`, "Dear Samridhi,", said, sign),
    card("My reply", hello, REPLY, "Samridhi", "pink"),
    `<p style="margin:0 0 18px">${details.map(([label, value]) => `<strong>${label}:</strong> ${escape(value)}`).join("<br>")}</p>`,
    `<div>${button(`Reply to ${who}`, answer)}</div>`,
    links("lemon"),
  ].join("");

  const text = [
    subject,
    "",
    `${first || "They"} wrote:`,
    "Dear Samridhi,",
    said,
    sign,
    "",
    "My reply:",
    hello,
    REPLY,
    "Samridhi",
    "",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    ...linkLines,
  ].join("\n");

  const top = await header("mine", first, base);

  return {
    subject,
    text,
    inline: top.inline,
    html: frame({
      subject,
      preheader: said.slice(0, 120),
      header: top,
      body,
      footer: `Sent from the form on <a href="${SITE.url}" style="color:#253fc7">${new URL(SITE.url).host.replace(/^www\./, "")}</a>. Press reply to answer ${escape(who)}.`,
      base,
    }),
  };
}
