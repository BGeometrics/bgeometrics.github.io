#!/usr/bin/python3

import os


def replace_multiple_in_file(file_path, replacements):
    with open(file_path, 'r', encoding='utf-8') as file:
        content = file.read()

    for old, new in replacements.items():
        content = content.replace(old, new)

    with open(file_path, 'w', encoding='utf-8') as file:
        file.write(content)

def replace_in_all_files_in_directory(directory_path, replacements):
    for root, dirs, files in os.walk(directory_path):
        for file_name in files:
            file_path = os.path.join(root, file_name)
            replace_multiple_in_file(file_path, replacements)
            print(f"Replacements done in file {file_path}")

direc = '/home/pi'
project = '/bgeometrics.github.io'
lang = 'es'
directory_path = direc + project + '/' + lang + '/graphics/'
#file_path = direc + project + '/' + lang + '/graphics/address_active.html'


replacements = {
    "BTC price": "Precio BTC",
    "ETH price": "Precio ETH",
    "HYPE price": "Precio HYPE",
    "Bitcoin and Ethereum price (USD)": "Precio de Bitcoin y Ethereum (USD)",
    "Active Addresses": "Direcciones Activas",
    "Capitalization": "Capitalización",
    "Coin Days Destroyed": "Días Monedas Destruídas",
    "Bitcoin and Choppiness Index (14 day)": "Bitcoin y el índice Choppines (14 días)",
    "Choppiness Index (14 day)": "Índice Choppiness (14 días)",
    "Realized Profit Loss Ratio": "Ratio Ganancia Pérdida Realizada",
    # btc_price: recuadros de retornos (cadenas literales del JS, no tocan otros gráficos)
    "<span class=\"small\">Price now</span>": "<span class=\"small\">Precio actual</span>",
    "isLast ? 'Price now' : 'Price ' + fmtDate": "isLast ? 'Precio actual' : 'Precio ' + fmtDate",
    "const UNITS = {h: ['h', 'h'], d: ['day', 'days'], w: ['week', 'weeks'], m: ['month', 'months'], y: ['year', 'years']};":
        "const UNITS = {h: ['h', 'h'], d: ['día', 'días'], w: ['semana', 'semanas'], m: ['mes', 'meses'], y: ['año', 'años']};",
    "const fmtDate = ts => new Date(ts).toLocaleDateString('en-GB'": "const fmtDate = ts => new Date(ts).toLocaleDateString('es-ES'",
    "rangeText = 'All';": "rangeText = 'Todo';",
    "rangeText = 'Since ' + fmtDate": "rangeText = 'Desde ' + fmtDate",
}


replace_in_all_files_in_directory(directory_path, replacements)
print(f"Replacements done in all files in directory {directory_path}")

