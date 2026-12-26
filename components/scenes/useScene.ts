"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSyncExternalStore, type RefObject } from "react";
import { prefs } from "@/lib/prefs";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Whether things on this device should move right now.
export const moving = () => !prefs.get().calm && !matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs a page's scroll scene only when movement is wanted, and starts it again if the calm switch changes.
export function useScene(scope: RefObject<HTMLElement | null>, setup: (root: HTMLElement) => void | (() => void)) {
  const calm = useSyncExternalStore(prefs.subscribe, () => prefs.get().calm, () => false);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root || calm || !moving()) return;
      const stop = setup(root);

      // anything that changes the page's height (new questions, an opened answer) moves the scroll points
      let timer = 0;
      let height = document.body.scrollHeight;
      const watch = new ResizeObserver(() => {
        if (document.body.scrollHeight === height) return;
        height = document.body.scrollHeight;
        clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      });
      watch.observe(document.body);

      return () => {
        clearTimeout(timer);
        watch.disconnect();
        stop?.();
      };
    },
    { scope, dependencies: [calm], revertOnUpdate: true },
  );
}
