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
  description: "What this site does with your details: nothing saved on a server, no analytics, no advertising cookies. Here is what happens when you get in touch.",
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
        lead="The short version: this site doesn't collect them."
      />
      <section className="section !pt-14">
        <div className="wrap">
          <div className="prose">
            <h2 className="!mt-0">The quote builder and the try-me preview</h2>
            <p>
              Everything you choose or type stays in your browser. It is not sent to a server or saved. When you press WhatsApp or email, your own app opens with the
              message written, and nothing leaves your device until you send it.
            </p>
            <h2>Booking a call</h2>
            <p>
              The booking window shows a calendar run by Cal.com. It loads only when you press the button, and Cal.com may set cookies and handles the details you
              enter there under its own privacy terms.
            </p>
            <h2>Stickers and switches</h2>
            <p>
              The sticker book, rose tinted and calm mode are remembered in your browser&apos;s local storage, so they are still there next time. That information never
              leaves your device, and clearing your browser data removes it.
            </p>
            <h2>No tracking</h2>
            <p>This site has no analytics scripts, no advertising cookies and no tracking pixels. The fonts are served from this site.</p>
            <h2>Hosting</h2>
            <p>The site is hosted on Vercel, which processes technical request data, such as your IP address, to deliver pages and keep the service secure.</p>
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
