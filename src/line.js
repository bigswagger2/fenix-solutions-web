// The line of fire that draws the phone. It is the frame itself: the metal comes out of the fire thin and white, fills the frame and cools down: the black first, its edge a little later.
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

// the colour of the metal by its heat, with the reds and the golds of the phoenix
const HEAT = `precision highp float;
vec3 heat(float t){
  vec3 c=mix(vec3(.0196,.0196,.0275),vec3(.25,.040,.024),smoothstep(.01,.13,t));
  c=mix(c,vec3(.60,.105,.038),smoothstep(.10,.27,t));
  c=mix(c,vec3(.910,.271,.118),smoothstep(.24,.44,t));
  c=mix(c,vec3(.980,.540,.150),smoothstep(.42,.62,t));
  c=mix(c,vec3(1.,.790,.360),smoothstep(.60,.80,t));
  return mix(c,vec3(1.,.955,.810),smoothstep(.78,.98,t));
}`;
// Three ribbons follow each side of the frame: the light inside, the metal and the light outside. Only what can be seen is painted, so a modest phone has little to do
const METAL_W = 13, LIGHT = [78, 560, 88];           // half the ribbon of the metal, and how far the light goes: to each side, behind the head and ahead of it
const RIBBON = `attribute vec3 a;uniform float time;varying float live;
void main(){gl_Position=vec4(a.x/${BOX[0]}.,-a.y/${BOX[1]}.,0.,1.);live=.97+.05*sin(a.z*.045-time*5.)*sin(a.z*.017+time*2.1);}`;
// at: the centre of the phone and the pixels of a unit. size: half the phone and the width of its edge of metal. roof: the top of the screen
// d: from the middle of the metal to the outside. s: how far behind the head. w: half of the metal there, a thread at the head and the whole frame a little later
const PLACE = `uniform float h,on,time,roof;uniform vec3 at,size;varying float live;
const float R=${ROUND.toFixed(3)},B=${BEND.toFixed(3)},W=${(METAL / 2).toFixed(3)},A=${ARC.toFixed(3)};
vec2 p;float d,s,back,w,born;
void find(){
  p=vec2(gl_FragCoord.x-at.x,at.y-gl_FragCoord.y)/at.z;vec2 q=abs(p)-size.xy+R;
  float F=size.x-R,V=size.y-R,H=2.*(F+A+V),x=sqrt(p.x*p.x+30.),low=step(0.,p.y),u;
  if(min(q.x,q.y)>0.){d=length(q)-B;u=F+B*atan(q.x,q.y);u=mix(H-u,u,low);}
  else if(q.x>q.y){d=q.x-B;u=F+A+V-p.y;}
  else{d=q.y-B;u=mix(H-x,x,low);}
  s=h-u;back=max(s,0.);w=W*(1.-exp(-(back+3.4)/46.))*step(0.,s);born=smoothstep(0.,30.,h);
}
// the light on the paper: close to the metal, round at the head, gone before the top of the screen. The grain is finer than the eye and keeps it smooth
vec4 light(){
  float e=length(vec2(max(max(d-w,-d-w*1.09),0.),max(-s,0.))),e2=e*e,far=s*s+d*d;
  vec2 a=max(1.-back*vec2(${(1 / LIGHT[1]).toFixed(6)},.003333),0.),b=max(1.-e2*vec2(.000526,.000173),0.),c=max(1.-far*vec2(.0025,.0125),0.);
  float g=on*(live*(a.x*a.x*a.x*(.26*exp(-.385*e)+.13*exp(-.00526*e2))+a.y*a.y*a.y*a.y*(.10*b.x*b.x*b.x+.055*b.y*b.y))+dot(c*c*c,vec2(.26,.20)))*smoothstep(roof,roof+24.,p.y);
  float grain=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.0039*step(.002,g);
  return vec4(mix(vec3(.955,.360,.120),vec3(1.,.700,.300),1./(1.+.3*e))*g+grain,g+grain);
}`;
const LIGHT_F = `precision highp float;${PLACE}
void main(){find();gl_FragColor=light()*born;}`;
const METAL_F = `${HEAT}
${PLACE}
void main(){
  find();vec4 glow=light();
  float in_=w*1.09,r=clamp(d<0.?d/max(in_,.01):d/max(w,.01),-1.,1.);
  float body=clamp(min(w-d,in_+d)*at.z+.5,0.,1.)*min(1.,2.*w*at.z);
  float line=W-size.z,rim=clamp((d-line)*at.z+.5,0.,1.)*smoothstep(40.,130.,back);
  float black=exp(-back/104.)*on*live*(1.08-.42*r*r),edge=exp(-back/300.)*on*live;
  black+=edge*.30*exp(-max(line-d,0.)/3.4)*smoothstep(60.,200.,back);
  edge*=1.04-.30*pow(abs(d-(W+line)*.5)/(size.z*.5),2.);
  float t=mix(black,edge,rim);
  vec3 c=heat(t);
  float seed=on*(1.-smoothstep(.1,1.9,length(vec2(s*.8,d))));c=mix(c,vec3(1.,.965,.84),seed);body=max(body,seed); // the point of light that leads
  // the same metal, cold: the satin edge that the page gives to the frame
  float g=.5+dot(p,vec2(.4695,.8829))/(2.*dot(size.xy,vec2(.4695,.8829)));
  vec3 cold=mix(vec3(.725,.706,.675),vec3(.357,.349,.337),clamp(g/.14,0.,1.));
  cold=mix(cold,vec3(.227,.224,.231),clamp((g-.14)/.24,0.,1.));cold=mix(cold,vec3(.188,.184,.192),clamp((g-.38)/.24,0.,1.));
  cold=mix(cold,vec3(.333,.322,.310),clamp((g-.62)/.24,0.,1.));cold=mix(cold,vec3(.604,.584,.553),clamp((g-.86)/.14,0.,1.));
  c=mix(c,cold,rim*(1.-smoothstep(.02,.16,t)));
  gl_FragColor=max(vec4(c*body,body)+glow*(1.-body),0.)*born;
}`;
const SPARK_V = `attribute vec4 a;attribute vec2 b;uniform vec4 at;varying float turn,size,hot,wide;
void main(){gl_Position=vec4((at.x+a.x*at.z)/at.w*2.-1.,(at.y-a.y*at.z)/(at.w*${(BOX[1] / BOX[0]).toFixed(6)})*2.-1.,0.,1.);turn=a.z;hot=b.x;wide=b.y*at.z;size=a.w*at.z+wide*2.+3.;gl_PointSize=size;}`;
const SPARK_F = `${HEAT}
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
  let metal, shine, dots, ribbons, cloud, stops, place = null, last = 0, was = null, debt = 0, lost = false;
  const make = (v, f, names) => {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, 'a'); gl.bindAttribLocation(p, 1, 'b'); gl.linkProgram(p);
    return Object.assign({ p }, ...names.map(n => ({ [n]: gl.getUniformLocation(p, n) })));
  };
  const store = (what, use) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, what, use); return b; };
  function begin() {
    const names = ['h', 'on', 'time', 'roof', 'at', 'size'];
    metal = make(RIBBON, METAL_F, names); shine = make(RIBBON, LIGHT_F, names); dots = make(SPARK_V, SPARK_F, ['at']);
    stops = [0]; for (const [long, n] of [[FOOT, 8], [ARC, 10], [FLANK, 42], [ARC, 10], [FOOT, 8]]) for (let i = 0, from = stops.at(-1); i < n; i++) stops.push(from + long * (i + 1) / n);
    const mesh = [];
    for (const [a, b] of [[-LIGHT[0], -METAL_W], [METAL_W, LIGHT[0]], [-METAL_W, METAL_W]]) for (const side of [1, -1]) for (const u of stops) {
      const [x, y, nx, ny] = point(u); for (const o of [a, b]) mesh.push(side * (x + nx * o), y + ny * o, u);
    }
    ribbons = store(new Float32Array(mesh), gl.STATIC_DRAW);
    cloud = store(data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; begin(); });
  begin();
  // the sparks jump from the two heads, go along with them for a moment and are gone before they fall behind
  function fly(h, dt, on) {
    const run = was === null ? 0 : h - was, pace = dt ? Math.min(1500, Math.max(-1500, run / dt)) : 0; was = h;
    if (on && h > 0 && h < HALF + 20) debt = Math.min(5, debt + dt * 8 + Math.abs(run) * .017);
    for (; debt >= 1; debt--) for (const side of [1, -1]) if (sparks.length < N) {
      const [x, y, nx, ny] = point(Math.min(h, HALF)), v = 40 + 190 * Math.random() ** 1.8, a = Math.atan2(ny, nx) + (Math.random() - .5) * 2, go = pace * (.2 + .4 * Math.random());
      sparks.push({ x: side * x, y, vx: side * (v * Math.cos(a) + go * ny), vy: v * Math.sin(a) - go * nx - 40 * Math.random(), age: 0, life: .14 + .3 * Math.random(), size: .6 + .7 * Math.random() ** 2 });
    }
    let n = 0;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i], q = (s.age += dt) / s.life;
      if (q >= 1) { sparks.splice(i, 1); continue; }
      const drag = Math.exp(-2.8 * dt); s.vx *= drag; s.vy = s.vy * drag + 380 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const room = Math.min(1, Math.max(0, Math.min(BOX[0] - Math.abs(s.x), BOX[1] - Math.abs(s.y)) / 24));
      data.set([s.x, s.y, Math.atan2(s.vy, s.vx), Math.min(9, 1 + Math.hypot(s.vx, s.vy) * .013), (1 - q) * room, s.size], n++ * 6);
    }
    return n;
  }
  // draws some of the ribbons, from one place of the frame to another
  function follow({ p, ...at }, which, from, to, [x, y, k, across, down, edge, roof], h, on, t) {
    let i = 0, j = stops.length - 1; while (stops[i + 1] <= from) i++; while (stops[j - 1] >= to) j--;
    if (from >= HALF || j <= i) return;
    gl.useProgram(p); gl.uniform1f(at.h, h); gl.uniform1f(at.on, on); gl.uniform1f(at.time, t / 1000 % 600); gl.uniform1f(at.roof, roof); gl.uniform3f(at.at, x, canvas.height - y, k); gl.uniform3f(at.size, across, down, edge);
    for (const n of which) gl.drawArrays(gl.TRIANGLE_STRIP, 2 * (n * stops.length + i), 2 * (j - i + 1));
  }
  const wipe = () => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
  return {
    // where the phone is inside the canvas: its centre, the pixels of a unit, half its size, the width of its metal edge and the top of the screen, in units
    seat(...now) { place = now; },
    // h: how far the heads have gone, the same on both sides. cool: from 0, burning, to 1, cold
    paint(h, cool, t) {
      if (lost || !place) return;
      const dt = Math.min(.05, Math.max(0, (t - last) / 1000)), n = fly(h, dt, cool < .5), on = 1 - cool, [x, y, k] = place; last = t;
      gl.viewport(0, 0, canvas.width, canvas.height); wipe();
      gl.bindBuffer(gl.ARRAY_BUFFER, ribbons); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      follow(shine, [0, 1, 2, 3], Math.max(0, h - LIGHT[1]), h + LIGHT[2], place, h, on, t);
      follow(metal, [4, 5], 0, h + LIGHT[2], place, h, on, t);
      if (!n) return;
      gl.useProgram(dots.p); gl.bindBuffer(gl.ARRAY_BUFFER, cloud); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
      gl.uniform4f(dots.at, x, canvas.height - y, k, canvas.width); gl.drawArrays(gl.POINTS, 0, n); gl.disableVertexAttribArray(1);
    },
    clear() { if (!lost) wipe(); sparks.length = 0; was = null; },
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
