#!/usr/bin/env python3
"""Make the two home-page portraits from assets/img/prof_pic.jpg.

    python3 bin/make_portrait.py [output-folder]

Writes, by default into assets/pixel/:
    portrait-dither.png  100x125 cells, six warm greys, ordered dither
    portrait-photo.webp  the same crop of the photo in colour

Both use CROP, so they line up when one fades into the other. The page shows them
at 200x250 CSS px, the PNG with `image-rendering: pixelated` (2 CSS px per cell).
Needs only Pillow (9.1 or newer). There is no randomness: the same photo and the
same Pillow version always give the same files.

The face is small and evenly lit in the photo, so it gets its own tone curve, its
thin glasses rims are strengthened and the shade on the upper lip is eased before
downsampling. All coordinates below are pixels of the 800x1067 source: a different
photo needs new ones.
"""

import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "assets/img/prof_pic.jpg"
OUTPUT = ROOT / "assets/pixel"

CROP = (172, 276, 320, 400)  # x, y, width, height (4:5); a shift of 1 px changes how the eyes land on the cells
CELLS = (100, 125)
PHOTO_QUALITY = 88

# Dark to light. The ends are the site's text and page colours (assets/css/main.scss).
PALETTE = ["#23211e", "#5a564f", "#8f8a82", "#b3aea6", "#d9d6d0", "#f6f5f2"]
DITHER = 0.75  # 1 is a full ordered dither, 0 is plain posterising

# Share of red, green and blue in the grey image. More red on the face gives softer skin.
SCENE_MIX = (0.35, 0.50, 0.15)
FACE_MIX = (0.70, 0.30, 0.00)

# Tone curves as (in, out) points from 0 to 1. The scene curve makes the jacket solid
# and the snow clean; the face curve opens up the skin but keeps it darker than snow.
SCENE_CURVE = [(0, 0), (0.11, 0), (0.20, 0.17), (0.50, 0.50), (0.68, 0.90), (0.75, 1), (1, 1)]
FACE_CURVE = [(0, 0), (0.15, 0), (0.35, 0.30), (0.50, 0.66), (0.62, 0.83), (0.75, 0.90), (0.88, 1), (1, 1)]

RIM_GAIN = 3.0  # strength of the glasses rims
RIM_FLOOR = 85  # rims are never pushed below this grey, so the nose pads stay light
LIP_LIFT = 0.22  # how far the upper lip moves towards a light grey
TREE_CONTRAST = 0.5  # the trees fade towards TREE_GREY so that they stay behind the head
TREE_GREY = 195

BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def mask(size, shapes, blur):
    """White ellipses and black cut-outs, drawn in order, with soft edges."""
    image = Image.new("L", size, 0)
    draw = ImageDraw.Draw(image)
    for kind, box, fill in shapes:
        getattr(draw, kind)(box, fill=fill)
    return image.filter(ImageFilter.GaussianBlur(blur))


def apply_curve(image, points):
    table = []
    for i in range(256):
        v = i / 255
        for (x0, y0), (x1, y1) in zip(points, points[1:]):
            if v <= x1:
                table.append(round(255 * (y0 + (y1 - y0) * (v - x0) / (x1 - x0))))
                break
    return image.point(table)


def face_tones(photo):
    grey = photo.convert("L", matrix=(*FACE_MIX, 0))
    face = grey.filter(ImageFilter.UnsharpMask(4, 50, 0))

    lip = mask(photo.size, [("ellipse", (300, 451, 358, 470), 255)], 4)
    lip = lip.point([round(v * LIP_LIFT) for v in range(256)])
    face = Image.composite(Image.new("L", photo.size, 235), face, lip)

    # Thin dark lines are what a morphological closing removes; darken them further.
    closed = grey.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    lines = ImageChops.subtract(closed, grey).point([min(90, round(max(0, v - 3) * RIM_GAIN)) for v in range(256)])
    floor = ImageChops.darker(face, Image.new("L", photo.size, RIM_FLOOR))
    inked = ImageChops.lighter(ImageChops.subtract(face, lines), floor)
    lenses = mask(
        photo.size,
        [
            ("ellipse", (268, 384, 338, 448), 255),
            ("ellipse", (328, 386, 398, 450), 255),
            ("rectangle", (0, 0, photo.width, 392), 0),
        ],
        2,
    )
    return apply_curve(Image.composite(inked, face, lenses), FACE_CURVE)


def scene_tones(photo):
    grey = photo.convert("L", matrix=(*SCENE_MIX, 0))
    flat = Image.new("L", photo.size, TREE_GREY)
    faded = Image.blend(flat, grey.filter(ImageFilter.GaussianBlur(1.5)), TREE_CONTRAST)
    trees = mask(
        photo.size,
        [("rectangle", (0, 0, photo.width, 352), 255), ("ellipse", (243, 300, 419, 470), 0)],
        3,
    )
    return apply_curve(Image.composite(faded, grey, trees), SCENE_CURVE)


def portrait_tones(photo):
    """The whole portrait as a 100x125 greyscale image."""
    face = mask(
        photo.size,
        [("ellipse", (267, 370, 395, 528), 255), ("rectangle", (0, 0, photo.width, 388), 0)],
        4,
    )
    grey = Image.composite(face_tones(photo), scene_tones(photo), face)
    x, y, w, h = CROP
    grey = grey.resize(CELLS, Image.Resampling.BOX, box=(x, y, x + w, y + h))
    return grey.filter(ImageFilter.UnsharpMask(1, 40, 0))


def dither(grey):
    """Ordered 4x4 Bayer dither to the palette."""
    top = len(PALETTE) - 1
    out = Image.new("P", grey.size)
    out.putpalette(bytes.fromhex("".join(c.lstrip("#") for c in PALETTE)))
    source, target = grey.load(), out.load()
    for y in range(grey.height):
        for x in range(grey.width):
            threshold = (BAYER[y % 4][x % 4] + 0.5) / 16 - 0.5
            level = int(source[x, y] / 255 * top + 0.5 + threshold * DITHER)
            target[x, y] = max(0, min(top, level))
    return out


def main():
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else OUTPUT
    folder.mkdir(parents=True, exist_ok=True)
    photo = Image.open(SOURCE).convert("RGB")
    x, y, w, h = CROP

    dithered, colour = folder / "portrait-dither.png", folder / "portrait-photo.webp"
    dither(portrait_tones(photo)).save(dithered, optimize=True, bits=4)
    photo.crop((x, y, x + w, y + h)).save(colour, quality=PHOTO_QUALITY, method=6)
    for path in (dithered, colour):
        print(f"{path}  {path.stat().st_size} bytes")


if __name__ == "__main__":
    main()
