import type { Metadata } from "next";
import Image from "next/image";
import { BookCall } from "@/components/BookCall";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { HelloScene } from "@/components/scenes/HelloScene";
import { ContactList } from "@/components/site/ContactList";
import { PageTransition } from "@/components/site/PageTransition";
import { LandOnHash } from "@/components/ui/LandOnHash";
import { PageHero } from "@/components/ui/PageHero";
import { Part } from "@/components/ui/Part";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Say Hello: Email, WhatsApp, Call or a Free Meeting",
  description: "Send Samridhi Chakravarty, freelance web developer and SEO manager, a short note, or reach out by email, phone, WhatsApp or a free call.",
  path: "/contact",
});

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
        lead="A short note is already written for you. Send it from here, or reach me by email, WhatsApp, phone or a free call."
        media={
          <figure className="portrait-mount mx-auto w-full max-w-[17rem]">
            <Image
              src={SITE.photo}
              alt="Samridhi Chakravarty, freelance web developer, in a white blazer"
              width={1086}
              height={1448}
              preload
              sizes="17rem"
              className="h-auto w-full rounded-field"
            />
          </figure>
        }
      >
        <a href="#note" className="btn btn-pink">
          Write your note
        </a>
        <BookCall className="btn btn-line" />
      </PageHero>

      <Part id="note" tint="blush" title="Write to me" intro="Change any word you like, add who you are and send it.">
        <QuoteBuilder canSend={Boolean(process.env.RESEND_API_KEY)} />
      </Part>

      <Part id="book" tint="butter" title="Contact details" intro="Every way to reach me, written out.">
        <div className="flex flex-wrap items-start gap-6">
          <div className="card w-full max-w-3xl p-6 md:p-8">
            <ContactList className="contacts-big" />
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t-2 border-dashed border-ink/10 pt-6">
              <BookCall />
              <p className="text-muted">A free first call at a time you pick. No obligation to go ahead.</p>
            </div>
          </div>
          <Collectible art="heart" size={84} />
        </div>
      </Part>

      <HelloScene />

      <Faq items={faqsFor("/contact")} title="Before you message" />
      <LandOnHash />
    </PageTransition>
  );
}
