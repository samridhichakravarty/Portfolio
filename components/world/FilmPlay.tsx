"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/ui/Icons";

// The still version of Home plays each film with the site's own round button, not the browser's player bar.
// With movement on, scrolling plays the films and the button is put away.
export function FilmPlay({ name }: { name: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const video = button.current?.parentElement?.querySelector("video");
    if (!video || document.documentElement.classList.contains("motion")) return;
    if (video.paused || video.ended) video.play().catch(() => {});
    else video.pause();
  };

  useEffect(() => {
    const video = button.current?.parentElement?.querySelector("video");
    if (!video) return;
    const update = () => setPlaying(!video.paused && !video.ended);
    const events = ["play", "pause", "ended", "emptied"];
    events.forEach((e) => video.addEventListener(e, update));
    // a tap on the film itself does the same as the button
    video.addEventListener("click", toggle);
    update();
    return () => {
      events.forEach((e) => video.removeEventListener(e, update));
      video.removeEventListener("click", toggle);
    };
  }, []);

  return (
    <button ref={button} type="button" className="reel-play" aria-label={`${playing ? "Pause" : "Play"} the film: ${name}`} onClick={toggle}>
      {playing ? <Pause className="reel-icon" /> : <Play className="reel-icon" />}
    </button>
  );
}
