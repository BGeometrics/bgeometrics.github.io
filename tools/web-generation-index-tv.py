#!/usr/bin/env python3
"""Builds index_tv.html (dark) and index_tv_light.html from the generated home pages,
and the Spanish es/index_tv.html (dark, like es/index.html), es/index_tv_light.html and es/index_tv_dark.html,
pointing each embedded chart to its TradingView / no-Highcharts copy (graphics/<name>_tv.html)
when that copy exists. Charts without a _tv copy are left as they are.
It also builds <page>_tv.html / <page>_tv_dark.html (and es/...) for every other generated page
that embeds at least one chart with a _tv copy (e.g. ohlc.html -> ohlc_tv.html).

Usage: python3 web-generation-index-tv.py [DIR]
DIR holds index.html (dark), index_light.html and es/index(_light|_dark).html; default /tmp/web (as in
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


def build(src, dst, graphics, extra=(), only_if_tv=False, quiet=False):
    path = os.path.join(src_dir, src)
    if not os.path.exists(path):
        print('missing', path)
        return
    with open(path, encoding='utf-8') as f:
        s = f.read()
    before = s
    s, n = re.subn(r'(<iframe[^>]*\ssrc="graphics/)([A-Za-z0-9_]+?)(_dark)?\.html"', lambda m: to_tv(m, graphics), s)
    if only_if_tv and s == before:
        return 0
    for a, b in extra:
        s = s.replace(a, b)
    with open(os.path.join(src_dir, dst), 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    left = re.findall(r'<iframe[^>]*\ssrc="graphics/((?:(?!_tv)[A-Za-z0-9_])+)\.html"', s)
    if not quiet:
        print(f'{dst}: {n} iframes checked; still Highcharts: {left or "none"}')
    return 1


# English: index.html is dark; the generic switchMode() is overridden (SWITCH) to stay on index_tv
en_graphics = os.path.join(repo, 'graphics')
build('index.html', 'index_tv.html', en_graphics, [('</body>', SWITCH + '</body>')])
build('index_light.html', 'index_tv_light.html', en_graphics, [('</body>', SWITCH + '</body>')])

# Spanish: es/index.html is dark (default) and es/index_light.html light, like English;
# es/index_dark.html is kept for old links. assets/js/bg-theme-switch.js maps the theme link
# (index_tv.html <-> index_tv_light.html), so only its fallback hrefs and the language link change.
ES = [('data-theme-link="light" href="index_light.html"', 'data-theme-link="light" href="index_tv_light.html"'),
      ('data-theme-link="dark" href="index_dark.html"', 'data-theme-link="dark" href="index_tv.html"'),
      ('href="../index.html"', 'href="../index_tv.html"'),        # English link (light page)
      ('href="../index_dark.html"', 'href="../index_tv.html"')]   # English link (dark page)
es_graphics = os.path.join(repo, 'es', 'graphics')
build(os.path.join('es', 'index.html'), os.path.join('es', 'index_tv.html'), es_graphics, ES)
build(os.path.join('es', 'index_light.html'), os.path.join('es', 'index_tv_light.html'), es_graphics, ES)
build(os.path.join('es', 'index_dark.html'), os.path.join('es', 'index_tv_dark.html'), es_graphics, ES)


# Every other page: X.html / X_dark.html -> X_tv.html / X_tv_dark.html when it embeds a chart with a
# _tv copy. English pages switch theme with switchMode() (X_tv.html <-> X_tv_dark.html, generic),
# Spanish ones with bg-theme-switch.js (same mapping); the canonical keeps pointing to the original.
def pages(sub, graphics):
    d = os.path.join(src_dir, sub)
    made = []
    for f in sorted(os.listdir(d)):
        if not f.endswith('.html') or f.startswith('index') or '_tv' in f:
            continue
        base = f[:-len('_dark.html')] if f.endswith('_dark.html') else f[:-len('.html')]
        dst = base + '_tv' + ('_dark' if f.endswith('_dark.html') else '') + '.html'
        extra = [(f'href="../{base}.html"', f'href="../{base}_tv.html"'),
                 (f'href="../{base}_dark.html"', f'href="../{base}_tv_dark.html"')] if sub else []
        if build(os.path.join(sub, f), os.path.join(sub, dst), graphics, extra, only_if_tv=True, quiet=True):
            made.append(dst)
    print(f'{sub or "root"} pages with _tv charts: {len(made)} -> {", ".join(made)}')


pages('', en_graphics)
pages('es', es_graphics)
