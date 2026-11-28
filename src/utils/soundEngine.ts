// Synthesized Web Audio API sound effects (no external audio assets required)

type SoundType =
  | 'click'
  | 'error'
  | 'achievement'
  | 'captchaFail'
  | 'certificate'
  | 'popup'
  | 'escape';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private hasInteracted = false;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public markInteracted() {
    this.hasInteracted = true;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public play(type: SoundType) {
    if (this.muted || !this.hasInteracted) return;
    if (!this.ctx) {
      this.markInteracted();
    }
    const ctx = this.ctx;
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      switch (type) {
        case 'click': {
          this.tone(ctx, 520, 0.045, 'square', 0.05, now);
          break;
        }
        case 'error': {
          this.tone(ctx, 210, 0.12, 'sawtooth', 0.08, now);
          this.tone(ctx, 150, 0.18, 'sawtooth', 0.08, now + 0.11);
          break;
        }
        case 'captchaFail': {
          this.tone(ctx, 300, 0.09, 'triangle', 0.09, now);
          this.tone(ctx, 220, 0.09, 'triangle', 0.09, now + 0.09);
          this.tone(ctx, 130, 0.22, 'sawtooth', 0.09, now + 0.18);
          break;
        }
        case 'popup': {
          this.tone(ctx, 660, 0.06, 'sine', 0.06, now);
          this.tone(ctx, 880, 0.08, 'sine', 0.06, now + 0.06);
          break;
        }
        case 'achievement': {
          this.tone(ctx, 523.25, 0.08, 'triangle', 0.08, now);
          this.tone(ctx, 659.25, 0.08, 'triangle', 0.08, now + 0.08);
          this.tone(ctx, 783.99, 0.08, 'triangle', 0.08, now + 0.16);
          this.tone(ctx, 1046.5, 0.2, 'triangle', 0.09, now + 0.24);
          break;
        }
        case 'certificate': {
          const notes = [440, 554.37, 659.25, 880, 1108.73];
          notes.forEach((n, idx) => {
            this.tone(ctx, n, 0.14, 'triangle', 0.08, now + idx * 0.09);
          });
          break;
        }
        case 'escape': {
          this.tone(ctx, 440, 0.12, 'sine', 0.06, now);
          this.tone(ctx, 392, 0.18, 'sine', 0.05, now + 0.1);
          break;
        }
      }
    } catch {
      // Fail silently if audio context is blocked
    }
  }

  private tone(
    ctx: AudioContext,
    freq: number,
    duration: number,
    wave: OscillatorType,
    volume: number,
    startTime: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
}

export const soundEngine = new SoundEngine();
