// The opening: a film of the phoenix turning into the phone, moved by the scroll.
// 72 frames for the change (f00 to f71), plus a 24-frame loop (i00 to i23) that keeps the phoenix alive at rest.
// Both start on the same picture. To use another film, replace the pictures in assets/fenix/ and keep the names.
const FILM = 72;
const LOOP = 24;
const BREATH = 4600;
const BAND = [346 / 1920, 1228 / 1920];

export function openFilm({ onLayout, onAlive }) {
  const root = document.documentElement;
  const [hero, track, stage, box, copy] = ['#top', '#track', '#stage', '#film', '.hero-copy'].map(s => document.querySelector(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const soft = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const still = box.querySelector('img');
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d', { alpha: false });
  const film = [];
  const loop = [];
  let geo = {}, cur = 0, goal = 0, seen = -1, frozen = null, held = 0, ride = 0, busy = false;
  let alive = false, breath = 0, mix = 0, born = 0, before = 0;

  /* Pictures: a coarse film first, then the loop, then the rest. A visitor who is already scrolling gets the film first. */
  const order = [];
  for (const step of [6, 2, 1]) for (let i = step === 6 ? 6 : 0; i < FILM; i += step) if (i && !order.includes(i)) order.push(i);
  order.splice(4, 0, ...order.splice(order.indexOf(FILM - 1), 1));
  const beats = Array.from({ length: LOOP }, (_, i) => i);
  const fetchPic = name => new Promise(done => {
    const m = new Image();
    m.fetchPriority = 'low';
    m.onload = () => done(m);
    m.onerror = () => done(null);
    m.src = `${box.dataset.dir}${name}.webp?v=${box.dataset.v}`;
  });
  const again = new Set();
  const two = i => String(i).padStart(2, '0');
  async function worker() {
    while (order.length || beats.length) {
      const breathing = beats.length && (!order.length || (order.length <= FILM - 13 && goal === 0));
      const i = (breathing ? beats : order).shift();
      const name = (breathing ? 'i' : 'f') + two(i);
      const m = await fetchPic(name);
      if (!m) { if (!again.has(name)) { again.add(name); (breathing ? beats : order).push(i); } continue; } // one more try on a shaky connection
      if (breathing) { loop[i] = m; if (loop.filter(Boolean).length === LOOP) { alive = true; rest(); onAlive(paintLoop); } } else { film[i] = m; if (cur > 0) paint(true); }
    }
  }

  /* Drawing */
  function paint(force) {
    let i = Math.round(cur * (FILM - 1));
    for (let d = 1; !film[i] && d < FILM; d++) i = film[i - d] ? i - d : film[i + d] ? i + d : i;
    const m = film[i];
    if (!m || (i === seen && !force)) return;
    seen = i;
    if (cv.width !== m.naturalWidth) { cv.width = m.naturalWidth; cv.height = m.naturalHeight; }
    cx.drawImage(m, 0, 0);
    film[i + Math.sign(goal - cur) * 2]?.decode?.().catch(() => {});
  }
  function paintLoop(ctx, t, alpha, x, y, w, h) {
    const p = (t / BREATH * LOOP) % LOOP, i = p | 0;
    ctx.globalAlpha = alpha; ctx.drawImage(loop[i], x, y, w, h);
    ctx.globalAlpha = alpha * (p - i); ctx.drawImage(loop[(i + 1) % LOOP], x, y, w, h);
    ctx.globalAlpha = 1;
  }
  function rest() {
    if (!alive || breath || cur > .002 || scrollY > innerHeight * 3) return;
    born = before = performance.now(); mix = 1; breath = requestAnimationFrame(breathe);
  }
  function breathe(t) {
    breath = 0;
    if (scrollY > innerHeight * 3) return;
    const moving = cur > .002 || goal > .002;
    if (moving) { mix = Math.max(0, mix - (t - before) / 240); paint(true); }
    before = t;
    if (mix > 0) { paintLoop(cx, t - born, mix, 0, BAND[0] * cv.height, cv.width, BAND[1] * cv.height); breath = requestAnimationFrame(breathe); }
  }

  /* Layout: sizes are read here, never while scrolling */
  function measure() {
    hero.classList.toggle('play', innerHeight >= 480 || innerWidth >= 1000);
    geo = fit();
    geo.at = hero.offsetTop;
    geo.len = Math.max(1, track.offsetHeight - stage.offsetHeight);
    geo.on = hero.classList.contains('play');
    onLayout(geo);
  }
  const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
  function lay() {
    const k = soft(cur / .5), lit = soft((cur - .91) / .08), words = geo.wide ? 1 : 1 - soft(read() / .10);
    const put = (el, o) => { for (const n in o) el.style.setProperty(n, o[n]); };
    put(stage, {
      '--fs': (geo.s + (1 - geo.s) * k).toFixed(4),
      '--fy': `${(geo.y * (1 - k)).toFixed(1)}px`,
      '--on': lit.toFixed(3),
      '--lit': soft((cur - .94) / .06).toFixed(3),
      '--vis': lit > 0 ? 'visible' : 'hidden',
    });
    put(copy, { '--copy': words.toFixed(3), '--touch': words < .3 ? 'none' : 'auto', '--words': words < .01 ? 'hidden' : 'visible' });
    stage.classList.toggle('on', cur > .97);
    // One flame button at a time: until the app has been seen it is "See my app", afterwards it is the call to action.
    root.classList.toggle('rest', geo.on && cur < .93);
    root.classList.toggle('past', scrollY > geo.at + geo.len + geo.vh * .35);
  }
  function tick() {
    busy = false;
    goal = clamp((read() - .01) / .85);
    const d = goal - cur;
    cur = Math.abs(d) < .0008 ? goal : cur + d * .2;
    if (!breath) paint();
    lay();
    rest();
    if (cur !== goal) wake();
  }
  function wake() { if (!busy) { busy = true; requestAnimationFrame(tick); } }

  function play() {
    if (!geo.on) return document.querySelector('.phone').scrollIntoView({ block: 'center' });
    const from = scrollY, to = geo.at + geo.len * .93, t0 = performance.now(), id = ++ride;
    const go = t => {
      if (id !== ride) return;
      const p = clamp((t - t0) / 2900);
      scrollTo(0, from + (to - from) * soft(p));
      if (p < 1) requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  }

  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width || innerWidth >= 1000) { width = innerWidth; measure(); } wake(); }, { passive: true });
  addEventListener('scroll', wake, { passive: true });
  for (const e of ['wheel', 'touchstart']) addEventListener(e, () => ride++, { passive: true });

  const start = () => {
    film[0] = still;
    paint(true);
    box.append(cv);
    measure(); lay(); wake();
    for (let i = 0; i < 6; i++) worker();
  };
  if (still.complete && still.naturalWidth) start(); else still.addEventListener('load', start, { once: true });
  measure(); lay();
  document.fonts?.ready.then(() => { measure(); lay(); });

  return {
    play,
    get geo() { return geo; },
    // The phone keyboard pushes the page. While a name is being typed the film waits, and afterwards the page goes back to its place.
    freeze(on) {
      if (on) { held = scrollY; frozen = read(); }
      else { frozen = null; if (Math.abs(scrollY - held) > 2) scrollTo(0, held); }
      wake();
    },
  };
}
