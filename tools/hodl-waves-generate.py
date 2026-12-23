#!/usr/bin/python3

"""
Genera las graficas graphics/hodl_waves_<edad>.html (oferta sin moverse desde hace mas de 1 dia ... 10
anos) desde hodl-waves-chart-template.html, y sus textos web-generation-end-hodl-waves-<edad>.html en
ingles y en es/. Ejecutar desde tools/ al cambiar la plantilla o los textos. Las variantes dark y las de
es/graphics las saca web-generation-pages-all.sh; la grafica detecta el idioma por la ruta.

Los datos son las bandas hw_age_*_10.json de bitcoin-scripts/btc-file-hodl-waves-10-saturn.py.
"""

# edad, etiqueta, nombre en ingles y en espanol, base, bandas que suman, bandas que restan
AGES = [
    ('10y', '10Y', '10 years', '10 años', 0, ['10y'], []),
    ('7y', '7Y', '7 years', '7 años', 0, ['7y_10y', '10y'], []),
    ('5y', '5Y', '5 years', '5 años', 0, ['5y_7y', '7y_10y', '10y'], []),
    ('4y', '4Y', '4 years', '4 años', 0, ['4y_5y', '5y_7y', '7y_10y', '10y'], []),
    ('3y', '3Y', '3 years', '3 años', 0, ['1y'], ['1y_2y', '2y_3y']),
    ('2y', '2Y', '2 years', '2 años', 0, ['1y'], ['1y_2y']),
    ('1y', '1Y', '1 year', '1 año', 0, ['1y'], []),
    ('6m', '6M', '6 months', '6 meses', 0, ['6m'], []),
    ('3m', '3M', '3 months', '3 meses', 0, ['6m', '3m_6m'], []),
    ('1m', '1M', '1 month', '1 mes', 1, [], ['0d_1d', '1d_1w', '1w_1m']),
    ('1w', '1W', '1 week', '1 semana', 1, [], ['0d_1d', '1d_1w']),
    ('1d', '1D', '1 day', '1 día', 1, [], ['0d_1d']),
]

# Lo que muestra cada curva. Cifras de los datos hasta el 22-12-2026.
FACTS = {
    '10y': ("The first coins reached this age in January 2019, ten years after the first block. The share was 7.8% in June 2020 and 17.8% in December 2026. Part of it is probably lost for good, including the coins mined in the first years that have never moved.",
            "Las primeras monedas llegaron a esta edad en enero de 2019, diez años después del primer bloque. La parte era del 7,8% en junio de 2020 y del 17,8% en diciembre de 2026. Probablemente una parte está perdida para siempre, como las monedas minadas en los primeros años que nunca se han movido."),
    '7y': ("The first coins reached this age in January 2016. The share stood at 25.7% in December 2026, just below its high of 26.4% in November 2026.",
           "Las primeras monedas llegaron a esta edad en enero de 2016. En diciembre de 2026 era el 25,7%, algo por debajo de su máximo del 26,4% de noviembre de 2026."),
    '5y': ("The share grew from 13.3% in January 2016 to a high of 34.1% in October 2026. It fell to 32.1% on 6 December 2026, when Binance moved about 339,000 BTC from 2021 between its own wallets.",
           "La parte pasó del 13,3% en enero de 2016 a un máximo del 34,1% en octubre de 2026. Bajó al 32,1% el 6 de diciembre de 2026, cuando Binance movió unos 339.000 BTC de 2021 entre sus propias carteras."),
    '4y': ("Four years is about one full halving cycle, so these coins have been held through both a bull and a bear market. The share grew from 19.0% in January 2016 to a high of 38.9% in June 2025.",
           "Cuatro años es más o menos un ciclo completo entre halvings: estas monedas se han mantenido en un mercado alcista y en uno bajista. La parte pasó del 19,0% en enero de 2016 a un máximo del 38,9% en junio de 2025."),
    '3y': ("The share grew from 23.4% in January 2016 to a high of 46.8% in May 2024, and was 38.8% in December 2026.",
           "La parte pasó del 23,4% en enero de 2016 a un máximo del 46,8% en mayo de 2024, y era del 38,8% en diciembre de 2026."),
    '2y': ("The low since 2016 was 32.0% in February 2019, after the 2017 bull market, and the high was 57.8% in December 2023, after the 2022 bear market.",
           "El mínimo desde 2016 fue el 32,0% en febrero de 2019, tras el mercado alcista de 2017, y el máximo el 57,8% en diciembre de 2023, tras el mercado bajista de 2022."),
    '1y': ("This is the most followed HODL wave. The low since 2016 was 40.6% in March 2018, three months after the 2017 price top, and the high was 70.7% in December 2023, before the 2024 rally.",
           "Es la onda HODL más seguida. El mínimo desde 2016 fue el 40,6% en marzo de 2018, tres meses después del techo de 2017, y el máximo el 70,7% en diciembre de 2023, antes de la subida de 2024."),
    '6m': ("Six months is close to the 155 days often used to separate long-term from short-term holders. The low since 2016 was 49.8% in January 2018, one month after the price top, and the high was 81.5% in July 2026.",
           "Seis meses se acerca a los 155 días que suelen separar a los inversores de largo y de corto plazo. El mínimo desde 2016 fue el 49,8% en enero de 2018, un mes después del techo del precio, y el máximo el 81,5% en julio de 2026."),
    '3m': ("The low since 2016 was 63.1% in October 2017, during the rally to the price top, and the high was 89.1% in October 2023, in a quiet market.",
           "El mínimo desde 2016 fue el 63,1% en octubre de 2017, en plena subida hacia el techo, y el máximo el 89,1% en octubre de 2023, con el mercado en calma."),
    '1m': ("The low since 2016 was 74.7% in August 2017, in the middle of the bull market, and the high was 95.2% in October 2023, when few coins changed hands.",
           "El mínimo desde 2016 fue el 74,7% en agosto de 2017, en pleno mercado alcista, y el máximo el 95,2% en octubre de 2023, cuando pocas monedas cambiaban de manos."),
    '1w': ("What is missing to 100% are the coins moved in the last week. The low since 2016 was 86.6% in August 2017 and the high was 98.2% in March 2025.",
           "Lo que falta hasta el 100% son las monedas movidas en la última semana. El mínimo desde 2016 fue el 86,6% en agosto de 2017 y el máximo el 98,2% en marzo de 2025."),
    '1d': ("What is missing to 100% are the coins moved in the last 24 hours, so sharp drops mark days of very high activity. The low since 2016 was 95.3% on 6 December 2026, when Binance moved about 339,000 BTC between its own wallets.",
           "Lo que falta hasta el 100% son las monedas movidas en las últimas 24 horas, así que las caídas bruscas marcan días de mucha actividad. El mínimo desde 2016 fue el 95,3% el 6 de diciembre de 2026, cuando Binance movió unos 339.000 BTC entre sus propias carteras."),
}

TEXT = {
    'en': {
        'title': 'Bitcoin {label}+ HODL Wave', 'nav': 'Coins unmoved for more than:', 'aria': 'HODL wave age',
        'what': 'Percentage of the circulating supply of Bitcoin that has not moved on-chain for more than {age}, with the BTC price.',
        'read': 'A rising line means coins are being held and growing older. A falling line means coins of that age are being spent, which has often happened as prices rose and long-term holders sold.',
        'limit': 'The chart counts movements, not sales: when an exchange moves coins between its own wallets, their age goes back to zero. This happened in November 2025 and in December 2026.',
        'more': 'See all the age bands together in <a href="hodl_waves_10.html">Bitcoin HODL Waves</a>, or in BTC in <a href="hodl_waves_supply.html">HODL Waves Supply</a>. Updated daily.',
        'api': 'HODL Waves Supply',
    },
    'es': {
        'title': 'Oferta de Bitcoin sin moverse más de {age}', 'nav': 'Monedas sin moverse más de:', 'aria': 'Antigüedad',
        'what': 'Porcentaje de la oferta circulante de Bitcoin que no se ha movido en la cadena desde hace más de {age}, junto al precio de BTC. También se conoce como onda HODL {label}+.',
        'read': 'Si la línea sube, las monedas se guardan y envejecen. Si baja, se están gastando monedas de esa edad, algo que ha ocurrido a menudo cuando el precio subía y vendían los inversores de largo plazo.',
        'limit': 'La gráfica cuenta movimientos, no ventas: cuando un exchange pasa monedas entre sus propias carteras, su antigüedad vuelve a cero. Ocurrió en noviembre de 2025 y en diciembre de 2026.',
        'more': 'Todas las bandas de edad juntas están en <a href="hodl_waves_10.html">Ondas HODL de Bitcoin</a>, y en BTC en <a href="hodl_waves_supply.html">Ondas HODL en BTC</a>. Se actualiza a diario.',
        'api': 'HODL Waves Supply',
    },
}

# En las paginas _dark los enlaces entre edades siguen en modo oscuro
DARK_LINKS = """    <script>
      if (/_dark\\.html$/.test(location.pathname)) {
        document.querySelectorAll('.hodl-ages a').forEach(a => a.setAttribute('href', a.getAttribute('href').replace('.html', '_dark.html')));
      }
    </script>
"""


def chart(template, age, label, es_age, base, plus, minus):
    page = template.replace('__LABEL__', label).replace('__ES_AGE__', es_age).replace('__BASE__', str(base))
    page = page.replace('__PLUS__', repr(plus)).replace('__MINUS__', repr(minus))
    with open('../graphics/hodl_waves_' + age + '.html', 'w', encoding='utf-8', newline='\n') as file:
        file.write(page)


def end_page(lang, age):
    prefix = 'es/' if lang == 'es' else ''
    with open(prefix + 'web-generation-end-eth-active-1y.html', encoding='utf-8') as file:
        model = file.read().replace('\r\n', '\n')
    # Pie de pagina y scripts comunes: todo lo que va detras de la primera seccion
    footer = model[model.index('    </section>'):]

    text = TEXT[lang]
    row = next(r for r in AGES if r[0] == age)
    names = {'label': row[1], 'age': row[3] if lang == 'es' else row[2]}
    buttons = ''
    for other in AGES:
        name = other[3] if lang == 'es' else other[2]
        current = other[0] == age
        buttons += '          <a class="btn btn-sm {}" href="hodl_waves_{}.html"{}>{}</a>\n'.format(
            'btn-primary' if current else 'btn-outline-secondary', other[0], ' aria-current="page"' if current else '', name)

    page = """    <br>
    <section>
      <div class="container">
        <nav class="hodl-ages d-flex flex-wrap align-items-center gap-2 mb-4" aria-label="{aria}">
          <span>{nav}</span>
{buttons}        </nav>
        <a href="graphics/hodl_waves_{age_id}.html">
          <h5>{title}</h5>
        </a>
        <p>
          {what}
          <br><br>
          {fact}
          <br><br>
          {read}
          <br><br>
          {limit}
          <br><br>
          {more}
          <br><br>
          <b>API:</b>
          <a href="https://api.bgeometrics.com/scalar.html#tag/hodl-waves/GET/v1/hodl-waves-supply" target="_blank" rel="noopener noreferrer">{api}</a>
        </p>

      </div>

""".format(aria=text['aria'], nav=text['nav'], buttons=buttons, age_id=age, title=text['title'].format(**names),
           what=text['what'].format(**names), fact=FACTS[age][1 if lang == 'es' else 0], read=text['read'],
           limit=text['limit'], more=text['more'], api=text['api'])
    with open(prefix + 'web-generation-end-hodl-waves-' + age + '.html', 'w', encoding='utf-8', newline='\n') as file:
        file.write(page + footer.replace('    </section>\n', '    </section>\n' + DARK_LINKS, 1))


def main():
    with open('hodl-waves-chart-template.html', encoding='utf-8') as file:
        template = file.read()
    for age, label, _, es_age, base, plus, minus in AGES:
        chart(template, age, label, es_age, base, plus, minus)
        end_page('en', age)
        end_page('es', age)


if __name__ == '__main__':
    main()
