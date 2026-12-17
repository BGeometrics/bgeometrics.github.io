/*
 * chart-upgrade-band-tv.js — equivalente de chart-upgrade-band.js para graficas
 * hechas con TradingView Lightweight Charts (paginas *_tv.html).
 *
 * Sombrea la zona entre el ultimo dato de la serie recortada (no suscriptores:
 * embargo de la ultima semana) y hoy, y pone encima la etiqueta "Login / Upgrade".
 *
 * chart       : chart de LightweightCharts (v5).
 * containerEl : elemento donde se creo el chart (position: relative).
 * seriesData  : serie [[tsMs, val], ...] cuyo ultimo dato marca el inicio de la banda.
 * opts        : { color, badgeColor, textColor, url, label, loginUrl, loginLabel }
 */
function addUpgradeBandTV(chart, containerEl, seriesData, opts) {
    opts = opts || {};
    var DAY = 86400;
    var lastPoint = null;
    for (var i = seriesData.length - 1; i >= 0; i--) {
        if (seriesData[i][1] != null) { lastPoint = seriesData[i]; break; }
    }
    var fromTime = lastPoint ? Math.floor(lastPoint[0] / 1000) : Math.floor(Date.now() / 1000);
    var now = new Date();
    var toTime = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 1000;
    if (toTime <= fromTime) return;

    // Serie "whitespace" (solo tiempos, sin valores) para que el eje de tiempo
    // llegue hasta hoy aunque ninguna serie tenga datos en esas fechas.
    var ws = [];
    for (var t = fromTime + DAY; t <= toTime; t += DAY) ws.push({ time: t });
    var wsSeries = chart.addSeries(LightweightCharts.LineSeries, {
        lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false
    });
    wsSeries.setData(ws);

    var band = document.createElement('div');
    band.style.cssText = 'position:absolute;top:0;z-index:2;pointer-events:none;background:' +
        (opts.color || 'rgba(128,128,128,0.15)') + ';';
    var badge = document.createElement('div');
    badge.style.cssText = 'position:absolute;z-index:4;white-space:nowrap;background:' + (opts.badgeColor || '#F7931A') +
        ';color:' + (opts.textColor || '#000000') +
        ';padding:4px 10px;border-radius:12px;font-weight:bold;font-size:12px;font-family:sans-serif;' +
        'box-shadow:0 1px 3px rgba(0,0,0,0.4);';
    badge.innerHTML =
        '<a href="' + (opts.loginUrl || (typeof bgLoginUrl === 'function' ? bgLoginUrl() : 'https://portal.bgeometrics.com/login')) +
        '" target="_blank" style="color:inherit;text-decoration:none;">' + (opts.loginLabel || 'Login') + '</a>' +
        ' / ' +
        '<a href="' + (opts.url || 'https://portal.bgeometrics.com/pricing') +
        '" target="_blank" style="color:inherit;text-decoration:none;">' + (opts.label || 'Upgrade') + '</a>';
    containerEl.appendChild(band);
    containerEl.appendChild(badge);

    function reposition() {
        var ts = chart.timeScale();
        var left = chart.priceScale('left').width();
        var plotW = ts.width();
        var plotH = containerEl.clientHeight - ts.height();
        var x1 = ts.timeToCoordinate(fromTime);
        var x2 = ts.timeToCoordinate(toTime);
        if (x1 === null || x2 === null) { band.style.display = 'none'; return; }
        x1 = Math.max(0, Math.min(plotW, x1));
        x2 = Math.max(0, Math.min(plotW, x2));
        band.style.display = x2 - x1 > 0 ? 'block' : 'none';
        band.style.left = (left + x1) + 'px';
        band.style.width = Math.max(0, x2 - x1) + 'px';
        band.style.height = plotH + 'px';
        // Centra la etiqueta sobre la banda sin dejar que se salga del area del grafico
        var bw = badge.offsetWidth, bh = badge.offsetHeight;
        var cx = (x1 + x2) / 2;
        cx = Math.min(Math.max(cx, bw / 2 + 4), plotW - bw / 2 - 4);
        badge.style.left = (left + cx - bw / 2) + 'px';
        badge.style.top = (plotH / 2 - bh / 2) + 'px';
    }

    chart.timeScale().subscribeVisibleLogicalRangeChange(function () { requestAnimationFrame(reposition); });
    chart.timeScale().subscribeSizeChange(function () { requestAnimationFrame(reposition); });
    requestAnimationFrame(reposition);
}
