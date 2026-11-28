/* ==========================================================================
   CHABIT PIXEL FX & INTERACTIVE PARTICLE ENGINE (ITERATION 15)
   - Crisp 480x270 native-pixel atmospheric & interactive bursts across all 7 acts
   - Steam bursts, incense smoke, floating Kongming sky lanterns, hearth wind gusts,
     shooting stars, river cup ripples, and pixel-dithered Bayer 4x4 scene wipes
========================================================================== */
(function () {
  const SceneState = {
    hero: { steamBoost: 0, lanternBoost: 0 },
    desk: { incenseBoost: 0, candleBoost: 0 },
    apoth: { sparkleBurst: 0, sparkleX: 118, sparkleY: 132 },
    share: { lanternBoost: 0, basinRipple: 0, lanterns: [] },
    brew: { pouring: false, heat: 0.26, fillLevel: 0, celebrate: 0, shootingStar: 0 },
    remix: { activeCupX: 105, activeCupY: 185, splash: 0 },
    dawn: { steamBoost: 0, sunriseBoost: 0 }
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

  function spawnSkyLanternWave() {
    SceneState.share.lanternBoost = 1.0;
    for (let i = 0; i < 12; i++) {
      SceneState.share.lanterns.push({
        x: 78 + ((i * 31 + Math.random() * 24) % 315),
        y: 62 + Math.random() * 24,
        vy: 6 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 4,
        size: i % 3 === 0 ? 3 : 2,
        phase: Math.random() * 6.28,
        life: 1.0
      });
    }
  }

  function renderHeroFx(ctx, t) {
    const st = SceneState.hero;
    if (st.steamBoost > 0.01) st.steamBoost *= 0.96;
    if (st.lanternBoost > 0.01) st.lanternBoost *= 0.95;

    ctx.clearRect(0, 0, FX_W, FX_H);
    STARS.forEach((s, i) => {
      if (s.y > 76 || i % 2 !== 0) return;
      ctx.globalAlpha = Math.sin(t * 1.6 + s.phase) > 0.25 ? 0.68 : 0.22;
      px(ctx, s.x, s.y, 1, 1, '#f7ebd2');
    });

    // Crisp stepped pixel tea steam above right clay teapot & celadon cups
    const count = Math.round(8 + st.steamBoost * 16);
    for (let i = 0; i < count; i++) {
      const p = (t * (0.28 + st.steamBoost * 0.35) + i / count) % 1;
      const sx = 392 + Math.round(Math.sin(t * 1.7 + i) * (2.5 + p * 4) - p * 5);
      const sy = 212 - Math.round(p * (42 + st.steamBoost * 28));
      ctx.globalAlpha = (p < 0.7 ? 0.42 : 0.16) * (1 + st.steamBoost * 0.7);
      px(ctx, sx, sy, p < 0.45 ? 1 : 2, 1, '#f4e6ca');
    }

    // Golden osmanthus blossom motes drifting near lantern
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.18 + i / 6) % 1;
      const mx = 102 + Math.round(Math.sin(t * 1.2 + i * 2) * 18 + p * 22);
      const my = 52 + Math.round(p * 88);
      ctx.globalAlpha = (0.35 + st.lanternBoost * 0.5) * Math.sin(p * Math.PI);
      px(ctx, mx, my, 1, 1, '#f4cb6a');
    }
    ctx.globalAlpha = 1;
  }

  function renderDeskFx(ctx, t) {
    const st = SceneState.desk;
    if (st.incenseBoost > 0.01) st.incenseBoost *= 0.96;
    if (st.candleBoost > 0.01) st.candleBoost *= 0.95;

    ctx.clearRect(0, 0, FX_W, FX_H);
    // Curling pixel incense smoke rising from bronze burner at top-right (426, 32)
    const wisps = Math.round(7 + st.incenseBoost * 14);
    for (let i = 0; i < wisps; i++) {
      const p = (t * (0.26 + st.incenseBoost * 0.25) + i / wisps) % 1;
      const ix = 426 + Math.round(Math.sin(t * 2.0 + i * 1.1) * (2.5 + p * 6));
      const iy = 36 - Math.round(p * 34);
      ctx.globalAlpha = (1 - p) * (0.34 + st.incenseBoost * 0.48);
      px(ctx, ix, iy, p > 0.5 ? 2 : 1, 1, '#e8dec9');
    }

    // Warm candlelight sparkles near top-left candle (42, 34)
    if (st.candleBoost > 0.05) {
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + t * 2;
        const rad = 6 + (1 - st.candleBoost) * 26;
        ctx.globalAlpha = st.candleBoost * 0.85;
        px(ctx, 42 + Math.cos(ang) * rad, 32 + Math.sin(ang) * rad, 1, 1, '#ffe69e');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderApothecaryFx(ctx, t) {
    const st = SceneState.apoth;
    if (st.sparkleBurst > 0.01) st.sparkleBurst *= 0.94;

    ctx.clearRect(0, 0, FX_W, FX_H);
    for (let i = 0; i < 10; i++) {
      const x = 60 + ((i * 53 + Math.floor(t * 1.8)) % 340);
      const y = 38 + ((i * 31 + Math.round(Math.sin(t * 1.1 + i) * 3)) % 185);
      ctx.globalAlpha = Math.sin(t * 1.8 + i) > 0 ? 0.42 : 0.14;
      px(ctx, x, y, 1, 1, '#f2cf7e');
    }

    if (st.sparkleBurst > 0.04) {
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2 + t * 1.6;
        const rad = 5 + (1 - st.sparkleBurst) * 38;
        ctx.globalAlpha = st.sparkleBurst;
        px(ctx, st.sparkleX + Math.cos(ang) * rad, st.sparkleY + Math.sin(ang) * rad, 2, 2, k % 2 === 0 ? '#fff2be' : '#f4b94c');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderShareFx(ctx, t) {
    const st = SceneState.share;
    if (st.lanternBoost > 0.01) st.lanternBoost *= 0.982;
    if (st.basinRipple > 0.01) st.basinRipple *= 0.94;

    ctx.clearRect(0, 0, FX_W, FX_H);

    // Rising pixel Kongming sky lanterns out the top lattice window!
    for (let i = st.lanterns.length - 1; i >= 0; i--) {
      const l = st.lanterns[i];
      l.y -= l.vy * 0.033;
      l.x += Math.sin(t * 2.2 + l.phase) * 0.25 + l.vx * 0.03;
      l.life -= 0.008;
      if (l.life <= 0 || l.y < -8) {
        st.lanterns.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.min(1, l.life * 1.4);
      px(ctx, l.x - 1, l.y - 1, l.size + 2, l.size + 3, 'rgba(255, 168, 56, 0.35)');
      px(ctx, l.x, l.y, l.size, l.size + 1, '#ffcf6e');
      px(ctx, l.x + Math.floor(l.size / 2), l.y + l.size - 1, 1, 1, '#fff8da');
    }

    // Water reflection ripple inside bronze basin at top-right (398, 70)
    if (st.basinRipple > 0.04) {
      const r = Math.round((1 - st.basinRipple) * 24 + 4);
      ctx.globalAlpha = st.basinRipple * 0.78;
      ctx.strokeStyle = '#ffdf9a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(398, 70, r, r * 0.65, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function renderBrewHearthFx(ctx, t) {
    const st = SceneState.brew;
    const targetHeat = st.pouring ? 1.0 : 0.26 + st.fillLevel * 0.54;
    st.heat += (targetHeat - st.heat) * 0.12;
    if (st.celebrate > 0.01) st.celebrate *= 0.965;
    if (st.shootingStar > 0.01) st.shootingStar *= 0.94;

    ctx.clearRect(0, 0, FX_W, FX_H);

    // Optional interactive shooting star when clicking the crescent moon!
    if (st.shootingStar > 0.05) {
      const sp = 1 - st.shootingStar;
      const sx = 285 - sp * 130;
      const sy = 36 + sp * 42;
      ctx.globalAlpha = st.shootingStar;
      px(ctx, sx, sy, 2, 1, '#fff8dc');
      px(ctx, sx + 3, sy - 1, 4, 1, '#f4d68c');
      px(ctx, sx + 8, sy - 2, 5, 1, 'rgba(244, 214, 140, 0.45)');
    }

    // Wind gust pixel streaks sweeping from painted fan (286, 250) toward stone hearth (318, 214) when fanning!
    if (st.pouring) {
      for (let i = 0; i < 6; i++) {
        const p = (t * 2.8 + i / 6) % 1;
        const gx = 278 + p * 36 + Math.sin(i * 2) * 5;
        const gy = 250 - p * 30;
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.65;
        px(ctx, gx, gy, 4, 1, '#f8e6be');
      }
    }

    // Crisp pixel glowing charcoal coals inside stone hearth
    if (st.heat > 0.26) {
      const coalOn = Math.sin(t * 8.5) > -0.3;
      for (let i = 0; i < 12; i++) {
        const cx = 304 + ((i * 11) % 34);
        const cy = 204 + ((i * 7) % 12);
        ctx.globalAlpha = coalOn ? Math.min(0.95, st.heat * 0.88) : Math.min(0.55, st.heat * 0.5);
        px(ctx, cx, cy, 2, 1, i % 2 === 0 ? '#fff0b8' : '#f29e3d');
      }
    }

    // Crisp 1px hearth sparks drifting upward
    const sparkN = Math.round(8 + st.heat * 26);
    for (let i = 0; i < sparkN; i++) {
      const p = (t * (0.34 + st.heat * 0.72) + i / sparkN) % 1;
      const ex = 304 + ((i * 17) % 38) + Math.round(Math.sin(t * 3.0 + i) * 5);
      const ey = 206 - Math.round(p * (48 + st.heat * 78));
      ctx.globalAlpha = p < 0.72 ? 0.88 : 0.35;
      px(ctx, ex, ey, 1, 1, p < 0.36 ? '#fff2c4' : p < 0.68 ? '#f2cf7e' : '#e45c38');
    }

    // Crisp stepped pixel kettle steam wisps
    const steamN = Math.round(7 + st.heat * 18);
    for (let i = 0; i < steamN; i++) {
      const p = (t * (0.32 + st.heat * 0.52) + i / steamN) % 1;
      const sx = 310 + Math.round(Math.sin(t * 2.2 + i * 1.2) * (3 + p * 7) - p * 6);
      const sy = 166 - Math.round(p * (46 + st.heat * 56));
      ctx.globalAlpha = p < 0.55 ? 0.48 : 0.22;
      px(ctx, sx, sy, p < 0.4 ? 1 : 2, 1, '#f4ebd6');
    }

    if (st.celebrate > 0.04) {
      for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2 + t * 0.9;
        const rad = 18 + (1 - st.celebrate) * 54;
        ctx.globalAlpha = st.celebrate;
        px(ctx, 326 + Math.cos(ang) * rad, 174 + Math.sin(ang) * rad * 0.65, 2, 2, k % 2 === 0 ? '#f6d680' : '#fff5d6');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderRemixFx(ctx, t) {
    const st = SceneState.remix;
    if (st.splash > 0.01) st.splash *= 0.94;
    ctx.clearRect(0, 0, FX_W, FX_H);

    // Gentle sunlit jade ripples drifting around the selected floating teacup!
    const pulse = (t * 0.75) % 1;
    ctx.strokeStyle = '#fff3cf';
    ctx.lineWidth = 1;
    ctx.globalAlpha = (1 - pulse) * 0.62;
    ctx.beginPath();
    ctx.ellipse(st.activeCupX, st.activeCupY, 6 + pulse * 14, 3 + pulse * 6, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (st.splash > 0.05) {
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + t * 1.4;
        const rad = 6 + (1 - st.splash) * 26;
        ctx.globalAlpha = st.splash;
        px(ctx, st.activeCupX + Math.cos(ang) * rad, st.activeCupY + Math.sin(ang) * rad * 0.55, 2, 2, i % 2 === 0 ? '#fff2be' : '#96d9c2');
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderMoonWindowFx(ctx, t) {
    const st = SceneState.dawn;
    if (st.steamBoost > 0.01) st.steamBoost *= 0.96;
    if (st.sunriseBoost > 0.01) st.sunriseBoost *= 0.97;

    ctx.clearRect(0, 0, FX_W, FX_H);
    // Delicate 1x1 sunlit golden dust motes drifting inside morning sunbeams
    for (let i = 0; i < 14; i++) {
      const p = (t * 0.09 + i / 14) % 1;
      const mx = 148 + ((i * 29 + Math.floor(t * 2.5)) % 210);
      const my = 72 + ((i * 19) % 136) + Math.round(Math.sin(t * 1.1 + i) * 2);
      ctx.globalAlpha = Math.sin(p * Math.PI) > 0.3 ? 0.44 : 0.16;
      px(ctx, mx, my, 1, 1, '#fff3d4');
    }

    // Crisp 1px pixel steam wisps over sunlit celadon teacup on tray (322, 206)
    const count = Math.round(7 + st.steamBoost * 16);
    for (let i = 0; i < count; i++) {
      const p = (t * (0.26 + st.steamBoost * 0.32) + i / count) % 1;
      const sx = 322 + Math.round(Math.sin(t * 1.6 + i) * 2.5 - p * 3);
      const sy = 208 - Math.round(p * (34 + st.steamBoost * 24));
      ctx.globalAlpha = (p < 0.65 ? 0.38 : 0.16) * (1 + st.steamBoost * 0.65);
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
      { id: 'canvas-fx-01', stage: 1, fn: renderDeskFx },
      { id: 'canvas-fx-02', stage: 2, fn: renderApothecaryFx },
      { id: 'canvas-fx-03', stage: 3, fn: renderShareFx },
      { id: 'canvas-brew-hearth', stage: 4, fn: renderBrewHearthFx },
      { id: 'canvas-fx-05', stage: 5, fn: renderRemixFx },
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
    drawPixelQR,
    spawnSkyLanternWave
  };
})();
