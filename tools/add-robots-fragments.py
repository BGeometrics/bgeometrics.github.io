#!/usr/bin/env python3
"""Mark chart fragments as 'noindex, indexifembedded'.

graphics/, es/graphics/, reports/ and es/reports/ hold the chart files that the
real pages load in iframes. Google was finding them on their own and listing
them as "Duplicate without user-selected canonical". With this meta tag Google
does not index them as standalone pages but still indexes their content as part
of the page that embeds them.

Idempotent and byte-safe (keeps CRLF/LF). Skips full pages (index*, files with
a canonical or a navbar). Run from git-deploy.sh after `git pull` and before
`git add`, so the daily regenerated charts keep the tag:

    python3 tools/add-robots-fragments.py
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = ["graphics", "es/graphics", "reports", "es/reports"]
META = b'<meta name="robots" content="noindex, indexifembedded">'
FULL_PAGE = re.compile(rb'rel="canonical"|class="navbar|<nav[\s>]', re.I)
HEAD = re.compile(rb'<head(\s[^>]*)?>', re.I)


def process(path):
    with open(path, "rb") as f:
        data = f.read()
    if b'name="robots"' in data or FULL_PAGE.search(data):
        return False
    nl = b"\r\n" if b"\r\n" in data[:2000] else b"\n"
    m = HEAD.search(data)
    if m:
        data = data[:m.end()] + nl + META + data[m.end():]
    else:
        # Fragment without <head>: a meta before any content goes to the head
        data = META + nl + data
    with open(path, "wb") as f:
        f.write(data)
    return True


def main():
    changed = 0
    for d in DIRS:
        folder = os.path.join(ROOT, d)
        if not os.path.isdir(folder):
            continue
        for name in os.listdir(folder):
            if not name.endswith(".html") or name.startswith("index"):
                continue
            if process(os.path.join(folder, name)):
                changed += 1
    print(f"add-robots-fragments: {changed} files tagged")
    return 0


if __name__ == "__main__":
    sys.exit(main())
