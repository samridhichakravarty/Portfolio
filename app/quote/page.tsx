import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { PageTransition } from "@/components/site/PageTransition";
import { Steps } from "@/components/Steps";
import { PageHero } from "@/components/ui/PageHero";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Get a Quote: Website, SaaS, SEO or Blog Work",
  description: "Write your project brief in a minute and send it on WhatsApp or email, or book a free first call. You get a written quote made for your project.",
  path: "/quote",
});

export default function Quote() {
  return (
    <PageTransition>
      <PageHero
        tone="lilac"
        crumbs={[{ name: "Get a quote", path: "/quote" }]}
        eyebrow="Free first call, written quote"
        title={
          <>
            Tell me your <span className="hl">idea!</span>
          </>
        }
        lead="Choose what you need and your note writes itself, ready to send on WhatsApp or email, or to bring to a free call."
        sticker="smile"
      />
      <section className="section !pt-14">
        <div className="wrap">
          <QuoteBuilder />
        </div>
      </section>
      <section className="section !pt-0">
        <div className="wrap">
          <h2 className="h-section focus-in mb-10">What happens after you send it</h2>
          <Steps />
        </div>
      </section>
      <Faq items={faqsFor("/quote")} title="About quotes and booking" />
    </PageTransition>
  );
}
