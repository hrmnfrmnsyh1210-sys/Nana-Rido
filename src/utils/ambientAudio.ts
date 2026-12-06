// Gentle Web Audio API pentatonic chime loop for optional wedding ambience
class AmbientChimePlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Warm D major pentatonic frequencies (Hz)
  private notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 440.0, 369.99];

  start(): boolean {
    if (this.isPlaying) return true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.playNextNote();
    this.timer = window.setInterval(() => {
      this.playNextNote();
    }, 1600);
    return true;
  }

  private playNextNote() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const freq = this.notes[this.step % this.notes.length];
    this.step += 1;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.6);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export const ambientPlayer = new AmbientChimePlayer();
