// ─── PROCEDURAL CRICKET SOUND & HAPTIC FEEDBACK ENGINE ───
// Generates 100% offline procedural audio synthesis (Web Audio API) + Native Capacitor Haptics
// Zero external asset downloads, zero network latency, persistent mute preferences.

class ProceduralCricketAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted: boolean = false;
  private isUnlocked: boolean = false;
  private cachedRoarBuffer: AudioBuffer | null = null;
  private cachedTransientBuffer: AudioBuffer | null = null;
  private activeRoarGain: GainNode | null = null;
  private activeRoarSrc: AudioBufferSourceNode | null = null;
  private pendingTimeouts: Array<ReturnType<typeof setTimeout>> = [];

  constructor() {
    this.muted = false; // Enabled at full volume by default per user specification
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('auctionxi_audio_muted', 'false');
      } catch {
        // localStorage unavailable
      }

      // Automatically attach global touch/click gesture listeners to unlock and keep AudioContext active
      const unlockEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
      const onUserGesture = () => {
        this.unlockAudio();
      };
      unlockEvents.forEach((evt) => {
        window.addEventListener(evt, onUserGesture, { passive: true });
      });
    }
  }

  private initContext() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        try {
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(0.82, this.ctx.currentTime);
          if (typeof this.ctx.createDynamicsCompressor === 'function') {
            const compressor = this.ctx.createDynamicsCompressor();
            compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
            compressor.knee.setValueAtTime(18, this.ctx.currentTime);
            compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
            compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
            compressor.release.setValueAtTime(0.2, this.ctx.currentTime);
            this.masterGain.connect(compressor);
            compressor.connect(this.ctx.destination);
          } else {
            this.masterGain.connect(this.ctx.destination);
          }
        } catch {
          // fallback
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.ensureBuffers();
  }

  private ensureBuffers() {
    if (!this.ctx) return;
    if (!this.cachedRoarBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 3.0);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const out = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        const swell = 0.84 + 0.16 * Math.sin(i / (this.ctx.sampleRate * 0.09));
        out[i] = (b0 + b1 + b2 + white * 0.24) * 0.42 * swell;
      }
      this.cachedRoarBuffer = buf;
    }
    if (!this.cachedTransientBuffer) {
      const len = Math.floor(this.ctx.sampleRate * 0.12);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const out = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        out[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      this.cachedTransientBuffer = buf;
    }
  }

  /** Cancels delayed audio timers from rapid previous clicks so new clicks sound crystal clear */
  public clearPendingMatchAudio() {
    while (this.pendingTimeouts.length > 0) {
      const tid = this.pendingTimeouts.shift();
      if (tid) clearTimeout(tid);
    }
    if (this.ctx && this.activeRoarGain) {
      try {
        const t = this.ctx.currentTime;
        this.activeRoarGain.gain.cancelScheduledValues(t);
        this.activeRoarGain.gain.setValueAtTime(Math.max(0.001, this.activeRoarGain.gain.value), t);
        this.activeRoarGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
        const oldSrc = this.activeRoarSrc;
        if (oldSrc) {
          setTimeout(() => { try { oldSrc.stop(); } catch {} }, 55);
        }
      } catch {
        // ignore
      }
      this.activeRoarGain = null;
      this.activeRoarSrc = null;
    }
  }

  private scheduleTimer(fn: () => void, delayMs: number) {
    const tid = setTimeout(() => {
      this.pendingTimeouts = this.pendingTimeouts.filter((id) => id !== tid);
      fn();
    }, delayMs);
    this.pendingTimeouts.push(tid);
  }

  /**
   * Explicitly unlocks the Web Audio API context upon user gesture
   */
  public unlockAudio() {
    if (typeof window === 'undefined') return;
    try {
      this.initContext();
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().then(() => {
            this.playSilentBuffer();
          }).catch(() => {});
        } else {
          this.playSilentBuffer();
        }
      }
    } catch {
      // Audio context restricted
    }
  }

  private playSilentBuffer() {
    if (!this.ctx || this.isUnlocked) return;
    try {
      const buf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.ctx.destination);
      src.start(0);
      this.isUnlocked = true;
    } catch {
      // ignore
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('auctionxi_audio_muted', String(muted));
        window.dispatchEvent(new CustomEvent('auctionxi_sound_change', { detail: { isMuted: muted } }));
      } catch {
        // Ignored
      }
    }
  }

  public getMuted(): boolean {
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    const next = !this.muted;
    this.setMuted(next);
    if (!next) {
      this.unlockAudio();
    }
    return next;
  }

  private getDestination(): AudioNode {
    if (this.masterGain && this.ctx) return this.masterGain;
    return this.ctx!.destination;
  }

  // 1. Crisp "Willow Crack" Bat Impact (Loud, Punchy Wooden Clack)
  public playWillowCrack(type: 'dot' | 'single' | 'four' | 'six') {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();

      // Layer A: Low-mid wooden body thump
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      const baseFreq = type === 'six' ? 440 : type === 'four' ? 380 : type === 'single' ? 320 : 260;
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + (type === 'six' ? 0.12 : 0.08));

      const oscVol = type === 'six' ? 0.78 : type === 'four' ? 0.7 : type === 'single' ? 0.55 : 0.4;
      oscGain.gain.setValueAtTime(oscVol, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + (type === 'six' ? 0.14 : 0.09));

      osc.connect(oscGain);
      oscGain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.16);

      // Layer B: High willow wood crack (cached transient noise burst for instant rapid replay)
      this.ensureBuffers();
      if (this.cachedTransientBuffer) {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.cachedTransientBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(type === 'six' ? 1950 : 1680, now);
        filter.Q.setValueAtTime(1.4, now);

        const noiseGain = this.ctx.createGain();
        const noiseVol = type === 'six' ? 0.68 : type === 'four' ? 0.6 : 0.42;
        noiseGain.gain.setValueAtTime(noiseVol, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + (type === 'six' ? 0.06 : 0.04));

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(dest);
        noise.start(now);
        noise.stop(now + 0.07);
      }
    } catch {
      // Audio not permitted or unaccelerated
    }
  }

  // 2. Crowd Roar / Stadium Atmosphere Surge (Zero-allocation cached pink-noise buffer + claps)
  public playCrowdRoar(intensity: 'boundary' | 'six' | 'wicket' | 'cheer', delaySec: number = 0) {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.ensureBuffers();
      if (!this.cachedRoarBuffer) return;

      const now = this.ctx.currentTime + 0.005 + Math.max(0, delaySec);
      const dest = this.getDestination();
      const duration = intensity === 'six' ? 2.5 : intensity === 'wicket' ? 2.4 : intensity === 'boundary' ? 1.8 : 1.2;

      // Gently duck any previous crowd swell so back-to-back taps never pile up
      if (this.activeRoarGain) {
        try {
          const prevT = this.ctx.currentTime;
          this.activeRoarGain.gain.cancelScheduledValues(prevT);
          this.activeRoarGain.gain.setValueAtTime(Math.max(0.001, this.activeRoarGain.gain.value), prevT);
          this.activeRoarGain.gain.exponentialRampToValueAtTime(0.001, prevT + 0.045);
          const oldSrc = this.activeRoarSrc;
          if (oldSrc) {
            setTimeout(() => { try { oldSrc.stop(); } catch {} }, 60);
          }
        } catch {}
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = this.cachedRoarBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(0.85, now);
      filter.frequency.setValueAtTime(620, now);
      filter.frequency.exponentialRampToValueAtTime(intensity === 'six' ? 2050 : intensity === 'boundary' ? 1800 : 1650, now + 0.3);
      filter.frequency.exponentialRampToValueAtTime(700, now + duration);

      const gain = this.ctx.createGain();
      const peakVol = intensity === 'six' ? 0.68 : intensity === 'wicket' ? 0.64 : intensity === 'boundary' ? 0.56 : 0.42;
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(peakVol, now + 0.24);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      this.activeRoarGain = gain;
      this.activeRoarSrc = whiteNoise;

      whiteNoise.start(now, 0, duration + 0.05);

      // Layer celebratory crowd clap bursts on Boundaries (4s & 6s) and Wickets
      if ((intensity === 'boundary' || intensity === 'six' || intensity === 'wicket') && this.cachedTransientBuffer) {
        const clapCount = intensity === 'six' ? 4 : 3;
        for (let c = 0; c < clapCount; c++) {
          const t = now + 0.14 + c * 0.21;
          const cSrc = this.ctx.createBufferSource();
          cSrc.buffer = this.cachedTransientBuffer;
          const cFilt = this.ctx.createBiquadFilter();
          cFilt.type = 'bandpass';
          cFilt.Q.setValueAtTime(1.2, t);
          cFilt.frequency.setValueAtTime(1400 + c * 130, t);
          const cGain = this.ctx.createGain();
          cGain.gain.setValueAtTime(intensity === 'six' ? 0.28 : 0.2, t);
          cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
          cSrc.connect(cFilt);
          cFilt.connect(cGain);
          cGain.connect(dest);
          cSrc.start(t, 0, 0.065);
        }
      }
    } catch {
      // Ignored
    }
  }

  // 3. Stumps Cartwheel & Timber Hit Sound (Leather Impact + Resonant Ash-Wood Stumps + Flying Bails)
  public playStumpShatter() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.ensureBuffers();

      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();

      // A. Hard leather ball hitting solid timber (punchy wooden thwack)
      const hitOsc = this.ctx.createOscillator();
      const hitGain = this.ctx.createGain();
      hitOsc.type = 'triangle';
      hitOsc.frequency.setValueAtTime(235, now);
      hitOsc.frequency.exponentialRampToValueAtTime(64, now + 0.09);
      hitGain.gain.setValueAtTime(0.75, now);
      hitGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      hitOsc.connect(hitGain);
      hitGain.connect(dest);
      hitOsc.start(now);
      hitOsc.stop(now + 0.12);

      if (this.cachedTransientBuffer) {
        const crack = this.ctx.createBufferSource();
        crack.buffer = this.cachedTransientBuffer;
        const woodSnapFilter = this.ctx.createBiquadFilter();
        woodSnapFilter.type = 'bandpass';
        woodSnapFilter.frequency.setValueAtTime(1280, now);
        woodSnapFilter.Q.setValueAtTime(2.6, now);
        const crackGain = this.ctx.createGain();
        crackGain.gain.setValueAtTime(0.85, now);
        crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        crack.connect(woodSnapFilter);
        woodSnapFilter.connect(crackGain);
        crackGain.connect(dest);
        crack.start(now, 0, 0.085);
      }

      // B. Tumbling hollow timber stumps + flying bails clatter
      const woodBand = this.ctx.createBiquadFilter();
      woodBand.type = 'bandpass';
      woodBand.frequency.setValueAtTime(1120, now);
      woodBand.Q.setValueAtTime(1.6, now);
      woodBand.connect(dest);

      [
        { delay: 0.032, f0: 840, f1: 210, type: 'triangle' as OscillatorType, vol: 0.62 },
        { delay: 0.088, f0: 1180, f1: 310, type: 'triangle' as OscillatorType, vol: 0.56 },
        { delay: 0.145, f0: 590, f1: 140, type: 'triangle' as OscillatorType, vol: 0.52 },
        { delay: 0.195, f0: 2380, f1: 1280, type: 'sine' as OscillatorType, vol: 0.36 },
        { delay: 0.255, f0: 1920, f1: 980, type: 'sine' as OscillatorType, vol: 0.28 },
      ].forEach((hit) => {
        if (!this.ctx) return;
        const t = now + hit.delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = hit.type;
        osc.frequency.setValueAtTime(hit.f0, t);
        osc.frequency.exponentialRampToValueAtTime(hit.f1, t + 0.11);
        gain.gain.setValueAtTime(hit.vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        osc.connect(gain);
        gain.connect(woodBand);
        osc.start(t);
        osc.stop(t + 0.15);
      });
    } catch {
      // Ignored
    }
  }

  // 3b. Distinct Dismissal Sound 1: BOWLED (Ball smashing timber stumps + flying bails + stadium roar)
  public playDismissalBowled() {
    this.playStumpShatter();
    this.playCrowdRoar('wicket', 0.28);
  }

  // 3c. Distinct Dismissal Sound 2: LBW (Deep padded leg-guard thud + urgent HOWZAT appeal + stadium roar)
  public playDismissalLbw() {
    if (this.muted) return;
    try {
      this.initContext();
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        this.ensureBuffers();
        const now = this.ctx.currentTime + 0.005;
        const dest = this.getDestination();

        // Deep heavy pad thud (completely distinct from wood/bat)
        const padOsc = this.ctx.createOscillator();
        const padGain = this.ctx.createGain();
        padOsc.type = 'sine';
        padOsc.frequency.setValueAtTime(118, now);
        padOsc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
        padGain.gain.setValueAtTime(0.85, now);
        padGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        padOsc.connect(padGain);
        padGain.connect(dest);
        padOsc.start(now);
        padOsc.stop(now + 0.19);

        if (this.cachedTransientBuffer) {
          const puff = this.ctx.createBufferSource();
          puff.buffer = this.cachedTransientBuffer;
          const lp = this.ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(320, now);
          const puffGain = this.ctx.createGain();
          puffGain.gain.setValueAtTime(0.55, now);
          puffGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          puff.connect(lp);
          lp.connect(puffGain);
          puffGain.connect(dest);
          puff.start(now, 0, 0.1);
        }
      }
    } catch {
      // Ignored
    }
    this.scheduleTimer(() => this.playAppealHowzat(), 130);
    this.playCrowdRoar('wicket', 0.45);
  }

  // 3d. Distinct Dismissal Sound 3: CAUGHT & BOWLED (Sharp check-drive + reflex palm grab + crowd roar)
  public playDismissalCaughtAndBowled() {
    if (this.muted) return;
    try {
      this.initContext();
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        const now = this.ctx.currentTime + 0.005;
        const dest = this.getDestination();
        [0, 0.18].forEach((offset, i) => {
          if (!this.ctx) return;
          const t = now + offset;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(i === 0 ? 540 : 210, t);
          osc.frequency.exponentialRampToValueAtTime(i === 0 ? 160 : 75, t + 0.08);
          g.gain.setValueAtTime(0.65, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
          osc.connect(g);
          g.connect(dest);
          osc.start(t);
          osc.stop(t + 0.1);
        });
      }
    } catch {
      // Ignored
    }
    this.playCrowdRoar('wicket', 0.32);
  }

  // 3e. Distinct Dismissal Sound 4: CAUGHT (Crisp edge/loft + rising stadium gasp + glove snap + huge wicket roar)
  public playDismissalCaught() {
    this.playWillowCrack('four');
    this.scheduleTimer(() => this.playCrowdGasp(), 120);
    this.scheduleTimer(() => {
      if (this.muted) return;
      try {
        this.initContext();
        if (!this.ctx) return;
        this.ensureBuffers();
        const now = this.ctx.currentTime + 0.005;
        const dest = this.getDestination();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(78, now + 0.075);
        gain.gain.setValueAtTime(0.72, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + 0.095);
      } catch {}
    }, 390);
    this.playCrowdRoar('wicket', 0.50);
  }

  // 3f. Distinct Dismissal Sound 5: STUMPED (Fast keeper glove snap + sharp bail ping + appeal + roar)
  public playDismissalStumped() {
    if (this.muted) return;
    try {
      this.initContext();
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        const now = this.ctx.currentTime + 0.005;
        const dest = this.getDestination();
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2000, now);
        lp.connect(dest);
        [0, 0.085].forEach((offset, i) => {
          if (!this.ctx) return;
          const t = now + offset;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(i === 0 ? 240 : 1450, t);
          osc.frequency.exponentialRampToValueAtTime(i === 0 ? 95 : 640, t + 0.09);
          gain.gain.setValueAtTime(i === 0 ? 0.52 : 0.45, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
          osc.connect(gain);
          gain.connect(lp);
          osc.start(t);
          osc.stop(t + 0.12);
        });
      }
    } catch {
      // Ignored
    }
    this.scheduleTimer(() => this.playAppealHowzat(), 140);
    this.playCrowdRoar('wicket', 0.34);
  }

  // 3g. Distinct Dismissal Sound 6: RUN OUT (Direct hit wooden ping + urgent crowd gasp + roar)
  public playDismissalRunOut() {
    if (this.muted) return;
    try {
      this.initContext();
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        const now = this.ctx.currentTime + 0.005;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1650, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
        gain.gain.setValueAtTime(0.62, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(this.getDestination());
        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch {
      // Ignored
    }
    this.scheduleTimer(() => this.playCrowdGasp(), 140);
    this.playCrowdRoar('wicket', 0.34);
  }

  // 4. Subtle Ball Release / Whistle
  public playBallWhoosh() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.16);
    } catch {
      // Ignored
    }
  }

  // 4b. Coin Toss Metallic Spin & Clink
  public playCoinFlip() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(3200, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(1600, now + 0.22);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // Ignored
    }
  }

  public playCoinClink() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2600, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.35);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Ignored
    }
  }

  // 4c. Umpire / Bowler HOWZAT Appeal Roar
  public playAppealHowzat() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(980, now);

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(165, now);
      osc1.frequency.exponentialRampToValueAtTime(360, now + 0.16);
      osc1.frequency.exponentialRampToValueAtTime(135, now + 0.42);

      osc2.frequency.setValueAtTime(215, now);
      osc2.frequency.exponentialRampToValueAtTime(450, now + 0.16);
      osc2.frequency.exponentialRampToValueAtTime(175, now + 0.42);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.42, now + 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.getDestination());

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.46);
      osc2.stop(now + 0.46);
    } catch {
      // Ignored
    }
  }

  // 4d. Stadium IPL Horn Fanfare (Distinct 3-note Four Sting vs 4-note Six Fanfare)
  public playBoundaryHorn(type: 'four' | 'six' = 'six', delaySec: number = 0) {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005 + Math.max(0, delaySec);
      const dest = this.getDestination();
      const hornFilter = this.ctx.createBiquadFilter();
      hornFilter.type = 'lowpass';
      hornFilter.frequency.setValueAtTime(type === 'six' ? 1650 : 1450, now);
      hornFilter.connect(dest);

      const notes = type === 'six' ? [440, 554.37, 659.25, 880] : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const t = now + idx * 0.085;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, t);

        gain.gain.setValueAtTime(0.01, t);
        gain.gain.linearRampToValueAtTime(type === 'six' ? 0.24 : 0.18, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

        osc.connect(gain);
        overtone.connect(gain);
        gain.connect(hornFilter);

        osc.start(t);
        overtone.start(t);
        osc.stop(t + 0.24);
        overtone.stop(t + 0.24);
      });
    } catch {
      // Ignored
    }
  }

  // 4f. Distinct Dot Ball Sounds (Solid Defense vs Beaten Play-&-Miss vs Ring Stop)
  public playDotDefense() {
    this.playWillowCrack('dot');
  }

  public playDotPlayAndMiss() {
    this.playBallWhoosh();
    this.scheduleTimer(() => this.playCrowdGasp(), 130);
  }

  public playDotRingStop() {
    this.playWillowCrack('single');
    this.scheduleTimer(() => {
      if (this.muted) return;
      try {
        this.initContext();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        const now = this.ctx.currentTime + 0.005;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.06);
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(gain);
        gain.connect(this.getDestination());
        osc.start(now);
        osc.stop(now + 0.08);
      } catch {}
    }, 240);
  }

  // 4e. Crowd Gasp (Play & Miss or Dot Pressure)
  public playCrowdGasp() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.35);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.15);
      filter.Q.setValueAtTime(1.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.getDestination());

      noise.start(now);
      noise.stop(now + 0.38);
    } catch {
      // Ignored
    }
  }

  // 5. Auction Gavel Slam (Heavy Wooden Block Strike)
  public playAuctionGavel(isSold: boolean = false) {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const strikes = isSold ? [0, 0.12] : [0];
      const dest = this.getDestination();

      strikes.forEach((offset, idx) => {
        if (!this.ctx) return;
        const t = now + offset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(idx === 1 ? 2100 : 1700, t);
        osc.frequency.exponentialRampToValueAtTime(75, t + 0.08);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, t);
        filter.frequency.exponentialRampToValueAtTime(300, t + 0.1);

        const vol = idx === 1 ? 0.95 : 0.85;
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);

        osc.start(t);
        osc.stop(t + 0.22);
      });
    } catch {
      // Ignored
    }
  }

  // 5b. Auction Gavel Bang (Direct alias for hammer strike)
  public playGavelBang(isSold: boolean = true) {
    this.playAuctionGavel(isSold);
  }

  // 6. Bidding Paddle Snappy Click
  public playBiddingPaddle() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1500, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);

      gain.gain.setValueAtTime(0.65, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Ignored
    }
  }

  // 7. Trade Deal Completed (Ascending Contract Triumph Chord)
  public playTradeDealSuccess() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      const dest = this.getDestination();

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const t = now + idx * 0.07;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.5, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

        osc.connect(gain);
        gain.connect(dest);

        osc.start(t);
        osc.stop(t + 0.38);
      });
    } catch {
      // Ignored
    }
  }

  // 8. Trade / Action Rejected (Double Low Buzzer)
  public playTradeReject() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();

      [0, 0.12].forEach((offset) => {
        if (!this.ctx) return;
        const t = now + offset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(90, t + 0.09);

        gain.gain.setValueAtTime(0.55, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

        osc.connect(gain);
        gain.connect(dest);

        osc.start(t);
        osc.stop(t + 0.12);
      });
    } catch {
      // Ignored
    }
  }

  // 9. Card Swap / Shuffle Tactile Whoosh
  public playCardSwap() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.07);

      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Ignored
    }
  }

  // 10. Crisp UI Micro-Tap (Clear audible pop)
  public playUiTap(style: 'light' | 'medium' | 'select' = 'light') {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const freq = style === 'select' ? 950 : style === 'medium' ? 700 : 520;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);

      const vol = style === 'select' ? 0.6 : style === 'medium' ? 0.45 : 0.35;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignored
    }
  }

  // 11. Phase Lock / Metallic Latch Sound
  public playPhaseLock() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      const gain2 = this.ctx.createGain();

      osc1.type = 'square';
      osc1.frequency.setValueAtTime(1850, now);
      osc1.frequency.exponentialRampToValueAtTime(450, now + 0.06);
      gain1.gain.setValueAtTime(0.5, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(260, now + 0.04);
      osc2.frequency.exponentialRampToValueAtTime(70, now + 0.14);
      gain2.gain.setValueAtTime(0.7, now + 0.04);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc1.connect(gain1);
      gain1.connect(dest);
      osc2.connect(gain2);
      gain2.connect(dest);

      osc1.start(now);
      osc1.stop(now + 0.08);
      osc2.start(now + 0.04);
      osc2.stop(now + 0.2);
    } catch {
      // Ignored
    }
  }

  // 12. Confetti & Tournament Fanfare (Loud Victory Horns)
  public playConfettiFanfare() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime + 0.005;
      const notes = [587.33, 783.99, 987.77, 1174.66];
      const dest = this.getDestination();

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const t = now + idx * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.55, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

        osc.connect(gain);
        gain.connect(dest);

        osc.start(t);
        osc.stop(t + 0.42);
      });
    } catch {
      // Ignored
    }
  }

  /**
   * Deep heartbeat tension thumps for death overs pressure
   */
  public playHeartbeatTension() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();

      // Lub
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(58, now);
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.12);
      gain1.gain.setValueAtTime(0.7, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc1.connect(gain1);
      gain1.connect(dest);
      osc1.start(now);
      osc1.stop(now + 0.15);

      // Dub (slightly higher pitch, slightly delayed)
      const tDub = now + 0.14;
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(65, tDub);
      osc2.frequency.exponentialRampToValueAtTime(45, tDub + 0.12);
      gain2.gain.setValueAtTime(0.65, tDub);
      gain2.gain.exponentialRampToValueAtTime(0.001, tDub + 0.14);
      osc2.connect(gain2);
      gain2.connect(dest);
      osc2.start(tDub);
      osc2.stop(tDub + 0.15);
    } catch {
      // Ignored
    }
  }

  /**
   * Broadcast siren sting for Impact Player activation & key tactical timeouts
   */
  public playSirenSting() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.linearRampToValueAtTime(880, now + 0.15);
      osc.frequency.linearRampToValueAtTime(520, now + 0.3);
      osc.frequency.linearRampToValueAtTime(950, now + 0.45);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.62);
    } catch {
      // Ignored
    }
  }

  /**
   * Grand Championship & Playoff Trophy Fanfare with rich golden harmonics
   */
  public playTrophyCelebrationFanfare() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const chords = [
        { t: 0.0, freqs: [523.25, 659.25, 783.99] }, // C5, E5, G5
        { t: 0.18, freqs: [587.33, 739.99, 880.00] }, // D5, F#5, A5
        { t: 0.36, freqs: [659.25, 783.99, 987.77] }, // E5, G5, B5
        { t: 0.58, freqs: [783.99, 987.77, 1046.50, 1318.51] }, // G5, B5, C6, E6
      ];
      const dest = this.getDestination();

      chords.forEach(({ t, freqs }) => {
        freqs.forEach((freq) => {
          if (!this.ctx) return;
          const noteTime = now + t;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, noteTime);
          gain.gain.setValueAtTime(0.35, noteTime);
          gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.65);
          osc.connect(gain);
          gain.connect(dest);
          osc.start(noteTime);
          osc.stop(noteTime + 0.7);
        });
      });
    } catch {
      // Ignored
    }
  }

  /**
   * Snappy clock tick for final auction countdown & match timers
   */
  public playTimerTick(urgent: boolean = false) {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = urgent ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(urgent ? 1320 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(urgent ? 660 : 440, now + 0.035);
      gain.gain.setValueAtTime(urgent ? 0.38 : 0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(this.getDestination());
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Ignored
    }
  }

  /**
   * Tactile tab switch swoop for screens & drawers
   */
  public playTabSwitch() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.05);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.getDestination());
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Ignored
    }
  }

  /**
   * Umpire match-start chime when locking Playing XII and taking the field
   */
  public playMatchStartWhistle() {
    if (this.muted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime + 0.005;
      const dest = this.getDestination();
      [659.25, 987.77].forEach((freq, idx) => {
        if (!this.ctx) return;
        const t = now + idx * 0.08;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.45, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    } catch {
      // Ignored
    }
  }
}

export const gameAudio = new ProceduralCricketAudio();

// ─── CAPACITOR & WEB HAPTICS ENGINE ───
export type GameHapticType = 
  | 'light' 
  | 'medium' 
  | 'heavy' 
  | 'four' 
  | 'six' 
  | 'wicket' 
  | 'paddle' 
  | 'gavel' 
  | 'trade_success' 
  | 'trade_deal_success' 
  | 'trade_reject' 
  | 'lock';

export async function triggerGameHaptic(type: GameHapticType = 'light') {
  if (typeof window === 'undefined') return;

  // 1. Try native Capacitor Haptics
  try {
    const { Haptics, ImpactStyle, NotificationType } = await import('@capacitor/haptics');
    if (type === 'six') {
      await Haptics.impact({ style: ImpactStyle.Heavy });
      setTimeout(async () => {
        await Haptics.impact({ style: ImpactStyle.Heavy });
      }, 100);
    } else if (type === 'four') {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } else if (type === 'wicket') {
      await Haptics.notification({ type: NotificationType.Error });
    } else if (type === 'gavel') {
      await Haptics.impact({ style: ImpactStyle.Heavy });
      setTimeout(async () => {
        await Haptics.impact({ style: ImpactStyle.Medium });
      }, 110);
    } else if (type === 'trade_success' || type === 'trade_deal_success') {
      await Haptics.notification({ type: NotificationType.Success });
    } else if (type === 'trade_reject') {
      await Haptics.notification({ type: NotificationType.Warning });
    } else if (type === 'lock') {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } else if (type === 'paddle') {
      await Haptics.impact({ style: ImpactStyle.Light });
    } else if (type === 'heavy') {
      await Haptics.impact({ style: ImpactStyle.Heavy });
    } else if (type === 'medium') {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } else {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
    return;
  } catch {
    // Not running inside native Capacitor, proceed to navigator.vibrate fallback
  }

  // 2. Web Vibration API Fallback
  try {
    if ('vibrate' in navigator) {
      if (type === 'six') {
        navigator.vibrate([160, 60, 220]);
      } else if (type === 'four') {
        navigator.vibrate([100, 40, 100]);
      } else if (type === 'wicket') {
        navigator.vibrate([250, 70, 350]);
      } else if (type === 'gavel') {
        navigator.vibrate([120, 50, 180]);
      } else if (type === 'trade_success' || type === 'trade_deal_success') {
        navigator.vibrate([80, 50, 120]);
      } else if (type === 'trade_reject') {
        navigator.vibrate([180, 60, 180]);
      } else if (type === 'lock') {
        navigator.vibrate([90]);
      } else if (type === 'heavy') {
        navigator.vibrate(100);
      } else if (type === 'medium') {
        navigator.vibrate(45);
      } else if (type === 'paddle') {
        navigator.vibrate(25);
      } else {
        navigator.vibrate(20);
      }
    }
  } catch {
    // Ignored
  }
}
