/**
 * Procedural Pixel audio.
 * Every tone is generated in the browser with the Web Audio API.
 * No third-party recordings, no copyrighted music.
 */

const SCALE = [0, 2, 4, 5, 7, 9, 11];

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class PixelEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.song = null;
    this.playing = false;
    this.offset = 0;
    this.startedAt = 0;
    this.timer = 0;
    this.nodes = [];
    this.volume = 0.8;
    this.onEnded = null;
    this.onTick = null;
  }

  ensure() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  currentTime() {
    if (!this.song) return 0;
    if (!this.playing) return this.offset;
    return Math.min(this.song.duration, this.offset + (this.ctx.currentTime - this.startedAt));
  }

  stopNodes() {
    this.nodes.forEach((n) => {
      try { n.stop(); } catch {}
      try { n.disconnect(); } catch {}
    });
    this.nodes = [];
  }

  scheduleSong(song, from) {
    this.stopNodes();
    const ctx = this.ctx;
    const rand = mulberry32(song.seed * 997);
    const bpm = song.bpm;
    const beat = 60 / bpm;
    const root = 48 + (song.key % 12);
    const startAt = ctx.currentTime + 0.03;
    const remain = song.duration - from;
    const steps = Math.ceil(remain / (beat / 2));

    for (let i = 0; i < steps; i++) {
      const tSong = from + i * (beat / 2);
      if (tSong >= song.duration) break;
      const t = startAt + (tSong - from);
      const step = Math.floor(tSong / (beat / 2));
      const barPos = step % 8;

      if (barPos % 2 === 0) this.kick(t, barPos % 4 === 0 ? 0.9 : 0.55);
      if (barPos === 2 || barPos === 6) this.snare(t);
      this.hat(t, barPos % 2 === 0 ? 0.04 : 0.07);

      if (barPos % 2 === 0) {
        const deg = SCALE[Math.floor(rand() * SCALE.length)];
        this.tone(t, midiToFreq(root - 12 + deg), beat * 0.9, "sawtooth", 0.07);
      }
      if (barPos === 0 || barPos === 4) {
        const chord = [0, 2, 4].map((d) => midiToFreq(root + SCALE[(d + song.seed) % SCALE.length]));
        chord.forEach((f) => this.tone(t, f, beat * 1.6, "triangle", 0.035));
      }
      if (rand() > 0.35) {
        const deg = SCALE[Math.floor(rand() * SCALE.length)];
        this.tone(t, midiToFreq(root + 12 + deg), beat * 0.45, "square", 0.03);
      }
    }
  }

  envGain(t, dur, peak) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.master);
    return g;
  }

  tone(t, freq, dur, type, peak) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.connect(this.envGain(t, dur, peak));
    o.start(t);
    o.stop(t + dur + 0.02);
    this.nodes.push(o);
  }

  kick(t, peak) {
    const o = this.ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    o.connect(this.envGain(t, 0.18, peak * 0.5));
    o.start(t);
    o.stop(t + 0.2);
    this.nodes.push(o);
  }

  snare(t) {
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.15, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = 1200;
    src.connect(f);
    f.connect(this.envGain(t, 0.14, 0.18));
    src.start(t);
    src.stop(t + 0.16);
    this.nodes.push(src);
  }

  hat(t, peak) {
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.04, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = 6000;
    src.connect(f);
    f.connect(this.envGain(t, 0.04, peak));
    src.start(t);
    src.stop(t + 0.05);
    this.nodes.push(src);
  }

  play(song, offset = 0) {
    this.ensure();
    this.song = song;
    this.offset = Math.max(0, Math.min(song.duration - 0.05, offset));
    this.startedAt = this.ctx.currentTime;
    this.playing = true;
    this.scheduleSong(song, this.offset);
    this.armEnd();
    this.armTick();
  }

  pause() {
    if (!this.playing) return;
    this.offset = this.currentTime();
    this.playing = false;
    this.stopNodes();
    clearTimeout(this.timer);
  }

  seek(sec) {
    if (!this.song) return;
    const was = this.playing;
    this.pause();
    this.offset = Math.max(0, Math.min(this.song.duration, sec));
    if (was) this.play(this.song, this.offset);
  }

  armEnd() {
    clearTimeout(this.timer);
    if (!this.song || !this.playing) return;
    const left = (this.song.duration - this.currentTime()) * 1000;
    this.timer = setTimeout(() => {
      this.playing = false;
      this.offset = this.song.duration;
      this.stopNodes();
      if (this.onEnded) this.onEnded();
    }, Math.max(40, left));
  }

  armTick() {
    const loop = () => {
      if (this.onTick) this.onTick(this.currentTime());
      if (this.playing) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
