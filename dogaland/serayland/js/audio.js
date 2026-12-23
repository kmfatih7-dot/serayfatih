/* =========================================================
   SERAYLAND v3.0 — Zengin Polifonik Yılbaşı Synth + Yerel
   MP3/AAC Çalar + Görünür Mini YouTube Radyo Desteği
   ========================================================= */
window.SERAY_AUDIO = (() => {
  let ctx = null;
  let masterGain = null;
  let volume = 0.55;
  let musicOn = true;
  let sfxOn = true;
  let synthMode = 'jingle_jazz';
  let externalActive = false;
  let musicTimer = null;
  let stepIdx = 0;

  // HTML5 Audio element for user-loaded local tracks (MP3/AAC/WAV — e.g. nena.aac, Emir Can İğrek, Canozan!)
  let htmlAudio = null;

  // Rich holiday polyphonic arrangements (melody + harmony + warm bass + gentle sleigh bell)
  const TRACKS = {
    jingle_jazz: {
      tempo: 390,
      melody: [659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0, 659.25, 783.99, 523.25, 587.33, 659.25, 0, 0, 0, 698.46, 698.46, 698.46, 698.46, 698.46, 659.25, 659.25, 659.25, 659.25, 587.33, 587.33, 659.25, 587.33, 0, 783.99, 0],
      chords: [[261.63, 329.63, 392.00, 493.88], [220.00, 261.63, 329.63, 392.00], [174.61, 220.00, 261.63, 329.63], [196.00, 246.94, 293.66, 349.23]],
      wave: 'triangle',
      bell: true,
    },
    wish_xmas: {
      tempo: 420,
      melody: [392.00, 523.25, 523.25, 587.33, 523.25, 493.88, 440.00, 440.00, 440.00, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392.00, 392.00, 659.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440.00],
      chords: [[261.63, 329.63, 392.00], [174.61, 220.00, 261.63], [196.00, 246.94, 293.66], [220.00, 261.63, 329.63]],
      wave: 'sine',
      bell: true,
    },
    istanbul_lofi: {
      tempo: 520,
      melody: [523.25, 0, 659.25, 783.99, 987.77, 880.00, 659.25, 0, 587.33, 698.46, 880.00, 783.99, 659.25, 0, 493.88, 523.25],
      chords: [[174.61, 220.00, 261.63, 329.63], [164.81, 196.00, 246.94, 293.66], [146.83, 174.61, 220.00, 261.63], [130.81, 164.81, 196.00, 246.94]],
      wave: 'sine',
      bell: false,
    },
    silent_snow: {
      tempo: 580,
      melody: [392.00, 440.00, 392.00, 329.63, 0, 392.00, 440.00, 392.00, 329.63, 0, 587.33, 587.33, 493.88, 0, 523.25, 523.25, 392.00, 0],
      chords: [[261.63, 329.63, 392.00], [196.00, 246.94, 293.66], [174.61, 220.00, 261.63], [261.63, 329.63, 392.00]],
      wave: 'triangle',
      bell: true,
    },
  };

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = volume;
        masterGain.connect(ctx.destination);
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, Number(v)));
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
    if (htmlAudio) htmlAudio.volume = volume;
  }

  function playNote(freq, dur, type, vol, delay = 0) {
    if (!freq || freq <= 0) return;
    const c = ensure();
    if (!c || !masterGain) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  function playSleighBell() {
    const c = ensure();
    if (!c || !masterGain) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3600 + Math.random() * 600, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.014, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function stopHtmlAudio() {
    if (htmlAudio) {
      htmlAudio.pause();
      htmlAudio.currentTime = 0;
    }
  }

  function playLocalFile(fileUrl) {
    stopMusic();
    externalActive = true;
    if (!htmlAudio) {
      htmlAudio = new Audio();
      htmlAudio.loop = true;
    }
    htmlAudio.src = fileUrl;
    htmlAudio.volume = volume;
    htmlAudio.play().catch(() => {});
  }

  function startMusic() {
    stopMusic();
    if (!musicOn || externalActive) return;
    ensure();
    const tr = TRACKS[synthMode] || TRACKS.jingle_jazz;
    musicTimer = setInterval(() => {
      if (!musicOn || externalActive || !ctx || ctx.state !== 'running') return;
      const note = tr.melody[stepIdx % tr.melody.length];
      if (note > 0) {
        playNote(note, (tr.tempo / 1000) * 1.35, tr.wave, 0.055);
        playNote(note * 2, 0.18, 'sine', 0.012); // sparkling overtone
      }
      if (stepIdx % 4 === 0) {
        const chord = tr.chords[(Math.floor(stepIdx / 4)) % tr.chords.length];
        chord.forEach((f, idx) => playNote(f, (tr.tempo / 1000) * 3.8, 'sine', 0.022, idx * 0.02));
      }
      if (tr.bell && stepIdx % 2 === 0) playSleighBell();
      stepIdx++;
    }, tr.tempo);
  }

  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  }

  function setSynthMode(mode) {
    stopHtmlAudio();
    synthMode = TRACKS[mode] ? mode : 'jingle_jazz';
    externalActive = false;
    musicOn = true;
    stepIdx = 0;
    startMusic();
  }

  function setExternalActive(active) {
    externalActive = !!active;
    if (externalActive) {
      stopMusic();
      stopHtmlAudio();
    } else if (musicOn) {
      startMusic();
    }
  }

  function stopAll() {
    musicOn = false;
    externalActive = false;
    stopMusic();
    stopHtmlAudio();
  }

  // --- v7.0 PROCEDURAL AMBIENT SOUNDSCAPES (Fireplace Crackle / Marmara Sea Waves) ---
  let ambientMode = 'off';
  let ambientNode = null;
  let ambientGain = null;
  let ambientTimer = null;

  function stopAmbient() {
    if (ambientTimer) { clearInterval(ambientTimer); ambientTimer = null; }
    if (ambientNode) { try { ambientNode.stop(); ambientNode.disconnect(); } catch (_) {} ambientNode = null; }
    if (ambientGain) { try { ambientGain.disconnect(); } catch (_) {} ambientGain = null; }
  }

  function setAmbientMode(mode) {
    stopAmbient();
    ambientMode = mode || 'off';
    if (ambientMode === 'off') return ambientMode;
    ensure();
    if (!ctx) return ambientMode;

    // Create looping soft noise buffer
    const bufLen = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.0;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;

    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    if (ambientMode === 'fireplace') {
      filter.type = 'lowpass'; filter.frequency.value = 340;
      g.gain.value = 0.08 * volume;
      // Subtle random wood crackle pops
      ambientTimer = setInterval(() => {
        if (!ctx || ambientMode !== 'fireplace') return;
        if (Math.random() < 0.65) {
          playNote(120 + Math.random() * 280, 0.025, 'triangle', 0.035);
        }
      }, 360);
    } else if (ambientMode === 'sea') {
      filter.type = 'bandpass'; filter.frequency.value = 420; filter.Q.value = 0.8;
      g.gain.value = 0.06 * volume;
      let ph = 0;
      ambientTimer = setInterval(() => {
        if (!ctx || !ambientGain || ambientMode !== 'sea') return;
        ph += 0.25;
        ambientGain.gain.setTargetAtTime((0.035 + (Math.sin(ph) + 1) * 0.03) * volume, ctx.currentTime, 0.2);
      }, 260);
    }

    src.connect(filter); filter.connect(g); g.connect(ctx.destination);
    src.start();
    ambientNode = src; ambientGain = g;
    return ambientMode;
  }

  function sfx(name) {
    if (!sfxOn) return;
    if (name === 'place') { playNote(250, 0.08, 'triangle', 0.09); playNote(370, 0.12, 'sine', 0.07, 0.05); }
    else if (name === 'sell' || name === 'harvest') { playNote(523, 0.08, 'sine', 0.08); playNote(659, 0.12, 'sine', 0.08, 0.05); playNote(784, 0.16, 'triangle', 0.08, 0.1); }
    else if (name === 'coin') { playNote(880, 0.09, 'sine', 0.08); playNote(1174, 0.18, 'triangle', 0.09, 0.07); }
    else if (name === 'love') { playNote(587, 0.15, 'sine', 0.07); playNote(740, 0.18, 'sine', 0.07, 0.09); playNote(880, 0.25, 'sine', 0.07, 0.18); }
    else if (name === 'firework') { playNote(180, 0.12, 'sawtooth', 0.06); playNote(920, 0.22, 'triangle', 0.06, 0.1); }
    else if (name === 'click') { playNote(460, 0.04, 'sine', 0.04); }
    else if (name === 'tick') { playNote(740, 0.08, 'triangle', 0.1); }
    else if (name === 'fanfare') {
      [523, 659, 784, 1046, 1318].forEach((f, i) => playNote(f, 0.28, 'triangle', 0.12, i * 0.11));
    }
    else if (name === 'baby' || name === 'pet') { playNote(660, 0.1, 'sine', 0.07); playNote(880, 0.14, 'sine', 0.07, 0.08); playNote(1046, 0.2, 'sine', 0.07, 0.16); }
  }

  return {
    ensure, setVolume, getVolume: () => volume,
    startMusic, stopMusic, stopAll, setSynthMode, setExternalActive, playLocalFile,
    setAmbientMode, getAmbientMode: () => ambientMode, sfx, playNote,
  };
})();
