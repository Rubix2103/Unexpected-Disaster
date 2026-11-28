import type { ChaosSoundMode, SoundEventId } from '../types/chaos';

type SynthPatch =
  | 'click'
  | 'clickMid'
  | 'clickMeme'
  | 'faaah'
  | 'vineBoom'
  | 'recordScratch'
  | 'sadTrombone'
  | 'cashRegister'
  | 'winError'
  | 'bruh'
  | 'confused'
  | 'victory'
  | 'popupPing'
  | 'legendaryFanfare'
  | 'escapeCalm';

const EVENT_POOLS: Record<SoundEventId, SynthPatch[]> = {
  'form-submit': ['faaah', 'vineBoom', 'bruh'],
  'captcha-failure': ['winError', 'recordScratch', 'bruh'],
  'decoy-click': ['bruh', 'confused', 'recordScratch'],
  'achievement-unlocked': ['victory'],
  'popup-appear': ['popupPing', 'confused'],
  'payment-success': ['cashRegister', 'victory'],
  'payment-failure': ['sadTrombone', 'winError'],
  'processing-tick': ['popupPing', 'clickMid'],
  'processing-complete': ['victory', 'cashRegister'],
  'certificate-generated': ['victory', 'legendaryFanfare'],
  'frustration-25': ['popupPing'],
  'frustration-50': ['confused', 'recordScratch'],
  'frustration-75': ['faaah', 'vineBoom'],
  'frustration-100': ['legendaryFanfare', 'vineBoom'],
  'click-normal': ['click'],
  'click-5': ['clickMid'],
  'click-10': ['clickMeme', 'bruh'],
  'vine-boom': ['vineBoom'],
  faaah: ['faaah'],
  'record-scratch': ['recordScratch'],
  'sad-trombone': ['sadTrombone'],
  'cash-register': ['cashRegister'],
  legendary: ['legendaryFanfare'],
  escape: ['escapeCalm'],
  'test-sound': ['faaah', 'vineBoom', 'sadTrombone', 'cashRegister', 'bruh', 'victory'],
};

const COOLDOWNS_MS: Partial<Record<SoundEventId, number>> = {
  'click-normal': 65,
  'click-5': 80,
  'click-10': 180,
  'popup-appear': 1600,
  'processing-tick': 700,
  'form-submit': 450,
  'captcha-failure': 350,
  'decoy-click': 300,
  'achievement-unlocked': 350,
};

class MemeAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: Set<AudioNode> = new Set();
  private lastPlayedAt: Map<string, number> = new Map();
  private hasInteracted = false;

  private muted = false;
  private volume = 0.7;
  private memeSounds = true;
  private soundMode: ChaosSoundMode = 'chaos';

  public configure(opts: {
    muted: boolean;
    volume: number;
    memeSounds: boolean;
    soundMode: ChaosSoundMode;
  }) {
    this.muted = opts.muted;
    this.volume = Math.max(0, Math.min(1, opts.volume / 100));
    this.memeSounds = opts.memeSounds;
    this.soundMode = opts.soundMode;

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted || this.soundMode === 'silent' ? 0 : this.volume,
        this.ctx.currentTime,
        0.02
      );
    }
  }

  public markInteracted() {
    this.hasInteracted = true;
    this.ensureContext();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value =
          this.muted || this.soundMode === 'silent' ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public stopAll() {
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    this.activeNodes.clear();
  }

  public playSound(eventId: SoundEventId, force = false): void {
    if (!this.hasInteracted && !force) return;
    if (this.muted || this.soundMode === 'silent') return;

    // Limit total overlapping sounds
    if (this.activeNodes.size >= 10) return;

    const nowMs = Date.now();
    const cooldown = COOLDOWNS_MS[eventId] ?? 200;
    const prev = this.lastPlayedAt.get(eventId) ?? 0;
    if (!force && nowMs - prev < cooldown) return;
    this.lastPlayedAt.set(eventId, nowMs);

    // If memeSounds is disabled, downgrade meme events to subtle clicks/pings
    const isUiEssential =
      eventId === 'click-normal' ||
      eventId === 'click-5' ||
      eventId === 'escape' ||
      eventId === 'popup-appear';

    if (!this.memeSounds && !isUiEssential && !force) {
      this.triggerPatch('click');
      return;
    }

    const pool = EVENT_POOLS[eventId] || ['click'];
    let patch = pool[Math.floor(Math.random() * pool.length)];

    // In unhinged mode, occasionally swap to a random meme sound
    if (this.soundMode === 'unhinged' && !isUiEssential && Math.random() < 0.25) {
      const chaoticPool: SynthPatch[] = ['faaah', 'vineBoom', 'bruh', 'sadTrombone', 'recordScratch'];
      patch = chaoticPool[Math.floor(Math.random() * chaoticPool.length)];
    }

    this.triggerPatch(patch);

    // Unexpected secondary sound on achievement in chaos/unhinged mode
    if (
      eventId === 'achievement-unlocked' &&
      (this.soundMode === 'chaos' || this.soundMode === 'unhinged') &&
      Math.random() < 0.4
    ) {
      setTimeout(() => this.triggerPatch('confused'), 360);
    }
  }

  private triggerPatch(patch: SynthPatch) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const t = ctx.currentTime;

    switch (patch) {
      case 'click':
        this.osc(ctx, 540, 520, 0.04, 'square', 0.12, t);
        break;
      case 'clickMid':
        this.osc(ctx, 720, 680, 0.05, 'triangle', 0.16, t);
        break;
      case 'clickMeme':
        this.osc(ctx, 980, 320, 0.1, 'sawtooth', 0.16, t);
        break;
      case 'faaah':
        // Dramatic descending "FAAAAH" synth chord
        this.osc(ctx, 293.66, 196.0, 0.55, 'sawtooth', 0.22, t);
        this.osc(ctx, 440.0, 293.66, 0.55, 'triangle', 0.18, t);
        break;
      case 'vineBoom':
        // Deep punchy sub-bass drop
        this.osc(ctx, 130, 38, 0.42, 'sine', 0.45, t);
        this.osc(ctx, 95, 32, 0.35, 'triangle', 0.28, t);
        break;
      case 'bruh':
        // Low resonant formant-like pitch drop
        this.osc(ctx, 165, 95, 0.28, 'sawtooth', 0.24, t);
        this.osc(ctx, 220, 130, 0.24, 'triangle', 0.18, t);
        break;
      case 'recordScratch':
        this.osc(ctx, 900, 180, 0.14, 'sawtooth', 0.22, t);
        this.osc(ctx, 400, 1200, 0.09, 'square', 0.14, t + 0.08);
        break;
      case 'sadTrombone':
        this.osc(ctx, 311.13, 311.13, 0.2, 'sawtooth', 0.18, t);
        this.osc(ctx, 293.66, 293.66, 0.2, 'sawtooth', 0.18, t + 0.22);
        this.osc(ctx, 277.18, 277.18, 0.2, 'sawtooth', 0.18, t + 0.44);
        this.osc(ctx, 261.63, 215.0, 0.45, 'sawtooth', 0.2, t + 0.66);
        break;
      case 'cashRegister':
        this.osc(ctx, 1318.5, 1318.5, 0.09, 'sine', 0.22, t);
        this.osc(ctx, 1760.0, 1760.0, 0.22, 'triangle', 0.25, t + 0.08);
        break;
      case 'winError':
        this.osc(ctx, 240, 220, 0.15, 'sawtooth', 0.2, t);
        this.osc(ctx, 160, 145, 0.24, 'sawtooth', 0.22, t + 0.13);
        break;
      case 'confused':
        this.osc(ctx, 320, 560, 0.16, 'sine', 0.18, t);
        this.osc(ctx, 480, 410, 0.12, 'triangle', 0.14, t + 0.15);
        break;
      case 'popupPing':
        this.osc(ctx, 660, 660, 0.06, 'sine', 0.16, t);
        this.osc(ctx, 880, 880, 0.09, 'sine', 0.16, t + 0.06);
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          this.osc(ctx, freq, freq, 0.14, 'triangle', 0.18, t + i * 0.08);
        });
        break;
      case 'legendaryFanfare':
        this.osc(ctx, 120, 40, 0.4, 'sine', 0.4, t);
        [440, 554.37, 659.25, 880, 1108.73].forEach((freq, i) => {
          this.osc(ctx, freq, freq, 0.16, 'triangle', 0.2, t + i * 0.09);
        });
        break;
      case 'escapeCalm':
        this.osc(ctx, 440, 392, 0.18, 'sine', 0.15, t);
        break;
    }
  }

  private osc(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    vol: number,
    startTime: number
  ) {
    if (!this.masterGain) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, startTime);
      if (endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, endFreq),
          startTime + duration
        );
      }
      gain.gain.setValueAtTime(vol, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      this.activeNodes.add(osc);
      osc.onended = () => {
        this.activeNodes.delete(osc);
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          // ignore
        }
      };

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      // Fail gracefully
    }
  }
}

export const memeAudioManager = new MemeAudioManager();
