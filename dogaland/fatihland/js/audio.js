/* =========================================================
   DOGALAND v3.0 — Procedural Web Audio Sound & Holiday Music Engine
   Adds liquid pour, ice clink, mop swish, critic chime &
   toggleable cozy New Year celesta/pad background music loop
   ========================================================= */
window.DOGALAND_AUDIO = (() => {
  let ctx = null;
  let muted = false;

  // Holiday background music state
  let musicEnabled = true;
  let musicRunning = false;
  let musicTimer = null;
  let musicGain = null;
  let stepIndex = 0;
  let nextStepTime = 0;

  // Note frequencies (Hz)
  const N = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
  };

  // Cozy New Year Medley (Auld Lang Syne + Jingle Bells + We Wish You a Merry New Year)
  // Each step = 0.38s (gentle ~79 BPM music-box feel)
  const STEP_DUR = 0.38;
  const MELODY = [
    // Phrase 1: Auld Lang Syne (warm & nostalgic)
    [N.C4, [N.F3, N.A3, N.C4]],
    [N.F4, null],
    [N.F4, null],
    [N.F4, null],
    [N.A4, [N.C3, N.G3, N.C4]],
    [N.G4, null],
    [N.F4, null],
    [N.G4, null],
    [N.A4, [N.F3, N.A3, N.C4]],
    [N.F4, null],
    [N.F4, null],
    [N.A4, null],
    [N.C5, [N.G3, N.B3, N.D4]],
    [N.D5, null],
    [N.D5, null],
    [0, null],
    // Phrase 2: Auld Lang Syne resolve
    [N.D5, [N.Bb4 / 2, N.D3, N.F3]],
    [N.C5, null],
    [N.A4, null],
    [N.A4, null],
    [N.F4, [N.C3, N.G3, N.C4]],
    [N.G4, null],
    [N.F4, null],
    [N.G4, null],
    [N.A4, [N.D3, N.F3, N.A3]],
    [N.F4, null],
    [N.D4, null],
    [N.D4, null],
    [N.C4, [N.C3, N.G3, N.C4]],
    [N.F4, [N.F3, N.A3, N.C4]],
    [N.F4, null],
    [0, null],
    // Phrase 3: Gentle Jingle Bells sparkle
    [N.A4, [N.F3, N.A3, N.C4]],
    [N.A4, null],
    [N.A4, null],
    [0, null],
    [N.A4, [N.F3, N.A3, N.C4]],
    [N.A4, null],
    [N.A4, null],
    [0, null],
    [N.A4, [N.C3, N.G3, N.C4]],
    [N.C5, null],
    [N.F4, null],
    [N.G4, null],
    [N.A4, [N.F3, N.A3, N.C4]],
    [0, null],
    [0, null],
    [0, null],
    // Phrase 4: Warm winter resolution
    [N.Bb4, [N.Bb4 / 2, N.D3, N.F3]],
    [N.Bb4, null],
    [N.Bb4, null],
    [N.Bb4, null],
    [N.Bb4, [N.F3, N.A3, N.C4]],
    [N.A4, null],
    [N.A4, null],
    [N.A4, null],
    [N.G4, [N.C3, N.G3, N.C4]],
    [N.G4, null],
    [N.A4, null],
    [N.G4, null],
    [N.F4, [N.F3, N.A3, N.C4]],
    [N.C5, null],
    [0, null],
    [0, null],
  ];

  function ensureCtx(forMusic = false) {
    if (muted && !forMusic) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (ctx && !musicGain) {
      musicGain = ctx.createGain();
      musicGain.gain.value = (musicEnabled && !muted) ? 0.11 : 0;
      musicGain.connect(ctx.destination);
    }
    return ctx;
  }

  function updateMusicGain() {
    if (!ctx || !musicGain) return;
    const target = (musicEnabled && !muted) ? 0.11 : 0.0001;
    try {
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setTargetAtTime(target, ctx.currentTime, 0.06);
    } catch {}
  }

  function playMusicBell(c, freq, time) {
    if (!freq || !musicGain) return;
    // Soft celesta / music-box tone (fundamental + delicate harmonic)
    const osc = c.createOscillator();
    const osc2 = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.28, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.85);

    const g2 = c.createGain();
    g2.gain.value = 0.09;

    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(musicGain);

    osc.start(time);
    osc2.start(time);
    osc.stop(time + 0.88);
    osc2.stop(time + 0.88);
  }

  function playMusicChord(c, freqs, time) {
    if (!freqs || !musicGain) return;
    freqs.forEach((f) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, time);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.085, time + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, time + STEP_DUR * 3.8);
      osc.connect(g);
      g.connect(musicGain);
      osc.start(time);
      osc.stop(time + STEP_DUR * 4.0);
    });
  }

  function scheduleMusic() {
    if (!musicEnabled || muted || !ctx) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (ctx.state === 'suspended') return;
    // Prevent ear-splitting note burst after mobile/desktop background tab sleep
    if (nextStepTime < ctx.currentTime - 0.45) {
      nextStepTime = ctx.currentTime + 0.06;
    }
    while (nextStepTime < ctx.currentTime + 0.35) {
      const [mel, chord] = MELODY[stepIndex % MELODY.length];
      if (mel) playMusicBell(ctx, mel, nextStepTime);
      if (chord) playMusicChord(ctx, chord, nextStepTime);
      nextStepTime += STEP_DUR;
      stepIndex = (stepIndex + 1) % MELODY.length;
    }
  }

  function startMusicIfEnabled() {
    if (!musicEnabled || muted) return;
    const c = ensureCtx(true);
    if (!c) return;
    updateMusicGain();
    if (!musicRunning) {
      musicRunning = true;
      nextStepTime = c.currentTime + 0.08;
      musicTimer = setInterval(scheduleMusic, 120);
      scheduleMusic();
    }
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    musicRunning = false;
    updateMusicGain();
  }

  function setMusicEnabled(val) {
    musicEnabled = !!val;
    if (musicEnabled) {
      if (muted) muted = false;
      startMusicIfEnabled();
    } else {
      stopMusicLoop();
    }
    return musicEnabled;
  }

  function toggleMusic() {
    return setMusicEnabled(!musicEnabled);
  }

  function isMusicEnabled() {
    return musicEnabled && !muted;
  }

  // Mobile iOS/Android & Desktop resilient gesture unlock (stays armed until AudioContext is running)
  function unlockOnGesture() {
    const c = ensureCtx(true);
    if (musicEnabled && !muted) startMusicIfEnabled();
    if (c && c.state === 'running') {
      ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach((ev) =>
        window.removeEventListener(ev, unlockOnGesture)
      );
    }
  }
  if (typeof window !== 'undefined') {
    ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach((ev) =>
      window.addEventListener(ev, unlockOnGesture, { passive: true })
    );
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.visibilityState === 'visible') {
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        if (musicRunning) nextStepTime = ctx.currentTime + 0.08;
      }
    });
  }

  function tone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function playChop() { tone(240, 0.05, 'triangle', 0.11); tone(510, 0.035, 'square', 0.03, 0.01); }
  function playSizzle() {
    const c = ensureCtx();
    if (!c) return;
    const buf = c.createBuffer(1, c.sampleRate * 0.14, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.55));
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.value = 2100;
    const g = c.createGain();
    g.gain.value = 0.045;
    src.connect(flt); flt.connect(g); g.connect(c.destination);
    src.start();
  }
  function playPour() {
    tone(420, 0.08, 'sine', 0.06);
    tone(580, 0.09, 'sine', 0.055, 0.05);
    tone(740, 0.07, 'triangle', 0.04, 0.1);
  }
  function playMop() {
    tone(190, 0.09, 'sine', 0.06);
    tone(270, 0.08, 'triangle', 0.05, 0.06);
  }
  function playShake() { tone(660, 0.045, 'triangle', 0.055); tone(920, 0.045, 'triangle', 0.045, 0.04); }
  function playDing() { tone(880, 0.2, 'sine', 0.085); tone(1320, 0.28, 'sine', 0.065, 0.06); }
  function playCash() { tone(1046, 0.11, 'triangle', 0.085); tone(1318, 0.14, 'triangle', 0.085, 0.07); tone(1568, 0.26, 'sine', 0.09, 0.14); }
  function playOrderBell() { tone(740, 0.14, 'sine', 0.075); tone(988, 0.2, 'sine', 0.075, 0.1); }
  function playCourierHorn() { tone(440, 0.11, 'sawtooth', 0.045); tone(440, 0.14, 'sawtooth', 0.045, 0.15); }
  function playError() { tone(195, 0.14, 'sawtooth', 0.065); tone(150, 0.18, 'sawtooth', 0.065, 0.1); }
  function playLevelUp() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.24, 'triangle', 0.085, i * 0.09)); }
  function toggleMute() {
    muted = !muted;
    if (muted) stopMusicLoop();
    else if (musicEnabled) startMusicIfEnabled();
    return muted;
  }

  return {
    playChop, playSizzle, playPour, playMop, playShake,
    playDing, playCash, playOrderBell, playCourierHorn, playError, playLevelUp,
    toggleMute, toggleMusic, setMusicEnabled, isMusicEnabled, startMusicIfEnabled,
  };
})();
