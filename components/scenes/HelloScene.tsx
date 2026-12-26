"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Defs, PlaneBack, PlaneFront } from "@/components/world/art";
import { curveThrough, pathOf, surveyRoad, type Point } from "@/components/world/road";
import { STEPS } from "@/lib/process";
import { Envelope } from "./Envelope";
import { fold } from "./fold";
import { Seal } from "./Seal";
import { useScene } from "./useScene";

// Where an element sits inside the map, ignoring any movement it is in the middle of.
function spot(el: HTMLElement, map: HTMLElement): Point {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let node: HTMLElement | null = el; node && node !== map; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x: Math.round(x), y: Math.round(y) };
}

// What happens after Send: the note is sealed, then a paper plane carries it past every step to the house.
export function HelloScene() {
  const root = useRef<HTMLElement>(null);
  const road = useRef<{ total: number; at: (y: number) => number; redraw?: () => void }>({ total: 0, at: () => 0 });

  // the flight path is drawn even when nothing moves
  useEffect(() => {
    const map = root.current!.querySelector<HTMLElement>(".flight-map")!;
    const svg = map.querySelector("svg.flight-trail")!;
    const paths = [...svg.querySelectorAll<SVGPathElement>("path")];
    const draw = () => {
      const points = [...map.querySelectorAll<HTMLElement>("[data-way]")].map((el) => spot(el, map));
      svg.setAttribute("viewBox", `0 0 ${map.offsetWidth} ${map.offsetHeight}`);
      const bends = curveThrough(points);
      paths.forEach((p) => p.setAttribute("d", pathOf(points[0], bends)));
      const total = paths[0].getTotalLength();
      road.current = { ...road.current, total, at: surveyRoad(points[0], bends, total) };
      road.current.redraw?.();
    };
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(map);
    return () => watch.disconnect();
  }, []);

  useScene(root, (el) => {
    const map = el.querySelector<HTMLElement>(".flight-map")!;
    const start = el.querySelector<HTMLElement>(".flight-start")!;
    const letter = start.querySelector<HTMLElement>(".mailer")!;
    const craft = el.querySelector<HTMLElement>(".flight-craft")!;
    const ghost = el.querySelector<SVGPathElement>(".flight-ghost")!;
    const mask = el.querySelector<SVGPathElement>(".flight-reveal")!;
    const stops = [...el.querySelectorAll<HTMLElement>(".flight-step")];

    ScrollTrigger.create({ animation: fold(letter), trigger: start, start: "top 85%", end: "center 52%", scrub: 0.4 });

    // the plane stays level with a line just below the middle of the screen
    const place = () => {
      const { total, at } = road.current;
      if (!total) return;
      const length = at(innerHeight * 0.55 - map.getBoundingClientRect().top);
      const away = length > 1;
      gsap.set(craft, { autoAlpha: away ? 1 : 0 });
      gsap.set(start, { autoAlpha: away ? 0 : 1 });
      mask.style.strokeDasharray = `${total} ${total}`;
      mask.style.strokeDashoffset = `${total - length}`;
      if (!away) return;
      const here = ghost.getPointAtLength(length);
      const next = ghost.getPointAtLength(Math.min(total, length + 24));
      const side = next.x >= here.x - 0.5 ? 1 : -1;
      const tilt = Math.min(24, (Math.atan2(next.y - here.y, Math.abs(next.x - here.x) + 40) * 180) / Math.PI);
      gsap.set(craft, { x: here.x, y: here.y, xPercent: -50, yPercent: -50, scaleX: side, rotation: side * tilt });
      stops.forEach((s) => s.classList.toggle("is-reached", here.y >= spot(s, map).y - 8));
    };
    road.current.redraw = place;
    ScrollTrigger.create({ trigger: map, start: "top bottom", end: "bottom top", onUpdate: place, onRefresh: place });
    place();

    stops.forEach((s) =>
      gsap.from(s, { y: 46, scale: 0.86, autoAlpha: 0, duration: 0.7, ease: "back.out(1.7)", scrollTrigger: { trigger: s, start: "top 86%", toggleActions: "play none none reverse" } }),
    );

    // what place() set while scrolling is not undone for us
    return () => {
      road.current.redraw = undefined;
      stops.forEach((s) => s.classList.remove("is-reached"));
      gsap.set([start, craft], { clearProps: "all" });
      mask.style.strokeDasharray = mask.style.strokeDashoffset = "";
    };
  });

  return (
    <section ref={root} className="flight section" aria-labelledby="next-title">
      <Defs />
      <div className="wrap">
        <h2 id="next-title" className="h-section focus-in text-center">
          What happens after you send it
        </h2>
        <div className="flight-map">
          <svg className="flight-trail" aria-hidden focusable="false">
            <defs>
              <mask id="flight-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <path className="flight-reveal" />
              </mask>
            </defs>
            <path className="flight-ghost" />
            <path className="flight-dots" mask="url(#flight-mask)" />
          </svg>
          <div className="flight-start">
            <Envelope />
            <span data-way className="flight-start-way" />
          </div>
          <ol className="flight-stops">
            {STEPS.map((s) => (
              <li key={s.name} className="flight-step">
                <svg className="flight-cloud" viewBox="0 0 240 132" preserveAspectRatio="none" aria-hidden focusable="false">
                  <path d="M42 128C19 128 2 113 2 93c0-18 14-32 34-34 3-23 23-40 48-38C95 8 111 2 128 4c23 3 41 19 45 41 5-2 10-3 15-3 19 0 34 14 36 32 9 4 14 13 14 24 0 17-13 30-30 30Z" />
                </svg>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <span data-way className="flight-way" />
              </li>
            ))}
          </ol>
          <div className="flight-home">
            <span data-way className="flight-home-way" />
            <Image src="/media/world/house.webp" alt="" width={850} height={756} sizes="15rem" className="flight-house" />
            <p>My inbox</p>
          </div>
          <div className="flight-craft" aria-hidden>
            <PlaneBack />
            <span className="mini-note">
              <Seal />
            </span>
            <PlaneFront />
          </div>
        </div>
      </div>
    </section>
  );
}
