#!/usr/bin/python3
"""Título y descripción propios en las páginas generadas que traen los genéricos de la plantilla.

Uso: web-generation-titles.py TITULOS DIR
  web-generation-titles.py es/titles.txt /tmp/web/es   todas las páginas en español
  web-generation-titles.py titles.txt /tmp/web         portada, paneles, etc. en inglés (los gráficos
                                                       toman los suyos de web-generation-pages-all.txt)

Formato de TITULOS: pagina|título|descripción. Se ejecuta tras generar las páginas y antes de copiar
index_light.html y de crear las versiones _tv, que los heredan.
"""
import html
import os
import re
import sys

titles_file, dir_web = sys.argv[1:3]
GENERIC = ('<title>BGeometrics</title>', '<title>Espacio de trabajo de Gráficos de BGeometrics</title>')

titles = {}
with open(titles_file, encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if line and not line.startswith('#'):
            page, title, description = line.split('|')
            titles[page] = (title, description)

done, missing = 0, set()
for name in sorted(os.listdir(dir_web)):
    if not name.endswith('.html'):
        continue
    page = re.sub(r'_dark$', '', name[:-len('.html')])
    path = os.path.join(dir_web, name)
    with open(path, encoding='utf-8', newline='') as f:
        text = f.read()
    if page not in titles:
        if any(g in text for g in GENERIC):
            missing.add(page)
        continue
    title, description = (html.escape(t) for t in titles[page])
    text, n1 = re.subn(r'<title>.*?</title>', lambda m: f'<title>{title} | BGeometrics</title>',
                       text, count=1, flags=re.S)
    text, n2 = re.subn(r'<meta content="[^"]*" name="description"( ?/?)>',
                       lambda m: f'<meta content="{description}" name="description"{m.group(1)}>', text, count=1)
    if not (n1 and n2):
        print(f'AVISO {name}: sin etiqueta title o description')
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(text)
    done += 1

print(f'Títulos de {titles_file} aplicados: {done} páginas')
if missing:
    print(f'AVISO con título genérico, sin línea en {titles_file}: ' + ', '.join(sorted(missing)))
