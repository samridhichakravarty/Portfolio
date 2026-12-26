import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EyeChart } from "@/components/EyeChart";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { SKILLS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Skills: SEO, Next.js, React, Node.js and AI",
  description: "Skills of freelance developer Samridhi Chakravarty: technical SEO, React, Next.js, Node.js, TypeScript, MongoDB, MySQL, Supabase and AI APIs.",
  path: "/skills",
});

// Where each row of the chart is put to work.
const SERVICE_FOR: Record<string, string> = {
  SEO: "/services/seo-management",
  "Front end": "/services/websites",
  "Back end": "/services/saas",
  Languages: "/services/websites",
  Data: "/services/saas",
  AI: "/services/ai-integration",
  Tools: "/process",
};

const SIZES = ["clamp(2.4rem,6vw,5rem)", "clamp(2rem,4.6vw,3.8rem)", "clamp(1.7rem,3.6vw,3rem)", "clamp(1.45rem,2.9vw,2.4rem)", "clamp(1.25rem,2.3vw,1.9rem)", "clamp(1.12rem,1.9vw,1.55rem)", "clamp(1rem,1.5vw,1.25rem)"];

export default function Skills() {
  return (
    <PageTransition>
      <PageHero
        tone="lilac"
        sticker="smile"
        crumbs={[{ name: "Skills", path: "/skills" }]}
        eyebrow="Skills, as an eye test"
        title={
          <>
            Can you read the <span className="hl">bottom line?</span>
          </>
        }
        lead="The tools I use, from the biggest to the smallest print. Each row links to the service where I use it."
      />

      <section className="section !pt-14">
        <div className="wrap max-w-[62rem]">
          <EyeChart>
            <ol className="rim rounded-[30px] px-5 py-8 md:px-12 md:py-12">
              {SKILLS.map((row, i) => (
                <li key={row.group} className="eye-row border-b-2 border-dashed border-ink/20 py-6 text-center last:border-0" style={{ "--row": i } as React.CSSProperties}>
                  <h2 className="!text-base !tracking-normal text-pink-deep">
                    <Link href={SERVICE_FOR[row.group]} className="hover:underline">
                      {row.group}
                    </Link>
                  </h2>
                  <p className="mt-3 flex flex-wrap justify-center gap-x-[0.7em] gap-y-1 font-display font-bold leading-tight tracking-tight" style={{ fontSize: SIZES[i] }}>
                    {row.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </p>
                </li>
              ))}
            </ol>
          </EyeChart>
        </div>
      </section>

      <Faq items={faqsFor("/skills")} title="About these skills" />
      <CtaBand />
    </PageTransition>
  );
}
