import Link from "next/link";
import { StickerCount } from "@/components/fun/StickerBook";
import { Switches } from "@/components/fun/Switches";
import { ContactList } from "@/components/site/ContactList";
import { CITIES, COUNTRIES, placeHref } from "@/lib/places";
import { SERVICES, serviceHref } from "@/lib/services";
import { NAV, SITE } from "@/lib/site";

const PAGES = [
  ...NAV,
  { href: "/skills", label: "Skills" },
  { href: "/process", label: "How I work" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Say hello" },
];

// The back cover: who, where to go, what to hire for, how to reach me, and the countries.
export function Footer() {
  return (
    <footer className="back">
      <div className="wrap">
        <div className="foot-cols">
          <div>
            <p className="foot-name">{SITE.short}</p>
            <p className="foot-role">Freelance web developer &amp; SEO</p>
            <Link href="/contact#note" className="btn btn-pink mt-6">
              Get a quote
            </Link>
          </div>

          <nav aria-label="Pages">
            <h2 className="foot-head">Pages</h2>
            <ul className="foot-pages">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="foot-head">Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="foot-head">Contact</h2>
            <ContactList />
          </div>
        </div>

        <nav aria-label="Countries and cities" className="foot-countries">
          <h2>Countries</h2>
          <ul>
            {COUNTRIES.map((country) => (
              <li key={country.slug}>
                <Link href={placeHref(country)}>{country.name}</Link>
              </li>
            ))}
          </ul>
          <Link href="/cities" className="foot-all">
            All {CITIES.length} cities
          </Link>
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
