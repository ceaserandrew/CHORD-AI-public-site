import {
  INTRO_ACTS_CONFIG,
  OPTIONAL_BACKGROUND_MUSIC_SRC,
  USE_STATIC_VOICE_FILES,
} from './actsConfig';

export type VoiceEngineStatus = 'off' | 'ready' | 'loading' | 'speaking';

// Pentatonic D-major / B-minor fifths & ninths — warm, spacious, never dissonant
const PLUCK_FREQUENCIES = [293.66, 329.63, 440.0, 493.88, 587.33, 659.25];

/**
 * Synesthetic Intro Audio Engine:
 * - Tier 1: Optional pre-recorded studio voiceover (/audio/voice/act-XX.mp3)
 * - Tier 2: Server-side Gemini TTS (/api/intro/voice?act=XX) decoded to AudioBuffer
 * - Tier 3: Browser SpeechSynthesis fallback when offline / unconfigured
 * - Real-time AnalyserNode feeding uVoiceEnergy back into visuals
 * - Optional licensed background music track with automatic -8dB voice ducking
 * - Soft harmonic overtone synth for Act 08 interactive plucked chords
 */
export class IntroAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;

  private activeSource: AudioBufferSourceNode | null = null;
  private musicElement: HTMLAudioElement | null = null;
  private bufferCache = new Map<number, AudioBuffer>();
  private pendingFetches = new Map<number, Promise<AudioBuffer | null>>();

  private enabled = false;
  private muted = false;
  private volume = 0.85;
  private status: VoiceEngineStatus = 'off';
  private simulatedSpeechUntil = 0;
  private activeActSpeaking: number | null = null;
  private onStatusChange?: (status: VoiceEngineStatus, actIndex: number | null) => void;

  constructor(
    onStatusChange?: (status: VoiceEngineStatus, actIndex: number | null) => void
  ) {
    this.onStatusChange = onStatusChange;
  }

  private emitStatus(status: VoiceEngineStatus, actIndex: number | null) {
    this.status = status;
    this.activeActSpeaking = actIndex;
    this.onStatusChange?.(status, actIndex);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getStatus(): VoiceEngineStatus {
    return this.status;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      this.masterGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();

      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.82;
      this.freqBins = new Uint8Array(
        new ArrayBuffer(this.analyser.frequencyBinCount)
      );

      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.voiceGain.gain.value = 1;
      this.musicGain.gain.value = 0.65;

      this.voiceGain.connect(this.analyser);
      this.analyser.connect(compressor);
      this.musicGain.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      if (OPTIONAL_BACKGROUND_MUSIC_SRC) {
        this.attachBackgroundMusic(OPTIONAL_BACKGROUND_MUSIC_SRC);
      }
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public attachBackgroundMusic(srcUrl: string): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || this.musicElement) return;
    try {
      const audio = new Audio(srcUrl);
      audio.loop = true;
      audio.crossOrigin = 'anonymous';
      const source = ctx.createMediaElementSource(audio);
      source.connect(this.musicGain);
      this.musicElement = audio;
    } catch {
      // Non-fatal: visual & voice layers operate independently
    }
  }

  public enable(): void {
    const ctx = this.ensureContext();
    this.enabled = true;
    this.muted = false;
    if (ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.08);
    }
    if (this.musicElement) {
      void this.musicElement.play().catch(() => {});
    }
    this.emitStatus('ready', null);
  }

  public disable(): void {
    this.enabled = false;
    this.stopCurrentVoice(0.18);
    if (this.musicElement) {
      this.musicElement.pause();
    }
    this.emitStatus('off', null);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.06
      );
    }
    if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && !this.muted) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  private duckMusic(ducked: boolean): void {
    if (!this.ctx || !this.musicGain) return;
    const target = ducked ? 0.26 : 0.65; // ~ -8dB ducking
    const tau = ducked ? 0.12 : 0.24;
    this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, tau);
  }

  private stopCurrentVoice(fadeSeconds: number = 0.24): void {
    this.simulatedSpeechUntil = 0;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (this.activeSource && this.ctx && this.voiceGain) {
      const oldSource = this.activeSource;
      this.activeSource = null;
      const now = this.ctx.currentTime;
      this.voiceGain.gain.cancelScheduledValues(now);
      this.voiceGain.gain.setValueAtTime(this.voiceGain.gain.value, now);
      this.voiceGain.gain.linearRampToValueAtTime(0, now + fadeSeconds);
      window.setTimeout(() => {
        try {
          oldSource.stop();
          oldSource.disconnect();
        } catch {
          // already ended
        }
      }, Math.ceil(fadeSeconds * 1000) + 30);
    }
    this.duckMusic(false);
  }

  public prefetchAct(actIndex: number): Promise<AudioBuffer | null> {
    if (actIndex < 0 || actIndex >= INTRO_ACTS_CONFIG.length) {
      return Promise.resolve(null);
    }
    const cached = this.bufferCache.get(actIndex);
    if (cached) return Promise.resolve(cached);

    const existing = this.pendingFetches.get(actIndex);
    if (existing) return existing;

    const task = (async () => {
      const ctx = this.ensureContext();
      if (!ctx) return null;

      const actCode = String(actIndex + 1).padStart(2, '0');
      const endpoints = USE_STATIC_VOICE_FILES
        ? [`/audio/voice/act-${actCode}.mp3`, `/api/intro/voice?act=${actIndex}`]
        : [`/api/intro/voice?act=${actIndex}`];

      for (const url of endpoints) {
        try {
          const response = await fetch(url);
          if (!response.ok) continue;
          const arrayBuffer = await response.arrayBuffer();
          if (arrayBuffer.byteLength < 64) continue;
          const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
          this.bufferCache.set(actIndex, decoded);
          return decoded;
        } catch {
          // Continue to next fallback tier
        }
      }
      return null;
    })();

    this.pendingFetches.set(actIndex, task);
    void task.finally(() => {
      this.pendingFetches.delete(actIndex);
    });
    return task;
  }

  public async speakAct(actIndex: number): Promise<void> {
    if (!this.enabled || this.muted) return;
    const act = INTRO_ACTS_CONFIG[actIndex];
    if (!act) return;

    this.stopCurrentVoice(0.22);
    this.emitStatus('loading', actIndex);

    // Preload next act in parallel for zero-latency scrolling
    if (actIndex + 1 < INTRO_ACTS_CONFIG.length) {
      void this.prefetchAct(actIndex + 1);
    }

    const buffer = await this.prefetchAct(actIndex);

    // Ensure user didn't disable or jump elsewhere while loading
    if (!this.enabled || this.muted || this.activeActSpeaking !== actIndex) {
      return;
    }

    if (buffer && this.ctx && this.voiceGain) {
      const now = this.ctx.currentTime;
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.voiceGain);

      this.voiceGain.gain.cancelScheduledValues(now);
      this.voiceGain.gain.setValueAtTime(0.001, now);
      this.voiceGain.gain.linearRampToValueAtTime(1.0, now + 0.08);

      this.activeSource = source;
      this.duckMusic(true);
      this.emitStatus('speaking', actIndex);

      source.onended = () => {
        if (this.activeSource === source) {
          this.activeSource = null;
          this.duckMusic(false);
          if (this.enabled) {
            this.emitStatus('ready', null);
          }
        }
      };
      source.start(now);
      return;
    }

    // Tier 3 graceful fallback: browser SpeechSynthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(act.voiceScript);
      utterance.lang = 'en-US';
      utterance.rate = 0.88;
      utterance.pitch = 0.94;
      utterance.volume = this.volume;

      const estimatedMs = Math.max(1500, act.voiceScript.length * 75);
      this.simulatedSpeechUntil = performance.now() + estimatedMs;
      this.duckMusic(true);
      this.emitStatus('speaking', actIndex);

      utterance.onend = () => {
        this.simulatedSpeechUntil = 0;
        this.duckMusic(false);
        if (this.enabled) {
          this.emitStatus('ready', null);
        }
      };
      utterance.onerror = () => {
        this.simulatedSpeechUntil = 0;
        this.duckMusic(false);
        if (this.enabled) {
          this.emitStatus('ready', null);
        }
      };

      window.speechSynthesis.speak(utterance);
      return;
    }

    if (this.enabled) {
      this.emitStatus('ready', null);
    }
  }

  /**
   * Plays a delicate, restrained harmonic overtone when plucking an Act 08 chord.
   */
  public playHarmonicPluck(harmonicIndex: number): void {
    if (!this.enabled || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const freq = PLUCK_FREQUENCIES[harmonicIndex % PLUCK_FREQUENCIES.length];

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 1.5, now); // pure fifth harmonic

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.9);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.065, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.1);
    overtone.stop(now + 1.1);
  }

  /**
   * Returns normalized [0..1] live voice acoustic energy for synesthetic rendering.
   */
  public sampleVoiceEnergy(): number {
    if (!this.enabled || this.muted) return 0;

    if (this.analyser && this.freqBins && this.activeSource) {
      this.analyser.getByteFrequencyData(this.freqBins);
      let sum = 0;
      const count = Math.min(48, this.freqBins.length);
      for (let i = 1; i < count; i++) {
        sum += this.freqBins[i];
      }
      return Math.min(1, sum / (count * 135));
    }

    // Gentle synthetic speech cadence envelope during Tier 3 SpeechSynthesis fallback
    if (this.simulatedSpeechUntil > performance.now()) {
      const t = performance.now() * 0.009;
      return 0.25 + 0.25 * Math.abs(Math.sin(t) * Math.cos(t * 0.43));
    }

    return 0;
  }

  public dispose(): void {
    this.stopCurrentVoice(0.05);
    if (this.musicElement) {
      this.musicElement.pause();
      this.musicElement = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
