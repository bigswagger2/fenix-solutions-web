import { INDUSTRIES, appScreen, siteScreen, deskScreen, platformScreen, updateApp } from './demo.js';
import { openFilm } from './film.js';

const WA = '18624405126';
const TITLES = {
  en: 'Fenix Solutions | Custom apps, websites and business software',
  es: 'Fenix Solutions | Apps, sitios web y software a la medida',
};
const NEEDS = { en: ['App', 'Website', 'Internal tool or CRM', 'SaaS platform', 'AI and automation'], es: ['App', 'Sitio web', 'Herramienta interna o CRM', 'Plataforma SaaS', 'IA y automatización'] };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData;
const query = new URLSearchParams(location.search);

const state = { lang: root.lang === 'es' ? 'es' : 'en', ind: 0, name: '', touched: false };
const app = $('#app');
const biz = $('#biz');
const stage = $('#stage');
let opening = null; // the film; it stays null with reduced motion or when saving data

/* ---------- Business name: always written as text, never as markup ---------- */

const initials = n => {
  const w = n.split(/[\s&]+/).filter(x => /[\p{L}\p{N}]/u.test(x));
  return ((w[0]?.[0] || '') + (w[1]?.[0] || '')).toUpperCase();
};
const shown = () => state.name || INDUSTRIES[state.ind].sample[state.lang];

const targets = $$('[data-target]').map(el => [el, el.innerHTML]);
function paintName() {
  const n = shown();
  $$('[data-name]').forEach(e => { e.textContent = n; });
  $$('[data-ini]').forEach(e => { e.dataset.ini = initials(n); });
  targets.forEach(([el, html]) => { if (state.name) el.textContent = state.name; else el.innerHTML = html; });
  biz.placeholder = INDUSTRIES[state.ind].sample[state.lang];
  fitName();
  paintLinks();
}

// Long names shrink to stay on one line inside the phone.
function fitName() {
  const b = $('.a-id b', app);
  if (!b) return;
  b.style.fontSize = '';
  const over = b.scrollWidth / b.clientWidth;
  if (over > 1) b.style.fontSize = `${Math.max(0.95, 1.36 / over - 0.01).toFixed(3)}em`;
}

/* ---------- WhatsApp, SMS and email carry what the visitor already told us ---------- */

function message(withNeeds) {
  const es = state.lang === 'es';
  const type = INDUSTRIES[state.ind].label[state.lang];
  let m = es ? 'Hola Fenix Solutions, vi su web.' : 'Hi Fenix Solutions, I saw your website.';
  if (state.name) m += es ? ` Quiero algo así para ${state.name} (${type}).` : ` I want something like this for ${state.name} (${type}).`;
  else if (state.touched) m += es ? ` Quiero algo así para mi negocio (${type}).` : ` I want something like this for my business (${type}).`;
  else m += es ? ' Quiero cotizar un proyecto para mi negocio.' : ' I would like a quote for my business.';
  const needs = $$('#needs [aria-pressed="true"]').map(b => NEEDS[state.lang][+b.dataset.need]);
  if (withNeeds && needs.length) m += `\n${es ? 'Necesito' : 'I need'}: ${needs.join(', ')}.`;
  return encodeURIComponent(m);
}
function paintLinks() {
  $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${WA}?text=${message(a.dataset.wa === 'needs')}`; });
  $('[data-sms]').href = `sms:+${WA}?&body=${message(true)}`;
  $('[data-mail]').href = `mailto:hello@fenixsolutions.app?subject=${encodeURIComponent(state.lang === 'es' ? 'Cotización para mi negocio' : 'Quote for my business')}&body=${message(true)}`;
}

/* ---------- Demo ---------- */

function paintDemo() {
  const ind = INDUSTRIES[state.ind];
  app.innerHTML = appScreen(ind, state.lang);
  $('#site').innerHTML = siteScreen(ind, state.lang);
  $('#desk').innerHTML = deskScreen(ind, state.lang);
  $('#plat').innerHTML = platformScreen(ind, state.lang);
  updateApp(app.firstElementChild, state.lang);
  $$('#types .chip').forEach((c, i) => c.setAttribute('aria-pressed', String(i === state.ind)));
  paintName();
}

const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
let swap;
function chooseType(i) {
  if (i === state.ind) return;
  state.ind = i;
  state.touched = true;
  clearTimeout(swap);
  if (calm) return paintDemo();
  replay(app, 'wipe');
  swap = setTimeout(() => { paintDemo(); app.classList.add('fresh'); }, 270);
}

$('#types').addEventListener('click', e => {
  const c = e.target.closest('.chip');
  if (!c) return;
  chooseType(+c.dataset.type);
  $$('#types .chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
  centerChip(c, calm ? 'auto' : 'smooth');
});
function centerChip(c, behavior) {
  const row = c.parentElement;
  if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior });
}

const setName = v => { state.name = v.replace(/\s+/g, ' ').trim().slice(0, 28); paintName(); };
biz.addEventListener('input', () => {
  setName(biz.value);
  if (!calm) replay($('.a-id b', app), 'hot');
});
const seeApp = () => { biz.blur(); if (opening) opening.play(); else $('.phone').scrollIntoView({ block: 'center' }); };
biz.addEventListener('keydown', e => { if (e.key === 'Enter') seeApp(); });
$('#see').addEventListener('click', seeApp);

app.addEventListener('input', () => updateApp(app.firstElementChild, state.lang));
app.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const scr = app.firstElementChild;
  const cta = $('.a-cta', scr);
  app.classList.remove('fresh');
  if (b === cta) {
    cta.classList.toggle('did');
    scr.classList.toggle('signed', cta.classList.contains('did'));
    return;
  }
  cta.classList.remove('did');
  scr.classList.remove('signed');
  if (b.dataset.pick) $$('[data-pick]', b.closest('[data-group]')).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  if (b.dataset.step) { const q = $(`[data-qty="${b.dataset.row}"]`, scr); q.textContent = Math.min(9, Math.max(0, +q.textContent + +b.dataset.step)); }
  if ('check' in b.dataset) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  updateApp(scr, state.lang);
});

$('#needs').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  paintLinks();
});

/* ---------- Language ---------- */

const onEsPage = /\/es\/?(index\.html)?$/.test(location.pathname);
function setLang(l) {
  if (l === state.lang) return;
  if (onEsPage && l === 'en') { location.href = '../'; return; }
  state.lang = l;
  root.lang = l;
  document.title = TITLES[l];
  if (!onEsPage) {
    const u = new URL(location.href);
    if (l === 'es') u.searchParams.set('lang', 'es'); else u.searchParams.delete('lang');
    history.replaceState(null, '', u);
  }
  paintDemo();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('[data-home]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });

/* ---------- Contact card: iPhone opens it directly, other devices download it ---------- */

if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) $$('[data-vcf]').forEach(a => a.setAttribute('download', 'Fenix-Solutions.vcf'));

/* ---------- Dock: out of the way while typing and next to the final button ---------- */

const dock = $('#dock');
let typing = false;
let closing = false;
const syncDock = () => dock.classList.toggle('off', typing || closing);
const touch = matchMedia('(pointer: coarse)').matches;
biz.addEventListener('focus', () => { typing = true; syncDock(); if (touch) opening?.freeze(true); });
biz.addEventListener('blur', () => { typing = false; syncDock(); if (touch) opening?.freeze(false); });
new IntersectionObserver(([e]) => { closing = e.isIntersecting; syncDock(); }, { rootMargin: '0px 0px -45% 0px' }).observe($('#contact'));

/* ---------- Scroll: three products change hands in the scene ---------- */

const scene = $('#scene');
const shots = $$('.shot');
const caps = $$('.cap');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = x => 1 - (1 - x) ** 3;
const line = $('#line');
const steps = [...line.children];

// The flame line advances with the reader through the process.
function drawLine(vh) {
  const r = line.getBoundingClientRect();
  if (r.top > vh || r.bottom < 0) return;
  const reach = innerWidth >= 1000 ? clamp((vh * 0.86 - r.top) / (vh * 0.42)) : clamp((vh * 0.72 - r.top) / r.height);
  steps.forEach((s, i) => {
    s.style.setProperty('--d', clamp(reach * steps.length - i).toFixed(3));
    s.style.setProperty('--s', reach * steps.length > i - 0.02 ? 1 : 0.5);
  });
}

// The business types sit above the phone, beside the name or below the phone, wherever they fit.
const types = $('#types');
function homeChips(geo) {
  const wide = innerWidth >= 1000;
  const above = !wide && geo?.on && geo.roomy;
  const home = wide ? $('.hero-copy') : above ? stage : $('#after');
  if (types.parentNode !== home) home.insertBefore(types, wide ? $('.hero-cta') : above ? null : home.firstChild);
}

// The phoenix is alive again next to the last button.
function wakeMark(paintLoop) {
  const mark = $('#mark');
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d', { alpha: false });
  let on = false;
  const beat = t => { if (on) { paintLoop(cx, t, 1, 0, 0, cv.width, cv.height); requestAnimationFrame(beat); } };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; if (!cv.parentNode) { cv.width = 720; cv.height = 818; paintLoop(cx, 0, 1, 0, 0, 720, 818); mark.append(cv); } requestAnimationFrame(beat); }
    on = e.isIntersecting;
  }).observe(mark);
}

let ticking = false;
let look = [0, 0];

function frame() {
  ticking = false;
  const vh = innerHeight;
  if (scrollY < vh * 3) {
    stage.style.setProperty('--ry', `${look[0].toFixed(2)}deg`);
    stage.style.setProperty('--rx', `${look[1].toFixed(2)}deg`);
  }
  drawLine(vh);
  const r = scene.getBoundingClientRect();
  if (r.top > vh || r.bottom < 0) return;
  const p = clamp(-r.top / (r.height - vh)) * 3;
  const active = Math.min(2, Math.floor(p + 0.28));
  const wide = innerWidth >= 1000;
  shots.forEach((s, i) => {
    const enter = i === 0 ? 1 : ease(clamp((p - i + 0.72) / 0.72));
    const depth = shots.length - 1 === i ? 0 : ease(clamp((p - i - 0.28) / 0.72));
    const next = i === 0 && p > 1.28 ? ease(clamp((p - 1.28) / 0.72)) : 0;
    const gap = wide ? 34 : 13;
    const y = (1 - enter) * vh * 1.1 + i * gap;
    s.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(1 - (depth + next) * 0.045).toFixed(4)})`;
  });
  caps.forEach((c, i) => {
    c.classList.toggle('on', i === active);
    c.style.setProperty('--f', clamp(p - i + 0.28).toFixed(3));
  });
}
const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

if (!calm) {
  root.classList.add('live');
  opening = openFilm({ onLayout: homeChips, onAlive: wakeMark });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $('#top').addEventListener('pointermove', e => { look = [(e.clientX / innerWidth - 0.72) * 13, (0.5 - e.clientY / innerHeight) * 7]; queue(); }, { passive: true });
  }
}

/* ---------- Start. Links like /?for=Rivera+Roofing&type=contractor open already personalised ---------- */

const type = INDUSTRIES.findIndex(x => x.id === query.get('type'));
if (type > 0) { state.ind = type; state.touched = true; }
const preset = query.get('for');
if (preset) { biz.value = preset.slice(0, 28); state.name = biz.value.trim(); }
if (state.lang === 'es') document.title = TITLES.es;
if (!opening) { homeChips(); addEventListener('resize', () => homeChips(), { passive: true }); }
paintDemo();
if (type > 0) centerChip($$('#types .chip')[type], 'auto');
queue();
document.fonts?.ready.then(fitName);
