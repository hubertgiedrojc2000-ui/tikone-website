/* Cookie Hinweis für tikone.io
   Die Website setzt derzeit keine Cookies und nutzt kein Tracking. Die Auswahl wird nur im Browser gespeichert
   (localStorage „tikone-consent“: "all" oder "needed"). Falls später Statistik dazukommt, nur laden,
   wenn window.TIKONE_CONSENT === 'all' ist (Ereignis „tikone-consent“ auf window). */
(function () {
  var KEY = 'tikone-consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    window.TIKONE_CONSENT = v;
    window.dispatchEvent(new CustomEvent('tikone-consent', { detail: v }));
  }
  window.TIKONE_CONSENT = get();

  var css = document.createElement('style');
  css.textContent =
    '.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:999;max-width:560px;margin:0 auto;background:#0A1C2A;color:#E8EEF3;border:1px solid #ffffff22;border-radius:16px;padding:18px 20px;box-shadow:0 20px 50px -20px #000;font:14px/1.5 inherit;font-family:inherit}' +
    '.ck b{display:block;font-size:15px;margin-bottom:4px}' +
    '.ck p{margin:0 0 14px;color:#B6C3CE}' +
    '.ck a{color:#fff;text-decoration:underline}' +
    '.ck-row{display:flex;gap:10px;flex-wrap:wrap}' +
    '.ck-row button{flex:1 1 160px;padding:11px 18px;border-radius:99px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #ffffff33;background:#ffffff0d;color:#fff}' +
    '.ck-row button:hover{background:#ffffff1a}' +
    '.ck-row .ck-all{background:#F5192B;border-color:#F5192B}' +
    '.ck-row .ck-all:hover{background:#FF3344}';
  document.head.appendChild(css);

  function show() {
    if (document.querySelector('.ck')) return;
    var d = document.createElement('div');
    d.className = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie Einstellungen');
    d.innerHTML = '<b>Cookies und Datenschutz</b>' +
      '<p>Diese Website nutzt keine Tracking oder Werbe Cookies. Gespeichert wird nur deine Auswahl hier in deinem Browser. Mehr dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
      '<div class="ck-row"><button type="button" class="ck-needed">Nur notwendige</button><button type="button" class="ck-all">Alle erlauben</button></div>';
    d.querySelector('.ck-needed').onclick = function () { set('needed'); d.remove(); };
    d.querySelector('.ck-all').onclick = function () { set('all'); d.remove(); };
    document.body.appendChild(d);
  }
  window.openCookieSettings = show;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) { e.preventDefault(); show(); }
  });
  if (!window.TIKONE_CONSENT) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
  }
})();
