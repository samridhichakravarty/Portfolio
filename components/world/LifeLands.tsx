import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { CallButton } from "@/components/ui/CallButton";
import { DEMOS } from "@/components/work/Demos";
import { FREELANCE, PROJECTS, ROLES } from "@/lib/data";
import { Cloud, Tree } from "./art";
import { Car } from "./art-lands";
import { Letter } from "./Letter";
import { Floater, Flowers, Way } from "./parts";

// After the five services: things built, the jobs so far, freelance work and a place to write.

export function WorkStreet() {
  return (
    <section className="scene zone street" data-scene aria-labelledby="work-h" id="work-street">
      <Way at="st0" />
      <div className="zone-head mid" data-pop>
        <h2 id="work-h" className="ribbon ribbon-blue">
          <span>Work street</span>
        </h2>
        <p className="zone-sum">Two products I built from end to end.</p>
      </div>
      <Way at="st1" />
      <ul className="bills">
        {PROJECTS.map((project) => {
          const Demo = DEMOS[project.slug];
          return (
            <li key={project.slug} className="bill">
              <div className="poster">
                <div className="face face-screen">
                  <Demo />
                </div>
                <span className="sketch">Illustration</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.kind}</p>
              <Link href={`/work/${project.slug}`} className="toy toy-white toy-small">
                How it was built
              </Link>
            </li>
          );
        })}
      </ul>
      <Way at="st2" />
      <div className="car-lane" aria-hidden>
        <span className="car" data-car>
          <Car />
        </span>
      </div>
      <div className="zone-go" data-pop>
        <Link href="/work" className="toy toy-pink">
          See all the work
        </Link>
      </div>
      <Way at="st3" />
      <Tree colour="pink" className="t1" />
      <Tree colour="lemon" className="t2" />
    </section>
  );
}

const Stars = () => (
  <span className="stars" aria-hidden>
    {[0, 1, 2].map((i) => (
      <svg key={i} viewBox="0 0 24 24" focusable="false">
        <path d="m12 2 3 6.6 7 .8-5.2 4.9 1.4 7.1L12 17.8l-6.2 3.6 1.4-7.1L2 9.4l7-.8Z" />
      </svg>
    ))}
  </span>
);

// Jobs and internships, oldest first.
const LEVELS = [...ROLES].reverse();

export function ClimbLand() {
  return (
    <section className="scene zone climb" data-scene aria-labelledby="climb-h" id="climb-land">
      <Way at="cl0" />
      <div className="zone-head mid" data-pop>
        <h2 id="climb-h" className="ribbon ribbon-blue">
          <span>The climb so far</span>
        </h2>
        <p className="zone-sum">Every level is a real job. Tap one to see what I did.</p>
      </div>
      <Way at="cl1" />
      <ol className="levels">
        {LEVELS.map((role, i) => (
          <li key={role.slug} className="level" data-pop>
            <Stars />
            <span className="node" aria-hidden>
              {i + 1}
            </span>
            <details name="level">
              <summary>
                <h3>{role.title}</h3>
                <span>{role.org}</span>
                <small>{role.dates}</small>
              </summary>
              <div>
                <p>{role.summary}</p>
                <p>{role.forClients}</p>
                <Link href={`/experience/${role.slug}`}>The full story of this level</Link>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <Way at="cl2" />
      <div className="zone-go" data-pop>
        <Link href="/resume" className="toy toy-lemon">
          Open the résumé
        </Link>
        <Link href="/experience" className="toy toy-white">
          All experience
        </Link>
      </div>
      <Way at="cl3" />
      <Floater at="h7" body="url(#g-blue)" stripe="url(#g-lemon)" />
    </section>
  );
}

export function FreelanceCamp() {
  return (
    <section className="scene zone freelance" data-scene aria-labelledby="free-h" id="freelance-work">
      <Way at="fw0" />
      <div className="zone-head mid" data-pop>
        <p className="zone-stop">This is where you come in</p>
        <h2 id="free-h" className="ribbon ribbon-blue">
          <span>Freelance work</span>
        </h2>
        <p className="zone-sum">{FREELANCE.summary}</p>
      </div>
      <Way at="fw1" />
      <ul className="desk">
        {FREELANCE.did.map((d, i) => (
          <li key={d} className={`board ${["", "board-pink", "board-lilac"][i % 3]}`} data-pop>
            {d}
          </li>
        ))}
      </ul>
      <p className="honest" data-pop>
        {FREELANCE.dates} of freelance work. Client names stay private.
      </p>
      <div className="zone-go" data-pop>
        <Link href="/contact#note" className="toy toy-pink">
          Start a project
        </Link>
        <Link href="/experience/freelance" className="toy toy-white">
          About my freelance work
        </Link>
      </div>
      <Way at="fw2" />
      <Tree colour="lemon" className="t1" />
    </section>
  );
}

export function PostOffice() {
  const canSend = Boolean(process.env.RESEND_API_KEY);
  return (
    <section className="scene zone post-office" data-scene aria-labelledby="post-h" id="post-office">
      <Way at="po0" />
      <div className="zone-head mid" data-pop>
        <h2 id="post-h" className="ribbon ribbon-blue">
          <span>The post office</span>
        </h2>
        <p className="zone-sum">{canSend ? "Write a line, add your email and send it." : "Write a line. It opens in WhatsApp or your email, ready to send."}</p>
      </div>
      <Way at="po1" />
      <div className="envelope" data-envelope>
        <span className="env-back" aria-hidden />
        <span className="env-flap" data-flap aria-hidden />
        <Letter canSend={canSend} />
        <span className="env-front" aria-hidden />
      </div>
      <Way at="po2" />
      <div className="zone-go" data-pop>
        <BookCall className="toy toy-pink" label="Book a free call" />
        <CallButton className="toy toy-white" label="Call me" />
      </div>
      <Flowers count={4} />
      <div className="bank" aria-hidden>
        <Cloud className="c1" />
        <Cloud className="c2" />
        <Cloud className="c3" />
      </div>
    </section>
  );
}
