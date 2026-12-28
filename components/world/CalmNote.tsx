"use client";

import { prefs } from "@/lib/prefs";

// Shown only while Calm mode is on, so a visitor knows why nothing moves and can switch it back.
export function CalmNote() {
  return (
    <p className="calm-note">
      <span>Calm mode is on.</span>
      <button type="button" className="toy toy-lemon toy-small" onClick={() => prefs.set({ calm: false })}>
        Turn movement on
      </button>
    </p>
  );
}
