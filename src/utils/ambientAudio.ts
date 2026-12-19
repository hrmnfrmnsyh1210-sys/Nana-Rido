// Background wedding music player using the bundled Love Story audio asset
class AmbientMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }
    if (!this.audio) {
      this.audio = new Audio('/assets/Love%20Story.mp3.mpeg');
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.65;
    }
    return this.audio;
  }

  start(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;
    if (this.isPlaying && !audio.paused) return true;

    this.isPlaying = true;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        this.isPlaying = false;
      });
    }
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
  }
}

export const ambientPlayer = new AmbientMusicPlayer();
