/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const VIDEO_ID = 'sZfnwayum2M';

type YTPlayer = {
  unMute: () => void;
  mute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: Record<string, (event: { target: YTPlayer }) => void>;
    }
  ) => YTPlayer;
  PlayerState?: { PLAYING: number; PAUSED: number; ENDED: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<void> | null = null;

function loadYouTubeIframeAPI(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (existing) {
      const check = () => {
        if (window.YT?.Player) resolve();
        else setTimeout(check, 50);
      };
      check();
      return;
    }

    const priorReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      priorReady?.();
      resolve();
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
    document.head.appendChild(script);
  });

  return apiLoadPromise;
}

class YouTubeAudio {
  private isMuted = true;
  private wantsUnmuted = false;
  private player: YTPlayer | null = null;
  private container: HTMLElement | null = null;
  private listeners = new Set<(muted: boolean) => void>();

  /** Mount target for the hidden player (call from MusicController). */
  public attachContainer(element: HTMLElement | null) {
    if (!element || this.container === element) return;
    this.container = element;
    void this.ensurePlayer();
  }

  private async ensurePlayer() {
    if (!this.container || this.player) return;

    try {
      await loadYouTubeIframeAPI();
      if (!this.container || this.player) return;

      const origin =
        typeof window !== 'undefined' ? window.location.origin : '';

      this.player = new window.YT!.Player(this.container, {
        height: '1',
        width: '1',
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          playsinline: 1,
          loop: 1,
          playlist: VIDEO_ID,
          rel: 0,
          modestbranding: 1,
          disablekb: 1,
          fs: 0,
          ...(origin ? { origin } : {}),
        },
        events: {
          onReady: (event) => {
            event.target.playVideo();
            if (this.wantsUnmuted) {
              this.applyUnmute(event.target);
            }
          },
        },
      });
    } catch (e) {
      console.warn('YouTube player failed to initialize:', e);
    }
  }

  /** Call synchronously from a user tap/click (required on iOS & Android). */
  public unmuteFromUserGesture() {
    this.wantsUnmuted = true;
    this.isMuted = false;

    if (this.player) {
      this.applyUnmute(this.player);
    }

    this.notifyListeners();
    void this.ensurePlayer();
  }

  private applyUnmute(player: YTPlayer) {
    try {
      player.unMute();
      player.setVolume(100);
      player.playVideo();
    } catch (e) {
      console.warn('YouTube playback failed:', e);
    }
  }

  public mute() {
    this.wantsUnmuted = false;
    this.isMuted = true;

    if (this.player) {
      try {
        this.player.mute();
        this.player.pauseVideo();
      } catch (e) {
        console.warn('YouTube pause failed:', e);
      }
    }

    this.notifyListeners();
  }

  public setMute(mute: boolean) {
    if (mute) this.mute();
    else this.unmuteFromUserGesture();
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public subscribe(listener: (muted: boolean) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((l) => l(this.isMuted));
  }
}

export const youtubeAudio = new YouTubeAudio();
