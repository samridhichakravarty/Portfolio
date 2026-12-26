import Link from "next/link";
import { Sticker } from "@/components/fun/Sticker";
import { StickerCount } from "@/components/fun/StickerBook";
import { Switches } from "@/components/fun/Switches";
import { CallButton } from "@/components/ui/CallButton";
import { GitHub, LinkedIn, Mail, WhatsApp } from "@/components/ui/Icons";
import { COUNTRIES, placeHref } from "@/lib/places";
import { SERVICES } from "@/lib/services";
import { SITE, mailLink, waLink } from "@/lib/site";

const column = (title: string, links: { href: string; label: string }[]) => (
  <div>
    <h2 className="mag-title back-head">{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href}>{l.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

// The back cover.
export function Footer() {
  return (
    <footer className="back">
      <div className="wrap">
        <div className="relative">
          <p className="mag-title back-title">Let&apos;s make something that pops.</p>
          <Sticker art="wink" size={170} delay={0.6} className="!absolute right-0 top-2 max-lg:!hidden" />
          <div className="back-acts">
            <Link href="/quote" className="burst">
              Get a quote
            </Link>
            <a href={mailLink("Project enquiry", "Hi Samridhi,\n\n")} className="act" data-burst>
              <Mail /> Email
            </a>
            <a href={waLink("Hi Samridhi, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer" className="act" data-burst>
              <WhatsApp /> WhatsApp
            </a>
            <CallButton className="act" />
          </div>
        </div>

        <div className="back-cols">
          {column("Services", SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.name })))}
          {column("Explore", [
            { href: "/work", label: "Work" },
            { href: "/experience", label: "Experience" },
            { href: "/skills", label: "Skills" },
            { href: "/blog", label: "Blog" },
            { href: "/process", label: "How I work" },
            { href: "/about", label: "About" },
            { href: "/resume", label: "Résumé" },
          ])}
          <div>
            <h2 className="mag-title back-head">Say hello</h2>
            <ul>
              <li>
                <a className="break-all" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </li>
              <li>
                {SITE.base}, working worldwide
              </li>
              <li className="flex gap-5 pt-2">
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer me" className="act !text-base">
                  <LinkedIn /> LinkedIn
                </a>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer me" className="act !text-base">
                  <GitHub /> GitHub
                </a>
              </li>
              <li className="pt-1">
                <Link href="/contact" className="act !text-base">
                  All ways to reach me
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <nav aria-label="Countries and cities" className="editions">
          <h2 className="mag-title back-head">Working with you, wherever you are</h2>
          <ul>
            {COUNTRIES.map((c) => (
              <li key={c.slug}>
                <Link href={placeHref(c)}>{c.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/cities" className="act !text-base">
                All cities
              </Link>
            </li>
          </ul>
        </nav>

        <div className="back-foot">
          <StickerCount />
          <Switches />
        </div>

        <div className="back-foot !mt-8 text-sm">
          <p>© 2026 {SITE.name}</p>
          <p className="flex gap-5">
            <Link href="/privacy">Privacy</Link>
            <a href="/blog/feed.xml">RSS</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
