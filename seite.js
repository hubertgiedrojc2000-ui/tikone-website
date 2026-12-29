const $ = selector => document.querySelector(selector);
const gallery = $('.gallery');
const stage = $('.stage');
const dialog = $('dialog');
const player = $('dialog video');
const fallback = $('dialog img');
const games = [...document.querySelectorAll('.catalog button')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let paused = reduced.matches;
let visible = false;
let timer;
let touching = false;
let preview = null;

function playMuted(video) {
  video.muted = true;
  video.play().catch(() => {
    // Bei gesperrtem Autostart bleiben die Bedienelemente im Spielfenster verfügbar.
  });
}

function release(video) {
  video.pause();
  video.removeAttribute('src');
  video.load();
}

// Nur die sichtbare Karte in der Mitte lädt und spielt ihren Clip.
function createPreview() {
  preview = document.createElement('video');
  preview.muted = true;
  preview.playsInline = true;
  preview.preload = 'none';
  preview.setAttribute('aria-hidden', 'true');
  preview.onplaying = e => e.target.classList.add('playing');
  preview.onerror = e => e.target.classList.remove('playing');
  preview.onended = schedule;
  preview.src = games[index].dataset.clip;
  covers[index].append(preview);
}

player.onerror = () => {
  if (!player.hasAttribute('src')) return;
  player.hidden = true;
  fallback.hidden = false;
};

function showGame(game) {
  $('#spielname').textContent = game.querySelector('b').textContent;
  fallback.src = game.querySelector('img').src;
  fallback.hidden = true;
  player.hidden = false;
  player.poster = fallback.src;
  player.src = game.dataset.clip;
  $('dialog p').textContent = game.dataset.description;
  dialog.showModal();
  schedule();
  if (!reduced.matches) playMuted(player);
}

const covers = games.map((game, i) => {
  const button = document.createElement('button');
  button.className = 'cover';
  button.append(game.querySelector('img').cloneNode());
  button.setAttribute('aria-label', game.querySelector('b').textContent);
  button.addEventListener('click', () => i === index ? showGame(game) : select(i));
  game.addEventListener('click', () => showGame(game));
  $('.covers').append(button);
  return button;
});

function select(i) {
  if (preview) {
    release(preview);
    preview.remove();
    preview = null;
  }
  index = (i + games.length) % games.length;
  covers.forEach((card, j) => {
    const offset = (j - index + games.length) % games.length;
    const pos = offset > games.length / 2 ? offset - games.length : offset;
    card.dataset.pos = pos;
    card.inert = Math.abs(pos) > 1;
    card.tabIndex = pos === 0 ? 0 : -1;
  });
  $('.current span').textContent = games[index].querySelector('b').textContent;
  $('.current i').style.setProperty('--position', index);
  schedule();
}

function schedule() {
  clearTimeout(timer);
  const focused = gallery.querySelector(':focus-visible:not(.pause)');
  const stopped = paused || !visible || document.hidden || dialog.open || touching || !!$('.arena.laeuft.im-bild');
  gallery.classList.toggle('still', stopped || !!focused);
  if (stopped) {
    preview?.pause();
    return;
  }
  if (!preview) createPreview();
  if (preview.ended && !focused) {
    select(index + 1);
    return;
  }
  if (preview.paused) playMuted(preview);
  // Auch bei blockiertem Autostart oder einem Ladefehler läuft die Galerie weiter.
  if (!focused) timer = setTimeout(() => select(index + 1), 12000);
}

function setPaused(value) {
  paused = value;
  $('.pause').setAttribute('aria-pressed', String(paused));
  $('.pause path').setAttribute('d', paused ? 'M6 4v16l13-8z' : 'M8 5v14M16 5v14');
  schedule();
}

$('.current i').style.setProperty('--count', games.length);
$('.prev').onclick = () => select(index - 1);
$('.next').onclick = () => select(index + 1);
$('.current').onclick = () => showGame(games[index]);
$('.pause').onclick = () => setPaused(!paused);
$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  release(player);
  schedule();
});
gallery.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  const coverFocused = e.target.classList.contains('cover');
  select(index + (e.key === 'ArrowLeft' ? -1 : 1));
  if (coverFocused) covers[index].focus({preventScroll:true});
});
gallery.addEventListener('focusin', schedule);
gallery.addEventListener('focusout', () => requestAnimationFrame(schedule));
document.addEventListener('visibilitychange', schedule);
reduced.addEventListener('change', () => {
  if (reduced.matches) player.pause();
  setPaused(reduced.matches);
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(gallery);

// Eine Wischbewegung darf danach keinen Klick auf das Bild auslösen.
let startX = 0;
let swiped = false;
stage.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  touching = true;
  swiped = false;
  startX = e.clientX;
  e.target.setPointerCapture(e.pointerId);
  schedule();
});
stage.addEventListener('pointerup', e => {
  if (!touching || !e.isPrimary) return;
  touching = false;
  const distance = e.clientX - startX;
  swiped = Math.abs(distance) > 35;
  if (swiped) select(index + (distance < 0 ? 1 : -1));
  schedule();
});
stage.addEventListener('pointercancel', () => { touching = false; schedule(); });
stage.addEventListener('click', e => {
  if (swiped && e.detail) e.stopPropagation();
}, true);
select(0);
setPaused(paused);

const toggle = $('.toggle');
toggle.onclick = () => toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) toggle.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
document.querySelectorAll('a[href^="#"]:not([data-agency])').forEach(link => {
  link.addEventListener('click', () => reveal(link.hash));
});
window.addEventListener('hashchange', () => reveal(location.hash));
reveal(location.hash);

$('#year').textContent = new Date().getFullYear();
function external(link, url) {
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
}
document.querySelectorAll('[data-agency]').forEach(a => external(a, window.AGENCY_URL));
if (!window.DOWNLOAD_READY) document.querySelectorAll('[data-download]').forEach(a => {
  a.removeAttribute('href');
  a.setAttribute('aria-disabled', 'true');
  a.textContent = 'Download bald verfügbar';
});
$('[data-partner]').onsubmit = e => {
  e.preventDefault();
  const form = e.currentTarget;
  const lines = [...form.querySelectorAll('input')].filter(i => i.value.trim())
    .map(i => i.labels[0].textContent.replace(' (optional)', '') + ': ' + i.value.trim());
  location.href = 'mailto:tikonesupport@gmail.com?subject=' + encodeURIComponent('Agentur Partner: ' + form.elements.agency.value)
    + '&body=' + encodeURIComponent('Bewerbung als Agentur Partner\n\n' + lines.join('\n'));
};

stage.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduced.matches || gallery.classList.contains('still')) return;
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;
  stage.style.setProperty('--tilt', 'rotateX(' + (-10*y) + 'deg) rotateY(' + (14*x) + 'deg)');
});
stage.addEventListener('pointerleave', () => stage.style.removeProperty('--tilt'));

const allGames = $('.inline-link');
allGames.onclick = () => {
  const panel = $('#katalog');
  panel.hidden = !panel.hidden;
  allGames.setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) panel.scrollIntoView({block: 'nearest'});
};

// Erst beim Start läuft die Kurzrunde mit den Regeln aus „1000 Feuerwerke“.
const arena = $('.arena');
// Beim Zurückscrollen darf die Galerie weiterlaufen, während die Runde unten wartet.
new MutationObserver(schedule).observe(arena, {attributes:true, attributeFilter:['class']});
const intro = $('.auftakt');
const play = intro.querySelector('button');
const sound = $('.laut');
const demoUrl = './demo/feuerwerk.js?v=2';
let demo = null;
let loading = false;
let soundOn = false;

function finished({sekunden, gezuendet, beste}) {
  const title = intro.querySelector('h3');
  const text = intro.querySelector('p');
  title.textContent = gezuendet + ' Feuerwerke in ' + sekunden + ' s';
  text.textContent = beste === 1 ? 'Du hast ein Feuerwerk selbst gezündet.' : 'Du hast bis zu ' + beste + ' Feuerwerke in Folge gezündet.';
  title.hidden = text.hidden = intro.querySelector('a').hidden = false;
  play.querySelector('span').textContent = 'Nochmal spielen';
  showIntro(true);
}
function showIntro(value) {
  intro.hidden = !value;
  arena.classList.toggle('laeuft', !value);
}
// Ohne Zeichenfläche zeigt die Bühne den Clip aus der App.
function showClip() {
  const video = document.createElement('video');
  video.className = 'poster';
  video.muted = video.loop = video.playsInline = video.controls = true;
  video.src = 'clips/feuerwerk.mp4';
  $('.lab-copy p').textContent = 'Die Demo konnte hier nicht starten. Im Video siehst du „1000 Feuerwerke“ aus der App.';
  $('.spielfeld').append(video);
  intro.hidden = sound.hidden = $('.geschenke').hidden = $('.lab-note').hidden = true;
  if (!reduced.matches) playMuted(video);
}
async function startDemo(gift) {
  if (loading) return;
  const label = play.querySelector('span');
  const before = label.textContent;
  loading = true;
  const melden = text => { label.textContent=text; };
  melden('Lade 3D');
  arena.setAttribute('aria-busy','true');
  try {
    demo ??= await import(demoUrl).then(m => m.baueDemo(arena, {fertig: finished, melden}));
  } catch (error) {
    console.warn('Die Demo konnte nicht starten.', error);
    return showClip();
  } finally {
    arena.removeAttribute('aria-busy');
    loading = false;
    label.textContent = before;
  }
  arena.classList.add('bereit');
  showIntro(false);
  if (soundOn) demo.ton(true);
  demo.start();
  $('.spielfeld canvas').focus({preventScroll:true});
  const r = arena.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) arena.scrollIntoView({block:'center', behavior: reduced.matches ? 'auto' : 'smooth'});
  if (gift) demo.geschenk(gift);
}
play.onclick = () => startDemo();
sound.onclick = () => {
  soundOn = !soundOn;
  sound.setAttribute('aria-label', soundOn ? 'Ton ausschalten' : 'Ton einschalten');
  sound.querySelector('.wellen').setAttribute('d', soundOn ? 'M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12' : 'm17 9 5 6m0-6-5 6');
  demo?.ton(soundOn);
  if (demo?.laeuft) $('.spielfeld canvas').focus({preventScroll:true});
};
$('.geschenke').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (!demo?.laeuft) return startDemo(button.dataset.geschenk);
  demo.geschenk(button.dataset.geschenk);
  // Nach einem Klick gehört die Leertaste wieder dem Spiel, bei Tastaturbedienung bleibt der Knopf gewählt.
  if (e.detail) $('.spielfeld canvas').focus({preventScroll:true});
  if (reduced.matches) return;
  const image = button.querySelector('img');
  const from = image.getBoundingClientRect();
  const to = $('.spielfeld').getBoundingClientRect();
  const flying = image.cloneNode();
  flying.className = 'flug';
  flying.style.cssText = 'left:' + from.left + 'px;top:' + from.top + 'px;width:' + from.width + 'px;height:' + from.height + 'px';
  document.body.append(flying);
  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height * .62 - from.top - from.height / 2;
  flying.animate([
    {transform:'none'},
    {transform:'translate(' + x*.55 + 'px,' + (y*.55 - 70) + 'px) scale(1.7) rotate(-14deg)',offset:.55},
    {transform:'translate(' + x + 'px,' + y + 'px) scale(.3)',opacity:.2}
  ],{duration:520,easing:'ease-in-out'}).onfinish = () => flying.remove();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !demo?.laeuft || dialog.open || !arena.classList.contains('im-bild')) return;
  demo.stopp();
  arena.classList.remove('bereit');
  for (const el of intro.querySelectorAll('h3, p, a')) el.hidden = true;
  play.querySelector('span').textContent = 'Jetzt spielen';
  showIntro(true);
  play.focus({preventScroll:true});
});
// Kurz bevor die Bühne ins Bild kommt, das Spiel schon mal holen.
if (!navigator.connection?.saveData) new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  const link = document.createElement('link');
  link.rel = 'modulepreload';
  link.href = demoUrl;
  document.head.append(link);
}, {rootMargin:'300px'}).observe(arena);

const appear = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) continue;
    appear.unobserve(target);
    if (!reduced.matches) target.animate([
      {opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}
    ],{duration:550,easing:'ease-out'});
  }
}, {threshold:.08});
document.querySelectorAll('.arena, .lab-copy, .deal, .questions').forEach(el => appear.observe(el));
