import type { Metadata } from "next";
import { BlogShelf } from "@/components/blog/BlogShelf";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { Cloud, Defs } from "@/components/world/art";
import { POSTS } from "@/lib/blog";
import { newest, summarise } from "@/lib/blog/helpers";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Blog: SEO, Web and AI Guides With Sources",
  description: "Articles on SEO, speed, security, accessibility, privacy and AI for small businesses and founders. Every claim links to its source.",
  path: "/blog",
});

export default function Blog() {
  return (
    <PageTransition>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          url: `${SITE.url}/blog`,
          name: `${SITE.name}'s blog`,
          blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
      <Defs />
      <header className="read-hero">
        <Cloud className="c1" />
        <Cloud className="c2" />
        <div className="wrap relative">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
          <h1>The reading room</h1>
          <p>Plain-English guides on search, speed, security, privacy and AI. Sentences that state a fact link to where it came from, so you can check for yourself.</p>
          <a href="/blog/feed.xml" className="toy toy-white">
            Follow by RSS
          </a>
        </div>
      </header>

      <section className="shelf-room" aria-label={`${POSTS.length} articles`}>
        <BlogShelf posts={newest(POSTS).map(summarise)} />
      </section>

      <Faq items={faqsFor("/blog")} title="How these articles are made" />
      <CtaBand title="Want articles like these on your site?" text="I write source-backed posts for businesses. Tell me your topics and audience." />
    </PageTransition>
  );
}
