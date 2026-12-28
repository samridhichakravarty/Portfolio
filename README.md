# Samridhi Chakravarty, portfolio

The portfolio of a freelance web developer and SEO manager in India, working with clients anywhere. Live address: https://www.samridhichakravarty.tech. Built with Next.js 16, React 19, Tailwind CSS v4, GSAP, Lenis and Framer Motion.

## What is in it

- **Home:** one continuous world that plays as you scroll. Two opening films, a paper-plane flight and a balloon jump, then a road the character walks past five lands (a websites house, a gadget factory, a giant book, a robot garden and an SEO mountain), the reading room, the climb through each job, freelance work, a toolbox, a question tree and a post office.
- **Pages:** about, experience (every job on one page), services (all five on one page), work (freelance work), blog, contact, process, skills, résumé, privacy, cities, and one page for each of 8 countries and 50 cities. Project and client work is confidential, so none is shown.
- **Reading:** every post lists its sources and cites them beside the sentence. The blog page has topic filters and search, and new posts appear on their own.
- **Say hello:** a short note, already written, goes by email (through Resend when a key is set, otherwise the visitor's own email app), on WhatsApp, or the visitor books a time on Cal.com. The site keeps no copy.
- **Small things:** a sticker book, a sparkle trail, and "rose tinted" and "calm" switches.
- **FAQs:** ten on every page, none repeated.
- **SEO:** static pages, per-page titles, canonical URLs and share images, structured data, sitemap, robots, RSS feed and web manifest.
- **Calm mode and reduced motion:** a still version with the same words, and videos only play when asked.

## Run it

Use Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Check it

```sh
npm run typecheck
npm run build
npm start
```

With the site running, this checks every source and every internal link:

```sh
npm run check:links -- http://localhost:3000
```

The build stops if a page is missing its FAQs, a question is repeated, a blog post or place page cites a source it does not have, or two place pages read too alike.

## Change the content

| To change | Edit |
|---|---|
| Name, email, phone, profile links, booking link, domain, call hours | `lib/site.ts` |
| Roles, education, skills | `lib/data.ts` |
| Services | `lib/services.ts` |
| Payment, ownership and other terms, timing choices | `lib/terms.ts` |
| Process steps | `lib/process.ts` |
| FAQs for every page except blog posts and place pages | `lib/faqs/index.ts` |
| Country and city pages, and their sources | `lib/places/` |
| Home page scenes and their layout | `components/world/`, `app/world.css`, `app/lands.css` |

The phone number and every profile link are shown in the footer and on the contact page.

### Add a blog post

1. Copy a file in `lib/blog/posts/`.
2. Write the post from sources you have read. Cite them in the text as `[1]`, `[2]`.
3. Give it ten FAQs that appear nowhere else.
4. Add it to the list in `lib/blog/index.ts`.
5. Run `npm run build`, then the link check.

### Add a city or country

Add an entry to the matching file in `lib/places/`, using only rules you have read on the linked source, with its own headline, industries and ten questions. If Search Console shows a page is not being indexed after a few months, remove it and redirect it to `/cities`.

## Media

Videos, still frames, the photograph, the character and the stickers live in `public/media/`. To cut out a new character picture or animation clip, put it in a `new-clips` folder and run `python scripts/key-clips.py` (needs numpy, Pillow, SciPy and imageio-ffmpeg). The page transition is generated from the outline of the glasses: after changing `lib/glasses.ts`, run `node scripts/gen-transition.mjs`.

## Settings

| Variable | Use |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Only if the domain changes. Canonical URLs, the sitemap and structured data use it. |
| `NEXT_PUBLIC_BOOKING_URL` | Only if the booking calendar changes. |
| `RESEND_API_KEY` | Sends notes from the form straight to the inbox. Without it, Send opens the visitor's email app. Read when the site is built. |
| `NOTE_TO`, `NOTE_FROM` | Only if notes should go to, or come from, another address. |

## Deploy

1. Deploy to Vercel and point the `samridhichakravarty.tech` domain at this project.
2. Keep Deployment Protection off for the production domain, or search engines cannot read the site.
3. Add the site to Google Search Console and submit `/sitemap.xml`.
