import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { Check } from "@/components/ui/Icons";
import { JumpBar, type Jump } from "@/components/ui/JumpBar";
import { LandOnHash } from "@/components/ui/LandOnHash";
import { PageHero } from "@/components/ui/PageHero";
import { Part, type Tint } from "@/components/ui/Part";
import { FREELANCE, ROLES, type Role } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description: "Work experience of Samridhi Chakravarty: AI Product & Support Engineer at Atlass Partners, earlier a web content writer and intern, plus freelance work.",
  path: "/experience",
});

const TINTS: Tint[] = ["sky", "blush", "butter", "lilac"];

// short names for the bar of sections, in the order of ROLES
const SHORT = ["AI engineer", "Forward deployment", "ScaleneWorks", "HRanker"];

const JUMPS: Jump[] = [...ROLES.map((r, i) => ({ id: r.slug, label: SHORT[i] ?? r.org })), { id: "freelance", label: "Freelance" }, { id: "faq", label: "Questions" }];

function RoleSection({ role, tint }: { role: Role; tint: Tint }) {
  return (
    <Part
      id={role.slug}
      tint={tint}
      eyebrow={`${role.dates} · ${role.place}`}
      title={role.title}
      intro={
        <>
          <strong>{role.org}.</strong> {role.summary}
        </>
      }
    >
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card rise p-6 md:p-8">
          <h3 className="text-2xl">What I did</h3>
          <ul className="mt-5 space-y-3">
            {role.did.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="tick">
                  <Check />
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-6">
          <div className="card rise p-6">
            <h3 className="text-xl">Skills used</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {role.skills.map((s) => (
                <li key={s} className="chip !bg-lilac text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="card rise p-6">
            <p className="eyebrow">For your project</p>
            <p className="mt-3 font-display text-xl leading-snug">{role.forClients}</p>
          </div>
        </div>
      </div>
    </Part>
  );
}

export default function Experience() {
  return (
    <PageTransition>
      <PageHero
        tone="sky"
        sticker="bolt"
        crumbs={[{ name: "Experience", path: "/experience" }]}
        eyebrow="Experience"
        title={
          <>
            Where the work <span className="hl">happens.</span>
          </>
        }
        lead="Two roles at Atlass Partners and internships at ScaleneWorks and HRanker, each with what I did there."
      >
        <Link href="/resume" className="btn btn-pink">
          Résumé
        </Link>
      </PageHero>

      <JumpBar items={JUMPS} />

      {ROLES.map((role, i) => (
        <RoleSection key={role.slug} role={role} tint={TINTS[i % TINTS.length]} />
      ))}

      <Part id="freelance" tint="mint" eyebrow={FREELANCE.dates} title="Freelance work" intro={`${FREELANCE.summary} Client names are kept private.`}>
        <Link href="/work" className="btn btn-pink">
          How my freelance work runs
        </Link>
      </Part>

      <Faq items={faqsFor("/experience")} title="About my experience" />
      <CtaBand />
      <LandOnHash />
    </PageTransition>
  );
}
