import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageTransition } from "@/components/site/PageTransition";
import { Check } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { ROLES, roleBySlug } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => ROLES.map((r) => ({ role: r.slug }));

type Props = { params: Promise<{ role: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = roleBySlug((await params).role);
  if (!role) return {};
  return pageMeta({
    title: `${role.title}${role.org === "Independent" ? "" : ` at ${role.org}`}`,
    description: `${role.summary} ${role.dates}, ${role.place}.`,
    path: `/experience/${role.slug}`,
  });
}

export default async function RolePage({ params }: Props) {
  const role = roleBySlug((await params).role);
  if (!role) notFound();
  const others = ROLES.filter((r) => r.slug !== role.slug);

  return (
    <PageTransition>
      <PageHero
        tone="lilac"
        crumbs={[
          { name: "Experience", path: "/experience" },
          { name: role.title, path: `/experience/${role.slug}` },
        ]}
        eyebrow={role.org === "Independent" ? `Freelance, ${role.dates}` : `${role.org}, ${role.dates}`}
        title={role.title}
        lead={role.summary}
      >
        <span className="chip !bg-yellow text-sm font-bold">{role.place}</span>
        {role.skills.map((s) => (
          <span key={s} className="chip text-sm">
            {s}
          </span>
        ))}
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="h-section focus-in">What I did</h2>
            <ul className="mt-8 space-y-4">
              {role.did.map((d) => (
                <li key={d} className="card rise flex gap-4 p-5 md:p-6">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-pink">
                    <Check />
                  </span>
                  <span className="text-lg">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rim rounded-[30px] !bg-butter p-7 md:p-8">
              <p className="eyebrow">For your project</p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight">{role.forClients}</p>
              <Link href="/quote" className="btn btn-pink mt-7">
                Get a quote
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <nav aria-label="Other roles" className="section !pt-0">
        <div className="wrap">
          <h2 className="eyebrow">Other roles</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((r) => (
              <li key={r.slug}>
                <Link href={`/experience/${r.slug}`} className="card card-lift block h-full p-5">
                  <span className="text-sm text-dim">{r.dates}</span>
                  <span className="mt-2 block font-display text-xl font-bold">{r.title}</span>
                  <span className="block text-sm text-muted">{r.org === "Independent" ? "Working for myself" : r.org}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <Faq items={faqsFor(`/experience/${role.slug}`)} title="Questions about this role" />
      <CtaBand />
    </PageTransition>
  );
}
