"use client";

import { useEffect } from "react";
import { burstHearts } from "@/components/fun/hearts";
import { PeekGlasses } from "@/components/fun/PeekGlasses";
import { SparkleTrail } from "@/components/fun/SparkleTrail";
import { StickerToast } from "@/components/fun/StickerBook";

// Page-wide small things. Anything marked data-burst throws hearts when pressed.
export function Extras() {
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest("[data-burst]");
      if (!target) return;
      const box = target.getBoundingClientRect();
      burstHearts(e.clientX || box.left + box.width / 2, e.clientY || box.top + box.height / 2);
    };
    addEventListener("click", click);
    return () => removeEventListener("click", click);
  }, []);

  return (
    <>
      <SparkleTrail />
      <PeekGlasses />
      <StickerToast />
    </>
  );
}
