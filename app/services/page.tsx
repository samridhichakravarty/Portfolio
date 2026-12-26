import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ServiceRows } from "@/components/ServiceRows";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { catalogLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Freelance Services: Websites, SaaS, Blogs, AI & SEO",
  description: "Hire a freelance developer for websites, SaaS apps, source-backed blogs, AI features or SEO management, wherever you are. Free first call.",
  path: "/services",
});

export default function Services() {
  return (
    <PageTransition>
      <JsonLd data={catalogLd()} />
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
          <div className="rim unroll overflow-clip rounded-[30px]">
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

      <section className="section">
        <div className="wrap">
          <ServiceRows heading="h2" />
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <h2 className="h-section focus-in mb-10">How a project runs</h2>
          <Steps />
        </div>
      </section>

      <Faq items={faqsFor("/services")} title="About hiring me" />
      <CtaBand />
    </PageTransition>
  );
}
