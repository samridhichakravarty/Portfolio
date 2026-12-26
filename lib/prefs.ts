// What the site remembers on the visitor's own device: the two display switches and the sticker book.
// Nothing here leaves the browser.

export type Prefs = { rose: boolean; calm: boolean; got: string[] };

const KEY = "sc-prefs";
const EMPTY: Prefs = { rose: false, calm: false, got: [] };

// Runs in <head> before the first paint, so a saved switch never flashes.
// "motion" means the scroll scenes will run: calm is off and the device allows movement.
export const PREFS_SCRIPT = `(function(){var p={};try{p=JSON.parse(localStorage.getItem("${KEY}")||"{}")}catch(e){}var c=document.documentElement.classList;if(p.rose)c.add("rose");if(p.calm)c.add("calm");else if(!matchMedia("(prefers-reduced-motion: reduce)").matches)c.add("motion")})()`;

let cache: Prefs = EMPTY;
let seen: string | null | undefined;
const listeners = new Set<() => void>();

function read(): Prefs {
  let raw: string | null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw === seen) return cache;
  seen = raw;
  try {
    const stored = JSON.parse(raw ?? "{}") as Partial<Prefs>;
    cache = { rose: !!stored.rose, calm: !!stored.calm, got: Array.isArray(stored.got) ? stored.got : [] };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

export function applyPrefs(p: Prefs) {
  const root = document.documentElement.classList;
  root.toggle("rose", p.rose);
  root.toggle("calm", p.calm);
  root.toggle("motion", !p.calm && !matchMedia("(prefers-reduced-motion: reduce)").matches);
}

export const prefs = {
  get: read,
  server: () => EMPTY,
  subscribe(listener: () => void) {
    listeners.add(listener);
    addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      removeEventListener("storage", listener);
    };
  },
  set(patch: Partial<Prefs>) {
    cache = { ...read(), ...patch };
    try {
      seen = JSON.stringify(cache);
      localStorage.setItem(KEY, seen);
    } catch {
      seen = null; // storage is blocked: keep the choice for this visit only
    }
    applyPrefs(cache);
    listeners.forEach((l) => l());
  },
};
