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
  description: "How this site handles your details: what you type stays in your browser, visits are recorded by Microsoft Clarity without cookies, and you can opt out.",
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
        lead="The short version: what you type stays with you. Visits are recorded, without cookies, to improve the site."
      />
      <section className="section !pt-14">
        <div className="wrap">
          <div className="prose">
            <h2 className="!mt-0">The quote builder and the letter box</h2>
            <p>
              What you type stays in your browser. It is not sent to a server or saved, and it is hidden from the visit recordings described below, although those do
              show which buttons you press. When you press WhatsApp or email, your own app opens with the message written, ready for you to send.
            </p>
            <h2>Booking a call</h2>
            <p>
              The booking window shows a calendar run by Cal.com. It loads only when you press the button, and Cal.com may set cookies and handles the details you
              enter there under its own privacy terms.
            </p>
            <h2>Stickers and switches</h2>
            <p>
              The sticker book, rose tinted and calm mode are remembered in your browser&apos;s local storage, so they are still there next time. That saved list stays
              on your device, and clearing your browser data removes it.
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
