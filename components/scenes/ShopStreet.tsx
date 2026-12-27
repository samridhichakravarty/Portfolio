"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef, ViewTransition, type ReactNode } from "react";
import { Cloud, Defs, Tree } from "@/components/world/art";
import { SERVICES, type ServiceSlug } from "@/lib/services";
import { useScene } from "./useScene";

// What stands in each shop window.
const DISPLAYS: Record<ServiceSlug, ReactNode> = {
  websites: (
    <>
      <rect x="24" y="24" width="152" height="108" rx="16" fill="#fff" stroke="#cfc4e6" strokeWidth="4" />
      <path d="M24 48h152" stroke="#cfc4e6" strokeWidth="4" />
      <circle cx="39" cy="36" r="4.5" fill="#ff2d8d" />
      <circle cx="54" cy="36" r="4.5" fill="#ffd23f" />
      <circle cx="69" cy="36" r="4.5" fill="#5fcf93" />
      <rect x="70" y="84" width="60" height="38" rx="5" fill="url(#g-wall)" stroke="#cfc4e6" strokeWidth="3" />
      <path d="M62 90 100 62l38 28" fill="none" stroke="#ff2d8d" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M91 122v-18a9 9 0 0 1 18 0v18Z" fill="url(#g-lemon)" />
    </>
  ),
  saas: (
    <>
      {[
        [34, 86, 40, "url(#g-blue)"],
        [80, 60, 66, "url(#g-pink)"],
        [126, 40, 86, "url(#g-lemon)"],
      ].map(([x, y, h, colour]) => (
        <g key={`${x}`} fill={colour as string}>
          <rect x={x} y={y} width="40" height={h} rx="7" />
          <rect x={(x as number) + 6} y={(y as number) - 8} width="11" height="11" rx="4" />
          <rect x={(x as number) + 23} y={(y as number) - 8} width="11" height="11" rx="4" />
          <rect x={(x as number) + 6} y={(y as number) + 8} width="6" height={(h as number) - 18} rx="3" fill="#fff" opacity="0.45" />
        </g>
      ))}
      <rect x="22" y="126" width="156" height="12" rx="6" fill="url(#g-stick)" />
    </>
  ),
  "blog-writing": (
    <>
      <path d="M100 48C78 34 50 34 24 42v86c26-8 54-6 76 8 22-14 50-16 76-8V42c-26-8-54-8-76 6Z" fill="url(#g-pink)" />
      <path d="M100 52C80 40 56 39 34 45v72c22-6 46-4 66 8 20-12 44-14 66-8V45c-22-6-46-5-66 7Z" fill="#fff" />
      <path d="M100 52v73" stroke="#e3d9fb" strokeWidth="4" />
      <path d="M48 62c13-2 27 0 38 5M48 78c13-2 27 0 38 5M48 94c13-2 27 0 38 5M114 67c11-5 25-7 38-5M114 83c11-5 25-7 38-5" stroke="#c5b6ee" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M130 42h16v40l-8-8-8 8Z" fill="#4561ff" />
    </>
  ),
  "ai-integration": (
    <>
      <path d="M62 44V28" stroke="url(#g-stick)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="62" cy="24" r="8" fill="url(#g-pink)" />
      <rect x="20" y="44" width="86" height="72" rx="28" fill="url(#g-wall)" stroke="#cfc4e6" strokeWidth="3" />
      <rect x="32" y="58" width="62" height="40" rx="18" fill="#2a1e4f" />
      <ellipse cx="50" cy="76" rx="6" ry="8" fill="#ffe66d" />
      <ellipse cx="76" cy="76" rx="6" ry="8" fill="#ffe66d" />
      <path d="M55 88q8 7 16 0" fill="none" stroke="#ffe66d" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="36" y="116" width="54" height="24" rx="12" fill="url(#g-blue)" />
      <path d="M118 30h54a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10h-32l-18 14 4-14h-8a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10Z" fill="url(#g-pink)" />
      <circle cx="129" cy="54" r="5" fill="#fff" />
      <circle cx="145" cy="54" r="5" fill="#fff" />
      <circle cx="161" cy="54" r="5" fill="#fff" />
    </>
  ),
  "seo-management": (
    <>
      <rect x="22" y="24" width="156" height="30" rx="15" fill="#fff" stroke="#cfc4e6" strokeWidth="4" />
      <path d="M38 39h62" stroke="#4561ff" strokeWidth="6" strokeLinecap="round" />
      {[68, 94, 120].map((y, i) => (
        <g key={y}>
          <rect x="30" y={y} width="16" height="16" rx="5" fill={["#ff2d8d", "#ffd23f", "#5fcf93"][i]} />
          <path d={`M56 ${y + 4}h${70 - i * 12}M56 ${y + 13}h${48 - i * 8}`} stroke="#c5b6ee" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <path d="m152 116 22 22" stroke="#6b4b8a" strokeWidth="11" strokeLinecap="round" />
      <circle cx="138" cy="102" r="26" fill="#dcebff" fillOpacity="0.85" stroke="url(#g-blue)" strokeWidth="9" />
      <circle cx="138" cy="102" r="26" fill="url(#g-gloss)" />
    </>
  ),
};

// The scalloped shade over a shop window.
function Awning() {
  return (
    <svg className="shop-awning" viewBox="0 0 320 52" preserveAspectRatio="none" focusable="false">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} className={i % 2 ? "awning-b" : "awning-a"} d={`M${i * 40} 0h40v30a20 20 0 0 1-40 0Z`} />
      ))}
    </svg>
  );
}

// The five services as shops on one street. On a wide screen the street slides past as you scroll,
// with each shutter lifting as its shop arrives.
export function ShopStreet() {
  const root = useRef<HTMLDivElement>(null);

  useScene(root, (el) => {
    const stage = el.querySelector<HTMLElement>(".avenue-stage")!;
    const track = el.querySelector<HTMLElement>(".avenue-track")!;
    const shops = [...el.querySelectorAll<HTMLElement>(".shop")];
    const shutters = shops.map((shop) => shop.querySelector<HTMLElement>(".shutter")!);
    const lift = (shutter: HTMLElement, when: ScrollTrigger.Vars, delay = 0) =>
      gsap.to(shutter, { yPercent: -102, duration: 0.9, delay, ease: "power3.inOut", scrollTrigger: { toggleActions: "play none none reverse", ...when } });
    el.classList.add("is-live");

    const mm = gsap.matchMedia();
    mm.add({ wide: "(min-width: 900px) and (min-height: 620px)", small: "(max-width: 899.98px), (max-height: 619.98px)" }, (context) => {
      // a short or narrow screen gets the shops one under another, with nothing held still
      if (!context.conditions!.wide) {
        shops.forEach((shop, i) => lift(shutters[i], { trigger: shop, start: "top 68%" }));
        return;
      }

      el.classList.add("is-walking");
      const walker = el.querySelector<HTMLElement>(".avenue-walker")!;
      const scenery = el.querySelector<HTMLElement>(".avenue-scenery")!;
      const far = () => Math.max(0, track.scrollWidth - stage.clientWidth);
      const move = gsap.to(track, {
        x: () => -far(),
        ease: "none",
        scrollTrigger: { trigger: stage, start: "top top+=68", end: () => `+=${far()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true },
        // a little waddle in step with the street, and the trees behind go by more slowly
        onUpdate() {
          const gone = this.progress() * far();
          gsap.set(walker, { y: -Math.abs(Math.sin(gone / 46)) * 9, rotation: Math.sin(gone / 46) * 2.2 });
          gsap.set(scenery, { x: -gone * 0.35 });
        },
      });

      shops.forEach((shop, i) => {
        // shops already on screen open as the street arrives, the others as they slide in
        if (shop.offsetLeft + shop.offsetWidth / 2 < stage.clientWidth) lift(shutters[i], { trigger: stage, start: "top 62%" }, i * 0.18);
        else lift(shutters[i], { trigger: shop, containerAnimation: move, start: "left 82%" });
      });

      // tabbing to a shop further down the street walks there
      const follow = (e: FocusEvent) => {
        const link = e.target as HTMLElement;
        const shop = link.closest<HTMLElement>(".shop");
        if (!shop || !link.matches(":focus-visible")) return;
        const want = gsap.utils.clamp(0, far(), shop.offsetLeft + shop.offsetWidth / 2 - stage.clientWidth / 2);
        scrollTo({ top: move.scrollTrigger!.start + want, behavior: "instant" });
      };
      track.addEventListener("focusin", follow);

      return () => {
        track.removeEventListener("focusin", follow);
        gsap.set([walker, scenery], { clearProps: "all" });
        el.classList.remove("is-walking");
      };
    });

    return () => {
      mm.revert();
      el.classList.remove("is-live", "is-walking");
    };
  });

  return (
    <div ref={root} className="avenue">
      <Defs />
      <div className="avenue-stage">
        <Cloud className="avenue-cloud avenue-cloud-1" />
        <Cloud className="avenue-cloud avenue-cloud-2" />
        <ul className="avenue-track">
          {SERVICES.map((s) => (
            <li key={s.slug} className={`shop shop-${s.slug}`}>
              <ViewTransition name={`service-${s.slug}`} share="morph" default="none">
                <h2 className="shop-sign">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                    {s.name}
                  </Link>
                </h2>
              </ViewTransition>
              <div className="shop-front" aria-hidden>
                <Awning />
                <div className="shop-room">
                  <div className="shop-window">
                    <svg viewBox="0 0 200 160" focusable="false">
                      {DISPLAYS[s.slug]}
                    </svg>
                    <div className="shutter" />
                  </div>
                  <div className="shop-door">
                    <i />
                  </div>
                </div>
              </div>
              <p className="shop-summary">{s.summary}</p>
              <span aria-hidden className="chip shop-more">
                See what you get
              </span>
            </li>
          ))}
        </ul>
        <div className="avenue-ground" aria-hidden>
          <div className="avenue-scenery">
            <Tree colour="pink" className="avenue-tree avenue-tree-1" />
            <Tree colour="lemon" className="avenue-tree avenue-tree-2" />
            <Tree colour="blue" className="avenue-tree avenue-tree-3" />
            <Tree colour="lilac" className="avenue-tree avenue-tree-4" />
          </div>
          <div className="avenue-walker">
            <Image src="/media/world/me.webp" alt="" width={313} height={900} sizes="5rem" />
          </div>
        </div>
      </div>
    </div>
  );
}
