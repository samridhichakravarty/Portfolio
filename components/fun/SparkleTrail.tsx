"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { prefs } from "@/lib/prefs";

type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string };

const COLORS = ["#ff2d8d", "#4561ff", "#ffc400", "#9d6bff"];

function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

// A short sparkle trail behind a mouse pointer. Mouse only, off in calm mode and reduced motion.
export function SparkleTrail() {
  const { calm } = useSyncExternalStore(prefs.subscribe, prefs.get, prefs.server);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || calm) return;
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];
    let frame = 0;
    let last = 0;

    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= 0.03;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        star(ctx, p.x, p.y, p.size * p.life + 1);
      }
      frame = particles.length ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 34) return;
      last = now;
      particles.push({
        x: e.clientX + 6,
        y: e.clientY + 10,
        vx: (Math.random() - 0.5) * 0.9,
        vy: Math.random() * 0.7 + 0.2,
        life: 1,
        size: 3 + Math.random() * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      if (particles.length > 40) particles.shift();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("resize", resize);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
  }, [calm]);

  return <canvas ref={ref} aria-hidden className="sparkles deco h-full w-full" />;
}
