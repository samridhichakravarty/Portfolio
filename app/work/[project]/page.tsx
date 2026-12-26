import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Check, GitHub } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { DEMOS } from "@/components/work/Demos";
import { ProjectCard } from "@/components/work/ProjectCard";
import { PROJECTS, projectBySlug } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { serviceBySlug } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ project: p.slug }));

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).project);
  if (!project) return {};
  return pageMeta({ title: `${project.title}, a ${project.kind}`, description: project.summary, path: `/work/${project.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const project = projectBySlug((await params).project);
  if (!project) notFound();

  const Demo = DEMOS[project.slug];
  const next = PROJECTS.find((p) => p.slug !== project.slug);

  return (
    <PageTransition>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${SITE.url}/work/${project.slug}`,
          keywords: project.stack.join(", "),
          creator: { "@id": `${SITE.url}/#person` },
        }}
      />
      <PageHero
        tone="sky"
        sticker="bolt"
        crumbs={[
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ]}
        eyebrow={project.kind}
        title={project.title}
        lead={project.summary}
      >
        <Link href="/quote" className="btn btn-pink">
          Build something like it
        </Link>
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <GitHub /> Source code
          </a>
        )}
      </PageHero>

      <section className="section !pt-14">
        <div className="wrap">
          <figure className="rim overflow-clip rounded-[30px]">
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div className="aspect-[4/3] w-full md:aspect-[16/8]">
                <Demo />
              </div>
            </ViewTransition>
            <figcaption className="border-t-2 border-ink px-6 py-3 text-sm text-dim">
              An illustration of the interface, not a screenshot.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section focus-in">The problem</h2>
            <p className="lead mt-6">{project.problem}</p>
          </div>
          <div>
            <h2 className="h-section focus-in">What it does</h2>
            <ul className="mt-6 space-y-3">
              {project.features.map((f) => (
                <li key={f} className="rise flex items-center gap-3 border-b-2 border-dashed border-ink/20 pb-3 text-lg">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-pink">
                    <Check />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="build-title">
        <div className="wrap">
          <h2 id="build-title" className="h-section focus-in">
            How it&apos;s built
          </h2>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.build.map((b) => (
              <div key={b.part} className="card rise p-6">
                <dt className="font-bold text-pink-deep">{b.part}</dt>
                <dd className="mt-2 font-display text-2xl font-bold tracking-tight">{b.detail}</dd>
              </div>
            ))}
          </dl>
          {!project.repo && (
            <p className="mt-8 text-muted">
              The source code isn&apos;t public. If you want to see how a part works,{" "}
              <Link href="/contact#book" className="link">
                book a call
              </Link>{" "}
              and I&apos;ll walk you through it.
            </p>
          )}
          <p className="mt-3 text-muted">
            Services behind it:{" "}
            {project.services.map((slug, i) => (
              <span key={slug}>
                {i > 0 && ", "}
                <Link href={`/services/${slug}`} className="link">
                  {serviceBySlug(slug)!.name}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      {next && (
        <section className="section !pt-0" aria-labelledby="next-title">
          <div className="wrap">
            <h2 id="next-title" className="eyebrow mb-6">
              Next project
            </h2>
            <ProjectCard project={next} />
          </div>
        </section>
      )}

      <Faq items={faqsFor(`/work/${project.slug}`)} title="About this project" />
      <CtaBand />
    </PageTransition>
  );
}
