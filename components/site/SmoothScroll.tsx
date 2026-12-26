"use client";

import Lenis from "lenis";
import { useEffect } from "react";

// Eased wheel scrolling on desktop only. Touch and reduced-motion keep native scrolling.
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
