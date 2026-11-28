/* ==========================================================================
   CHABIT HD-2D WEBGL GLSL SHADER & 3D DEPTH ENGINE (ITERATION 15)
   - Interactive golden-cinnabar touch light ripples (uRipplePos, uRippleAge)
   - Stage-aware real-time GLSL volumetric lantern auras, top-left flat-lay
     candlelight flicker, interactive hearth firelight bloom + heat shimmer,
     jade-stream caustics & active cup glow, and 35° dawn morning god-rays!
   - Smooth 3D tilt & cursor-tracking gold-leaf specular sheen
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
    uniform float uCandleBoost;
    uniform float uSunriseBoost;
    uniform vec2 uRipplePos;
    uniform float uRippleAge;
    uniform vec2 uActiveCup;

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
      vec3 col = vec3(0.0);

      // -------------------------------------------------------------
      // STAGE 00: Twilight Pavilion — Lantern Aura & Valley Fireflies
      // -------------------------------------------------------------
      if (uStage < 0.5) {
        float flicker = 0.92 + 0.08 * sin(uTime * 3.7) * cos(uTime * 2.1);
        vec2 lanPos = vec2(0.22, 0.76) + (uMouse - 0.5) * 0.012;
        float dLan = length((uv - lanPos) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.70, 0.28) * exp(-dLan * 3.4) * (0.26 + uLanternBoost * 0.22) * flicker;

        float dTea = length((uv - vec2(0.82, 0.16)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.80, 0.44) * exp(-dTea * 5.0) * 0.14;

        col += pixelMotes(uv, 16.0, 0.82, vec3(1.0, 0.84, 0.44), vec3(0.96, 0.62, 0.28), 0.16, 0.72) * 0.72;
      }

      // -------------------------------------------------------------
      // STAGE 01: Top-Down Candlelit Desk — Warm Flickering Brass Candle
      // -------------------------------------------------------------
      else if (uStage < 1.5) {
        float flick = 0.9 + 0.1 * sin(uTime * 5.2 + noise(vec2(uTime * 2.0, 1.0)) * 2.0);
        vec2 cPos = vec2(0.09, 0.88) + (uMouse - 0.5) * 0.015;
        float d = length((uv - cPos) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.74, 0.34) * exp(-d * 2.2) * (0.24 + uCandleBoost * 0.24) * flick;
        float dm = length((uv - uMouse) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.88, 0.62) * exp(-dm * 4.8) * 0.06;
        col += pixelMotes(uv, 7.0, 0.42, vec3(1.0, 0.85, 0.52), vec3(0.92, 0.68, 0.34), 0.1, 0.9) * 0.28;
      }

      // -------------------------------------------------------------
      // STAGE 02: Tea Apothecary — Lantern Cones & Honey Jar Shimmer
      // -------------------------------------------------------------
      else if (uStage < 2.5) {
        float flick = 0.93 + 0.07 * sin(uTime * 4.3);
        float g1 = exp(-length((uv - vec2(0.34, 0.85)) * vec2(1.777, 1.0)) * 3.4);
        float g2 = exp(-length((uv - vec2(0.70, 0.72)) * vec2(1.777, 1.0)) * 3.8);
        col += vec3(1.0, 0.74, 0.32) * (g1 + g2) * 0.20 * flick;
        // Glowing osmanthus honey jar warmth behind calico cat
        float gJar = exp(-length((uv - vec2(0.24, 0.50)) * vec2(1.777, 1.0)) * 5.8);
        col += vec3(1.0, 0.76, 0.28) * gJar * 0.18;
        col += pixelMotes(uv, 13.0, 0.52, vec3(1.0, 0.86, 0.48), vec3(0.95, 0.65, 0.26), 0.12, 0.85) * 0.56;
      }

      // -------------------------------------------------------------
      // STAGE 03: Top-Down Lacquer Writing Desk — Lantern Glow & Sky Lantern Bokeh
      // -------------------------------------------------------------
      else if (uStage < 3.5) {
        float flick = 0.93 + 0.07 * sin(uTime * 4.4);
        float boost = 1.0 + uLanternBoost * 1.45;
        // Top-left glowing paper desk lantern
        float dLan = length((uv - vec2(0.06, 0.78)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.70, 0.28) * exp(-dLan * 2.5) * 0.26 * flick;
        // Top-right bronze basin lantern reflection shimmer
        float dBasin = length((uv - vec2(0.83, 0.74)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.76, 0.36) * exp(-dBasin * 6.5) * (0.14 + uLanternBoost * 0.22);
        // Rising golden motes along top window & desk margins
        float topEdge = smoothstep(0.68, 0.88, uv.y) + smoothstep(0.22, 0.38, abs(uv.x - 0.46)) * 0.45;
        col += pixelMotes(uv, 16.0, 0.72 * boost, vec3(1.0, 0.80, 0.38), vec3(1.0, 0.56, 0.24), 0.08, 0.98) * clamp(topEdge, 0.25, 1.0) * boost;
      }

      // -------------------------------------------------------------
      // STAGE 04: Moonlit Rooftop Hearth — Interactive Firelight & Heat Bloom!
      // -------------------------------------------------------------
      else if (uStage < 4.5) {
        float h = clamp(uHeat, 0.25, 1.0);
        float pulse = 0.88 + 0.12 * sin(uTime * (6.5 + h * 7.5));
        vec2 hearthPos = vec2(0.68, 0.24);
        float dFire = length((uv - hearthPos) * vec2(1.777, 1.0));
        float fireHalo = exp(-dFire * (3.6 - h * 1.25)) * (0.20 + h * 0.42) * pulse;
        col += mix(vec3(1.0, 0.44, 0.12), vec3(1.0, 0.80, 0.32), exp(-dFire * 5.8)) * fireHalo;

        float dLan = length((uv - vec2(0.84, 0.70)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.68, 0.26) * exp(-dLan * 4.4) * 0.22;

        float dMoon = length((uv - vec2(0.65, 0.86)) * vec2(1.777, 1.0));
        col += vec3(0.86, 0.90, 1.0) * exp(-dMoon * 5.2) * 0.16;

        float emberZone = smoothstep(0.45, 0.60, uv.x) * smoothstep(0.88, 0.74, uv.x);
        col += pixelMotes(uv, 15.0, 1.0 + h * 1.8, vec3(1.0, 0.88, 0.46), vec3(1.0, 0.45, 0.16), 0.18, 0.68) * emberZone * (0.55 + h * 0.82);
      }

      // -------------------------------------------------------------
      // STAGE 05: Full-Bleed Pixel Song 青绿山水 — Jade Caustics & Active Cup Glow
      // -------------------------------------------------------------
      else if (uStage < 5.5) {
        float mist = noise(vec2(uv.x * 4.8 - uTime * 0.10, uv.y * 6.5)) * smoothstep(0.28, 0.58, uv.y) * smoothstep(0.80, 0.50, uv.y);
        col += vec3(0.98, 0.95, 0.86) * mist * 0.12;
        // Sparkling sunlit water glints along the lower winding river
        float riverBand = smoothstep(0.02, 0.18, uv.y) * smoothstep(0.46, 0.24, uv.y);
        float glint = pow(noise(vec2(uv.x * 26.0 - uTime * 0.7, uv.y * 18.0)), 5.8) * riverBand;
        col += vec3(0.84, 0.98, 0.92) * glint * 0.52;
        // Warm luminous halo around the currently selected floating cup!
        float dCup = length((uv - uActiveCup) * vec2(1.777, 1.0));
        float cupPulse = 0.82 + 0.18 * sin(uTime * 3.2);
        col += vec3(1.0, 0.86, 0.48) * exp(-dCup * 11.0) * 0.24 * cupPulse;
      }

      // -------------------------------------------------------------
      // STAGE 06: Dawn Moon Window — Volumetric 35° Morning God-Rays & Sunrise Bloom!
      // -------------------------------------------------------------
      else {
        float axis = (uv.y - 0.18) - (uv.x - 0.18) * 0.82;
        float sway = sin(uTime * 0.55) * 0.012;
        float ray1 = exp(-pow((axis - 0.06 + sway) * 7.2, 2.0));
        float ray2 = exp(-pow((axis + 0.18 - sway) * 8.4, 2.0)) * 0.8;
        float rayMask = smoothstep(0.06, 0.68, uv.x) * smoothstep(0.96, 0.62, uv.x) * smoothstep(0.04, 0.36, uv.y);
        float rays = (ray1 + ray2) * rayMask * (0.20 + uSunriseBoost * 0.24);
        col += vec3(1.0, 0.84, 0.48) * rays;

        float dSun = length((uv - vec2(0.74, 0.68)) * vec2(1.777, 1.0));
        col += vec3(1.0, 0.90, 0.58) * exp(-dSun * 3.6) * (0.22 + uSunriseBoost * 0.30);

        col += pixelMotes(uv, 16.0, 0.40, vec3(1.0, 0.94, 0.72), vec3(1.0, 0.80, 0.46), 0.12, 0.84) * (0.35 + 0.85 * (ray1 + ray2));
      }

      // Interactive Click / Pet / Stamp Golden Ripple Ring!
      if (uRippleAge >= 0.0 && uRippleAge < 1.0) {
        float rd = length((uv - uRipplePos) * vec2(1.777, 1.0));
        float radius = uRippleAge * 0.24;
        float ring = exp(-pow((rd - radius) * 42.0, 2.0)) * (1.0 - uRippleAge);
        float core = exp(-rd * 16.0) * (1.0 - uRippleAge) * 0.45;
        col += vec3(1.0, 0.82, 0.42) * (ring * 0.58 + core);
      }

      float alpha = clamp(length(col) * 0.92, 0.0, 0.82);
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
  let ripple = { x: 0.5, y: 0.5, start: -9999 };
  let activeCupUv = { x: 0.22, y: 0.31 };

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
      glow(0.22, 0.24, 0.34, 'rgba(255, 186, 78, 0.26)', 'rgba(255, 146, 48, 0.07)');
      glow(0.82, 0.84, 0.22, 'rgba(255, 206, 118, 0.16)', 'rgba(255, 170, 72, 0.04)');
    } else if (activeStage === 1) {
      glow(0.09, 0.12, 0.42, 'rgba(255, 198, 96, 0.24)', 'rgba(255, 152, 54, 0.07)');
    } else if (activeStage === 2) {
      glow(0.34, 0.15, 0.32, 'rgba(255, 190, 82, 0.24)', 'rgba(255, 148, 48, 0.07)');
      glow(0.70, 0.28, 0.26, 'rgba(255, 184, 78, 0.2)', 'rgba(255, 142, 46, 0.05)');
    } else if (activeStage === 3) {
      glow(0.06, 0.22, 0.38, 'rgba(255, 178, 74, 0.26)', 'rgba(255, 134, 42, 0.07)');
      glow(0.83, 0.26, 0.18, 'rgba(255, 196, 98, 0.18)', 'rgba(255, 152, 56, 0.04)');
    } else if (activeStage === 4) {
      const p = 0.22 + heat * 0.38;
      glow(0.68, 0.76, 0.34 + heat * 0.12, `rgba(255, 142, 42, ${p.toFixed(2)})`, 'rgba(255, 92, 24, 0.08)');
      glow(0.84, 0.30, 0.24, 'rgba(255, 186, 78, 0.22)', 'rgba(255, 142, 44, 0.06)');
    } else if (activeStage === 5) {
      glow(activeCupUv.x, 1.0 - activeCupUv.y, 0.14, 'rgba(255, 224, 132, 0.22)', 'rgba(148, 220, 194, 0.06)');
    } else if (activeStage === 6) {
      ctx2d.save();
      ctx2d.translate(w * 0.70, h * 0.44);
      ctx2d.rotate(-0.56);
      const drawSoftBeam = (cy, thickness, peakAlpha) => {
        const g = ctx2d.createLinearGradient(0, cy - thickness * 0.5, 0, cy + thickness * 0.5);
        g.addColorStop(0, 'rgba(255, 224, 140, 0)');
        g.addColorStop(0.5, `rgba(255, 226, 144, ${peakAlpha})`);
        g.addColorStop(1, 'rgba(255, 224, 140, 0)');
        ctx2d.fillStyle = g;
        ctx2d.fillRect(-w * 0.72, cy - thickness * 0.5, w * 0.92, thickness);
      };
      drawSoftBeam(-h * 0.12, h * 0.20, 0.13);
      drawSoftBeam(h * 0.12, h * 0.24, 0.16);
      ctx2d.restore();
      glow(0.74, 0.32, 0.36, 'rgba(255, 226, 144, 0.22)', 'rgba(255, 198, 102, 0.05)');
    }

    // Ripple in 2D fallback
    const age = (now - ripple.start) / 720;
    if (age >= 0 && age < 1) {
      const rx = ripple.x * w;
      const ry = (1 - ripple.y) * h;
      ctx2d.strokeStyle = `rgba(255, 218, 128, ${((1 - age) * 0.65).toFixed(2)})`;
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, age * Math.min(w, h) * 0.2, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(255, 234, 166, 0.74)';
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
      uLanternBoost: gl.getUniformLocation(prog, 'uLanternBoost'),
      uCandleBoost: gl.getUniformLocation(prog, 'uCandleBoost'),
      uSunriseBoost: gl.getUniformLocation(prog, 'uSunriseBoost'),
      uRipplePos: gl.getUniformLocation(prog, 'uRipplePos'),
      uRippleAge: gl.getUniformLocation(prog, 'uRippleAge'),
      uActiveCup: gl.getUniformLocation(prog, 'uActiveCup')
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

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

    const t = (now - startTime) * 0.001 + 2.4;
    const sceneSt = window.ChabitScenes ? window.ChabitScenes.state : null;
    const heat = sceneSt ? sceneSt.brew.heat : 0.35;
    const lanBoost = sceneSt ? Math.max(sceneSt.share.lanternBoost, sceneSt.hero.lanternBoost) : 0.0;
    const candleBoost = sceneSt ? sceneSt.desk.candleBoost : 0.0;
    const sunriseBoost = sceneSt ? sceneSt.dawn.sunriseBoost : 0.0;
    const rippleAge = (now - ripple.start) / 720;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform1f(locs.uTime, t);
    gl.uniform2f(locs.uRes, canvas.width, canvas.height);
    gl.uniform2f(locs.uMouse, mouseSmooth.x, 1.0 - mouseSmooth.y);
    gl.uniform1f(locs.uStage, activeStage);
    gl.uniform1f(locs.uHeat, heat);
    gl.uniform1f(locs.uLanternBoost, lanBoost);
    gl.uniform1f(locs.uCandleBoost, candleBoost);
    gl.uniform1f(locs.uSunriseBoost, sunriseBoost);
    gl.uniform2f(locs.uRipplePos, ripple.x, ripple.y);
    gl.uniform1f(locs.uRippleAge, rippleAge >= 0 && rippleAge < 1.0 ? rippleAge : -1.0);
    gl.uniform2f(locs.uActiveCup, activeCupUv.x, activeCupUv.y);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function loop(now) {
    renderFrame(now);
    requestAnimationFrame(loop);
  }

  function init3DParallax() {
    const root = document.documentElement;
    root.style.setProperty('--tilt-x', '0');
    root.style.setProperty('--tilt-y', '0');
    root.style.setProperty('--foil-x', '32%');
    root.style.setProperty('--foil-y', '28%');

    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      mouseTarget.x = nx;
      mouseTarget.y = ny;

      const dx = (nx - 0.5) * 2;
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
    },
    triggerRipple(nx, ny) {
      ripple.x = Math.max(0, Math.min(1, nx));
      ripple.y = Math.max(0, Math.min(1, 1.0 - ny));
      ripple.start = performance.now();
    },
    setActiveCup(nx, ny) {
      activeCupUv.x = Math.max(0, Math.min(1, nx));
      activeCupUv.y = Math.max(0, Math.min(1, 1.0 - ny));
    }
  };
})();
