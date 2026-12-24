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

const state = { lang: root.lang === 'es' ? 'es' : 'en', ind: 0, name: '', trade: '', touched: false }; // touched: they have said what they do
const GENERAL = INDUSTRIES.length - 1; // the example for whoever is not on the list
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
  biz.placeholder = state.lang === 'es' ? 'Nombre de tu negocio' : 'Your business name';
  if (types.classList.contains('asked')) question(typesL);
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
  paintTypes();
  paintName();
  teach();
}
// Nothing is marked until they choose, or until the example that goes with it is on the phone in front of them
function paintTypes() {
  const seen = state.touched || calm || stage.classList.contains('on');
  $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.type === state.ind && (b.parentElement === types ? seen : state.touched))));
  types.classList.toggle('other', seen && now().id === 'other');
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
function show(i) {
  state.ind = i;
  light = true;
  clearTimeout(swap);
  if (calm || !stage.classList.contains('on')) { app.classList.remove('wipe'); return paintDemo(); }
  paintTypes();
  replay(app, 'wipe');
  swap = setTimeout(() => { paintDemo(); app.classList.add('fresh'); }, 270);
}
function chooseType(i) {
  const first = !state.touched;
  state.touched = true;
  if (i !== state.ind) show(i); else if (first) { paintTypes(); paintLinks(); } // they confirmed the type that was already on show
}

$('#types').addEventListener('click', e => {
  const c = e.target.closest('.chip');
  if (!c || c === trade) return;
  settleTypes();
  chooseType(+c.dataset.type);
  const other = now().id === 'other';
  const under = types.parentElement.id === 'after';
  if (other) trade.focus({ preventScroll: !under }); // under the phone, the browser has to bring the field above the keyboard
  else if (under) showBoth();
  centerType(+c.dataset.type, types);
  if (other && under) setTimeout(centerChip, 450, trade, calm ? 'auto' : 'smooth'); // iPhones move the row again to make room for the keyboard, and leave the field against the edge
  if (opening && types.parentElement.classList.contains('hero-copy') && root.classList.contains('rest')) takeOff(); // on a computer, next to the phoenix: the answer brings the app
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
// The chosen type in the middle of both rows: the one they touched glides, the other is already in place when they get there
function centerType(i, touched) {
  for (const row of [$('#pick'), types]) centerChip(row === types && i === GENERAL ? trade : $$('.chip', row)[i], row === touched && !calm ? 'smooth' : 'auto');
}
const keepType = () => { if (state.touched) centerType(state.ind); }; // again when the rows change of width or of place

const clean = v => v.replace(/\s+/g, ' ').trim();
// Until they say what they do, their name never goes on the app of another trade: it goes on the general one
const setName = v => {
  state.name = clean(v).slice(0, 28);
  const i = state.name ? GENERAL : 0;
  if (!state.touched && i !== state.ind) show(i);
  paintName();
};
biz.addEventListener('input', () => {
  setName(biz.value);
  if (!calm) replay($('.a-id b', app), 'hot');
});
trade.addEventListener('input', () => { state.trade = clean(trade.value).slice(0, 30); paintName(); });
trade.addEventListener('keydown', e => { if (e.key === 'Enter') trade.blur(); });
trade.addEventListener('change', () => { if (state.trade && trade.parentElement.parentElement.id === 'after') setTimeout(showBoth, 350); }); // once the keyboard is gone, their business is shown on the phone
const takeOff = () => { if (opening) opening.play(); else $('.phone').scrollIntoView({ block: 'center' }); };
const seeApp = () => { biz.blur(); if (state.touched) takeOff(); else askType(); };
biz.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); seeApp(); } });
$('#see').addEventListener('click', seeApp);

/* ---------- What the business does. It is asked before the app is shown, so the example is always theirs ---------- */

// On phones there is a row of types over the name. With both answers the app comes by itself
$('#pick').addEventListener('click', e => {
  const c = e.target.closest('.chip');
  if (!c) return;
  chooseType(+c.dataset.type);
  centerType(+c.dataset.type, $('#pick'));
  if (state.name) seeApp(); else if (!calm) replay($('#see'), 'nod');
});

// Whoever asks for the example without choosing is asked with their own name
const typesL = $('.types-l'), typesText = typesL.innerHTML;
const settleTypes = () => { types.classList.remove('asked'); typesL.innerHTML = typesText; };
function question(el) {
  const es = state.lang === 'es', b = document.createElement('b');
  b.textContent = state.name || (es ? 'tu negocio' : 'your business');
  b.style.whiteSpace = 'nowrap'; // the name is not split between two lines, unless it needs both
  el.replaceChildren(es ? '¿A qué se dedica ' : 'What does ', b, es ? '?' : '\u00a0do?');
  if (b.offsetWidth > el.clientWidth - 96) b.style.whiteSpace = '';
}
function askType() {
  if (innerWidth < 1000) return window.HTMLDialogElement ? openWhich() : takeOff();
  replay(types, 'asked'); // on a computer the types are already there: they step forward
  question(typesL);
  typesL.focus({ preventScroll: true }); // the question and not the first answer: a second Enter must not choose for them
}

// The words of the cover leave and come back step by step. With an animation of the browser, Safari moved the phoenix out of its place meanwhile
let said = 1, saying = 0;
function sayCover(to, ms = calm ? 0 : 220) {
  const id = ++saying, from = said, t0 = performance.now();
  const step = t => {
    if (id !== saying) return;
    const p = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1;
    $('.hero-copy').style.setProperty('--said', (said = from + (to - from) * p).toFixed(3));
    if (p < 1) requestAnimationFrame(step);
  };
  step(t0);
}

// On phones and tablets the contact bar grows into the question, under the phoenix
let which = null, asking = false, bare = false, leftAt = -1e4; // bare: there is no bar for now. leftAt: when the keyboard was last sent away
// After a modal window Safari measures the keyboard wrong and pushes the page too far the next time a name is typed. On iPhones and iPads the question is a window of the page, and what is behind is put to rest by hand
const apple = CSS.supports('-webkit-touch-callout', 'none');
const rest = on => { for (const el of document.body.children) if (el !== which) el.inert = on; };
function openWhich() {
  if (asking || (which && which.open)) return;
  if (!which) {
    which = document.createElement('dialog');
    which.className = 'which';
    which.setAttribute('aria-labelledby', 'which-q');
    which.addEventListener('cancel', e => { e.preventDefault(); shutWhich(); });
    which.addEventListener('click', e => {
      const c = e.target.closest('[data-type]');
      if (c && asking) { c.setAttribute('aria-pressed', 'true'); setTimeout(answerWhich, 90, +c.dataset.type); } else if (e.target.closest('.which-x')) shutWhich();
    });
    which.addEventListener('close', () => { if (apple) rest(false); shutWhich(); }); // Android may close it by itself with its back gesture
    if (apple) { which.setAttribute('aria-modal', 'true'); which.addEventListener('keydown', e => { if (e.key === 'Escape') shutWhich(); }); }
    for (const k of ['pointerdown', 'wheel']) which.addEventListener(k, e => { if (e.target === which) shutWhich(); }, { passive: true }); // a touch anywhere else, or a swipe, takes it away
    document.body.append(which);
  }
  const l = state.lang, thrift = navigator.connection?.saveData;
  which.innerHTML = `<div class="which-in"><p id="which-q" tabindex="-1" autofocus></p><button type="button" class="which-x" aria-label="${l === 'es' ? 'Cerrar' : 'Close'}">${icon('plus')}</button>
    <div class="which-all">${INDUSTRIES.map((x, i) => `<button type="button" class="t-${x.id}" data-type="${i}" aria-pressed="false" style="--i:${i}"><i>${thrift ? '' : `<img alt="" decoding="async" src="${develop(x.photo)}">`}</i><span>${x.label[l]}</span></button>`).join('')}</div></div>`;
  asking = true;
  const typed = touch && performance.now() - leftAt < 500;
  if (typed) { bare = true; syncDock(); } // after the keyboard there is no bar yet: it comes back as the question
  setTimeout(() => {
    if (!asking) return;
    which.style.setProperty('--at', `${Math.round(opening ? opening.at() : scrollY)}px`);
    which.style.setProperty('--tall', `${innerHeight}px`);
    if (apple) { which.show(); rest(true); } else which.showModal();
    question($('#which-q'));
    void which.offsetWidth;
    which.classList.add('in');
    setTimeout(() => { bare = false; syncDock(); }, 400);
  }, typed ? 200 : 0);
  sayCover(0);
}
function shutWhich(flying) {
  if (!asking) return;
  asking = bare = false;
  syncDock();
  which.classList.remove('in');
  setTimeout(() => { if (!asking) which.close(); }, calm ? 0 : 420);
  if (flying) setTimeout(() => { if (!asking) sayCover(1); }, calm ? 0 : 1500); else sayCover(1); // by then the scroll has taken the words away
}
function answerWhich(i) {
  if (!asking) return;
  chooseType(i);
  centerType(i);
  shutWhich(true);
  setTimeout(takeOff, calm ? 0 : 260); // when the question is the bar again: with the page already moving they would not meet
}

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
  settleTypes();
  paintDemo();
  if (opening) opening.refit(); else homeChips(); // the headline can take another line: the phoenix keeps to the space it leaves
  keepType();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('[data-home]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });

/* ---------- Contact card: iPhone opens it directly, other devices download it ---------- */

if (!/iPhone|iPad|iPod/.test(navigator.userAgent)) $$('[data-vcf]').forEach(a => a.setAttribute('download', 'Fenix-Solutions.vcf'));

/* ---------- Dock: out of the way while typing and next to the final button ---------- */

const dock = $('#dock');
let typing = false;
let closing = false;
const syncDock = () => { dock.classList.toggle('off', typing || closing || bare); $('.hem-foot').classList.toggle('off', typing || closing); };
const touch = matchMedia('(pointer: coarse)').matches;
for (const field of [biz, trade]) {
  field.addEventListener('focus', () => { typing = true; syncDock(); if (touch) opening?.freeze(true); });
  field.addEventListener('blur', () => { typing = false; leftAt = performance.now(); syncDock(); if (touch) opening?.freeze(false); });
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
  if (types.parentNode !== home) { home.insertBefore(types, wide ? $('.hero-cta') : above ? null : home.firstChild); keepType(); }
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
  const active = Math.min(2, Math.floor(p + 0.45)); // the words change when the new card covers half of the one before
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
    s.classList.toggle('under', depth > 0 && (1 - depth) * vh * 1.1 < 84); // the next card is about to cover it
  });
  caps.forEach((c, i) => {
    c.classList.toggle('on', i === active);
    c.style.setProperty('--f', clamp(i ? p - i + 0.45 : 0.28 + p * 1.31).toFixed(3));
  });
}
const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

if (!calm) {
  root.classList.add('live');
  wakeMark();
  opening = openFilm({ onLayout: homeChips, onFirst: lightUp, onFull: stock, onLand: on => { paintTypes(); if (on) { landed = true; hang(); teach(); } } });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $('#top').addEventListener('pointermove', e => { look = [(e.clientX / innerWidth - 0.72) * 13, (0.5 - e.clientY / innerHeight) * 7]; queue(); }, { passive: true });
  }
}

/* ---------- Start. Links like /?for=Rivera+Roofing&type=contractor, or /?for=Iron+Gym&type=other&trade=Gym, open already personalised ---------- */

const type = INDUSTRIES.findIndex(x => x.id === query.get('type'));
if (type >= 0) { state.ind = type; state.touched = true; }
const preset = query.get('for');
if (preset) { biz.value = preset.slice(0, 28); state.name = biz.value.trim(); }
if (state.name && !state.touched) state.ind = GENERAL;
trade.value = (query.get('trade') || '').slice(0, 30); state.trade = clean(trade.value);
if (state.lang === 'es') document.title = TITLES.es;
if (!opening) { homeChips(); addEventListener('resize', () => homeChips(), { passive: true }); }
paintDemo();
keepType();
queue();
document.fonts?.ready.then(() => { fitName(); keepType(); });
