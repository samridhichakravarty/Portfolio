import Link from "next/link";
import { ART, type ArtName } from "@/components/fun/art";
import { Sticker } from "@/components/fun/Sticker";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbLd } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm font-medium">
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-pink-deep">✿</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="font-bold">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}

const TONES = { sky: "tone-sky", blush: "tone-blush", butter: "tone-butter", lilac: "tone-lilac" } as const;
export type Tone = keyof typeof TONES;

type Props = {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  media?: React.ReactNode;
  children?: React.ReactNode;
  tone?: Tone;
  sticker?: ArtName;
};

export function PageHero({ crumbs, eyebrow, title, lead, media, children, tone = "blush", sticker }: Props) {
  return (
    <header className={`band relative pb-20 pt-28 md:pb-24 md:pt-32 ${TONES[tone]}`}>
      <div className="wrap relative">
        <Breadcrumbs items={crumbs} />
        <div className={media ? "mt-10 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]" : "mt-10"}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h-page mt-5 max-w-[18ch]">{title}</h1>
            {lead && <p className="lead mt-6">{lead}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {media}
        </div>
        {sticker && !media && <Sticker art={sticker} size={ART[sticker].width > 300 ? 150 : 110} className="deco bottom-0 right-4 max-md:hidden" />}
      </div>
    </header>
  );
}
