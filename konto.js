// Kaufen, Konto, Kündigen und Widerrufen. Gegenstück ist der Kontodienst (cloudflare/tikone-konto.js im TikOne Projekt).
// Das Passwort bleibt im Browser: Gesendet wird nur ein daraus berechneter Schlüssel, die App rechnet genauso.
// Gemerkt wird nur die Anmeldung (tikone_sitzung) und, bis der Code eingegeben ist, die laufende Bestätigung (tikone_anmeldung).
if (self !== top) document.documentElement.hidden = true; // nie im Rahmen einer fremden Seite bestellen oder anmelden
const TEST = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
const DIENST = TEST ? `http://127.0.0.1:${+location.port + 1}` : 'https://tikone-konto.tikonesupport.workers.dev';
const BEZAHLARTEN = 'Karte, PayPal, Klarna, Apple Pay oder Google Pay'; // Lastschrift hier ergänzen, sobald Stripe sie freigibt
const WILLKOMMEN = 500; // Cent, zieht der Dienst bei der ersten Bestellung ab
const PLAENE = {
  monat: {
    name: 'Monatlich', preis: 899, zeitraum: 'pro Monat', erster: 'für den ersten Monat', dauer: '1 Monat',
    kuendigung: 'Jederzeit zum Ende des bezahlten Monats.', kurz: 'Jederzeit zum Ende des Monats kündbar',
  },
  quartal: {
    name: 'Alle 3 Monate', preis: 2399, zeitraum: 'alle 3 Monate', erster: 'für die ersten 3 Monate', dauer: '3 Monate',
    kuendigung: 'Zum Ende der ersten 3 Monate, danach jederzeit mit einer Frist von einem Monat. Zu viel Bezahltes erstatten wir.',
    kurz: 'Zum Ende der ersten 3 Monate kündbar, danach monatlich',
  },
};

// ---------- Helfer ----------
const $ = (wahl, ort = document) => ort.querySelector(wahl);
const $$ = (wahl, ort = document) => [...ort.querySelectorAll(wahl)];
const warte = (ms) => new Promise((ok) => setTimeout(ok, ms));
const geld = (cent) => (cent % 100 ? (cent / 100).toFixed(2).replace('.', ',') : cent / 100) + '\u00a0€';
const berlin = (ms, art) => new Date(ms).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', ...art });
const tag = (ms) => berlin(ms, { day: 'numeric', month: 'long', year: 'numeric' });
const zeitpunkt = (ms) => `${tag(ms)} um ${berlin(ms, { hour: '2-digit', minute: '2-digit', second: '2-digit' })} Uhr`;
const schreibe = (name, text, ort = document) => $$(`[data-wert="${name}"]`, ort).forEach((e) => { e.textContent = text; });

function merken(speicher, name, wert) {
  try { if (wert) window[speicher].setItem(name, wert); else window[speicher].removeItem(name); } catch { /* gesperrt: Dann gilt es, bis die Seite neu lädt */ }
}
function gemerkt(speicher, name) { try { return window[speicher].getItem(name); } catch { return null; } }
let sitzung = gemerkt('localStorage', 'tikone_sitzung');
function setzeSitzung(wert) { sitzung = wert; merken('localStorage', 'tikone_sitzung', wert); }

/** art ist die Kennung vom Dienst oder der Name des Felds, felder meldet mehrere auf einmal. */
class Fehler extends Error {
  constructor(text, art = '', felder = null) { super(text); Object.assign(this, { art, felder }); }
}
async function frage(weg, daten) {
  const kopf = {}, angemeldet = sitzung;
  if (daten) kopf['Content-Type'] = 'application/json';
  if (sitzung) kopf.Authorization = 'Bearer ' + sitzung;
  let r, antwort;
  try {
    r = await fetch(DIENST + weg, { method: daten ? 'POST' : 'GET', headers: kopf, body: daten && JSON.stringify(daten), cache: 'no-store', signal: AbortSignal.timeout?.(30000) });
  } catch { throw new Fehler('Keine Verbindung. Prüfe dein Internet und versuch es noch einmal.', 'netz'); }
  try { antwort = await r.json(); } catch { antwort = null; }
  if (r.ok && antwort) return antwort;
  if (antwort?.art === 'sitzung' && sitzung === angemeldet) setzeSitzung(null);
  throw new Fehler(antwort?.fehler || 'Das hat gerade nicht geklappt. Versuch es bitte gleich noch einmal.', antwort?.art || 'server');
}
async function ableiten(email, passwort) {
  const utf8 = new TextEncoder();
  const roh = await crypto.subtle.importKey('raw', utf8.encode(passwort.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: utf8.encode('tikone.io:' + email), iterations: 600000 }, roh, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}
/** Bezahlseite oder Kundenportal öffnen, sonst nichts. Bleibt beschäftigt, bis der Browser die Seite wechselt. */
function zuStripe(url) {
  const ziel = new URL(url);
  if (!['https://checkout.stripe.com', 'https://billing.stripe.com', TEST && DIENST].includes(ziel.origin)) {
    throw new Fehler('Die Seite von Stripe lässt sich gerade nicht öffnen. Schreib uns bitte eine E-Mail.');
  }
  location.assign(ziel);
  return new Promise(() => {});
}

// ---------- Formulare ----------
const sauber = (email) => String(email).trim().toLowerCase();
const emailFehlt = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Gib bitte eine gültige E-Mail Adresse ein.';
function passwortFehlt(passwort, email) {
  if ([...passwort].length < 10) return 'Dein Passwort braucht mindestens 10 Zeichen.';
  const klein = passwort.toLowerCase();
  if (klein === email || klein === email.split('@')[0]) return 'Nimm bitte nicht deine E-Mail Adresse als Passwort.';
  if (new Set(klein).size < 5 || /^(1234567890|0123456789|passwor[dt]|qwert[zy]uiop|abcdefghij|tikone|tiktok)\d*$/.test(klein)) return 'Das ist zu leicht zu erraten. Nimm bitte ein anderes.';
  return '';
}
/** Wirft, wenn etwas fehlt. regeln: { Feld: Text oder leer } */
function pruefe(regeln) {
  const felder = Object.fromEntries(Object.entries(regeln).filter(([, text]) => text));
  if (Object.keys(felder).length) throw new Fehler('', '', felder);
}
function melde(ort, text, gut = false) {
  const m = $('.meldung', ort);
  if (!m) return;
  m.classList.toggle('gut', gut);
  m.textContent = text;
}
function entwarnen(feld) {
  feld.removeAttribute('aria-invalid');
  const ort = document.getElementById(feld.id + '-fehler');
  if (ort) ort.textContent = '';
}
function zeigeFehler(form, fehler, umbenannt = {}) {
  if (!(fehler instanceof Fehler)) {
    console.error(fehler);
    fehler = new Fehler('Das hat nicht geklappt. Lade die Seite neu und versuch es noch einmal.');
  }
  let erstes;
  for (const [name, text] of Object.entries(fehler.felder || { [umbenannt[fehler.art] || fehler.art]: fehler.message })) {
    const feld = name && form.elements.namedItem(name), ort = feld && document.getElementById(feld.id + '-fehler');
    if (!ort) { melde(form, text); continue; }
    feld.setAttribute('aria-invalid', 'true');
    ort.textContent = text;
    erstes ||= feld;
  }
  if (erstes) { erstes.focus(); if (/^(text|tel)$/.test(erstes.type)) erstes.select(); } else $('.meldung', form)?.scrollIntoView({ block: 'nearest' });
}
const absenden = (form) => (form.requestSubmit ? form.requestSubmit() : $('button[type=submit]', form).click()); // ältere Handys kennen requestSubmit nicht
/** Verbindet ein Formular: doppeltes Absenden verhindern, Fehler ans Feld schreiben. umbenannt: Kennung vom Dienst → Feldname */
function formular(form, tun, umbenannt) {
  const knopf = $('button[type=submit]', form);
  let lauf = 0;
  const freigeben = () => { lauf++; form.removeAttribute('aria-busy'); knopf.removeAttribute('aria-busy'); };
  form.addEventListener('input', (e) => { if (e.target.id) entwarnen(e.target); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.hasAttribute('aria-busy')) return;
    const meiner = ++lauf;
    for (const feld of form.elements) if (feld.id) entwarnen(feld);
    for (const zeigen of $$('[data-zeigen]', form)) passwortZeigen(zeigen, false); // sonst bietet der Browser das Speichern nicht an
    melde(form, '');
    form.setAttribute('aria-busy', 'true'); knopf.setAttribute('aria-busy', 'true');
    try {
      await tun(Object.fromEntries([...form.elements].filter((f) => f.name).map((f) => [f.name, f.type === 'checkbox' ? f.checked : f.type === 'radio' ? form.elements[f.name].value : f.value])));
    } catch (fehler) { if (meiner === lauf) zeigeFehler(form, fehler, umbenannt); } finally { if (meiner === lauf) freigeben(); }
  });
  return freigeben;
}
/** Einzelner Knopf mit Anfrage. Fehler landen in der Meldung von ort. */
function knopf(k, ort, tun) {
  k.addEventListener('click', async () => {
    if (k.hasAttribute('aria-busy')) return;
    if (ort) melde(ort, '');
    k.setAttribute('aria-busy', 'true');
    try { await tun(k); } catch (fehler) {
      if (!(fehler instanceof Fehler)) console.error(fehler);
      if (ort) { melde(ort, fehler instanceof Fehler ? fehler.message : 'Das hat nicht geklappt. Lade die Seite neu und versuch es noch einmal.'); $('.meldung', ort).scrollIntoView({ block: 'nearest' }); }
    } finally { k.removeAttribute('aria-busy'); }
  });
}
function passwortZeigen(k, an) {
  document.getElementById(k.dataset.zeigen).type = an ? 'text' : 'password';
  k.textContent = an ? 'Verbergen' : 'Zeigen';
  k.setAttribute('aria-label', an ? 'Passwort verbergen' : 'Passwort zeigen');
}
/** Blendet einen Teil ein, die anderen aus. Nach einem Schritt steht der Vorleser auf der neuen Überschrift. */
function zeigeTeil(name, fokus) {
  for (const t of $$('[data-teil]')) t.hidden = t.dataset.teil !== name;
  const titel = $$(`[data-teil="${name}"] h1`).find((h) => h.offsetParent);
  if (!fokus || !titel) return;
  titel.tabIndex = -1;
  titel.focus({ preventScroll: true });
  scrollTo({ top: 0, behavior: 'instant' });
}
/** Quittung für Kündigung und Widerruf, auch als Datei zum Aufheben. */
function quittung(ort, angaben, datei) {
  const liste = $('.angaben', ort);
  liste.replaceChildren(...angaben.map(([name, wert]) => {
    const zeile = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = name; dd.textContent = wert; zeile.append(dt, dd);
    return zeile;
  }));
  $('[data-datei]', ort).onclick = () => {
    const text = '\ufeff' + [datei.titel, '', ...angaben.map(([name, wert]) => `${name}: ${wert}`), '', datei.satz, '', 'TikOne, Hubert Giedrojc, Karl-Marx-Straße 23, 06577 An der Schmücke'].join('\n').replace(/\r?\n/g, '\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    a.download = datei.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
}

// ---------- Anmelden, Konto anlegen, Passwort vergessen (auf /pro/ und /konto/ gleich) ----------
function anmeldung(rahmen, fertig) {
  const ansichten = $$('[data-ansicht]', rahmen), form = (name) => ansichten.find((a) => a.dataset.ansicht === name);
  let offen = null, takt; // offen: { anmeldung, email, art }, solange auf den Code gewartet wird
  try { offen = JSON.parse(gemerkt('sessionStorage', 'tikone_anmeldung')); } catch { /* kaputt: von vorn */ }
  if (offen && !(offen.bis > Date.now())) offen = null;

  function zeige(name, { text = '', gut = false, fokus = true } = {}) {
    const email = ansichten.find((a) => !a.hidden)?.elements?.email?.value, ziel = form(name), adresse = ziel.elements?.email;
    for (const a of ansichten) a.hidden = a !== ziel;
    if (adresse) adresse.value = name === 'passwort' ? offen.email : email || adresse.value || offen?.email || '';
    melde(ziel, text, gut);
    if (offen) schreibe('email', offen.email, ziel);
    if (!fokus) return;
    const feld = ziel.elements && [...ziel.elements].find((f) => f.id && !f.value && f.type !== 'checkbox');
    if (feld) feld.focus({ preventScroll: true });
    if (rahmen.getBoundingClientRect().top < 0) rahmen.scrollIntoView({ block: 'start' });
  }
  function warteAufCode(neu, name) {
    offen = neu && { ...neu, bis: Date.now() + 70 * 60000 };
    merken('sessionStorage', 'tikone_anmeldung', offen && JSON.stringify(offen));
    if (offen) { form(name).elements.code.value = ''; sperren(); zeige(name); }
  }
  // Erst nach 30 Sekunden noch einmal, E-Mails brauchen manchmal einen Moment
  function sperren() {
    const bis = Date.now() + 30000, knoepfe = $$('[data-nochmal]', rahmen);
    clearInterval(takt);
    const zeigen = () => {
      const rest = Math.ceil((bis - Date.now()) / 1000);
      for (const k of knoepfe) { k.disabled = rest > 0; k.textContent = 'Code noch einmal senden' + (rest > 0 ? ` (in ${rest} s)` : ''); }
      if (rest <= 0) clearInterval(takt);
    };
    takt = setInterval(zeigen, 500);
    zeigen();
  }
  function drin(antwort) {
    setzeSitzung(antwort.sitzung);
    warteAufCode(null);
    for (const a of ansichten) a.reset?.();
    return fertig(antwort.konto);
  }

  for (const k of $$('[data-wechsel]', rahmen)) k.addEventListener('click', () => zeige(k.dataset.wechsel));
  for (const k of $$('[data-nochmal]', rahmen)) {
    knopf(k, k.closest('form'), async () => {
      try { await frage('/konto/code', { anmeldung: offen.anmeldung }); } catch (e) {
        if (e.art !== 'abgelaufen') throw e;
        const von = offen.art;
        warteAufCode(null);
        return zeige(von, { text: e.message });
      }
      const f = k.closest('form');
      f.elements.code.value = '';
      melde(f, 'Wir haben dir einen neuen Code geschickt.', true);
      f.elements.code.focus();
      sperren();
    });
  }
  // Einfügen mit Leerzeichen geht auch. Nach der sechsten Ziffer geht es von allein weiter.
  for (const feld of $$('input[name=code]', rahmen)) {
    feld.addEventListener('input', () => {
      const ziffern = feld.value.replace(/\D/g, '').slice(0, 6);
      if (feld.value !== ziffern) feld.value = ziffern;
      if (ziffern.length < 6) return;
      if (feld.form === form('code')) absenden(feld.form); else $('input[name=passwort]', feld.form).focus();
    });
  }
  const codeFehlt = (code) => /^\d{6}$/.test(code) ? '' : 'Der Code hat 6 Ziffern.';

  if (form('neu')) {
    formular(form('neu'), async (w) => {
      const email = sauber(w.email);
      pruefe({ email: emailFehlt(email), passwort: passwortFehlt(w.passwort, email), alter: w.alter ? '' : 'TikOne Pro gibt es erst ab 18 Jahren.', agb: w.agb ? '' : 'Stimm bitte noch den AGB zu.' });
      const a = await frage('/konto/neu', { email, schluessel: await ableiten(email, w.passwort), alter: true, agb: true, website: w.website });
      warteAufCode({ anmeldung: a.anmeldung, email, art: 'neu' }, 'code');
    });
    formular(form('code'), async (w) => {
      pruefe({ code: codeFehlt(w.code) });
      try { await drin(await frage('/konto/bestaetigen', { anmeldung: offen.anmeldung, code: w.code })); } catch (e) {
        if (e.art !== 'gibtes') throw e;
        const { email } = offen;
        warteAufCode(null);
        form('anmelden').elements.email.value = email;
        zeige('anmelden', { text: e.message });
      }
    }, { abgelaufen: 'code' });
  }
  formular(form('anmelden'), async (w) => {
    const email = sauber(w.email);
    pruefe({ email: emailFehlt(email), passwort: w.passwort ? '' : 'Gib bitte dein Passwort ein.' });
    await drin(await frage('/konto/anmelden', { email, schluessel: await ableiten(email, w.passwort) }));
  });
  formular(form('vergessen'), async (w) => {
    const email = sauber(w.email);
    pruefe({ email: emailFehlt(email) });
    const a = await frage('/konto/vergessen', { email });
    warteAufCode({ anmeldung: a.anmeldung, email, art: 'vergessen' }, 'passwort');
  });
  formular(form('passwort'), async (w) => {
    pruefe({ code: codeFehlt(w.code), passwort: passwortFehlt(w.passwort, offen.email) });
    await drin(await frage('/konto/passwort', { anmeldung: offen.anmeldung, code: w.code, email: offen.email, schluessel: await ableiten(offen.email, w.passwort) }));
  }, { abgelaufen: 'code' });

  /** Der Anfang: Wer gerade auf einen Code wartet, macht dort weiter, auch wenn das Handy die Seite neu geladen hat. */
  return {
    zeige,
    beginne(text = '', gut = false) {
      const stelle = offen && (offen.art === 'neu' ? 'code' : 'passwort');
      if (stelle && form(stelle)) return zeige(stelle, { fokus: false });
      zeige(text ? 'anmelden' : rahmen.dataset.anmeldung, { text, gut, fokus: false });
    },
  };
}

// ---------- /pro/ ----------
function seitePro() {
  const leiste = $$('.schritte li a');
  let konto = null, rabatt = null, lauf = 0, hinweis = '', vonSelbst = false;
  const lage = () => {
    const p = new URLSearchParams(location.search), abo = p.get('abo');
    return { abo: Object.hasOwn(PLAENE, abo) ? abo : '', code: (p.get('code') || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40), schritt: p.get('schritt') === 'konto' ? 'konto' : '', fertig: p.has('fertig'), s: p.get('s') || '', abbruch: p.has('abbruch') };
  };
  const weg = (neu) => {
    const l = { ...lage(), schritt: '', ...neu }, p = new URLSearchParams();
    for (const name of ['abo', 'code', 'schritt']) if (l[name]) p.set(name, l[name]);
    return location.pathname + (String(p) && '?' + p);
  };
  const tor = anmeldung($('[data-anmeldung]'), (k) => {
    konto = k;
    if (lage().schritt) history.replaceState(null, '', weg());
    return zeigen(true);
  });

  let stelle; // 0 bis 3, sonst kein Schritt
  function teil(name, nr, fokus) {
    stelle = nr;
    $('.schritte').hidden = name === 'laeuft';
    leiste.forEach((a, i) => {
      a.parentElement.classList.toggle('fertig', i < nr);
      if (i === nr) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    verlinken();
    zeigeTeil(name, fokus);
  }
  /** Alle Wege zwischen den Schritten tragen Abo und Rabattcode mit. */
  function verlinken() {
    leiste.forEach((a, i) => { if (i < stelle && stelle < 3) a.href = i ? weg({ schritt: 'konto' }) : weg({ abo: '' }); else a.removeAttribute('href'); });
    for (const name of Object.keys(PLAENE)) $(`[data-plan=${name}] a.btn`).href = weg({ abo: name });
    $('[data-aendern]').href = weg({ abo: '' });
    $('[data-weiter]').href = weg();
  }
  function merkeCode(code) { history.replaceState(null, '', weg({ code })); verlinken(); }
  const erster = () => !konto || konto.erstkauf;
  function preise(ort, plan) {
    schreibe('name', plan.name, ort);
    schreibe('summe', geld(plan.preis - (erster() ? WILLKOMMEN : 0)), ort);
    schreibe('zeitraum', erster() ? plan.erster : plan.zeitraum, ort);
    schreibe('danach', erster() ? `danach ${geld(plan.preis)} ${plan.zeitraum}` : '', ort);
    schreibe('kurz', plan.kurz, ort);
  }

  /** Zeigt den Schritt, der zur Adresse passt. Zurück und Vor im Browser gehen damit auch. */
  async function zeigen(fokus) {
    const l = lage(), meiner = ++lauf, text = hinweis;
    // Beim Tarifwechsel darf die alte Prüfung weder die neue blockieren noch deren Ergebnis ersetzen.
    rabattFreigeben();
    hinweis = '';
    if (l.fertig) return loslegen(l.s, meiner);
    if (sitzung && !konto) {
      teil('laden');
      try {
        const geladen = await frage('/konto');
        if (meiner !== lauf) return;
        konto = geladen.konto;
      } catch (e) {
        if (meiner !== lauf) return;
        if (e.art !== 'sitzung' && l.abo) { schreibe('stoerung', e.message); return teil('stoerung', undefined, true); }
      }
    }
    for (const e of $$('[data-nur=erstkauf]')) e.hidden = !erster();
    for (const [name, plan] of Object.entries(PLAENE)) preise($(`[data-plan=${name}]`), plan);
    if (konto?.abo && konto.abo.status !== 'beendet') {
      schreibe('abo-titel', konto.abo.status === 'offen' ? 'Deine Bestellung bei TikOne' : 'Du hast TikOne Pro schon');
      schreibe('laeuft', konto.abo.status === 'offen' ? 'Deine Zahlung ist noch offen. Du kannst den Stand in deinem Konto prüfen.'
        : konto.abo.gekuendigt ? `Dein Abo läuft noch bis zum ${tag(konto.abo.bis)}. Möchtest du es behalten, nimmst du die Kündigung in deinem Konto zurück.`
          : 'Alle Spiele sind offen. Melde dich in TikOne unter „Preise“ mit deinem Konto an, dann geht es los.');
      return teil('laeuft', undefined, fokus);
    }
    if (!l.abo) return teil('abo', 0, fokus);
    const plan = PLAENE[l.abo];
    if (!konto || l.schritt) {
      preise($('[data-gewaehlt]'), plan);
      $('[data-code-dabei]').hidden = !l.code;
      schreibe('mitcode', l.code);
      teil('konto', 1);
      if (konto) { tor.zeige('angemeldet', { fokus: false }); schreibe('email', konto.email); } else tor.beginne(text);
      return zeigeTeil('konto', fokus);
    }
    $('[data-abbruch]').hidden = !l.abbruch;
    schreibe('email', konto.email);
    if (rabatt && (rabatt.code !== l.code || rabatt.abo !== l.abo)) rabatt = null;
    bestellung();
    teil('bestellen', 2, fokus);
    if (l.code && !rabatt) { // kam mit der Adresse, zum Beispiel aus der App
      $('details.rabatt').open = vonSelbst = true;
      $('#rabatt').value = l.code;
      absenden(rabattForm);
    }
  }

  // Schritt 3
  const rabattForm = $('[data-form=rabatt]'), bestellForm = $('[data-form=bestellen]');
  function bestellung() {
    const plan = PLAENE[lage().abo], heute = rabatt ? rabatt.erste : plan.preis - (erster() ? WILLKOMMEN : 0), danach = rabatt ? rabatt.danach : plan.preis, frei = !heute && !danach;
    schreibe('laufzeit', `Mindestens ${plan.dauer}, danach läuft dein Abo weiter, bis du kündigst. Du bezahlst jeweils ${plan.dauer} im Voraus.`);
    schreibe('kuendigung', plan.kuendigung);
    schreibe('bezahlarten', frei ? 'Nicht nötig' : BEZAHLARTEN);
    schreibe('heute', geld(heute));
    schreibe('abzug', rabatt ? `statt ${geld(plan.preis)}, mit deinem Rabattcode` : erster() ? `statt ${geld(plan.preis)}, mit Willkommensrabatt` : '');
    schreibe('danach', danach ? `${geld(danach)} ${plan.zeitraum}` : 'Auch 0\u00a0€, dein Rabatt gilt dauerhaft', bestellForm);
    // Dauerhafter Rabatt mit Restpreis: Der Preis gehört zur Partnerschaft und kann mit ihr enden, teurer wird das Abo nie von selbst
    $('[data-partner]').hidden = !(rabatt && danach && danach < plan.preis);
    schreibe('knopf', frei ? 'Kostenlos freischalten' : 'Zahlungspflichtig bestellen');
    schreibe('nachher', frei ? 'Danach bestätigst du noch kurz auf der Seite von Stripe. Eine Bezahlart brauchst du nicht.' : 'Danach bezahlst du auf der Seite von Stripe. Deine Zahlungsdaten sehen wir nicht.');
    rabattForm.hidden = !!rabatt;
    $('[data-eingeloest]').hidden = !rabatt;
    $('[data-statt-willkommen]').hidden = !erster();
    if (rabatt) { schreibe('code', rabatt.code); schreibe('rabatt', rabatt.text); }
  }
  const rabattFreigeben = formular(rabattForm, async (w) => {
    const code = w.code.trim().toUpperCase(), { abo } = lage(), meiner = lauf, automatisch = vonSelbst;
    vonSelbst = false;
    const aktuell = () => meiner === lauf && code === $('#rabatt').value.trim().toUpperCase();
    melde(bestellForm, '');
    pruefe({ code: code ? '' : 'Gib bitte deinen Code ein.' });
    try {
      const angebot = await frage('/kauf/code', { code, abo });
      if (!aktuell()) return;
      rabatt = { code, abo, ...angebot };
    } catch (e) {
      if (!aktuell()) return;
      if (e.art === 'sitzung') return raus(e);
      if (e.art !== 'code') throw new Fehler('', '', { code: e.message });
      if (lage().code) merkeCode('');
      throw e;
    }
    merkeCode(code);
    bestellung();
    if (!automatisch) $('[data-code-weg]').focus({ preventScroll: true });
  });
  $('[data-code-weg]').onclick = () => {
    rabatt = null;
    $('#rabatt').value = '';
    merkeCode('');
    bestellung();
    $('#rabatt').focus();
  };
  formular(bestellForm, async (w) => {
    const meiner = lauf;
    pruefe({ sofort: w.sofort ? '' : 'Setz bitte diesen Haken, damit wir TikOne Pro gleich freischalten dürfen.' });
    if (rabattForm.hasAttribute('aria-busy')) throw new Fehler('Dein Rabattcode wird noch geprüft. Einen Moment bitte.');
    if (!rabatt && $('#rabatt').value.trim()) throw new Fehler('Du hast einen Rabattcode eingetragen, aber noch nicht eingelöst. Löse ihn ein oder lösch ihn aus dem Feld.');
    try {
      const { url } = await frage('/kauf', { abo: lage().abo, code: rabatt?.code || '', agb: true, sofort: true });
      if (meiner === lauf) await zuStripe(url);
    } catch (e) {
      if (meiner !== lauf) return;
      if (e.art === 'sitzung') return raus(e);
      if (e.art === 'laeuft') { konto = null; return zeigen(true); }
      if (e.art === 'code') { rabatt = null; merkeCode(''); bestellung(); }
      throw e;
    }
  });
  /** Anmeldung abgelaufen: zurück zu Schritt 2, danach geht es an derselben Stelle weiter. */
  function raus(e) { konto = rabatt = null; bestellForm.reset(); hinweis = e.message; return zeigen(true); }

  // Schritt 4
  async function loslegen(s, meiner) {
    const ort = $('[data-teil=loslegen]'), ansicht = (name) => { for (const a of $$('[data-ansicht]', ort)) a.hidden = a.dataset.ansicht !== name; };
    const ruhig = (text, nochmal = true) => {
      schreibe('warten', text);
      $('.zeichen.warten', ort).hidden = $('[data-pruefen]').hidden = true;
      $('[data-dauert]').hidden = false;
      $('[data-pruefen]').hidden = !nochmal;
    };
    ansicht('warten');
    $('.zeichen.warten', ort).hidden = false;
    $('[data-dauert]').hidden = true;
    teil('loslegen', 3, true);
    if (!sitzung) return ruhig('Du bekommst gleich eine E-Mail mit der Bestätigung. Dein Abo siehst du auch in deinem Konto.', false);
    schreibe('warten', 'Deine Zahlung wird gerade bestätigt. Das dauert meist nur ein paar Sekunden.');
    for (const ende = Date.now() + 60000; Date.now() < ende; await warte(3000)) {
      if (meiner !== lauf) return;
      try {
        const stand = await frage('/kauf/pruefen', { s });
        if (meiner !== lauf) return;
        konto = stand.konto;
        if (!konto.pro) continue;
        schreibe('email', konto.email);
        ansicht('aktiv');
        return zeigeTeil('loslegen', true);
      } catch (e) {
        if (meiner !== lauf) return;
        if (['netz', 'server', 'stripe'].includes(e.art)) continue;
        return ruhig(e.message, e.art !== 'sitzung');
      }
    }
    if (meiner === lauf) ruhig('Die Bestätigung dauert noch. Du bekommst eine E-Mail, sobald alles bereit ist.');
  }
  $('[data-pruefen]').onclick = () => zeigen();

  for (const k of $$('[data-abmelden]')) knopf(k, null, async () => {
    await frage('/konto/abmelden', {}).catch(() => {});
    setzeSitzung(null); konto = rabatt = null; bestellForm.reset();
    return zeigen(true);
  });
  $('[data-neu-laden]').onclick = () => zeigen(true);
  // Links zwischen den Schritten wechseln ohne neues Laden, damit Eingaben stehen bleiben
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('main a[href]');
    if (!a || a.target || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.origin !== location.origin || a.pathname !== location.pathname) return;
    e.preventDefault();
    if (a.href !== location.href) history.pushState(null, '', a.href);
    zeigen(true);
  });
  addEventListener('popstate', () => zeigen(true));
  zeigen();
}

// ---------- /konto/ ----------
function seiteKonto() {
  const karte = $('.abo'), pcs = $('.pcs'), tor = anmeldung($('[data-anmeldung]'), (k) => zeigen(k, true));
  let konto = null;
  function raus(text = '', gut = false) {
    setzeSitzung(null); konto = null;
    tor.beginne(text, gut);
    zeigeTeil('anmelden', true);
  }
  /** Anfrage mit Anmeldung. Ist sie abgelaufen, geht es zurück zum Anmelden. */
  const mitKonto = async (tun) => { try { return await tun(); } catch (e) { if (e.art !== 'sitzung') throw e; raus(e.message); } };

  function zeigen(k, fokus) {
    konto = k;
    const a = k.abo, laeuft = !!a && a.status !== 'beendet', gekuendigt = laeuft && a.gekuendigt;
    const [stand, art] = !a ? ['', ''] : a.status === 'offen' ? ['Zahlung offen', 'offen'] : !laeuft ? ['Beendet', 'ruhig'] : gekuendigt ? ['Gekündigt', 'ruhig'] : ['Aktiv', 'gut'];
    schreibe('email', k.email);
    schreibe('stand', stand);
    $('.stand').dataset.art = art;
    $('.stand').hidden = !stand;
    schreibe('plan', a ? PLAENE[a.plan].name : 'Du hast noch kein Abo');
    schreibe('plan-text', !a ? `Mit Pro spielst du alle Spiele, auch jedes neue. Der erste Monat kostet ${geld(PLAENE.monat.preis - (k.erstkauf ? WILLKOMMEN : 0))}.`
      : a.status === 'offen' ? (gekuendigt ? `Dein Abo endet am ${tag(a.bis)}. ` : '') + 'Deine Zahlung ist noch offen. Prüfe bitte deine Bezahlart, falls die Zahlung länger aussteht.'
        : !laeuft ? `Dein Abo ist am ${tag(a.bis)} ausgelaufen. Du kannst jederzeit neu bestellen.`
          : gekuendigt ? `Dein Abo endet am ${tag(a.bis)}. Bis dahin sind alle Spiele offen.` : `Dein Abo verlängert sich am ${tag(a.bis)}.`);
    $('[data-holen]').hidden = laeuft;
    $('[data-fortsetzen]').hidden = !gekuendigt;
    $('[data-portal]').hidden = !a;
    $('[data-portal]').classList.toggle('primary', !!a && a.status === 'offen');
    $('[data-portal] span').textContent = laeuft ? 'Zahlungen und Rechnungen' : 'Rechnungen ansehen';
    $('.abo-hinweis').hidden = !laeuft;
    pcs.replaceChildren(...k.pcs.map((pc) => {
      const zeile = $('#pc').content.firstElementChild.cloneNode(true), k2 = $('button', zeile);
      $('b', zeile).textContent = pc.name;
      $('small', zeile).textContent = 'Zuletzt da: ' + zuletzt(pc.zuletzt);
      k2.setAttribute('aria-label', pc.name + ' abmelden');
      knopf(k2, $('[data-pcs]'), () => mitKonto(async () => zeigen((await frage('/konto/pc-weg', { id: pc.id })).konto)));
      return zeile;
    }));
    pcs.hidden = !k.pcs.length;
    $('[data-keine-pcs]').hidden = !!k.pcs.length;
    zeigeTeil('konto', fokus);
  }
  function zuletzt(ms) {
    const heute = tag(Date.now()), gestern = tag(Date.now() - 86400000), t = tag(ms);
    if (Date.now() - ms < 10 * 60000) return 'gerade eben';
    return (t === heute ? 'heute' : t === gestern ? 'gestern' : 'am ' + t) + (t === heute || t === gestern ? ` um ${berlin(ms, { hour: '2-digit', minute: '2-digit' })} Uhr` : '');
  }

  knopf($('[data-portal]'), karte, () => mitKonto(async () => zuStripe((await frage('/portal', {})).url)));
  knopf($('[data-fortsetzen]'), karte, () => mitKonto(async () => { zeigen((await frage('/kauf/fortsetzen', {})).konto); melde(karte, 'Deine Kündigung ist zurückgenommen, dein Abo läuft weiter.', true); }));
  knopf($('[data-abmelden]'), null, async () => { await frage('/konto/abmelden', {}).catch(() => {}); raus(); });
  formular($('[data-form=passwort]'), (w) => mitKonto(async () => {
    pruefe({ alt: w.alt ? '' : 'Gib bitte dein jetziges Passwort ein.', neu: passwortFehlt(w.neu, konto.email) || (w.neu === w.alt ? 'Das ist dein altes Passwort.' : '') });
    await frage('/konto/aendern', { alt: await ableiten(konto.email, w.alt), neu: await ableiten(konto.email, w.neu) });
    const form = $('[data-form=passwort]');
    form.reset();
    zeigen((await frage('/konto')).konto);
    melde(form, 'Dein neues Passwort gilt ab sofort. In TikOne meldest du dich damit bitte neu an.', true);
  }), { passwort: 'alt' });
  const weg = $('[data-form=loeschen]');
  $('[data-loeschen]').onclick = (e) => { weg.hidden = !weg.hidden; e.currentTarget.setAttribute('aria-expanded', !weg.hidden); if (!weg.hidden) weg.elements.passwort.focus(); };
  formular(weg, (w) => mitKonto(async () => {
    pruefe({ passwort: w.passwort ? '' : 'Gib bitte dein Passwort ein.' });
    await frage('/konto/loeschen', { schluessel: await ableiten(konto.email, w.passwort) });
    weg.reset(); weg.hidden = true;
    raus('Dein Konto ist gelöscht.', true);
  }));

  async function laden() {
    if (!sitzung) { zeigeTeil('anmelden'); return tor.beginne(); }
    zeigeTeil('laden');
    try { zeigen((await frage('/konto')).konto); } catch (e) {
      if (e.art === 'sitzung') return raus(e.message);
      schreibe('stoerung', e.message);
      zeigeTeil('stoerung', true);
    }
  }
  $('[data-neu-laden]').onclick = laden;
  laden();
}

// ---------- /kuendigen/ und /widerruf/ (beide ohne Anmeldung) ----------
/** Wer angemeldet ist, muss seine Adresse nicht noch einmal tippen. */
function adresseVorbelegen(form) {
  if (sitzung) frage('/konto').then(({ konto }) => { form.elements.email.value ||= konto.email; }).catch(() => {});
}
function seiteKuendigen() {
  const form = $('main form'), art = form.elements.art, wann = form.elements.wann;
  const heute = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
  form.elements.zum.min = heute();
  const umschalten = () => {
    $('[data-grund]').hidden = art.value !== 'fristlos';
    $('[data-wann]').hidden = art.value === 'fristlos';
    $('[data-zum]').hidden = wann.value !== 'datum';
  };
  form.addEventListener('change', umschalten);
  umschalten();
  adresseVorbelegen(form);
  formular(form, async (w) => {
    const email = sauber(w.email), name = w.name.trim(), fristlos = art.value === 'fristlos', grund = fristlos ? w.grund.trim() : '', zum = !fristlos && wann.value === 'datum' ? w.zum : '';
    form.elements.zum.min = heute();
    const datumFehlt = !fristlos && wann.value === 'datum' && !zum;
    pruefe({ email: emailFehlt(email), grund: fristlos && !grund ? 'Schreib bitte kurz, warum du fristlos kündigst.' : '',
      zum: datumFehlt ? 'Wähl bitte einen Tag aus.' : zum && zum < form.elements.zum.min ? 'Dieser Tag liegt in der Vergangenheit. Wähl bitte heute oder einen späteren Tag.' : '' });
    const { eingang } = await frage('/kuendigen', { email, name, art: art.value, grund, zum });
    quittung($('[data-teil=fertig]'), [
      ['Vertrag', 'TikOne Pro'], ['E-Mail', email], ...(name ? [['Name', name]] : []),
      ['Art', fristlos ? 'Fristlose Kündigung' : 'Ordentliche Kündigung'], ...(grund ? [['Grund', grund]] : []),
      ['Gekündigt zum', fristlos ? 'sofort' : zum ? tag(Date.parse(zum + 'T12:00:00Z')) : 'nächstmöglichen Zeitpunkt'], ['Eingegangen am', zeitpunkt(eingang)],
    ], { titel: 'Kündigung TikOne Pro', name: 'Kuendigung TikOne Pro.txt', satz: 'Die Kündigung wurde auf tikone.io/kuendigen/ über den Knopf „jetzt kündigen“ abgegeben.' });
    zeigeTeil('fertig', true);
  });
}
function seiteWiderruf() {
  const form = $('main form');
  adresseVorbelegen(form);
  formular(form, async (w) => {
    const email = sauber(w.email), name = w.name.trim(), vertrag = w.vertrag.trim();
    pruefe({ name: name ? '' : 'Gib bitte deinen Namen ein.', email: emailFehlt(email), vertrag: vertrag ? '' : 'Welchen Vertrag möchtest du widerrufen?' });
    const { eingang } = await frage('/widerruf', { email, name, vertrag });
    quittung($('[data-teil=fertig]'), [
      ['Erklärung', 'Hiermit widerrufe ich den von mir abgeschlossenen Vertrag.'], ['Vertrag', vertrag], ['Name', name], ['E-Mail', email], ['Eingegangen am', zeitpunkt(eingang)],
    ], { titel: 'Widerruf TikOne Pro', name: 'Widerruf TikOne Pro.txt', satz: 'Der Widerruf wurde auf tikone.io/widerruf/ über den Knopf „Widerruf bestätigen“ abgegeben.' });
    zeigeTeil('fertig', true);
  });
}

// ---------- Auf allen Seiten ----------
const menue = $('.toggle');
menue.onclick = () => menue.setAttribute('aria-expanded', menue.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => { if (!menue.contains(e.target)) menue.setAttribute('aria-expanded', 'false'); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || menue.getAttribute('aria-expanded') !== 'true') return;
  menue.setAttribute('aria-expanded', 'false');
  menue.focus();
});
$('#year').textContent = new Date().getFullYear();
for (const k of $$('[data-zeigen]')) k.addEventListener('click', () => passwortZeigen(k, k.textContent === 'Zeigen'));
// Zurück von Stripe zeigt der Browser oft die alte Seite mit laufendem Knopf
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
({ pro: seitePro, konto: seiteKonto, kuendigen: seiteKuendigen, widerruf: seiteWiderruf })[document.body.dataset.seite]();
