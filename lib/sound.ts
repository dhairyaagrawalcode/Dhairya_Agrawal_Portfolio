"use client";

/**
 * Procedural Web Audio API sound engine.
 * Zero external audio files — synthesizes subtle, warm, analog-tactile micro-sounds.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private unlocked = false;
  private listeners = new Set<(unlocked: boolean) => void>();
  private lastHoverTime = 0;
  private breatheOsc: OscillatorNode | null = null;
  private breatheGain: GainNode | null = null;

  private notifyUnlock(state: boolean) {
    if (this.unlocked === state) return;
    this.unlocked = state;
    this.listeners.forEach((cb) => cb(state));
  }

  public subscribeUnlock(cb: (unlocked: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.unlocked);
    return () => {
      this.listeners.delete(cb);
    };
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined" || !this.enabled) return null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return null;
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.ctx.onstatechange = () => {
        this.notifyUnlock(this.ctx?.state === "running");
      };
    }

    if (this.ctx.state === "running") {
      this.notifyUnlock(true);
    } else if (this.ctx.state === "suspended") {
      this.ctx
        .resume()
        .then(() => {
          this.notifyUnlock(this.ctx?.state === "running");
        })
        .catch(() => {});
    }
    return this.ctx;
  }

  /** Try eager unlock on load (works on origins with high browser media engagement) */
  public tryAutoUnlock() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "running") {
      this.notifyUnlock(true);
    }
  }

  public unlock() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "running") {
      this.notifyUnlock(true);
    }
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (!next) {
      this.stopBreathe();
    } else {
      const ctx = this.ensureContext();
      if (ctx) {
        this.playToggleOn();
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playToggleOn() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  /** Ultra-soft encoder tick on hover (rate-limited so fast sweeps sound crisp, never buzzy) */
  public playHover(pitchMultiplier = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const nowMs = performance.now();
    if (nowMs - this.lastHoverTime < 45) return;
    this.lastHoverTime = nowMs;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const baseFreq = (480 + Math.random() * 60) * pitchMultiplier;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + 0.025);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.024, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.038);
  }

  /** Tactile damped mechanical click for buttons, chips, and tabs */
  public playClick(pitchMultiplier = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(240 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(88 * pitchMultiplier, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  /** Warm ascending harmonic swell when opening a case-study overlay */
  public playModalOpen() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [261.63, 392.0]; // C4 -> G4

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1200, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.032, now + idx * 0.045 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.19);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.21);
    });
  }

  /** Soft descending tone when dismissing overlay */
  public playModalClose() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.11);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Clean two-note chime for copy confirmation or message sent */
  public playSuccess() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 783.99]; // C5 -> G5

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.065);

      gain.gain.setValueAtTime(0.0001, now + i * 0.065);
      gain.gain.linearRampToValueAtTime(0.036, now + i * 0.065 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.24);
    });
  }

  /** Soft sub-harmonic hum while holding to pull the particle field */
  public startBreathe() {
    const ctx = this.ensureContext();
    if (!ctx || this.breatheOsc) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(72, now);
    osc.frequency.linearRampToValueAtTime(98, now + 1.2);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.35);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    this.breatheOsc = osc;
    this.breatheGain = gain;
  }

  public stopBreathe() {
    if (!this.breatheOsc || !this.breatheGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      this.breatheGain.gain.cancelScheduledValues(now);
      this.breatheGain.gain.setValueAtTime(
        Math.max(this.breatheGain.gain.value, 0.0001),
        now,
      );
      this.breatheGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      this.breatheOsc.stop(now + 0.18);
    } catch {
      // Ignore already stopped node
    }
    this.breatheOsc = null;
    this.breatheGain = null;
  }
}

export const soundEngine = new SoundEngine();
