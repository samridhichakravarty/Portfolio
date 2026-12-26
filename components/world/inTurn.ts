export type Effect = [el: Element, make: () => void];

/*
  Sets up the effects near the screen at once and the others a few at a time while the browser is free.
  Setting them all up together froze the page for a moment as it loaded.
  Returns a function that stops the waiting ones.
*/
export function setUpInTurn(effects: Effect[], run: (work: () => void) => void, done: () => void) {
  // every position is read before anything changes, so the page is laid out only once
  const placed = effects.map(([el, make]) => ({ make, top: el.getBoundingClientRect().top }));
  const near = (top: number) => top > -innerHeight && top < innerHeight * 2;
  run(() => placed.filter((p) => near(p.top)).forEach((p) => p.make()));

  const waiting = placed.filter((p) => !near(p.top)).sort((a, b) => Math.abs(a.top) - Math.abs(b.top));
  const idle = typeof requestIdleCallback === "function";
  let handle = 0;
  const next = () => {
    handle = idle ? requestIdleCallback(batch, { timeout: 200 }) : window.setTimeout(batch, 30);
  };
  const batch = () => {
    const until = performance.now() + 10;
    run(() => {
      while (waiting.length && performance.now() < until) waiting.shift()!.make();
    });
    if (waiting.length) next();
    else done();
  };
  if (waiting.length) next();
  else done();

  return () => {
    if (idle) cancelIdleCallback(handle);
    else clearTimeout(handle);
  };
}
