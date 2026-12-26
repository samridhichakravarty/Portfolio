// The frame both emails share: the sky header, a cream page and the road at the bottom.
// Email apps ignore most styling, so it is built with tables and styles written on each element.
import { SITE } from "../site";

export type Mail = { subject: string; html: string; text: string };

const SANS = "'DM Sans',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
const TAGS = [
  ["#ffe3f0", "#b80f62"],
  ["#efe4ff", "#253fc7"],
  ["#fff3b4", "#181818"],
  ["#dceaff", "#253fc7"],
];

export const escape = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const title = (text: string) => `<h1 style="margin:0 0 14px;font:700 28px/1.25 ${SERIF};color:#181818">${escape(text)}</h1>`;
export const heading = (text: string) => `<h2 style="margin:22px 0 8px;font:700 20px/1.3 ${SERIF};color:#181818">${escape(text)}</h2>`;
export const para = (html: string) => `<p style="margin:0 0 14px">${html}</p>`;

export const tagRow = (labels: string[]) =>
  labels.length
    ? `<p style="margin:0 0 10px">${labels
        .map((label, i) => {
          const [back, ink] = TAGS[i % TAGS.length];
          return `<span style="display:inline-block;margin:0 6px 8px 0;border-radius:999px;background:${back};color:${ink};padding:4px 12px;font:700 13px/1.5 ${SANS}">${escape(label)}</span>`;
        })
        .join("")}</p>`
    : "";

// A white sheet of paper for the note itself.
export const sheet = (html: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px;border-radius:22px;background:#ffffff;border-bottom:5px solid #d8cdf3"><tr><td style="padding:20px 22px;font:16px/1.75 ${SANS};color:#181818">${html}</td></tr></table>`;

const BUTTONS = {
  pink: ["#ff2d8d", "#b80f62", "#ffffff"],
  lemon: ["#ffe66d", "#dcab1c", "#181818"],
  white: ["#ffffff", "#cfc4e6", "#181818"],
} as const;

export const button = (label: string, href: string, tone: keyof typeof BUTTONS = "pink") => {
  const [back, edge, ink] = BUTTONS[tone];
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-block;margin:0 10px 12px 0"><tr><td style="border-radius:999px;background:${back};border-bottom:5px solid ${edge}"><a href="${escape(href)}" style="display:inline-block;padding:12px 22px;font:800 16px/1.2 ${SANS};color:${ink};text-decoration:none">${escape(label)}</a></td></tr></table>`;
};

type Frame = { subject: string; preheader: string; header: "new-note" | "got-note"; alt: string; body: string; footer: string; base?: string };

export function frame({ subject, preheader, header, alt, body, footer, base = SITE.url }: Frame) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f3edff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escape(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3edff">
<tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;border-radius:28px;overflow:hidden;background:#fff9f1">
<tr><td><img src="${base}/email/${header}.jpg" width="600" alt="${escape(alt)}" style="display:block;width:100%;height:auto;border:0;font:700 24px/1.4 ${SERIF};color:#181818"></td></tr>
<tr><td style="padding:22px 26px 6px;font:16px/1.65 ${SANS};color:#181818">${body}</td></tr>
<tr><td><img src="${base}/email/road.png" width="600" alt="" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td align="center" style="padding:4px 26px 26px;font:13px/1.6 ${SANS};color:#67616d">${footer}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
