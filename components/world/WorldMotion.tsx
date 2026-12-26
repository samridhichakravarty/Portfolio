"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useSyncExternalStore } from "react";
import { prefs } from "@/lib/prefs";
import { setUpInTurn, type Effect } from "./inTurn";
import type { Sheet } from "./manifest";
import { curveThrough, pathOf, surveyRoad } from "./road";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const STRIDE = 150; // pixels of road in one walk cycle
const GREETING = 1.9; // seconds of the first film that play on their own

// One player for each canvas of frames on the page.
function players(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLCanvasElement>("canvas[data-sheet]")].map((canvas) => {
    const sheet = JSON.parse(canvas.dataset.sheet!) as Sheet;
    const image = new Image();
    const context = canvas.getContext("2d")!;
    let wanted = 0;
    let shown = -1;
    const paint = () => {
      if (shown === wanted || !image.complete || !image.naturalWidth) return;
      shown = wanted;
      context.clearRect(0, 0, sheet.w, sheet.h);
      context.drawImage(image, (shown % sheet.cols) * sheet.w, Math.floor(shown / sheet.cols) * sheet.h, sheet.w, sheet.h, 0, 0, sheet.w, sheet.h);
    };
    image.onload = paint;
    image.src = sheet.src;
    const draw = (frame: number) => {
      wanted = ((frame % sheet.frames) + sheet.frames) % sheet.frames;
      paint();
    };
    return { pose: canvas.dataset.pose!, sheet, draw };
  });
}

// Moves a film to a time, one seek at a time so scrubbing stays smooth.
function scrubber(video: HTMLVideoElement) {
  let wanted = -1;
  const apply = () => {
    if (wanted < 0 || video.seeking || !video.duration) return;
    const time = Math.min(wanted, video.duration - 0.05);
    if (Math.abs(video.currentTime - time) > 1 / 30) video.currentTime = time;
  };
  video.addEventListener("seeked", apply);
  video.addEventListener("loadedmetadata", apply);
  return {
    to(time: number) {
      wanted = time;
      apply();
    },
    off() {
      video.removeEventListener("seeked", apply);
      video.removeEventListener("loadedmetadata", apply);
    },
  };
}

export function WorldMotion() {
  const calm = useSyncExternalStore(prefs.subscribe, () => prefs.get().calm, () => false);

  useGSAP(
    (_context, contextSafe) => {
      const world = document.querySelector<HTMLElement>("[data-world]");
      if (!world) return;
      // the first render still says "not calm", so ask the saved setting as well
      const live = !calm && !prefs.get().calm && !matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.documentElement.classList.toggle("motion", live);

      const $ = <T extends Element = HTMLElement>(s: string) => world.querySelector<T>(s)!;
      const $$ = <T extends Element = HTMLElement>(s: string) => [...world.querySelectorAll<T>(s)];

      const land = $("[data-land]");
      const road = $<SVGSVGElement>("[data-road]");
      const paths = $$<SVGPathElement>("[data-road] path");
      const line = paths[0];
      const traveller = $("[data-traveller]");
      const flip = $("[data-flip]");
      const hello = $<HTMLVideoElement>('video[data-intro="hello"]');
      const tech = $<HTMLVideoElement>('video[data-intro="tech"]');
      const sheets = players(world);
      const striding = sheets.some((s) => s.pose === "walk");

      /* ---------- the road ---------- */

      let total = 0;
      let lengthAt: (y: number) => number = () => 0; // how far along the road the point at this height is
      let landTop = 0;
      let landHeight = 0;
      let builtFor = ""; // the land's size when the road was last drawn
      let drawn = 0;
      let dirty = true;

      const size = () => `${land.offsetWidth}x${land.offsetHeight}`;
      const build = () => {
        const box = land.getBoundingClientRect();
        const points = $$("[data-way]").map((el) => {
          const r = el.getBoundingClientRect();
          return { x: Math.round(r.left - box.left), y: Math.round(r.top - box.top) };
        });
        road.setAttribute("viewBox", `0 0 ${Math.round(box.width)} ${Math.round(box.height)}`);
        const bends = curveThrough(points);
        const d = pathOf(points[0], bends);
        paths.forEach((p) => p.setAttribute("d", d));
        total = line.getTotalLength();
        lengthAt = surveyRoad(points[0], bends, total);
        landTop = box.top + scrollY;
        landHeight = box.height;
        builtFor = size();
        drawn = 0;
        dirty = true;
      };

      build();
      // opening an answer moves everything below it, so the road and the scroll points are measured again
      let settle: gsap.core.Tween | null = null;
      const resized = new ResizeObserver(() => {
        // watching reports the size once straight away, and that size is already measured
        if (size() === builtFor) return;
        build();
        settle?.kill();
        settle = gsap.delayedCall(0.25, () => ScrollTrigger.refresh());
      });
      resized.observe(land);

      if (!live) {
        // standing beside the first sign, clear of the ribbon
        const still = () => {
          const sign = $(".rs2").getBoundingClientRect();
          const p = line.getPointAtLength(lengthAt(sign.top - land.getBoundingClientRect().top));
          traveller.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
          traveller.style.visibility = "";
          road.style.clipPath = "";
        };
        still();
        const restill = new ResizeObserver(still);
        restill.observe(land);
        sheets.forEach((s) => s.draw(0));
        const all = [hello, tech];
        all.forEach((v) => (v.controls = true));
        return () => {
          settle?.kill();
          resized.disconnect();
          restill.disconnect();
          all.forEach((v) => (v.controls = false));
        };
      }

      /* ---------- the films ---------- */

      const clocks = { hello: GREETING, tech: 0 };
      const helloAt = scrubber(hello);
      const techAt = scrubber(tech);
      hello.preload = tech.preload = "auto";
      // the first film says hello by itself; scrolling takes over from there
      let greetingPlays = scrollY < 40;
      if (greetingPlays) hello.play().catch(() => helloAt.to(GREETING));

      /* ---------- the flight ---------- */

      const takeoff = $("[data-takeoff]");
      const stage = $("[data-stage]");
      const films = $("[data-films]");
      const frame = $("[data-frame]");
      const flyer = $("[data-flyer]");
      const seat = $("[data-seat]");
      const rider = $("[data-rider]");
      const stander = $("[data-stander]");
      const dropper = $("[data-dropper]");
      const planeSheet = world.querySelector<HTMLElement>(".sprite-plane");

      const width = () => stage.clientWidth;
      const height = () => stage.clientHeight;

      // the middle of an element, measured inside the stage and ignoring transforms
      const spot = (el: HTMLElement) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        for (let node: HTMLElement | null = el; node && node !== stage; node = node.offsetParent as HTMLElement | null) {
          x += node.offsetLeft;
          y += node.offsetTop;
        }
        return { x, y };
      };

      // where the plane goes to collect its passenger, and where it cruises
      const pickX = () => spot(stander).x - spot(seat).x - stander.offsetWidth * 0.3;
      const pickY = () => spot(stander).y - spot(seat).y + stander.offsetHeight * 0.14;
      const cruiseX = () => width() * 0.52 - spot(seat).x;
      const cruiseY = () => height() * 0.5 - spot(seat).y;
      // from where they stand to the seat in the plane
      const hopX = () => spot(rider).x + pickX() - spot(stander).x;
      const hopY = () => spot(rider).y + pickY() - spot(stander).y;
      const seated = () => rider.offsetHeight / stander.offsetHeight;
      // where the jump starts, and the first step of the road
      const fromX = () => spot(rider).x + cruiseX() - dropper.offsetWidth / 2;
      const fromY = () => spot(rider).y + cruiseY() - dropper.offsetHeight / 2;
      const toX = () => land.offsetLeft + line.getPointAtLength(0).x - dropper.offsetWidth / 2;
      const toY = () => line.getPointAtLength(0).y - dropper.offsetHeight + 6;

      gsap.set(frame, { transformPerspective: 1400 });

      const flight = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: takeoff, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
        onUpdate: () => {
          if (flight.progress() < 0.002) return;
          if (greetingPlays) {
            greetingPlays = false;
            hello.pause();
          }
          helloAt.to(clocks.hello);
          techAt.to(clocks.tech);
        },
      });

      flight
        // film one, a flip of the screen, film two
        .to(clocks, { hello: 7.9, duration: 3.2 }, 0)
        .to(frame, { rotationY: 90, duration: 0.3, ease: "power1.in" }, 3.2)
        .set($('[data-reel="hello"]'), { autoAlpha: 0 }, 3.5)
        .set($('[data-reel="tech"]'), { autoAlpha: 1 }, 3.5)
        .fromTo(frame, { rotationY: -90 }, { rotationY: 0, duration: 0.3, ease: "power1.out", immediateRender: false }, 3.5)
        .to(clocks, { tech: 7.9, duration: 3.2 }, 3.8)
        // the screen floats away and the plane swoops in
        .to($$("[data-cta], [data-skip]"), { autoAlpha: 0, y: 40, duration: 0.6 }, 6.7)
        .to(films, { scale: 0.3, yPercent: 30, xPercent: -30, rotation: -12, autoAlpha: 0, duration: 1, ease: "power2.in" }, 6.9)
        .to(flyer, { x: pickX, duration: 1.8, ease: "power1.inOut" }, 6.5)
        .to(flyer, { y: pickY, duration: 1.8, ease: "back.inOut(1.6)" }, 6.5)
        .to(flyer, { rotation: -9, duration: 0.9, yoyo: true, repeat: 1, ease: "sine.inOut" }, 6.5)
        // hop on
        .to(stander, { x: () => hopX() * 0.45, y: () => hopY() * 0.45 - 90, scale: () => (1 + seated()) / 2, duration: 0.4, ease: "power2.out" }, 8.3)
        .to(stander, { x: hopX, y: hopY, scale: seated, clipPath: "inset(0% 0% 38% 0%)", duration: 0.4, ease: "power2.in" }, 8.7)
        .set(stander, { autoAlpha: 0 }, 9.1);

      if (planeSheet) flight.set($("[data-ride-drawn]"), { autoAlpha: 0 }, 9.1).set(planeSheet, { autoAlpha: 1 }, 9.1);
      else flight.set(rider, { autoAlpha: 1 }, 9.1);

      flight
        // away they go, and the name falls out of the sky
        .to(flyer, { x: cruiseX, y: cruiseY, scale: 1.08, duration: 1.8, ease: "power2.inOut" }, 9.1)
        .to($$(".ltr"), {
          y: () => height() * gsap.utils.random(0.55, 1),
          rotation: () => gsap.utils.random(-75, 75),
          autoAlpha: 0,
          duration: 1.6,
          stagger: { each: 0.08, from: "random" },
          ease: "power2.in",
        }, 9)
        .to($(".sun"), { y: () => -height() * 0.4, duration: 4.5 }, 9.1)
        .to($$(".stage .sticker"), { y: () => -height() * 1.1, duration: 2.6, stagger: 0.3, ease: "power1.in" }, 9.1)
        .fromTo($("[data-tow]"), { clipPath: "inset(-40% 0% -40% 100%)" }, { clipPath: "inset(-40% 0% -40% 0%)", duration: 0.9 }, 9.9)
        .to(flyer, { keyframes: { rotation: [0, 7, -6, 5, 0] }, duration: 3 }, 10.3);

      // dive through the clouds
      $$("[data-dive]").forEach((cloud, i) => {
        const x = Number(cloud.dataset.x) / 100;
        const y = Number(cloud.dataset.y) / 100;
        const begin = 9.8 + i * 0.4;
        flight
          .fromTo(
            cloud,
            { x: () => x * width() * 0.3, y: () => y * height() * 0.3, scale: 0.1 },
            { x: () => x * width() * 2.6, y: () => y * height() * 2.6, scale: 2.2, duration: 2.4, ease: "power2.in" },
            begin,
          )
          .fromTo(cloud, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, begin)
          .to(cloud, { autoAlpha: 0, duration: 0.5 }, begin + 1.9);
      });

      flight
        .fromTo($("[data-note]"), { scale: 0.2, autoAlpha: 0, yPercent: 60 }, { scale: 1, autoAlpha: 1, yPercent: 0, duration: 1, ease: "back.out(1.5)" }, 10.9)
        .to($("[data-note]"), { scale: 2.4, autoAlpha: 0, yPercent: -40, duration: 0.9, ease: "power2.in" }, 12.6)
        .to($("[data-tow]"), { autoAlpha: 0, duration: 0.4 }, 13.1)
        // jump off above the road
        .set(dropper, { x: fromX, y: fromY, autoAlpha: 1 }, 13.4)
        .set(planeSheet ? [rider, planeSheet] : rider, { autoAlpha: 0 }, 13.4)
        .set($("[data-ride-drawn]"), { autoAlpha: 1 }, 13.4)
        .fromTo(dropper, { scale: () => rider.offsetHeight / dropper.offsetHeight }, { scale: 1, duration: 1, immediateRender: false }, 13.4)
        .to(flyer, { x: () => width() * 0.9, y: () => -height() * 0.7, rotation: -24, scale: 0.55, duration: 1.6, ease: "power2.in" }, 13.5)
        .to(dropper, { x: toX, duration: 2.2, ease: "sine.inOut" }, 13.5)
        .to(dropper, { keyframes: { y: [fromY, () => fromY() - 90, toY], easeEach: "sine.inOut" }, duration: 2.2 }, 13.5)
        .to(dropper, { keyframes: { rotation: [0, -14, 9, 0] }, duration: 2.2 }, 13.5)
        // the balloons let go just before landing
        .to($("[data-bunch]"), { y: () => -height() * 0.6, x: 60, autoAlpha: 0, duration: 0.5, ease: "power1.in" }, 15.35)
        .to($("[data-sky]"), { autoAlpha: 0, duration: 1.7 }, 13.9)
        .set(stage, { autoAlpha: 0 }, 15.95)
        .set({}, {}, 16);

      // everything further down the page, each with the element that decides how soon it is needed
      const effects: Effect[] = [];
      const later = (el: Element, make: () => void) => effects.push([el, make]);

      /* ---------- things that spring up as you arrive ---------- */

      $$("[data-pop]").forEach((el, i) => {
        later(el, () => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 80,
            scale: 0.55,
            rotation: i % 2 ? 9 : -9,
            duration: 0.85,
            ease: "back.out(1.8)",
            scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
          });
        });
      });

      $$("[data-flag]").forEach((el) => {
        later(el, () => {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reverse" } })
            .from(el.querySelector(".pole"), { scaleY: 0, duration: 0.3, ease: "power2.out" })
            .from(el.querySelector(".cloth"), { scaleX: 0, autoAlpha: 0, duration: 0.9, ease: "elastic.out(1, 0.55)" }, 0.18);
        });
      });

      $$("[data-split]").forEach((el) => {
        later(el, () => {
          SplitText.create(el, {
            type: "words,chars",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.chars, {
                yPercent: 130,
                rotation: () => gsap.utils.random(-35, 35),
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.022,
                ease: "back.out(2)",
                scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
              }),
          });
        });
      });

      const house = $("[data-house]");
      later(house, () => {
        gsap.from(house, {
          yPercent: 30,
          scale: 0.65,
          autoAlpha: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.7)",
          transformOrigin: "50% 100%",
          scrollTrigger: { trigger: house, start: "top 78%", toggleActions: "play none none reverse" },
        });
      });

      $$("[data-float]").forEach((el) => {
        later(el, () => {
          gsap.fromTo(
            el.firstElementChild,
            { y: () => innerHeight * 0.3, rotation: -6 },
            {
              y: () => -innerHeight * 0.45,
              rotation: 6,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
            },
          );
        });
      });

      const firstScene = $(".road-scene");
      later(firstScene, () => {
        gsap.to($(".horizon"), {
          y: 90,
          ease: "none",
          scrollTrigger: { trigger: firstScene, start: "top top", end: "bottom top", scrub: true },
        });
      });

      /* ---------- the lands after the house ---------- */

      // the conveyor carries the gadgets past as you scroll
      const belt = $("[data-belt]");
      const track = $("[data-track]");
      later(belt, () => {
        gsap.fromTo(track, { x: 0 }, {
          x: () => -Math.max(0, track.offsetWidth - belt.clientWidth),
          ease: "none",
          scrollTrigger: { trigger: belt, start: "top 70%", end: "bottom 30%", scrub: 0.5, invalidateOnRefresh: true },
        });
      });

      // the giant book opens as you reach it (side by side pages only)
      if (innerWidth > 820) {
        const book = $("[data-book]");
        later(book, () => {
          gsap
            .timeline({ scrollTrigger: { trigger: book, start: "top 90%", end: "top 30%", scrub: 0.6 } })
            .fromTo(book.querySelector(".leaf-left"), { rotationY: 80, transformPerspective: 1800, transformOrigin: "100% 50%" }, { rotationY: 0, ease: "none" }, 0)
            .fromTo(book.querySelector(".leaf-right"), { rotationY: -80, transformPerspective: 1800, transformOrigin: "0% 50%" }, { rotationY: 0, ease: "none" }, 0);
        });
      }

      // each flower grows: stem, head, then its sign
      $$("[data-grow]").forEach((el, i) => {
        later(el, () => {
          gsap
            .timeline({ delay: (i % 5) * 0.09, scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" } })
            .from(el.querySelector("[data-stem]"), { scaleY: 0, svgOrigin: "50 186", duration: 0.5, ease: "power2.out" })
            .from(el.querySelector("[data-head]"), { scale: 0, svgOrigin: "50 56", duration: 0.7, ease: "back.out(2)" }, 0.3)
            .from(el.querySelector(".stake"), { autoAlpha: 0, y: 24, duration: 0.4 }, 0.4);
        });
      });

      // the trail climbs the mountain, one camp after another
      const mountain = $("[data-mountain]");
      later(mountain, () => {
        const trail = mountain.querySelector<SVGPathElement>("[data-trail]")!;
        const length = trail.getTotalLength();
        gsap
          .timeline({ scrollTrigger: { trigger: mountain, start: "top 65%", toggleActions: "play none none reverse" } })
          .fromTo(trail, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 2.4, ease: "none" })
          .from(mountain.querySelectorAll(".camp"), { autoAlpha: 0, scale: 0.3, duration: 0.45, ease: "back.out(2)", stagger: 0.42 }, 0)
          .from(mountain.querySelector("[data-peak-flag]"), { scaleX: 0, svgOrigin: "403 20", duration: 0.5 }, ">-0.3");
      });

      // billboards swing up from their posts, and a car drives by
      $$(".bill").forEach((el) => {
        later(el, () => {
          gsap.from(el.querySelector(".poster"), {
            rotationX: -85,
            autoAlpha: 0,
            transformOrigin: "50% 100%",
            transformPerspective: 900,
            duration: 0.9,
            ease: "back.out(1.5)",
            scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
          });
        });
      });
      const car = $("[data-car]");
      later(car.parentElement!, () => {
        gsap.fromTo(car, { x: () => -car.offsetWidth }, {
          x: () => car.parentElement!.clientWidth,
          ease: "none",
          scrollTrigger: { trigger: car.parentElement, start: "top bottom", end: "top 15%", scrub: 0.4, invalidateOnRefresh: true },
        });
      });

      // the envelope opens and the letter slides out
      const envelope = $("[data-envelope]");
      later(envelope, () => {
        const flap = envelope.querySelector("[data-flap]");
        gsap.set(flap, { zIndex: 4 });
        gsap
          .timeline({ scrollTrigger: { trigger: envelope, start: "top 85%", end: "top 30%", scrub: 0.5 } })
          .fromTo(flap, { rotationX: 180, transformOrigin: "50% 100%" }, { rotationX: 0, duration: 1, ease: "none" }, 0)
          .set(flap, { zIndex: 0 }, 0.5)
          .fromTo(envelope.querySelector(".letter"), { y: 90, clipPath: "inset(-40px -40px 90px -40px)" }, { y: 0, clipPath: "inset(-40px -40px 0px -40px)", duration: 1, ease: "none" }, 0.6);
      });

      // Once they are all in place the scroll points are measured together, when the page is not moving.
      const stopSettingUp = setUpInTurn(effects, contextSafe!((work: () => void) => work()), () => ScrollTrigger.refresh(true));

      /* ---------- the walk ---------- */

      let at = 0;
      let walked = 0;
      let facing = 1;
      let wasLanded = false;
      let restedSince = 0;

      const tick = () => {
        if (greetingPlays && hello.currentTime >= GREETING) {
          greetingPlays = false;
          hello.pause();
        }
        const landed = flight.progress() > 0.997;
        if (landed !== wasLanded || dirty) {
          wasLanded = landed;
          traveller.style.visibility = landed ? "" : "hidden";
        }

        const goal = lengthAt(scrollY + innerHeight * 0.66 - landTop);
        const before = at;
        at = Math.abs(goal - at) < 0.4 ? goal : at + (goal - at) * (1 - Math.pow(0.87, gsap.ticker.deltaRatio(60)));
        const moved = at - before;
        const moving = Math.abs(moved) > 0.45;
        traveller.classList.toggle("walking", moving);

        if (moved !== 0 || dirty) {
          const here = line.getPointAtLength(at);
          traveller.style.transform = `translate3d(${here.x}px, ${here.y}px, 0)`;
          const lean = line.getPointAtLength(Math.min(total, at + 60)).x - line.getPointAtLength(Math.max(0, at - 20)).x;
          if (Math.abs(lean) > 8) facing = lean > 0 ? 1 : -1;
          const heading = moved < 0 ? -facing : facing;
          // a side-view walk turns round; a front-view picture only leans into the bend
          flip.style.transform = striding ? `scaleX(${heading})` : `rotate(${heading * 4}deg)`;
          // the road draws itself a little ahead of the walker
          const reveal = Math.max(drawn, here.y + innerHeight * 0.55);
          if (reveal !== drawn) {
            drawn = reveal;
            road.style.clipPath = `inset(0 0 ${Math.max(0, landHeight - drawn)}px 0)`;
          }
          dirty = false;
        }

        walked += Math.abs(moved);
        // standing still for a moment earns a wave
        if (moving || !landed) restedSince = gsap.ticker.time;
        const greeting = gsap.ticker.time - restedSince > 1.1;
        traveller.classList.toggle("greet", greeting);
        for (const s of sheets) {
          if (s.pose === "walk") s.draw(moving ? Math.floor((walked / STRIDE) * s.sheet.frames) : 0);
          else if (!landed || (greeting && s.pose === "wave")) s.draw(Math.floor(gsap.ticker.time * s.sheet.fps));
        }
      };
      gsap.ticker.add(tick);

      // only the scenes on screen keep moving
      const seen = new IntersectionObserver(
        (entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.awake = String(e.isIntersecting))),
        { rootMargin: "15% 0px" },
      );
      $$("[data-scene], [data-takeoff]").forEach((el) => seen.observe(el));

      ScrollTrigger.addEventListener("refresh", build);
      // text moves once the fonts arrive; if they are already here there is nothing to measure again
      if (document.fonts.status !== "loaded") document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        stopSettingUp();
        gsap.ticker.remove(tick);
        ScrollTrigger.removeEventListener("refresh", build);
        settle?.kill();
        resized.disconnect();
        seen.disconnect();
        [hello, tech].forEach((v) => v.pause());
        helloAt.off();
        techAt.off();
        traveller.classList.remove("walking", "greet");
        road.style.clipPath = "";
      };
    },
    { dependencies: [calm], revertOnUpdate: true },
  );

  return null;
}
