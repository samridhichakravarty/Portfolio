// Sends one email through Resend (https://resend.com/docs/api-reference/emails/send-email).
import type { Mail } from "./shell";

type Envelope = { from: string; to: string; replyTo: string };

export async function sendMail(key: string, { from, to, replyTo }: Envelope, mail: Mail) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "User-Agent": "portfolio-site/1.0" },
    body: JSON.stringify({ from, to, reply_to: replyTo, subject: mail.subject, html: mail.html, text: mail.text, attachments: mail.inline && [mail.inline] }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    const problem = (await response.json().catch(() => ({}))) as { name?: string };
    throw Object.assign(new Error(`Resend answered ${response.status} ${problem.name ?? ""}`), { status: response.status });
  }
}
