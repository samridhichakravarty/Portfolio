import type { Metadata } from "next";
import Image from "next/image";
import { BookCall } from "@/components/BookCall";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { HelloScene } from "@/components/scenes/HelloScene";
import { PageTransition } from "@/components/site/PageTransition";
import { CallButton } from "@/components/ui/CallButton";
import { GitHub, LinkedIn, Mail, WhatsApp } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE, mailLink, waLink } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Say Hello: Get a Quote, WhatsApp or a Free Call",
  description:
    "Tap a few choices and your project note writes itself. Send it to Samridhi Chakravarty, freelance web developer and SEO manager, or book a free call.",
  path: "/contact",
});

const hello = "Hi Samridhi, I'd like to talk about a project.";

export default function Contact() {
  return (
    <PageTransition>
      <PageHero
        tone="sky"
        crumbs={[{ name: "Say hello", path: "/contact" }]}
        eyebrow="Free first call, written quote"
        title={
          <>
            Say <span className="hl">hello!</span>
          </>
        }
        lead="Tap a few choices and your note writes itself. Send it from here, or reach me on WhatsApp, by phone or on a free call."
        media={
          <figure className="portrait-mount mx-auto w-full max-w-[17rem]">
            <Image
              src={SITE.photo}
              alt="Samridhi Chakravarty, freelance web developer, in a white blazer"
              width={1086}
              height={1448}
              preload
              sizes="17rem"
              className="h-auto w-full rounded-[12px]"
            />
          </figure>
        }
      >
        <a href="#note" className="btn btn-pink">
          Write your note
        </a>
        <BookCall className="btn btn-line" />
      </PageHero>

      <section id="note" className="section !pt-14" aria-labelledby="note-title">
        <div className="wrap">
          <h2 id="note-title" className="h-section focus-in">
            Tell me your idea
          </h2>
          <p className="lead mt-4 mb-10">Most of it is tapping. You only type who you are.</p>
          <QuoteBuilder canSend={Boolean(process.env.RESEND_API_KEY)} />
        </div>
      </section>

      <HelloScene />

      <section id="book" className="section" aria-labelledby="reach-title">
        <div className="wrap text-center">
          <h2 id="reach-title" className="h-section focus-in">
            Or just reach me
          </h2>
          <ul className="reach">
            <li>
              <a href={mailLink("Project enquiry", `${hello}\n\n`)} className="toy toy-pink reach-toy" data-burst>
                <Mail /> Email
              </a>
              {/* a long address may only wrap at the @, never inside a word */}
              <p>
                {SITE.email.split("@")[0]}
                <wbr />@{SITE.email.split("@")[1]}
              </p>
            </li>
            <li>
              <a href={waLink(hello)} target="_blank" rel="noopener noreferrer" className="toy toy-sky reach-toy" data-burst>
                <WhatsApp /> WhatsApp
              </a>
              <p>Quick questions and voice notes, with a first line already written.</p>
            </li>
            <li>
              <CallButton className="toy toy-lemon reach-toy" />
              <p>{SITE.callHours ? `Call hours: ${SITE.callHours}.` : "Dials on a phone. On a computer it copies the number."}</p>
            </li>
            <li>
              <BookCall className="toy toy-lilac reach-toy" label="Book" />
              <p>A free first call at a time you pick. No obligation to go ahead.</p>
            </li>
          </ul>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <p className="font-medium">Also find me on</p>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer me" className="btn btn-line">
              <LinkedIn /> LinkedIn
            </a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer me" className="btn btn-line">
              <GitHub /> GitHub
            </a>
            <Collectible art="heart" size={72} />
          </div>
        </div>
      </section>

      <Faq items={faqsFor("/contact")} title="Before you message" />
    </PageTransition>
  );
}
