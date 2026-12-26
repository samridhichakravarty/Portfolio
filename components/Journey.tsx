import Link from "next/link";
import { ROLES } from "@/lib/data";

const DOTS = ["bg-pink", "bg-blue", "bg-yellow", "bg-lavender"];

// Work history only, newest first.
export function Journey() {
  return (
    <ol className="relative ml-3 space-y-6 border-l-2 border-ink pl-8 md:ml-6 md:pl-12">
      {ROLES.map((r, i) => (
        <li key={r.slug} className="rise relative">
          <span aria-hidden className={`absolute -left-[2.7rem] top-8 h-5 w-5 rounded-full border-2 border-ink md:-left-[3.7rem] ${DOTS[i % DOTS.length]}`} />
          <article className="card card-lift group relative p-6 md:p-8">
            <p className="chip !min-h-0 !bg-butter !py-0.5 text-sm font-bold">{r.dates}</p>
            <h3 className="mt-3 text-[clamp(1.45rem,2.4vw,2rem)]">
              <Link href={`/experience/${r.slug}`} className="after:absolute after:inset-0">
                {r.title}
              </Link>
            </h3>
            <p className="font-display font-medium text-blue-deep">{r.org === "Independent" ? "Working for myself" : r.org}</p>
            <p className="mt-2 max-w-2xl text-muted">{r.summary}</p>
            <p aria-hidden className="mt-4 text-sm font-bold underline decoration-pink decoration-2 underline-offset-4">
              What I did there
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}
