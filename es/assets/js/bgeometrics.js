/**
 */
var names = [
{ name: "Precio Bitcoin USD", link: "reports/bitcoin_price_usd_g.html" },
{ name: "Bitcoin Capitalización", link: "capitalization.html" },
{ name: "Bitcoin Capitalización Realizada", link: "capitalization.html" },
{ name: "Bitcoin Capitalización del inversor", link: "capitalization.html" },
{ name: "Bitcoin Capitalización Thermo", link: "capitalization.html" },
{ name: "SOPR (Spent Output Profit Ratio)", link: "sopr.html" },
{ name: "LTH-SOPR (Long Term Hodler)", link: "sopr.html" },
{ name: "STH-SOPR (Short Term Hodler)", link: "sopr.html" },
{ name: "Bitcoin MVRV (Market Value Realized Value)", link: "mvrv.html" },
{ name: "Bitcoin MVRV Z-Score", link: "mvrv.html" },
{ name: "MVRV, LTH (Long Term Hodler) y STH (Short Term Hodler)", link: "mvrv.html" },
{ name: "Bitcoin Monedas Destruídas diarias (CDD)", link: "cdd.html" },
{ name: "CDD Ajustado 90-Day", link: "cdd.html" },
{ name: "Bitcoin, SP500 o S&P 500, Oro (Gold), Tesla", link: "graphics/sp500_gold.html" },
{ name: "Bitcoin Tabla de distribución de monedas y direcciones", link: "reports/bitcoin_distribution_tables.html" },
{ name: "Bitcoin Distribución de monedas", link: "graphics/distribution_coin.html" },
{ name: "Bitcoin Distribución en direcciones", link: "graphics/distribution_addr.html" },
{ name: "Bitcoin UTXOs por tipo de script (tipos de dirección)", link: "utxo_by_type.html" },
{ name: "Direcciones Taproot P2TR, P2WSH, P2WPKH, P2SH, P2PKH, P2PK", link: "utxo_by_type.html" },
{ name: "Bitcoin OHLC (Open High Low Close)", link: "ohlc.html" },
{ name: "NUPL (Net Unrealized Profit / Loss)", link: "reports/bitcoin_nupl_g.html" },
{ name: "Ondas Hodl Capitalización Realizada", link: "reports/bitcoin_reacap_hodl_waves_g.html" },
{ name: "Short Term Hodler (STH) Precio Realizado", link: "reports/bitcoin_realized_short_g.html" },
{ name: "Ondas Hodl", link: "hodl_waves.html" },
{ name: "Onda HODL 10Y+ (oferta de Bitcoin sin moverse más de 10 años)", link: "hodl_waves_10y.html" },
{ name: "Onda HODL 7Y+ (oferta de Bitcoin sin moverse más de 7 años)", link: "hodl_waves_7y.html" },
{ name: "Onda HODL 5Y+ (oferta de Bitcoin sin moverse más de 5 años)", link: "hodl_waves_5y.html" },
{ name: "Onda HODL 4Y+ (oferta de Bitcoin sin moverse más de 4 años)", link: "hodl_waves_4y.html" },
{ name: "Onda HODL 3Y+ (oferta de Bitcoin sin moverse más de 3 años)", link: "hodl_waves_3y.html" },
{ name: "Onda HODL 2Y+ (oferta de Bitcoin sin moverse más de 2 años)", link: "hodl_waves_2y.html" },
{ name: "Onda HODL 1Y+ (oferta de Bitcoin sin moverse más de 1 año)", link: "hodl_waves_1y.html" },
{ name: "Onda HODL 6M+ (oferta de Bitcoin sin moverse más de 6 meses)", link: "hodl_waves_6m.html" },
{ name: "Onda HODL 3M+ (oferta de Bitcoin sin moverse más de 3 meses)", link: "hodl_waves_3m.html" },
{ name: "Onda HODL 1M+ (oferta de Bitcoin sin moverse más de 1 mes)", link: "hodl_waves_1m.html" },
{ name: "Onda HODL 1W+ (oferta de Bitcoin sin moverse más de 1 semana)", link: "hodl_waves_1w.html" },
{ name: "Onda HODL 1D+ (oferta de Bitcoin sin moverse más de 1 día)", link: "hodl_waves_1d.html" },
{ name: "Bitcoin Fear y Greed", link: "reports/bitcoin_fear_greed_g.html" },
{ name: "AVIV (Asset Value to Investor Value) Ratio", link: "reports/bitcoin_aviv_g.html" },
{ name: "Bitcoin Ciclo de Halving", link: "reports/bitcoin_halving_cycle_g.html" },
{ name: "BTC histórico del precio price y el halving", link: "reports/bitcoin_price_g_log.html" },
{ name: "Bitcoin Halving Radar", link: "reports/bitcoin_halving_radar_g.html" },
{ name: "Bitcoin Velas anuales", link: "reports/bitcoin_year_candle_g.html" },
{ name: "Influencia del halving en el precio del mes de bitcoin", link: "reports/bitcoin_halving_month_g.html" },
{ name: "Bitcoin Distribución de monedas", link: "reports/bitcoin_distribution_coin_g.html" },
{ name: "Mapa de calor de las ballenas", link: "reports/bitcoin_whale_accumulation_heatmap_g.html" },
{ name: "Bitcoin Distribución de Humpback >10K", link: "reports/bitcoin_distribution_coin_g_humpback.html" },
{ name: "Bitcoin Distribución de Whale 1000-10K", link: "reports/bitcoin_distribution_coin_g_whale.html" },
{ name: "Whale (1K-10K) Net Position BTC in 30d", link: "reports/bitcoin_whale_30d_sum_g.html" },
{ name: "Shark (100-1000) Net Position BTC 30d", link: "reports/bitcoin_shark_30d_sum_g.html" },
{ name: "Bitcoin Distribución del precio realizado (URPD)", link: "graphics/distribution_realized_price.html" },
{ name: "Bitcoin URPD supply movido últimos 30 días", link: "graphics/distribution_realized_price_30d.html" },
{ name: "Bitcoin URPD supply movido últimos 30 días por STH y LTH", link: "graphics/distribution_realized_price_30d_holders.html" },
{ name: "Precio de bitcoin un día como hoy", link: "reports/bitcoin_price_usd_day_g.html" },
{ name: "Volatilidad en bitcoin", link: "reports/bitcoin_volatility_g.html" },
{ name: "Dominacia de bitcoin", link: "reports/bitcoin_dominance_g.html" },
{ name: "Rendimiento del precio diario de bitcoin", link: "reports/bitcoin_daily_price_performance_g.html" },
{ name: "Bitcoin Liveliness", link: "reports/bitcoin_liveliness_g.html" },
{ name: "Bitcoin SP500 (S&P 500) correlación (Plotly)", link: "reports/bitcoin_sp500_correlation_g.html" },
{ name: "Bitcoin SP500 (S&P 500) mapa de calor de correlación (Plotly)", link: "reports/bitcoin_sp500_corr_heatmap_g.html" },
{ name: "Bitcoin, SP500 (S&P 500) y Oro (Gold) volatilidad (Plotly)", link: "reports/bitcoin_SP500_gold_volatility_g.html" },
{ name: "MVRV Z-Score (Plotly)", link: "reports/bitcoin_mvrv_zscore_g.html" },
{ name: "Bitcoin Realized Price (Plotly)", link: "reports/bitcoin_realized_price_g.html" },
{ name: "Day moving average (Plotly)", link: "reports/bitcoin_200_moving_average_g.html" },
{ name: "Bitcoin Coin Destroyed Days Terminal Adjusted 90d (Plotly)", link: "reports/bitcoin_cdd_ajusted_90dma_g.html" },
{ name: "Long Term Hodler vs Short Term Hodler", link: "reports/bitcoin_lth_sth_g.html" },
{ name: "Services, custom charts, graphics", link: "services.html" },
{ name: "Open Interest Futures", link: "open_interest_futures.html" },
{ name: "ETF Balance Total", link: "etf.html" },
{ name: "ETF BTC Held", link: "etf_btc.html" },
{ name: "Precio en vivo", link: "ohlc_1m.html" },
{ name: "OHLC Semanal", link: "ohlc_7d.html" },
{ name: "Ciclo Pi", link: "pi_cycle.html" },
{ name: "Mayer Multiple (precio / SMA 200D)", link: "mayer_multiple.html" },
{ name: "Bitcoin RSI (Índice de Fuerza Relativa) 14 días y 14 semanas", link: "rsi.html" },
{ name: "Direcciones activas", link: "address_active.html" },
{ name: "Circulante de las Stablecoin", link: "stablecoin_supply.html" },
{ name: "BTC Power Law", link: "power_law.html" },
{ name: "SP500 (S&P 500), Oro (Gold), Tesla, MSTR", link: "sp500_gold.html" },
{ name: "Bitcoin frente al SP500 (S&P 500), Nasdaq 100, MSCI World y Oro (Gold)", link: "btc_vs_markets.html" },
{ name: "Bitcoin frente a Ethereum (ETH), Hyperliquid (HYPE), Monero (XMR) y Uniswap (UNI)", link: "crypto_vs_btc.html" },
{ name: "Criptomonedas frente a Bitcoin, rendimiento (% de variación): altcoins ETH, HYPE, XMR, UNI (crypto)", link: "crypto_vs_btc.html" },
{ name: "Ethereum (ETH) frente a Bitcoin (BTC) % de variación", link: "crypto_vs_btc.html" },
{ name: "Hyperliquid (HYPE) frente a Bitcoin (BTC) % de variación", link: "crypto_vs_btc.html" },
{ name: "Monero (XMR) precio frente a Bitcoin (BTC) % de variación", link: "crypto_vs_btc.html" },
{ name: "Uniswap (UNI) precio frente a Bitcoin (BTC) % de variación", link: "crypto_vs_btc.html" },
{ name: "M2 Masa monetaria", link: "m2.html" },
{ name: "Fed Funds", link: "fedfunds.html" },
{ name: "Descomposición del precio de BTC (política monetaria, prima de riesgo, adopción cripto; entrada SP500 / S&P 500)", link: "btc_price_decomposition.html" },
{ name: "Donación", link: "donation.html" },
{ name: "Ethereum SOPR", link: "eth_sopr.html" },
{ name: "Ethereum MVRV", link: "eth_mvrv.html" },
{ name: "Ethereum Oferta", link: "eth_supply.html" },
{ name: "Ethereum Capitalización de mercado", link: "eth_market_cap.html" },
{ name: "Ethereum Direcciones activas", link: "eth_active_addresses.html" },
{ name: "Ethereum Direcciones nuevas", link: "eth_new_addresses.html" },
{ name: "Ethereum Direcciones totales", link: "eth_addresses.html" },
{ name: "Ethereum Transacciones", link: "eth_txs.html" },
{ name: "Ethereum Volumen total", link: "eth_total_volume.html" },
{ name: "Ethereum Oferta activa hace 1 año o más", link: "eth_active_1y.html" },
{ name: "Ethereum Comisiones totales", link: "eth_total_tx_fees.html" },
{ name: "Ethereum Comisiones totales USD", link: "eth_total_tx_fees_usd.html" },
{ name: "Ethereum Gas total usado", link: "eth_total_gas_used.html" },
{ name: "Ethereum Precio medio del gas", link: "eth_mean_tx_gas_price.html" },
{ name: "Ethereum Flujos de ETF USD", link: "eth_etf_flows_usd.html" },
{ name: "Ethereum MVRV Z-Score", link: "eth_mvrv_zscore.html" },
{ name: "Ethereum NUPL", link: "eth_nupl.html" },
{ name: "Ethereum Precio realizado", link: "eth_realized_price.html" },
{ name: "Ethereum Capitalización realizada", link: "eth_realized_cap.html" },
{ name: "Ethereum Beneficio/pérdida realizado neto", link: "eth_net_realized_pl.html" },
{ name: "Ethereum en staking", link: "eth_staked.html" },
{ name: "Ethereum Depósitos de staking", link: "eth_staking_deposits.html" },
{ name: "Ethereum Precio realizado del staking", link: "eth_staking_realized_price.html" },
{ name: "Ethereum MVRV del staking", link: "eth_staking_mvrv.html" },
{ name: "Hyperliquid Capitalización", link: "hype_market_cap.html" },
{ name: "Hyperliquid Capitalización / FDV", link: "hype_mcap_fdv_ratio.html" },
{ name: "Hyperliquid Funding rate (anualizado)", link: "hype_funding_rate.html" },
{ name: "Hyperliquid Volumen de futuros CEX", link: "hype_cex_futures_volume_usd.html" },
{ name: "Hyperliquid Funding CEX (anualizado)", link: "hype_cex_funding_rate.html" },
{ name: "Hyperliquid Interés abierto CEX", link: "hype_cex_open_interest_usd.html" },
{ name: "Hyperliquid Tamaño medio de orden CEX", link: "hype_cex_avg_order_size_usd.html" },
{ name: "Hyperliquid CVD taker CEX (90 días)", link: "hype_cex_taker_cvd_90d_usd.html" },
{ name: "Hyperliquid Actividad minorista en futuros", link: "hype_futures_retail_activity.html" },
{ name: "Hyperliquid Tamaño medio de orden spot", link: "hype_spot_avg_order_size_usd.html" },
{ name: "Hyperliquid Actividad minorista en spot", link: "hype_spot_retail_activity.html" },
{ name: "Bitcoin Netflow de exchanges", link: "exchange_netflow.html" },
{ name: "Bitcoin Entradas y salidas de exchanges (BTC)", link: "exchange_inflow_outflow.html" },
{ name: "Bitcoin Entradas y salidas de exchanges (USD)", link: "exchange_inflow_outflow_usd.html" },
{ name: "Bitcoin Reservas en exchanges (BTC)", link: "exchange_reserve.html" },
{ name: "Bitcoin Reservas en exchanges (USD)", link: "exchange_reserve_usd.html" },
{ name: "Bitcoin Variación de reservas en exchanges a 30 días", link: "exchange_reserve_change.html" },
{ name: "Bitcoin Ratio de oferta en exchanges", link: "exchange_supply_ratio.html" },
{ name: "Bitcoin Transacciones de entrada y salida de exchanges", link: "exchange_tx_count.html" },
{ name: "Bitcoin Tamaño medio de entradas y salidas de exchanges", link: "exchange_mean_size.html" },
{ name: "Bitcoin Flujo entre exchanges", link: "exchange_to_exchange.html" },
{ name: "Bitcoin Netflow de mineros", link: "miner_netflow.html" },
{ name: "Bitcoin Entradas y salidas de mineros (BTC)", link: "miner_inflow_outflow.html" },
{ name: "Bitcoin Entradas y salidas de mineros (USD)", link: "miner_inflow_outflow_usd.html" },
{ name: "Bitcoin Reservas de mineros (BTC)", link: "miner_reserve_btc.html" },
{ name: "Bitcoin Reservas de mineros (USD)", link: "miner_reserve_usd.html" },
{ name: "Bitcoin Variación de reservas de mineros a 30 días", link: "miner_reserve_change.html" },
{ name: "Coinbase Premium Index", link: "coinbase_premium.html" },
{ name: "Espacio de trabajo BGeometrics", link: "workspace.html" },
];

function search() {
var searchQuery = document.getElementById('searchInput').value.toLowerCase();
var results = [];

for (var i = 0; i < names.length; i++) {
    if (names[i].name.toLowerCase().includes(searchQuery)) {
    results.push(names[i]);
    }
}

displayResults(results);
}

function displayResults(results) {
    var resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>No results found.</p>';
    } else {
        resultsContainer.innerHTML = '<ul>';

        for (var j = 0; j < results.length; j++) {
        resultsContainer.innerHTML += '<li><a href="' + results[j].link + '" target="_blank">' + results[j].name + '</a></li>';
        }

        resultsContainer.innerHTML += '</ul></br>';
    }
}

function handleKeyPress(event) {
    if (event.keyCode === 13) {
        search(); 
        event.preventDefault();
    }
}

function addCharts(_metricId, _text){
    var e = document.getElementById("metrics");
    var text;
    var yAxis = 0;

    if (_metricId.indexOf('_axis') > 0) {
        _metricId = _metricId.substring(0, _metricId.indexOf('_axis'));
        yAxis = 1;
    }
    else if (_metricId.indexOf('_2axis') > 0) {
        _metricId = _metricId.substring(0, _metricId.indexOf('_2axis'));
        yAxis = 2;
    }
    else if (_metricId.indexOf('_3axis') > 0) {
        _metricId = _metricId.substring(0, _metricId.indexOf('_3axis'));
        yAxis = 3;
    }
    else if (_metricId.indexOf('_4axis') > 0) {
        _metricId = _metricId.substring(0, _metricId.indexOf('_4axis'));
        yAxis = 4;
    }
    data = fetch('https://charts.bgeometrics.com/files/' + _metricId + '.json')
        .then(response => response.json());

    Promise.all([data]).then(values => {
        chart.addSeries({
            id: _metricId,
            name: _text,
            data: values[0],
            tooltip: {
                valueDecimals: 2
            },
            yAxis: yAxis
            
        });
    });
}

function setCookie(_metricsId){
    var cookieString = COOKIE_NAME + "=" + _metricsId;
    var date = new Date();
    date.setTime(date.getTime() + (90*24*60*60*1000)); // cookie 90 days
    expires = "; expires=" + date.toUTCString();
    document.cookie = cookieString + expires + "; path=/";
    //console.log("Set cookie " + cookieString + expires);

    return _metricsId
}

function getCookieValue(name) {
    const regex = new RegExp(`(^| )${name}=([^;]+)`)
    const match = document.cookie.match(regex)
    if (match) {
        return match[2]
    }
}

function deleteCookie(name) {
    document.cookie = name +'=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    //console.log("Delete cookie " + name);
}

function changeMetrics() {
    var e = document.getElementById("metrics");
    var value = e.value;
    var text = e.options[e.selectedIndex].text;

    // Show halvings
    if(value == "halving") {

        chart.xAxis[0].update({
              plotLines: [{
                    name: '1st halving',
                    label: {
                        text:'1st halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1354060800000
              }, {
                    name: '2nd halving',
                    label: {
                        text:'2nd halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1468022400000
              }, {
                    name: '3rd halving',
                    label: {
                        text:'3rd halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1589155200000
              }, {
                    name: '4th halving',
                    label: {
                        text:'4th halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1713571200000
              }
            ]
        });
    }
    else if(value == "relevant") {
        chart.xAxis[0].update({
              plotLines: [{
                    name: '1st halving',
                    label: {
                        text:'1st halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1354060800000
              }, {
                    name: '2nd halving',
                    label: {
                        text:'2nd halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1468022400000
              }, {
                    name: '3rd halving',
                    label: {
                        text:'3rd halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1589155200000
              }, {
                    name: '4th halving',
                    label: {
                        text:'4th halving',
                    },
                    color: '#777777',
                    dashStyle: 'Dash',
                    value: 1713571200000
              }, {
                    name: 'COVID-19',
                    label: {
                        text:'COVID-19',
                    },
                    color: 'red',
                    dashStyle: 'Dash',
                    value: 1584662400000
              }, {
                    name: 'Russia Ukraine War',
                    label: {
                        text:'Russia Ukraine War',
                    },
                    color: 'red',
                    dashStyle: 'Dash',
                    value: 1645660800000
              }, {
                    name: 'FTX liquidity crisis',
                    label: {
			    text:'FTX liquidity crisis',
                    },
                    color: 'red',
                    dashStyle: 'Dash',
                    value: 1667782800000
              }, {
                    name: 'ETFs debut',
                    label: {
			text:'ETFs debut',
                    },
                    color: 'green',
                    dashStyle: 'Dash',
                    value: 1704931200000
              }, {
                    name: 'Fork BCH',
                    label: {
			text:'Fork BCH',
                    },
                    color: 'green',
                    dashStyle: 'Dash',
                    value: 1501545600000
              }, {
                    name: 'Mt. Gox close',
                    label: {
			text:'Mt. Gox close',
                    },
                    color: 'red',
                    dashStyle: 'Dash',
                    value: 1393545600000
              }, {
                    name: 'FBI closes Silk Road',
                    label: {
			text:'FBI closes Silk Road',
                    },
                    color: 'green',
                    dashStyle: 'Dash',
                    value: 1380672000000
              }
            ]
        });
    }
    else if(value == "bull_bear") {
        // 2010-10-04 2011-06-06 
        chart.xAxis[0].addPlotBand({
            from: 1286150400000,
            to: 1307318400000,
            color: 'rgb(144, 237, 125, 0.2)',
        });
        // 2011-06-06 2011-11-18  
        chart.xAxis[0].addPlotBand({
            from: 1307318400000,
            to: 1321574400000,
            color: 'rgba(255, 0, 0, 0.15)',
        });
        // 2011-11-18 2013-04-09 
        chart.xAxis[0].addPlotBand({
            from: 1321574400000,
            to: 1365465600000,
            color: 'rgb(144, 237, 125, 0.2)',
        });
        // 2013-04-09 2013-07-06 
        chart.xAxis[0].addPlotBand({
            from: 1365465600000,
            to: 1373068800000,
            color: 'rgba(255, 0, 0, 0.15)',
        });
        // 2013-07-06 2013-11-29 
        chart.xAxis[0].addPlotBand({
            from: 1373068800000,
            to: 1385683200000,
            color: 'rgb(144, 237, 125, 0.2)',
        });
        // 2013-11-29 2015-01-14 
        chart.xAxis[0].addPlotBand({
            from: 1385683200000,
            to: 1420329600000,
            color: 'rgba(255, 0, 0, 0.15)',
        });
        // 2015-01-14 2017-12-17 
        chart.xAxis[0].addPlotBand({
            from: 1420329600000,
            to: 1513468800000, 
            color: 'rgb(144, 237, 125, 0.2)',
                //zIndex: 3
        });
        //2017-12-17 2018-12-15
        chart.xAxis[0].addPlotBand({
            from: 1513468800000, 
            to: 1544832000000, 
            color: 'rgba(255, 0, 0, 0.15)',
        });
        //2018-12-15 2021-04-12
        chart.xAxis[0].addPlotBand({
            from: 1544832000000,
            to: 1618185600000,  
            color: 'rgb(144, 237, 125, 0.2)',
        });

        //2021-04-12 2021-07-20
        chart.xAxis[0].addPlotBand({
            from: 1618185600000,
            to: 1626739200000,  
            color: 'rgba(255, 0, 0, 0.15)',
        });

        //2021-07-20 2021-11-08
        chart.xAxis[0].addPlotBand({
            from: 1626739200000,  
            to: 1636329600000,  
            color: 'rgb(144, 237, 125, 0.2)',
        });

        //2021-11-08 2022-12-26
        chart.xAxis[0].addPlotBand({
            from: 1636329600000,  
            to: 1672012800000,  
            color: 'rgba(255, 0, 0, 0.15)',
        });

        //2022-12-26 ...
        chart.xAxis[0].addPlotBand({
            from: 1672012800000,
            to: 1767225600000,  
            color: 'rgb(144, 237, 125, 0.2)',
        });
    }
    else if(value == "max_pain") {
        // 2015-01-03 2015-10-12 
        chart.xAxis[0].addPlotBand({
            from: 1420243200000,
            to: 1444608000000,
            color: 'rgb(0, 0, 255, 0.3)',
        });
        // 2018-11-22 2019-03-28  
        chart.xAxis[0].addPlotBand({
            from: 1542844800000,
            to: 1553731200000,
            color: 'rgb(0, 0, 255, 0.3)',
        });
        // 2022-08-22 2023-01-09  
        chart.xAxis[0].addPlotBand({
            from: 1661126400000,
            to: 1673222400000,
            color: 'rgb(0, 0, 255, 0.3)',
        });
    }
    else if(value == "min_pain") {
        // 2011-11-17 2012-01-15
        chart.xAxis[0].addPlotBand({
	    from: 1321491601000,
            to: 1326589201000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2013-01-06 2013-04-09
        chart.xAxis[0].addPlotBand({
            from: 1357434001000,
            to: 1365469201000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2013-10-02 2013-12-04
        chart.xAxis[0].addPlotBand({
            from: 1380675601000,
            to: 1386118801000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2017-09-14 2017-12-16
        chart.xAxis[0].addPlotBand({
            from: 1505610001000,
            to: 1513386001000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2019-03-31 2019-06-26
        chart.xAxis[0].addPlotBand({
            from: 1553994000000,
            to: 1561510800000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2021-01-27 2021-05-07
        chart.xAxis[0].addPlotBand({
            from: 1611709201000,
            to: 1620349201000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2021-09-29 2021-11-08
        chart.xAxis[0].addPlotBand({
	    from: 1632877201000,
            to: 1636333201000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
        // 2024-06-22 2024-03-13
        chart.xAxis[0].addPlotBand({
	    from: 1705885200000,
            to: 1710291600000,
            color: 'rgb(255, 0, 0, 0.3)',
        });
    }
    else if(value == "zone_0") {
	    console.log('zone 0');
        chart.yAxis[1].addPlotBand({
            from: -100, 
            to: 0,
            color: 'rgb(0, 255, 0, 0.1)',
        });
        chart.yAxis[2].addPlotBand({
            from: -100, 
            to: 0,
            color: 'rgb(0, 255, 0, 0.1)',
        });
        chart.yAxis[3].addPlotBand({
            from: -100, 
            to: 0,
            color: 'rgb(0, 255, 0, 0.1)',
        });
    }
    else if(value == "zone_1") {
	    console.log('zone 1');
        //var extremes = chart.yAxis[0].getExtremes();
        chart.yAxis[1].addPlotBand({
            from: -100, 
            to: 1,
            color: 'rgb(0, 255, 0, 0.2)',
        });
        chart.yAxis[2].addPlotBand({
            from: -100, 
            to: 1,
            color: 'rgb(0, 255, 0, 0.2)',
        });
        chart.yAxis[3].addPlotBand({
            from: -100, 
            to: 1,
            color: 'rgb(0, 255, 0, 0.2)',
        });
    }
    else {
        // set cookie
        if(!metricsId.includes(value)){
            if(metricsId.length == 0) 
                metricsId = value;
            else
                metricsId = metricsId + "!$" + value;

            addCharts(value, text);
            deleteCookie(COOKIE_NAME);
            setCookie(metricsId);
        }
    }
}

function deleteSeries() {
    for (i=0; i<=chart.series.length; i++) {
       chart.series[1].remove(false);
    }
    deleteCookie(COOKIE_NAME);
    metricsId = "";
}

function hideInputElement(element) {
    if (element && element instanceof HTMLElement) {
        element.style.display = 'none'; // Hide the element
    }
}

function showInputElement(element) {
    if (element && element instanceof HTMLElement) {
        console.log(element);
        element.style.display = 'block'; // Restore default display (e.g., 'block' or 'inline')
    }
}

function convertStringToDate(dateString) {
    const dateObject = new Date(Date.parse(dateString));

    return dateObject;
}

function timeConverter(UNIX_timestamp){
    var a = new Date(UNIX_timestamp);
    var year = a.getFullYear();
    var month = a.getMonth();
    var date = a.getDate();
    var time = date + ' ' + month + ' ' + year;

    return time;
}

function getMetricsShortTerm() {
    fetch('https://bitcoin-data.com/v1/alfabitcoin/last')  
        .then(response => response.json())
        .then(shortTerm => {
            const dataContainer = document.getElementById('data-container');
            dataContainer.innerHTML = ''; 
            const itemElement = document.createElement('div'); 
            clas="";
            term="";

            let [_clas, _term] = tableTraffic(shortTerm.miners_sale, clas, term);
            clasMiner = _clas;
            termMiner = _term;
            [_clas, _term] = tableTraffic(shortTerm.funding_rate, clas, term);
            clasFunding = _clas;
            termFunding = _term;
            [_clas, _term] = tableTraffic(shortTerm.nvts, clas, term);
            clasNvts = _clas;
            termNvts = _term;
            [_clas, _term] = tableTraffic(shortTerm.sth_realized_price, clas, term);
            clasSTH = _clas;
            termSTH = _term;
            [_clas, _term] = tableTraffic(shortTerm.short_term_trend, clas, term);
            clasShort = _clas;
            termShort = _term;
            [_clas, _term] = tableTraffic(shortTerm.global_liquidity, clas, term);
            clasGlobal = _clas;
            termGlobal = _term;
            [_clas, _term] = tableTraffic(shortTerm.vdd, clas, term);
            clasVdd = _clas;
            termVdd = _term;
            [_clas, _term] = tableTraffic(shortTerm.geopolitical_risk, clas, term);
            clasGeo = _clas;
            termGeo = _term;
            [_clas, _term] = tableTraffic(shortTerm.state_industry, clas, term);
            clasState = _clas;
            termState = _term;
            //[_clas, _term] = tableTraffic(shortTerm.average, clas, term);
            clasAverage = 'class="table-dark"';
            termAverage = shortTerm.average;

            itemElement.innerHTML = `
                <div class="col-lg-3">
                    <table class="table table-success">
                    <tr ${clasMiner}>
                        <td>Venta mineros</td>
                        <td>${termMiner}</td>
                    </tr>
                    <tr ${clasFunding}>
                        <td>Funding Rate</td>
                        <td>${termFunding}</td>
                    </tr>
                    <tr ${clasNvts}>
                        <td>Dynamic Range NVT</td>
                        <td>${termNvts}</td>
                    </tr>
                    <tr ${clasSTH}>
                        <td>STH Realized Price</td>
                        <td>${termSTH}</td>
                    </tr>
                    <tr ${clasShort}>
                        <td>Tendencia corto plazo</td>
                        <td>${termShort}</td>
                    </tr>
                    <tr ${clasGlobal}>
                        <td>Liquidez Global</td>
                        <td>${termGlobal}</td>
                    </tr>
                    <tr ${clasVdd}>
                        <td>Value Days Destroyed</td>
                        <td>${termVdd}</td>
                    </tr>
                    <tr ${clasGeo}>
                        <td>Riesgo Geopolítico</td>
                        <td>${termGeo}</td>
                    </tr>
                    <tr ${clasState}>
                        <td>Estado de la industria</td>
                        <td>${termState}</td>
                    </tr>
                    <tr ${clasAverage}>
                        <td>Total</td>
                        <td>${termAverage}</td>
                    </tr>
                </table>
            </div>
            `;
            dataContainer.appendChild(itemElement);
        })
        .catch(error => console.error('Error fetching data:', error));
}

function tableTraffic(value, clas, term){
    if (value == 100) {
        clas = "class='table-danger'";
        term = "Alto";
    }
    else if (value == 50) {
        clas = "class='table-warning'";
        term = "Medio";
    }
    else {
        cla = "class='table-success'"
        term = "Bajo";
    }
    
    return [clas, term]
}

// Modal alerts
// Get the link and modal elements
var openModalLink = document.getElementById('openModalLink');
var modal = new bootstrap.Modal(document.getElementById('myModal'));

// When the link is clicked, open the modal
openModalLink.addEventListener('click', function(event) {
    event.preventDefault(); // Prevent the link's default behavior
    modal.show(); // Show the modal
});

document.getElementById('emailForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form from reloading the page
    const email = document.getElementById('email').value.trim();
    if (email) {
        //window.location.href = `/suggestion/alert-email.html?email=${encodeURIComponent(email)}`;
        window.location.href = `https://bitcoin-data.com/suggestion/alert-email.html?email=${encodeURIComponent(email)}`;
    } else {
        alert('Please enter a valid email address.');
    }
});

async function sendEmail() {
        const email = document.getElementById('email').value.trim();

        if (!email) {
            alert('Please enter a valid email address.');
            return;
        }

        const payload = {
            to: email
        };

        try {
            const response = await fetch('https://bitcoin-data.com/suggestion/api/email/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.text();
            if (response.ok) {
                document.getElementById('responseMessage').style.color = 'green';
            } else {
                document.getElementById('responseMessage').style.color = 'red';
            }
            document.getElementById('responseMessage').textContent = result;
        } catch (error) {
            console.error('Error:', error);
            document.getElementById('responseMessage').style.color = 'red';
            document.getElementById('responseMessage').textContent = 'Failed to send email. Please try again.';
        }
}

