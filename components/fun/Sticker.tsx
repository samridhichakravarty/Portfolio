"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ART, type ArtName } from "@/components/fun/art";

type Props = { art: ArtName; className?: string; size?: number; delay?: number; still?: boolean };

// A decorative sticker you can pick up and drag; it springs back where it was.
export function Sticker({ art, className = "", size = 96, delay = 0, still }: Props) {
  const a = ART[art];
  return (
    <motion.span
      aria-hidden
      className={`sticker ${className}`}
      style={{ width: size }}
      drag
      dragSnapToOrigin
      dragElastic={0.8}
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.18, rotate: 8 }}
    >
      <span className={still ? "block" : "float block"} style={{ animationDelay: `${delay}s` }}>
        <Image src={a.src} alt="" width={a.width} height={a.height} sizes={`${size}px`} draggable={false} />
      </span>
    </motion.span>
  );
}
