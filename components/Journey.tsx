import Link from "next/link";
import { ROLES } from "@/lib/data";

const DOTS = ["", "ball-blue", "ball-lemon", "ball-lilac"];

// Work history only, newest first.
export function Journey() {
  return (
    <ol className="trail space-y-7">
      {ROLES.map((r, i) => (
        <li key={r.slug} className="rise relative">
          <span aria-hidden className={`ball trail-stop ${DOTS[i % DOTS.length]}`}>
            {ROLES.length - i}
          </span>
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
