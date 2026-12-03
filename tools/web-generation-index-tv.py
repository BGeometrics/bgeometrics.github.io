#!/usr/bin/env python3
"""Builds index_tv.html (dark) and index_tv_light.html from the generated home pages,
pointing each embedded chart to its TradingView / no-Highcharts copy (graphics/<name>_tv.html)
when that copy exists. Charts without a _tv copy are left as they are.

Usage: python3 web-generation-index-tv.py [DIR]
DIR holds index.html (dark) and index_light.html; default /tmp/web (as in
web-generation-pages-all.sh, run after the "Mode dark by default" copy).
The graphics/ folder is looked up next to this script (repo root)."""
import os
import re
import sys

src_dir = sys.argv[1] if len(sys.argv) > 1 else '/tmp/web'
repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
graphics = os.path.join(repo, 'graphics')

# index_tv.html behaves like index.html (dark); the generic switchMode() would send it to
# index_tv_dark.html, so it is overridden for these two pages.
SWITCH = """
<script>
  // index_tv pages: Light -> index_tv_light.html, Dark -> index_tv.html
  function switchMode(mode) { window.location.href = mode === 'dark' ? 'index_tv.html' : 'index_tv_light.html'; }
</script>
"""


def to_tv(m):
    name, dark = m.group(2), m.group(3) or ''
    if os.path.exists(os.path.join(graphics, name + '_tv.html')):
        return m.group(1) + name + '_tv' + dark + '.html"'
    return m.group(0)


def build(src, dst, mode):
    path = os.path.join(src_dir, src)
    if not os.path.exists(path):
        print('missing', path)
        return
    with open(path, encoding='utf-8') as f:
        s = f.read()
    s, n = re.subn(r'(<iframe[^>]*\ssrc="graphics/)([A-Za-z0-9_]+?)(_dark)?\.html"', to_tv, s)
    s = s.replace('</body>', SWITCH + '</body>', 1)
    with open(os.path.join(src_dir, dst), 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    left = re.findall(r'<iframe[^>]*\ssrc="graphics/((?:(?!_tv)[A-Za-z0-9_])+)\.html"', s)
    print(f'{dst}: {n} iframes checked; still Highcharts: {left or "none"}')


build('index.html', 'index_tv.html', 'dark')
build('index_light.html', 'index_tv_light.html', 'light')
