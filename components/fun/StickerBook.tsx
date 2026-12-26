"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ART } from "@/components/fun/art";
import { burstHearts } from "@/components/fun/hearts";
import { prefs } from "@/lib/prefs";

// Three stickers hide around the site: on the home page, among the work and on the contact page.
const BOOK = ["daisy", "burst", "heart"] as const;
type Collectable = (typeof BOOK)[number];

const TOAST = "sc-toast";
export const toast = (message: string) => dispatchEvent(new CustomEvent(TOAST, { detail: message }));

const useGot = () => useSyncExternalStore(prefs.subscribe, prefs.get, prefs.server).got;

export function Collectible({ art, className = "", size = 72 }: { art: Collectable; className?: string; size?: number }) {
  const got = useGot();
  const have = got.includes(art);
  const a = ART[art];
  return (
    <button
      type="button"
      data-got={have}
      className={`collectible ${className}`}
      style={{ width: size }}
      aria-label={have ? `The ${art} sticker is in your sticker book` : `Collect the ${art} sticker`}
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        burstHearts(box.left + box.width / 2, box.top + box.height / 2);
        const now = prefs.get().got;
        if (now.includes(art)) return toast("Already in your sticker book.");
        const next = [...now, art];
        prefs.set({ got: next });
        toast(next.length === BOOK.length ? "All three collected. You have a good eye!" : `Collected: ${next.length} of ${BOOK.length} stickers.`);
      }}
    >
      <Image src={a.src} alt="" width={a.width} height={a.height} sizes={`${size}px`} draggable={false} />
    </button>
  );
}

export function StickerCount() {
  const got = useGot();
  return (
    <div className="flex items-center gap-3">
      <span className="font-bold">
        Sticker book {BOOK.filter((b) => got.includes(b)).length} of {BOOK.length}
      </span>
      {/* stickers still to be found show as faint outlines */}
      <span className="flex items-center gap-2" aria-hidden>
        {BOOK.map((b) => (
          <Image key={b} src={ART[b].src} alt="" width={ART[b].width} height={ART[b].height} sizes="36px" className={`h-auto w-9 ${got.includes(b) ? "" : "opacity-30 grayscale"}`} />
        ))}
      </span>
    </div>
  );
}

export function StickerToast() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 2800);
    };
    addEventListener(TOAST, show);
    return () => {
      removeEventListener(TOAST, show);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div role="status" aria-live="polite">
      {message && (
        <p key={message} className="toast">
          {message}
        </p>
      )}
    </div>
  );
}
