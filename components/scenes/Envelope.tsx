import { Seal } from "@/components/scenes/Seal";
import { PlaneBack, PlaneFront } from "@/components/world/art";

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
