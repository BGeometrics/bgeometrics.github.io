/* BGeometrics AI Chat Widget — vanilla JS, no dependencies */
(function () {
  'use strict';

  // ── Configuration ─────────────────────────────────────────────────────────────
  var cfg = window.BG_CHAT_CONFIG || {};
  var ENDPOINT = cfg.endpoint || 'https://mcp.bitcoin-data.com/chat';
  var TOKEN    = cfg.token    || null;
  var HISTORY_KEY = 'bgcw-history';
  var HISTORY_MAX = 12; // messages: 6 questions with their answers

  // ── Texts ─────────────────────────────────────────────────────────────────────
  var CONTACT = 'https://portal.bgeometrics.com/contact';
  var TEXT = {
    en: {
      open: 'Open BGeometrics AI assistant', close: 'Close chat', reset: 'New conversation', send: 'Send',
      welcome: 'Hi! I\'m the <strong>BGeometrics</strong> assistant. Ask me about Bitcoin metrics, or about your plan, downloads and the API.',
      try: 'Try:', placeholder: 'Ask about metrics, your plan or the API...', question: 'Your question',
      chips: ['How has the MVRV changed this year?', 'Bitcoin market overview', 'How do I download the data?', 'How do I cancel my subscription?'],
      thinking: 'Thinking…', searching: 'Searching metrics…', fetching: 'Fetching data…',
      limit: 'You have reached the question limit for now. Please try again later.',
      unavailable: 'The assistant is not available right now.', contact: 'Contact us',
      good: 'Helpful', bad: 'Not helpful', thanks: 'Thanks!', chart: 'View chart →',
      note: 'AI answers can be wrong. Not financial advice.'
    },
    es: {
      open: 'Abrir el asistente BGeometrics AI', close: 'Cerrar el chat', reset: 'Nueva conversación', send: 'Enviar',
      welcome: '¡Hola! Soy el asistente de <strong>BGeometrics</strong>. Pregúntame por las métricas de Bitcoin, o por tu plan, las descargas y la API.',
      try: 'Prueba con:', placeholder: 'Pregunta por métricas, tu plan o la API...', question: 'Tu pregunta',
      chips: ['¿Cómo ha cambiado el MVRV este año?', 'Resumen del mercado de Bitcoin', '¿Cómo descargo los datos?', '¿Cómo cancelo mi suscripción?'],
      thinking: 'Pensando…', searching: 'Buscando métricas…', fetching: 'Consultando datos…',
      limit: 'Has llegado al límite de preguntas por ahora. Prueba más tarde.',
      unavailable: 'El asistente no está disponible ahora.', contact: 'Contacto',
      good: 'Me ha servido', bad: 'No me ha servido', thanks: '¡Gracias!', chart: 'Ver gráfico →',
      note: 'La IA puede equivocarse. No es consejo de inversión.'
    }
  };
  var t = TEXT[location.pathname.indexOf('/es/') === 0 ? 'es' : 'en'];

  // ── Conversation (this tab only) ──────────────────────────────────────────────
  function loadHistory() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(HISTORY_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (_) { return []; }
  }
  function saveHistory(list) {
    try { sessionStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (_) { /* private mode */ }
  }

  // ── Theme detection ───────────────────────────────────────────────────────────
  // Astro site adds html.dark; charts.bgeometrics.com uses data-theme on body
  function isDark() {
    if (document.documentElement.classList.contains('dark')) return true;
    if (document.body && document.body.getAttribute('data-theme') === 'dark') return true;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  // ── Minimal markdown renderer ─────────────────────────────────────────────────
  function renderMarkdown(text) {
    // Escape HTML first
    var safe = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;'); // a quote in a link must not close its attribute

    // `code`
    safe = safe.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // **bold**
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // [label](url) → link; chart links get special button style
    safe = safe.replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      function (_, label, url) {
        var isChart = url.indexOf('charts.bgeometrics.com') !== -1;
        var cls = isChart ? ' class="bgcw-chart-link"' : '';
        return '<a href="' + url + '"' + cls + ' target="_blank" rel="noopener noreferrer">' + label + '</a>';
      }
    );

    // Bare URLs (not already linked)
    safe = safe.replace(
      /(?<!['"=>])(https?:\/\/[^\s<]+?)(?=(?:&quot;|[.,;:!?)*])*(?:\s|<|$))/g,
      function (url) {
        var isChart = /^https:\/\/charts\.bgeometrics\.com\/./.test(url);
        return '<a' + (isChart ? ' class="bgcw-chart-link"' : '') + ' href="' + url +
          '" target="_blank" rel="noopener noreferrer">' + (isChart ? t.chart : url) + '</a>';
      }
    );

    // "- item" → bullet
    safe = safe.replace(/^- /gm, '• ');

    // Newlines → <br>
    safe = safe.replace(/\n/g, '<br>');

    return safe;
  }

  // ── DOM helpers ───────────────────────────────────────────────────────────────
  function el(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        e.setAttribute(k, attrs[k]);
      });
    }
    return e;
  }

  // ── Build widget DOM ──────────────────────────────────────────────────────────
  function createWidget() {
    // ── Floating button
    var btn = el('button', {
      id: 'bgcw-btn',
      title: 'BGeometrics AI',
      'aria-label': t.open,
    });
    btn.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

    // ── Panel
    var panel = el('div', {
      id: 'bgcw-panel',
      role: 'dialog',
      'aria-label': 'BGeometrics AI chat',
      'aria-hidden': 'true',
    });

    // Apply dark theme class if needed
    if (isDark()) panel.classList.add('bgcw--dark');

    // Header
    var header = el('div', { class: 'bgcw-header' });
    var headerTitle = el('span', { class: 'bgcw-title' });
    headerTitle.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="opacity:.9">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<text x="12" y="17" text-anchor="middle" fill="#f7931a" font-size="13" font-weight="bold" font-family="Arial">₿</text>' +
      '</svg>' +
      'BGeometrics AI <span class="bgcw-beta">beta</span>';
    var resetBtn = el('button', { class: 'bgcw-close', 'aria-label': t.reset, title: t.reset });
    resetBtn.textContent = '↺';
    var closeBtn = el('button', { class: 'bgcw-close', 'aria-label': t.close, title: t.close });
    closeBtn.textContent = '✕';
    var headerButtons = el('span');
    headerButtons.append(resetBtn, closeBtn);
    header.append(headerTitle, headerButtons);

    // Messages area
    var messages = el('div', {
      id: 'bgcw-messages',
      role: 'log',
      'aria-live': 'polite',
      'aria-atomic': 'false',
    });

    var conversation = loadHistory();

    function showWelcome() {
      appendMessage('assistant', t.welcome);
      var chips = appendMessage('assistant', '<span class="bgcw-try">' + t.try + '</span><br>').querySelector('.bgcw-bubble');
      t.chips.forEach(function (chip) {
        var chipEl = el('button', { class: 'bgcw-chip' });
        chipEl.textContent = chip;
        chipEl.addEventListener('click', function () { submitQuery(chip); });
        chips.appendChild(chipEl);
      });
    }

    showWelcome();
    conversation.forEach(function (m) { appendMessage(m.role === 'user' ? 'user' : 'assistant', renderMarkdown(String(m.content))); });

    // Input area
    var inputArea = el('div', { class: 'bgcw-input-area' });
    var textarea = el('textarea', {
      id: 'bgcw-input',
      placeholder: t.placeholder,
      rows: '1',
      maxlength: '500',
      'aria-label': t.question,
    });
    var sendBtn = el('button', { id: 'bgcw-send', 'aria-label': t.send, title: t.send + ' (Enter)' });
    sendBtn.innerHTML =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">' +
      '<path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>';
    inputArea.append(textarea, sendBtn);

    // Footer
    var footer = el('div', { class: 'bgcw-footer' });
    footer.innerHTML =
      t.note + ' &middot; <a href="' + CONTACT + '" target="_blank" rel="noopener">' + t.contact + '</a>';

    panel.append(header, messages, inputArea, footer);
    document.body.append(btn, panel);

    // ── Panel open/close ───────────────────────────────────────────────────────
    var isOpen = false;

    function openPanel() {
      isOpen = true;
      panel.classList.add('bgcw-panel--open');
      panel.setAttribute('aria-hidden', 'false');
      btn.classList.add('bgcw-btn--open');
      btn.setAttribute('aria-label', t.close);
      if (conversation.length) scrollBottom();
      setTimeout(function () { textarea.focus(); }, 50);
    }

    function closePanel() {
      isOpen = false;
      panel.classList.remove('bgcw-panel--open');
      panel.setAttribute('aria-hidden', 'true');
      btn.classList.remove('bgcw-btn--open');
      btn.setAttribute('aria-label', t.open);
      btn.focus();
    }

    btn.addEventListener('click', function () {
      isOpen ? closePanel() : openPanel();
    });
    closeBtn.addEventListener('click', closePanel);
    resetBtn.addEventListener('click', function () {
      if (isBusy) return;
      conversation = [];
      saveHistory(conversation);
      messages.innerHTML = '';
      showWelcome();
      textarea.focus();
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) closePanel();
    });

    // ── Textarea auto-resize + Enter key ──────────────────────────────────────
    textarea.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    textarea.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 110) + 'px';
    });
    sendBtn.addEventListener('click', sendMessage);

    // ── Message send ───────────────────────────────────────────────────────────
    var isBusy = false;

    function submitQuery(query) {
      if (isBusy) return;
      textarea.value = query;
      sendMessage();
    }

    function sendMessage() {
      var query = textarea.value.trim();
      if (!query || isBusy) return;

      isBusy = true;
      sendBtn.disabled = true;
      textarea.value = '';
      textarea.style.height = 'auto';

      appendMessage('user', renderMarkdown(query));

      var assistantDiv = appendMessage('assistant', '');
      var bubble = assistantDiv.querySelector('.bgcw-bubble');
      bubble.innerHTML = '<span class="bgcw-thinking">' + t.thinking + '</span>';

      var accumulated = '';

      var headers = { 'Content-Type': 'application/json' };
      if (TOKEN) headers['x-bgapi-token'] = TOKEN;

      fetch(ENDPOINT, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ query: query, history: conversation }),
      })
        .then(function (response) {
          if (!response.ok) {
            return response.json().then(function (d) {
              if (d.code === 'RATE_LIMIT') throw new Error(t.limit);
              if (d.code === 'UNAVAILABLE') throw new Error(t.unavailable);
              throw new Error(d.error || 'HTTP ' + response.status);
            });
          }

          var reader = response.body.getReader();
          var decoder = new TextDecoder();
          var sseBuffer = '';
          var currentEvent = '';

          function readChunk() {
            reader
              .read()
              .then(function (result) {
                if (result.done) { finish(); return; }

                sseBuffer += decoder.decode(result.value, { stream: true });
                var lines = sseBuffer.split('\n');
                sseBuffer = lines.pop(); // keep incomplete line

                lines.forEach(function (line) {
                  if (line.startsWith('event: ')) {
                    currentEvent = line.slice(7).trim();
                  } else if (line.startsWith('data: ')) {
                    try {
                      var data = JSON.parse(line.slice(6));
                      handleEvent(currentEvent, data);
                    } catch (_) { /* ignore parse errors */ }
                    currentEvent = '';
                  }
                });

                readChunk();
              })
              .catch(function (err) {
                showError(t.unavailable);
                finish();
              });
          }

          function handleEvent(name, data) {
            switch (name) {
              case 'start':
                bubble.innerHTML = '<span class="bgcw-thinking">' + t.thinking + '</span>';
                break;
              case 'tool_call':
                var tools = data.tools || [];
                var onlySearch = tools.every(function (name) { return name === 'search_metrics' || name === 'get_metric_info'; });
                var label = onlySearch ? t.searching : t.fetching;
                bubble.innerHTML = '<span class="bgcw-thinking">' + escapeHtml(label) + '</span>';
                break;
              case 'chunk':
                if (!accumulated && data.text) {
                  bubble.innerHTML = ''; // clear thinking indicator on first chunk
                }
                accumulated += data.text || '';
                bubble.innerHTML = renderMarkdown(accumulated);
                scrollBottom();
                break;
              case 'done':
                if (!accumulated) {
                  showError(t.unavailable);
                } else {
                  conversation.push({ role: 'user', content: query }, { role: 'assistant', content: accumulated });
                  conversation = conversation.slice(-HISTORY_MAX);
                  saveHistory(conversation);
                  if (data.id) addFeedback(assistantDiv, data.id);
                }
                finish();
                break;
              case 'error':
                showError(data.code === 'UNAVAILABLE' ? t.unavailable : data.message || t.unavailable);
                finish();
                break;
            }
          }

          readChunk();
        })
        .catch(function (err) {
          // A TypeError is the browser's own network error, not one of our messages
          showError(err instanceof TypeError ? t.unavailable : err.message);
          finish();
        });

      function showError(message) {
        bubble.innerHTML = '<span class="bgcw-error">' + escapeHtml(message) + '</span> ' +
          '<a href="' + CONTACT + '" target="_blank" rel="noopener">' + t.contact + '</a>';
      }

      function finish() {
        isBusy = false;
        sendBtn.disabled = false;
        textarea.focus();
        scrollBottom();
      }
    }

    // ── Feedback ───────────────────────────────────────────────────────────────
    function addFeedback(messageEl, id) {
      var bar = el('div', { class: 'bgcw-feedback' });
      [['👍', t.good, 1], ['👎', t.bad, -1]].forEach(function (option) {
        var button = el('button', { 'aria-label': option[1], title: option[1] });
        button.textContent = option[0];
        button.addEventListener('click', function () {
          bar.textContent = t.thanks;
          fetch(ENDPOINT + '/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id, value: option[2] }),
          }).catch(function () {});
        });
        bar.appendChild(button);
      });
      messageEl.querySelector('.bgcw-bubble').appendChild(bar);
      scrollBottom();
    }

    // ── DOM helpers ────────────────────────────────────────────────────────────
    function appendMessage(role, html) {
      var wrapper = el('div', { class: 'bgcw-msg bgcw-msg--' + role });
      var bubble  = el('div', { class: 'bgcw-bubble' });
      if (html) bubble.innerHTML = html;
      wrapper.appendChild(bubble);
      messages.appendChild(wrapper);
      scrollBottom();
      return wrapper;
    }

    function scrollBottom() {
      messages.scrollTop = messages.scrollHeight;
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }

  // ── Boot ──────────────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createWidget);
  } else {
    createWidget();
  }

})();
