"""Prepare generated images for the web and build a contact sheet.

Usage:
    python prep_assets.py <originals-dir> <web-dir> <contact-sheet.jpg> [--from PREFIX]

For every PNG in <originals-dir> (optionally only files whose name sorts at or
after PREFIX, e.g. --from 21):
  - writes <web-dir>/<name>.webp, longest side at most 2000 px, alpha kept
  - prints size, whether real transparency is present, and the WebP weight
Then writes a contact sheet of all processed images on a mid-tone ground so
both light and dark cut-outs are visible.

Requires Pillow.
"""
import glob
import os
import sys

from PIL import Image


def main():
    args = sys.argv[1:]
    start = ""
    if "--from" in args:
        i = args.index("--from")
        start = args[i + 1]
        del args[i:i + 2]
    if len(args) != 3:
        sys.exit(__doc__)
    src, dst, sheet = args
    os.makedirs(dst, exist_ok=True)

    files = [f for f in sorted(glob.glob(os.path.join(src, "*.png")))
             if os.path.basename(f) >= start]
    if not files:
        sys.exit("No PNG files found in " + src)

    thumbs = []
    for f in files:
        im = Image.open(f)
        name = os.path.splitext(os.path.basename(f))[0]
        alpha = im.mode == "RGBA" and im.getchannel("A").getextrema()[0] < 250
        web = im.copy()
        web.thumbnail((2000, 2000), Image.LANCZOS)
        out = os.path.join(dst, name + ".webp")
        if alpha:
            web.save(out, "WEBP", quality=88, method=6)
        else:
            web.convert("RGB").save(out, "WEBP", quality=84, method=6)
        print(f"{name}  {im.size[0]}x{im.size[1]}  "
              f"{'alpha' if alpha else 'opaque'}  {os.path.getsize(out) // 1024} KB")

        t = im.convert("RGBA")
        t.thumbnail((480, 480))
        cell = Image.new("RGBA", (500, 500), (96, 96, 104, 255))
        cell.alpha_composite(t, ((500 - t.width) // 2, (500 - t.height) // 2))
        thumbs.append(cell.convert("RGB"))

    cols = 5
    rows = (len(thumbs) + cols - 1) // cols
    grid = Image.new("RGB", (cols * 500, rows * 500), (40, 40, 44))
    for i, t in enumerate(thumbs):
        grid.paste(t, ((i % cols) * 500, (i // cols) * 500))
    grid.save(sheet, quality=85)
    print("Contact sheet:", sheet)


if __name__ == "__main__":
    main()
