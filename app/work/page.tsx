import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Collectible } from "@/components/fun/StickerBook";
import { PageTransition } from "@/components/site/PageTransition";
import { Check } from "@/components/ui/Icons";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { PageHero } from "@/components/ui/PageHero";
import { Part } from "@/components/ui/Part";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { SERVICES, serviceHref } from "@/lib/services";
import { TERM_LINES } from "@/lib/terms";

export const metadata: Metadata = pageMeta({
  title: "Freelance Work, Kept Private",
  description: "What I take on as a freelancer: websites, SaaS apps, sourced blogs, AI features and SEO. Client names and their projects stay private.",
  path: "/work",
});

// The kinds of business the work suits, and what each usually needs from a website.
const SUITS = [
  { who: "Clinics", need: "Appointment and enquiry forms, opening hours and service pages written plainly." },
  { who: "Shops", need: "A site that shows what you sell, where you are and when you are open." },
  { who: "Cafés and restaurants", need: "A menu that reads well on a phone, bookings and your Google Business Profile." },
  { who: "Startups", need: "A first version of your product, or a launch page that explains it." },
  { who: "Creators and coaches", need: "A home for what you offer, with booking and articles that bring people in." },
  { who: "Schools and classes", need: "Admission enquiries, timings and news that your team can update." },
];

const PROMISES = [
  "I don't publish client names, screenshots or results.",
  "I'll sign an NDA if you ask.",
  "I ask only for the access the work needs, and you can take it back at any time.",
  "What you send me is used for your project and nothing else.",
];

const JUMPS: Jump[] = [
  { id: "take-on", label: "What I take on" },
  { id: "suits", label: "Who it suits" },
  { id: "terms", label: "Terms" },
  { id: "private", label: "Privacy" },
  { id: "faq", label: "Questions" },
];

export default function Work() {
  return (
    <PageTransition>
      <PageHero
        tone="butter"
        crumbs={[{ name: "Work", path: "/work" }]}
        eyebrow="Freelance work"
        title={
          <>
            Good work, <span className="hl">kept private.</span>
          </>
        }
        lead="What I take on, who it suits and how it runs. I don't publish client names or projects, so here is the work itself."
      >
        <Link href="/contact#note" className="btn btn-pink">
          Get a quote
        </Link>
      </PageHero>

      <JumpBar items={JUMPS} />

      <Part id="take-on" tint="blush" title="What I take on" intro="Five services from one person. Each has its own section on the services page.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug} className="card card-lift rise relative flex flex-col p-6">
              <h3 className="text-2xl">
                <Link href={serviceHref(s.slug)} className="after:absolute after:inset-0">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-muted">{s.summary}</p>
              <p aria-hidden className="mt-4 text-sm font-bold underline decoration-pink decoration-2 underline-offset-4">
                See what you get
              </p>
            </li>
          ))}
        </ul>
      </Part>

      <Part id="suits" tint="sky" title="Who it suits" intro="Small and growing teams who want to talk to the person doing the work.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUITS.map((s) => (
            <li key={s.who} className="card rise p-6">
              <h3 className="text-xl">{s.who}</h3>
              <p className="mt-2 text-muted">{s.need}</p>
            </li>
          ))}
        </ul>
      </Part>

      <Part id="terms" tint="lilac" title="The terms, up front" intro="The same for everyone, and written into your quote.">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TERM_LINES.map((t) => (
            <div key={t.label} className="card rise p-5">
              <dt className="eyebrow">{t.label}</dt>
              <dd className="mt-2 font-display text-xl leading-snug">{t.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6">
          <Link href="/process" className="link">
            See how a project runs, step by step
          </Link>
        </p>
      </Part>

      <Part id="private" tint="butter" title="Your project stays yours">
        <div className="relative">
          <ul className="card max-w-3xl space-y-4 p-6 md:p-8">
            {PROMISES.map((p) => (
              <li key={p} className="flex gap-3 text-lg">
                <span className="tick mt-0.5">
                  <Check />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <Collectible art="burst" size={76} className="!absolute right-2 top-2 max-sm:!w-14 lg:!right-24 lg:!top-10" />
        </div>
      </Part>

      <Faq items={faqsFor("/work")} title="About my freelance work" />
      <CtaBand />
    </PageTransition>
  );
}
