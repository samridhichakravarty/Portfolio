// The outline of the pink glasses in the portrait, traced in portrait pixels (960 x 1050).
// The hero zoom, the X-ray lens and the page transition all use this one shape.

export const PORTRAIT = { w: 960, h: 1050 };

export const GLASSES: ReadonlyArray<readonly [number, number]> = [
  [300, 391], [333, 377], [375, 371], [420, 365], [470, 354], [520, 345], [570, 341], [603, 345],
  [616, 358], [624, 385], [625, 408], [615, 424], [595, 436], [570, 446], [540, 454], [510, 457],
  [490, 455], [480, 446], [465, 426], [450, 409], [435, 405], [425, 409], [418, 418], [411, 440],
  [406, 458], [395, 468], [378, 473], [355, 474], [333, 470], [315, 460], [305, 440], [298, 415],
];

// Where the zoom flies to (the right-hand lens) and a rectangle that fits inside that lens.
export const LENS_FOCUS = { x: 545, y: 400 };
export const LENS_INNER = { w: 120, h: 46 };

const xs = GLASSES.map((p) => p[0]);
const ys = GLASSES.map((p) => p[1]);
export const GLASSES_BOX = {
  x: Math.min(...xs),
  y: Math.min(...ys),
  w: Math.max(...xs) - Math.min(...xs),
  h: Math.max(...ys) - Math.min(...ys),
};

// Same outline centred on (0, 0) with width 1, for drawing the lens at any size.
export const GLASSES_UNIT: ReadonlyArray<readonly [number, number]> = GLASSES.map(([x, y]) => [
  (x - (GLASSES_BOX.x + GLASSES_BOX.w / 2)) / GLASSES_BOX.w,
  (y - (GLASSES_BOX.y + GLASSES_BOX.h / 2)) / GLASSES_BOX.w,
]);

export const unitPath = (cx: number, cy: number, width: number) =>
  GLASSES_UNIT.map(([x, y], i) => `${i ? "L" : "M"}${(cx + x * width).toFixed(1)} ${(cy + y * width).toFixed(1)}`).join(" ") + " Z";

// A simplified mark for the logo and icons (48 x 24).
export const MARK_PATH =
  "M2 8.5C8 5 17 4 24 4c8 0 15-2.2 22-.6l-.4 6.4C44.6 17.6 38.4 21 32.4 21c-4.6 0-5.6-6.6-8.4-7.4-2.8.8-3.4 7.4-9.4 7.4C7.6 21 3 16.4 2 8.5Z";
