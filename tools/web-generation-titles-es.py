#!/usr/bin/python3
"""Título y descripción propios en las páginas de /es/ (las plantillas ES traen unos genéricos).

Los textos están en tools/es/titles.txt (pagina|título|descripción). Se ejecuta tras generar las
páginas ES y antes de copiar index_light.html y de crear las versiones _tv, que los heredan.
Uso: web-generation-titles-es.py [DIR_ES]   (por defecto /tmp/web/es)
"""
import html
import os
import re
import sys

base = os.path.dirname(os.path.abspath(__file__))
dir_es = sys.argv[1] if len(sys.argv) > 1 else '/tmp/web/es'

titles = {}
with open(os.path.join(base, 'es', 'titles.txt'), encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if line and not line.startswith('#'):
            page, title, description = line.split('|')
            titles[page] = (title, description)

done, missing = 0, set()
for name in sorted(os.listdir(dir_es)):
    if not name.endswith('.html'):
        continue
    page = re.sub(r'_dark$', '', name[:-len('.html')])
    if page not in titles:
        missing.add(page)
        continue
    title, description = (html.escape(t) for t in titles[page])
    path = os.path.join(dir_es, name)
    with open(path, encoding='utf-8', newline='') as f:
        text = f.read()
    text, n1 = re.subn(r'<title>.*?</title>', lambda m: f'<title>{title} | BGeometrics</title>',
                       text, count=1, flags=re.S)
    text, n2 = re.subn(r'<meta content="[^"]*" name="description"( ?/?)>',
                       lambda m: f'<meta content="{description}" name="description"{m.group(1)}>', text, count=1)
    if not (n1 and n2):
        print(f'AVISO {name}: sin etiqueta title o description')
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(text)
    done += 1

print(f'Títulos ES aplicados: {done} páginas')
if missing:
    print('AVISO sin título en es/titles.txt: ' + ', '.join(sorted(missing)))
