import Link from "next/link";
import type { CSSProperties } from "react";
import { CITIES, COUNTRIES, placeHref } from "@/lib/places";

// Where each flag stands on the little planet, as percentages of the picture, in the order of COUNTRIES:
// India, United States, United Kingdom, Emirates, Canada, Australia, Singapore, Germany.
const SPOTS: [number, number][] = [
  [46, 72],
  [17, 83],
  [40, 41],
  [66, 65],
  [25, 57],
  [56, 92],
  [72, 82],
  [62, 40],
];
const CLOTH = ["#ff2d8d", "#4561ff", "#e0316f", "#7a3fe0"];

// Soft made-up continents. Drawn twice side by side so the planet can turn for ever.
const LANDS = "M30 90c30-30 80-26 92 0s-18 34-22 58-48 30-58 8-40-38-12-66Zm150 50c28-18 64-4 66 20s-20 24-30 46-38 20-40-4-22-46 4-62Zm110-86c24-12 62 2 60 24s-34 16-48 30-36 4-32-18 4-28 20-36Zm20 150c22-10 52 2 48 22s-36 26-52 14-16-28 4-36ZM60 250c32-18 70-6 72 16s-40 30-62 22-30-28-10-38Z";

export function Planet() {
  return (
    <nav aria-label="Countries and cities" className="planet-box">
      <h2 className="mag-title back-head">Working with you, wherever you are</h2>
      <div className="planet">
        <svg className="globe" viewBox="0 0 400 400" aria-hidden focusable="false">
          <defs>
            <linearGradient id="planet-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8fd0ff" />
              <stop offset="1" stopColor="#5b7cff" />
            </linearGradient>
            <radialGradient id="planet-shine" cx="0.32" cy="0.24" r="0.7">
              <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <clipPath id="planet-round">
              <circle cx="200" cy="200" r="196" />
            </clipPath>
          </defs>
          <circle cx="200" cy="200" r="198" fill="#fff" />
          <circle cx="200" cy="200" r="190" fill="url(#planet-sea)" />
          <g clipPath="url(#planet-round)">
            <g className="turning" fill="#8fe0b0">
              <path d={LANDS} />
              <path d={LANDS} transform="translate(400 0)" />
            </g>
          </g>
          <circle cx="200" cy="200" r="190" fill="url(#planet-shine)" />
        </svg>
        <ul className="pins">
          {COUNTRIES.map((country, i) => {
            const [x, y] = SPOTS[i % SPOTS.length];
            return (
              <li key={country.slug} style={{ left: `${x}%`, top: `${y}%`, "--cloth": CLOTH[i % CLOTH.length] } as CSSProperties}>
                <Link href={placeHref(country)}>
                  <span>{country.name}</span>
                  <i aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <p>
        <Link href="/cities" className="act !text-base">
          All {CITIES.length} cities
        </Link>
      </p>
    </nav>
  );
}
