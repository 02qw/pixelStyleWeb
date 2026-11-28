/* ==========================================================================
   CHABIT 8-BIT CHIPTUNE WEB AUDIO ENGINE
   Zero-dependency retro synth effects (blips, tea chimes, pour fizz, fanfare).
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

  function playTone(freq, duration, type = 'square', volume = 0.06, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.ChabitAudio = {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    blip() {
      playTone(587.33, 0.055, 'square', 0.04);
      playTone(880, 0.05, 'triangle', 0.04, 0.03);
    },
    select() {
      playTone(440, 0.05, 'square', 0.045);
      playTone(659.25, 0.07, 'square', 0.04, 0.04);
    },
    collect() {
      playTone(523.25, 0.06, 'square', 0.05, 0);
      playTone(659.25, 0.06, 'square', 0.05, 0.055);
      playTone(783.99, 0.08, 'square', 0.05, 0.11);
      playTone(1046.5, 0.16, 'triangle', 0.06, 0.17);
    },
    pourTick(progress) {
      const freq = 260 + progress * 340;
      playTone(freq, 0.045, 'triangle', 0.035);
    },
    perfect() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => playTone(n, 0.12, 'square', 0.045, i * 0.065));
    },
    fail() {
      playTone(260, 0.11, 'sawtooth', 0.045, 0);
      playTone(196, 0.18, 'sawtooth', 0.045, 0.1);
    },
    lantern() {
      playTone(698.46, 0.08, 'triangle', 0.05, 0);
      playTone(880.0, 0.1, 'triangle', 0.05, 0.07);
      playTone(1174.66, 0.18, 'triangle', 0.05, 0.15);
    },
    sceneShift(forward = true) {
      if (forward) {
        playTone(392.0, 0.055, 'triangle', 0.04, 0);
        playTone(523.25, 0.065, 'square', 0.032, 0.045);
        playTone(659.25, 0.08, 'triangle', 0.038, 0.095);
      } else {
        playTone(659.25, 0.055, 'triangle', 0.04, 0);
        playTone(523.25, 0.065, 'square', 0.032, 0.045);
        playTone(392.0, 0.08, 'triangle', 0.038, 0.095);
      }
    }
  };
})();
