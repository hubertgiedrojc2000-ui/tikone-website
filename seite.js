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
  const stopped = paused || !visible || document.hidden || dialog.open || touching;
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
  $('.pause').setAttribute('aria-label', paused ? 'Animation starten' : 'Animation anhalten');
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
if (window.DOWNLOAD_READY && window.PRO_TRIAL_URL) {
  external($('[data-pro-trial]'), window.PRO_TRIAL_URL);
  $('.download-note').hidden = true;
}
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

// Schnee und Spielkarten reagieren gemeinsam auf die Pausentaste.
for (let i = 0; i < 48; i++) {
  const flake = document.createElement('i');
  const duration = 7 + Math.random() * 12;
  flake.style.left = Math.random() * 100 + '%';
  flake.style.width = 1 + Math.random() * 3 + 'px';
  flake.style.animationDuration = duration + 's';
  flake.style.animationDelay = -Math.random() * duration + 's';
  $('.snow').append(flake);
}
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

// Die Demo bleibt im Browser. Der Zeiger trifft die Mitte des ausgelosten Feldes.
const points = [50, 20, 100, 30, 200, 10, 75, 25];
const disc = $('.disc');
points.forEach((value,i) => {
  const label = document.createElement('b');
  label.textContent = value;
  label.style.transform = 'rotate(' + i*45 + 'deg)';
  disc.append(label);
});
let angle = 0;
let likes = 70;
const effects = $('.preview');
function react(button, message) {
  $('.alert img').src = button.querySelector('img').src;
  $('.alert span').textContent = message;
  if (reduced.matches) return;
  $('.alert').animate([
    {transform:'translateY(8px) scale(.93)'}, {transform:'scale(1.05)'}, {transform:'none'}
  ],{duration:420,easing:'ease-out'});
  for (let i=0; i<10; i++) {
    const piece = button.querySelector('img').cloneNode();
    piece.className = 'particle';
    effects.append(piece);
    const x = Math.random()*220-110;
    const y = -80-Math.random()*130;
    const flight = piece.animate([
      {transform:'scale(.25)',opacity:0},
      {opacity:1,offset:.18},
      {transform:'translate('+x+'px,'+y+'px) rotate('+x+'deg)',opacity:0}
    ],{duration:850+Math.random()*600,easing:'ease-out'});
    flight.onfinish = () => piece.remove();
  }
}
$('.triggers').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.dataset.event === 'spin') {
    const choice = Math.floor(Math.random()*points.length);
    angle += 1080 + (720 - choice*45 - angle%360)%360;
    disc.style.transform = 'rotate('+angle+'deg)';
    const duration = reduced.matches ? 0 : 2400;
    button.disabled = true;
    react(button, 'Das Rad dreht sich');
    setTimeout(() => {
      button.disabled = false;
      react(button, 'Du gewinnst '+points[choice]+' Punkte!');
    },duration);
  } else if (button.dataset.event === 'like') {
    likes = likes === 100 ? 10 : likes + 10;
    $('.goal i').style.width = likes + '%';
    $('.goal output').value = likes + ' / 100';
    react(button, likes === 100 ? 'Ziel erreicht!' : '10 Likes von dir');
  } else {
    react(button, 'Danke für deinen Follow!');
  }
});

const appear = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) continue;
    appear.unobserve(target);
    if (!reduced.matches) target.animate([
      {opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}
    ],{duration:550,easing:'ease-out'});
  }
}, {threshold:.08});
document.querySelectorAll('.preview, .lab-copy, .deal, .questions').forEach(el => appear.observe(el));
