import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "@/components/ui/Icons";
import { FREELANCE } from "@/lib/data";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Journey } from "@/components/Journey";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description: "Work experience of Samridhi Chakravarty: AI Product & Support Engineer at Atlass Partners, earlier a web content writer and intern, plus freelance work.",
  path: "/experience",
});

export default function Experience() {
  return (
    <PageTransition>
      <PageHero
        tone="sky"
        sticker="bolt"
        crumbs={[{ name: "Experience", path: "/experience" }]}
        eyebrow="Experience"
        title={
          <>
            Where the work <span className="hl">happens.</span>
          </>
        }
        lead="Two roles at Atlass Partners and internships at ScaleneWorks and HRanker. My freelance work has its own section below."
      >
        <Link href="/resume" className="btn btn-pink">
          Résumé
        </Link>
        <Link href="/work" className="btn btn-line">
          Projects
        </Link>
      </PageHero>
      <section className="section">
        <div className="wrap max-w-[60rem]">
          <Journey />
        </div>
      </section>
      <section className="section !pt-0" aria-labelledby="freelance-title">
        <div className="wrap max-w-[60rem]">
          <div className="rim rounded-[36px] !bg-butter p-7 md:p-10">
            <p className="eyebrow">Freelance, {FREELANCE.dates}</p>
            <h2 id="freelance-title" className="h-section mt-2">
              Freelance work
            </h2>
            <p className="lead mt-4">{FREELANCE.summary} Client names are kept private.</p>
            <ul className="mt-6 space-y-3">
              {FREELANCE.did.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="tick">
                    <Check />
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <Link href="/experience/freelance" className="btn btn-pink mt-8">
              More about my freelance work
            </Link>
          </div>
        </div>
      </section>
      <Faq items={faqsFor("/experience")} title="About my experience" />
      <CtaBand />
    </PageTransition>
  );
}
