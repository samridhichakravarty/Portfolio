"use client";

import { useState } from "react";
import { Phone } from "@/components/ui/Icons";
import { SITE } from "@/lib/site";

/*
  On phones this dials. Computers often can't, so it also copies the number to paste into a phone.
  The number itself is never printed on the page.
*/
export function CallButton({ className = "btn btn-line", label = "Call" }: { className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={`tel:${SITE.phone}`}
      className={className}
      onClick={() => {
        if (matchMedia("(pointer: coarse)").matches) return;
        navigator.clipboard?.writeText(SITE.phone).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2400);
          },
          () => {},
        );
      }}
    >
      <Phone /> <span aria-live="polite">{copied ? "Number copied" : label}</span>
    </a>
  );
}
