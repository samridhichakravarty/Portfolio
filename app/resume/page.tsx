import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { PrintButton } from "@/components/PrintButton";
import { PageTransition } from "@/components/site/PageTransition";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { EDUCATION, FREELANCE, PROJECTS, ROLES, SKILLS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Résumé",
  description: "Résumé of Samridhi Chakravarty: freelance web developer and SEO manager, AI Product & Support Engineer at Atlass Partners.",
  path: "/resume",
});

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-9 border-t-2 border-ink/20 pt-6">
    <h2 className="text-lg text-pink-deep">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

export default function Resume() {
  return (
    <PageTransition>
      <div className="wrap max-w-[52rem] pt-28 md:pt-32">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ name: "Résumé", path: "/resume" }]} />
          <PrintButton />
        </div>

        <article className="card print-ink mt-8 p-6 md:p-12">
          <header className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-[30rem]">
              <h1 className="text-4xl md:text-5xl">{SITE.name}</h1>
              <p className="mt-3 text-lg text-muted">Freelance web developer &amp; SEO manager. AI Product &amp; Support Engineer at Atlass Partners.</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <span>{SITE.base}</span>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer me">
                  LinkedIn
                </a>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer me">
                  github.com/samridhichakravarty
                </a>
              </p>
            </div>
            <Image
              src={SITE.photo}
              alt="Samridhi Chakravarty"
              width={1086}
              height={1448}
              preload
              sizes="8rem"
              className="h-auto w-28 rounded-2xl shadow-[0_6px_0_#d8cdf3] md:w-32"
            />
          </header>

          <Section title="Summary">
            <p>
              More than a year of freelance work building websites and SaaS applications, writing source-backed content and managing SEO, alongside product and support
              work at Atlass Partners.
            </p>
          </Section>

          <Section title="Freelance work">
            <p className="text-sm text-dim">
              <Link href="/experience/freelance">{FREELANCE.dates}</Link> · {FREELANCE.place}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {FREELANCE.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Section>

          <Section title="Experience">
            <ul className="space-y-6">
              {ROLES.map((r) => (
                <li key={r.slug}>
                  <h3 className="text-xl">
                    <Link href={`/experience/${r.slug}`}>
                      {r.title}, {r.org}
                    </Link>
                  </h3>
                  <p className="text-sm text-dim">
                    {r.dates} · {r.place}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {r.did.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Projects">
            <ul className="space-y-4">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <h3 className="text-xl">
                    <Link href={`/work/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.summary}</p>
                  <p className="text-sm text-dim">{p.stack.join(", ")}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Skills">
            <dl className="space-y-2">
              {SKILLS.map((s) => (
                <div key={s.group} className="grid gap-1 sm:grid-cols-[7rem_1fr]">
                  <dt className="font-bold">{s.group}</dt>
                  <dd>{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Education">
            {EDUCATION.map((e) => (
              <p key={e.school}>
                {e.course}, {e.school} ({e.dates})
              </p>
            ))}
          </Section>
        </article>
      </div>

      <div className="no-print">
        <Faq items={faqsFor("/resume")} title="About this résumé" />
      </div>
    </PageTransition>
  );
}
