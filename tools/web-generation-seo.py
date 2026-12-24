#!/usr/bin/env python3
"""SEO tags and sitemaps for charts.bgeometrics.com (root pages and es/).

Run from web-generation-pages-all.sh after the generated pages are copied into the repo and before
`git add`. Idempotent: the block between <!-- seo:start --> and <!-- seo:end --> is rebuilt each run,
so pages that did not change keep the same bytes and git sees no diff.

1. Canonical
   - pages without one (old hand-made pages) get it: tools/seo-legacy-canonical.txt maps an old page to
     its current equivalent or to "noindex"; otherwise _dark -> light page, else the page itself.
   - home: .../index.html -> https://charts.bgeometrics.com/ and .../es/index.html -> .../es/
2. Block after the canonical: Open Graph + Twitter card (all pages) and, only on pages that are their
   own canonical, hreflang en/es/x-default (when the other language exists) and BreadcrumbList JSON-LD.
3. sitemap.xml (index) -> sitemap_en.xml + sitemap_es.xml with every indexable canonical page;
   lastmod = last commit of the page or of the chart it embeds (graphics/, reports/).

    python3 tools/web-generation-seo.py [REPO_DIR]
"""
import html
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone

ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://charts.bgeometrics.com/'
DIRS = ('', 'es/')
OG_IMAGE = BASE + 'assets/img/og/bgeometrics-charts.png'
SKIP = re.compile(r'^google[0-9a-f]+\.html$')
START, END = '<!-- seo:start -->', '<!-- seo:end -->'

CANON = re.compile(r'<link rel="canonical" href="([^"]*)"\s*/?>')
BLOCK = re.compile(r'[ \t]*' + re.escape(START) + r'.*?' + re.escape(END) + r'\r?\n?', re.S)
HEAD = re.compile(r'<head(\s[^>]*)?>', re.I)
TITLE = re.compile(r'<title>(.*?)</title>', re.S | re.I)
DESC = re.compile(r'<meta\s+(?:content="([^"]*)"\s+name="description"|name="description"\s+content="([^"]*)")', re.I)
NOINDEX = re.compile(r'<meta\s+name="robots"\s+content="[^"]*noindex', re.I)
EMBED = re.compile(r'<iframe[^>]*\ssrc="((?:graphics|reports)/[^"?#]+)"', re.I)


def read(path):
    with open(path, encoding='utf-8', errors='surrogateescape', newline='') as f:
        return f.read()


def write(path, text):
    with open(path, 'w', encoding='utf-8', errors='surrogateescape', newline='') as f:
        f.write(text)


def load_legacy():
    legacy = {}
    with open(os.path.join(ROOT, 'tools', 'seo-legacy-canonical.txt'), encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#'):
                old, target = line.split('|')
                legacy[old] = target
    return legacy


def home_fix(url):
    if url == BASE + 'index.html':
        return BASE
    if url == BASE + 'es/index.html':
        return BASE + 'es/'
    return url


def self_url(d, name):
    return home_fix(BASE + d + name)


def ensure_canonical(d, name, text, legacy):
    """Add a missing canonical (and noindex for retired pages); normalise the home canonical."""
    m = CANON.search(text)
    if m:
        fixed = home_fix(m.group(1))
        if fixed != m.group(1):
            text = text[:m.start(1)] + fixed + text[m.end(1):]
        # Generated pages already have a canonical: retired/utility ones still need their noindex
        if legacy.get(re.sub(r'_dark$', '', name[:-len('.html')])) == 'noindex' and not NOINDEX.search(text):
            m = CANON.search(text)
            text = text[:m.end()] + '\n  <meta name="robots" content="noindex, follow">' + text[m.end():]
        return text
    stem = name[:-len('.html')]
    light = stem[:-len('_dark')] if stem.endswith('_dark') else stem
    target = legacy.get(light)
    exists = lambda s: os.path.isfile(os.path.join(ROOT, d, s + '.html'))
    extra = ''
    if target == 'noindex':
        href = self_url(d, light + '.html') if exists(light) else self_url(d, name)
        if not NOINDEX.search(text):
            extra = '\n  <meta name="robots" content="noindex, follow">'
    elif target and exists(target):
        href = self_url(d, target + '.html')
    elif exists(light):
        href = self_url(d, light + '.html')
    else:
        href = self_url(d, name)
    tag = f'<link rel="canonical" href="{href}">{extra}'
    text, n = HEAD.subn(lambda h: f'{h.group(0)}\n  {tag}', text, count=1)
    if not n:
        print(f'AVISO {d}{name}: sin <head>, no se añade canonical')
    return text


def page_info(d, name, text):
    m = CANON.search(text)
    canonical = m.group(1) if m else None
    t = TITLE.search(text)
    title = re.sub(r'\s+', ' ', t.group(1)).strip().replace('"', '&quot;') if t else 'BGeometrics'
    dm = DESC.search(text)
    desc = (dm.group(1) or dm.group(2) or '') if dm else ''
    noindex = bool(NOINDEX.search(text))
    return {
        'dir': d, 'name': name, 'canonical': canonical, 'title': title, 'desc': desc,
        'noindex': noindex, 'is_canonical': canonical == self_url(d, name) and not noindex,
        'embed': EMBED.search(text).group(1) if EMBED.search(text) else None,
    }


def build_block(p, pages):
    lang = 'es' if p['dir'] == 'es/' else 'en'
    url = p['canonical'] or self_url(p['dir'], p['name'])
    lines = [
        START,
        '  <meta property="og:type" content="website">',
        '  <meta property="og:site_name" content="BGeometrics">',
        f'  <meta property="og:locale" content="{"es_ES" if lang == "es" else "en_US"}">',
        f'  <meta property="og:title" content="{p["title"]}">',
    ]
    if p['desc']:
        lines.append(f'  <meta property="og:description" content="{p["desc"]}">')
    lines += [
        f'  <meta property="og:url" content="{url}">',
        f'  <meta property="og:image" content="{OG_IMAGE}">',
        '  <meta property="og:image:width" content="1200">',
        '  <meta property="og:image:height" content="630">',
        '  <meta name="twitter:card" content="summary_large_image">',
        '  <meta name="twitter:site" content="@BGeometrics">',
    ]
    if p['is_canonical']:
        other = pages.get(('' if lang == 'es' else 'es/', p['name']))
        if other and other['is_canonical']:
            en_url, es_url = (url, other['canonical']) if lang == 'en' else (other['canonical'], url)
            lines += [
                f'  <link rel="alternate" hreflang="en" href="{en_url}">',
                f'  <link rel="alternate" hreflang="es" href="{es_url}">',
                f'  <link rel="alternate" hreflang="x-default" href="{en_url}">',
            ]
        if p['name'] != 'index.html':
            home = BASE + p['dir']
            crumbs = {
                '@context': 'https://schema.org', '@type': 'BreadcrumbList',
                'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': 'Gráficos' if lang == 'es' else 'Charts',
                     'item': home},
                    {'@type': 'ListItem', 'position': 2,
                     'name': html.unescape(re.sub(r'\s*\|\s*BGeometrics$', '', p['title'])), 'item': url},
                ],
            }
            ld = json.dumps(crumbs, ensure_ascii=False).replace('</', '<\\/')
            lines.append(f'  <script type="application/ld+json">{ld}</script>')
    lines.append(END)
    return '\n'.join(lines)


def insert_block(text, block):
    text = BLOCK.sub('', text)
    m = CANON.search(text)
    nl = '\r\n' if '\r\n' in text[:2000] else '\n'
    block = block.replace('\n', nl)
    if m:
        end = text.find('\n', m.end())
        end = len(text) if end < 0 else end + 1
        return text[:end] + '  ' + block + nl + text[end:]
    h = HEAD.search(text)
    if not h:
        return None
    return text[:h.end()] + nl + '  ' + block + nl + text[h.end():]


def git_lastmod():
    """path -> ISO date of the last commit that touched it (one git log pass, last 18 months)."""
    out = subprocess.run(
        ['git', '-C', ROOT, 'log', '--since=18.months', '--format=%x00%cI', '--name-only', '--no-renames'],
        capture_output=True, text=True, encoding='utf-8', errors='replace').stdout
    seen, date = {}, None
    for line in out.splitlines():
        if line.startswith('\x00'):
            date = line[1:11]
        elif line and line not in seen:
            seen[line] = date
    return seen


def write_sitemaps(pages):
    lastmod = git_lastmod()
    today = datetime.now(timezone.utc).date().isoformat()
    changed = set(subprocess.run(['git', '-C', ROOT, 'diff', '--name-only', 'HEAD'],
                                 capture_output=True, text=True).stdout.split())
    counts = {}
    for d, fname in (('', 'sitemap_en.xml'), ('es/', 'sitemap_es.xml')):
        entries = []
        for p in sorted((p for p in pages.values() if p['dir'] == d and p['is_canonical']),
                        key=lambda p: (p['name'] != 'index.html', p['name'])):
            files = [d + p['name']] + ([d + p['embed']] if p['embed'] else [])
            dates = [today if f in changed else lastmod.get(f) for f in files]
            dates = [x for x in dates if x]
            mod = f'\n    <lastmod>{max(dates)}</lastmod>' if dates else ''
            entries.append(f'  <url>\n    <loc>{html.escape(p["canonical"])}</loc>{mod}\n  </url>')
        write(os.path.join(ROOT, fname),
              '<?xml version="1.0" encoding="UTF-8"?>\n'
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
              + '\n'.join(entries) + '\n</urlset>\n')
        counts[fname] = len(entries)
    write(os.path.join(ROOT, 'sitemap.xml'),
          '<?xml version="1.0" encoding="UTF-8"?>\n'
          '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + ''.join(f'  <sitemap>\n    <loc>{BASE}{f}</loc>\n  </sitemap>\n' for f in counts)
          + '</sitemapindex>\n')
    return counts


def main():
    legacy = load_legacy()
    texts, pages = {}, {}
    for d in DIRS:
        for name in sorted(os.listdir(os.path.join(ROOT, d) if d else ROOT)):
            if not name.endswith('.html') or SKIP.match(name):
                continue
            path = os.path.join(ROOT, d, name)
            text = ensure_canonical(d, name, read(path), legacy)
            texts[(d, name)] = (path, text)
            pages[(d, name)] = page_info(d, name, text)

    written = 0
    for key, (path, text) in texts.items():
        new = insert_block(text, build_block(pages[key], pages))
        if new is None:
            print(f'AVISO {key[0]}{key[1]}: sin <head>, sin bloque SEO')
            continue
        if new != read(path):
            write(path, new)
            written += 1

    counts = write_sitemaps(pages)
    hreflang = sum(1 for p in pages.values() if p['is_canonical'] and pages.get(
        ('es/' if p['dir'] == '' else '', p['name']), {}).get('is_canonical'))
    print(f'SEO: {len(pages)} páginas, {written} modificadas, {hreflang} con hreflang, sitemaps {counts}')


if __name__ == '__main__':
    main()
