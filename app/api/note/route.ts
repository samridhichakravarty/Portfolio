// Receives the note from the form and emails it. Nothing is stored.
import { ownerMail } from "@/lib/mail/owner";
import { sendMail } from "@/lib/mail/resend";
import { visitorMail } from "@/lib/mail/visitor";
import { readNote } from "@/lib/note";
import { SITE } from "@/lib/site";

// Resend's own test sender. It reaches only the inbox of the account's owner, so it can carry
// notes to me, but never anything to a visitor.
const TEST_SENDER = `${SITE.name} <onboarding@resend.dev>`;

// A speed bump against floods. It lives in the running server, so it resets when the server does.
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function allow(key: string, most: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW);
  if (recent.length >= most) return false;
  if (hits.size > 500) hits.clear();
  hits.set(key, [...recent, now]);
  return true;
}

const answer = (status: number, body: { ok: boolean; reason?: string; copy?: boolean }) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Only the form on this site may post here.
function ownPage(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
}

export async function POST(request: Request) {
  if (!ownPage(request)) return answer(403, { ok: false });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return answer(415, { ok: false });

  const raw = await request.text();
  if (raw.length > 8000) return answer(413, { ok: false });
  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    return answer(400, { ok: false });
  }

  // Robots fill in every field, including the one people can't see. Let them think it worked.
  if (body.fax_only) return answer(200, { ok: true, copy: false });
  if (!(Number(body.elapsed) >= 2500)) return answer(429, { ok: false, reason: "fast" });

  const read = readNote(body);
  if ("error" in read) return answer(400, { ok: false, reason: read.error });
  const { note } = read;

  const key = process.env.RESEND_API_KEY;
  if (!key) return answer(503, { ok: false, reason: "off" });

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(`ip ${visitor}`, 5) || !allow("everyone", 30)) return answer(429, { ok: false, reason: "busy" });

  const from = process.env.NOTE_FROM ?? `${SITE.name} <hello@${new URL(SITE.url).host.replace(/^www\./, "")}>`;
  const owner = { to: process.env.NOTE_TO ?? SITE.email, replyTo: note.email };

  // Resend refuses (403) the site's own address until the domain is verified there.
  let verified = true;
  try {
    const mine = await ownerMail(note);
    try {
      await sendMail(key, { from, ...owner }, mine);
    } catch (error) {
      if ((error as { status?: number }).status !== 403) throw error;
      verified = false;
      await sendMail(key, { from: TEST_SENDER, ...owner }, mine);
    }
  } catch (error) {
    console.error("Note not sent:", (error as Error).message);
    return answer(502, { ok: false, reason: "send" });
  }

  // The visitor's copy is a courtesy: if it fails, the note has still arrived.
  let copy = false;
  if (verified && allow(`to ${note.email.toLowerCase()}`, 2)) {
    try {
      await sendMail(key, { from, to: note.email, replyTo: SITE.email }, await visitorMail(note));
      copy = true;
    } catch (error) {
      console.error("Copy not sent:", (error as Error).message);
    }
  }

  return answer(200, { ok: true, copy });
}
