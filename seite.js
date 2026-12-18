const $ = selector => document.querySelector(selector);
const gallery = $('.gallery');
const stage = $('.stage');
const dialog = $('dialog');
const games = [...document.querySelectorAll('.catalog button')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let paused = reduced.matches;
let visible = false;
let timer;
let touching = false;

function showGame(game) {
  $('#spielname').textContent = game.querySelector('b').textContent;
  $('dialog img').src = game.querySelector('img').src;
  $('dialog p').textContent = game.dataset.description;
  const price = game.querySelector('span').cloneNode(true);
  $('dialog .price').replaceChildren(price, price.querySelector('s') ? ' Startangebot' : '');
  dialog.showModal();
  schedule();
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
  const stopped = paused || !visible || document.hidden || dialog.open || !!focused || touching;
  gallery.classList.toggle('still', stopped);
  if (!stopped) timer = setTimeout(() => select(index + 1), 6500);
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
dialog.addEventListener('close', schedule);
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
reduced.addEventListener('change', () => setPaused(reduced.matches));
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
if (window.DOWNLOAD_READY && window.PRO_TRIAL_URL) external($('[data-pro-trial]'), window.PRO_TRIAL_URL);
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
