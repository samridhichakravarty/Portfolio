import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/work/ProjectCard";
import { FREELANCE, PROJECTS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Work: SaaS Platform and Real-Time Chat",
  description: "Projects by Samridhi Chakravarty: an enterprise web platform with calculators and AI drafting, and a real-time chat app with Socket.IO.",
  path: "/work",
});

export default function Work() {
  return (
    <PageTransition>
      <PageHero
        tone="butter"
        crumbs={[{ name: "Work", path: "/work" }]}
        eyebrow="Selected work"
        title={
          <>
            Look <span className="hl">closer.</span>
          </>
        }
        lead="Two products built end to end. Open one to see the problem, the features and how it was put together."
      />
      <section className="section">
        <div className="wrap space-y-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>
      <section className="section !pt-0" aria-labelledby="freelance-title">
        <div className="wrap">
          <div className="relative">
            <h2 id="freelance-title" className="h-section focus-in">
              Freelance work
            </h2>
            <p className="lead mt-3">What clients hire me to do. Their names stay private.</p>
            <Collectible art="burst" size={76} className="!absolute right-0 top-0 max-sm:!w-14" />
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FREELANCE.did.map((d, i) => (
              <li key={d} className={`card rise p-6 font-display text-xl leading-snug ${["!bg-butter", "!bg-sky-soft", "!bg-blush", "!bg-lilac"][i % 4]}`}>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Faq items={faqsFor("/work")} title="About the work" />
      <CtaBand title="Want something like this?" />
    </PageTransition>
  );
}
