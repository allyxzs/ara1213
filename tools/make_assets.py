#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real page: dark background, lime (#a3e635) accent, barcode
scanner hero on the left, item cards below, prioritised task queue in
the right rail. Deterministic: fixed fictional demo values.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (11, 16, 7)
PANEL = (24, 36, 16)
LINE = (74, 104, 44)
LIME = (163, 230, 53)
TEXT = (236, 252, 203)
MUTED = (157, 185, 138)
RED = (248, 113, 113)
YELLOW = (250, 204, 21)
BLUE = (56, 189, 248)
LASER = (244, 63, 94)

# (sku, name, onHand, status, color) — same values as the demo.
ITEMS = [
    ("SKU-001", "Coffee beans 1 kg", 0, "OUT", RED),
    ("SKU-002", "Recycled A4 paper", 18, "LOW", YELLOW),
    ("SKU-003", "USB-C cables", 340, "OVER", BLUE),
    ("SKU-004", "Hand soap refill", 85, "OK", LIME),
    ("SKU-005", "AA batteries", 42, "OK", LIME),
]
TASKS = [
    ("1", "Reorder · SKU-001 x60", "Coffee beans · A-01 · p100", RED),
    ("2", "Reorder · SKU-002 x102", "A4 paper · A-02 · p65", YELLOW),
    ("3", "Trim · SKU-003 x140", "USB-C cables · B-03 · p64", BLUE),
    ("4", "Cycle-count · SKU-004", "Hand soap · C-01 · p50", LIME),
    ("5", "Cycle-count · SKU-002", "A4 paper · A-02 · p45", LIME),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def barcode(d, x, y, w, h, seed, color):
    state = 7
    for ch in seed:
        state = (state * 31 + ord(ch)) & 0xFFFFFFFF
    cx = x
    while cx < x + w - 8:
        state = (state * 1103515245 + 12345) & 0xFFFFFFFF
        bw = 2 + state % 7
        if state % 5:
            d.rectangle([cx, y, cx + bw, y + h], fill=color)
        cx += bw + 4


def draw_frame(w=1280, h=800, laser=0.5, highlight=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -280, w + 140, 300], fill=(42, 61, 20, 110))
    d.ellipse([-280, 380, 300, 820], fill=(22, 36, 12, 100))
    # header
    d.rounded_rectangle([44, 36, 106, 98], radius=15, fill=(163, 230, 53, 40), outline=LIME, width=2)
    barcode(d, 56, 52, 40, 34, "ARA1213", LIME)
    d.text((124, 38), "ARA 1213 · Stock Assistant", font=font(38, True), fill=TEXT)
    d.text((126, 86), "Reorder points, cycle counts and overstock trims — one prioritised queue",
           font=font(18), fill=MUTED)
    x = w - 256
    d.rounded_rectangle([x, 40, x + 212, 84], radius=22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 6 + i * 68
        if i == 0:
            d.rounded_rectangle([bx, 46, bx + 62, 78], radius=16, fill=LIME)
        d.text((bx + 18, 52), lab, font=font(17, True), fill=(22, 36, 12) if i == 0 else MUTED)
    # scanner hero (left)
    d.rounded_rectangle([44, 128, 880, 392], radius=20, fill=PANEL, outline=LINE, width=2)
    d.rounded_rectangle([66, 148, 330, 178], radius=15, fill=LIME)
    d.text((82, 154), "BARCODE SCANNER · LOCAL", font=font(14, True), fill=(22, 36, 12))
    d.rounded_rectangle([66, 192, 858, 330], radius=14, fill=(244, 249, 232))
    barcode(d, 150, 212, 620, 82, "SKU-001Coffee beans 1 kg", (20, 28, 13))
    ly = 206 + laser * 104
    d.line([84, ly, 840, ly], fill=LASER, width=4)
    d.line([84, ly, 840, ly], fill=(244, 63, 94, 70), width=12)
    d.text((396, 302), "S K U - 0 0 1", font=font(17, True), fill=(38, 53, 28))
    d.text((66, 346), "Scanned: Coffee beans 1 kg    On hand: 0    Reorder point: 25    Shelf: A-01",
           font=font(19, True), fill=TEXT)
    # stats row
    stats = [("485", "UNITS ON HAND"), ("1797.40", "STOCK VALUE"),
             ("1742.40", "REORDER COST"), ("2", "COUNTS DUE")]
    for i, (v, k) in enumerate(stats):
        sx = 44 + i * 212
        d.rounded_rectangle([sx, 410, sx + 200, 492], radius=16, fill=PANEL, outline=LINE, width=2)
        d.text((sx + 18, 424), v, font=font(30, True), fill=LIME)
        d.text((sx + 18, 462), k, font=font(13, True), fill=MUTED)
    # item cards
    for i, (sku, name, on_hand, status, color) in enumerate(ITEMS):
        cx = 44 + (i % 3) * 284
        cy = 512 + (i // 3) * 138
        d.rounded_rectangle([cx, cy, cx + 268, cy + 122], radius=16, fill=PANEL,
                            outline=color if i == 0 else LINE, width=3 if i == 0 else 2)
        d.text((cx + 16, cy + 12), sku, font=font(13, True), fill=MUTED)
        d.text((cx + 16, cy + 32), name, font=font(17, True), fill=TEXT)
        d.text((cx + 16, cy + 58), str(on_hand), font=font(36, True), fill=TEXT)
        tw = 18 + len(status) * 11
        d.rounded_rectangle([cx + 268 - tw - 14, cy + 14, cx + 254, cy + 42], radius=14, fill=color)
        d.text((cx + 268 - tw - 4, cy + 19), status, font=font(14, True), fill=(16, 22, 10))
    # task queue (right rail)
    d.rounded_rectangle([904, 128, 1236, 756], radius=20, fill=PANEL, outline=LINE, width=2)
    d.text((928, 148), "Task queue", font=font(26, True), fill=TEXT)
    d.text((928, 184), "Highest priority first", font=font(15), fill=MUTED)
    for i, (rank, what, det, color) in enumerate(TASKS):
        ty = 222 + i * 104
        if i == highlight:
            d.rounded_rectangle([920, ty - 8, 1220, ty + 84], radius=14,
                                fill=(163, 230, 53, 26), outline=LIME, width=2)
        d.rounded_rectangle([932, ty, 970, ty + 38], radius=11, fill=(163, 230, 53, 36),
                            outline=color, width=2)
        d.text((944, ty + 7), rank, font=font(19, True), fill=LIME)
        d.text((984, ty), what, font=font(17, True), fill=TEXT)
        d.text((984, ty + 30), det, font=font(14), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(laser=0.45, highlight=0).save(ASSETS / "print.png")
    frames = []
    for i in range(18):
        laser = (i % 9) / 8 if (i // 9) % 2 == 0 else 1 - (i % 9) / 8
        frames.append(draw_frame(laser=laser, highlight=i // 4 % len(TASKS)))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=140, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
