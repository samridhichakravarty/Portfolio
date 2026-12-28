import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { withCitations } from "@/components/blog/cite";
import { BookCall } from "@/components/BookCall";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SharedHours } from "@/components/places/SharedHours";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { PageHero, type Tone } from "@/components/ui/PageHero";
import { formatDate } from "@/lib/blog/helpers";
import { faqsFor } from "@/lib/faqs";
import { CITIES, COUNTRIES, PLACES, citiesIn, getPlace, placeHref, placeTitle, type Region } from "@/lib/places";
import { placeServiceLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SERVICES, serviceHref } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PLACES.map((p) => ({ place: p.slug }));

type Props = { params: Promise<{ place: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = getPlace((await params).place);
  if (!place) return {};
  return pageMeta({ title: placeTitle(place), description: place.description, path: placeHref(place) });
}

const TONES: Record<Region, Tone> = { "Asia and Pacific": "blush", "Middle East and Africa": "butter", Europe: "lilac", Americas: "sky" };
const CARDS = ["!bg-blush", "!bg-sky-soft", "!bg-butter"];

export default async function PlacePage({ params }: Props) {
  const place = getPlace((await params).place);
  if (!place) notFound();

  const country = COUNTRIES.find((c) => c.name === place.country);
  const nearby =
    place.kind === "country"
      ? citiesIn(place.name)
      : [...citiesIn(place.country), ...CITIES.filter((c) => c.region === place.region && c.country !== place.country)].filter((c) => c.slug !== place.slug).slice(0, 8);

  return (
    <PageTransition>
      <JsonLd data={placeServiceLd(place)} />
      <PageHero
        tone={TONES[place.region]}
        sticker="burst"
        crumbs={[
          { name: "Cities", path: "/cities" },
          { name: place.name, path: placeHref(place) },
        ]}
        eyebrow={place.kind === "country" ? `Working with businesses in ${place.name}` : `Working with businesses in ${place.name}, ${place.country}`}
        title={place.headline}
        lead={place.intro}
      >
        <Link href="/contact#note" className="btn btn-pink">
          Get a quote
        </Link>
        <BookCall className="btn btn-line" />
      </PageHero>

      <section className="section" aria-labelledby="hours-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="eyebrow">Shared hours</p>
            <h2 id="hours-title" className="h-section focus-in mt-4">
              When we can talk
            </h2>
            {place.zoneName && <p className="mt-4 text-muted">{`${place.name} has more than one time zone. These times are for ${place.zoneName}.`}</p>}
          </div>
          <div className="card p-6 md:p-9">
            <SharedHours zone={place.zone} place={place.zoneName ?? place.name} />
          </div>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="needs-title">
        <div className="wrap">
          <h2 id="needs-title" className="h-section focus-in max-w-[20ch]">
            What I can build for {place.name}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {place.industries.map((industry, i) => (
              <li key={industry.name} className={`card rise p-6 md:p-7 ${CARDS[i % CARDS.length]}`}>
                <h3 className="text-2xl">{industry.name}</h3>
                <p className="mt-3 text-muted">{industry.need}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Services">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className="chip">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/process" className="chip !bg-yellow">
                How a project runs
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="section !pt-0" aria-labelledby="rules-title">
        <div className="wrap">
          <div className="rim rounded-card p-7 md:p-12">
            <h2 id="rules-title" className="h-section max-w-[22ch]">
              Privacy and accessibility, in plain words
            </h2>
            <div className="prose mt-6">
              <p>{withCitations(place.rules)}</p>
              <p className="text-base text-dim">This is a plain summary to help you plan, not legal advice.</p>
              <ol className="source-list !list-none !gap-1 !pl-0 text-base">
                {place.sources.map((s) => (
                  <li key={s.id} id={`source-${s.id}`} className="grid grid-cols-[2.5rem_1fr] px-2 py-1.5">
                    <span className="font-display font-bold text-pink-deep">[{s.id}]</span>
                    <span>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                        {s.title}
                      </a>
                      <span className="block text-sm text-dim">
                        {s.publisher}. Read on {formatDate(SITE.sourcesRead)}.
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <Faq items={faqsFor(placeHref(place))} title={`Questions from ${place.name}`} />

      {(nearby.length > 0 || country) && (
        <nav aria-label="More places" className="section !pt-0">
          <div className="wrap">
            <h2 className="eyebrow">{place.kind === "country" ? `Cities in ${place.name}` : "Also nearby"}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {place.kind === "city" && country && (
                <li>
                  <Link href={placeHref(country)} className="chip !bg-butter">
                    {country.name}
                  </Link>
                </li>
              )}
              {nearby.map((c) => (
                <li key={c.slug}>
                  <Link href={placeHref(c)} className="chip">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/cities" className="chip !bg-yellow">
                  All cities
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}

      <CtaBand title={`Building something in ${place.name}?`} />
    </PageTransition>
  );
}
