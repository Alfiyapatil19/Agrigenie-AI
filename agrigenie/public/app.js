/**
 * AgriGenie – Frontend Bootstrap
 *
 * 1. Fetches watsonx Orchestrate config from the Express backend (/api/config)
 *    so credentials are never hard-coded in the HTML.
 * 2. Dynamically injects the wxoLoader.js script and calls wxoLoader.init().
 */
(function () {
  'use strict';

  const rootEl = document.getElementById('root');

  // Show a loading indicator while config is being fetched
  rootEl.classList.add('loading');
  rootEl.textContent = 'Connecting to AgriGenie…';

  // ── Step 1: Fetch config from backend ──────────────────────────────────────
  fetch('/api/config')
    .then(function (res) {
      if (!res.ok) throw new Error('Config fetch failed: ' + res.status);
      return res.json();
    })
    .then(function (config) {
      // ── Step 2: Set global config expected by wxoLoader ──────────────────
      window.wxOConfiguration = config;

      rootEl.classList.remove('loading');
      rootEl.textContent = '';

      // ── Step 3: Dynamically load the watsonx Orchestrate embed script ────
      var script = document.createElement('script');
      script.src = config.hostURL + '/wxochat/wxoLoader.js?embed=true';
      script.addEventListener('load', function () {
        if (typeof wxoLoader !== 'undefined' && wxoLoader.init) {
          wxoLoader.init();
        } else {
          showError('wxoLoader not available. Check your watsonx Orchestrate deployment.');
        }
      });
      script.addEventListener('error', function () {
        showError('Failed to load the AgriGenie chat widget. Check your network connection.');
      });
      document.head.appendChild(script);
    })
    .catch(function (err) {
      showError('Could not load configuration: ' + err.message);
    });

  // ── Helper: render an inline error message ─────────────────────────────────
  function showError(msg) {
    rootEl.classList.remove('loading');
    rootEl.innerHTML =
      '<div style="padding:32px;text-align:center;color:#c0392b;font-size:13px;">' +
      '<strong>⚠ AgriGenie could not start</strong><br><br>' + msg +
      '</div>';
  }
})();
