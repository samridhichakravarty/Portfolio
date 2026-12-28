// The two lines beside the face. They carry the sender's name, so they are drawn for each email
// and travel inside it.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import type { Header } from "./shell";

// "mine" is the email that reaches me, "theirs" is the sender's copy, which reads the other way round.
export type Side = "mine" | "theirs";

// The lettering only has Latin letters. Other names are left to the cards below the picture,
// which also keeps the drawing tool from fetching more lettering over the network.
const drawable = (name: string) => (/^[A-Za-zÀ-ÖØ-öø-ɏ'’-]+$/.test(name) ? name : "");

export function greetings(side: Side, name: string) {
  const them = drawable(name);
  const meetThem = { hi: "Hi Samridhi,", meet: `meet ${them || "a new friend"}!`, under: `Hi ${them || "there"}, meet Samridhi` };
  const meetMe = { hi: `Hi ${them || "there"},`, meet: "meet Samridhi!", under: `Hi Samridhi, meet ${them || "a new friend"}` };
  return side === "mine" ? meetThem : meetMe;
}

// Roughly how wide a line is, counted in letters of average width, so long names get smaller lettering.
const letters = (text: string) => [...text].reduce((sum, c) => sum + (/[mwMW]/.test(c) ? 1.45 : /[iIljtfr.,!'’ -]/.test(c) ? 0.6 : /[A-Z]/.test(c) ? 1.15 : 1), 0);
const fit = (text: string, largest: number, width: number) => Math.min(largest, Math.floor(width / (letters(text) * 0.6)));

// The site's two letterings. "More" holds the accented letters of each.
const lettering = () =>
  Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/shrikhand/files/shrikhand-latin-ext-400-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-800-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/dm-sans/files/dm-sans-latin-ext-800-normal.woff")),
  ]).then(([shrikhand, shrikhandMore, sans, sansMore]) => [
    { name: "Shrikhand", data: shrikhand, weight: 400 as const, style: "normal" as const },
    { name: "Shrikhand More", data: shrikhandMore, weight: 400 as const, style: "normal" as const },
    { name: "DM Sans", data: sans, weight: 800 as const, style: "normal" as const },
    { name: "DM Sans More", data: sansMore, weight: 800 as const, style: "normal" as const },
  ]);

// Draws the words onto public/email/hello-base.jpg (1200 x 448, made by scripts/email-art.py).
export async function drawHeader(side: Side, name: string) {
  const { hi, meet, under } = greetings(side, name);
  const line = (text: string, size: number) => (
    <div style={{ display: "flex", fontFamily: "Shrikhand", fontSize: size, lineHeight: 1.22, color: "#ffffff", textShadow: "0 4px 0 #b80f62", whiteSpace: "nowrap" }}>{text}</div>
  );

  const words = new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%" }}>
        {/* inside the ribbon */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "absolute", left: 56, top: 120, width: 511, height: 160 }}>
          {line(hi, fit(hi, 42, 470))}
          {line(meet, fit(meet, 58, 455))}
        </div>
        {/* the lemon tag under it */}
        <div style={{ display: "flex", justifyContent: "center", position: "absolute", left: 0, top: 306, width: 623 }}>
          <div style={{ display: "flex", borderRadius: 999, background: "#ffe66d", boxShadow: "0 6px 0 #dcab1c", padding: "8px 28px", fontFamily: "DM Sans", fontWeight: 800, fontSize: fit(under, 34, 505), color: "#181818", whiteSpace: "nowrap" }}>
            {under}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 448, fonts: await lettering() },
  );

  const jpeg = await sharp(join(process.cwd(), "public", "email", "hello-base.jpg"))
    .composite([{ input: Buffer.from(await words.arrayBuffer()) }])
    .jpeg({ quality: 86, progressive: true })
    .toBuffer();

  return { jpeg, alt: `${hi} ${meet} ${under}.` };
}

// The header for one email. If drawing ever fails, the older fixed picture is used, so no note is lost.
export async function header(side: Side, name: string, base: string): Promise<Header> {
  try {
    const { jpeg, alt } = await drawHeader(side, name);
    return { src: "cid:hello", alt, inline: { filename: "hello.jpg", content_id: "hello", content: jpeg.toString("base64") } };
  } catch (error) {
    console.error("Header not drawn:", (error as Error).message);
    return side === "mine" ? { src: `${base}/email/new-note.jpg`, alt: "New note!" } : { src: `${base}/email/got-note.jpg`, alt: "Got your note!" };
  }
}
