import { Figure } from "./art";
import { ART, type Sheet } from "./manifest";

// A sheet of frames on a canvas. WorldMotion decides which frame to draw.
export function Sprite({ sheet, pose }: { sheet: Sheet; pose: "walk" | "wave" | "plane" }) {
  return <canvas className={`sprite sprite-${pose}`} data-sheet={JSON.stringify(sheet)} data-pose={pose} width={sheet.w} height={sheet.h} aria-hidden />;
}

// The character: a moving sheet if one exists, else the cut-out picture, else the drawn stand-in.
export function Actor({ pose }: { pose: "walk" | "wave" | "still" }) {
  const sheet = pose === "still" ? null : ART[pose];
  if (sheet) return <Sprite sheet={sheet} pose={pose as "walk" | "wave"} />;
  // eslint-disable-next-line @next/next/no-img-element
  if (ART.me) return <img className="figure me" src={ART.me.src} width={ART.me.w} height={ART.me.h} alt="" />;
  return <Figure className={pose === "wave" ? "waving" : ""} />;
}
