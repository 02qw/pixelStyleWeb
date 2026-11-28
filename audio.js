/* ==========================================================================
   CHABIT SYNTHETIC PIXEL & TEAHOUSE SOUND ENGINE (ITERATION 15)
   Zero-dependency Web Audio synth: pentatonic chimes, cat purr-chirp,
   wooden stamp thud, paper rustle, incense bell, water ripple, steam puff.
========================================================================== */
(function () {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'square', volume = 0.055, delay = 0, slideTo = null) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playNoise(duration, volume = 0.03, filterFreq = 1200, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const sampleCount = Math.max(1, Math.floor(audio.sampleRate * duration));
    const buffer = audio.createBuffer(1, sampleCount, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
    }
    const src = audio.createBufferSource();
    src.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(1.4, now);
    const gain = audio.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    src.start(now);
  }

  window.ChabitAudio = {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    blip() {
      playTone(587.33, 0.055, 'triangle', 0.042);
      playTone(880, 0.05, 'triangle', 0.036, 0.03);
    },
    select() {
      playTone(523.25, 0.06, 'triangle', 0.045);
      playTone(659.25, 0.08, 'triangle', 0.042, 0.04);
    },
    collect() {
      playTone(523.25, 0.07, 'triangle', 0.048, 0);
      playTone(659.25, 0.07, 'triangle', 0.048, 0.055);
      playTone(783.99, 0.09, 'triangle', 0.05, 0.11);
      playTone(1046.5, 0.18, 'sine', 0.055, 0.17);
    },
    stampThud() {
      playTone(135, 0.09, 'sine', 0.09, 0, 58);
      playNoise(0.07, 0.045, 720, 0.01);
      playTone(659.25, 0.1, 'triangle', 0.032, 0.055);
    },
    paperRustle() {
      playNoise(0.11, 0.04, 2400, 0);
      playTone(740, 0.045, 'sine', 0.022, 0.03);
    },
    catPurr() {
      // Gentle playful meow-chirp + soft warm purr vibration
      playTone(620, 0.12, 'sine', 0.045, 0, 880);
      playTone(760, 0.11, 'triangle', 0.032, 0.09, 640);
      playTone(118, 0.24, 'triangle', 0.035, 0.14, 108);
    },
    incenseChime() {
      playTone(1174.66, 0.36, 'sine', 0.04, 0);
      playTone(1760.0, 0.26, 'sine', 0.022, 0.02);
    },
    waterRipple() {
      playTone(587.33, 0.14, 'sine', 0.048, 0, 783.99);
      playTone(1046.5, 0.2, 'sine', 0.032, 0.06);
    },
    steamPuff() {
      playNoise(0.24, 0.038, 1900, 0);
      playTone(440, 0.1, 'sine', 0.02, 0.04, 523.25);
    },
    pourTick(progress) {
      const freq = 260 + progress * 380;
      playTone(freq, 0.05, 'triangle', 0.036);
      if (progress > 0.62) {
        playNoise(0.05, 0.022, 1600 + progress * 800, 0);
      }
    },
    perfect() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => playTone(n, 0.16, 'triangle', 0.05, i * 0.065));
    },
    fail() {
      playTone(260, 0.12, 'sawtooth', 0.035, 0);
      playTone(196, 0.18, 'sawtooth', 0.035, 0.1);
    },
    lantern() {
      playTone(698.46, 0.1, 'sine', 0.048, 0);
      playTone(880.0, 0.12, 'sine', 0.048, 0.075);
      playTone(1174.66, 0.24, 'sine', 0.052, 0.16);
    },
    sceneShift(forward = true) {
      if (forward) {
        playTone(392.0, 0.055, 'triangle', 0.036, 0);
        playTone(523.25, 0.065, 'triangle', 0.036, 0.045);
        playTone(659.25, 0.09, 'sine', 0.04, 0.095);
      } else {
        playTone(659.25, 0.055, 'triangle', 0.036, 0);
        playTone(523.25, 0.065, 'triangle', 0.036, 0.045);
        playTone(392.0, 0.09, 'sine', 0.04, 0.095);
      }
    }
  };
})();
