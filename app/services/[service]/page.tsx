import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import { PostCard } from "@/components/blog/PostCard";
import { Faq } from "@/components/Faq";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { HouseArt } from "@/components/scenes/art/HouseArt";
import { BuildScene } from "@/components/scenes/BuildScene";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { Check } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/work/ProjectCard";
import { POSTS } from "@/lib/blog";
import { PROJECTS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { serviceLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SERVICES, serviceBySlug, type ServiceSlug } from "@/lib/services";

// Pages with a picture that builds itself as the list scrolls past.
const SCENES: Partial<Record<ServiceSlug, ReactNode>> = { websites: <HouseArt /> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.slug }));

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).service);
  if (!service) return {};
  return pageMeta({ title: service.seoTitle, description: service.description, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = serviceBySlug((await params).service);
  if (!service) notFound();

  const projects = PROJECTS.filter((p) => p.services.includes(service.slug));
  const posts = POSTS.filter((p) => p.service === service.slug).slice(0, 3);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <PageTransition>
      <JsonLd data={serviceLd(service)} />
      <PageHero
        tone="sky"
        sticker="sparkle"
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        eyebrow={service.seoTitle}
        title={
          <ViewTransition name={`service-${service.slug}`} share="morph" default="none">
            <span className="block">{service.heading}</span>
          </ViewTransition>
        }
        lead={service.description}
      >
        <a href="#quote" className="btn btn-pink">
          Get a quote
        </a>
        <Link href="/contact#book" className="btn btn-line">
          Book a free call
        </Link>
      </PageHero>

      {SCENES[service.slug] ? (
        <>
          <BuildScene title="What you get" items={service.deliverables} art={SCENES[service.slug]} />
          <section className="section !pt-0" aria-labelledby="fit-title">
            <div className="wrap">
              <h2 id="fit-title" className="h-section focus-in">
                Good fit if
              </h2>
              <ul className="fit-notes">
                {service.fit.map((f) => (
                  <li key={f} className="rise">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-muted">Not sure? The first call is free, and I&apos;ll tell you if this isn&apos;t what you need.</p>
            </div>
          </section>
        </>
      ) : (
        <section className="section">
          <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <h2 className="h-section focus-in">What you get</h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="card rise flex gap-3 p-5">
                    <span className="tick mt-0.5">
                      <Check />
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rim unroll self-start rounded-[30px] !bg-butter p-7 md:p-9 lg:sticky lg:top-28">
              <h2 className="text-3xl">Good fit if</h2>
              <ul className="mt-6 space-y-4">
                {service.fit.map((f) => (
                  <li key={f} className="border-b-2 border-dashed border-ink/20 pb-4 font-display text-xl font-bold leading-snug">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted">Not sure? The first call is free, and I&apos;ll tell you if this isn&apos;t what you need.</p>
            </div>
          </div>
        </section>
      )}

      {service.slug === "seo-management" && (
        <section className="section !pt-0" aria-labelledby="plans-title">
          <div className="wrap">
            <h2 id="plans-title" className="h-section focus-in">
              Two ways to hire me for SEO
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <article className="card rise !bg-blush p-7 md:p-9">
                <p className="eyebrow">Once</p>
                <h3 className="mt-4 text-3xl">One-off audit</h3>
                <p className="mt-3 text-muted">
                  A full check of crawling, indexing, speed, structured data, on-page basics and local listings. You get the findings in writing with the fixes in
                  order of priority. I can make the fixes or hand the list to your developer.
                </p>
              </article>
              <article className="rim rise rounded-[24px] !bg-sky-soft p-7 md:p-9">
                <p className="eyebrow">Every month</p>
                <h3 className="mt-4 text-3xl">Ongoing SEO management</h3>
                <p className="mt-3 text-muted">
                  Technical and on-page fixes, sourced content, Search Console and Google Business Profile looked after, and a regular report on what changed and
                  what moved. The schedule is written into your quote.
                </p>
              </article>
            </div>
            <p className="mt-6 max-w-3xl text-muted">
              No one can promise a number one spot on Google, and I won&apos;t. What I promise is the work, the reasoning behind it and an honest report.
            </p>
          </div>
        </section>
      )}

      <section className="section !pt-0">
        <div className="wrap">
          <h2 className="h-section focus-in mb-10">How it runs</h2>
          <Steps />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section !pt-0" aria-labelledby="related-work">
          <div className="wrap">
            <h2 id="related-work" className="h-section focus-in">
              Related work
            </h2>
            <div className="mt-10 space-y-8">
              {projects.slice(0, 2).map((p, i) => (
                <ProjectCard key={p.slug} project={p} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section !pt-0" aria-labelledby="related-posts">
          <div className="wrap">
            <h2 id="related-posts" className="h-section focus-in">
              Read before you decide
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Faq items={faqsFor(`/services/${service.slug}`)} title={<>Questions about {service.name}</>} />

      <section id="quote" className="section !pt-0" aria-labelledby="quote-title">
        <div className="wrap">
          <h2 id="quote-title" className="h-section focus-in">
            Get a quote
          </h2>
          <p className="lead mt-4">Already set to {service.name}. Add what you need and send it.</p>
          <div className="mt-10">
            <QuoteBuilder preselect={service.slug} canSend={Boolean(process.env.RESEND_API_KEY)} />
          </div>
        </div>
      </section>

      <nav aria-label="Other services" className="section !pt-0">
        <div className="wrap">
          <h2 className="eyebrow">Other services</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card card-lift block h-full p-5">
                  <span className="font-display text-xl font-bold">{s.name}</span>
                  <span className="mt-2 block text-sm text-muted">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </PageTransition>
  );
}
