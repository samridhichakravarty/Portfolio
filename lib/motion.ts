import { prefs } from "@/lib/prefs";

// Whether things on this device should move right now.
export const moving = () => !prefs.get().calm && !matchMedia("(prefers-reduced-motion: reduce)").matches;
