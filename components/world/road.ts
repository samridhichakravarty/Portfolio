export type Point = { x: number; y: number };

type Bend = [Point, Point, Point, Point]; // start, two handles, end

const STEPS = 32; // places measured along each bend

// A smooth curve through the points that never turns back uphill.
export function curveThrough(points: Point[]) {
  return points.slice(1).map((c, i): Bend => {
    const a = points[i - 1] ?? points[i];
    const b = points[i];
    const e = points[i + 2] ?? c;
    const hold = (y: number) => Math.min(c.y, Math.max(b.y, y));
    return [b, { x: b.x + (c.x - a.x) / 6, y: hold(b.y + (c.y - a.y) / 6) }, { x: c.x - (e.x - b.x) / 6, y: hold(c.y - (e.y - b.y) / 6) }, c];
  });
}

export const pathOf = (start: Point, bends: Bend[]) =>
  `M${start.x} ${start.y}${bends.map(([, p, q, end]) => ` C${p.x} ${p.y} ${q.x} ${q.y} ${end.x} ${end.y}`).join("")}`;

// Returns how far along the road a given height is first reached. It is worked out from the curve itself,
// because asking the browser to walk the finished path hundreds of times was slow on every page load.
export function surveyRoad(start: Point, bends: Bend[], total: number) {
  const along = [0];
  const heights = [start.y];
  let from = start;
  for (const [p0, p1, p2, p3] of bends) {
    for (let step = 1; step <= STEPS; step++) {
      const t = step / STEPS;
      const u = 1 - t;
      const mix = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
      const to = { x: mix(p0.x, p1.x, p2.x, p3.x), y: mix(p0.y, p1.y, p2.y, p3.y) };
      along.push(along[along.length - 1] + Math.hypot(to.x - from.x, to.y - from.y));
      heights.push(Math.max(heights[heights.length - 1], to.y));
      from = to;
    }
  }
  // agree with the browser's own measure of the whole length
  const scale = total / (along[along.length - 1] || 1);

  return (y: number) => {
    let low = 0;
    let high = heights.length - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (heights[mid] < y) low = mid + 1;
      else high = mid;
    }
    if (low === 0) return 0;
    const span = heights[low] - heights[low - 1];
    const part = span ? Math.min(1, Math.max(0, (y - heights[low - 1]) / span)) : 1;
    return (along[low - 1] + (along[low] - along[low - 1]) * part) * scale;
  };
}
