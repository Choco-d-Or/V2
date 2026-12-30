import os
from collections import deque

from PIL import Image

# Crops each product photo out of the menu screenshots and saves it as a
# transparent PNG in choco.github.io/Items/<slug>.png.
#
# GRID entries are (slug, x0, x1, y0, y1) as fractions of the page size.
# If a crop looks wrong, adjust that page's fractions and re-run:
#   python3 crop_items.py

SRC_DIR = "choco.github.io/eng"
OUT = "choco.github.io/Items"

PAGES = {
    # Bonbon collection
    0: [
        ("exotica",          0.00, 0.20, 0.150, 0.270),
        ("coffee",           0.20, 0.40, 0.150, 0.270),
        ("raspberry",        0.40, 0.60, 0.150, 0.270),
        ("citron",           0.60, 0.80, 0.150, 0.270),
        ("canele",           0.80, 1.00, 0.150, 0.270),
        ("cocoa",            0.00, 0.20, 0.315, 0.410),
        ("maracuja",         0.20, 0.40, 0.315, 0.410),
        ("peanut",           0.40, 0.60, 0.315, 0.410),
        ("gianduja",         0.60, 0.80, 0.315, 0.410),
        ("walnut",           0.80, 1.00, 0.315, 0.410),
        ("cappuccino",       0.00, 0.20, 0.487, 0.590),
        ("butterfly",        0.20, 0.40, 0.487, 0.590),
        ("toffidor",         0.40, 0.60, 0.487, 0.590),
        ("coconut",          0.60, 0.80, 0.487, 0.590),
        ("black-rum",        0.80, 1.00, 0.487, 0.590),
        ("teddy-bear",       0.00, 0.20, 0.657, 0.750),
        ("amore",            0.20, 0.40, 0.657, 0.750),
        ("sapphire",         0.40, 0.60, 0.657, 0.750),
        ("pelamushi",        0.60, 0.80, 0.657, 0.750),
        ("ruby",             0.80, 1.00, 0.657, 0.750),
        ("hazelnut-truffle", 0.125, 0.375, 0.810, 0.930),
        ("classic-truffle",  0.375, 0.625, 0.810, 0.930),
        ("chocolate-truffle", 0.625, 0.875, 0.810, 0.930),
    ],
    # Sweet treats
    1: [
        ("date-almond",      0.00, 0.33, 0.160, 0.280),
        ("date-hazelnut",    0.33, 0.67, 0.160, 0.280),
        ("date-walnut",      0.67, 1.00, 0.160, 0.280),
        ("raspberry-marmalade", 0.00, 0.33, 0.320, 0.410),
        ("mango-maracuja-marmalade", 0.33, 0.67, 0.320, 0.410),
        ("orange-marmalade", 0.67, 1.00, 0.320, 0.410),
        ("nougat",           0.00, 0.33, 0.460, 0.600),
        ("chocolate-nougat", 0.33, 0.67, 0.460, 0.600),
        ("marble",           0.67, 1.00, 0.460, 0.600),
        ("raspberry-dragee", 0.33, 0.67, 0.680, 0.770),
    ],
    # Dragees and nuts + confectionery
    2: [
        ("hazelnut-dragee",  0.00, 0.50, 0.150, 0.310),
        ("almond-dragee",    0.50, 1.00, 0.150, 0.310),
        ("caramelized-hazelnuts", 0.00, 0.33, 0.410, 0.530),
        ("caramelized-almonds",   0.33, 0.67, 0.410, 0.530),
        ("caramelized-walnuts",   0.67, 1.00, 0.410, 0.530),
        ("biscotti",          0.00, 0.50, 0.720, 0.900),
        ("chocolate-biscotti",    0.50, 1.00, 0.720, 0.900),
    ],
    # Chocolate bars and batons
    3: [
        ("dubai-chocolate",  0.00, 0.33, 0.180, 0.380),
        ("dark-milk-bar",    0.33, 0.67, 0.180, 0.380),
        ("white-chocolate-bar", 0.67, 1.00, 0.180, 0.380),
        ("bar-hazelnuts-almonds", 0.00, 0.33, 0.470, 0.680),
        ("bar-freeze-dried-berries", 0.33, 0.67, 0.470, 0.680),
        ("galaxy",           0.67, 1.00, 0.470, 0.680),
        ("dates-dark-chocolate", 0.67, 1.00, 0.770, 0.930),
    ],
    # Christmas collection
    4: [
        ("christmas-tree",   0.00, 0.33, 0.200, 0.310),
        ("christmas-bonbon", 0.33, 0.67, 0.200, 0.310),
        ("santa-claus",      0.67, 1.00, 0.200, 0.500),
        ("chocolate-box",     0.00, 0.33, 0.400, 0.600),
        ("scarlett",          0.33, 0.67, 0.400, 0.600),
        ("new-year-bar",      0.40, 0.90, 0.600, 0.950),
    ],
}

T0, T1 = 25, 80   # background-removal distance thresholds
MIN_AREA = 3000   # drop specks / text remnants smaller than this

def alpha_for(d):
    if d <= T0:
        return 0
    if d >= T1:
        return 255
    return int(255 * (d - T0) / (T1 - T0))

def components(opx, w, h):
    """Yield (area, [(x, y), ...]) for each connected opaque component."""
    seen = bytearray(w * h)
    for y in range(h):
        for x in range(w):
            if opx[x, y][3] == 0 or seen[y * w + x]:
                continue
            q = deque([(x, y)])
            seen[y * w + x] = 1
            comp = []
            while q:
                cx, cy = q.popleft()
                comp.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and opx[nx, ny][3] > 0:
                        seen[ny * w + nx] = 1
                        q.append((nx, ny))
            yield len(comp), comp

os.makedirs(OUT, exist_ok=True)

for page, grid in PAGES.items():
    im = Image.open(f"{SRC_DIR}/Menu ENG {page}.png").convert("RGBA")
    W, H = im.size
    bg = im.getpixel((10, 10))[:3]  # type: ignore

    for slug, x0, x1, y0, y1 in grid:
        cell = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
        px = cell.load()
        w, h = cell.size
        out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        opx = out.load()
        for y in range(h):
            for x in range(w):
                r, g, b, _ = px[x, y]  # type: ignore
                d = ((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2) ** 0.5
                av = alpha_for(d)
                if av > 0:
                    opx[x, y] = (r, g, b, av)  # type: ignore

        # drop small connected components (text remnants, specks)
        for area, comp in components(opx, w, h):
            if area < MIN_AREA:
                for cx, cy in comp:
                    opx[cx, cy] = (0, 0, 0, 0)  # type: ignore

        # trim to the remaining content with a small margin
        mask = out.getchannel("A").point(lambda a: 255 if a > 0 else 0)  # type: ignore
        bbox = mask.getbbox()
        if bbox:
            m = 6
            bbox = (max(0, bbox[0] - m), max(0, bbox[1] - m),
                    min(w, bbox[2] + m), min(h, bbox[3] + m))
            out = out.crop(bbox)
        out.save(f"{OUT}/{slug}.png")
        print(f"page {page}: {slug} {out.size}")

print("done")