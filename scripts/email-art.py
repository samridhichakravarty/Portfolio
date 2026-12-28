"""Draws the art behind the email header: sky, sun, clouds, the face and an empty ribbon.
The words are added for each email by lib/mail/header.tsx.
Run from the project folder: python -I scripts/email-art.py ."""
import sys
from PIL import Image, ImageDraw, ImageFilter

root = sys.argv[1].rstrip("/\\")
media = f"{root}/public/media"

SKY_TOP, SKY_LOW = (143, 199, 255), (219, 238, 255)
CREAM = (255, 249, 241)
PINK, PINK_DEEP = (255, 45, 141), (184, 15, 98)
LEMON = (255, 230, 109)


def gradient(size, top, low):
    w, h = size
    strip = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / (h - 1)
        strip.putpixel((0, y), tuple(round(a + (b - a) * t) for a, b in zip(top, low)))
    return strip.resize(size).convert("RGBA")


def over(base, draw_fn, blur=0):
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(layer))
    if blur:
        layer = layer.filter(ImageFilter.GaussianBlur(blur))
    base.alpha_composite(layer)


def circles(base, colour, spots):
    over(base, lambda d: [d.ellipse((x - r, y - r, x + r, y + r), fill=colour) for x, y, r in spots])


def sticker(base, name, centre, width, turn=0):
    art = Image.open(f"{media}/{name}.webp").convert("RGBA")
    art = art.resize((width, round(art.height * width / art.width)), Image.LANCZOS).rotate(turn, Image.BICUBIC, expand=True)
    base.alpha_composite(art, (round(centre[0] - art.width / 2), round(centre[1] - art.height / 2)))


def base():
    # drawn at twice the size of the finished 1200 x 448 picture
    W, H = 2400, 896
    img = gradient((W, H), SKY_TOP, SKY_LOW)

    # sun with a soft glow
    over(img, lambda d: d.ellipse((20, 0, 300, 280), fill=(*LEMON, 150)), blur=40)
    over(img, lambda d: d.ellipse((80, 60, 240, 220), fill=(255, 214, 40, 255)))
    over(img, lambda d: d.ellipse((96, 72, 200, 176), fill=(255, 236, 130, 255)), blur=14)

    circles(img, (255, 255, 255, 235), [(760, 140, 52), (830, 110, 72), (910, 142, 50), (835, 155, 60)])
    circles(img, (255, 255, 255, 200), [(2330, 140, 40), (2375, 122, 54), (2420, 146, 40)])

    # the smiling character in a round window, framed from the top of the hair to just under the chin
    art = Image.open(f"{media}/character-smile.webp").convert("RGBA").crop((0, 74, 1199, 930))
    size = (1060, 757)
    art = art.resize(size, Image.LANCZOS)
    box = (1270, 44, 1270 + size[0], 44 + size[1])
    pad = 20
    frame = (box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad)
    over(img, lambda d: d.rounded_rectangle((frame[0], frame[1] + 24, frame[2], frame[3] + 24), 330, fill=(40, 10, 90, 70)), blur=22)
    over(img, lambda d: d.rounded_rectangle(frame, 330, fill=(255, 255, 255, 255)))
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), 310, fill=255)
    img.paste(art, box[:2], mask)

    # the ribbon, tall enough for two lines
    ribbon = [(56, 240), (1190, 240), (1135, 400), (1190, 560), (56, 560), (112, 400)]
    over(img, lambda d: d.polygon([(x, y + 18) for x, y in ribbon], fill=(*PINK_DEEP, 255)))
    over(img, lambda d: d.polygon(ribbon, fill=(*PINK, 255)))

    sticker(img, "sticker-sparkle", (1140, 165), 150, 8)
    sticker(img, "sticker-heart", (1285, 720), 170, -14)

    # clouds along the bottom, running into the cream page below
    circles(img, (*CREAM, 255), [(40, 905, 120), (230, 930, 130), (420, 915, 85), (600, 945, 135), (830, 920, 95), (1030, 950, 140),
                                 (1270, 925, 90), (1470, 950, 120), (1700, 925, 80), (1900, 955, 135), (2130, 915, 100), (2340, 930, 140)])
    over(img, lambda d: d.rectangle((0, H - 34, W, H), fill=(*CREAM, 255)))

    img.convert("RGB").resize((W // 2, H // 2), Image.LANCZOS).save(f"{root}/public/email/hello-base.jpg", quality=90, optimize=True)


base()
print("drawn public/email/hello-base.jpg")
