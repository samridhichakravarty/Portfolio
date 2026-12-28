import Link from "next/link";
import { withCitations } from "@/components/blog/cite";
import { JsonLd } from "@/components/site/JsonLd";
import { faqLd } from "@/lib/schema";
import type { Faq as Item } from "@/lib/faqs/types";

type Props = { items: Item[]; title?: React.ReactNode; intro?: string; id?: string; ld?: boolean };

export const stripCitations = (items: Item[]) => items.map((f) => ({ q: f.q, a: f.a.replace(/\s*\[\d+\]/g, "") }));

// Native <details>, so every answer is in the HTML and opens without JavaScript. One answer per group is open.
export function FaqList({ items, group }: { items: Item[]; group: string }) {
  return (
    <ol className="faq">
      {items.map((f) => (
        <li key={f.q}>
          <details name={group}>
            <summary>
              <h3>{f.q}</h3>
              <span aria-hidden className="plus" />
            </summary>
            <p className="answer">{withCitations(f.a)}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}

// `ld` off when the page sends one combined list to search engines itself.
export function Faq({ items, title = "Questions clients ask", intro, id = "faq", ld = true }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow">{items.length} questions</p>
          <h2 id={`${id}-title`} className="h-section focus-in mt-4">
            {title}
          </h2>
          {intro && <p className="lead mt-4">{intro}</p>}
          <p className="mt-6 text-muted">
            Something else?{" "}
            <Link href="/contact" className="link">
              Ask me directly
            </Link>
            .
          </p>
        </div>
        <FaqList items={items} group={id} />
      </div>
      {ld && <JsonLd data={faqLd(stripCitations(items))} />}
    </section>
  );
}
