// Small pieces every land is built from.

import { Flower, HotAirBalloon } from "./art";

// A point the road passes through. Its position is set in the stylesheet.
export const Way = ({ at }: { at: string }) => <i data-way className={`way ${at}`} aria-hidden />;

const PETALS = ["#ff5ca8", "#8593ff", "#b98cff"];

// Small flowers that pop up beside the road as it arrives.
export const Flowers = ({ count }: { count: number }) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <span key={i} className={`flower fl${i}`} data-pop aria-hidden>
        <Flower colour={PETALS[i % PETALS.length]} />
      </span>
    ))}
  </>
);

// A hot-air balloon that rises as you scroll past it.
export const Floater = ({ at, body, stripe }: { at: string; body: string; stripe: string }) => (
  <span className={`floater ${at}`} data-float aria-hidden>
    <span>
      <HotAirBalloon body={body} stripe={stripe} />
    </span>
  </span>
);
