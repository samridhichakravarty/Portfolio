export type Tint = "sky" | "blush" | "butter" | "lilac" | "mint" | "white";

type Props = {
  id: string;
  tint: Tint;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

// One section of an inner page: its own soft colour, one heading, one idea.
export function Part({ id, tint, eyebrow, title, intro, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`tint tint-${tint} ${className}`}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={`${id}-title`} className="h-section focus-in">
          {title}
        </h2>
        {intro && <p className="lead mt-4">{intro}</p>}
        <div className="mt-9">{children}</div>
      </div>
    </section>
  );
}
