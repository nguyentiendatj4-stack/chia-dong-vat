// Hệ thống âm thanh Web Audio API (không cần file ngoài)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.lastDrawTick = 0;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(freq, duration, type = 'sine', volume = 0.12, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playDrawTick() {
    const now = performance.now();
    if (now - this.lastDrawTick < 55) return;
    this.lastDrawTick = now;
    const pitch = 320 + Math.random() * 90;
    this.playTone(pitch, 0.045, 'triangle', 0.05, pitch * 1.15);
  }

  playSnap() {
    this.playTone(260, 0.12, 'triangle', 0.16, 540);
    setTimeout(() => this.playTone(540, 0.14, 'sine', 0.14, 720), 65);
  }

  playCancel() {
    this.playTone(280, 0.12, 'sine', 0.08, 160);
  }

  playBlocked() {
    this.playTone(150, 0.06, 'triangle', 0.05, 120);
  }

  playUndo() {
    const now = performance.now();
    if (now - this.lastDrawTick < 55) return;
    this.lastDrawTick = now;
    this.playTone(300, 0.06, 'sine', 0.07, 210);
  }

  playCountdown(sec) {
    const base = sec <= 2 ? 660 : 520;
    this.playTone(base, 0.11, 'sine', 0.11, base * 0.92);
  }

  playBump() {
    this.playTone(130, 0.09, 'triangle', 0.09, 65);
  }

  playFight() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Tiếng đánh nhau + cừu kêu hoảng
    this.playTone(460, 0.22, 'sawtooth', 0.13, 210);
    setTimeout(() => this.playTone(220, 0.18, 'square', 0.1, 90), 80);
    setTimeout(() => this.playTone(340, 0.16, 'sawtooth', 0.09, 140), 170);
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.22, 'triangle', 0.15, n * 1.02), idx * 95);
    });
  }

  playLose() {
    const notes = [392, 349.23, 311.13, 246.94];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.24, 'sawtooth', 0.1, n * 0.95), idx * 120);
    });
  }
}

export const sound = new SoundEngine();
