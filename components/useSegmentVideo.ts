"use client";

import { useCallback, useEffect, useRef } from "react";

export type Segment = { start: number; end: number; loop?: boolean; then?: Segment };

/*
  Plays parts of one short clip on demand. Frames are checked with requestAnimationFrame so cuts are tight,
  and nothing plays (or downloads) until the video is near the screen.
*/
export function useSegmentVideo(initial: Segment) {
  const ref = useRef<HTMLVideoElement>(null);
  const segment = useRef<Segment>(initial);
  const visible = useRef(false);
  const raf = useRef(0);

  const run = useCallback(() => {
    const video = ref.current;
    if (!video || !visible.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = segment.current;
    if (video.currentTime < s.start || video.currentTime >= s.end - 0.04) video.currentTime = s.start;
    video.play().catch(() => {});
    cancelAnimationFrame(raf.current);
    const tick = () => {
      const current = segment.current;
      if (video.currentTime >= current.end - 0.04) {
        if (current.then) {
          segment.current = current.then;
          video.currentTime = current.then.start;
        } else if (current.loop) {
          video.currentTime = current.start;
        } else {
          video.pause();
          return;
        }
      }
      if (!video.paused) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  const play = useCallback(
    (next: Segment) => {
      segment.current = next;
      const video = ref.current;
      if (video && video.readyState > 0) video.currentTime = next.start;
      run();
    },
    [run],
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) run();
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [run]);

  return { ref, play };
}
