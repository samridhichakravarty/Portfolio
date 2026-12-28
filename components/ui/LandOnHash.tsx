"use client";

import { useEffect } from "react";

// An address like /services#saas must still land on that section after the scroll scenes above it
// have made their room, so go there again once they have. The visitor's first touch ends it.
export function LandOnHash() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) return;
    const land = () => target.scrollIntoView({ behavior: "instant" });
    const timers = [50, 350, 1000].map((wait) => setTimeout(land, wait));
    const stop = () => timers.forEach(clearTimeout);
    const moves = ["wheel", "touchstart", "keydown", "pointerdown"];
    moves.forEach((move) => addEventListener(move, stop, { once: true, passive: true }));
    return () => {
      stop();
      moves.forEach((move) => removeEventListener(move, stop));
    };
  }, []);

  return null;
}
