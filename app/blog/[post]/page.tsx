import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Article } from "@/components/blog/Article";
import { PostCard } from "@/components/blog/PostCard";
import { SourceRail } from "@/components/blog/SourceRail";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { POSTS, postBySlug } from "@/lib/blog";
import { formatDate, readingMinutes } from "@/lib/blog/helpers";
import { blogPostingLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { serviceBySlug, serviceHref } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ post: p.slug }));

type Props = { params: Promise<{ post: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = postBySlug((await params).post);
  if (!post) return {};
  const meta = pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}`, type: "article" });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, authors: [SITE.name] } };
}

export default async function PostPage({ params }: Props) {
  const post = postBySlug((await params).post);
  if (!post) notFound();

  const service = serviceBySlug(post.service)!;
  const others = [...POSTS.filter((p) => p.slug !== post.slug && p.service === post.service), ...POSTS.filter((p) => p.slug !== post.slug && p.service !== post.service)].slice(0, 3);

  return (
    <PageTransition>
      <JsonLd data={blogPostingLd(post)} />

      <header className="band tone-butter relative pb-20 pt-28 md:pt-32">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <p className="eyebrow mt-10">{post.topic}</p>
          <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
            <h1 className="h-page mt-5 max-w-[20ch]">{post.title}</h1>
          </ViewTransition>
          <p className="lead mt-6">{post.description}</p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-muted">
            <span>
              By{" "}
              <Link href="/about" className="link">
                {SITE.name}
              </Link>
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingMinutes(post)} min read</span>
            <span>
              {post.sources.length} {post.sources.length === 1 ? "source" : "sources"}
            </span>
          </p>
        </div>
      </header>

      <article className="section !pb-16 !pt-14">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <Article body={post.body} />

            <section aria-labelledby="sources-title" className="mt-16 max-w-[44rem] border-t-4 border-dotted border-pink/50 pt-8">
              <h2 id="sources-title" className="text-2xl">
                Sources
              </h2>
              <ol className="source-list mt-4 space-y-1">
                {post.sources.map((s) => (
                  <li key={s.id} id={`source-${s.id}`} className="grid grid-cols-[2.5rem_1fr] px-2 py-2.5">
                    <span className="font-display font-bold text-pink-deep">[{s.id}]</span>
                    <span>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                        {s.title}
                      </a>
                      <span className="block text-sm text-dim">
                        {s.publisher}. Read on {formatDate(post.accessed)}.
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-dim">
                Spotted a mistake or an outdated fact?{" "}
                <Link href="/contact" className="link">
                  Tell me
                </Link>{" "}
                and I&apos;ll check it against the source.
              </p>
            </section>

            <div className="card !bg-sky-soft mt-10 flex max-w-[44rem] flex-wrap items-center justify-between gap-4 p-6">
              <p className="font-display text-xl font-bold">Need help with this? {service.name} is a service I offer.</p>
              <Link href={serviceHref(service.slug)} className="btn btn-pink">
                See {service.name}
              </Link>
            </div>
          </div>
          <SourceRail sources={post.sources} />
        </div>
      </article>

      <Faq items={post.faqs} title="Questions about this topic" />

      <section className="section !pt-0" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="h-section focus-in">
            Keep reading
          </h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {others.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageTransition>
  );
}
