"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { useScene } from "./useScene";

type Props = { id: string; title: string; items: string[]; art: ReactNode };

/*
  A picture that builds itself. The art stays in view while the list scrolls past, and each line
  adds its own piece: shapes marked data-part="0" arrive with the first line, "1" with the second.
  Without movement the picture is simply shown finished.
*/
export function BuildScene({ id, title, items, art }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useScene(root, (el) => {
    const steps = [...el.querySelectorAll<HTMLElement>(".build-step")];
    const parts = [...el.querySelectorAll<SVGGElement>("[data-part]")];
    // a picture with a page to turn turns it as each new line arrives
    const leaf = el.querySelector<SVGGElement>("[data-flip]");
    el.classList.add("is-live");
    gsap.set(parts, { autoAlpha: 0, y: -70 });
    if (leaf) gsap.set(leaf, { autoAlpha: 0 });

    let at = -1;
    const show = (n: number) => {
      if (n === at) return;
      if (leaf && n > at) {
        const turn = { scaleX: -1, duration: 0.7, ease: "power2.inOut", overwrite: true, onComplete: () => void gsap.set(leaf, { autoAlpha: 0 }) };
        gsap.fromTo(leaf, { autoAlpha: 1, scaleX: 1, transformOrigin: "0% 50%" }, turn);
      }
      at = n;
      parts.forEach((part) => {
        const on = Number(part.dataset.part) <= n;
        gsap.to(part, on ? { autoAlpha: 1, y: 0, duration: 0.75, ease: "back.out(1.7)", overwrite: true } : { autoAlpha: 0, y: -70, duration: 0.3, overwrite: true });
      });
      steps.forEach((step, i) => step.classList.toggle("is-on", i <= n));
      el.classList.toggle("is-done", n === steps.length - 1);
    };

    // a line counts once it has risen past this height on the screen
    const update = () => {
      const line = innerHeight * (matchMedia("(max-width: 899px)").matches ? 0.84 : 0.66);
      let n = -1;
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top < line) n = i;
      });
      show(n);
    };
    ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });
    update();

    return () => {
      gsap.killTweensOf(parts);
      gsap.set(parts, { clearProps: "all" });
      if (leaf) {
        gsap.killTweensOf(leaf);
        gsap.set(leaf, { clearProps: "all" });
      }
      steps.forEach((step) => step.classList.remove("is-on"));
      el.classList.remove("is-live", "is-done");
    };
  });

  return (
    <div ref={root} className="build">
      <div className="build-grid">
        <h3 id={id} className="build-head focus-in">
          {title}
        </h3>
        <div className="build-stage" aria-hidden>
          {art}
        </div>
        <ol className="build-steps" aria-labelledby={id}>
          {items.map((item, i) => (
            <li key={item} className="build-step">
              <span className="build-num">{i + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
