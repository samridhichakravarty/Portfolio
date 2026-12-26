"use client";

import { useEffect, type RefObject } from "react";

// Browsers fetch a video's poster straight away, so far-down videos only get one as they come near.
export function useDeferredPoster(ref: RefObject<HTMLVideoElement | null>, poster: string) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.poster = poster;
        io.disconnect();
      },
      { rootMargin: "700px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [ref, poster]);
}
