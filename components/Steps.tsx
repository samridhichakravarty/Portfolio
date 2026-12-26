import { STEPS } from "@/lib/process";

const BADGES = ["bg-pink", "bg-yellow", "bg-sky-soft", "bg-lavender", "bg-blush", "bg-butter"];

export function Steps() {
  return (
    <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.name} className="card rise p-6 md:p-7">
          <span aria-hidden className={`grid h-11 w-11 place-items-center rounded-full border-2 border-ink font-display text-lg font-bold ${BADGES[i % BADGES.length]}`}>
            {i + 1}
          </span>
          <h3 className="mt-4 text-2xl">{s.name}</h3>
          <p className="mt-2 text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
