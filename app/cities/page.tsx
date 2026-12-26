import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { CITIES, COUNTRIES, REGIONS, placeHref } from "@/lib/places";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cities and Countries I Work With",
  description: "Samridhi Chakravarty builds websites, SaaS apps and SEO for clients worldwide. Find your city or country and see the hours we share.",
  path: "/cities",
});

const CARDS = ["!bg-blush", "!bg-butter", "!bg-lilac", "!bg-sky-soft"];

export default function Cities() {
  return (
    <PageTransition>
      <PageHero
        tone="sky"
        sticker="heart"
        crumbs={[{ name: "Cities", path: "/cities" }]}
        eyebrow={`${CITIES.length} cities and ${COUNTRIES.length} countries`}
        title={
          <>
            Wherever you are, <span className="hl">hello!</span>
          </>
        }
        lead="I work remotely with clients anywhere. These pages show the hours we share, what businesses there often need and the privacy and accessibility rules to know."
      />

      <section className="section !pt-14">
        <div className="wrap">
          <h2 className="h-section focus-in">Countries</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link href={placeHref(c)} className="btn btn-line">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {REGIONS.map((region, i) => (
              <section key={region} className={`card rise p-7 md:p-9 ${CARDS[i % CARDS.length]}`} aria-labelledby={`region-${i}`}>
                <h2 id={`region-${i}`} className="text-3xl">
                  {region}
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {CITIES.filter((c) => c.region === region).map((c) => (
                    <li key={c.slug}>
                      <Link href={placeHref(c)} className="chip">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-10 text-muted">
            Don&apos;t see your city? It doesn&apos;t matter at all.{" "}
            <Link href="/contact" className="link">
              Say hello
            </Link>{" "}
            from wherever you are.
          </p>
        </div>
      </section>

      <Faq items={faqsFor("/cities")} title="About working from afar" />
      <CtaBand />
    </PageTransition>
  );
}
