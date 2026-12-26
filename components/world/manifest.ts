// Which of the real art files exist. scripts/key-clips.py rewrites art.json
// after cutting the green background out of the files in new-clips/.
import data from "./art.json";

export type Still = { src: string; w: number; h: number };
// A grid of equally sized frames, read left to right, top to bottom.
export type Sheet = Still & { cols: number; frames: number; fps: number };

type Manifest = { me: Still | null; walk: Sheet | null; wave: Sheet | null; plane: Sheet | null; house: Still | null };

export const ART = data as Manifest;
