import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Journey } from "@/components/Journey";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description: "Work experience of Samridhi Chakravarty: freelance developer and SEO manager, engineer at Atlass Partners and web development intern at ScaleneWorks.",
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
        lead="Freelance projects, two roles at Atlass Partners and an internship at ScaleneWorks. Open any role for the details."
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
      <Faq items={faqsFor("/experience")} title="About my experience" />
      <CtaBand />
    </PageTransition>
  );
}
