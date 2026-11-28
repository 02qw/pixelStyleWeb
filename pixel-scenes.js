/* ==========================================================================
   CHABIT PIXEL FX & TRANSITION ENGINE (ITERATION 11 — STRICT NATIVE-GRID PIXELS)
   - Crisp stepped-pixel twilight stars, lantern motes, hearth sparks & pixel steam
   - ZERO soft blur, ZERO smooth gradients — 100% unified 480x270 pixel physics
   - Warm umber + cinnabar woodblock 19x19 pixel QR matrix
   - Crisp Bayer 4x4 seamless pixel transition curtain
========================================================================== */
(function () {
  const SceneState = {
    share: { lanternBoost: 0 },
    brew: { pouring: false, heat: 0.24, fillLevel: 0, celebrate: 0 }
  };

  function px(ctx, x, y, w, h, col) {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  const FX_W = 480;
  const FX_H = 270;

  const STARS = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 73 + 23) % FX_W,
    y: (i * 31 + 13) % 92,
    phase: i * 0.9
  }));

  function renderHeroFx(ctx, t) {
    ctx.clearRect(0, 0, FX_W, FX_H);
    STARS.forEach((s, i) => {
      if (s.y > 70 || i % 2 !== 0) return;
      const blink = Math.sin(t * 1.6 + s.phase) > 0.25 ? 0.65 : 0.25;
      ctx.globalAlpha = blink;
      px(ctx, s.x, s.y, 1, 1, '#f7ebd2');
    });
    // Crisp stepped pixel tea steam above right clay teapot
    for (let i = 0; i < 7; i++) {
      const p = (t * 0.28 + i / 7) % 1;
      const sx = 366 + Math.round(Math.sin(t * 1.5 + i) * 2.5 - p * 4);
      const sy = 194 - Math.round(p * 38);
      ctx.globalAlpha = p < 0.7 ? 0.35 : 0.16;
      px(ctx, sx, sy, 1, 1, '#efe0c2');
    }
    ctx.globalAlpha = 1;
  }

  function renderApothecaryFx(ctx, t) {
    ctx.clearRect(0, 0, FX_W, FX_H);
    for (let i = 0; i < 8; i++) {
      const x = 60 + ((i * 53 + Math.floor(t * 1.6)) % 330);
      const y = 38 + ((i * 31 + Math.round(Math.sin(t * 1.1 + i) * 3)) % 175);
      ctx.globalAlpha = Math.sin(t * 1.8 + i) > 0 ? 0.38 : 0.14;
      px(ctx, x, y, 1, 1, '#f2cf7e');
    }
    ctx.globalAlpha = 1;
  }

  function renderShareFx(ctx, t) {
    ctx.clearRect(0, 0, FX_W, FX_H);
    const boost = SceneState.share.lanternBoost;
    if (SceneState.share.lanternBoost > 0.01) SceneState.share.lanternBoost *= 0.96;

    if (boost > 0.03) {
      for (let i = 0; i < 24; i++) {
        const p = (t * 0.58 + i / 24) % 1;
        const x = 36 + ((i * 41) % 408) + Math.round(Math.sin(t * 2.2 + i) * 6);
        const y = 262 - Math.round(p * 235);
        ctx.globalAlpha = (1 - p) * boost * 0.9;
        px(ctx, x, y, 2, 2, i % 3 === 0 ? '#fff2cc' : '#f2cf7e');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderBrewHearthFx(ctx, t) {
    const st = SceneState.brew;
    const targetHeat = st.pouring ? 1.0 : 0.24 + st.fillLevel * 0.52;
    st.heat += (targetHeat - st.heat) * 0.12;
    if (st.celebrate > 0.01) st.celebrate *= 0.965;

    ctx.clearRect(0, 0, FX_W, FX_H);

    // Crisp pixel glowing charcoal coals inside stone hearth
    if (st.heat > 0.26) {
      const coalOn = Math.sin(t * 8.0) > -0.3;
      for (let i = 0; i < 10; i++) {
        const cx = 294 + ((i * 11) % 28);
        const cy = 222 + ((i * 7) % 8);
        ctx.globalAlpha = coalOn ? Math.min(0.9, st.heat * 0.85) : Math.min(0.55, st.heat * 0.5);
        px(ctx, cx, cy, 2, 1, i % 2 === 0 ? '#fff0b8' : '#f29e3d');
      }
    }

    // Crisp 1px hearth sparks drifting upward
    const sparkN = Math.round(7 + st.heat * 22);
    for (let i = 0; i < sparkN; i++) {
      const p = (t * (0.34 + st.heat * 0.64) + i / sparkN) % 1;
      const ex = 292 + ((i * 17) % 34) + Math.round(Math.sin(t * 3.0 + i) * 4);
      const ey = 224 - Math.round(p * (46 + st.heat * 70));
      ctx.globalAlpha = p < 0.72 ? 0.85 : 0.35;
      px(ctx, ex, ey, 1, 1, p < 0.36 ? '#fff2c4' : p < 0.68 ? '#f2cf7e' : '#d95d46');
    }

    // Crisp stepped pixel steam wisps (1x1 & 2x1 discrete blocks, zero soft blur!)
    const steamN = Math.round(6 + st.heat * 14);
    for (let i = 0; i < steamN; i++) {
      const p = (t * (0.3 + st.heat * 0.45) + i / steamN) % 1;
      const sx = 289 + Math.round(Math.sin(t * 2.0 + i * 1.2) * (2.5 + p * 6) - p * 5);
      const sy = 192 - Math.round(p * (44 + st.heat * 50));
      ctx.globalAlpha = p < 0.55 ? 0.42 : 0.2;
      px(ctx, sx, sy, p < 0.4 ? 1 : 2, 1, '#efe4cc');
    }

    if (st.celebrate > 0.04) {
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2 + t * 0.7;
        const rad = 22 + (1 - st.celebrate) * 48;
        ctx.globalAlpha = st.celebrate;
        px(ctx, 308 + Math.cos(ang) * rad, 188 + Math.sin(ang) * rad * 0.65, 2, 2, k % 2 === 0 ? '#f2cf7e' : '#fff2cc');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderMoonWindowFx(ctx, t) {
    ctx.clearRect(0, 0, FX_W, FX_H);
    // Delicate 1x1 sunlit dust motes drifting cleanly inside morning sunbeams
    for (let i = 0; i < 10; i++) {
      const p = (t * 0.09 + i / 10) % 1;
      const mx = 176 + ((i * 29 + Math.floor(t * 2.5)) % 210);
      const my = 74 + ((i * 19) % 118) + Math.round(Math.sin(t * 1.1 + i) * 2);
      ctx.globalAlpha = Math.sin(p * Math.PI) > 0.3 ? 0.36 : 0.14;
      px(ctx, mx, my, 1, 1, '#fff3d4');
    }
    // Crisp 1px pixel steam wisps over sunlit celadon teacup
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.25 + i / 6) % 1;
      const sx = 364 + Math.round(Math.sin(t * 1.5 + i) * 2 - p * 2);
      const sy = 222 - Math.round(p * 28);
      ctx.globalAlpha = p < 0.65 ? 0.34 : 0.16;
      px(ctx, sx, sy, 1, 1, '#fff6e2');
    }
    ctx.globalAlpha = 1;
  }

  function drawPixelQR(canvas, seed = 42, darkCol = '#453022', lightCol = '#efe1c4', accentCol = '#ad3a26') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const N = 19;
    const cell = Math.floor(canvas.width / N);
    ctx.fillStyle = lightCol;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    function finder(ox, oy) {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || x === 6 || y === 0 || y === 6;
          const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (border) {
            ctx.fillStyle = darkCol;
            ctx.fillRect((ox + x) * cell, (oy + y) * cell, cell, cell);
          } else if (core) {
            ctx.fillStyle = accentCol || darkCol;
            ctx.fillRect((ox + x) * cell, (oy + y) * cell, cell, cell);
          }
        }
      }
    }

    finder(1, 1);
    finder(11, 1);
    finder(1, 11);

    ctx.fillStyle = darkCol;
    for (let i = 8; i <= 10; i++) {
      if (i % 2 === 0) {
        ctx.fillRect(i * cell, 7 * cell, cell, cell);
        ctx.fillRect(7 * cell, i * cell, cell, cell);
      }
    }

    let v = seed * 131 + 19;
    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < N - 1; x++) {
        const inFinder = (x < 9 && y < 9) || (x > 9 && y < 9) || (x < 9 && y > 9);
        if (inFinder) continue;
        v = (v * 37 + x * 11 + y * 17) % 997;
        if (v % 2 === 0) ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
  }

  const BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];

  let transitionRaf = null;
  function playPixelTransition(direction, onMidpoint, onComplete) {
    const cvs = document.getElementById('scene-transition-canvas');
    if (!cvs) {
      if (onMidpoint) onMidpoint();
      if (onComplete) onComplete();
      return;
    }
    const ctx = cvs.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const tw = cvs.width;
    const th = cvs.height;

    cancelAnimationFrame(transitionRaf);
    const totalMs = 340;
    const start = performance.now();
    let swapped = false;

    function step(now) {
      const p = Math.min(1, (now - start) / totalMs);
      ctx.clearRect(0, 0, tw, th);

      if (p >= 0.5 && !swapped) {
        swapped = true;
        if (onMidpoint) onMidpoint();
      }

      const forward = direction >= 0;
      const closing = p < 0.5;
      const phase = closing ? p * 2 : (p - 0.5) * 2;

      for (let y = 0; y < th; y++) {
        for (let x = 0; x < tw; x++) {
          const nx = forward ? x / tw : 1 - x / tw;
          const diag = nx * 0.8 + (y / th) * 0.2;
          const bayer = BAYER4[y & 3][x & 3] / 16;

          if (closing) {
            const front = phase * 1.32;
            const d = front - diag;
            if (d > 0.13) {
              ctx.fillStyle = '#120c09';
              ctx.fillRect(x, y, 1, 1);
            } else if (d > 0 && d / 0.13 > bayer) {
              ctx.fillStyle = d < 0.045 ? '#d49b46' : d < 0.085 ? '#ad3a26' : '#211712';
              ctx.fillRect(x, y, 1, 1);
            }
          } else {
            const front = phase * 1.32;
            const d = diag - front;
            if (d > 0.02) {
              ctx.fillStyle = '#120c09';
              ctx.fillRect(x, y, 1, 1);
            } else if (d > -0.11 && (d + 0.11) / 0.13 > bayer) {
              ctx.fillStyle = d > -0.035 ? '#d49b46' : d > -0.075 ? '#ad3a26' : '#211712';
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }

      if (p < 1) {
        transitionRaf = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, tw, th);
        if (onComplete) onComplete();
      }
    }

    transitionRaf = requestAnimationFrame(step);
  }

  const activeRunners = [];
  let activeStageIdx = 0;

  function setActiveStage(idx) {
    activeStageIdx = idx;
  }

  function initScenes() {
    const bindings = [
      { id: 'canvas-fx-00', stage: 0, fn: renderHeroFx },
      { id: 'canvas-fx-01', stage: 1, fn: renderApothecaryFx },
      { id: 'canvas-fx-02', stage: 2, fn: renderApothecaryFx },
      { id: 'canvas-fx-03', stage: 3, fn: renderShareFx },
      { id: 'canvas-brew-hearth', stage: 4, fn: renderBrewHearthFx },
      { id: 'canvas-fx-06', stage: 6, fn: renderMoonWindowFx }
    ];

    bindings.forEach((b) => {
      const el = document.getElementById(b.id);
      if (!el) return;
      const ctx = el.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      activeRunners.push({ stage: b.stage, ctx, fn: b.fn });
    });

    let last = 0;
    function loop(now) {
      requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      const t = now * 0.001;
      for (const r of activeRunners) {
        if (r.stage === activeStageIdx) r.fn(r.ctx, t);
      }
    }
    requestAnimationFrame(loop);
  }

  window.ChabitScenes = {
    state: SceneState,
    init: initScenes,
    setActiveStage,
    playPixelTransition,
    drawPixelQR
  };
})();
