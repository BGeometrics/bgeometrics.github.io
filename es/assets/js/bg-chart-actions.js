/*
 * bg-chart-actions.js — barra de acciones bajo la grafica: alerta, CSV, API y preguntar a la IA.
 *
 * Solo aparece en las paginas de BG_CHART_ACTIONS (nombre de fichero sin `_dark` ni `.html`).
 * Para anadir una: `alert` es el nombre de la metrica en bg_metric, `slug` el de /chart/<slug> y
 * `api` el ancla de la documentacion. El CSV sale de /chart/<slug>, que recorta en el servidor a
 * quien no es suscriptor (4 anos y 7 dias de retraso), igual que la propia grafica.
 */
(function () {
    var PORTAL = 'https://portal.bgeometrics.com';
    var API = 'https://api.bgeometrics.com';
    var BG_CHART_ACTIONS = {
        mvrv: { name: 'Bitcoin MVRV Z-Score', alert: 'MVRV Z-Score', slug: 'mvrv-zscore', api: '#tag/mvrv/GET/v1/mvrv-zscore' },
        mvrv_ratio: { name: 'Bitcoin MVRV Ratio', alert: 'MVRV', slug: 'mvrv', api: '#tag/mvrv/GET/v1/mvrv' },
        sopr: { name: 'Bitcoin SOPR', alert: 'SOPR', slug: 'sopr', api: '#tag/sopr/GET/v1/sopr' },
        nupl: { name: 'Bitcoin NUPL', alert: 'NUPL', slug: 'nupl', api: '#tag/nupl/GET/v1/nupl' },
        sth_realized_price: { name: 'Bitcoin STH Realized Price', alert: 'STH Realized Price', slug: 'sth-realized-price', api: '#tag/realized-price/GET/v1/sth-realized-price' },
        moving_average: { name: 'Bitcoin moving averages', alert: 'BTC price 200 DMA', slug: 'btc-price', api: '' }
    };
    var TEXT = {
        en: {
            alert: 'Create alert', csv: 'Download CSV', api: 'API', ai: 'Ask AI', loading: 'Downloading…', error: 'Download failed, try again', limit: 'Hourly limit reached, try later',
            upsell: 'Free view: last 4 years, key metrics 7 days behind.', login: 'Log in', plans: 'See plans',
            prompt: 'Explain what this chart says about the Bitcoin market right now, and what its limits are: '
        },
        es: {
            alert: 'Crear alerta', csv: 'Descargar CSV', api: 'API', ai: 'Preguntar a la IA', loading: 'Descargando…', error: 'Error al descargar, prueba otra vez', limit: 'Límite por hora alcanzado, prueba más tarde',
            upsell: 'Vista gratuita: últimos 4 años y métricas principales con 7 días de retraso.', login: 'Iniciar sesión', plans: 'Ver planes',
            prompt: 'Explica qué dice ahora esta gráfica sobre el mercado de Bitcoin y qué límites tiene: '
        }
    };

    function link(icon, text, href) {
        var a = document.createElement('a');
        a.className = 'btn btn-sm btn-outline-secondary';
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.innerHTML = '<i class="bi ' + icon + '"></i> ';
        a.appendChild(document.createTextNode(text));
        return a;
    }

    function toCsv(rows) {
        var keys = Object.keys(rows[0]).filter(function (k) { return k !== 'unixTs'; });
        var lines = rows.map(function (r) {
            return keys.map(function (k) { return r[k] == null ? '' : r[k]; }).join(',');
        });
        return [keys.join(',')].concat(lines).join('\n') + '\n';
    }

    function downloadCsv(slug, button, t) {
        var label = button.lastChild;
        button.disabled = true;
        label.textContent = t.loading;
        fetch(API + '/chart/' + slug, { credentials: 'include' })
            .then(function (r) {
                if (r.status === 429) throw new Error('limit');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(function (rows) {
                if (!Array.isArray(rows) || !rows.length) throw new Error('empty');
                var a = document.createElement('a');
                a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv' }));
                a.download = 'bgeometrics-' + slug + '.csv';
                a.click();
                setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
                label.textContent = t.csv;
            })
            .catch(function (e) { label.textContent = e.message === 'limit' ? t.limit : t.error; })
            .then(function () { button.disabled = false; });
    }

    function render() {
        var page = location.pathname.split('/').pop().replace(/(_dark)?\.html$/, '');
        var chart = document.getElementById('container-iframe');
        if (!chart || !Object.prototype.hasOwnProperty.call(BG_CHART_ACTIONS, page)) return;
        var cfg = BG_CHART_ACTIONS[page];
        var es = location.pathname.indexOf('/es/') === 0;
        var t = es ? TEXT.es : TEXT.en;
        var canonical = 'https://charts.bgeometrics.com/' + (es ? 'es/' : '') + page + '.html';

        var bar = document.createElement('div');
        bar.id = 'bg-chart-actions';
        bar.className = 'd-flex flex-wrap justify-content-center align-items-center gap-2 mt-2';
        bar.appendChild(link('bi-bell', t.alert, PORTAL + '/alerts?metric=' + encodeURIComponent(cfg.alert)));

        var csv = document.createElement('button');
        csv.type = 'button';
        csv.className = 'btn btn-sm btn-outline-secondary';
        csv.innerHTML = '<i class="bi bi-download"></i> ';
        csv.appendChild(document.createTextNode(t.csv));
        csv.addEventListener('click', function () { downloadCsv(cfg.slug, csv, t); });
        bar.appendChild(csv);

        bar.appendChild(link('bi-code-slash', t.api, API + '/scalar.html' + cfg.api));
        bar.appendChild(link('bi-robot', t.ai, 'https://claude.ai/new?q=' + encodeURIComponent(t.prompt + cfg.name + ' ' + canonical)));

        if (!bgIsSubscriber()) {
            var upsell = document.createElement('div');
            upsell.className = 'w-100 text-center small px-4';
            upsell.appendChild(document.createTextNode(t.upsell + ' '));
            // Tambien lo ve un suscriptor que ha perdido la sesion: primero, volver a entrar
            var login = document.createElement('a');
            login.href = bgLoginUrl();
            login.textContent = t.login;
            upsell.appendChild(login);
            upsell.appendChild(document.createTextNode(' / '));
            var plans = document.createElement('a');
            plans.href = PORTAL + '/pricing';
            plans.textContent = t.plans;
            upsell.appendChild(plans);
            bar.appendChild(upsell);
        }
        chart.insertAdjacentElement('afterend', bar);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
    else render();
})();
