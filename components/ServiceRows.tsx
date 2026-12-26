import Link from "next/link";
import { ViewTransition } from "react";
import { SERVICES } from "@/lib/services";

const TONES = ["bg-blush", "bg-sky-soft", "bg-lilac", "bg-butter", "bg-surface"];

// The five services as bright cards. Two sit on the first row, three on the second.
export function ServiceRows({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {SERVICES.map((s, i) => (
        <li key={s.slug} className={`rise ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:max-lg:col-span-2" : ""}`}>
          <article className={`card card-lift group relative flex h-full flex-col gap-4 p-7 md:p-8 ${TONES[i % TONES.length]}`}>
            <ViewTransition name={`service-${s.slug}`} share="morph" default="none">
              <H className={i < 2 ? "text-[clamp(1.9rem,3vw,2.75rem)]" : "text-[1.75rem]"}>
                <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                  {s.name}
                </Link>
              </H>
            </ViewTransition>
            <p className="flex-1 text-muted">{s.summary}</p>
            <span aria-hidden className="chip w-fit self-start text-sm group-hover:bg-pink">
              See what you get
            </span>
          </article>
        </li>
      ))}
    </ul>
  );
}
