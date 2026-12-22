// ============================================================================
// FENIX SOLUTIONS — Real-Time WebGL GLSL Fluid Ember Silk Shader
// Lightweight (<4KB), 60fps, mouse-reactive, auto-paused offscreen
// ============================================================================
(function initFenixShader() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('emberShader');
  if (!canvas || prefersReduced) return;

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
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
    precision mediump float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_scroll;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p = rot * p * 2.02 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

      // Gentle cursor magnetic warp
      vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
      float mDist = length(p - m);
      p += (p - m) * exp(-mDist * 2.8) * 0.14;

      float t = u_time * 0.16;
      vec2 q = vec2(
        fbm(p * 1.45 + vec2(t * 0.7, -t * 0.4)),
        fbm(p * 1.45 + vec2(-t * 0.5, t * 0.6) + vec2(4.2, 1.8))
      );

      float f = fbm(p * 1.8 + q * 1.65 + vec2(0.0, u_scroll * 0.45));

      // Architectural lighting envelope: luminous silk arc from top-center + lower stage glow
      float topArc = exp(-length((uv - vec2(0.5, 0.12)) * vec2(1.15, 2.2)) * 2.35);
      float stageGlow = exp(-length((uv - vec2(0.5, 0.78)) * vec2(1.05, 2.4)) * 2.1);
      float ribbon = smoothstep(0.36, 0.84, f) * (topArc * 0.92 + stageGlow * 0.75 + 0.14);

      // Fenix Obsidian -> Warm Copper -> Vermilion Flame -> Molten Gold highlights
      vec3 cBase   = vec3(0.020, 0.020, 0.028); // #050507 Deep Obsidian
      vec3 cDeep   = vec3(0.110, 0.032, 0.022); // Deep Ember Shadow
      vec3 cFlame  = vec3(0.910, 0.271, 0.118); // #E8451E Fenix Flame
      vec3 cAmber  = vec3(1.000, 0.580, 0.260); // Warm Molten Highlight

      vec3 col = mix(cBase, cDeep, smoothstep(0.12, 0.55, ribbon));
      col = mix(col, cFlame, smoothstep(0.42, 0.82, ribbon) * 0.72);
      col += cAmber * pow(smoothstep(0.62, 0.98, f * (topArc + stageGlow * 0.8)), 2.2) * 0.36;

      // Subtle silk sheen line along mouse
      float cursorBeam = exp(-mDist * 4.2) * 0.14;
      col += cFlame * cursorBeam;

      // Vignette into pure #050507 at edges so section seams are invisible
      float vig = smoothstep(1.38, 0.28, length((uv - vec2(0.5, 0.46)) * vec2(1.15, 1.05)));
      col = mix(cBase, col, vig);

      // Ultra-subtle cinematic film grain
      float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.022;
      col += grain;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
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

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uScroll = gl.getUniformLocation(prog, 'u_scroll');

  let mx = 0.5, my = 0.35, tx = 0.5, ty = 0.35;
  let visible = true;
  let rafId = null;
  const start = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX / Math.max(window.innerWidth, 1);
    ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible && !rafId) loop();
  }, { threshold: 0.01 });
  io.observe(canvas);

  function loop() {
    if (!visible) {
      rafId = null;
      return;
    }
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    const t = (performance.now() - start) * 0.001;
    const scrollNorm = Math.min(2.0, window.scrollY / Math.max(window.innerHeight, 1));

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uScroll, scrollNorm);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    rafId = requestAnimationFrame(loop);
  }
  loop();
})();
