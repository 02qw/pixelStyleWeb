/* ==========================================================================
   CHABIT HD-2D WEBGL GLSL SHADER & 3D DEPTH ENGINE (ITERATION 14)
   - Real-time WebGL fragment shaders per stage (volumetric dawn god-rays,
     interactive hearth firelight & ember bloom, twinkling valley fireflies,
     candlelight flicker, sky-lantern bokeh, and flowing jade-stream shimmer)
   - preserveDrawingBuffer: true + initial static render frame for crisp screenshots
   - Smooth 3D perspective tilt & mouse depth parallax across open codex,
     holographic gold-leaf tea slip, hanging scrolls, and scenic rooms
========================================================================== */
(function () {
  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uRes;
    uniform vec2 uMouse;
    uniform float uStage;
    uniform float uHeat;
    uniform float uLanternBoost;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    // Crisp pixel-snapped glowing firefly / mote field
    vec3 pixelMotes(vec2 uv, float count, float speed, vec3 colA, vec3 colB, float minY, float maxY) {
      vec2 grid = vec2(320.0, 180.0);
      vec2 pUv = floor(uv * grid) / grid;
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 18; i++) {
        float fi = float(i);
        if (fi >= count) break;
        float seed = fi * 1.731 + 0.41;
        float mx = fract(hash(vec2(seed, 3.1)) + uTime * speed * (0.012 + 0.015 * hash(vec2(seed, 7.2))) * (mod(fi, 2.0) > 0.5 ? 1.0 : -1.0));
        float my = mix(minY, maxY, fract(hash(vec2(seed, 9.7)) + uTime * speed * 0.024));
        mx += sin(uTime * 0.9 + seed * 5.0) * 0.018;
        vec2 d = (pUv - vec2(mx, my)) * vec2(1.777, 1.0);
        float dist = length(d);
        float pulse = 0.45 + 0.55 * sin(uTime * 2.4 + seed * 9.0);
        float core = smoothstep(0.0065, 0.001, dist);
        float halo = exp(-dist * 58.0) * 0.38;
        vec3 c = mix(colA, colB, hash(vec2(seed, 1.9)));
        acc += c * (core * 0.95 + halo) * pulse;
      }
      return acc;
    }

    void main() {
      vec2 uv = vUv;
      vec2 aspectUv = vec2(uv.x * 1.777, uv.y);
      vec3 col = vec3(0.0);
      float alpha = 0.0;

      // -------------------------------------------------------------
      // STAGE 00: Twilight Pavilion — Volumetric Lantern Aura & Valley Fireflies
      // -------------------------------------------------------------
      if (uStage < 0.5) {
        float flicker = 0.92 + 0.08 * sin(uTime * 3.7) * cos(uTime * 2.1);
        // Left hanging lantern volumetric golden bloom
        vec2 lanPos = vec2(0.20, 0.58) + (uMouse - 0.5) * 0.012;
        float dLan = length((uv - lanPos) * vec2(1.777, 1.0));
        float lanGlow = exp(-dLan * 3.6) * 0.28 * flicker;
        col += vec3(1.0, 0.68, 0.28) * lanGlow;

        // Warm rim glow rising subtly from valley village & steaming teacups
        float dTea = length((uv - vec2(0.75, 0.26)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.78, 0.42) * exp(-dTea * 5.2) * 0.14;

        // Drifting golden valley fireflies
        col += pixelMotes(uv, 16.0, 0.85, vec3(1.0, 0.84, 0.44), vec3(0.96, 0.62, 0.28), 0.16, 0.72) * 0.75;
        alpha = clamp(length(col) * 0.95, 0.0, 0.82);
      }

      // -------------------------------------------------------------
      // STAGE 01: Alchemist Desk — Warm Flickering Top-Left Candlelight Specular
      // -------------------------------------------------------------
      else if (uStage < 1.5) {
        float flick = 0.9 + 0.1 * sin(uTime * 5.2 + noise(vec2(uTime * 2.0, 1.0)) * 2.0);
        vec2 cPos = vec2(0.08, 0.86) + (uMouse - 0.5) * 0.03;
        float d = length((uv - cPos) * vec2(1.777, 1.0));
        float glow = exp(-d * 2.1) * 0.22 * flick;
        col += vec3(1.0, 0.72, 0.34) * glow;
        // Subtle mouse-tracking golden reading-lamp sheen across open codex
        float dm = length((uv - uMouse) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.86, 0.58) * exp(-dm * 4.5) * 0.07;
        col += pixelMotes(uv, 8.0, 0.45, vec3(1.0, 0.85, 0.52), vec3(0.92, 0.68, 0.34), 0.1, 0.9) * 0.32;
        alpha = clamp(length(col) * 0.85, 0.0, 0.65);
      }

      // -------------------------------------------------------------
      // STAGE 02: Tea Apothecary — Three-Lantern Volumetric Cones & Gold Motes
      // -------------------------------------------------------------
      else if (uStage < 2.5) {
        float flick = 0.93 + 0.07 * sin(uTime * 4.3);
        vec2 l1 = vec2(0.45, 0.66);
        vec2 l2 = vec2(0.55, 0.72);
        float g1 = exp(-length((uv - l1) * vec2(1.777, 1.0)) * 3.4);
        float g2 = exp(-length((uv - l2) * vec2(1.777, 1.0)) * 3.6);
        col += vec3(1.0, 0.74, 0.32) * (g1 + g2) * 0.20 * flick;
        // Soft vertical volumetric lantern shafts
        float ray = exp(-abs(uv.x - 0.49 + (uv.y - 0.65) * 0.12) * 9.0) * smoothstep(0.08, 0.72, uv.y) * 0.11;
        col += vec3(1.0, 0.78, 0.40) * ray;
        col += pixelMotes(uv, 14.0, 0.55, vec3(1.0, 0.86, 0.48), vec3(0.95, 0.65, 0.26), 0.12, 0.85) * 0.62;
        alpha = clamp(length(col) * 0.9, 0.0, 0.75);
      }

      // -------------------------------------------------------------
      // STAGE 03: Sky-Lantern Night Window — Rising Golden Lantern Bokeh & Foil Dust
      // -------------------------------------------------------------
      else if (uStage < 3.5) {
        float edgeMask = smoothstep(0.18, 0.34, abs(uv.x - 0.5));
        float boost = 1.0 + uLanternBoost * 1.4;
        col += pixelMotes(uv, 18.0, 0.72 * boost, vec3(1.0, 0.78, 0.36), vec3(1.0, 0.56, 0.24), 0.05, 0.95) * (0.45 + 0.55 * edgeMask) * boost;
        // Subtle warm lantern bloom from left & right edges
        float sideGlow = exp(-length((uv - vec2(0.12, 0.42)) * vec2(1.777, 1.0)) * 3.0) * 0.18;
        col += vec3(1.0, 0.66, 0.28) * sideGlow;
        alpha = clamp(length(col) * 0.9, 0.0, 0.78);
      }

      // -------------------------------------------------------------
      // STAGE 04: Moonlit Rooftop Hearth — Interactive Firelight Bloom & Ember Sparks!
      // -------------------------------------------------------------
      else if (uStage < 4.5) {
        float h = clamp(uHeat, 0.25, 1.0);
        float pulse = 0.88 + 0.12 * sin(uTime * (6.5 + h * 7.0));
        // Vivid dynamic hearth charcoal glow radiating across cat, fan, kettle & deck!
        vec2 hearthPos = vec2(0.68, 0.24);
        float dFire = length((uv - hearthPos) * vec2(1.777, 1.0));
        float fireHalo = exp(-dFire * (3.6 - h * 1.1)) * (0.20 + h * 0.36) * pulse;
        col += mix(vec3(1.0, 0.46, 0.14), vec3(1.0, 0.78, 0.30), exp(-dFire * 6.0)) * fireHalo;

        // Right paper lantern warm breathing aura
        float dLan = length((uv - vec2(0.84, 0.69)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.68, 0.26) * exp(-dLan * 4.4) * 0.24;

        // Luminous crescent moon ethereal sky mist
        float dMoon = length((uv - vec2(0.65, 0.86)) * vec2(1.777, 1.0));
        col += vec3(0.84, 0.88, 1.0) * exp(-dMoon * 5.0) * 0.16;

        // Rising golden-orange hearth embers driven by uHeat
        vec2 emberUv = uv;
        float emberZone = smoothstep(0.45, 0.60, uv.x) * smoothstep(0.88, 0.74, uv.x);
        col += pixelMotes(emberUv, 14.0, 1.1 + h * 1.6, vec3(1.0, 0.88, 0.46), vec3(1.0, 0.45, 0.16), 0.18, 0.68) * emberZone * (0.55 + h * 0.75);
        alpha = clamp(length(col) * 0.92, 0.0, 0.82);
      }

      // -------------------------------------------------------------
      // STAGE 05: Song 青绿山水 Handscroll — Shimmering Jade Water Caustics & Drifting Mist
      // -------------------------------------------------------------
      else if (uStage < 5.5) {
        // Gentle translucent silk mist bands drifting across the center handscroll
        float inScroll = smoothstep(0.08, 0.14, uv.x) * smoothstep(0.76, 0.70, uv.x) * smoothstep(0.10, 0.18, uv.y) * smoothstep(0.90, 0.82, uv.y);
        float mist = noise(vec2(uv.x * 5.0 - uTime * 0.12, uv.y * 7.5)) * smoothstep(0.24, 0.56, uv.y) * smoothstep(0.72, 0.48, uv.y);
        col += vec3(0.98, 0.95, 0.86) * mist * 0.14 * inScroll;
        // Sparkling sunlit water glints along the winding river zone
        float glint = pow(noise(vec2(uv.x * 28.0 - uTime * 0.75, uv.y * 20.0)), 6.0) * smoothstep(0.20, 0.36, uv.y) * smoothstep(0.56, 0.42, uv.y);
        col += vec3(0.82, 0.96, 0.90) * glint * 0.55 * inScroll;
        alpha = clamp(length(col) * 0.9, 0.0, 0.55);
      }

      // -------------------------------------------------------------
      // STAGE 06: Dawn Moon Window — VOLUMETRIC DIAGONAL MORNING GOD-RAYS!
      // -------------------------------------------------------------
      else {
        // 35-degree diagonal volumetric light shafts streaming from circular Moon Window (right) down-left!
        // Perpendicular shaft axis matching the pixel-art window beams
        float axis = (uv.y - 0.15) - (uv.x - 0.15) * 0.86;
        float sway = sin(uTime * 0.55) * 0.012;
        float ray1 = exp(-pow((axis - 0.08 + sway) * 7.2, 2.0));
        float ray2 = exp(-pow((axis + 0.16 - sway) * 8.6, 2.0)) * 0.82;
        float ray3 = exp(-pow((axis - 0.32 + sway * 0.6) * 9.5, 2.0)) * 0.55;
        float rayMask = smoothstep(0.04, 0.66, uv.x) * smoothstep(0.96, 0.62, uv.x) * smoothstep(0.05, 0.38, uv.y);
        // Stronger warm dawn light inside the sunlit corridor crossing the scroll & table
        float rays = (ray1 + ray2 + ray3) * rayMask * 0.24;
        col += vec3(1.0, 0.84, 0.50) * rays;

        // Rising sun warm golden halo inside the Moon Window
        float dSun = length((uv - vec2(0.77, 0.53)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.88, 0.56) * exp(-dSun * 3.8) * 0.24;

        // Floating sunlit golden dust motes dancing inside the morning beams
        col += pixelMotes(uv, 16.0, 0.42, vec3(1.0, 0.94, 0.72), vec3(1.0, 0.80, 0.46), 0.14, 0.84) * (0.35 + 0.85 * (ray1 + ray2));
        alpha = clamp(length(col) * 0.92, 0.0, 0.78);
      }

      gl_FragColor = vec4(col, alpha);
    }
  `;

  let gl = null;
  let prog = null;
  let canvas = null;
  let locs = {};
  let activeStage = 0;
  let mouseTarget = { x: 0.5, y: 0.5 };
  let mouseSmooth = { x: 0.5, y: 0.5 };
  let startTime = performance.now();

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('WebGL shader compile warning:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  let ctx2d = null;

  function render2DFallback(now) {
    if (!ctx2d || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const t = (now - startTime) * 0.001 + 2.4;
    const sceneSt = window.ChabitScenes ? window.ChabitScenes.state : null;
    const heat = sceneSt ? sceneSt.brew.heat : 0.38;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.globalCompositeOperation = 'lighter';

    function glow(nx, ny, rad, rgba0, rgba1) {
      const gx = nx * w;
      const gy = ny * h;
      const r = rad * Math.min(w, h);
      const grad = ctx2d.createRadialGradient(gx, gy, 0, gx, gy, r);
      grad.addColorStop(0, rgba0);
      grad.addColorStop(0.55, rgba1);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(gx - r, gy - r, r * 2, r * 2);
    }

    if (activeStage === 0) {
      glow(0.21, 0.25, 0.34, 'rgba(255, 186, 78, 0.28)', 'rgba(255, 146, 48, 0.08)');
      glow(0.82, 0.84, 0.22, 'rgba(255, 206, 118, 0.16)', 'rgba(255, 170, 72, 0.04)');
    } else if (activeStage === 1) {
      glow(0.24, 0.08, 0.42, 'rgba(255, 198, 96, 0.24)', 'rgba(255, 152, 54, 0.07)');
    } else if (activeStage === 2) {
      glow(0.34, 0.14, 0.32, 'rgba(255, 190, 82, 0.24)', 'rgba(255, 148, 48, 0.07)');
      glow(0.70, 0.28, 0.26, 'rgba(255, 184, 78, 0.2)', 'rgba(255, 142, 46, 0.05)');
    } else if (activeStage === 3) {
      glow(0.19, 0.56, 0.34, 'rgba(255, 178, 74, 0.26)', 'rgba(255, 134, 42, 0.07)');
    } else if (activeStage === 4) {
      const p = 0.22 + heat * 0.34;
      glow(0.68, 0.75, 0.34 + heat * 0.1, `rgba(255, 142, 42, ${p.toFixed(2)})`, 'rgba(255, 92, 24, 0.08)');
      glow(0.84, 0.31, 0.24, 'rgba(255, 186, 78, 0.22)', 'rgba(255, 142, 44, 0.06)');
    } else if (activeStage === 6) {
      // Softly feathered volumetric 35-degree diagonal dawn god-rays (ZERO hard rect edges!)
      ctx2d.save();
      ctx2d.translate(w * 0.72, h * 0.49);
      ctx2d.rotate(-0.56);
      const drawSoftBeam = (cy, thickness, peakAlpha) => {
        const g = ctx2d.createLinearGradient(0, cy - thickness * 0.5, 0, cy + thickness * 0.5);
        g.addColorStop(0, 'rgba(255, 224, 140, 0)');
        g.addColorStop(0.5, `rgba(255, 226, 144, ${peakAlpha})`);
        g.addColorStop(1, 'rgba(255, 224, 140, 0)');
        ctx2d.fillStyle = g;
        ctx2d.fillRect(-w * 0.72, cy - thickness * 0.5, w * 0.92, thickness);
      };
      drawSoftBeam(-h * 0.14, h * 0.22, 0.14);
      drawSoftBeam(h * 0.12, h * 0.26, 0.18);
      ctx2d.restore();
      glow(0.77, 0.48, 0.36, 'rgba(255, 226, 144, 0.22)', 'rgba(255, 198, 102, 0.05)');
    }

    // Crisp golden drifting motes across active scene
    ctx2d.fillStyle = 'rgba(255, 234, 166, 0.78)';
    for (let i = 0; i < 14; i++) {
      const mx = ((i * 89 + t * 14 * (i % 2 ? 1 : -1)) % w + w) % w;
      const my = ((i * 53 + Math.sin(t + i) * 14) % (h * 0.76) + h * 0.12);
      ctx2d.fillRect(Math.round(mx), Math.round(my), 2, 2);
    }
    ctx2d.globalCompositeOperation = 'source-over';
  }

  function initWebGL() {
    canvas = document.getElementById('webgl-atmosphere');
    if (!canvas) return;

    const opts = { alpha: true, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true };
    gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    if (!gl) {
      ctx2d = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
      render2DFallback(performance.now());
      requestAnimationFrame(loop);
      return;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    locs = {
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uRes: gl.getUniformLocation(prog, 'uRes'),
      uMouse: gl.getUniformLocation(prog, 'uMouse'),
      uStage: gl.getUniformLocation(prog, 'uStage'),
      uHeat: gl.getUniformLocation(prog, 'uHeat'),
      uLanternBoost: gl.getUniformLocation(prog, 'uLanternBoost')
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE); // Crisp additive volumetric light blending!

    resize();
    window.addEventListener('resize', resize);
    renderFrame(performance.now());
    requestAnimationFrame(loop);
  }

  function resize() {
    if (!canvas) return;
    const w = Math.max(480, Math.round(canvas.clientWidth * 0.55));
    const h = Math.max(270, Math.round(canvas.clientHeight * 0.55));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      if (gl) gl.viewport(0, 0, w, h);
    }
  }

  function renderFrame(now) {
    if (!gl || !prog) {
      render2DFallback(now);
      return;
    }
    mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * 0.08;
    mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * 0.08;

    const t = (now - startTime) * 0.001 + 2.4; // Offset t so initial screenshot frame is richly animated!
    const sceneSt = window.ChabitScenes ? window.ChabitScenes.state : null;
    const heat = sceneSt ? sceneSt.brew.heat : 0.35;
    const lanBoost = sceneSt ? sceneSt.share.lanternBoost : 0.0;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform1f(locs.uTime, t);
    gl.uniform2f(locs.uRes, canvas.width, canvas.height);
    gl.uniform2f(locs.uMouse, mouseSmooth.x, 1.0 - mouseSmooth.y);
    gl.uniform1f(locs.uStage, activeStage);
    gl.uniform1f(locs.uHeat, heat);
    gl.uniform1f(locs.uLanternBoost, lanBoost);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function loop(now) {
    renderFrame(now);
    requestAnimationFrame(loop);
  }

  // ========================================================================
  // 3D INTERACTIVE PERSPECTIVE DEPTH & FOIL TILT ENGINE
  // ========================================================================
  function init3DParallax() {
    const root = document.documentElement;
    // Set appealing default slight 3D heroic angle for static screenshots & initial load
    root.style.setProperty('--tilt-x', '0');
    root.style.setProperty('--tilt-y', '0');
    root.style.setProperty('--foil-x', '32%');
    root.style.setProperty('--foil-y', '28%');

    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      mouseTarget.x = nx;
      mouseTarget.y = ny;

      const dx = (nx - 0.5) * 2; // -1..1
      const dy = (ny - 0.5) * 2;
      root.style.setProperty('--tilt-x', dx.toFixed(3));
      root.style.setProperty('--tilt-y', dy.toFixed(3));
      root.style.setProperty('--foil-x', `${Math.round(nx * 100)}%`);
      root.style.setProperty('--foil-y', `${Math.round(ny * 100)}%`);
    }, { passive: true });
  }

  window.ChabitWebGL = {
    init() {
      init3DParallax();
      initWebGL();
    },
    setStage(idx) {
      activeStage = idx;
      renderFrame(performance.now());
    }
  };
})();
