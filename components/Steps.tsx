import { STEPS } from "@/lib/process";

const BADGES = ["", "ball-lemon", "ball-blue", "ball-lilac"];

export function Steps() {
  return (
    <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.name} className="card rise p-6 md:p-7">
          <span aria-hidden className={`ball h-11 w-11 text-lg ${BADGES[i % BADGES.length]}`}>
            {i + 1}
          </span>
          <h3 className="mt-4 text-2xl">{s.name}</h3>
          <p className="mt-2 text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
