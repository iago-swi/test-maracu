"""Measure brand colours from images and compute contrast ratios.

Usage:
    python palette.py sample <image> <x> <y> [radius]
        Average colour around the point (x, y given as fractions 0..1 of
        width and height). Prints a hex value.

    python palette.py contrast <hex> <hex> [<hex> ...]
        WCAG contrast ratio for every pair of the given colours.

Requires Pillow for `sample`.
"""
import itertools
import sys


def luminance(hex_value):
    h = hex_value.lstrip("#")
    channels = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    hi, lo = sorted([luminance(a), luminance(b)], reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    cmd = sys.argv[1]
    if cmd == "sample" and len(sys.argv) >= 5:
        from PIL import Image
        path, x, y = sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
        r = int(sys.argv[5]) if len(sys.argv) > 5 else 12
        im = Image.open(path).convert("RGB")
        w, h = im.size
        cx, cy = int(x * w), int(y * h)
        box = (max(cx - r, 0), max(cy - r, 0), min(cx + r, w), min(cy + r, h))
        c = im.crop(box).resize((1, 1), Image.BOX).getpixel((0, 0))
        print("#%02X%02X%02X" % c)
    elif cmd == "contrast" and len(sys.argv) >= 4:
        for a, b in itertools.combinations(sys.argv[2:], 2):
            v = ratio(a, b)
            verdict = "ok for text" if v >= 4.5 else ("large text only" if v >= 3 else "do not use for text")
            print(f"{a} on {b}: {v:.1f}:1  {verdict}")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
