import type { MaterialId, SimulationEvent } from '../engine/types';

const MUTE_STORAGE_KEY = 'engenhocas_muted';

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private fanGain: GainNode | null = null;
  private fanSource: AudioBufferSourceNode | null = null;
  private fanActive = false;
  private muted: boolean;
  private lastImpactTime = 0;

  constructor() {
    this.muted = this.readStoredMute();
  }

  private readStoredMute(): boolean {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(MUTE_STORAGE_KEY, nextMuted ? '1' : '0');
      }
    } catch {
      // Ignorar se storage não estiver disponível
    }

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(nextMuted ? 0 : 0.75, this.ctx.currentTime, 0.02);
    }
    if (nextMuted) {
      this.setFanActive(false);
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.75;

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.setupFanLoop(compressor);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private setupFanLoop(destination: AudioNode): void {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    // Ruído rosa suave determinístico para o zumbido de ventoinha
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let seed = 1337;
    for (let i = 0; i < length; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const white = (seed / 0xffffffff) * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 230;
    filter.Q.value = 1.4;

    const gain = this.ctx.createGain();
    gain.gain.value = 0;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(destination);
    src.start();

    this.fanSource = src;
    this.fanGain = gain;
  }

  public setFanActive(active: boolean): void {
    const shouldPlay = active && !this.muted;
    if (shouldPlay === this.fanActive) return;
    this.fanActive = shouldPlay;

    if (!this.ctx || !this.fanGain || !this.fanSource) return;
    const now = this.ctx.currentTime;
    this.fanGain.gain.cancelScheduledValues(now);
    this.fanGain.gain.setTargetAtTime(shouldPlay ? 0.16 : 0, now, 0.08);
  }

  private getOutputNode(): AudioNode | null {
    if (!this.ctx || !this.masterGain || this.muted) return null;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.masterGain;
  }

  public playCollision(matA: MaterialId, matB: MaterialId, speed: number): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const nowMs = performance.now();
    if (nowMs - this.lastImpactTime < 45) return;
    this.lastImpactTime = nowMs;

    const intensity = Math.min(1, Math.max(0.12, (speed - 1.2) / 14));
    const now = this.ctx.currentTime;

    if (matA === 'metal' || matB === 'metal') {
      // Toque metálico proporcional à velocidade com parciais inarmónicas
      const freqs = [680, 1190, 1840];
      freqs.forEach((f, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f + intensity * 60, now);
        gain.gain.setValueAtTime((0.12 * intensity) / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24 - idx * 0.04);
        osc.connect(gain);
        gain.connect(out);
        osc.start(now);
        osc.stop(now + 0.26);
      });
      return;
    }

    if (matA === 'ice' || matB === 'ice' || matA === 'glass' || matB === 'glass') {
      // Tilintar cristalino suave
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const baseFreq = matA === 'glass' || matB === 'glass' ? 1950 : 1450;
      osc.frequency.setValueAtTime(baseFreq + intensity * 260, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.09);
      gain.gain.setValueAtTime(0.09 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.12);
      return;
    }

    if (matA === 'rubber' || matB === 'rubber') {
      // Ressalto macio de borracha
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190 + intensity * 70, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.08);
      gain.gain.setValueAtTime(0.16 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.1);
      return;
    }

    // Estalo de madeira curto e tátil
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320 + intensity * 120, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.055);
    gain.gain.setValueAtTime(0.18 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playSpring(): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.28);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public playBell(): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const now = this.ctx.currentTime;
    const partials = [987.77, 1975.5, 2960];
    partials.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.18 / (i + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65 - i * 0.12);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.68);
    });
  }

  public playVictory(): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const start = now + idx * 0.085;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.38);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }

  public playGlassCrack(): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(2400, now);
    osc.frequency.exponentialRampToValueAtTime(1250, now + 0.08);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playGlassBreak(): void {
    const out = this.getOutputNode();
    if (!out || !this.ctx) return;

    const now = this.ctx.currentTime;
    const freqs = [2450, 3280, 4120, 5180];
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const start = now + idx * 0.018;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, start + 0.16);
      gain.gain.setValueAtTime(0.14 / (idx + 1), start);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.18);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  }

  public handleEvents(events: SimulationEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'collision':
          this.playCollision(ev.materialA, ev.materialB, ev.speed);
          break;
        case 'spring':
          this.playSpring();
          break;
        case 'bell':
          this.playBell();
          break;
        case 'glass_crack':
          this.playGlassCrack();
          break;
        case 'glass_break':
          this.playGlassBreak();
          break;
        case 'goal_won':
          this.playVictory();
          break;
      }
    }
  }
}

export const soundEngine = new ProceduralSoundEngine();
