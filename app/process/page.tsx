import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { Check } from "@/components/ui/Icons";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { PageHero } from "@/components/ui/PageHero";
import { Part } from "@/components/ui/Part";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { TERM_LINES } from "@/lib/terms";

export const metadata: Metadata = pageMeta({
  title: "Process and Terms",
  description: "How a freelance project runs from free call to launch: written quote, 50/50 payment, weekly previews, handover and what you own.",
  path: "/process",
});

const NEEDS = [
  "What your business does and who your customers are",
  "Text, images and logos you already have",
  "Access to your domain and hosting, or we set them up together",
  "One person who can answer questions and approve previews",
  "For SEO work, a user invite to Search Console and your Business Profile, never your password",
];

const JUMPS: Jump[] = [
  { id: "steps", label: "Six steps" },
  { id: "needs", label: "What I need" },
  { id: "terms", label: "Terms" },
  { id: "faq", label: "Questions" },
];

export default function Process() {
  return (
    <PageTransition>
      <PageHero
        tone="butter"
        sticker="sparkle"
        crumbs={[{ name: "Process", path: "/process" }]}
        eyebrow="From hello to handover"
        title={
          <>
            No surprises, <span className="hl">on purpose.</span>
          </>
        }
        lead="Six steps, the same every time. You always know what happens next and what it needs from you."
      >
        <Link href="/contact#note" className="btn btn-pink">
          Start with a quote
        </Link>
      </PageHero>

      <JumpBar items={JUMPS} />

      <Part id="steps" tint="sky" title="The six steps">
        <Steps />
      </Part>

      <Part id="needs" tint="blush" title="What I need from you">
        <ul className="grid gap-4 md:grid-cols-2">
          {NEEDS.map((n) => (
            <li key={n} className="card rise flex gap-3 p-5">
              <span className="tick">
                <Check />
              </span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </Part>

      <Part id="terms" tint="lilac" title="The terms" intro="The same for every project, and written into your quote.">
        <dl className="rim unroll max-w-3xl rounded-card p-7 md:p-9">
          {TERM_LINES.map((t) => (
            <div key={t.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b-2 border-dashed border-ink/20 py-4 last:border-0">
              <dt className="font-medium text-muted">{t.label}</dt>
              <dd className="font-display text-xl font-bold">{t.value}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Faq items={faqsFor("/process")} title="How it works, in detail" />
      <CtaBand />
    </PageTransition>
  );
}
