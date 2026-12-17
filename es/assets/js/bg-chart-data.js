/*
 * bg-chart-data.js — carga de series para las graficas con gating de historico.
 *
 * No suscriptores (anonimo / FREE): usan el JSON estatico de GitHub Pages, que ya
 * viene recortado en origen (ultimos 4 anos, embargo de la ultima semana).
 * Suscriptores de pago: la cookie legible `bg_full=1` (la emite BGUser en el login
 * solo para tiers de pago) hace que la grafica consulte la API /chart/<slug>, que
 * devuelve el historico completo (autorizado server-side por la cookie HttpOnly
 * `bg_token`). `bg_full` es solo una pista de UI; la autorizacion real la enforce
 * el backend, asi que falsearla no da acceso.
 */

function bgIsSubscriber() {
    return document.cookie.split('; ').indexOf('bg_full=1') !== -1;
}

// URL de login que devuelve al usuario a la pagina en la que esta (BGUser valida
// `next` y solo acepta charts.bgeometrics.com; sin `next` el login acaba en /profile).
// Las graficas van en un iframe: se usa la pagina que lo contiene, no el fragmento.
function bgLoginUrl() {
    let page = 'https://charts.bgeometrics.com/';
    try {
        page = window.top.location.href;
    } catch (e) {
        /* grafica incrustada en otro dominio: se vuelve a la portada */
    }
    return 'https://portal.bgeometrics.com/login?next=' + encodeURIComponent(page);
}

// Cache en memoria: una sola promesa compartida por slug durante la carga de
// la pagina, para no repetir N fetches identicos a /chart/<slug> cuando varias
// series (p.ej. los 21 paises de m2-bank) provienen del mismo endpoint.
const _bgChartRowsCache = {};

function _bgFetchChartRows(slug) {
    if (!_bgChartRowsCache[slug]) {
        _bgChartRowsCache[slug] = fetch('https://api.bgeometrics.com/chart/' + slug, {
            credentials: 'include'
        }).then(r => r.json());
    }
    return _bgChartRowsCache[slug];
}

// Devuelve la serie en formato Highcharts [[tsMs, val], ...].
// slug      : metrica en la API (p.ej. 'aviv', 'cdd', 'btc-price', 'm2-bank').
// staticUrl : URL del JSON estatico recortado (fallback para no suscriptores o error).
// field     : opcional. Campo a extraer de la respuesta cuando el endpoint
//             devuelve varios campos ademas de d/unixTs (p.ej. 'usm2d' en
//             /chart/m2-bank). Si se omite, se autodetecta el primer campo
//             que no sea 'd' ni 'unixTs' (comportamiento igual que antes).
async function bgSeries(slug, staticUrl, field) {
    if (bgIsSubscriber()) {
        try {
            const rows = await _bgFetchChartRows(slug);
            if (Array.isArray(rows) && rows.length) {
                const k = field || Object.keys(rows[0]).find(x => x !== 'd' && x !== 'unixTs');
                return rows.map(o => [
                    Number(o.unixTs) * 1000,
                    o[k] == null ? null : Number(o[k])
                ]);
            }
        } catch (e) {
            /* cae al JSON estatico */
        }
    }
    return fetch(staticUrl).then(r => r.json());
}

// Media movil de `window` puntos sobre una serie [[tsMs, val], ...] ya resuelta
// (tipicamente el resultado de bgSeries). Se usa para derivar en el cliente
// metricas como el MVRV 365D MA a partir del historico completo del suscriptor,
// sin depender de un JSON estatico recortado ni de un endpoint dedicado.
// Replica pandas .rolling(window).mean(): null mientras no haya `window` puntos.
function bgRollingMean(series, window) {
    const result = [];
    const buffer = [];
    let sum = 0;

    for (const [ts, val] of series) {
        if (val == null) {
            result.push([ts, null]);
            continue;
        }
        buffer.push(val);
        sum += val;
        if (buffer.length > window) {
            sum -= buffer.shift();
        }
        result.push([ts, buffer.length === window ? sum / window : null]);
    }

    return result;
}

// Resta punto a punto dos series [[tsMs, val], ...] alineadas por indice
// (mismo origen y misma longitud, p.ej. mvrv menos su propio rolling mean).
function bgDiffSeries(seriesA, seriesB) {
    return seriesA.map(([ts, val], i) => {
        const other = seriesB[i] ? seriesB[i][1] : null;
        return [ts, (val == null || other == null) ? null : val - other];
    });
}

// Media movil exponencial de `span` puntos sobre una serie [[tsMs, val], ...].
// Replica pandas .ewm(span=span, adjust=False).mean(): arranca en el primer
// valor y en los huecos (null) repite la ultima media sin actualizarla.
function bgEma(series, span) {
    const alpha = 2 / (span + 1);
    const result = [];
    let ema = null;

    for (const [ts, val] of series) {
        if (val != null) {
            ema = (ema == null) ? val : alpha * val + (1 - alpha) * ema;
        }
        result.push([ts, ema]);
    }

    return result;
}

// Resta dos series [[tsMs, val], ...] emparejando por timestamp (no por indice),
// para series de distinto origen y longitud (p.ej. precio menos STH realized
// price). Devuelve un punto por cada timestamp de seriesA presente en seriesB.
function bgDiffSeriesByTs(seriesA, seriesB) {
    const byTs = new Map(seriesB.map(([ts, val]) => [ts, val]));
    const result = [];

    for (const [ts, val] of seriesA) {
        if (!byTs.has(ts)) {
            continue;
        }
        const other = byTs.get(ts);
        result.push([ts, (val == null || other == null) ? null : val - other]);
    }

    return result;
}

// Desplaza en el tiempo una serie [[tsMs, val], ...] `ms` milisegundos
// (p.ej. M2 global adelantado 10 semanas).
function bgShiftSeries(series, ms) {
    return series.map(([ts, val]) => [ts + ms, val]);
}
