// ============================================================================
// FENIX SOLUTIONS — Zero-Blank Dual-Engine 3D Ceramic-Ember Sculpture
// Layer 1: Instant 60fps GPU-composited 3D studio render + mouse tilt (works EVERYWHERE, even with WebGL OFF)
// Layer 2: Automatic transparent GLSL SDF raymarching upgrade when WebGL is verified drawing real pixels
// ============================================================================
(function initFenixSculpture() {
  const stage = document.getElementById('orbStage');
  const tiltEl = document.getElementById('orbTilt');
  const fallbackEl = document.getElementById('orbFallback');
  const canvas = document.getElementById('fenixSculpture');
  if (!stage || !tiltEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- LAYER 1: Universal Smooth 3D Pointer Tilt (works 100% without WebGL) ----------
  let pmx = 0, pmy = 0, tmx = 0, tmy = 0;
  let webglActive = false;

  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      tmx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      tmy = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });

    (function tiltLoop() {
      pmx += (tmx - pmx) * 0.07;
      pmy += (tmy - pmy) * 0.07;
      if (!webglActive) {
        const rx = (-pmy * 11).toFixed(2);
        const ry = (pmx * 13).toFixed(2);
        tiltEl.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      } else {
        tiltEl.style.transform = '';
      }
      requestAnimationFrame(tiltLoop);
    })();
  }

  // ---------- LAYER 2: Progressive Transparent GLSL SDF Raymarching Upgrade (Non-blocking!) ----------
  if (!canvas || prefersReduced) return;

  // Defer WebGL compilation slightly so First Paint & LCP happen instantaneously!
  const bootWebGL = () => {
    let gl = null;
    try {
      const opts = {
        alpha: true,
        premultipliedAlpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
        preserveDrawingBuffer: true,
      };
      gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    } catch (e) {
      gl = null;
    }
    if (!gl) return;

  const vertSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_scroll;

    mat2 rot2(float a) {
      float s = sin(a), c = cos(a);
      return mat2(c, -s, s, c);
    }

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }

    float noise3(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }

    float map(vec3 p) {
      float t = u_time;
      p.xy = rot2(t * 0.09 + u_scroll * 0.55) * p.xy;

      float rxy = length(p.xy);
      float ang = atan(p.y, p.x);

      float swirl = sin(rxy * 6.2 - t * 0.75) * 0.28 + sin(ang * 5.0 + t * 0.3) * 0.08;
      float a1 = ang + swirl * smoothstep(0.08, 0.95, rxy);

      float ribPrimary = sin(a1 * 46.0 + sin(rxy * 9.0 - t * 0.85) * 0.95);
      float ribSecondary = sin(a1 * 92.0 - rxy * 12.0 + t * 0.5) * 0.36;
      float ribMacro = sin(ang * 13.0 + rxy * 4.0 - t * 0.35) * 0.42;

      float ridge = pow(0.5 + 0.5 * ribPrimary, 1.35) * 0.68
                  + (0.5 + 0.5 * ribSecondary) * 0.22
                  + (0.5 + 0.5 * ribMacro) * 0.20;

      float crater = 0.34 * exp(-rxy * rxy * 6.8);
      vec3 q = p;
      q.z += crater * smoothstep(-0.2, 0.45, p.z);

      float petalMod = (ridge - 0.5) * 0.145 * smoothstep(0.05, 0.36, rxy);
      float nMicro = (noise3(p * 4.8 + vec3(0.0, 0.0, -t * 0.22)) - 0.5) * 0.045;

      float baseSphere = length(q * vec3(1.0, 1.0, 1.42)) - (0.86 + petalMod + nMicro);
      float frontCarve = (1.0 - ridge) * 0.095 * smoothstep(0.10, 0.42, rxy) * smoothstep(-0.35, 0.35, p.z);

      return (baseSphere + frontCarve) * 0.44;
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.002, -0.002);
      return normalize(
        e.xyy * map(p + e.xyy) +
        e.yyx * map(p + e.yyx) +
        e.yxy * map(p + e.yxy) +
        e.xxx * map(p + e.xxx)
      );
    }

    float calcAO(vec3 pos, vec3 nor) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 5; i++) {
        float h = 0.018 + 0.048 * float(i);
        occ += (h - map(pos + h * nor)) * sca;
        sca *= 0.78;
      }
      return clamp(1.0 - 2.6 * occ, 0.08, 1.0);
    }

    void main() {
      vec2 sc = (v_uv - 0.5) * 2.0;

      vec3 ro = vec3(0.0, 0.0, 3.12 - u_scroll * 0.25);
      vec3 rd = normalize(vec3(sc, -2.55));

      float mx = (u_mouse.x - 0.5) * 0.56;
      float my = (u_mouse.y - 0.5) * 0.46;

      ro.xz = rot2(-mx) * ro.xz;
      rd.xz = rot2(-mx) * rd.xz;
      ro.yz = rot2(my) * ro.yz;
      rd.yz = rot2(my) * rd.yz;

      float b = dot(ro, rd);
      float c = dot(ro, ro) - 1.18 * 1.18;
      float disc = b * b - c;

      vec4 outCol = vec4(0.0);

      if (disc > 0.0) {
        float tNear = max(0.0, -b - sqrt(disc));
        float tFar = -b + sqrt(disc);
        float t = tNear;
        bool hit = false;

        for (int i = 0; i < 72; i++) {
          float d = map(ro + rd * t);
          if (d < 0.0018) { hit = true; break; }
          t += d;
          if (t > tFar) break;
        }

        if (hit) {
          vec3 pos = ro + rd * t;
          vec3 nor = calcNormal(pos);
          float ao = calcAO(pos, nor);
          float rxy = length(pos.xy);
          float coreDist = length(pos - vec3(0.0, 0.0, 0.08));

          vec3 lig1 = normalize(vec3(-0.48, 0.78, 0.72));
          vec3 lig2 = normalize(vec3(0.75, -0.25, 0.65));
          float dif1 = clamp(dot(nor, lig1), 0.0, 1.0);
          float dif2 = clamp(dot(nor, lig2), 0.0, 1.0);
          float fres = pow(1.0 - clamp(dot(nor, -rd), 0.0, 1.0), 2.8);

          vec3 ceramicCrest = vec3(0.99, 0.985, 0.975);
          vec3 ceramicCrevice = vec3(0.36, 0.37, 0.40);
          vec3 albedo = mix(ceramicCrevice, ceramicCrest, smoothstep(0.14, 0.76, ao));

          vec3 lit = albedo * (0.44 + 0.56 * dif1 + 0.16 * dif2) * (0.46 + 0.54 * ao);
          vec3 halfV = normalize(lig1 - rd);
          lit += vec3(1.0) * pow(clamp(dot(nor, halfV), 0.0, 1.0), 34.0) * 0.22 * ao;
          lit += vec3(0.99, 0.985, 0.97) * fres * 0.34;

          float pulse = 0.93 + 0.07 * sin(u_time * 2.1);
          vec3 coreDir = normalize(vec3(0.0, 0.0, 0.14) - pos);
          float faceCore = 0.32 + 0.68 * clamp(dot(nor, coreDir), 0.0, 1.0);

          float flameSpread = exp(-rxy * 4.55) * smoothstep(-0.30, 0.28, pos.z) * pulse;
          float moltenCore  = exp(-coreDist * 6.4) * pulse;
          float hotHeart    = exp(-coreDist * 11.5) * pulse;

          lit += vec3(0.96, 0.27, 0.06) * flameSpread * (0.75 + 1.65 * faceCore);
          lit += vec3(1.00, 0.58, 0.12) * moltenCore * 1.45;
          lit = mix(lit, vec3(1.00, 0.98, 0.90), clamp(hotHeart * 1.55, 0.0, 0.98));

          lit = lit / (1.0 + max(vec3(0.0), lit - 0.96) * 0.85);
          outCol = vec4(clamp(lit, 0.0, 1.0), 1.0);
        }
      }

      gl_FragColor = outCol;
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const locPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(locPos);
  gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uScroll = gl.getUniformLocation(prog, 'u_scroll');

  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  let visible = true;
  let rafId = null;
  const start = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    const size = Math.max(120, Math.floor(Math.min(canvas.clientWidth, canvas.clientHeight) * dpr));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX / Math.max(window.innerWidth, 1);
    ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  canvas.addEventListener('webglcontextlost', () => {
    webglActive = false;
    canvas.classList.remove('gl-live');
    if (fallbackEl) fallbackEl.classList.remove('gl-hidden');
  });

  function drawOne() {
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;
    const t = (performance.now() - start) * 0.001;
    const scrollNorm = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uScroll, scrollNorm);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // Render 1 test frame and verify real non-empty center pixel BEFORE revealing WebGL over the fallback!
  drawOne();
  const px = new Uint8Array(4);
  gl.readPixels(Math.floor(canvas.width * 0.5), Math.floor(canvas.height * 0.5), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  if (px[3] < 200) return; // Center pixel didn't render — keep crisp 3D fallback active!

  webglActive = true;
  canvas.classList.add('gl-live');
  if (fallbackEl) fallbackEl.classList.add('gl-hidden');

  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible && !rafId) loop();
  }, { threshold: 0.01 });
  io.observe(stage);

  function loop() {
    if (!visible || !webglActive) { rafId = null; return; }
    drawOne();
    rafId = requestAnimationFrame(loop);
  }
  loop();
  }; // end bootWebGL

  if ('requestIdleCallback' in window) {
    requestIdleCallback(bootWebGL, { timeout: 600 });
  } else {
    setTimeout(bootWebGL, 120);
  }
})();
