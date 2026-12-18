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

  function show() {
    const existing = document.querySelector('.ck');
    if (existing) {
      existing.scrollIntoView({block: 'center'});
      existing.querySelector('button').focus();
      return;
    }
    var d = document.createElement('div');
    d.className = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie Einstellungen');
    d.innerHTML = '<p>Wir speichern nur deine Auswahl im Browser. <a href="datenschutz.html">Datenschutz</a></p>' +
      '<div class="ck-row"><button type="button" class="ck-needed">Nur notwendige</button><button type="button" class="ck-all">Alle erlauben</button></div>';
    d.querySelector('.ck-needed').onclick = function () { set('needed'); d.remove(); };
    d.querySelector('.ck-all').onclick = function () { set('all'); d.remove(); };
    const intro = document.querySelector('.intro');
    if (intro && !window.TIKONE_CONSENT) {
      d.classList.add('inline');
      intro.after(d);
    } else {
      document.body.appendChild(d);
    }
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
