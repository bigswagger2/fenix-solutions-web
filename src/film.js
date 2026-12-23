// The opening, moved by the scroll. The phoenix opens its wings, the ivory one catches fire too, and it leaves through the top while a line of fire climbs behind it and draws the phone.
import { openLine, point, BOX, HALF } from './line.js';
// Everything goes up, like the page under the finger. Three pieces: the bird (41 pictures of a film), the 24-frame loop that keeps it alive while it rests (i00 to i23)
// and the line of fire, which is drawn in line.js, so it moves without steps however slow the thumb goes.
const LOOP = 24;
const BREATH = 4600;
// The film is a square, 1600 px of the still wide. Each picture is cut to the bird, in squares of a 120 x 120 grid:
// [frame of the film, x, y, width, height, how far down the wings reach, how far down the tail does].
const FLIGHT = [[5,25,24,65,78,48,75],[8,24,22,67,82,50,79],[11,22,21,68,85,49,81],[14,20,20,68,88,51,83],[16,19,20,68,90,48,83],[18,18,18,67,93,51,88],[20,17,16,68,96,52,90],[22,17,13,69,101,54,94],[24,17,11,68,104,55,89],[26,18,9,66,109,59,87],[29,17,8,68,112,58,95],[31,17,8,71,112,58,88],[33,19,8,71,110,58,90],[35,18,10,77,110,57,89],[37,14,10,85,106,58,90],[38,12,10,89,107,58,90],[39,10,10,94,108,59,91],[40,8,10,98,109,60,91],[41,6,10,102,104,60,92],[42,4,18,106,97,53,85],[43,3,18,110,98,53,85],[44,1,18,114,99,54,86],[45,0,18,117,96,54,86],[46,0,25,119,90,48,80],[47,0,25,120,91,48,80],[48,0,29,120,79,45,77],[49,0,29,120,79,45,77],[50,0,28,120,82,47,78],[51,0,28,120,82,47,78],[52,0,27,120,83,49,81],[53,1,26,119,85,52,80],[54,2,26,118,86,54,80],[55,4,25,116,88,56,81],[56,6,25,114,88,58,80],[57,8,24,112,89,60,81],[58,9,24,110,90,61,81],[59,10,23,108,88,63,81],[60,12,23,104,89,64,81],[62,13,22,99,92,65,81],[64,14,22,95,89,64,80],[66,19,21,88,87,62,82]];
const LAST = 66;                        // the last frame
const SIDE_PX = 1600;
const STILL = [244, -144, 1080, 1920];  // where the still goes in that square,
const BAND = [244, 202, 1080, 1228];    // and where the loop goes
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
  cv.width = cv.height = SIDE_PX;
  ev.className = 'edge'; ev.setAttribute('aria-hidden', 'true');
  const bird = [], loop = [], waiting = new Set();
  let geo = {}, cur = 0, goal = 0, frozen = null, held = 0, ride = 0;
  let LIT = .24; // when the fire starts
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
    cx.clearRect(0, 0, SIDE_PX, SIDE_PX);
    if (alpha <= 0) return;
    cx.globalAlpha = alpha;
    if (!i) cx.drawImage(still, ...STILL);
    else { const u = SIDE_PX / 120, [, x, y, w, h] = FLIGHT[i - 1]; cx.drawImage(bird[i], x * u, y * u, w * u, h * u); }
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
  // px is the size of a pixel of the film (1440 wide) on the screen when the bird is at size 1.
  function climb() {
    const px = .72325 * geo.unit, seat = stage.getBoundingClientRect(), mid = seat.left + seat.width / 2;
    const room = geo.wide ? Math.min(2 * (innerWidth - mid) - 16, seat.width * 1.36) : innerWidth * 1.04;
    geo.far = Math.min(geo.s, room / (1440 * px)); geo.tuck = 1;
    const from = geo.vh / 2 + geo.cy + geo.y - 10.4 * geo.unit * geo.s, room4 = ([f, , y]) => from - (from - (720 - 12 * y) * px * size(f / LAST) - 24) / rise(f / LAST);
    // while the wings open, as high as it can without any feather leaving the screen; then with the head near the top; and at the end away
    const high = Math.min(from - 6, Math.max(...FLIGHT.filter(([f]) => f <= 40).map(room4))), open = Math.min(high - 6, geo.wide ? 400 * px * geo.far + 40 : HEAD * px * geo.far + 18);
    geo.path = [from, from - high, high - open, geo.wide ? open + 580 * px * geo.far * .85 + 12 : HEAD * px * geo.far];
    // on a short screen the raised wings would touch the edge: the bird is a little smaller while they pass
    geo.tuck = Math.min(1, ...FLIGHT.filter(([f]) => f > 22 && f < 36).map(([f, , y]) => (height(f / LAST) - 12) / ((720 - 12 * y) * px * size(f / LAST))));
    // the fire starts as soon as it can without touching the bird: a little later where the bird is large beside the phone, as on tablets
    const down = v => geo.vh / 2 + geo.cy + v * geo.unit;
    for (LIT = .24; LIT < .4; LIT += .02) if (FLIGHT.every(([f, , y, , , t, e]) => {
      const q = f / LAST, run = reach(q * FLY), low = rows => height(q) + (y + rows - 60) * 12 * px * size(q);
      return run <= 0 || (low(t) < down(point(Math.min(run, HALF))[1] - 60) && ((!geo.wide && q > .74) || low(e) < down(706 - 1357 * glass(run))));
    })) break;
  }
  // How it leaves. On a computer, through the top of the window. On a phone the browser paints its own bar there and would cut it with a ruler:
  // it flies away from the eye instead, whole all the time, until it is lost from sight.
  const HEAD = 456; // from the centre of the film to the top of the head, with the wings open
  // First it stays for a moment as large as the screen, with both wings on fire, while the line climbs under it.
  const near = q => 1 / (1 + 3 * clamp((q - .86) / .234) ** 1.5);
  const size = q => (geo.s + (geo.far - geo.s) * soft(q / .76)) * (geo.wide ? 1 - .15 * soft((q - .76) / .24) : near(q)) * (1 - (1 - geo.tuck) * soft(q / .34) * (1 - soft((q - .54) / .22)));
  const rise = q => { const x = clamp(q / .606); return .6 * x + .4 * soft(x); };
  const height = q => { const [y, a, b, c] = geo.path; return y - a * rise(q) - b * soft((q - .56) / .24) - c * (geo.wide ? clamp((q - .72) / .28) ** 1.8 : 1 - near(q)); };
  const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
  const kept = new Map();
  const put = (el, name, value) => { const own = kept.get(el) || kept.set(el, {}).get(el); if (own[name] !== value) { own[name] = value; el.style.setProperty(name, value); } };
  function lay() {
    const q = cur / FLY, big = size(q), h = reach(cur), words = geo.wide ? 1 : 1 - soft(read() / .10);
    put(box, '--fs', big.toFixed(4));
    put(box, '--fy', `${(height(q) - geo.vh / 2 - geo.cy + 10.4 * geo.unit * big).toFixed(1)}px`);
    put(box, 'visibility', (geo.wide ? q < 1 : gone < 1) ? 'visible' : 'hidden');
    put(box, 'opacity', geo.wide ? '1' : (1 - soft(gone)).toFixed(3));
    // the glass lights up behind the line, from the foot to the top
    put(veil, 'transform', `translate3d(0, ${(-101 * glass(h)).toFixed(2)}%, 0)`);
    put(phone, 'visibility', cur > LIT ? 'visible' : 'hidden');
    put(phone, 'opacity', soft((cur - LIT - .01) / .11).toFixed(3)); // little by little: the first flame keeps its whole glow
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
    if (before !== cur || was !== gone || t - drew > 28 || shown < 0) {
      drew = t;
      if (cur < FLY * 1.1 + .03) try { paintBird(t); } catch { cv.remove(); still.style.visibility = ''; } // never a hole: if a drawing fails, the still comes back
      if (burning || lit) { paintLine(t); lit = burning; }
      lay();
    }
    if (cur !== goal || resting || mix || burning || was !== gone) wake();
  }
  function wake() { if (!raf) { if (performance.now() - last > 60) last = performance.now() - 16; raf = requestAnimationFrame(beat); } }

  // Starts quickly, keeps an even pace while the bird flies and slows down as the phone is finished
  const glide = p => (p < .12 ? p * p / .24 : p < .7 ? p - .06 : .79 - (1 - p) ** 2 / .6) / .79;
  function play() {
    if (!geo.on) return phone.scrollIntoView({ block: 'center' });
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

  return {
    play,
    refit: resize,
    // The phone keyboard pushes the page. While a name is being typed the film waits, and afterwards the page goes back to its place.
    freeze(on) {
      if (on) { held = scrollY; frozen = read(); quiet = Infinity; }
      else { frozen = null; quiet = performance.now() + 700; setTimeout(settle, 750); if (Math.abs(scrollY - held) > 2) scrollTo(0, held); }
      wake();
    },
  };
}
