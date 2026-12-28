"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Close } from "@/components/ui/Icons";
import { NAV, SITE } from "@/lib/site";

// Every page, as stops on a map.
const STOPS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/process", label: "How I work" },
  { href: "/resume", label: "Résumé" },
  { href: "/cities", label: "Cities" },
  { href: "/contact", label: "Say hello" },
];

// The home page is one long road, so the map can jump straight to any land on it.
const LANDS = [
  ["websites-land", "Websites house"],
  ["factory-land", "Gadget factory"],
  ["book-land", "Giant book"],
  ["garden-land", "Robot garden"],
  ["seo-land", "SEO mountain"],
  ["climb-land", "The climb"],
  ["freelance-work", "Freelance work"],
  ["questions", "Questions"],
  ["post-office", "Post office"],
] as const;

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // on the home page the header stays clear over the sky, and gains a backing once the land starts
    const onScroll = () => {
      const sky = document.querySelector("[data-takeoff]");
      setScrolled(sky ? sky.getBoundingClientRect().bottom < 90 : scrollY > 8);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => menu.current?.close(), [pathname]);

  const close = () => menu.current?.close();

  return (
    <header className="hud" data-solid={scrolled} style={{ viewTransitionName: "site-header" }}>
      <Link href="/" className="hud-logo" aria-label={`${SITE.name}, home`}>
        {SITE.short}
      </Link>
      {/* Home keeps its clear sky; every other page names the main ones */}
      {pathname !== "/" && (
        <nav aria-label="Main pages" className="hud-nav">
          <ul>
            {NAV.map((page) => (
              <li key={page.href}>
                <Link href={page.href} aria-current={pathname === page.href || pathname.startsWith(`${page.href}/`) ? "page" : undefined}>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="flex items-center gap-3">
        <Link href="/contact" className="toy toy-pink toy-small">
          Say hello
        </Link>
        <button type="button" className="toy toy-lemon toy-small" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15" />
          </svg>
          Map
        </button>
      </div>

      <dialog ref={menu} className="map-menu" aria-label="Map of the site" data-lenis-prevent>
        <div className="flex items-center justify-between px-[clamp(1rem,3vw,2.5rem)] py-3">
          <p className="hud-logo">Map</p>
          <button type="button" className="toy toy-small" onClick={close}>
            <Close /> Close
          </button>
        </div>
        {pathname === "/" && (
          <nav aria-label="Lands on this page">
            <ul className="lands">
              {LANDS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="toy toy-small" onClick={close}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <nav aria-label="All pages">
          <ul className="stops">
            {STOPS.map((stop) => (
              <li key={stop.href}>
                <Link href={stop.href} onClick={close} aria-current={pathname === stop.href ? "page" : undefined}>
                  {stop.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
