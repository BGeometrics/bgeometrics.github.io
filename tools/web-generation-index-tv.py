#!/usr/bin/env python3
"""Builds index_tv.html (dark) and index_tv_light.html from the generated home pages,
and the Spanish es/index_tv.html (light, like es/index.html) and es/index_tv_dark.html,
pointing each embedded chart to its TradingView / no-Highcharts copy (graphics/<name>_tv.html)
when that copy exists. Charts without a _tv copy are left as they are.

Usage: python3 web-generation-index-tv.py [DIR]
DIR holds index.html (dark), index_light.html and es/index(_dark).html; default /tmp/web (as in
web-generation-pages-all.sh, run after the "Mode dark by default" copy).
The graphics/ and es/graphics/ folders are looked up in the repo (parent of tools/)."""
import os
import re
import sys

src_dir = sys.argv[1] if len(sys.argv) > 1 else '/tmp/web'
repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# index_tv.html behaves like index.html (dark); the generic switchMode() would send it to
# index_tv_dark.html, so it is overridden for these two pages.
SWITCH = """
<script>
  // index_tv pages: Light -> index_tv_light.html, Dark -> index_tv.html
  function switchMode(mode) { window.location.href = mode === 'dark' ? 'index_tv.html' : 'index_tv_light.html'; }
</script>
"""


def to_tv(m, graphics):
    name, dark = m.group(2), m.group(3) or ''
    if os.path.exists(os.path.join(graphics, name + '_tv.html')):
        return m.group(1) + name + '_tv' + dark + '.html"'
    return m.group(0)


def build(src, dst, graphics, extra=()):
    path = os.path.join(src_dir, src)
    if not os.path.exists(path):
        print('missing', path)
        return
    with open(path, encoding='utf-8') as f:
        s = f.read()
    s, n = re.subn(r'(<iframe[^>]*\ssrc="graphics/)([A-Za-z0-9_]+?)(_dark)?\.html"', lambda m: to_tv(m, graphics), s)
    for a, b in extra:
        s = s.replace(a, b)
    with open(os.path.join(src_dir, dst), 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    left = re.findall(r'<iframe[^>]*\ssrc="graphics/((?:(?!_tv)[A-Za-z0-9_])+)\.html"', s)
    print(f'{dst}: {n} iframes checked; still Highcharts: {left or "none"}')


# English: index.html is dark; the generic switchMode() is overridden (SWITCH) to stay on index_tv
en_graphics = os.path.join(repo, 'graphics')
build('index.html', 'index_tv.html', en_graphics, [('</body>', SWITCH + '</body>')])
build('index_light.html', 'index_tv_light.html', en_graphics, [('</body>', SWITCH + '</body>')])

# Spanish: es/index.html is light and es/index_dark.html dark; assets/js/bg-theme-switch.js already
# maps page.html <-> page_dark.html, so only its fallback hrefs and the language link change.
ES = [('data-theme-link="light" href="index.html"', 'data-theme-link="light" href="index_tv.html"'),
      ('data-theme-link="dark" href="index_dark.html"', 'data-theme-link="dark" href="index_tv_dark.html"'),
      ('href="../index.html"', 'href="../index_tv.html"'),        # English link (light page)
      ('href="../index_dark.html"', 'href="../index_tv.html"')]   # English link (dark page)
es_graphics = os.path.join(repo, 'es', 'graphics')
build(os.path.join('es', 'index.html'), os.path.join('es', 'index_tv.html'), es_graphics, ES)
build(os.path.join('es', 'index_dark.html'), os.path.join('es', 'index_tv_dark.html'), es_graphics, ES)
