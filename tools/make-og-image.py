#!/usr/bin/env python3
"""Generic 1200x630 Open Graph image for charts.bgeometrics.com (assets/img/og/bgeometrics-charts.png).

Same look as the blog's lab-og.png / vector-og.png: dark background, indigo kicker, white title and the
BTC price on a log scale drawn from files/puell_multiple_btc_price.json (daily, from 2010). One-off: rerun only to refresh the picture.

    python3 tools/make-og-image.py [FONT_DIR]
"""
import json
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else 'C:/Windows/Fonts'
W, H = 1200, 630
BG, GRID, AXIS = (15, 20, 34), (38, 44, 62), (140, 148, 170)
KICKER, TITLE, SUB, LINE = (129, 140, 248), (255, 255, 255), (190, 196, 214), (217, 145, 18)


def font(name, size):
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


with open(os.path.join(ROOT, 'files', 'puell_multiple_btc_price.json')) as f:
    data = [(t, p) for t, p in json.load(f) if p and p > 0]

img = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(img)
d.text((60, 62), 'BGEOMETRICS · CHARTS', font=font('segoeuib.ttf', 30), fill=KICKER)
d.text((58, 100), 'Bitcoin on-chain charts', font=font('segoeuib.ttf', 64), fill=TITLE)
d.text((60, 186), 'MVRV, SOPR, NUPL, realized price, HODL waves and more, updated daily',
       font=font('segoeui.ttf', 28), fill=SUB)

x0, x1, y0, y1 = 110, 1150, 270, 580
t_min, t_max = data[0][0], data[-1][0]
l_min, l_max = math.log10(0.05), math.log10(max(p for _, p in data) * 1.3)
small = font('segoeui.ttf', 22)
for v, label in ((1, '$1'), (100, '$100'), (10_000, '$10k')):
    y = y1 - (math.log10(v) - l_min) / (l_max - l_min) * (y1 - y0)
    d.line([(x0, y), (x1, y)], fill=GRID, width=1)
    d.text((x0 - 12, y), label, font=small, fill=AXIS, anchor='rm')

pts = [(x0 + (t - t_min) / (t_max - t_min) * (x1 - x0),
        y1 - (math.log10(max(p, 0.05)) - l_min) / (l_max - l_min) * (y1 - y0)) for t, p in data]
d.line(pts, fill=LINE, width=4, joint='curve')

out = os.path.join(ROOT, 'assets', 'img', 'og', 'bgeometrics-charts.png')
os.makedirs(os.path.dirname(out), exist_ok=True)
img.save(out, optimize=True)
print(out)
