import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqList, stripCitations } from "@/components/Faq";
import { BookArt } from "@/components/scenes/art/BookArt";
import { BricksArt } from "@/components/scenes/art/BricksArt";
import { HouseArt } from "@/components/scenes/art/HouseArt";
import { RobotArt } from "@/components/scenes/art/RobotArt";
import { SearchArt } from "@/components/scenes/art/SearchArt";
import { BuildScene } from "@/components/scenes/BuildScene";
import { ShopStreet } from "@/components/scenes/ShopStreet";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { LandOnHash } from "@/components/ui/LandOnHash";
import { PageHero } from "@/components/ui/PageHero";
import { Part, type Tint } from "@/components/ui/Part";
import { POSTS } from "@/lib/blog";
import { faqsFor } from "@/lib/faqs";
import { catalogLd, faqLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SERVICES, serviceHref, type Service, type ServiceSlug } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "Freelance Services: Websites, SaaS, Blogs, AI & SEO",
  description: "Hire a freelance developer for websites, SaaS apps, source-backed blogs, AI features or SEO management, wherever you are. Free first call.",
  path: "/services",
});

// Each section wears its shop's colour and builds its shop's picture as its list scrolls past.
const LOOK: Record<ServiceSlug, { tint: Tint; art: ReactNode; ask: string }> = {
  websites: { tint: "blush", art: <HouseArt />, ask: "a website" },
  saas: { tint: "sky", art: <BricksArt />, ask: "a SaaS app" },
  "blog-writing": { tint: "butter", art: <BookArt />, ask: "blog writing" },
  "ai-integration": { tint: "lilac", art: <RobotArt />, ask: "AI features" },
  "seo-management": { tint: "mint", art: <SearchArt />, ask: "SEO" },
};

const JUMPS: Jump[] = [...SERVICES.map((s) => ({ id: s.slug, label: s.short })), { id: "how", label: "How it runs" }, { id: "faq", label: "Questions" }];

const faqsOf = (service: Service) => faqsFor(serviceHref(service.slug));

function SeoWays() {
  return (
    <>
      <h3 className="mt-14 text-2xl">Two ways to hire me for SEO</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <article className="card rise p-7">
          <p className="eyebrow">Once</p>
          <h4 className="mt-3 text-2xl">One-off audit</h4>
          <p className="mt-3 text-muted">
            A full check of crawling, indexing, speed, structured data, on-page basics and local listings. You get the findings in writing with the fixes in order of
            priority. I can make the fixes or hand the list to your developer.
          </p>
        </article>
        <article className="card rise p-7">
          <p className="eyebrow">Every month</p>
          <h4 className="mt-3 text-2xl">Ongoing SEO management</h4>
          <p className="mt-3 text-muted">
            Technical and on-page fixes, sourced content, Search Console and Google Business Profile looked after, and a regular report on what changed and what
            moved. The schedule is written into your quote.
          </p>
        </article>
      </div>
      <p className="mt-6 max-w-3xl text-muted">
        No one can promise a number one spot on Google, and I won&apos;t. What I promise is the work, the reasoning behind it and an honest report.
      </p>
    </>
  );
}

function ServiceSection({ service }: { service: Service }) {
  const { tint, art, ask } = LOOK[service.slug];
  const posts = POSTS.filter((p) => p.service === service.slug).slice(0, 3);

  return (
    <Part id={service.slug} tint={tint} eyebrow={service.name} title={service.heading} intro={service.description}>
      <div className="flex flex-wrap gap-3">
        <Link href={`/contact?about=${service.slug}#note`} className="btn btn-pink">
          Ask about {ask}
        </Link>
        <Link href="/contact#book" className="btn btn-line">
          Book a free call
        </Link>
      </div>

      <BuildScene id={`${service.slug}-gets`} title="What you get" items={service.deliverables} art={art} />

      <h3 className="mt-12 text-2xl">Good fit if</h3>
      <ul className="fit-notes">
        {service.fit.map((f) => (
          <li key={f} className="rise">
            {f}
          </li>
        ))}
      </ul>

      {service.slug === "seo-management" && <SeoWays />}

      {posts.length > 0 && (
        <>
          <h3 className="mt-14 text-2xl">Read before you decide</h3>
          <ul className="mt-4 space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="link">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <details className="fold mt-12">
        <summary>Ten questions about {service.short}</summary>
        <FaqList items={faqsOf(service)} group={`faq-${service.slug}`} />
      </details>
    </Part>
  );
}

export default function Services() {
  const general = faqsFor("/services");

  return (
    <PageTransition>
      {/* one list for search engines: the page's own ten and each service's ten */}
      <JsonLd data={[catalogLd(), faqLd(stripCitations([...general, ...SERVICES.flatMap(faqsOf)]))]} />
      <PageHero
        tone="blush"
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title={
          <>
            Build it, write it, get it <span className="hl">found.</span>
          </>
        }
        lead="Five services from one person. Take one, or combine them into one quote."
        media={
          <div className="rim unroll overflow-clip rounded-card">
            <Image
              src="/media/studio.webp"
              alt="Samridhi in pink glasses in front of a miniature studio of people at desks"
              width={1280}
              height={720}
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        }
      >
        <Link href="/contact#note" className="btn btn-pink">
          Get a quote
        </Link>
      </PageHero>

      <section className="section" aria-label="The five services">
        <ShopStreet />
      </section>

      <JumpBar items={JUMPS} />

      {SERVICES.map((service) => (
        <ServiceSection key={service.slug} service={service} />
      ))}

      <Part id="how" tint="sky" title="How a project runs">
        <Steps />
      </Part>

      <Faq items={general} title="About hiring me" ld={false} />
      <CtaBand />
      <LandOnHash />
    </PageTransition>
  );
}
