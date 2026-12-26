"use client";

import { useState } from "react";
import { Mark } from "@/components/ui/Icons";

export function EyeChart({ children }: { children: React.ReactNode }) {
  const [blurry, setBlurry] = useState(false);
  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button type="button" className="chip" aria-pressed={blurry} onClick={() => setBlurry((v) => !v)}>
          <Mark className="h-3.5 w-7" />
          {blurry ? "Put your glasses on" : "Take your glasses off"}
        </button>
      </div>
      <div className={blurry ? "eye-chart is-blurry" : "eye-chart"}>{children}</div>
    </div>
  );
}
