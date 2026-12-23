// The line of fire that draws the phone. It is the frame itself: it burns with flames that rise and part like real ones, glows like coal behind them and goes out black, and its edge shines a little later.
// It is painted on the very pixels of the screen with the shape of the frame, so it has no joins, no steps and no edges of its own. Without WebGL a plainer one takes its place.
// Film units: the phone is 522 wide and 1072 tall, and everything is measured from its centre.
export const BOX = [340, 620];                       // half the canvas
const ACROSS = 261.12, DOWN = 535.9, ROUND = 94.72, METAL = 21; // half the phone, its corner and how thick the frame is
const BEND = ROUND - METAL / 2, FOOT = ACROSS - ROUND, ARC = BEND * Math.PI / 2, FLANK = 2 * (DOWN - ROUND);
export const HALF = 2 * (FOOT + ARC) + FLANK;        // along the metal, from the middle of the foot to the middle of the top

// a place of the frame, on its right side: where it is and which way is out
export function point(u) {
  const y = DOWN - ROUND;
  if (u < FOOT) return [u, y + BEND, 0, 1];
  if (u < FOOT + ARC) { const f = (u - FOOT) / BEND; return [FOOT + BEND * Math.sin(f), y + BEND * Math.cos(f), Math.sin(f), Math.cos(f)]; }
  if (u < FOOT + ARC + FLANK) return [FOOT + BEND, y - (u - FOOT - ARC), 1, 0];
  if (u < HALF - FOOT) { const f = (HALF - FOOT - u) / BEND; return [FOOT + BEND * Math.sin(f), -y - BEND * Math.cos(f), Math.sin(f), -Math.cos(f)]; }
  return [Math.max(0, HALF - u), -y - BEND, 0, -1];
}

// The air: a small tile of soft noise that repeats without a seam. x and y are two different clouds; z and w, a wind that turns without piling up anywhere
const SPAN = 256, SEED = 64;
const GRAIN_F = `precision highp float;
uniform sampler2D seed;
float at(vec2 c,float n,vec2 o){return texture2D(seed,(mod(c,n)+o+.5)/${SEED}.).r;}
float cloud(vec2 q,float n,vec2 o){vec2 c=floor(q*n),f=fract(q*n);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(at(c,n,o),at(c+vec2(1,0),n,o),f.x),mix(at(c+vec2(0,1),n,o),at(c+vec2(1,1),n,o),f.x),f.y);}
float sum(vec2 q,vec2 o){return cloud(q,8.,o)*.53+cloud(q,16.,o+vec2(9,3))*.28+cloud(q,32.,o+vec2(21,17))*.19;}
float push(vec2 q){return cloud(q,8.,vec2(31,5))*.70+cloud(q,16.,vec2(12,40))*.30;}
void main(){
  vec2 q=gl_FragCoord.xy/${SPAN}.;const float e=1./${SPAN}.;
  float x=(push(q+vec2(0,e))-push(q-vec2(0,e)))*8.,y=(push(q-vec2(e,0))-push(q+vec2(e,0)))*8.;
  gl_FragColor=vec4(clamp((vec2(sum(q,vec2(0)),sum(q,vec2(37,23)))-.5)*1.7+.5,0.,1.),clamp(vec2(x,y)+.5,0.,1.));
}`;
const FLAT = 'attribute vec3 a;void main(){gl_Position=vec4(a.xy,0.,1.);}';
// Three ribbons follow each side of the frame: the light inside, the metal and the light outside. Only what can be seen is painted, so a modest phone has little to do
const METAL_W = 14, LIGHT = [78, 420, 88];           // half the ribbon of the metal, and how far the light goes: to each side, behind the head and ahead of it
const RIBBON = `attribute vec3 a;uniform vec4 lens;void main(){gl_Position=vec4(a.x*lens.x+lens.y,a.y*lens.z+lens.w,0.,1.);}`;
// The fire lives in two boxes, one on each side, that go along with the heads
const BOXED = `attribute vec3 a;uniform vec4 lens,box;void main(){vec2 p=mix(box.xy,box.zw,a.xy);gl_Position=vec4(a.z*p.x*lens.x+lens.y,p.y*lens.z+lens.w,0.,1.);}`;
// at: the centre of the phone and the pixels of a unit. size: half the phone and the width of its edge of metal
// d: from the middle of the metal to the outside. u: along the frame. s: how far behind the head. w: half of the metal there, a thread at the head and the whole frame a little later
const PLACE = `precision highp float;
uniform float h,on,time;uniform vec3 at,size;uniform sampler2D grain;
const float R=${ROUND.toFixed(3)},B=${BEND.toFixed(3)},W=${(METAL / 2).toFixed(3)},A=${ARC.toFixed(3)};
float d,u,s,back,w,way;                              // way: the same as u, but it grows from the left side to the right one, so that nothing jumps in the middle
vec2 here(){return vec2(gl_FragCoord.x-at.x,at.y-gl_FragCoord.y)/at.z;}
void find(vec2 p){
  vec2 q=abs(p)-size.xy+R;float F=size.x-R,V=size.y-R,H=2.*(F+A+V),x=sqrt(p.x*p.x+30.),low=step(0.,p.y);
  if(min(q.x,q.y)>0.){d=length(q)-B;u=F+B*atan(q.x,q.y);u=mix(H-u,u,low);}
  else if(q.x>q.y){d=q.x-B;u=F+A+V-p.y;}
  else{d=q.y-B;u=mix(H-x,x,low);}
  s=h-u;back=max(s,0.);w=W*(1.-exp(-(back+3.4)/46.))*step(0.,s);
  way=(x>abs(p.x)&&q.y>=q.x&&min(q.x,q.y)<=0.?mix(H-abs(p.x),abs(p.x),low):u)*sign(p.x)/(2.*H);
}`;
// The fire. Each step takes the heat of the step before from a little further down, where the air has brought it from, and cools it; and the burning metal feeds it again
const FINE = 1.4, SIM = [Math.round(2 * BOX[0] / FINE), Math.round(2 * BOX[1] / FINE)], STEP = 1 / 60;
const AIR_F = `${PLACE}
uniform sampler2D fire;uniform float beat,gust;
void main(){
  vec2 p=here();find(p);
  // the wind: broad turns that give each tongue its curve, fine ones that keep it alive, and the pull of the fire itself, which gathers the gas and draws it to a point.
  // gust: a line that runs stirs the air behind it, and its flames open up
  vec4 a=texture2D(grain,vec2(p.x*.0021,p.y*.0012+time*.29)),b=texture2D(grain,vec2(p.x*.0050+.37,p.y*.0021+time*.66));
  float up=step(abs(p.y),size.y-R)*step(size.x-R,abs(p.x));
  vec2 v=vec2((a.z-.5)*(205.+110.*gust)+(b.z-.5)*(110.+40.*gust)+(a.x-.5)*210.*(1.-up)-sign(p.x)*clamp(d,-46.,46.)*(3.4-1.1*gust)*up,(a.w-.5)*150.+(b.w-.5)*150.-380.);
  vec2 q=p-v*beat;
  vec2 c=vec2(q.x/${2 * BOX[0]}.+.5,.5-q.y/${2 * BOX[1]}.),e=vec2(.9/${SIM[0]}.,.5/${SIM[1]}.);
  float t=.5*(texture2D(fire,c+e).r+texture2D(fire,c-e).r); // it spreads a little, so a thread too thin to be a flame goes out by itself
  t-=beat*(1.2+2.2*b.x+3.6*(1.-t)*(1.-t)*(1.-t)+7.*smoothstep(110.,300.,back)); // and what is left behind dies soon
  float lick=texture2D(grain,vec2(way*15.,time*.27)).y,fast=texture2D(grain,vec2(way*50.,time*.62+.3)).x;
  // it is fed with soft edges, wider than what the gas climbs in a step, or each step would leave its mark in the flame
  float wide=2.6+w*.46,feed=exp(-back/130.)*smoothstep(.22,.74,lick*.7+fast*.3+.22*exp(-back/46.))*smoothstep(-6.,10.,s)*exp(-d*d/(2.*wide*wide));
  t=max(t,0.)+on*beat*(27.*feed+30.*exp(-(s*s+d*d)/62.));
  gl_FragColor=vec4(min(t,1.),0.,0.,1.);
}`;
// What is seen of it, with the reds and the golds of the bird. A fine tremor of the air breaks its edges into threads
const FLAME_F = `${PLACE}
uniform sampler2D fire;uniform float roof;
void main(){
  vec2 p=here();
  vec4 g=texture2D(grain,vec2(p.x*.0078,p.y*.0023+time*.76));
  vec2 q=p+vec2(g.z-.5,g.w*.7)*vec2(8.,9.);
  float t=texture2D(fire,vec2(q.x/${2 * BOX[0]}.+.5,.5-q.y/${2 * BOX[1]}.)).r;
  if(t<.012)discard;
  t*=.66+.52*g.x;
  float a=smoothstep(.03,.36,t)*smoothstep(roof,roof+26.,p.y);
  vec3 c=mix(vec3(.880,.270,.080),vec3(.930,.345,.095),smoothstep(.04,.24,t));
  c=mix(c,vec3(.985,.520,.130),smoothstep(.22,.46,t));c=mix(c,vec3(1.,.715,.255),smoothstep(.44,.70,t));c=mix(c,vec3(1.,.850,.455),smoothstep(.72,1.02,t));
  gl_FragColor=vec4(c*a,a);
}`;
// the colour of the metal by its heat
const HEAT = `vec3 heat(float t){
  vec3 c=mix(vec3(.0196,.0196,.0275),vec3(.25,.040,.024),smoothstep(.01,.13,t));
  c=mix(c,vec3(.60,.105,.038),smoothstep(.10,.27,t));
  c=mix(c,vec3(.910,.271,.118),smoothstep(.24,.44,t));
  c=mix(c,vec3(.980,.540,.150),smoothstep(.42,.62,t));
  return mix(c,vec3(1.,.800,.380),smoothstep(.60,.92,t));
}`;
// the light on the paper: soft, and gone before the top of the screen. The grain is finer than the eye and keeps it smooth
const GLOW = `${PLACE}
uniform float roof;
vec4 light(vec2 p){
  float e=length(vec2(max(abs(d)-w,0.),max(-s,0.))),e2=e*e,k=max(1.-back*${(1 / LIGHT[1]).toFixed(6)},0.),n=max(1.-e2*.000173,0.),m=max(1.-e2*.00074,0.);
  float g=on*k*k*k*(.10*m*m*m+.07*n*n)*smoothstep(roof,roof+24.,p.y);
  float dust=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.0039*step(.002,g);
  return vec4(vec3(.98,.50,.18)*g+dust,g+dust);
}`;
const LIGHT_F = `${GLOW}
void main(){vec2 p=here();find(p);gl_FragColor=max(light(p),0.);}`;
const METAL_F = `${GLOW}
${HEAT}
void main(){
  vec2 p=here();find(p);
  // the embers: the metal cools sooner in some places than in others, and a few points last longer and breathe
  vec4 g=texture2D(grain,vec2(way*11.,d*.006+time*.022)),k=texture2D(grain,vec2(way*40.+(g.z-.5)*.16,d*.020-time*.035+(g.w-.5)*.22));
  float age=back*mix(.62,1.45,g.x),coal=smoothstep(.40,.95,k.y*.7+g.y*.3);
  float edge=w*(1.+.30*(k.x-.5)*exp(-back/90.)),in_=edge*1.09;
  float body=clamp(min(edge-d,in_+d)*at.z+.5,0.,1.)*min(1.,2.*edge*at.z);
  float line=W-size.z,rim=clamp((d-line)*at.z+.5,0.,1.);
  float t=on*(exp(-age/60.)*.80+exp(-age/118.)*(.12+.40*coal))*(1.-.18*rim);
  vec3 c=heat(min(t,1.));
  // the same metal, cold: the satin edge that the page gives to the frame
  float g2=.5+dot(p,vec2(.4695,.8829))/(2.*dot(size.xy,vec2(.4695,.8829)));
  vec3 cold=mix(vec3(.725,.706,.675),vec3(.357,.349,.337),clamp(g2/.14,0.,1.));
  cold=mix(cold,vec3(.227,.224,.231),clamp((g2-.14)/.24,0.,1.));cold=mix(cold,vec3(.188,.184,.192),clamp((g2-.38)/.24,0.,1.));
  cold=mix(cold,vec3(.333,.322,.310),clamp((g2-.62)/.24,0.,1.));cold=mix(cold,vec3(.604,.584,.553),clamp((g2-.86)/.14,0.,1.));
  c=mix(c,cold,rim*max(smoothstep(300.,520.,back),1.-on)*(1.-smoothstep(.01,.10,t)));
  gl_FragColor=max(vec4(c*body,body)+light(p)*(1.-body),0.);
}`;
const SPARK_V = `attribute vec4 a;attribute vec2 b;uniform vec4 at;varying float turn,size,hot,wide;
void main(){gl_Position=vec4((at.x+a.x*at.z)/at.w*2.-1.,(at.y-a.y*at.z)/(at.w*${(BOX[1] / BOX[0]).toFixed(6)})*2.-1.,0.,1.);turn=a.z;hot=b.x;wide=b.y*at.z;size=a.w*at.z+wide*2.+3.;gl_PointSize=size;}`;
const SPARK_F = `precision highp float;
${HEAT}
varying float turn,size,hot,wide;
void main(){
  vec2 v=(gl_PointCoord-.5)*size;float c=cos(turn),s=sin(turn);v=vec2(c*v.x+s*v.y,c*v.y-s*v.x);
  float far=size*.5-1.5-wide,k=clamp(v.x/max(far,.5)*.5+.5,0.,1.);
  float d=length(vec2(max(abs(v.x)-far,0.),v.y))-wide*mix(.55,1.,k);
  float a=clamp(.5-d,0.,1.)*mix(.12,1.,k*k)*smoothstep(0.,.30,hot);
  gl_FragColor=vec4(heat(.47+.24*hot)*a,a);
}`;

export function openLine(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false });
  if (!gl) return plainLine(canvas);
  const N = 48, data = new Float32Array(N * 6), sparks = [];
  let metal, shine, air, flame, dots, ribbons, squares, cloud, grain, fields, stops, place = null, last = 0, was = null, tail = 0, debt = 0, owed = 0, gust = 0, lost = false;
  const make = (v, f, names) => {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, 'a'); gl.bindAttribLocation(p, 1, 'b'); gl.linkProgram(p);
    return Object.assign({ p }, ...names.map(n => ({ [n]: gl.getUniformLocation(p, n) })));
  };
  const store = (what, use) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, what, use); return b; };
  const sheet = (w, h, what, wrap, small, big = gl.LINEAR) => {
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, what);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, small], [gl.TEXTURE_MAG_FILTER, big]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return x;
  };
  const table = x => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return f; };
  const wipe = () => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
  const quiet = () => { for (const f of fields) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.table); wipe(); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); };
  function begin() {
    const names = ['h', 'on', 'time', 'roof', 'at', 'size', 'grain', 'fire', 'beat', 'gust', 'lens', 'box'];
    metal = make(RIBBON, METAL_F, names); shine = make(RIBBON, LIGHT_F, names); air = make(BOXED, AIR_F, names); flame = make(BOXED, FLAME_F, names); dots = make(SPARK_V, SPARK_F, ['at']);
    stops = [0]; for (const [long, n] of [[FOOT, 8], [ARC, 10], [FLANK, 42], [ARC, 10], [FOOT, 8]]) for (let i = 0, from = stops.at(-1); i < n; i++) stops.push(from + long * (i + 1) / n);
    const mesh = [];
    for (const [a, b] of [[-LIGHT[0], -METAL_W], [METAL_W, LIGHT[0]], [-METAL_W, METAL_W]]) for (const side of [1, -1]) for (const u of stops) {
      const [x, y, nx, ny] = point(u); for (const o of [a, b]) mesh.push(side * (x + nx * o), y + ny * o, u);
    }
    ribbons = store(new Float32Array(mesh), gl.STATIC_DRAW);
    squares = store(new Float32Array([1, -1].flatMap(side => [0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1].flatMap((v, i, q) => i % 2 ? [] : [v, q[i + 1], side]))), gl.STATIC_DRAW);
    cloud = store(data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.disable(gl.BLEND);
    // the tile of noise is made once by the graphics chip itself, from a handful of random numbers
    const seed = sheet(SEED, SEED, Uint8Array.from({ length: SEED * SEED * 4 }, () => Math.random() * 256), gl.REPEAT, gl.NEAREST, gl.NEAREST);
    grain = sheet(SPAN, SPAN, null, gl.REPEAT, gl.LINEAR);
    const press = make(FLAT, GRAIN_F, ['seed']), f = table(grain);
    gl.viewport(0, 0, SPAN, SPAN); gl.useProgram(press.p); gl.bindTexture(gl.TEXTURE_2D, seed); gl.uniform1i(press.seed, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, store(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), gl.STATIC_DRAW)); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.deleteFramebuffer(f); gl.deleteTexture(seed);
    fields = [0, 1].map(() => { const x = sheet(...SIM, null, gl.CLAMP_TO_EDGE, gl.LINEAR); return { x, table: table(x) }; });
    quiet(); owed = 0;
  }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; begin(); });
  begin();
  // the sparks leave the metal that burns, rise with the hot air, swing with it and go out
  function fly(h, dt, on) {
    const run = was === null ? 0 : h - was; was = h;
    if (on && h > 0 && h < HALF + 20) debt = Math.min(4, debt + dt * 6.5 + Math.abs(run) * .012);
    for (; debt >= 1; debt--) for (const side of [1, -1]) if (sparks.length < N) {
      const [x, y, nx, ny] = point(Math.max(0, Math.min(h, HALF) - 110 * Math.random() ** 1.6)), out = (Math.random() - .5) * 16;
      sparks.push({ x: side * (x + nx * out), y: y + ny * out, vx: (Math.random() - .5) * 90, vy: -90 - 150 * Math.random(), age: 0, life: .25 + .5 * Math.random() ** 1.5, size: .55 + .75 * Math.random() ** 2.2, turn: Math.random() * 6.3 });
    }
    let n = 0;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i], q = (s.age += dt) / s.life;
      if (q >= 1) { sparks.splice(i, 1); continue; }
      const drag = Math.exp(-1.6 * dt); s.vx = s.vx * drag + 420 * Math.sin(s.turn + s.age * 9) * dt; s.vy = s.vy * drag - 150 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const room = Math.min(1, Math.max(0, Math.min(BOX[0] - Math.abs(s.x), BOX[1] - Math.abs(s.y), s.y - (place?.[6] ?? -BOX[1])) / 24));
      data.set([s.x, s.y, Math.atan2(s.vy, s.vx), Math.min(6, 1 + Math.hypot(s.vx, s.vy) * .012), (1 - q) * room, s.size], n++ * 6);
    }
    return n;
  }
  // gets a program ready to draw on the screen or, for the fire, on its own small sheet
  function take(w, small, h, on, t) {
    const [x, y, k, across, down, edge, roof] = place, W = small ? SIM[0] : canvas.width, H = small ? SIM[1] : canvas.height, z = small ? 1 / FINE : k, cx = small ? W / 2 : x, cy = small ? H / 2 : H - y;
    gl.useProgram(w.p); gl.uniform1f(w.h, h); gl.uniform1f(w.on, on); gl.uniform1f(w.time, t / 1000 % 600); gl.uniform1f(w.roof, roof); gl.uniform3f(w.at, cx, cy, z); gl.uniform3f(w.size, across, down, edge);
    gl.uniform4f(w.lens, 2 * z / W, 2 * cx / W - 1, -2 * z / H, 2 * cy / H - 1); gl.uniform1i(w.grain, 0); gl.uniform1i(w.fire, 1);
  }
  // draws some of the ribbons, from one place of the frame to another
  function follow(which, from, to) {
    let i = 0, j = stops.length - 1; while (stops[i + 1] <= from) i++; while (stops[j - 1] >= to) j--;
    if (from < HALF && j > i) for (const n of which) gl.drawArrays(gl.TRIANGLE_STRIP, 2 * (n * stops.length + i), 2 * (j - i + 1));
  }
  // the box where there can be fire: the metal that still burns, and the air above it
  function room(h) {
    const from = Math.max(0, Math.min(HALF, tail - 330)), to = Math.min(HALF, h), box = [BOX[0], BOX[1], 0, -BOX[1]];
    for (const u of [from, to, ...stops.filter(u => u > from && u < to)]) { const [x, y] = point(u); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); }
    return [Math.max(0, box[0] - 100), Math.max(-BOX[1], box[1] - 190), Math.min(BOX[0], box[2] + 78), Math.min(BOX[1], box[3] + 40)];
  }
  return {
    // where the phone is inside the canvas: its centre, the pixels of a unit, half its size, the width of its metal edge and the top of the screen, in units
    seat(...now) { place = now; },
    // h: how far the heads have gone, the same on both sides. cool: from 0, burning, to 1, cold
    paint(h, cool, t) {
      if (lost || !place) return;
      const dt = Math.min(.05, Math.max(0, (t - last) / 1000)), on = 1 - cool, [x, y, k] = place; last = t;
      gust += (Math.min(1, dt && was !== null ? Math.abs(h - was) / dt / 1100 : 0) - gust) * (1 - Math.exp(-dt / .11));
      tail += (h - tail) * (1 - Math.exp(-dt / .22)); if (h < tail) tail = h;
      const n = fly(h, dt, cool < .5), box = room(h);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, grain); gl.activeTexture(gl.TEXTURE1);
      gl.bindBuffer(gl.ARRAY_BUFFER, squares); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      gl.viewport(0, 0, ...SIM); gl.disable(gl.BLEND);
      // the fire always moves at the same pace, whatever the pictures a second of the screen
      owed = Math.min(owed + dt / STEP, 3.5);
      for (; owed > .999; owed--) {
        const [old, now] = fields; fields = [now, old];
        gl.bindTexture(gl.TEXTURE_2D, old.x); gl.bindFramebuffer(gl.FRAMEBUFFER, now.table); wipe();
        take(air, true, h, on, t - (owed - 1) * STEP * 1000); gl.uniform1f(air.beat, STEP); gl.uniform1f(air.gust, gust); gl.uniform4f(air.box, ...box); gl.drawArrays(gl.TRIANGLES, 0, 12);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, fields[0].x);
      gl.viewport(0, 0, canvas.width, canvas.height); wipe(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, ribbons); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      take(shine, false, h, on, t); follow([0, 1, 2, 3], Math.max(0, h - LIGHT[1]), h + LIGHT[2]);
      take(metal, false, h, on, t); follow([4, 5], 0, h + LIGHT[2]);
      gl.bindBuffer(gl.ARRAY_BUFFER, squares); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      take(flame, false, h, on, t); gl.uniform4f(flame.box, ...box); gl.drawArrays(gl.TRIANGLES, 0, 12);
      if (!n) return;
      gl.useProgram(dots.p); gl.bindBuffer(gl.ARRAY_BUFFER, cloud); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
      gl.uniform4f(dots.at, x, canvas.height - y, k, canvas.width); gl.drawArrays(gl.POINTS, 0, n); gl.disableVertexAttribArray(1);
    },
    clear() { if (!lost) { quiet(); wipe(); } sparks.length = 0; was = null; tail = 0; },
    lost: () => lost,
  };
}

// The same metal without WebGL, piece by piece along the frame, and without its light
function plainLine(canvas) {
  const cx = canvas.getContext('2d'), HOT = [[0, 5, 5, 7], [.12, 64, 10, 6], [.26, 153, 27, 10], [.44, 232, 69, 30], [.62, 250, 138, 38], [.80, 255, 201, 92], [1, 255, 244, 207]];
  const tone = t => { const i = Math.max(1, HOT.findIndex(c => c[0] >= t)), [a, b] = [HOT[i - 1], HOT[i]], f = (t - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map(n => Math.round(a[n] + (b[n] - a[n]) * f))})`; };
  let place = [0, 0, 1];
  const clear = () => { cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, canvas.width, canvas.height); };
  return {
    seat(...now) { place = now; },
    paint(h, cool) {
      const [x0, y0, k] = place, run = Math.min(h, HALF), wide = u => METAL / 2 * (1 - Math.exp(-(h - u + 3) / 46));
      clear(); cx.setTransform(k, 0, 0, k, x0, y0);
      for (let u = 0; u < run; u += 7) {
        const ends = [Math.max(0, u - 1.5), Math.min(run, u + 7)].map(v => { const [x, y, nx, ny] = point(v), w = wide(v); return [x + nx * w, y + ny * w, x - nx * w, y - ny * w]; });
        cx.fillStyle = tone(Math.min(1, Math.exp(-(h - u) / 104)) * (1 - cool)); cx.beginPath();
        for (const side of [1, -1]) { const [[a, b, c, d], [e, f, g, i]] = ends; cx.moveTo(side * a, b); cx.lineTo(side * e, f); cx.lineTo(side * g, i); cx.lineTo(side * c, d); cx.closePath(); }
        cx.fill();
      }
    },
    clear, lost: () => false,
  };
}
