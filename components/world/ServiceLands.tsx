import Link from "next/link";
import { serviceBySlug, serviceHref, type ServiceSlug } from "@/lib/services";
import { Cloud, Tree } from "./art";
import { Bloom, CAMPS, Factory, Gadget, Mountain, Robot } from "./art-lands";
import { Floater, Flowers, Way } from "./parts";

// The other four services. Each land shows what you get in its own way.

const service = (slug: ServiceSlug) => serviceBySlug(slug)!;

function Head({ stop, id, slug }: { stop: string; id: string; slug: ServiceSlug }) {
  const s = service(slug);
  return (
    <div className="zone-head" data-pop>
      <p className="zone-stop">{stop}</p>
      <h2 id={id} className="zone-title">
        {s.heading}
      </h2>
      <p className="zone-sum">{s.summary}</p>
    </div>
  );
}

const Go = ({ slug, quote, more }: { slug: ServiceSlug; quote: string; more: string }) => (
  <div className="zone-go" data-pop>
    <Link href="/contact#note" className="toy toy-pink">
      {quote}
    </Link>
    <Link href={serviceHref(slug)} className="toy toy-white">
      {more}
    </Link>
  </div>
);

export function FactoryLand() {
  const s = service("saas");
  return (
    <section className="scene zone factory" data-scene aria-labelledby="saas-h" id="factory-land">
      <Way at="gf0" />
      <div className="factory-top">
        <Head stop="Land 2 of 5: the gadget factory" id="saas-h" slug="saas" />
        <div className="factory-art" data-pop>
          <Factory />
          <Link href={serviceHref("saas")} className="factory-door">
            <span>Step inside</span>
          </Link>
        </div>
      </div>
      <Way at="gf1" />

      <h3 className="zone-label" data-pop>
        What rolls off the belt
      </h3>
      <div className="belt" data-belt>
        <ul className="belt-track" data-track>
          {s.deliverables.map((item, i) => (
            <li key={item} className="gadget">
              <span>{item}</span>
              <Gadget kind={i} />
            </li>
          ))}
        </ul>
      </div>
      <Way at="gf2" />

      <div className="puffs">
        <h3 className="zone-label" data-pop>
          For you if
        </h3>
        <ul>
          {s.fit.map((line) => (
            <li key={line} data-pop>
              <Cloud />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <Go slug="saas" quote="Get a quote for your app" more="Everything about SaaS applications" />
      <Way at="gf3" />
      <Floater at="h5" body="url(#g-lemon)" stripe="#d9c2ff" />
    </section>
  );
}

export function BookLand() {
  const s = service("blog-writing");
  return (
    <section className="scene zone book-land" data-scene aria-labelledby="blogw-h" id="book-land">
      <Way at="bk0" />
      <div className="big-book" data-book>
        <div className="leaf leaf-left">
          <p className="zone-stop">Land 3 of 5: the giant book</p>
          <h2 id="blogw-h" className="zone-title">
            {s.heading}
          </h2>
          <p className="zone-sum">{s.summary}</p>
        </div>
        <div className="leaf leaf-right">
          <h3 className="zone-label">What is inside</h3>
          <ol className="chapters">
            {s.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
      <ul className="bookmarks" aria-label="For you if">
        {s.fit.map((line) => (
          <li key={line} data-pop>
            {line}
          </li>
        ))}
      </ul>
      <Way at="bk1" />
      <Go slug="blog-writing" quote="Get a quote for articles" more="Everything about sourced blogs" />
      <Way at="bk2" />
    </section>
  );
}

export function GardenLand() {
  const s = service("ai-integration");
  return (
    <section className="scene zone garden" data-scene aria-labelledby="ai-h" id="garden-land">
      <Way at="ai0" />
      <div className="garden-top">
        <Head stop="Land 4 of 5: the robot garden" id="ai-h" slug="ai-integration" />
        <div className="gardener">
          <div data-pop>
            <Robot />
          </div>
          <ul aria-label="For you if">
            {s.fit.map((line) => (
              <li key={line} className="say" data-pop>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Way at="ai1" />

      <h3 className="zone-label" data-pop>
        What I can plant in your product
      </h3>
      <ul className="bed">
        {s.deliverables.map((item, i) => (
          <li key={item} className="sprout" data-grow>
            <Bloom kind={i} />
            <span className="stake">{item}</span>
          </li>
        ))}
      </ul>
      <Way at="ai2" />
      <Go slug="ai-integration" quote="Get a quote for an AI feature" more="Everything about AI features" />
      <Way at="ai3" />
      <Tree colour="blue" className="t1" />
      <Tree colour="lilac" className="t2" />
      <Flowers count={4} />
    </section>
  );
}

export function SummitLand() {
  const s = service("seo-management");
  return (
    <section className="scene zone summit" data-scene aria-labelledby="seo-h" id="seo-land">
      <Way at="sm0" />
      <Head stop="Land 5 of 5: SEO mountain" id="seo-h" slug="seo-management" />
      <div className="mountain" data-mountain>
        <Mountain />
        <ol className="camps">
          {s.deliverables.map((item, i) => {
            const camp = CAMPS[i % CAMPS.length];
            return (
              <li key={item} className="camp" data-side={camp.side} style={{ left: `${camp.x / 8}%`, top: `${camp.y / 5.6}%` }}>
                <i aria-hidden>{i + 1}</i>
                <span>{item}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <Way at="sm1" />

      <div className="signposts">
        <h3 className="zone-label" data-pop>
          For you if
        </h3>
        <ul>
          {s.fit.map((line) => (
            <li key={line} data-pop>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="honest" data-pop>
        Nobody can promise first place. I do the work that earns it and report what moved.
      </p>
      <Go slug="seo-management" quote="Get a quote for SEO" more="Everything about SEO management" />
      <Way at="sm2" />
      <Floater at="h6" body="url(#g-pink)" stripe="#fff1a0" />
    </section>
  );
}
