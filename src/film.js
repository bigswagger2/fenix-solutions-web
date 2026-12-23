// The opening, moved by the scroll. The phoenix opens its wings, the ivory one catches fire too, and it leaves through the top while a line of fire climbs behind it and draws the phone.
// Everything goes up, like the page under the finger. Three pieces: the bird (39 pictures of a film), the 24-frame loop that keeps it alive while it rests (i00 to i23)
// and the line, drawn here with a brush of filmed fire (fuego.webp), so it moves without steps however slow the thumb goes.
const LOOP = 24;
const BREATH = 4600;
// The film is a square, 1600 px of the still wide. Each picture is cut to the bird, in squares of a 120 x 120 grid:
// [frame of the film, x, y, width, height, height of the part with the wings, x and width of the tail that hangs below it].
const FLIGHT = [[5,25,24,67,77,55,41,30],[8,24,24,69,78,55,41,30],[11,23,24,72,79,55,41,31],[14,21,23,76,81,56,41,31],[16,19,23,79,82,56,41,31],[18,18,23,82,82,56,40,33],[20,18,22,83,84,58,42,30],[22,17,21,84,86,59,42,30],[23,16,21,86,87,59,42,30],[25,15,19,87,90,62,43,29],[26,15,17,87,93,63,42,30],[28,14,15,87,96,67,40,33],[29,14,13,87,98,67,40,33],[31,15,11,85,101,71,39,35],[32,15,9,84,103,73,40,31],[33,16,9,82,104,73,40,31],[35,13,7,85,108,76,39,32],[36,14,7,83,109,76,39,37],[38,15,6,80,111,86,43,28],[40,15,7,80,111,85,43,28],[41,19,7,75,112,86,47,24],[43,17,8,80,111,71,37,40],[44,16,9,84,111,72,37,35],[45,13,10,90,109,66,39,37],[47,8,15,102,105,62,36,40],[48,5,18,110,102,59,36,44],[49,2,20,116,97,63,44,29],[50,1,21,119,96,62,44,29],[51,0,21,120,97,63,44,29],[52,0,21,120,98,63,44,29],[54,0,28,120,92,56,42,32],[55,0,27,120,92,58,42,33],[56,3,27,117,93,60,41,35],[58,4,25,114,93,66,41,32],[59,4,24,116,96,69,40,39],[61,4,23,112,93,73,46,28],[63,4,22,111,97,78,46,26],[64,11,22,104,98,79,46,22],[66,16,21,94,99,81,50,19]];
const LAST = 66;                        // the last frame
const SIDE_PX = 1600;
const STILL = [244, -144, 1080, 1920];  // where the still goes in that square,
const BAND = [244, 202, 1080, 1228];    // and where the loop goes
const BIRD = FLIGHT.length + 1;         // picture 0 is the still
const FLY = .64;                        // the part of the scroll that the flight takes
// Film units: the phone is 512 wide and 1062 tall, and everything is measured from its centre.
const EDGE = [340, 620];           // half the width and half the height of the canvas of the line
const BRUSH = [120, 520, 36, 50, 8]; // its size, what is inside the edge, what goes ahead of the head, and how many there are
const ARC = 45 * Math.PI, FOOT = 166, FLANK = 882, HALF = 2 * (FOOT + ARC) + FLANK; // from the middle of the foot to the middle of the top

export function openFilm({ onLayout, onAlive, onLand, onFirst, onFull }) {
  const root = document.documentElement;
  const [hero, track, stage, box, copy, phone, veil, rim] = ['#top', '#track', '#stage', '#film', '.hero-copy', '.phone', '.veil', '.rim'].map(s => document.querySelector(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const soft = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const still = box.querySelector('img');
  const sheet = alpha => { const c = document.createElement('canvas'); return [c, c.getContext('2d', { alpha })]; };
  const [cv, cx] = sheet(true); // the bird
  const [ev, ex] = sheet(true);  // the line
  cv.width = cv.height = SIDE_PX;
  ev.className = 'edge'; ev.setAttribute('aria-hidden', 'true');
  const bird = [], loop = [];
  let brush = null;
  let geo = {}, cur = 0, goal = 0, frozen = null, held = 0, ride = 0;
  let LIT = .24; // when the fire starts
  let alive = false, raf = 0, last = 0, drew = 0, mix = 0, trace = 0, born = 0, shown = -1, lit = false;

  /* Pictures: the brush, a coarse flight, the photo of the example, the loop and then the rest. A visitor who is already scrolling gets the flight first.
     Sharp screens and computers take the 1080 px set; the others one that weighs a third less and looks the same on them. */
  const set = innerWidth >= 500 || devicePixelRatio > 2.7 ? 'b/' : 's/';
  const two = i => String(i).padStart(2, '0');
  const fetchPic = name => new Promise(done => {
    const m = new Image();
    m.fetchPriority = 'low';
    m.onload = () => done(m);
    m.onerror = () => done(null);
    m.src = `${box.dataset.dir}${name}.webp?v=${box.dataset.v}`;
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
      if (breathing) { loop[i] = m; if (loop.filter(Boolean).length === LOOP) { alive = true; onAlive(paintLoop); wake(); } } else { bird[i] = m; shown = -1; wake(); }
    }
    if (!--busy) onFull();
  }

  /* The bird */
  const frame = i => (i ? FLIGHT[i - 1][0] : 0);
  function paintBird(t) {
    const f = clamp(cur / FLY) * LAST;
    let i = 0;
    for (let n = 1; n < BIRD; n++) if (bird[n] && Math.abs(frame(n) - f) < Math.abs(frame(i) - f)) i = n;
    if (i === shown && !mix && !trace) return;
    trace = mix; // once the breathing has faded, one last clean picture, or a trace of it would stay
    if (mix < 1 || i !== shown) { draw(i); bird[i + 2 * Math.sign(goal - cur || 1)]?.decode?.().catch(() => {}); }
    shown = i;
    if (mix) paintLoop(cx, t - born, mix, ...BAND);
  }
  function draw(i) {
    cx.globalAlpha = 1;
    cx.clearRect(0, 0, SIDE_PX, SIDE_PX);
    if (!i) { cx.drawImage(still, ...STILL); return even(cx, ...STILL); }
    const u = SIDE_PX / 120, [, x, y, w, h, t, x2, w2] = FLIGHT[i - 1];
    cx.drawImage(bird[i], x * u, y * u, w * u, h * u);
    even(cx, x * u, y * u, w * u, h * u);
    // both sides of the tail stay clear, so the black never covers the fire that climbs there
    cx.clearRect(x * u, (y + t) * u, (x2 - x) * u, (h - t) * u);
    cx.clearRect((x2 + w2) * u, (y + t) * u, (x + w - x2 - w2) * u, (h - t) * u);
  }
  // The black of the pictures is saved a little darker than the page's. This raises it to exactly the same, so no edge can be seen on any screen.
  function even(ctx, ...area) {
    ctx.globalCompositeOperation = 'lighten'; ctx.fillStyle = '#050507';
    ctx.fillRect(...area);
    ctx.globalCompositeOperation = 'source-over';
  }
  function paintLoop(ctx, t, alpha, x, y, w, h) {
    if (!alive) return;
    const p = (Math.max(0, t) / BREATH * LOOP) % LOOP, i = p | 0;
    ctx.globalAlpha = alpha; ctx.drawImage(loop[i], x, y, w, h);
    ctx.globalAlpha = alpha * (p - i); ctx.drawImage(loop[(i + 1) % LOOP], x, y, w, h);
    ctx.globalAlpha = 1;
    even(ctx, x, y, w, h);
  }

  /* The line. h: how far its head has gone along the edge, the same on both sides */
  const edge = new Path2D(`M0 -531H-166A90 90 0 0 0 -256 -441V441A90 90 0 0 0 -166 531H166A90 90 0 0 0 256 441V-441A90 90 0 0 0 166 -531Z`);
  const [spark, sx] = sheet(true);
  spark.width = spark.height = 64;
  const g = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
  [[0, .95, '255,214,130'], [.16, .62, '250,168,62'], [.42, .20, '226,84,24'], [1, 0, '160,40,12']].forEach(([o, a, c]) => g.addColorStop(o, `rgba(${c},${a})`));
  sx.fillStyle = g; sx.fillRect(0, 0, 64, 64);
  // a point of the edge: where it is and how much it is turned
  function point(u) {
    if (u < FOOT) return [u, 531, Math.PI / 2];
    if (u < FOOT + ARC) { const f = (u - FOOT) / 90; return [166 + 90 * Math.sin(f), 441 + 90 * Math.cos(f), Math.PI / 2 - f]; }
    if (u < FOOT + ARC + FLANK) return [256, 441 - (u - FOOT - ARC), 0];
    if (u < HALF - FOOT) { const f = (u - FOOT - ARC - FLANK) / 90; return [166 + 90 * Math.cos(f), -441 - 90 * Math.sin(f), -f]; }
    return [HALF - u, -531, -Math.PI / 2];
  }
  // what the brush covers: whole on the straight parts, in narrow wedges on the corners
  const parts = [[0, FOOT], [FOOT, FOOT + ARC, 1], [FOOT + ARC, FOOT + ARC + FLANK], [FOOT + ARC + FLANK, HALF - FOOT, 1], [HALF - FOOT, HALF]];
  function stroke(k, side, n, h, alpha) {
    const [w, tall, inside, ahead] = BRUSH, top = h + ahead;
    const lay = (mid, from, to) => {
      const [x, y, turn] = point(mid), c = Math.cos(turn), s = Math.sin(turn);
      from = Math.max(from, top - tall); to = Math.min(to, top);
      if (to <= from) return;
      ex.setTransform(k * side * c, k * s, -k * side * s, k * c, k * (EDGE[0] + side * x), k * (EDGE[1] + y));
      ex.drawImage(brush, n * w, top - to, w, to - from, -inside, mid - to, w, to - from);
    };
    ex.globalAlpha = alpha;
    for (const [from, to, bend] of parts) {
      const a = Math.max(from, h + ahead - tall), b = Math.min(to, h + ahead);
      if (b <= a) continue;
      if (!bend) {
        const [x0, y0, x1, y1] = from === 0 ? [0, 491, FOOT, 620] : to === HALF ? [0, -620, FOOT, -491] : [216, -441, 340, 441];
        ex.save();
        ex.setTransform(k * side, 0, 0, k, k * EDGE[0], k * EDGE[1]);
        ex.beginPath(); ex.rect(x0, y0, x1 - x0, y1 - y0); ex.clip();
        lay((from + to) / 2, a - 9, b + 9);
        ex.restore();
        continue;
      }
      const step = ARC / 10, low = from === FOOT, last = Math.min(9, Math.floor((b - from) / step)), wing = (f, r) => (low ? [166 + r * Math.sin(f), 441 + r * Math.cos(f)] : [166 + r * Math.cos(f), -441 - r * Math.sin(f)]);
      for (let i = Math.floor((a - from) / step); i <= last; i++) {
        const q = from + step * i, f = (q - from) / 90;
        ex.save();
        ex.setTransform(k * side, 0, 0, k, k * EDGE[0], k * EDGE[1]);
        ex.beginPath(); ex.moveTo(...wing(f, 40)); ex.lineTo(...wing(f, 190)); ex.lineTo(...wing(f + step / 90, 190)); ex.lineTo(...wing(f + step / 90, 40)); ex.clip();
        lay(q + step / 2, q - 9, q + step + 9);
        ex.restore();
      }
    }
  }
  const embers = Array.from({ length: 26 }, (_, i) => { const r = n => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); }; return { side: i % 2 ? 1 : -1, born: r(12.9) * .96, size: .45 + .55 * r(78.2), sway: r(37.7) * 2 - 1, life: 190 + 340 * r(4.1) }; });
  function paintLine(t) {
    const k = ev.width / (2 * EDGE[0]), h = reach(cur), cool = clamp((cur - CLOSED) / (.97 - CLOSED));
    ex.setTransform(1, 0, 0, 1, 0, 0); ex.clearRect(0, 0, ev.width, ev.height);
    if (h <= 0 || cool >= 1) return;
    const y = point(Math.min(h, HALF))[1], ends = 1 - soft(cool), run = Math.min(h, HALF);
    // the line itself: hot near its head, dark red further back
    const heat = ex.createLinearGradient(0, y, 0, y + 560);
    heat.addColorStop(0, 'rgb(238,122,34)'); heat.addColorStop(.3, 'rgb(205,72,20)'); heat.addColorStop(1, 'rgb(158,42,13)');
    ex.strokeStyle = heat;
    const long = h - 14; // it ends a little behind the tip of the flame, with a round end
    if (long < HALF) { ex.setLineDash([2 * Math.max(0, long), HALF * 4]); ex.lineDashOffset = Math.max(0, long) - HALF; }
    ex.lineCap = 'round';
    ex.setTransform(k, 0, 0, k, k * EDGE[0], k * EDGE[1]);
    if (long > 0) for (const [w, a] of [[34, .05], [20, .07], [10, .13], [4.6, .92]]) { ex.lineWidth = w; ex.globalAlpha = a * ends; ex.stroke(edge); }
    ex.setLineDash([]);
    ex.globalCompositeOperation = 'lighter'; // light adds up: the pieces of the brush join without seams
    if (brush) for (const side of [1, -1]) { // both sides start as one flame, then each burns its own way, and at the top they are one again
      const v = h / 58 + t / 130 + (side > 0 ? 0 : 8 * soft((h - 480) / 940)), n = Math.floor(v), f = v - n, fade = .74 * ends * soft(h / 120);
      stroke(k, side, n % BRUSH[4], h, fade * (1 - f)); stroke(k, side, (n + 1) % BRUSH[4], h, fade * f);
    }
    // the light of the two heads, which meet at the top, and the sparks they leave
    const dot = (x, y, w, tall, a) => { ex.globalAlpha = a; ex.drawImage(spark, x - w, y - tall, w * 2, tall * 2); };
    ex.setTransform(k, 0, 0, k, k * EDGE[0], k * EDGE[1]);
    const head = h < HALF ? 1 : clamp(1 - (h - HALF) / 260);
    if (head) { const p = point(run), near = soft(1 - Math.abs(p[0]) / 150), start = 1 - soft(h / 200); for (const side of [1, -1]) { dot(side * p[0], p[1], 92 + 60 * near, 92, .34 * head); if (start) dot(side * p[0], p[1], 16 + 40 * start, 12 + 10 * start, start * soft((cur - LIT) / .02)); } }
    for (const e of embers) {
      const from = e.born * HALF, q = (h - from) / e.life;
      if (q <= 0 || q >= 1) continue;
      const p = point(from), r = 3 + 3.4 * e.size;
      dot(e.side * p[0] + e.sway * 48 * q + 7 * Math.sin(q * 9 + from), p[1] - (70 + 190 * e.size) * q, r, r * (1.5 + e.size), (1 - q) ** 1.3 * e.size * ends);
    }
    ex.globalCompositeOperation = 'source-over';
  }
  const CLOSED = .76;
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
    const k = geo.unit * Math.min(2, devicePixelRatio), w = Math.round(2 * EDGE[0] * k);
    if (ev.width !== w) { ev.width = w; ev.height = Math.round(2 * EDGE[1] * k); }
    onLayout(geo);
  }
  // The climb. Heights are those of the centre of the film on the screen, and they only go up: the bird opens its wings, crosses the screen from side to side with both on fire, and leaves.
  // px is the size of a pixel of the film (1440 wide) on the screen when the bird is at size 1.
  function climb() {
    const px = .72325 * geo.unit, seat = stage.getBoundingClientRect(), mid = seat.left + seat.width / 2;
    const room = geo.wide ? Math.min(2 * (innerWidth - mid) - 16, seat.width * 1.36) : innerWidth * 1.04;
    geo.far = Math.min(geo.s, room / (1436 * px));
    const from = geo.vh / 2 + geo.cy + geo.y - 10.4 * geo.unit * geo.s, high = Math.min(from - 6, 624 * px * size(.606) + 16), open = Math.min(high - 6, 361 * px * geo.far + 40);
    geo.path = [from, from - high, high - open, open + 690 * px * geo.far * .85 + 12];
    // the fire starts as soon as it can without touching the bird: a little later where the bird is large beside the phone, as on tablets
    const down = v => geo.vh / 2 + geo.cy + v * geo.unit;
    for (LIT = .24; LIT < .4; LIT += .02) if (FLIGHT.every(([f, , y, , h, t]) => {
      const q = f / LAST, run = reach(q * FLY), low = rows => height(q) + (y + rows - 60) * 12 * px * size(q);
      return run <= 0 || (low(t) < down(point(Math.min(run, HALF))[1] - 60) && low(h) < down(1380 * (.785 - 1.01 * clamp((run - 235) / 1060)) - 531));
    })) break;
  }
  const size = q => (geo.s + (geo.far - geo.s) * soft(q / .76)) * (1 - .15 * soft((q - .76) / .24));
  const height = q => { const [y, a, b, c] = geo.path, x = clamp(q / .606); return y - a * (.6 * x + .4 * soft(x)) - b * soft((q - .56) / .24) - c * clamp((q - .72) / .28) ** 1.8; };
  const read = () => frozen ?? (geo.on ? clamp((scrollY - geo.at) / geo.len) : 0);
  const kept = new Map();
  const put = (el, name, value) => { const own = kept.get(el) || kept.set(el, {}).get(el); if (own[name] !== value) { own[name] = value; el.style.setProperty(name, value); } };
  function lay() {
    const q = clamp(cur / FLY), big = size(q), h = reach(cur), words = geo.wide ? 1 : 1 - soft(read() / .10);
    put(box, '--fs', big.toFixed(4));
    put(box, '--fy', `${(height(q) - geo.vh / 2 - geo.cy + 10.4 * geo.unit * big).toFixed(1)}px`);
    put(box, 'visibility', q < 1 ? 'visible' : 'hidden');
    // the glass lights up behind the line, from the foot to the top
    put(veil, 'transform', `translate3d(0, ${(-101 * clamp((h - 235) / 1060)).toFixed(2)}%, 0)`);
    put(phone, 'visibility', cur > LIT ? 'visible' : 'hidden');
    put(phone, 'opacity', soft((cur - LIT - .01) / .11).toFixed(3)); // little by little: the first flame keeps its whole glow
    put(rim, 'opacity', soft((cur - .80) / .13).toFixed(3));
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
    mix = resting ? 1 : Math.max(0, mix - dt / 240);
    if (before !== cur || t - drew > 28 || shown < 0) {
      drew = t;
      if (cur < FLY + .03) try { paintBird(t); } catch { cv.remove(); still.style.visibility = ''; } // never a hole: if a drawing fails, the still comes back
      if (burning || lit) { paintLine(t); lit = burning; }
      lay();
    }
    if (cur !== goal || resting || mix || burning) wake();
  }
  function wake() { if (!raf) { if (performance.now() - last > 60) last = performance.now() - 16; raf = requestAnimationFrame(beat); } }

  // Starts quickly, keeps an even pace while the bird flies and slows down as the phone is finished
  const glide = p => (p < .12 ? p * p / .24 : p < .7 ? p - .06 : .79 - (1 - p) ** 2 / .6) / .79;
  function play() {
    if (!geo.on) return phone.scrollIntoView({ block: 'center' });
    const from = scrollY, to = geo.at + geo.len * .94, t0 = performance.now(), id = ++ride;
    const go = t => {
      if (id !== ride) return;
      const p = clamp((t - t0) / 3200);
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
    bird[0] = still;
    draw(0);
    box.append(cv);
    still.style.visibility = 'hidden';
    fetchPic('fuego').then(m => { brush = m; });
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
