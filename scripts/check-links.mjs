// Checks that every blog and place-page source still answers, and (optionally) every internal link on a running site.
//   npm run check:links                          sources only
//   npm run check:links -- http://localhost:3000  sources plus the site's own pages and links
import { readdirSync, readFileSync } from "node:fs";

const headers = { "user-agent": "Mozilla/5.0 (compatible; link-check)", accept: "text/html,*/*" };

async function status(url) {
  try {
    const res = await fetch(url, { headers, redirect: "follow", signal: AbortSignal.timeout(25000) });
    await res.body?.cancel();
    return res.status;
  } catch (error) {
    return error.name === "TimeoutError" ? "timeout" : "unreachable";
  }
}

const dir = new URL("../lib/blog/posts/", import.meta.url);
const files = [...readdirSync(dir).map((file) => new URL(file, dir)), new URL("../lib/places/sources.ts", import.meta.url)];
const sources = new Set(files.flatMap((file) => [...readFileSync(file, "utf8").matchAll(/url: "(https:[^"]+)"/g)].map((m) => m[1])));

let broken = 0;
console.log(`Checking ${sources.size} sources...`);
for (const url of sources) {
  const code = await status(url);
  // Some publishers refuse scripts (403/429) while loading fine in a browser; open those by hand.
  const note = code === 200 ? "ok" : code === 403 || code === 429 ? "refused to script, check in a browser" : "BROKEN";
  if (note === "BROKEN") broken++;
  if (note !== "ok") console.log(`  ${code}  ${note}  ${url}`);
}

const base = process.argv[2]?.replace(/\/$/, "");
if (base) {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const links = new Set();
  console.log(`Reading ${pages.length} pages...`);
  for (const page of pages) {
    const res = await fetch(base + page);
    if (res.status !== 200) {
      console.log(`  ${res.status}  BROKEN  page ${page}`);
      broken++;
      continue;
    }
    const html = await res.text();
    for (const m of html.matchAll(/(?:href|src|poster)="(\/[^"#?]*)/g)) if (!m[1].startsWith("/_next")) links.add(m[1]);
  }
  console.log(`Checking ${links.size} internal links and files...`);
  for (const link of links) {
    const code = await status(base + link);
    if (code !== 200) {
      console.log(`  ${code}  BROKEN  ${link}`);
      broken++;
    }
  }
}

console.log(broken ? `${broken} broken link(s).` : "No broken links.");
process.exit(broken ? 1 : 0);
