"""Cut the lesson icons out of one sprite sheet (6 columns x 7 rows on a cream background).
usage: python -I scripts/cut-icons.py scenes/icons/sheet.webp
Writes scenes/icons/01.webp ... 38.webp (square, 192 px, transparent background) and contact.png to check them.
Order: 1-33 = the three lessons of units 1-11, 34-36 = unit 12's three reviews, 37 = review (every unit), 38 = quiz."""
import sys
from PIL import Image, ImageDraw, ImageFilter

COLS, ROWS, COUNT, SIZE = 6, 7, 38, 192
im = Image.open(sys.argv[1]).convert('RGB')
W, H = im.size
bg = im.getpixel((4, 4))
px = im.load()
diff = lambda p: abs(p[0] - bg[0]) + abs(p[1] - bg[1]) + abs(p[2] - bg[2])
mask = Image.new('L', (W, H))
mp = mask.load()
for y in range(H):
    for x in range(W):
        mp[x, y] = 255 if diff(px[x, y]) > 40 else 0

def bands(counts, want, min_gap):
    """Split a projection into `want` runs of ink, merging the runs closest together if there are too many."""
    runs, start = [], None
    for i, c in enumerate(counts + [0]):
        if c and start is None: start = i
        if not c and start is not None: runs.append([start, i]); start = None
    runs = [r for r in runs if r[1] - r[0] > 3]
    while len(runs) > want:  # join the two neighbours with the smallest gap
        k = min(range(len(runs) - 1), key=lambda j: runs[j + 1][0] - runs[j][1])
        runs[k:k + 2] = [[runs[k][0], runs[k + 1][1]]]
    return runs

rows = bands([sum(1 for x in range(W) if mp[x, y]) for y in range(H)], ROWS, 8)
assert len(rows) == ROWS, f'found {len(rows)} rows'
boxes = []
for r, (y0, y1) in enumerate(rows):
    want = COLS if r < ROWS - 1 else COUNT - COLS * (ROWS - 1)
    cols = bands([sum(1 for y in range(y0, y1) if mp[x, y]) for x in range(W)], want, 8)
    assert len(cols) == want, f'row {r + 1}: found {len(cols)} items'
    for x0, x1 in cols:
        # tighten vertically to this item's own ink
        ys = [y for y in range(y0, y1) if any(mp[x, y] for x in range(x0, x1, 2))]
        boxes.append((x0, ys[0], x1, ys[-1] + 1))

# soft alpha from the difference to the background, so the cream disappears without hard edges
alpha = Image.new('L', (W, H))
ap = alpha.load()
for y in range(H):
    for x in range(W):
        d = diff(px[x, y]); ap[x, y] = 0 if d < 14 else (255 if d > 46 else int((d - 14) * 255 / 32))
alpha = alpha.filter(ImageFilter.GaussianBlur(0.6))
rgba = im.copy(); rgba.putalpha(alpha)

contact = Image.new('RGB', (COLS * (SIZE + 16) + 16, ROWS * (SIZE + 40) + 16), (255, 255, 255))
dc = ImageDraw.Draw(contact)
for i, (x0, y0, x1, y1) in enumerate(boxes, 1):
    pad = 6
    crop = rgba.crop((max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad)))
    side = max(crop.size)
    sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    sq.paste(crop, ((side - crop.width) // 2, (side - crop.height) // 2))
    sq = sq.resize((SIZE, SIZE), Image.LANCZOS)
    sq.save(f'scenes/icons/{i:02d}.webp', quality=88, method=6)
    cx, cy = 16 + ((i - 1) % COLS) * (SIZE + 16), 16 + ((i - 1) // COLS) * (SIZE + 40)
    dc.ellipse((cx, cy, cx + SIZE, cy + SIZE), fill=(255, 249, 238), outline=(227, 166, 0), width=5)
    inner = sq.resize((int(SIZE * .72),) * 2, Image.LANCZOS)
    contact.paste(inner, (cx + (SIZE - inner.width) // 2, cy + (SIZE - inner.height) // 2), inner)
    dc.text((cx + SIZE // 2 - 6, cy + SIZE + 8), str(i), fill=(0, 0, 0))
contact.save('scenes/icons/contact.png')
print(len(boxes), 'icons cut; sizes:', [b[2] - b[0] for b in boxes])
