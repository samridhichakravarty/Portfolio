import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { PageTransition } from "@/components/site/PageTransition";
import { CallButton } from "@/components/ui/CallButton";
import { GitHub, LinkedIn, Mail, WhatsApp } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE, mailLink, waLink } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact: Email, WhatsApp, Call or Book",
  description: "Contact Samridhi Chakravarty, freelance web developer and SEO manager, by email, WhatsApp, phone or a free booked call, wherever you are.",
  path: "/contact",
});

const hello = "Hi Samridhi, I'd like to talk about a project.";

export default function Contact() {
  const ways = [
    {
      name: "Email",
      tone: "!bg-blush",
      // A long address may only wrap at the @, never in the middle of a word.
      text: (
        <>
          {SITE.email.split("@")[0]}
          <wbr />@{SITE.email.split("@")[1]}
        </>
      ),
      note: "Best for details, files and longer briefs.",
      action: (
        <a href={mailLink("Project enquiry", `${hello}\n\n`)} className="btn btn-pink" data-burst>
          <Mail /> Write an email
        </a>
      ),
    },
    {
      name: "WhatsApp",
      tone: "!bg-sky-soft",
      text: "Quick questions and voice notes",
      note: "Opens a chat with a first line already written.",
      action: (
        <a href={waLink(hello)} target="_blank" rel="noopener noreferrer" className="btn btn-line" data-burst>
          <WhatsApp /> Message me
        </a>
      ),
    },
    {
      name: "Phone",
      tone: "!bg-butter",
      text: "Prefer to talk?",
      note: SITE.callHours ? `Call hours: ${SITE.callHours}.` : "Dials on a phone. On a computer it copies the number for you.",
      action: <CallButton label="Call me" />,
    },
  ];

  return (
    <PageTransition>
      <PageHero
        tone="sky"
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow={`Based in ${SITE.base}, working everywhere`}
        title={
          <>
            Say <span className="hl">hello!</span>
          </>
        }
        lead="Pick whatever is easiest for you. Tell me what you're building, who it is for and when you need it."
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
        <Link href="/quote" className="btn btn-line">
          Write a brief first
        </Link>
      </PageHero>

      <section className="section !pt-14">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          {ways.map((w) => (
            <article key={w.name} className={`card rise flex flex-col items-start gap-3 p-7 ${w.tone}`}>
              <p className="eyebrow">{w.name}</p>
              <h2 className="max-w-full break-words text-[1.3rem] xl:text-2xl">{w.text}</h2>
              <p className="flex-1 text-muted">{w.note}</p>
              {w.action}
            </article>
          ))}
        </div>

        <div id="book" className="wrap mt-10">
          <div className="rim unroll relative grid gap-8 rounded-[30px] p-7 md:grid-cols-[1.3fr_1fr] md:items-center md:p-12">
            <div>
              <p className="eyebrow">Free first call</p>
              <h2 className="h-section mt-4">Book a time to talk</h2>
              <p className="lead mt-4">We talk through what you need and who it is for. It&apos;s free, and there&apos;s no obligation to go ahead.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <BookCall label="Pick a time" />
              <Collectible art="heart" size={72} />
            </div>
          </div>
        </div>

        <div className="wrap mt-10 grid gap-6 md:grid-cols-2">
          <div className="card p-7">
            <h2 className="text-2xl">What to include</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-pink">
              <li>What you need: website, app, blog writing, AI feature or SEO</li>
              <li>Who it is for and what they should be able to do</li>
              <li>Your current website, if you have one</li>
              <li>When you need it</li>
            </ul>
          </div>
          <div className="card !bg-lilac p-7">
            <h2 className="text-2xl">Find me elsewhere</h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer me" className="btn btn-line w-full">
                  <LinkedIn /> LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer me" className="btn btn-line w-full">
                  <GitHub /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Faq items={faqsFor("/contact")} title="Before you message" />
    </PageTransition>
  );
}
