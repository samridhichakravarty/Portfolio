import { PlaneBack, PlaneFront } from "@/components/world/art";

// A heart pressed into a blob of pink wax.
export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      <path d="M24 2c5 0 6 4 11 5s10 3 10 9-4 7-3 12-1 12-7 12-6 5-12 5-8-5-13-6S2 34 4 28 2 18 6 13s8-3 11-6 3-5 7-5Z" fill="#e81e7c" />
      <circle cx="24" cy="24" r="15" fill="#ff4f9f" />
      <path d="M24 33c-13-8-10-18-3.6-18 2 0 3 1.200 3.600 2.800.6-1.600 1.600-2.800 3.600-2.800C34 15 37 25 24 33Z" fill="#fff" />
    </svg>
  );
}

// A letter that folds into a sealed envelope and rides a paper plane. The drawings need <Defs /> on the page.
export function Envelope({ className = "" }: { className?: string }) {
  return (
    <div className={`mailer ${className}`} aria-hidden>
      <div className="mailer-craft mailer-craft-back">
        <PlaneBack />
      </div>
      <div className="mailer-body">
        <span className="mailer-back" />
        <span className="mailer-letter">
          {["top", "mid", "low"].map((third) => (
            <span key={third} className={`mailer-third mailer-${third}`}>
              <i />
              <i />
              <i />
            </span>
          ))}
        </span>
        <span className="mailer-front" />
        <span className="mailer-flap" />
        <Seal className="mailer-seal" />
      </div>
      <div className="mailer-craft mailer-craft-front">
        <PlaneFront />
      </div>
    </div>
  );
}
