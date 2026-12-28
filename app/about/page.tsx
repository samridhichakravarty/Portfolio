import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { PageHero } from "@/components/ui/PageHero";
import { Part } from "@/components/ui/Part";
import { STRENGTHS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { profilePageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TERM_LINES } from "@/lib/terms";

export const metadata: Metadata = pageMeta({
  title: "About Samridhi Chakravarty (Sam), Freelance Developer",
  absolute: true,
  description:
    "Samridhi Chakravarty is a freelance web developer and SEO manager based in India, working with clients anywhere. AI Product & Support Engineer at Atlass Partners.",
  path: "/about",
});

const BADGES = ["!bg-blush", "!bg-sky-soft", "!bg-butter", "!bg-lilac", "!bg-surface", "!bg-blush"];

const JUMPS: Jump[] = [
  { id: "story", label: "My story" },
  { id: "together", label: "Working together" },
  { id: "strengths", label: "Strengths" },
  { id: "faq", label: "Questions" },
];

export default function About() {
  return (
    <PageTransition>
      <JsonLd data={profilePageLd("/about")} />
      <PageHero
        tone="blush"
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About me"
        title={
          <>
            I&apos;m Samridhi <span className="hl">Chakravarty.</span>
          </>
        }
        lead={`Call me ${SITE.nickname}. I turn messy problems into web products. I'm a freelance web developer and SEO manager based in ${SITE.base}, an AI Product & Support Engineer at Atlass Partners, and I work with clients anywhere.`}
        media={
          <figure className="portrait-mount mx-auto w-full max-w-[22rem]">
            <Image
              src={SITE.photo}
              alt="Samridhi Chakravarty (Sam), freelance web developer, in a white blazer"
              width={1086}
              height={1448}
              preload
              sizes="(min-width: 1024px) 22rem, 90vw"
              className="h-auto w-full rounded-field"
            />
          </figure>
        }
      >
        <Link href="/experience" className="btn btn-pink">
          My experience
        </Link>
        <Link href="/resume" className="btn btn-line">
          Résumé
        </Link>
      </PageHero>

      <JumpBar items={JUMPS} />

      <Part id="story" tint="sky" title="How I got here">
        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="card prose max-w-none p-6 md:p-9">
            <p>I like taking one problem from the first conversation all the way to the search results, and that is what I do for the people who hire me.</p>
            <p>
              I started by writing web content at HRanker, from April 2024 to September 2025, and in 2025 I spent two months at ScaleneWorks building web applications
              and wiring them to MySQL databases. In May 2026 I joined Atlass Partners as a trainee Forward Deployment Engineer, working out what clients need,
              building features and looking after company websites. Since August 2026 I&apos;ve been an AI Product &amp; Support Engineer there.
            </p>
            <p>
              As a freelancer, for more than a year, I&apos;ve been building websites and SaaS applications, writing blog articles from sources you can open and
              managing SEO.
            </p>
            <p>I&apos;m also studying Computer Science Engineering (AI and Data Science) at Poornima University.</p>
          </div>
          <Collectible art="daisy" size={96} className="justify-self-center max-lg:!w-16" />
        </div>
      </Part>

      <Part id="together" tint="butter" title="What working with me looks like">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TERM_LINES.map((t, i) => (
            <li key={t.label} className={`card rise p-6 ${BADGES[i % BADGES.length]}`}>
              <p className="font-bold">{t.label}</p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight">{t.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted">
          The full path from first call to launch is on the{" "}
          <Link href="/process" className="link">
            process page
          </Link>
          .
        </p>
      </Part>

      <Part id="strengths" tint="lilac" title="What I bring along">
        <ul className="flex flex-wrap gap-4">
          {STRENGTHS.map((s, i) => (
            <li key={s} className={`sticky-note rise px-7 py-5 font-display text-2xl font-bold ${i % 2 ? "!-rotate-1" : ""}`}>
              {s}
            </li>
          ))}
        </ul>
        <Link href="/skills" className="btn btn-line mt-10">
          Take the eye test with my skills
        </Link>
      </Part>

      <Faq items={faqsFor("/about")} title="About working with me" />
      <CtaBand />
    </PageTransition>
  );
}
