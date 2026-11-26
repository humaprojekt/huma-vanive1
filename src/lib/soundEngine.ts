/**
 * Lightweight Web Audio API sound engine:
 * - Synthesizes realistic tactile paper-turn rustle & Polaroid card taps (zero external audio dependencies).
 * - Provides a gentle warm lo-fi electric piano chord pad when the Vinyl Player plays in demo mode (before real MP3 is added).
 */

class TactileSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private demoInterval: number | null = null;
  private chordIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(on: boolean) {
    this.enabled = on;
    if (on) {
      this.ensureContext();
      this.playPaperTap();
    } else {
      this.stopDemoAmbience();
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  /** Realistic filtered pink-noise paper page flip swish */
  public playPageFlip(reverse = false) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.28;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Warm pink-tinted noise envelope
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) ** 1.6;
      data[i] = (b0 + b1 + b2 + white * 0.14) * env * 0.38;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(reverse ? 1600 : 950, now);
    filter.frequency.exponentialRampToValueAtTime(reverse ? 880 : 1950, now + duration * 0.65);
    filter.frequency.exponentialRampToValueAtTime(620, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  /** Soft tactile cardstock tap for Polaroids, Map Pins & Buttons */
  public playPaperTap() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(88, now + 0.055);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  /** Rapid paper flutter when rewinding back to the cover */
  public playRewindFlutter() {
    if (!this.enabled) return;
    [0, 120, 240, 360].forEach((ms) => {
      window.setTimeout(() => this.playPageFlip(true), ms);
    });
  }

  /** Soft warm ambient Rhodes-like chord progression for Demo Vinyl Player mode */
  public startDemoAmbience() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.stopDemoAmbience();

    // Warm nostalgic Maj7 progression: Fmaj7 -> Em7 -> Dm9 -> Cmaj7
    const chords = [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
    ];

    const playChord = () => {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = chords[this.chordIndex % chords.length];
      this.chordIndex++;

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);

        filter.type = 'lowpass';
        filter.frequency.value = 900;

        gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
        gain.gain.linearRampToValueAtTime(0.032, now + idx * 0.055 + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 3.4);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.055);
        osc.stop(now + 3.5);
      });
    };

    playChord();
    this.demoInterval = window.setInterval(playChord, 3400);
  }

  public stopDemoAmbience() {
    if (this.demoInterval !== null) {
      window.clearInterval(this.demoInterval);
      this.demoInterval = null;
    }
  }
}

export const soundEngine = new TactileSoundEngine();
