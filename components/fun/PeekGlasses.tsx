"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { burstHearts } from "@/components/fun/hearts";

// Tiny pink glasses peeking in from the corner. The eyes follow the pointer. Away from the home
// page they are a switch: take them off and the page goes soft, put them on and it snaps sharp.
export function PeekGlasses() {
  const path = usePathname();
  const [off, setOff] = useState(false);
  const [page, setPage] = useState(path);
  const root = useRef<HTMLElement | null>(null);
  const pupils = useRef<SVGGElement>(null);

  // every page opens clear
  if (page !== path) {
    setPage(path);
    setOff(false);
  }

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const box = root.current?.getBoundingClientRect();
      if (!box || !box.width) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      pupils.current?.setAttribute("transform", `translate(${(dx / d) * 4.5} ${(dy / d) * 4})`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const attach = (el: HTMLElement | null) => {
    root.current = el;
  };

  const art = (
    <svg viewBox="0 0 120 64" className="h-auto w-full overflow-visible drop-shadow-[3px_3px_0_#181818]" aria-hidden focusable="false">
      <g fill="#fff" stroke="#181818" strokeWidth="3">
        <ellipse cx="30" cy="34" rx="24" ry="22" />
        <ellipse cx="90" cy="34" rx="24" ry="22" />
      </g>
      <g ref={pupils} fill="#181818">
        <circle cx="32" cy="36" r="7" />
        <circle cx="88" cy="36" r="7" />
      </g>
      <g className="peek-frames">
        <path d="M54 26q6-6 12 0" fill="none" stroke="#181818" strokeWidth="5" strokeLinecap="round" />
        <g fill="rgba(255,45,141,0.28)" stroke="#ff2d8d" strokeWidth="6">
          <ellipse cx="30" cy="34" rx="24" ry="22" />
          <ellipse cx="90" cy="34" rx="24" ry="22" />
        </g>
      </g>
    </svg>
  );

  if (path === "/") {
    return (
      <div ref={attach} aria-hidden className="peek deco" onClick={(e) => burstHearts(e.clientX, e.clientY)}>
        {art}
      </div>
    );
  }

  return (
    <>
      {off && <div className="blur-veil deco" aria-hidden />}
      <button
        ref={attach}
        type="button"
        className="peek peek-switch deco no-print"
        data-off={off}
        aria-pressed={off}
        aria-label="Take my glasses off"
        onClick={() => setOff(!off)}
      >
        {art}
      </button>
      {off && (
        <p className="peek-say deco" role="status">
          I can&apos;t see! Tap my glasses.
        </p>
      )}
    </>
  );
}
