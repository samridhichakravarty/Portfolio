"use client";

import Image from "next/image";
import type { PointerEvent as Press } from "react";
import { ART, type ArtName } from "@/components/fun/art";

type Props = { art: ArtName; className?: string; size?: number; delay?: number; still?: boolean };

function pickUp(press: Press<HTMLSpanElement>) {
  if (press.button !== 0) return;
  const sticker = press.currentTarget;
  const grab = sticker.firstElementChild as HTMLElement;
  const { clientX, clientY } = press;
  sticker.setPointerCapture(press.pointerId);
  sticker.dataset.held = "";

  const move = (e: PointerEvent) => {
    grab.style.translate = `${e.clientX - clientX}px ${e.clientY - clientY}px`;
  };
  const drop = () => {
    sticker.removeEventListener("pointermove", move);
    sticker.removeEventListener("lostpointercapture", drop);
    delete sticker.dataset.held; // first, so that the way back is animated
    grab.style.translate = "";
  };
  sticker.addEventListener("pointermove", move);
  sticker.addEventListener("lostpointercapture", drop);
}

// A decorative sticker you can pick up and drag; it springs back where it was.
export function Sticker({ art, className = "", size = 96, delay = 0, still }: Props) {
  const a = ART[art];
  return (
    <span aria-hidden className={`sticker ${className}`} style={{ width: size }} onPointerDown={pickUp}>
      {/* dragged here, not on the outer box, which the scroll effects move */}
      <span className="grab">
        <span className={still ? "block" : "float block"} style={{ animationDelay: `${delay}s` }}>
          <Image src={a.src} alt="" width={a.width} height={a.height} sizes={`${size}px`} draggable={false} />
        </span>
      </span>
    </span>
  );
}
