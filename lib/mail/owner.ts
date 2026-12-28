// The email that brings a visitor's note to Samridhi.
import { firstName, opening, tags, type Note } from "../note";
import { SITE } from "../site";
import { button, escape, frame, para, sheet, tagRow, title, type Mail } from "./shell";

export function ownerMail(note: Note, base?: string): Mail {
  const first = firstName(note.name);
  const who = first || "them";
  const letter = note.kind === "letter";
  const picked = tags(note);
  const subject = letter
    ? `New letter${first ? ` from ${first}` : " from your site"}`
    : `New note${first ? ` from ${first}` : " from your site"}${picked.length ? `: ${picked.join(" + ")}` : ""}`;
  // the words the visitor saw on the page; without them, the line their page would have shown
  const said = note.message || (letter ? "" : opening(note.services[0]));
  const answer = `mailto:${note.email}?subject=${encodeURIComponent("Re: your note")}&body=${encodeURIComponent(`Hi ${first || "there"},\n\n`)}`;

  const details = [
    ["Name", note.name],
    ["Email", note.email],
  ].filter(([, value]) => value);

  const written = [said, note.about]
    .filter(Boolean)
    .map((words) => para(escape(words).replace(/\n/g, "<br>")))
    .join("");

  const body = [
    title(letter ? `A letter${first ? ` from ${first}` : ""}` : first ? `${first} sent you a note` : "Someone sent you a note"),
    letter ? "" : tagRow(picked),
    sheet(`${para("Dear Samridhi,")}${written}<p style="margin:0;text-align:right;font-weight:700">${escape(note.name || note.email)}</p>`),
    `<p style="margin:0 0 18px">${details.map(([label, value]) => `<strong>${label}:</strong> ${escape(value)}`).join("<br>")}</p>`,
    button(`Reply to ${who}`, answer),
  ].join("");

  const text = [
    subject,
    "",
    "Dear Samridhi,",
    [said, note.about].filter(Boolean).join("\n\n"),
    "",
    ...details.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  return {
    subject,
    text,
    html: frame({
      subject,
      preheader: (said || note.about).slice(0, 120),
      header: "new-note",
      alt: "New note!",
      body,
      footer: `Sent from the form on <a href="${SITE.url}" style="color:#253fc7">${new URL(SITE.url).host.replace(/^www\./, "")}</a>. Press reply to answer ${escape(who)}.`,
      base,
    }),
  };
}
