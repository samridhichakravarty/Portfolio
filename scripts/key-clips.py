#!/usr/bin/env python
"""Turns the art in new-clips/ into cut-outs the site can use.

    python scripts/key-clips.py

Looks for new-clips/me and new-clips/house (pictures) and new-clips/walk,
wave and plane (clips). The background may be flat green, or a blue sky
behind something warm-coloured. Writes public/media/world/*.webp and
components/world/art.json.

Needs numpy, scipy, Pillow and imageio-ffmpeg.
"""

import json
import math
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "new-clips"
OUT = ROOT / "public" / "media" / "world"
MANIFEST = ROOT / "components" / "world" / "art.json"

STILLS = {"me": 900, "house": 800}  # name: height in pixels
CLIPS = {"walk": 420, "wave": 420, "plane": 420}
PICTURES = (".png", ".webp", ".jpg", ".jpeg")
VIDEOS = (".mp4", ".webm", ".mov")


def find(name, endings):
    for ending in endings:
        path = SOURCE / f"{name}{ending}"
        if path.exists():
            return path
    return None


def background(rgb):
    """'green' or 'sky', judged from the two top corners."""
    size = max(8, rgb.shape[1] // 40)
    corners = np.concatenate([rgb[:size, :size].reshape(-1, 3), rgb[:size, -size:].reshape(-1, 3)])
    r, g, b = np.median(corners, axis=0)
    if g > r + 40 and g > b + 40:
        return "green"
    if b > r + 15:
        return "sky"
    sys.exit(f"The background is neither green nor blue sky (corner colour {int(r)}, {int(g)}, {int(b)}).")


def matte(rgb, kind):
    """Returns an RGBA array with the background removed."""
    pixels = rgb.astype(np.float32)
    r, g, b = pixels[..., 0], pixels[..., 1], pixels[..., 2]

    if kind == "green":
        excess = g - np.maximum(r, b)
        alpha = np.clip((70 - excess) / 50, 0, 1)
        solid = alpha > 0.5
    else:
        warm = r - b
        light = 0.299 * r + 0.587 * g + 0.114 * b
        solid = (warm > 6) | (light < 135)
        alpha = None

    # keep the figure, not specks, and close pinholes left by highlights
    labels, count = ndimage.label(solid)
    if count > 1:
        sizes = ndimage.sum(solid, labels, range(1, count + 1))
        solid = np.isin(labels, 1 + np.flatnonzero(sizes >= sizes.max() * 0.02))
    holes, count = ndimage.label(~solid)
    edge = set(np.unique(np.concatenate([holes[0], holes[-1], holes[:, 0], holes[:, -1]])))
    for hole in range(1, count + 1):
        if hole in edge:
            continue
        inside = holes == hole
        # a gap between an arm and the body shows the background; a highlight does not
        blue = float(np.mean((g if kind == "green" else b)[inside] - r[inside]))
        if inside.sum() < 20 or blue < 30:
            solid |= inside

    if alpha is None:
        alpha = ndimage.gaussian_filter(solid.astype(np.float32), 0.8)
        alpha = np.clip((alpha - 0.3) / 0.5, 0, 1)
    else:
        alpha = np.where(solid, np.maximum(alpha, 0.0), 0.0)
        alpha[ndimage.binary_erosion(solid, iterations=2)] = 1

    colour = pixels.copy()
    if kind == "green":
        # green things inside the picture, such as leaves, are not the backdrop
        size = max(8, rgb.shape[1] // 40)
        backdrop = np.median(np.concatenate([rgb[:size, :size].reshape(-1, 3), rgb[:size, -size:].reshape(-1, 3)]), axis=0)
        outline = ndimage.binary_fill_holes(ndimage.binary_closing(solid, iterations=4))
        inside = ndimage.binary_erosion(outline, iterations=3)
        own = inside & (np.sqrt(((pixels - backdrop) ** 2).sum(axis=-1)) > 60)
        alpha[own] = 1
        # take the green glow off everything else
        leaf = own & (g - np.maximum(r, b) > 25)
        colour[..., 1] = np.where(leaf, g, np.minimum(g, np.maximum(r, b) + 8))
    else:
        # repaint the rim with the colour just inside it, so no sky clings to it
        core = ndimage.binary_erosion(solid, iterations=3)
        _, (rows, cols) = ndimage.distance_transform_edt(~core, return_indices=True)
        rim = (alpha > 0) & ~core
        inner = pixels[rows[rim], cols[rim]]
        mix = np.where((pixels[rim][:, 2] - pixels[rim][:, 0])[:, None] > 0, 0.85, 0.25)
        colour[rim] = pixels[rim] * (1 - mix) + inner * mix

        # stray sky between loose strands of hair: recolour it and let it thin out
        bluish = (b - r > 8) & (alpha > 0) & (ndimage.distance_transform_edt(solid) <= 7)
        warm_core = core & (r >= b)
        _, (rows, cols) = ndimage.distance_transform_edt(~warm_core, return_indices=True)
        colour[bluish] = pixels[rows[bluish], cols[bluish]]
        alpha[bluish] *= np.clip(1 - (b - r - 8)[bluish] / 70, 0.2, 1)

    return np.dstack([np.clip(colour, 0, 255), alpha * 255]).astype(np.uint8)


def box_of(rgba):
    rows = np.flatnonzero((rgba[..., 3] > 16).any(axis=1))
    cols = np.flatnonzero((rgba[..., 3] > 16).any(axis=0))
    return cols[0], rows[0], cols[-1] + 1, rows[-1] + 1


def floor_line(rgb, rgba):
    """A glossy floor mirrors the feet: cut at the dark line where the soles touch it."""
    height = rgba.shape[0]
    top = int(height * 0.9)
    light = rgb[top:].astype(np.float32) @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    dark = ((light < 90) & (rgba[top:, :, 3] > 128)).sum(axis=1)
    return top + int(dark.argmax()) if dark.max() > 20 else height


def shrink(rgba, height):
    image = Image.fromarray(rgba, "RGBA")
    width = max(1, round(image.width * height / image.height))
    return image.convert("RGBa").resize((width, height), Image.LANCZOS).convert("RGBA")


def still(name, path, height):
    rgb = np.asarray(Image.open(path).convert("RGB"))
    kind = background(rgb)
    rgba = matte(rgb, kind)
    if kind == "sky":
        rgba[floor_line(rgb, rgba):, :, 3] = 0
    left, top, right, bottom = box_of(rgba)
    cut = shrink(rgba[top:bottom, left:right], min(height, bottom - top))
    cut.save(OUT / f"{name}.webp", quality=90, method=6)
    print(f"{name}: {path.name} -> {cut.width}x{cut.height} ({kind} background)")
    return {"src": f"/media/world/{name}.webp", "w": cut.width, "h": cut.height}


def frames_of(path, rate):
    import imageio_ffmpeg

    with tempfile.TemporaryDirectory() as folder:
        subprocess.run(
            [imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-loglevel", "error", "-i", str(path), "-vf", f"fps={rate}", f"{folder}/%04d.png"],
            check=True,
        )
        return [np.asarray(Image.open(p).convert("RGB")) for p in sorted(Path(folder).glob("*.png"))]


def loop(frames, rate, shortest, longest):
    """The stretch whose end looks most like its start, so it repeats without a jump."""
    small = [np.asarray(Image.fromarray(f).resize((64, 64))).astype(np.float32) for f in frames]
    best = (float("inf"), 0, len(frames))
    for start in range(len(frames)):
        for end in range(start + int(shortest * rate), min(len(frames), start + int(longest * rate) + 1)):
            miss = float(np.abs(small[start] - small[end]).mean())
            if miss < best[0]:
                best = (miss, start, end)
    return frames[best[1] : best[2]]


def clip(name, path, height):
    rate = 16
    frames = frames_of(path, rate)
    if name == "walk":
        frames = loop(frames, rate, 0.7, 2.2)
    elif name == "plane":
        frames = loop(frames, rate, 1.5, 3.0)
    else:
        frames = frames[: int(3.0 * rate)]
    kind = background(frames[0])
    cuts = [matte(f, kind) for f in frames]
    boxes = [box_of(c) for c in cuts]
    left, top = min(b[0] for b in boxes), min(b[1] for b in boxes)
    right, bottom = max(b[2] for b in boxes), max(b[3] for b in boxes)
    small = [shrink(c[top:bottom, left:right], min(height, bottom - top)) for c in cuts]
    w, h = small[0].size
    cols = math.ceil(math.sqrt(len(small)))
    sheet = Image.new("RGBA", (cols * w, math.ceil(len(small) / cols) * h))
    for i, frame in enumerate(small):
        sheet.paste(frame, ((i % cols) * w, (i // cols) * h))
    sheet.save(OUT / f"{name}.webp", quality=82, method=6)
    print(f"{name}: {path.name} -> {len(small)} frames of {w}x{h} ({kind} background)")
    return {"src": f"/media/world/{name}.webp", "w": w, "h": h, "cols": cols, "frames": len(small), "fps": rate}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    art = {}
    for name, height in STILLS.items():
        path = find(name, PICTURES)
        art[name] = still(name, path, height) if path else None
    for name, height in CLIPS.items():
        path = find(name, VIDEOS)
        art[name] = clip(name, path, height) if path else None
    order = ["me", "walk", "wave", "plane", "house"]
    MANIFEST.write_text(json.dumps({k: art[k] for k in order}, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
