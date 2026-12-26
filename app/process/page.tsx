import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { PageHero } from "@/components/ui/PageHero";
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

      <section className="section !pt-14">
        <div className="wrap">
          <Steps />
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section focus-in">What I need from you</h2>
            <ul className="mt-8 space-y-3">
              {NEEDS.map((n) => (
                <li key={n} className="card rise p-5">
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-section focus-in">The terms</h2>
            <dl className="rim unroll mt-8 rounded-[30px] p-7 md:p-9">
              {TERM_LINES.map((t) => (
                <div key={t.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b-2 border-dashed border-ink/20 py-4 last:border-0">
                  <dt className="font-medium text-muted">{t.label}</dt>
                  <dd className="font-display text-xl font-bold">{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Faq items={faqsFor("/process")} title="How it works, in detail" />
      <CtaBand />
    </PageTransition>
  );
}
