import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How this site handles your details: what happens to a note you send, visit recordings by Microsoft Clarity without cookies, and how to opt out.",
  path: "/privacy",
});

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
      <section className="section !pt-14">
        <div className="wrap">
          <div className="prose">
            <h2 className="!mt-0">The note form and the letter box</h2>
            <p>
              What you type stays in your browser until you press send. The note then goes to my Gmail inbox through{" "}
              <a href="https://resend.com/legal/privacy-policy" className="link" target="_blank" rel="noopener noreferrer">
                Resend
              </a>
              , an email service based in the United States, which keeps a record of each email, including what is in it, for 30 days. This site keeps no copy.
            </p>
            <p>
              The site may also send a short copy to the email address you gave. It lists only the choices you tapped, never what you typed. To stop floods of messages, the server
              briefly counts how many notes arrive from one IP address, and forgets it again.
            </p>
            <p>
              If the site can&apos;t send a note, or you choose WhatsApp or your own email app, that app opens with the message written, ready for you to send.
              Typed text is hidden from the visit recordings described below, although those do show which buttons you press.
            </p>
            <h2>The post box in the corner</h2>
            <p>
              The pink envelope opens a short script, not a person. It writes your first message and opens WhatsApp with it, and nothing goes to me until you press
              send there. The site keeps none of it, and the conversation is hidden from the visit recordings described below, although those do show which buttons you
              press.
            </p>
            <h2>Booking a call</h2>
            <p>
              The calendar, in the booking window or under the form's Book a call button, is run by Cal.com. It loads only when you ask for it, and Cal.com may set cookies and handles the details you
              enter there under its own privacy terms.
            </p>
            <h2>Stickers, switches and the cookie note</h2>
            <p>
              The sticker book, rose tinted, calm mode, the fact that you closed the cookie note and whether the post box has said hello are remembered in your
              browser&apos;s local storage, so they are still that way next time. This stays on your device, is not a cookie, and clearing your browser data removes
              it.
            </p>
            <h2>Visit recordings</h2>
            <p>
              I use Microsoft Clarity to see how people use the site, so I can fix what confuses and improve what works. It records the pages you open, what you
              click, how far you scroll and how your pointer or finger moves, and it can replay a visit like a video. It also notes your device, browser, screen size
              and country, which it works out from your IP address. Text typed into fields is hidden before anything leaves your browser.
            </p>
            <p>
              Clarity is set to use no cookies here, so each page is recorded on its own. Microsoft keeps recordings for 30 days, and a small sample for up to nine
              months.
            </p>
            <p>
              Microsoft receives this data and may use it for its own purposes, including to provide Microsoft Advertising. The{" "}
              <a href="https://privacy.microsoft.com/en-us/privacystatement" className="link" target="_blank" rel="noopener noreferrer">
                Microsoft Privacy Statement
              </a>{" "}
              explains how.
            </p>
            <p>
              To opt out, switch on Global Privacy Control or Do Not Track in your browser and Clarity will not load. Blocking clarity.ms with a content blocker
              also works.
            </p>
            <h2>Hosting</h2>
            <p>
              The site is hosted on Vercel, which processes technical request data, such as your IP address, to deliver pages and keep the service secure. The fonts
              are served from this site.
            </p>
            <h2>When you contact me</h2>
            <p>
              Email, WhatsApp, phone calls and bookings are run by their own providers and follow their privacy terms. I use what you send to reply and to do the work
              we agree. Ask me to delete it at any time by writing to{" "}
              <a href={`mailto:${SITE.email}`} className="link">
                {SITE.email}
              </a>
              .
            </p>
            <h2>Links to other sites</h2>
            <p>
              Articles link to their sources and to other sites, which have their own policies. The{" "}
              <Link href="/blog/dpdp-rules-what-your-website-needs" className="link">
                DPDP article
              </Link>{" "}
              explains India&apos;s data protection rules in plain words.
            </p>
          </div>
        </div>
      </section>
      <Faq items={faqsFor("/privacy")} title="Privacy questions" />
    </PageTransition>
  );
}
