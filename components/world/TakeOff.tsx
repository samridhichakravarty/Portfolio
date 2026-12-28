import Link from "next/link";
import type { CSSProperties } from "react";
import { BookCall } from "@/components/BookCall";
import { Sticker } from "@/components/fun/Sticker";
import { Actor, Sprite } from "./Actor";
import { BalloonBunch, Cloud, PlaneBack, PlaneFront } from "./art";
import { CalmNote } from "./CalmNote";
import { FilmPlay } from "./FilmPlay";
import { ART } from "./manifest";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// left, top, width (all in %), and seconds for one crossing
const DRIFT = [
  [4, 12, 17, 90],
  [62, 6, 12, 120],
  [78, 34, 20, 100],
  [24, 58, 13, 140],
] as const;

// Clouds that rush past on the way down: x and y from the middle of the screen (%), width (vmax)
const DIVE = [
  [-24, -12, 34],
  [26, -18, 28],
  [-30, 20, 40],
  [32, 16, 36],
  [-6, -30, 26],
  [8, 28, 44],
] as const;

// The two opening films, played by scrolling.
const FILMS = [
  {
    id: "hello",
    caption: "Hello there",
    label: "Samridhi pops up against a blue sky and tilts their pink glasses, then a laptop, a graduation cap and books appear",
  },
  {
    id: "tech",
    caption: "What I build with",
    label: "Samridhi in an office while icons for JavaScript, Python, Next.js, Node.js and Git float around them",
  },
] as const;

/*
  The opening. The two films play as you scroll, then the character hops onto a
  paper plane, dives through the clouds and lands where the road starts.
*/
export function TakeOff() {
  return (
    <section className="takeoff scene" data-takeoff aria-label="Hello">
      <div className="stage" data-stage>
        <div className="sky" data-sky aria-hidden>
          <span className="sun" />
          {DRIFT.map(([left, top, width, seconds], i) => (
            <span key={i} className="drift" style={vars({ left: `${left}%`, top: `${top}%`, width: `${width}vw`, "--t": `${seconds}s` })}>
              <Cloud />
            </span>
          ))}
        </div>

        <div className="hero" data-hero>
          <h1 className="hero-title" aria-label="Samridhi Chakravarty, freelance web developer and SEO manager">
            <span className="word" data-word aria-hidden>
              {[..."Samridhi"].map((letter, i) => (
                <span key={i} className="ltr-in" style={vars({ "--i": i })}>
                  <span className="ltr" data-l={letter}>
                    <span>{letter}</span>
                  </span>
                </span>
              ))}
            </span>
            {/* not shown, but part of the heading for search engines and screen readers */}
            <span className="sr-only"> Chakravarty, freelance web developer and SEO manager</span>
          </h1>
        </div>

        <CalmNote />

        <div className="film" data-films>
          <div className="frame" data-frame>
            {FILMS.map((film) => (
              <figure key={film.id} className={`reel reel-${film.id}`} data-reel={film.id}>
                <video data-intro={film.id} src={`/media/intro/${film.id}.mp4`} poster={`/media/intro/${film.id}.webp`} muted playsInline preload="metadata" aria-label={film.label} />
                <FilmPlay name={film.caption} />
                <figcaption>{film.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <span className="stander" data-stander aria-hidden>
          <Actor pose="wave" />
        </span>

        <div className="flyer" data-flyer>
          <p className="tow" data-tow>
            <span>I build websites, SaaS apps and blogs with sources, and I manage SEO.</span>
          </p>
          <span className="ride" data-ride aria-hidden>
            <span className="ride-drawn" data-ride-drawn>
              <PlaneBack />
              <span className="rider" data-rider>
                <Actor pose="still" />
              </span>
              <PlaneFront />
            </span>
            {ART.plane && <Sprite sheet={ART.plane} pose="plane" />}
            <i className="seat" data-seat />
          </span>
        </div>

        <div className="dive" aria-hidden>
          {DIVE.map(([x, y, width], i) => (
            <span key={i} className="dive-cloud" data-dive data-x={x} data-y={y} style={vars({ "--w": width })}>
              <Cloud />
            </span>
          ))}
        </div>

        <p className="sky-note" data-note>
          <Cloud />
          <span>
            Working with clients everywhere.
            <b>The first call is free.</b>
          </span>
        </p>

        <span className="dropper" data-dropper aria-hidden>
          <span className="bunch" data-bunch>
            <BalloonBunch />
          </span>
          <Actor pose="still" />
        </span>

        <div className="takeoff-cta" data-cta>
          <BookCall className="toy toy-pink" label="Free first call" />
          <Link href="/contact#note" className="toy toy-lemon">
            Get a quote
          </Link>
        </div>

        <a className="skip-intro" data-skip href="#road-h">
          Skip intro
        </a>

        <Sticker art="burst" size={92} className="s1" delay={0.4} />
        <Sticker art="daisy" size={104} className="s2" delay={1.1} />
        <Sticker art="smile" size={96} className="s3" delay={0.8} />
      </div>
    </section>
  );
}
