"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyPrefs, prefs } from "@/lib/prefs";

export function Switches() {
  const { rose, calm } = useSyncExternalStore(prefs.subscribe, prefs.get, prefs.server);
  // The head script sets these before paint; this keeps them after React takes over the page.
  useLayoutEffect(() => applyPrefs(prefs.get()), [rose, calm]);

  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2">
      <button type="button" className="switch" aria-pressed={rose} onClick={() => prefs.set({ rose: !rose })}>
        Rose tinted <b aria-hidden>{rose ? "on" : "off"}</b>
      </button>
      <button type="button" className="switch" aria-pressed={calm} onClick={() => prefs.set({ calm: !calm })}>
        Calm mode <b aria-hidden>{calm ? "on" : "off"}</b>
      </button>
    </div>
  );
}
