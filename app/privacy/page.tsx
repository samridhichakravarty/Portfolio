import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { PageHero } from "@/components/ui/PageHero";
import { Part, type Tint } from "@/components/ui/Part";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How this site handles your details: what happens to a note you send, visit recordings by Microsoft Clarity without cookies, and how to opt out.",
  path: "/privacy",
});

type Block = { title: string; body: React.ReactNode };
type Group = { id: string; label: string; tint: Tint; title: string; blocks: Block[] };

const outside = { target: "_blank", rel: "noopener noreferrer" };

const GROUPS: Group[] = [
  {
    id: "send",
    label: "What you send",
    tint: "sky",
    title: "What you send me",
    blocks: [
      {
        title: "The note form and the letter box",
        body: (
          <>
            <p>
              What you type stays in your browser until you press send. The note then goes to my Gmail inbox through{" "}
              <a href="https://resend.com/legal/privacy-policy" className="link" {...outside}>
                Resend
              </a>
              , an email service based in the United States, which keeps a record of each email, including what is in it, for 30 days. This site keeps no copy.
            </p>
            <p>
              The site may also send a copy to the email address you gave, with my standard reply and your own words. Links, email addresses and long numbers are
              taken out of that copy, so the form can&apos;t be used to send them to someone else. To stop floods of messages, the server briefly counts how many
              notes arrive from one IP address, and forgets it again.
            </p>
            <p>
              If the site can&apos;t send a note, or you choose WhatsApp or your own email app, that app opens with the message written, ready for you to send. Typed
              text is hidden from the visit recordings described below, although those do show which buttons you press.
            </p>
          </>
        ),
      },
      {
        title: "The post box in the corner",
        body: (
          <p>
            The pink envelope opens a short script, not a person. It writes your first message and opens WhatsApp with it, and nothing goes to me until you press
            send there. The site keeps none of it, and the conversation is hidden from the visit recordings described below, although those do show which buttons you
            press.
          </p>
        ),
      },
      {
        title: "Booking a call",
        body: (
          <p>
            The calendar, in the booking window or under the form&apos;s Book a call button, is run by Cal.com. It loads only when you ask for it, and Cal.com may set
            cookies and handles the details you enter there under its own privacy terms.
          </p>
        ),
      },
      {
        title: "When you contact me",
        body: (
          <p>
            Email, WhatsApp, phone calls and bookings are run by their own providers and follow their privacy terms. I use what you send to reply and to do the work
            we agree. Ask me to delete it at any time by writing to{" "}
            <a href={`mailto:${SITE.email}`} className="link">
              {SITE.email}
            </a>
            .
          </p>
        ),
      },
    ],
  },
  {
    id: "recordings",
    label: "Visit recordings",
    tint: "blush",
    title: "Visit recordings",
    blocks: [
      {
        title: "What is recorded",
        body: (
          <p>
            I use Microsoft Clarity to see how people use the site, so I can fix what confuses and improve what works. It records the pages you open, what you click,
            how far you scroll and how your pointer or finger moves, and it can replay a visit like a video. It also notes your device, browser, screen size and
            country, which it works out from your IP address. Text typed into fields is hidden before anything leaves your browser.
          </p>
        ),
      },
      {
        title: "How long it is kept, and who gets it",
        body: (
          <>
            <p>
              Clarity is set to use no cookies here, so each page is recorded on its own. Microsoft keeps recordings for 30 days, and a small sample for up to nine
              months.
            </p>
            <p>
              Microsoft receives this data and may use it for its own purposes, including to provide Microsoft Advertising. The{" "}
              <a href="https://privacy.microsoft.com/en-us/privacystatement" className="link" {...outside}>
                Microsoft Privacy Statement
              </a>{" "}
              explains how.
            </p>
          </>
        ),
      },
      {
        title: "How to opt out",
        body: <p>Switch on Global Privacy Control or Do Not Track in your browser and Clarity will not load. Blocking clarity.ms with a content blocker also works.</p>,
      },
    ],
  },
  {
    id: "device",
    label: "On your device",
    tint: "butter",
    title: "What stays on your device",
    blocks: [
      {
        title: "Stickers, switches and the cookie note",
        body: (
          <p>
            The sticker book, rose tinted, calm mode, the fact that you closed the cookie note and whether the post box has said hello are remembered in your
            browser&apos;s local storage, so they are still that way next time. This stays on your device, is not a cookie, and clearing your browser data removes
            it.
          </p>
        ),
      },
    ],
  },
  {
    id: "hosting",
    label: "Hosting and links",
    tint: "lilac",
    title: "Hosting and links",
    blocks: [
      {
        title: "Hosting",
        body: (
          <p>
            The site is hosted on Vercel, which processes technical request data, such as your IP address, to deliver pages and keep the service secure. The fonts are
            served from this site.
          </p>
        ),
      },
      {
        title: "Links to other sites",
        body: (
          <p>
            Articles link to their sources and to other sites, which have their own policies. The{" "}
            <Link href="/blog/dpdp-rules-what-your-website-needs" className="link">
              DPDP article
            </Link>{" "}
            explains India&apos;s data protection rules in plain words.
          </p>
        ),
      },
    ],
  },
];

const JUMPS: Jump[] = [...GROUPS.map((g) => ({ id: g.id, label: g.label })), { id: "faq", label: "Questions" }];

export default function Privacy() {
  return (
    <PageTransition>
      <PageHero
        tone="lilac"
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        title="What happens to your details"
        lead="The short version: a note is only sent when you press send, and this site keeps no copy. Visits are recorded, without cookies, to improve the site."
      />

      <JumpBar items={JUMPS} />

      {GROUPS.map((g) => (
        <Part key={g.id} id={g.id} tint={g.tint} title={g.title}>
          <div className="grid gap-5">
            {g.blocks.map((b) => (
              <div key={b.title} className="card prose max-w-3xl p-6 md:p-8">
                <h3 className="!mt-0">{b.title}</h3>
                {b.body}
              </div>
            ))}
          </div>
        </Part>
      ))}

      <Faq items={faqsFor("/privacy")} title="Privacy questions" />
    </PageTransition>
  );
}
