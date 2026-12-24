// The opening, moved by the scroll. The white phoenix opens its wings, the black one catches fire too, and it leaves through the top while a line of fire climbs behind it and draws the phone.
import { openLine, point, BOX, HALF } from './line.js';
// Everything goes up, like the page under the finger. Three pieces: the bird (50 pictures of a film), the 24-frame loop that keeps it alive while it rests (i00 to i23)
// and the line of fire, which is drawn in line.js, so it moves without steps however slow the thumb goes.
const LOOP = 24;
const BREATH = 4600;
// The film is a square of 1440 px. Each picture is cut to the bird, in squares of a 120 x 120 grid, 12 px each:
// [when it is seen, x, y, width, height, how far down the wings reach, how far down the tail does].
const FLIGHT = [[2.0,31,27,55,65,40,64],[4.0,31,26,55,66,40,66],[6.0,31,25,56,68,42,68],[8.0,30,24,57,70,43,70],[10.0,29,23,59,72,43,72],[12.0,29,22,59,74,43,74],[14.0,29,21,59,77,43,76],[15.0,28,20,61,78,44,78],[16.0,28,19,61,80,45,79],[17.0,28,19,61,81,45,80],[18.0,28,18,60,83,46,81],[19.0,28,18,60,83,46,82],[20.0,27,17,61,85,47,83],[21.0,27,16,61,87,48,84],[23.0,27,15,61,90,47,87],[25.0,26,14,62,92,50,88],[26.8,25,13,62,95,55,89],[28.4,24,12,63,96,51,91],[29.9,24,11,63,97,52,92],[32.0,25,11,57,97,52,91],[33.5,25,12,57,96,51,89],[34.2,25,13,57,90,50,88],[34.9,25,14,59,90,47,87],[35.6,23,15,65,87,47,84],[36.4,22,17,69,85,46,82],[37.1,19,19,75,83,44,79],[38.0,16,22,82,80,43,76],[38.7,14,25,87,77,40,73],[39.4,13,27,90,76,39,70],[40.3,11,30,94,71,37,67],[41.2,10,33,98,67,34,64],[42.3,9,35,100,65,33,62],[43.5,7,35,104,65,34,62],[44.8,6.95,34,106,65,35,62],[46.0,6.8,34,107,65,36,62],[47.3,6.57,33,107,66,38,64],[48.5,6.27,33,107,67,40,64],[49.8,6.93,32,106,67,42,65],[51.0,7.56,32,106,67,44,65],[52.3,8.17,31,104,68,46,66],[53.5,9.78,31,101,68,48,67],[54.8,10.4,30,100,69,51,68],[56.0,11.06,30,98,69,52,68],[57.3,12.77,29,95,70,54,69],[58.5,13.54,29,93,71,55,69],[59.8,14.39,29,91,71,56,69],[61.0,16.33,28,87,72,59,71],[62.3,17.33,28,85,72,60,71],[63.5,19.33,28,82,72,61,71],[66.0,21.33,27,77,74,63,72]];
const LAST = 66;                        // the last moment
const [WIDE, TALL] = [1668, 1516];       // the canvas, in px of the still: the part of the film where the bird moves
const CELL = 15.1515, EDGE = [-78.09, -151.76]; // how large a square of the grid is there, and where the first one starts
const STILL = [275, -220, 1080, 1920];  // where the still goes,
const BAND = [275, 126, 1080, 1228];    // and where the loop goes
const MID = 693.6;                      // the row of the film that the heights below speak of,
const WINGS = 1268;                     // and how wide the open wings are in it
const BIRD = FLIGHT.length + 1;         // picture 0 is the still
const FLY = .64;                        // the part of the scroll that the flight takes

export function openFilm({ onLayout, onLand, onFirst, onFull }) {
  const root = document.documentElement;
  const [hero, track, stage, box, copy, phone, veil, rim] = ['#top', '#track', '#stage', '#film', '.hero-copy', '.phone', '.veil', '.rim'].map(s => document.querySelector(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const soft = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const still = box.querySelector('img');
  const sheet = alpha => { const c = document.createElement('canvas'); return [c, c.getContext('2d', { alpha })]; };
  const [cv, cx] = sheet(true); // the bird
  const ev = document.createElement('canvas'); // the line
  cv.width = WIDE; cv.height = TALL;
  ev.className = 'edge'; ev.setAttribute('aria-hidden', 'true');
  const bird = [], loop = [], waiting = new Set();
  let geo = {}, cur = 0, goal = 0, frozen = null, held = 0, ride = 0;
  let LIT = .24; // when the fire starts
  let ask = 0, aside = 0, tight = 1; // the question comes up under the bird, which draws back as much as it needs to
  let alive = false, raf = 0, last = 0, drew = 0, mix = 0, trace = 0, born = 0, shown = -1, lit = false, gone = 0;

  /* Pictures: a coarse flight, the photo of the example, the loop and then the rest. A visitor who is already scrolling gets the flight first.
     Sharp screens and computers take the 1080 px set; the others one that weighs a third less and looks the same on them.
     They come in the format of the photo that is already on the screen: AVIF, or WebP on phones that do not know it. */
  let kind = 'avif', set = innerWidth >= 500 || devicePixelRatio > 2.7 ? 'b/' : 's/';
  const two = i => String(i).padStart(2, '0');
  const fetchPic = name => new Promise(done => {
    const m = new Image();
    m.fetchPriority = 'low';
    m.onload = () => done(m);
    m.onerror = () => done(null);
    m.src = `${box.dataset.dir}${name}.${kind}?v=${box.dataset.v}`;
  });
  const flight = [], beats = Array.from({ length: LOOP }, (_, i) => i), again = new Set();
  for (const step of [5, 2, 1]) for (let i = step; i < BIRD; i += step) if (!flight.includes(i)) flight.push(i);
  const ROUGH = flight.length - Math.floor(FLIGHT.length / 5); // what is left once one picture of every five is on its way
  let first = false, busy = 0;
  async function worker() {
    busy++;
    while (flight.length || beats.length) {
      if (!first && flight.length <= ROUGH) { first = true; onFirst(); }
      const breathing = beats.length && (!flight.length || (flight.length <= ROUGH && goal === 0));
      const i = (breathing ? beats : flight).shift(), name = breathing ? `i${two(i)}` : set + two(i);
      const m = await fetchPic(name);
      if (!m) { if (!again.has(name)) { again.add(name); (breathing ? beats : flight).push(i); } continue; } // one more try on a shaky connection
      if (breathing) { loop[i] = m; if (loop.filter(Boolean).length === LOOP) { alive = true; wake(); } } else { bird[i] = m; shown = -1; if (i < 4) ahead(i); wake(); }
    }
    if (!--busy) onFull();
  }

  // Opens a picture before its turn, without stopping the drawing. Safari draws nothing with a picture it is still opening: until it is ready, the one next to it takes its place
  function ahead(i) {
    if (!i || !bird[i]?.decode || waiting.has(i)) return;
    waiting.add(i);
    bird[i].decode().catch(() => {}).then(() => { waiting.delete(i); wake(); });
  }

  /* The bird */
  const frame = i => (i ? FLIGHT[i - 1][0] : 0);
  function paintBird(t) {
    const f = clamp(cur / FLY) * LAST;
    let i = 0;
    for (let n = 1; n < BIRD; n++) if (bird[n] && !waiting.has(n) && Math.abs(frame(n) - f) < Math.abs(frame(i) - f)) i = n;
    if (i === shown && !mix && !trace) return;
    trace = mix; // once the breathing has faded, one last clean picture, or a trace of it would stay
    if (i !== shown) for (const n of [2, 3]) ahead(i + n * Math.sign(goal - cur || 1));
    draw(i, 1 - mix);
    shown = i;
    if (mix) paintLoop(cx, t - born, mix, ...BAND);
  }
  // The pictures have real transparency: the bird has its own edges and nothing around it
  function draw(i, alpha = 1) {
    cx.clearRect(0, 0, WIDE, TALL);
    if (alpha <= 0) return;
    cx.globalAlpha = alpha;
    if (!i) cx.drawImage(still, ...STILL);
    else { const [, x, y, w, h] = FLIGHT[i - 1]; cx.drawImage(bird[i], EDGE[0] + x * CELL, EDGE[1] + y * CELL, w * CELL, h * CELL); }
    cx.globalAlpha = 1;
  }
  function paintLoop(ctx, t, alpha, x, y, w, h) {
    if (!alive) return;
    const p = (Math.max(0, t) / BREATH * LOOP) % LOOP, i = p | 0;
    ctx.globalCompositeOperation = 'lighter'; // each picture gives its part and together they add up to one, so no edge is seen twice
    ctx.globalAlpha = alpha * (1 - p + i); ctx.drawImage(loop[i], x, y, w, h);
    ctx.globalAlpha = alpha * (p - i); ctx.drawImage(loop[(i + 1) % LOOP], x, y, w, h);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  /* The line. reach: how far its heads have gone along the frame, the same on both sides */
  let line = null;
  const lightLine = () => { if (!line) { line = openLine(ev); seatLine(); } };
  function paintLine(t) {
    lightLine();
    if (cur <= LIT || cur >= .97) line.clear(); else line.paint(reach(cur), soft((cur - CLOSED) / (.97 - CLOSED)), t);
  }
  const CLOSED = .76;
  const glass = h => clamp((h - 235) / 1383); // how much of the glass has lit up: it follows the heads, and its top waits until they meet
  const reach = c => (c < CLOSED ? HALF * clamp((c - LIT) / (CLOSED - LIT)) ** 1.3 : HALF + (c - CLOSED) * 2900);

  /* Layout: sizes are read here, never while scrolling */
  function measure() {
    hero.classList.toggle('play', innerHeight >= 480 || innerWidth >= 1000);
    geo = fit();
    geo.at = hero.offsetTop;
    geo.len = Math.max(1, track.offsetHeight - stage.offsetHeight);
    geo.on = hero.classList.contains('play');
    geo.unit = geo.pw / 512;
    climb();
    seatLine();
    onLayout(geo);
  }
  // The canvas of the line lies on the pixels of the screen, one to one, and the line takes the exact place of the frame
  function seatLine() {
    const dpr = Math.min(3, devicePixelRatio), k = geo.unit * dpr, seat = stage.getBoundingClientRect(), css = getComputedStyle(phone), w = Math.ceil(2 * BOX[0] * k), h = Math.ceil(w * BOX[1] / BOX[0]);
    const mid = [seat.width / 2, geo.vh / 2 + geo.cy], left = Math.round((seat.left + mid[0]) * dpr - w / 2) / dpr - seat.left, top = Math.round(mid[1] * dpr - h / 2) / dpr;
    if (ev.width !== w || ev.height !== h) { ev.width = w; ev.height = h; }
    ev.style.cssText = `width:${w / dpr}px;height:${h / dpr}px;left:${left}px;top:${top}px;transform-origin:${mid[0] - left}px ${mid[1] - top}px`;
    line?.seat((mid[0] - left) * dpr, (mid[1] - top) * dpr, k, parseFloat(css.width) / 2 / geo.unit, parseFloat(css.height) / 2 / geo.unit, parseFloat(getComputedStyle(rim).borderTopWidth) / geo.unit, -mid[1] / geo.unit);
  }
  // The climb. Heights are those of the centre of the film on the screen, and they only go up: the bird opens its wings, crosses the screen from side to side with both on fire, and leaves.
  // px is the size of a pixel of the film on the screen when the bird is at size 1.
  function climb() {
    const px = .82188 * geo.unit, seat = stage.getBoundingClientRect(), mid = seat.left + seat.width / 2;
    const room = geo.wide ? Math.min(2 * (innerWidth - mid) - 16, seat.width * 1.36) : innerWidth * 1.04;
    geo.far = Math.min(geo.s, room / (WINGS * px)); geo.tuck = 1;
    const from = geo.vh / 2 + geo.cy + geo.y - 10.4 * geo.unit * geo.s, room4 = ([f, , y]) => from - (from - (MID - 12 * y) * px * size(f / LAST) - 24) / rise(f / LAST);
    // while the wings open, as high as it can without any feather leaving the screen; then with the head near the top; and at the end away
    const high = Math.min(from - 6, Math.max(...FLIGHT.filter(([f]) => f <= 40).map(room4))), open = Math.min(high - 6, geo.wide ? 352 * px * geo.far + 40 : HEAD * px * geo.far + 18);
    geo.path = [from, from - high, high - open, geo.wide ? open + 510 * px * geo.far * .85 + 12 : HEAD * px * geo.far];
    // on a short screen the raised wings would touch the edge: the bird is a little smaller while they pass
    geo.tuck = Math.min(1, ...FLIGHT.filter(([f]) => f > 22 && f < 36).map(([f, , y]) => (height(f / LAST) - 12) / ((MID - 12 * y) * px * size(f / LAST))));
    // the fire starts as soon as it can without touching the bird: a little later where the bird is large beside the phone, as on tablets
    const down = v => geo.vh / 2 + geo.cy + v * geo.unit;
    for (LIT = .24; LIT < .4; LIT += .02) if (FLIGHT.every(([f, , y, , , t, e]) => {
      const q = f / LAST, run = reach(q * FLY), low = rows => height(q) + ((y + rows) * 12 - MID) * px * size(q);
      return run <= 0 || (low(t) < down(point(Math.min(run, HALF))[1] - 60) && ((!geo.wide && q > .74) || low(e) < down(706 - 1357 * glass(run))));
    })) break;
  }
  // How it leaves. On a computer, through the top of the window. On a phone the browser paints its own bar there and would cut it with a ruler:
  // it flies away from the eye instead, whole all the time, until it is lost from sight.
  const HEAD = 395; // from the centre of the film to the top of the head, with the wings open
  // First it stays for a moment as large as the screen, with both wings on fire, while the line climbs under it.
  const near = q => 1 / (1 + 3 * clamp((q - .86) / .234) ** 1.5);
  const size = q => (geo.s + (geo.far - geo.s) * soft(q / .76)) * (geo.wide ? 1 - .15 * soft((q - .76) / .24) : near(q)) * (1 - (1 - geo.tuck) * soft(q / .34) * (1 - soft((q - .54) / .22)));
  const rise = q => { const x = clamp(q / .606); return .6 * x + .4 * soft(x); };
  const height = q => { const [y, a, b, c] = geo.path; return y - a * rise(q) - b * soft((q - .56) / .24) - c * (geo.wide ? clamp((q - .72) / .28) ** 1.8 : 1 - near(q)); };
  const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
  const kept = new Map();
  const put = (el, name, value) => { const own = kept.get(el) || kept.set(el, {}).get(el); if (own[name] !== value) { own[name] = value; el.style.setProperty(name, value); } };
  function lay() {
    const back = aside * (1 - tight), q = cur / FLY, big = size(q) * (1 - back), h = reach(cur), words = geo.wide ? 1 : 1 - soft(read() / .10);
    put(box, '--fs', big.toFixed(4));
    put(box, '--fy', `${(height(q) - geo.vh / 2 - geo.cy + 10.4 * geo.unit * size(q) - back * geo.tall / 2).toFixed(1)}px`);
    put(box, 'visibility', (geo.wide ? q < 1 : gone < 1) ? 'visible' : 'hidden');
    put(box, 'opacity', geo.wide ? '1' : (1 - soft(gone)).toFixed(3));
    // the glass lights up behind the line, from the foot to the top
    put(veil, 'transform', `translate3d(0, ${(-101 * glass(h)).toFixed(2)}%, 0)`);
    put(phone, 'visibility', !geo.on || cur > LIT ? 'visible' : 'hidden'); // on a phone lying down there is no flight, and the example is there from the start
    put(phone, 'opacity', geo.on ? soft((cur - LIT - .01) / .11).toFixed(3) : '1'); // little by little: the first flame keeps its whole glow
    put(rim, 'opacity', geo.on && !line?.lost() ? soft((cur - CLOSED - .01) / .06).toFixed(3) : '1'); // the frame of the page takes the place of the drawn one, which is the same
    put(stage, '--lit', soft((cur - .80) / .12).toFixed(3));
    put(stage, '--vis', cur > .80 ? 'visible' : 'hidden');
    put(copy, '--copy', words.toFixed(3)); put(copy, '--touch', words < .3 ? 'none' : 'auto'); put(copy, '--words', words < .01 ? 'hidden' : 'visible');
    if (stage.classList.contains('on') !== cur > .88) onLand(stage.classList.toggle('on'));
    // One flame button at a time: until the example has been seen it is "See example", afterwards it is the call to action.
    root.classList.toggle('rest', geo.on && cur < .85);
    root.classList.toggle('past', scrollY > geo.at + geo.len + 8); // the opening starts to leave: the header goes first, so nothing passes under it
  }

  /* One clock for everything. It stops when nothing moves; on its own the fire goes at 30 pictures a second, which looks the same and spares the phone */
  function beat(t) {
    raf = 0;
    const dt = clamp(t - last, 0, 50); last = Math.max(last, t); // on a busy phone the time of a frame can be earlier than the last one
    goal = clamp((read() - .01) / .88);
    const d = goal - cur, before = cur;
    cur = Math.abs(d) < .0006 ? goal : cur + d * (1 - Math.exp(-dt / 75));
    const away = scrollY > innerHeight * 3, resting = alive && cur < .002 && !away, burning = cur > LIT && cur < .97 && !away;
    if (resting && !mix) born = t;
    mix = resting ? 1 : Math.max(0, mix - dt / 130);
    const was = gone; gone = clamp(gone + (!geo.wide && cur > FLY * .985 ? dt : -dt) / 190); // on a phone the far bird goes in its own time: a thumb that stops never leaves it half erased
    const stood = aside; aside = Math.abs(ask - aside) < .002 ? ask : aside + (ask - aside) * (1 - Math.exp(-dt / 110));
    if (before !== cur || was !== gone || stood !== aside || t - drew > 28 || shown < 0) {
      drew = t;
      if (cur < FLY * 1.1 + .03) try { paintBird(t); } catch { cv.remove(); still.style.visibility = ''; } // never a hole: if a drawing fails, the still comes back
      if (burning || lit) { paintLine(t); lit = burning; }
      lay();
    }
    if (cur !== goal || resting || mix || burning || was !== gone || aside !== ask) wake();
  }
  function wake() { if (!raf) { if (performance.now() - last > 60) last = performance.now() - 16; raf = requestAnimationFrame(beat); } }

  // Starts quickly, keeps an even pace while the bird flies and slows down as the phone is finished
  const glide = p => (p < .12 ? p * p / .24 : p < .7 ? p - .06 : .79 - (1 - p) ** 2 / .6) / .79;
  function play() {
    if (!geo.on) return phone.scrollIntoView({ block: 'start', behavior: 'smooth' }); // lying down, the phone of the example is taller than the screen: it is shown from its top
    if (leaving) { next = play; return; } // first the keyboard goes: nobody should miss how it takes off
    const from = scrollY, to = geo.at + geo.len * .94, t0 = performance.now(), id = ++ride;
    const go = t => {
      if (id !== ride) return;
      const p = clamp((t - t0) / 3600);
      scrollTo(0, from + (to - from) * glide(p));
      if (p < 1) requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  }

  // The height of the screen with the bars of the browser in place (100svh), whatever the layout
  const screen = document.createElement('i');
  screen.style.cssText = 'position:absolute;top:0;left:0;width:0;height:var(--vh);visibility:hidden;pointer-events:none';
  stage.append(screen);
  let width = innerWidth, tall = screen.offsetHeight, quiet = 0;
  const resize = () => { width = innerWidth; tall = screen.offsetHeight; measure(); shown = -1; lit = true; wake(); };
  addEventListener('resize', () => { if (innerWidth !== width || innerWidth >= 1000) resize(); else wake(); }, { passive: true });
  // A phone can open the page before those bars are there: the screen gets shorter afterwards, with the same width. Not while typing: a keyboard is not a new screen
  const settle = () => { if (performance.now() >= quiet && Math.abs(screen.offsetHeight - tall) > 2) resize(); };
  new ResizeObserver(settle).observe(screen);
  addEventListener('scroll', wake, { passive: true });
  for (const e of ['wheel', 'touchstart']) addEventListener(e, () => ride++, { passive: true });

  const start = () => {
    if (!/\.avif/.test(still.currentSrc)) { kind = 'webp'; set = 's/'; }
    bird[0] = still;
    // the canvas takes the place of the photo once it has the phoenix drawn, so there is never a moment without it
    still.decode().catch(() => {}).then(() => { shown = -1; paintBird(performance.now()); box.append(cv); still.style.visibility = 'hidden'; });
    setTimeout(lightLine, 700); // ready before it is needed, and after the cover is on the screen
    for (let i = 0; i < 6; i++) worker();
    wake();
  };
  stage.prepend(ev);
  measure(); lay();
  if (still.complete && still.naturalWidth) start(); else still.addEventListener('load', start, { once: true });
  document.fonts?.ready.then(() => { measure(); lay(); wake(); });

  // The phone keyboard pushes the page. While a name is being typed the film waits, and afterwards the page goes back to its place.
  // On iPhones the page ends where the screen does meanwhile, until the keyboard has left. If Safari could push it further, what is pinned to the screen would jump, and the text cursor would be drawn out of its field
  const view = window.visualViewport, pinned = !!view && CSS.supports('-webkit-touch-callout', 'none'), body = document.body.style;
  let leaving = 0, next = null, full = 0;
  const arrive = () => { if (leaving && view.height > full - 60) release(); };
  view?.addEventListener('resize', arrive);
  function release() {
    clearTimeout(leaving); leaving = 0;
    body.height = body.overflow = '';
    frozen = null; quiet = performance.now() + 700; setTimeout(settle, 750);
    if (Math.abs(scrollY - held) > 2) scrollTo(0, held);
    wake();
    const then = next; next = null; then?.();
  }
  return {
    play,
    // edge: where the question starts, or nothing when it is gone. The tip of the wing keeps its place and the tail stays over the question
    draw(edge) {
      if (edge && geo.on) tight = clamp((edge - 14 - (geo.vh / 2 + geo.cy + geo.y - geo.tall / 2)) / geo.tall, .5, 1);
      ask = edge && geo.on ? 1 : 0; wake();
    },
    refit: resize,
    at: () => (frozen === null ? scrollY : held),
    freeze(on) {
      if (on && leaving) { clearTimeout(leaving); leaving = 0; next = null; } // back to the field before the keyboard had gone
      else if (on) {
        held = scrollY; frozen = read(); quiet = Infinity;
        if (pinned && geo.on) { full = view.height; body.height = `${Math.ceil(held + innerHeight)}px`; body.overflow = 'clip'; }
      } else if (body.height && view.height < full - 60) leaving = setTimeout(release, 900);
      else release();
      wake();
    },
  };
}
