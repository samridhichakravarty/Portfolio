import Link from "next/link";
import { ViewTransition } from "react";
import { DEMOS } from "@/components/work/Demos";
import type { Project } from "@/lib/data";

export function ProjectCard({ project, flip }: { project: Project; flip?: boolean }) {
  const Demo = DEMOS[project.slug];
  return (
    <article className="card rise grid overflow-clip lg:grid-cols-2">
      <Link href={`/work/${project.slug}`} className={`relative block border-ink max-lg:border-b-2 ${flip ? "lg:order-2 lg:border-l-2" : "lg:border-r-2"}`} aria-label={`Read about ${project.title}`}>
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <div className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[24rem]">
            <Demo />
          </div>
        </ViewTransition>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full border-[1.5px] border-ink bg-yellow px-2.5 py-0.5 text-xs font-bold">Illustration</span>
      </Link>
      <div className="flex flex-col justify-center gap-5 p-7 md:p-10">
        <p className="eyebrow">{project.kind}</p>
        <h3 className="text-[clamp(1.8rem,3vw,2.75rem)]">
          <Link href={`/work/${project.slug}`} className="hover:text-blue-deep">
            {project.title}
          </Link>
        </h3>
        <p className="text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="chip !min-h-0 !py-0.5 !text-sm">
              {s}
            </li>
          ))}
        </ul>
        <Link href={`/work/${project.slug}`} className="btn btn-line self-start">
          See how it was built
        </Link>
      </div>
    </article>
  );
}
