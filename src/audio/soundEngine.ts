import { CoverSoundType } from '../data/sceneManifest';

/**
 * Procedural Web Audio API sound engine for Autumn Haven: Hidden Tales.
 * Zero external audio files — generates warm marimba pops, major triad chimes,
 * soft dry-leaf/parchment rustles, cover-prop foley, and golden-hour completion chords.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private noiseBuffer: AudioBuffer | null = null;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public suspend(): void {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /** Warm marimba wooden pop + uplifting major triad chime on item collection */
  public playCollectChime(progressRatio = 0) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pitchShift = 1 + Math.min(progressRatio, 1) * 0.16;

    // 1. Warm wooden marimba pop
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(320 * pitchShift, now);
    popOsc.frequency.exponentialRampToValueAtTime(520 * pitchShift, now + 0.065);
    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.22, now + 0.012);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.15);

    // 2. Warm major triad chime (C5 - E5 - G5 scaled)
    const freqs = [523.25, 659.25, 783.99];
    freqs.forEach((f, idx) => {
      const start = now + 0.055 + idx * 0.065;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * pitchShift, start);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(f * 2 * pitchShift, start);

      const harmGain = ctx.createGain();
      harmGain.gain.value = 0.18;

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.55);

      osc.connect(gain);
      harmonic.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + 0.58);
      harmonic.stop(start + 0.58);
    });
  }

  /** Soft dry-leaf / parchment brush rustle for tapping empty scenery (zero penalty!) */
  public playLeafRustle() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2100 + Math.random() * 500, now);
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(now);
    src.stop(now + 0.18);
  }

  /** Distinct cozy foley when opening a Phase 2 interactive cover prop */
  public playCoverReveal(type: CoverSoundType) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === 'leaves' || type === 'herbs') {
      // Crisp double botanical scatter/rustle swoosh
      [0, 0.075].forEach((offset, idx) => {
        const src = ctx.createBufferSource();
        src.buffer = this.getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        const baseFreq = type === 'herbs' ? 3100 : 2600;
        filter.frequency.setValueAtTime(baseFreq - idx * 500, now + offset);
        filter.frequency.exponentialRampToValueAtTime(1200, now + offset + 0.24);
        filter.Q.value = 1.3;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.13, now + offset + 0.028);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.26);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now + offset);
        src.stop(now + offset + 0.28);
      });
    } else if (type === 'wicker' || type === 'trunk') {
      // Cozy wooden lid flip & brass latch click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const startFreq = type === 'trunk' ? 165 : 210;
      const endFreq = type === 'trunk' ? 310 : 370;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.11);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.17, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      // Soft cloth tarp fold or heavy leather spellbook slide
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(type === 'books' ? 760 : 950, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.24);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.3);
    }

    // Little sparkle discovery ping right after opening
    const pingStart = now + 0.11;
    const ping = ctx.createOscillator();
    const pingGain = ctx.createGain();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(type === 'herbs' ? 1046.5 : 880, pingStart);
    pingGain.gain.setValueAtTime(0.001, pingStart);
    pingGain.gain.linearRampToValueAtTime(0.095, pingStart + 0.015);
    pingGain.gain.exponentialRampToValueAtTime(0.0008, pingStart + 0.34);
    ping.connect(pingGain);
    pingGain.connect(ctx.destination);
    ping.start(pingStart);
    ping.stop(pingStart + 0.36);
  }

  /** Gentle wind-chime shimmer when activating Hint */
  public playHintWhisper() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  }

  /** Soft wooden click for dock / settings buttons */
  public playUiClick() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.05);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /** Cozy golden-afternoon harp & marimba arpeggio on completing the scene */
  public playVictoryFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const chord = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      const start = now + i * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0007, start + 1.15);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.2);
    });
  }
}

export const soundEngine = new SoundEngine();
