// The copy the sender gets: my reply, then their own words. Anyone can type someone else's
// address into the form, so links, addresses and long numbers are taken out of this copy and
// long messages are cut short.
import { REPLY, cut, greetingName, tags, withoutLinks, words, type Note } from "../note";
import { SITE } from "../site";
import { header } from "./header";
import { card, escape, frame, linkLines, links, para, tagRow, type Mail } from "./shell";

const COPY_LIMIT = 1500;

export async function visitorMail(note: Note, base: string = SITE.url): Promise<Mail> {
  const first = greetingName(note.name);
  const subject = `Got your note${first ? `, ${first}` : ""}!`;
  const picked = note.kind === "letter" ? [] : tags(note);
  const said = cut(withoutLinks(words(note)), COPY_LIMIT);
  const sign = withoutLinks(note.name);
  const hello = first ? `Dear ${first},` : "Hello,";
  const host = new URL(SITE.url).host.replace(/^www\./, "");

  const body = [
    card("My reply", hello, REPLY, "Samridhi", "pink"),
    tagRow(picked),
    card("You wrote", "Dear Samridhi,", said, sign),
    links("pink"),
    para("Something to add? Just reply to this email."),
  ].join("");

  const text = [
    "My reply:",
    hello,
    REPLY,
    "Samridhi",
    "",
    "You wrote:",
    "Dear Samridhi,",
    said,
    ...(sign ? [sign] : []),
    "",
    ...linkLines,
    "",
    "Something to add? Just reply to this email.",
  ].join("\n");

  const top = await header("theirs", first, base);

  return {
    subject,
    text,
    inline: top.inline,
    html: frame({
      subject,
      preheader: "Your note is in my inbox. Here's my reply.",
      header: top,
      body,
      footer: `${escape(SITE.name)}, ${escape(SITE.role.toLowerCase().replace("seo", "SEO"))}<br><a href="${SITE.url}" style="color:#253fc7">${host}</a><br><br>You're getting this because this address was entered in the form on ${host}. If that wasn't you, ignore it and nothing else will arrive.`,
      base,
    }),
  };
}
