"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { moving } from "@/components/scenes/useScene";

// The site sets no cookies and this note asks for nothing, so there is nothing to decline.
// If analytics or advertising cookies are ever added, it needs a real choice before they are set.
const KEY = "sc-cookie-note";

function Cookie() {
  return (
    <svg viewBox="0 0 100 100" className="cookie-art" aria-hidden focusable="false">
      <defs>
        <radialGradient id="cookie-clay" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffdfae" />
          <stop offset="0.55" stopColor="#e9ae63" />
          <stop offset="1" stopColor="#c7843c" />
        </radialGradient>
        <mask id="cookie-shape">
          <rect width="100" height="100" fill="#fff" />
          <g className="cookie-bite" fill="#000">
            <circle cx="86" cy="22" r="14" />
            <circle cx="95" cy="39" r="9" />
            <circle cx="71" cy="10" r="9" />
          </g>
        </mask>
      </defs>
      <g mask="url(#cookie-shape)">
        <path d="M50 5c9 0 14 3 21 6s10 1 14 8 1 10 5 16 5 9 5 17c0 25-20 43-45 43S5 76 5 52 25 5 50 5Z" fill="url(#cookie-clay)" />
        <g fill="#7a4424">
          <ellipse cx="30" cy="23" rx="6" ry="5" />
          <ellipse cx="55" cy="16" rx="4.5" ry="4" />
          <ellipse cx="19" cy="66" rx="5" ry="4.5" />
          <ellipse cx="60" cy="81" rx="7" ry="5.5" />
          <ellipse cx="80" cy="62" rx="5" ry="5" />
          <ellipse cx="34" cy="83" rx="3.5" ry="3" />
        </g>
        <g fill="rgba(255,110,180,0.45)" stroke="#ff2d8d" strokeWidth="4.5">
          <rect x="18" y="37" width="28" height="20" rx="10" />
          <rect x="54" y="37" width="28" height="20" rx="10" />
        </g>
        <path d="M46 43q4-4 8 0" fill="none" stroke="#ff2d8d" strokeWidth="4" />
        <g fill="#181818">
          <circle cx="32" cy="47" r="3.4" />
          <circle cx="68" cy="47" r="3.4" />
        </g>
        <path d="M37 65q13 12 26 0" fill="none" stroke="#181818" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="34" cy="24" rx="20" ry="9" fill="#fff" opacity="0.25" transform="rotate(-28 34 24)" />
      </g>
      <g className="cookie-crumbs" fill="#d8964c">
        <circle cx="88" cy="30" r="3.5" />
        <circle cx="80" cy="20" r="2.2" />
        <circle cx="93" cy="44" r="2.6" />
        <circle cx="74" cy="34" r="1.8" />
      </g>
    </svg>
  );
}

export function CookieNote() {
  const [stage, setStage] = useState<"away" | "here" | "leaving">("away");

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      // storage is blocked: show it, it will simply come back next time
    }
    const soon = setTimeout(() => setStage("here"), 3000);
    return () => clearTimeout(soon);
  }, []);

  const close = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* nothing to remember it with */
    }
    if (!moving()) return setStage("away");
    setStage("leaving");
    setTimeout(() => setStage("away"), 1400);
  };

  if (stage === "away") return null;
  return (
    <section className="cookie no-print" aria-label="About cookies" data-bye={stage === "leaving"}>
      <Cookie />
      <div className="cookie-say">
        <strong>No cookies here. I checked the jar twice.</strong>
        <p>
          I do watch how pages get used, so I can fix the boring bits.{" "}
          <Link href="/privacy" className="underline">
            Privacy
          </Link>
        </p>
        <button type="button" className="btn btn-pink" onClick={close}>
          Yum, got it
        </button>
      </div>
    </section>
  );
}
