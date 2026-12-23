import { INDUSTRIES, icon, appScreen, siteScreen, deskScreen, dayFigure, platformScreen, openBooks, addAccount, changePlan, updateApp } from './demo.js';
import { reader, agenda, messages, answer, account, teamRows } from './tabs.js';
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

const state = { lang: root.lang === 'es' ? 'es' : 'en', ind: 0, name: '', trade: '', touched: false };
const app = $('#app');
const biz = $('#biz');
const trade = $('#trade'); // what they do, when their business is not on the list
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
  trade.placeholder = trade.ariaLabel = state.lang === 'es' ? '¿A qué te dedicas?' : 'What do you do?';
  if (now().id === 'other' && state.trade) $('[data-kind]', app).textContent = state.trade;
  fitName();
  paintLinks();
}

// Long names shrink to stay on one line inside the phone, at the top and on the sign of the shop.
function fitName() {
  for (const [where, size, least] of [['.a-id b', 1.14, 0.8], ['.a-sign', 1.7, 0.9]]) {
    const b = $(where, app);
    if (!b) continue;
    b.style.fontSize = '';
    const text = document.createRange();
    text.selectNodeContents(b);
    const over = text.getBoundingClientRect().width / b.getBoundingClientRect().width; // to the fraction of a pixel, or the last letters turn into dots
    if (over > 0.995) b.style.fontSize = `${Math.max(least, size / over - 0.02).toFixed(3)}em`;
  }
}

/* ---------- WhatsApp, SMS and email carry what the visitor already told us ---------- */

function message(withNeeds) {
  const es = state.lang === 'es';
  const ind = INDUSTRIES[state.ind];
  const type = ind.id === 'other' ? state.trade : state.touched ? ind.label[state.lang] : ''; // only what they chose or wrote themselves
  let m = es ? 'Hola Fenix Solutions, vi su web.' : 'Hi Fenix Solutions, I saw your website.';
  m += `${es ? ' Quiero una cotización para' : ' I would like a quote for'} ${state.name || (es ? 'mi negocio' : 'my business')}${type && ` (${type})`}.`;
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

let memo;  // what the visitor has done in the business on show: the app and the team's software share it
let books; // the accounts of the platform
const now = () => INDUSTRIES[state.ind];
const scr = () => app.firstElementChild;
const read = k => reader(scr(), state.lang)(k);
const names = box => {
  $$('[data-name]', box).forEach(e => { e.textContent = shown(); });
  $$('[data-ini]', box).forEach(e => { e.dataset.ini = initials(shown()); });
};

function paintDemo() {
  const ind = now();
  memo = { tab: 0, did: false, said: [], set: {}, flip: {}, told: {}, at: 0, day: -1 };
  books = openBooks(ind);
  app.innerHTML = appScreen(ind, state.lang);
  $('#site').innerHTML = siteScreen(ind, state.lang);
  $$('[data-runs]').forEach(e => { e.textContent = ind.runs[state.lang]; });
  updateApp(scr(), state.lang);
  paintDesk();
  paintPlat();
  hang();
  $$('#types button').forEach((c, i) => c.setAttribute('aria-pressed', String(i === state.ind)));
  $('#types').classList.toggle('other', ind.id === 'other');
  paintName();
  teach();
}
function paintDesk() {
  $('#desk').innerHTML = deskScreen(now(), state.lang, teamRows(now(), state.lang, memo, read), memo);
  names($('#desk'));
}
function paintPlat() {
  $('#plat').innerHTML = platformScreen(now(), state.lang, books);
  names($('#plat'));
}

/* ---------- Photos: after the first screen is painted, first the business on show and then its neighbours ---------- */

const reel = $('#film');
let light = false;
let landed = calm; // the phone has arrived: the rest of its photos can come
const sharp = matchMedia('(min-width: 900px)').matches ? 'n' : 'm'; // large pictures for computers, lighter ones for phones
const develop = id => `${reel.dataset.dir}${sharp}/${id}.${/avif/.test($('img', reel).currentSrc) ? 'avif' : 'webp'}?v=${reel.dataset.v}`;
function hang() {
  if (!light) return;
  $$('img[data-ph]').forEach(m => {
    if (m.src || ('late' in m.dataset && !landed)) return;
    m.src = develop(m.dataset.ph);
    m.decode().then(() => m.classList.add('in'), () => {});
  });
}
const lightUp = () => { light = true; hang(); };
// The other businesses, once the opening is complete: every photo their app or their website shows first, so none comes in late
const firsts = x => [x.photo, ...Array.from(appScreen(x, state.lang).matchAll(/class="ph on" data-ph="([^"]+)" alt/g), m => m[1])];
const stock = () => setTimeout(() => new Set(INDUSTRIES.flatMap(firsts)).forEach(id => { new Image().src = develop(id); }), 300);
if (document.readyState === 'complete') lightUp(); else addEventListener('load', lightUp, { once: true });

const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
let swap;
function chooseType(i) {
  if (i === state.ind) return;
  state.ind = i;
  state.touched = light = true;
  clearTimeout(swap);
  if (calm) return paintDemo();
  replay(app, 'wipe');
  swap = setTimeout(() => { paintDemo(); app.classList.add('fresh'); }, 270);
}

$('#types').addEventListener('click', e => {
  const c = e.target.closest('.chip');
  if (!c) return;
  if (c === trade) return;
  chooseType(+c.dataset.type);
  if (!state.touched) { state.touched = true; paintLinks(); } // they confirmed the type that was already on show
  $$('#types button').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
  const other = now().id === 'other';
  c.parentElement.classList.toggle('other', other);
  const under = c.parentElement.parentElement.id === 'after';
  if (other) trade.focus({ preventScroll: !under }); // under the phone, the browser has to bring the field above the keyboard
  else if (under) showBoth();
  centerChip(other ? trade : c, calm ? 'auto' : 'smooth');
  if (other && under) setTimeout(centerChip, 450, trade, calm ? 'auto' : 'smooth'); // iPhones move the row again to make room for the keyboard, and leave the field against the edge
});
// Under the phone, a touch on a type leaves the phone and the types in view, so the change is seen
function showBoth() {
  const track = $('#track'), end = track.getBoundingClientRect().bottom + scrollY - stage.offsetHeight;
  scrollTo({ top: Math.max(end, scrollY + types.getBoundingClientRect().bottom - innerHeight + 88), behavior: calm ? 'auto' : 'smooth' });
}
function centerChip(c, behavior) {
  const row = c.parentElement;
  if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior });
}

const clean = v => v.replace(/\s+/g, ' ').trim();
const setName = v => { state.name = clean(v).slice(0, 28); paintName(); };
biz.addEventListener('input', () => {
  setName(biz.value);
  if (!calm) replay($('.a-id b', app), 'hot');
});
trade.addEventListener('input', () => { state.trade = clean(trade.value).slice(0, 30); paintName(); });
trade.addEventListener('keydown', e => { if (e.key === 'Enter') trade.blur(); });
trade.addEventListener('change', () => { if (state.trade && trade.parentElement.parentElement.id === 'after') setTimeout(showBoth, 350); }); // once the keyboard is gone, their business is shown on the phone
const seeApp = () => { biz.blur(); if (opening) opening.play(); else $('.phone').scrollIntoView({ block: 'center' }); };
biz.addEventListener('keydown', e => { if (e.key === 'Enter') seeApp(); });
$('#see').addEventListener('click', seeApp);

/* ---------- The app answers to every touch ---------- */

const flip = (b, attr = 'aria-pressed') => { const on = b.getAttribute(attr) !== 'true'; b.setAttribute(attr, String(on)); return on; };
const views = [null, agenda, messages, account];

function paintView() {
  $('.a-view', app).innerHTML = views[memo.tab](now().id, state.lang, memo, read);
  if (memo.tab === 2) lastWord();
}
// The conversation stays on its last message and what goes above fades out.
function lastWord() {
  const talk = $('.v-talk', app);
  talk.scrollTop = talk.scrollHeight;
  talk.classList.toggle('more', talk.scrollHeight > talk.clientHeight + 1);
}
function openTab(k) {
  if (k === memo.tab) return;
  memo.tab = k;
  scr().classList.toggle('away', k > 0);
  $$('[data-tab]', app).forEach((b, i) => {
    if (i === k) { b.setAttribute('aria-current', 'true'); b.classList.remove('dot'); } else b.removeAttribute('aria-current');
  });
  if (k) paintView();
}

// The main button. What is booked here shows up in the agenda of the app and in the team's software.
function book(on) {
  if (on === memo.did) return;
  if (now().id === 'logistics') { // confirming a delivery moves the truck to the next stop
    const stops = $$('[data-check]', app);
    if (on) { memo.stop = stops.find(c => c.getAttribute('aria-pressed') !== 'true'); memo.stop?.setAttribute('aria-pressed', 'true'); }
    else { memo.stop?.setAttribute('aria-pressed', 'false'); memo.stop = null; }
    updateApp(scr(), state.lang);
  }
  memo.did = on;
  $('.a-cta', app).classList.toggle('did', on);
  scr().classList.toggle('signed', on);
  $('[data-tab="1"]', app).classList.toggle('dot', on && memo.tab !== 1);
  if (memo.tab === 1) paintView();
  paintDesk();
}

function ask(i) {
  const [q, a] = answer(now().id, i, state.lang, read);
  const talk = $('.v-talk', app);
  const bubble = (cls, text) => {
    const p = document.createElement('p');
    p.className = cls; p.textContent = text;
    talk.append(p); lastWord();
    return p;
  };
  memo.said.push(i);
  $(`[data-ask="${i}"]`, app).remove();
  bubble('me new', q);
  const p = bubble('new', '');
  p.innerHTML = '<i></i><i></i><i></i>';
  setTimeout(() => { p.textContent = a; if (talk.isConnected) lastWord(); }, calm ? 0 : 950);
}

// Photos pass with a finger; a touch or the arrow also brings the next one
function turnPhoto() {
  const r = $('.a-reel', app), n = Math.round(r.scrollLeft / r.clientWidth) + 1;
  r.scrollTo({ left: n > 2 ? 0 : n * r.clientWidth, behavior: calm ? 'auto' : 'smooth' });
}
app.addEventListener('scroll', e => {
  if (e.target.className === 'a-reel') $('.a-cnt', app).textContent = `${Math.round(e.target.scrollLeft / e.target.clientWidth) + 1} / 3`;
}, { capture: true, passive: true });

app.addEventListener('input', () => updateApp(scr(), state.lang));
app.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) { if (e.target.closest('.a-reel')) turnPhoto(); return; }
  const d = b.dataset;
  app.classList.remove('fresh');
  if ('tab' in d) openTab(+d.tab);
  else if ('next' in d) turnPhoto();
  else if ('fav' in d) flip(b);
  else if ('go' in d) book(!memo.did);
  else if ('ask' in d) ask(+d.ask);
  else if ('set' in d) { memo.set[d.set] = flip(b); paintDesk(); }
  else if ('flip' in d) memo.flip[d.flip] = flip(b, 'aria-checked');
  else {
    if (/clinic|legal|logistics|restaurant/.test(now().id)) { memo.stop = null; book(false); } // a change in the order, a new confirmation
    if (d.pick) $$('[data-pick]', b.closest('[data-group]')).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (d.step) { const q = $(`[data-qty="${d.row}"]`, app); q.textContent = Math.min(9, Math.max(0, +q.textContent + +d.step)); }
    if ('check' in d) flip(b);
    updateApp(scr(), state.lang);
    if (memo.did) paintDesk();
  }
});

/* ---------- So do the website, the software and the platform ---------- */

$('#site').addEventListener('click', e => {
  const b = e.target.closest('[data-cta]');
  if (b) b.classList.toggle('did', flip(b));
});

$('#desk').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset, desk = $('#desk');
  const back = Object.keys(d)[0];
  if ('at' in d) memo.at = +d.at;
  if ('bar' in d) memo.day = memo.day === +d.bar ? -1 : +d.bar;
  if ('tell' in d) { if (d.tell in memo.told) delete memo.told[d.tell]; else memo.told[d.tell] = 1; }
  paintDesk();
  const same = $$(`[data-${back}]`, desk).find(x => x.dataset[back] === d[back]);
  same?.focus({ preventScroll: true });
  if (!calm) replay('at' in d ? $('.o-rows', desk) : 'bar' in d ? $('.kpi b', desk) : same.lastChild, 'hop');
});

$('#plat').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('new' in b.dataset) addAccount(books, now()); else changePlan(books, +b.dataset.acc);
  paintPlat();
  if (!calm) replay($$('.kpi b', $('#plat'))[1], 'hop');
  $('new' in b.dataset ? '[data-new]' : `[data-acc="${b.dataset.acc}"]`, $('#plat')).focus({ preventScroll: true });
});

/* ---------- The page shows by itself what can be touched ----------
   A light fingertip uses one control of each example, once, until the visitor touches any of them. */

let handled = calm;
let turn = 0;
const taught = new Set();
const SHOW = { broker: '[data-range]', dealer: '[data-pick="2"]', contractor: '[data-pick="1"]', clinic: '[data-pick="3"]', legal: '[data-check][aria-pressed="false"]', logistics: '[data-go]', restaurant: '[data-row="1"][data-step="1"]', other: '[data-pick="1"]' };
const wait = ms => new Promise(done => setTimeout(done, ms));

async function demonstrate(key, box, find, here) {
  const mine = ++turn, ok = () => mine === turn && !handled && here() && !document.hidden;
  if (handled || taught.has(key)) return;
  await wait(1100);
  const el = ok() && find();
  if (!el) return;
  taught.add(key);
  const R = box.getBoundingClientRect(), r = el.getBoundingClientRect(), z = box.currentCSSZoom || 1; // on large monitors the cards are enlarged
  const tip = document.createElement('i');
  tip.className = 'tip';
  box.append(tip);
  const go = (x, y) => { tip.style.transform = `translate(${(x / z).toFixed(1)}px, ${(y / z).toFixed(1)}px)`; };
  const y = r.top - R.top + r.height / 2;
  const slider = el.type === 'range';
  const knob = parseFloat(getComputedStyle(el).fontSize) * 1.8;
  const at = () => r.left - R.left + knob / 2 + (r.width - knob) * ((el.value - el.min) / (el.max - el.min));
  const x = () => (slider ? at() : r.left - R.left + r.width / 2);
  go(x(), y + (slider ? 0 : 26));
  void tip.offsetWidth;
  tip.classList.add('in');
  await wait(420);
  if (ok()) { tip.classList.add('tap'); go(x(), y); await wait(260); }
  if (ok() && slider) {
    const from = +el.value, t0 = performance.now();
    await new Promise(done => {
      const step = t => {
        const p = Math.min(1, (t - t0) / 2300);
        if (!ok()) return done();
        el.value = from + 15 * (1 - Math.cos(2 * Math.PI * p)) / 2;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        go(at(), y);
        if (p < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
  } else if (ok()) { el.click(); await wait(180); }
  tip.classList.remove('tap', 'in');
  setTimeout(() => tip.remove(), 400);
}
function teach() {
  const id = now().id;
  if (landed && stage.classList.contains('on')) demonstrate(id, app, () => $(SHOW[id], app), () => stage.classList.contains('on') && now().id === id && memo.tab === 0);
}
addEventListener('pointerdown', e => { if (e.target.closest('#app, .deck')) { handled = true; root.classList.add('handled'); } }, { passive: true, capture: true });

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
  if (opening) opening.refit(); else homeChips(); // the headline can take another line: the phoenix keeps to the space it leaves
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('[data-home]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });

/* ---------- Contact card: iPhone opens it directly, other devices download it ---------- */

if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) $$('[data-vcf]').forEach(a => a.setAttribute('download', 'Fenix-Solutions.vcf'));

/* ---------- Dock: out of the way while typing and next to the final button ---------- */

const dock = $('#dock');
let typing = false;
let closing = false;
const syncDock = () => [dock, $('.hem-foot')].forEach(e => e.classList.toggle('off', typing || closing));
const touch = matchMedia('(pointer: coarse)').matches;
for (const field of [biz, trade]) {
  field.addEventListener('focus', () => { typing = true; syncDock(); if (touch) opening?.freeze(true); });
  field.addEventListener('blur', () => { typing = false; syncDock(); if (touch) opening?.freeze(false); });
}
new IntersectionObserver(([e]) => { closing = e.isIntersecting; syncDock(); }, { rootMargin: '0px 0px -45% 0px' }).observe($('#contact'));

/* ---------- Both ends of a phone's screen: what scrolls fades into the colour of the section instead of being cut ---------- */

for (const [hem, line] of [['.hem-top', '-2% 0px -97% 0px'], ['.hem-foot', '-87% 0px -12% 0px']]) {
  const el = $(hem), light = new Set();
  const eye = new IntersectionObserver(list => {
    list.forEach(e => (e.isIntersecting ? light.add(e.target) : light.delete(e.target)));
    el.classList.toggle('light', light.size > 0);
  }, { rootMargin: line });
  $$('.day').forEach(s => eye.observe(s));
}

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

// The phoenix is alive again next to the last button. Both wings burn by now: it is the one of the night, born on black, and its pictures are asked for when the visitor gets near.
function wakeMark() {
  const mark = $('#mark'), { dir, v } = $('#film').dataset, N = 24;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { alpha: false });
  let pics = null, on = false, drew = 0;
  cv.width = 720; cv.height = 818;
  const paint = t => {
    const p = t / 4600 * N % N, i = p | 0;
    cx.drawImage(pics[i], 0, 0);
    cx.globalAlpha = p - i; cx.drawImage(pics[(i + 1) % N], 0, 0); cx.globalAlpha = 1;
    // the black of the pictures is saved a little darker than the page's: this raises it to exactly the same, so no edge can be seen
    cx.globalCompositeOperation = 'lighten'; cx.fillStyle = '#050507'; cx.fillRect(0, 0, 720, 818); cx.globalCompositeOperation = 'source-over';
  };
  const beat = t => { if (on && pics) { if (t - drew > 28) { drew = t; paint(t); } requestAnimationFrame(beat); } };
  const pic = i => new Promise(done => { const m = new Image(); m.onload = () => done(m); m.onerror = () => done(null); m.src = `${dir}c/${String(i).padStart(2, '0')}.avif?v=${v}`; });
  new IntersectionObserver(async ([e], eye) => {
    if (!e.isIntersecting || !/\.avif/.test($('#film img').currentSrc)) return;
    eye.disconnect();
    const all = await Promise.all(Array.from({ length: N }, (_, i) => pic(i)));
    if (all.every(Boolean)) { pics = all; paint(0); mark.append(cv); requestAnimationFrame(beat); }
  }, { rootMargin: '1000px 0px' }).observe(mark);
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(beat); }).observe(mark);
}

let ticking = false;
let look = [0, 0];
let card = -1;
let near = 9; // how far the card on show is from its place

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
  near = Math.abs(p - active);
  if (active !== card && near < 0.12) {
    card = active;
    if (card) demonstrate(`card${card}`, shots[card].firstElementChild, () => $(card === 1 ? '[data-tell]' : '[data-new]', shots[card]), () => card === active && near < 0.4);
  }
  const wide = innerWidth >= 1000;
  shots.forEach((s, i) => {
    const enter = i === 0 ? 1 : ease(clamp((p - i + 0.72) / 0.72));
    const depth = shots.length - 1 === i ? 0 : ease(clamp((p - i - 0.28) / 0.72));
    const next = i === 0 && p > 1.28 ? ease(clamp((p - 1.28) / 0.72)) : 0;
    const gap = wide ? 34 : 13;
    const y = (1 - enter) * vh * 1.1 + i * gap;
    s.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(1 - (depth + next) * 0.045).toFixed(4)})`;
    s.classList.toggle('under', depth > 0 && (1 - depth) * vh * 1.1 < 48); // the next card is about to cover it
  });
  caps.forEach((c, i) => {
    c.classList.toggle('on', i === active);
    c.style.setProperty('--f', clamp(p - i + 0.28).toFixed(3));
  });
}
const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

if (!calm) {
  root.classList.add('live');
  wakeMark();
  opening = openFilm({ onLayout: homeChips, onFirst: lightUp, onFull: stock, onLand: on => { if (on) { landed = true; hang(); teach(); } } });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $('#top').addEventListener('pointermove', e => { look = [(e.clientX / innerWidth - 0.72) * 13, (0.5 - e.clientY / innerHeight) * 7]; queue(); }, { passive: true });
  }
}

/* ---------- Start. Links like /?for=Rivera+Roofing&type=contractor, or /?for=Iron+Gym&type=other&trade=Gym, open already personalised ---------- */

const type = INDUSTRIES.findIndex(x => x.id === query.get('type'));
if (type > 0) { state.ind = type; state.touched = true; }
const preset = query.get('for');
if (preset) { biz.value = preset.slice(0, 28); state.name = biz.value.trim(); }
trade.value = (query.get('trade') || '').slice(0, 30); state.trade = clean(trade.value);
if (state.lang === 'es') document.title = TITLES.es;
if (!opening) { homeChips(); addEventListener('resize', () => homeChips(), { passive: true }); }
paintDemo();
if (type > 0) centerChip(now().id === 'other' ? trade : $$('#types .chip')[type], 'auto');
queue();
document.fonts?.ready.then(fitName);
