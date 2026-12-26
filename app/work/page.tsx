import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/work/ProjectCard";
import { BRANDS } from "@/lib/brands";
import { PROJECTS } from "@/lib/data";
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
      {BRANDS.length > 0 && (
        <section className="section !pt-0" aria-labelledby="brands-title">
          <div className="wrap">
            <div className="relative">
              <h2 id="brands-title" className="h-section focus-in">
                Brands I&apos;ve worked with
              </h2>
              <Collectible art="burst" size={76} className="!absolute right-0 top-0 max-sm:!w-14" />
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BRANDS.map((b, i) => (
                <li key={b.name} className={`card rise p-6 ${i % 2 ? "!bg-sky-soft" : "!bg-butter"}`}>
                  <p className="font-display text-2xl font-bold">{b.name}</p>
                  <p className="mt-1 text-muted">{b.did}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Faq items={faqsFor("/work")} title="About the work" />
      <CtaBand title="Want something like this?" />
    </PageTransition>
  );
}
