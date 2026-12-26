import Link from "next/link";
import { Book } from "@/components/blog/Book";
import { BookCall } from "@/components/BookCall";
import { stripCitations } from "@/components/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { Sticker } from "@/components/fun/Sticker";
import { Collectible } from "@/components/fun/StickerBook";
import { POSTS } from "@/lib/blog";
import { newest, summarise } from "@/lib/blog/helpers";
import { SKILLS } from "@/lib/data";
import { faqsFor } from "@/lib/faqs";
import { faqLd } from "@/lib/schema";
import { SERVICES } from "@/lib/services";
import { TERMS } from "@/lib/terms";
import { BalloonArch, Cloud, Flower, Hills, HotAirBalloon, House, Tree } from "./art";
import { ART } from "./manifest";

/*
  Everything below the clouds. The road is drawn through the points marked data-way,
  in the order they appear here, so moving a point in world.css moves the road.
*/

const web = SERVICES.find((s) => s.slug === "websites")!;

const Way = ({ at }: { at: string }) => <i data-way className={`way ${at}`} aria-hidden />;

const PETALS = ["#ff5ca8", "#8593ff", "#b98cff"];

// Small flowers that pop up beside the road as it arrives.
const Flowers = ({ count }: { count: number }) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <span key={i} className={`flower fl${i}`} data-pop aria-hidden>
        <Flower colour={PETALS[i % PETALS.length]} />
      </span>
    ))}
  </>
);

// A hot-air balloon that rises as you scroll past it.
const Floater = ({ at, body, stripe }: { at: string; body: string; stripe: string }) => (
  <span className={`floater ${at}`} data-float aria-hidden>
    <span>
      <HotAirBalloon body={body} stripe={stripe} />
    </span>
  </span>
);

function Plank({ at, tone, children }: { at: string; tone: "lemon" | "pink" | "lilac"; children: React.ReactNode }) {
  return (
    <div className={`plank ${at}`} data-pop>
      <p className={`board board-${tone}`}>{children}</p>
    </div>
  );
}

export function RoadScene() {
  return (
    <section className="scene road-scene" data-scene aria-labelledby="road-h">
      <div className="horizon" aria-hidden>
        <Hills back="#e3d2ff" front="#ffc9e1" />
      </div>
      <Way at="rs0" />

      <div className="arch" data-pop>
        <BalloonArch />
        <h2 id="road-h" className="ribbon ribbon-blue">
          <span>How it works with me</span>
        </h2>
      </div>
      <Way at="rs1" />

      <Plank at="p1" tone="lemon">
        {TERMS.firstCall}
      </Plank>
      <Way at="rs2" />
      <Plank at="p2" tone="pink">
        {TERMS.ownership}
      </Plank>
      <Way at="rs3" />
      <Plank at="p3" tone="lilac">
        {TERMS.updates}
      </Plank>
      <Link href="/process" className="toy toy-white road-more" data-pop>
        See every step
      </Link>
      <Way at="rs4" />

      <Tree colour="pink" className="t1" />
      <Tree colour="lilac" className="t2" />
      <Tree colour="lemon" className="t3" />
      <Tree colour="blue" className="t4" />
      <Tree colour="pink" className="t5" />
      <Flowers count={6} />
      <Floater at="h1" body="url(#g-pink)" stripe="url(#g-lemon)" />
      <Sticker art="sparkle" size={64} className="s4" delay={0.3} />
      <Collectible art="daisy" size={84} className="s5" />
    </section>
  );
}

export function WebsitesLand() {
  return (
    <section className="scene web-land" data-scene aria-labelledby="web-h">
      <div className="edge" aria-hidden>
        <Hills back="#c9e6ff" front="#e2f2ff" />
      </div>
      <Way at="wl0" />

      <div className="billboard" data-pop>
        <h2 id="web-h" data-split>
          {web.heading}
        </h2>
      </div>
      <p className="summary" data-pop>
        {web.summary}
      </p>
      <Way at="wl1" />

      <div className="house" data-house>
        {ART.house ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="house-art" src={ART.house.src} width={ART.house.w} height={ART.house.h} alt="" loading="lazy" />
        ) : (
          <House />
        )}
        <div className={ART.house ? "screen drive-in" : "screen in-house"}>
          <video data-screen src="/media/pages/work.mp4" poster="/media/pages/work-start.webp" muted loop playsInline preload="none" aria-label="A browser window bursting into charts and messages" />
        </div>
        <Link href="/services/websites" className="door">
          <span>Step inside</span>
        </Link>
      </div>

      <ul className="flags">
        {web.deliverables.map((item, i) => (
          <li key={item} className={`flag f${i}`} data-flag>
            <i className="pole" aria-hidden />
            <span className="cloth">
              <span>{item}</span>
            </span>
          </li>
        ))}
      </ul>
      <Way at="wl2" />

      <div className="fit">
        <h3 data-pop>For you if</h3>
        <ul>
          {web.fit.map((line, i) => (
            <li key={line} className={`bloon b${i}`} data-pop>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <Way at="wl3" />

      <div className="web-go" data-pop>
        <Link href="/quote" className="toy toy-pink">
          Get a quote for your site
        </Link>
        <Link href="/services/websites" className="toy toy-white">
          Everything about websites
        </Link>
      </div>
      <Way at="wl4" />

      <Tree colour="blue" className="t1" />
      <Tree colour="pink" className="t2" />
      <Tree colour="lemon" className="t3" />
      <Tree colour="lilac" className="t4" />
      <Flowers count={6} />
      <Floater at="h2" body="url(#g-blue)" stripe="#d9c2ff" />
      <Sticker art="heart" size={72} className="s6" delay={0.9} />
    </section>
  );
}

// What is in the toolbox, as beads beside the road.
export function Toolbox() {
  return (
    <section className="scene toolbox" data-scene aria-labelledby="tools-h">
      <Way at="tb0" />
      <h2 id="tools-h" className="tools-h" data-split>
        What I work with
      </h2>
      <Way at="tb1" />
      <ul className="kit">
        {SKILLS.map((group, i) => (
          <li key={group.group} className={`tool c${i}`} data-pop>
            <b>{group.group}</b>
            <span>{group.items.join(", ")}</span>
          </li>
        ))}
      </ul>
      <Link href="/skills" className="toy toy-white tools-more" data-pop>
        See every skill
      </Link>
      <Way at="tb2" />
      <Flowers count={4} />
      <Floater at="h4" body="url(#g-lemon)" stripe="url(#g-pink)" />
    </section>
  );
}

// The blog, as a shelf of books. New posts appear here on their own.
export function ReadingRoom() {
  return (
    <section className="scene reading" data-scene aria-labelledby="read-h">
      <Way at="rd0" />
      <div className="read-head" data-pop>
        <h2 id="read-h" className="ribbon ribbon-blue">
          <span>The reading room</span>
        </h2>
        <p>Guides on search, speed, security, privacy and AI. Every claim links to its source.</p>
      </div>
      <ul className="shelves">
        {newest(POSTS)
          .slice(0, 6)
          .map((post) => (
            <Book key={post.slug} post={summarise(post)} pop />
          ))}
      </ul>
      <Way at="rd1" />
      <div className="read-go" data-pop>
        <Link href="/blog" className="toy toy-pink">
          Read all {POSTS.length} articles
        </Link>
        <a href="/blog/feed.xml" className="toy toy-white">
          Follow by RSS
        </a>
      </div>
      <Way at="rd2" />
      <Flowers count={4} />
      <Tree colour="lemon" className="t1" />
      <Tree colour="pink" className="t2" />
    </section>
  );
}

// The ten questions people ask first, as fruit on a tree. Each one opens on tap, with or without script.
export function QuestionTree() {
  const items = faqsFor("/");
  return (
    <section className="scene ask-tree" data-scene aria-labelledby="ask-h">
      <Way at="qt0" />
      <div className="read-head" data-pop>
        <h2 id="ask-h" className="ribbon ribbon-blue">
          <span>Questions clients ask</span>
        </h2>
        <p>Tap a fruit for the answer.</p>
      </div>
      <div className="crown">
        <span className="leaves" aria-hidden />
        <ul className="fruits">
          {items.map((f, i) => (
            <li key={f.q} className={`fruit k${i % 5}`} data-pop>
              <details name="ask">
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
      <Way at="qt1" />
      <div className="trunk" aria-hidden />
      <Way at="qt2" />
      <Flowers count={4} />
      <JsonLd data={faqLd(stripCitations(items))} />
    </section>
  );
}

export function NextStop() {
  return (
    <section className="scene next-stop" data-scene aria-label="Next stop">
      <Way at="ns0" />
      <Link href="/services/saas" className="next-sign" data-pop>
        <small>Next stop</small>
        <span>The gadget factory</span>
        <b>SaaS applications</b>
      </Link>
      <div className="next-go" data-pop>
        <Link href="/contact" className="toy toy-lemon">
          Say hello
        </Link>
        <BookCall className="toy toy-pink" label="Book a free call" />
      </div>
      <Way at="ns1" />
      <Floater at="h3" body="#b98cff" stripe="url(#g-pink)" />
      <div className="bank" aria-hidden>
        <Cloud className="c1" />
        <Cloud className="c2" />
        <Cloud className="c3" />
      </div>
    </section>
  );
}
