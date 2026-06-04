/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicTheme } from '../types';

class CinematicAudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private activeTheme: MusicTheme = 'opening';
  private isMuted: boolean = true;
  private timerId: any = null;
  private chordIndex: number = 0;
  private chordSequence: number[][] = [];

  // Theme chords in frequencies
  // Chords are designed to evoke specific emotions
  private themes = {
    opening: [
      [164.81, 220.00, 261.63, 329.63, 392.00], // Am7 (A2, A3, C4, E4, G4) - Elegant & reflective
      [146.83, 196.00, 246.94, 293.66, 392.00], // G/D (D3, G3, B3, D4, G4) - Hopeful
      [130.81, 196.00, 261.63, 329.63, 392.00], // Cmaj7 (C3, G3, C4, E4, G4) - Warm
      [174.61, 220.00, 261.63, 349.23, 440.00], // Fmaj7 (F3, A3, C4, F4, A4) - Emotional
    ],
    story: [
      [110.00, 220.00, 261.63, 329.63, 440.00], // Am (A2 - A3 - C4 - E4 - A4) - Cinematic deep strings
      [130.81, 261.63, 329.63, 392.00, 523.25], // C (C3 - C4 - E4 - G4 - C5) - Grand reveal
      [146.83, 293.66, 349.23, 440.00, 587.33], // Dm (D3 - D4 - F4 - A4 - D5) - Emotional surge
      [164.81, 329.63, 392.00, 493.88, 659.25], // Em (E3 - E4 - G4 - B4 - E5) - Royal nostalgia
    ],
    celebration: [
      [130.81, 261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9 - Grand, celebratory
      [146.83, 293.66, 392.00, 440.00, 493.88, 587.33], // G add9 - Joyous and shimmering
      [110.00, 220.00, 329.63, 392.00, 523.25, 587.33], // Am9 - Dreamy, celebratory
      [174.61, 349.23, 392.00, 440.00, 523.25, 659.25], // Fmaj9 - Epic, broad celebratory
    ],
    finale: [
      [130.81, 196.00, 261.63, 329.63, 392.00], // Cmaj7 - Serene resolution
      [130.81, 220.00, 261.63, 349.23, 440.00], // Fmaj7/C - Warm embrace
      [130.81, 196.00, 261.63, 329.63, 392.00], // Cmaj7 - Safe haven
      [130.81, 196.00, 261.63, 329.63, 493.88], // Cmaj9 - Elegant absolute peace
    ]
  };

  constructor() {
    this.chordSequence = this.themes.opening;
  }

  // Initialize Web Audio Context after user gesture
  public init() {
    if (this.ctx) return;

    try {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      
      // Master Gain for volume controller
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Create a lush Reverb-like stereo delay line
      this.delayNode = this.ctx.createDelay(2.0);
      this.delayNode.delayTime.setValueAtTime(0.6, this.ctx.currentTime);

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.4, this.ctx.currentTime);

      // Connect Delay loop to delay feedback and back to delay
      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);

      // Feed Delay into master
      this.delayNode.connect(this.masterGain);

      this.isMuted = false;
      this.masterGain.gain.linearRampToValueAtTime(0.5, this.ctx.currentTime + 1.5);

      // Ambient sequencer disabled to let the beautiful custom YouTube background song play without clash
      // this.startAmbientSequencer();
    } catch (e) {
      console.warn("Web Audio API is not supported in this browser:", e);
    }
  }

  // Set Mute control from user interface
  public setMute(mute: boolean) {
    this.isMuted = mute;
    
    if (!this.ctx) {
      if (!mute) {
        this.init();
      }
      return;
    }

    if (!mute && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const currentVol = mute ? 0 : 0.5;
    this.masterGain?.gain.linearRampToValueAtTime(currentVol, this.ctx.currentTime + 0.8);
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Changes active cinematic theme with smooth crossfade
  public playTheme(theme: MusicTheme) {
    if (this.activeTheme === theme) return;
    this.activeTheme = theme;
    this.chordIndex = 0;
    this.chordSequence = this.themes[theme];

    // Give a tactile chime tone as feedback on scroll/phase transition
    this.playTransitionChime();
  }

  // Triggers cinematic transitional sweep
  private playTransitionChime() {
    if (!this.ctx || this.isMuted) return;

    const t = this.ctx.currentTime;
    
    // Low Sweep
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 1.2);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(1000, t + 1.0);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.15, t + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(t);
    osc.stop(t + 1.5);

    // High Shimmer Chime
    const bellOsc = this.ctx.createOscillator();
    const bellGain = this.ctx.createGain();

    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(2500, t);
    bellOsc.frequency.exponentialRampToValueAtTime(3000, t + 0.4);

    bellGain.gain.setValueAtTime(0, t);
    bellGain.gain.linearRampToValueAtTime(0.08, t + 0.05);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);

    bellOsc.connect(bellGain);
    bellGain.connect(this.masterGain!);

    bellOsc.start(t);
    bellOsc.stop(t + 0.9);
  }

  // Runs background procedural sequencer loop
  private startAmbientSequencer() {
    if (this.timerId) return;

    const playNextBar = () => {
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') return;

      const t = this.ctx.currentTime;
      const currentChord = this.chordSequence[this.chordIndex] || this.chordSequence[0];
      
      // Determine synth instrument settings depending on current theme
      switch (this.activeTheme) {
        case 'opening':
          // Soft grand piano: gentle arpeggiating sine notes with warm reverb
          currentChord.forEach((freq, index) => {
            const delay = index * 0.15;
            this.playSoftNote(freq, t + delay, 2.5, 'sine', 0.1);
          });
          break;

        case 'story':
          // Emotional filtered long strings: heavy swelling warm pads
          currentChord.forEach((freq, index) => {
            // Lower octave strings base
            const bassFreq = freq / 2;
            this.playSoftNote(bassFreq, t, 4.0, 'triangle', 0.08, 200, 800);
            this.playSoftNote(freq, t + (index * 0.05), 3.5, 'sawtooth', 0.04, 300, 600);
          });
          break;

        case 'celebration':
          // Glowing bells and uplifting rhythmic elements
          currentChord.forEach((freq, index) => {
            const delay = index * 0.08;
            // Play glittering chime
            this.playSoftNote(freq * 2, t + delay, 1.2, 'sine', 0.08);
            // Dynamic base chord
            if (index % 2 === 0) {
              this.playSoftNote(freq, t, 2.2, 'triangle', 0.06, 400, 1200);
            }
          });
          break;

        case 'finale':
          // Ethereal slow sweep fading out
          currentChord.forEach((freq, index) => {
            const bass = freq / 2;
            this.playSoftNote(bass, t, 5.0, 'triangle', 0.08, 150, 400);
            this.playSoftNote(freq, t + (index * 0.1), 4.5, 'sine', 0.05, 300, 450);
          });
          break;
      }

      this.chordIndex = (this.chordIndex + 1) % this.chordSequence.length;

      // Cycle bar times based on theme tempo
      const barDuration = this.activeTheme === 'celebration' ? 3000 : 4500;
      this.timerId = setTimeout(playNextBar, barDuration);
    };

    playNextBar();
  }

  // Synthesizes a solid rich note with custom filters
  private playSoftNote(
    freq: number, 
    startTime: number, 
    duration: number, 
    type: 'sine' | 'triangle' | 'sawtooth', 
    volume: number,
    lowPassStart?: number,
    lowPassEnd?: number
  ) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    // Subtle vibrato
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(4.5, startTime); // 4.5Hz
    vibratoGain.gain.setValueAtTime(1.5, startTime); // subtle detune
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    vibrato.start(startTime);
    vibrato.stop(startTime + duration);

    // Clean resonant lowpass filter
    filter.type = 'lowpass';
    const fStart = lowPassStart || 1200;
    const fEnd = lowPassEnd || 800;
    filter.frequency.setValueAtTime(fStart, startTime);
    filter.frequency.exponentialRampToValueAtTime(fEnd, startTime + duration);
    filter.Q.setValueAtTime(3.0, startTime);

    // Warm envelope
    gain.gain.setValueAtTime(0, startTime);
    // Attack duration
    const attack = duration * 0.3;
    gain.gain.linearRampToValueAtTime(volume, startTime + attack);
    // Exponential release
    gain.gain.setValueAtTime(volume, startTime + duration - 0.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Connections
    osc.connect(filter);
    filter.connect(gain);
    
    // Send a portion to delay for beautiful stereophonic spaces and rest directly
    gain.connect(this.masterGain);
    if (this.delayNode) {
      gain.connect(this.delayNode);
    }

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // Quick sound effect for the magical monogram opening trigger seal click
  public playMagicSealReveal() {
    if (!this.ctx) {
      this.init();
    }
    if (this.isMuted || !this.ctx) return;

    const t = this.ctx.currentTime;
    
    // Epic orchestral golden drone pulse
    const frequencies = [130.81, 164.81, 196.00, 261.63, 329.63, 392.00, 523.25]; // Lush C major chord
    frequencies.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      const filter = this.ctx!.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.005, t + 2.5); // Warm slight detune

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(200, t);
      filter.frequency.exponentialRampToValueAtTime(1500, t + 1.2);
      filter.Q.setValueAtTime(4, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(t);
      osc.stop(t + 3.0);
    });

    // Glitter chime burst
    for (let i = 0; i < 15; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const chimeTime = t + (i * 0.08);
      const frequency = 800 + Math.random() * 2000;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, chimeTime);

      gain.gain.setValueAtTime(0, chimeTime);
      gain.gain.linearRampToValueAtTime(0.05, chimeTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, chimeTime + 0.4);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(chimeTime);
      osc.stop(chimeTime + 0.5);
    }
  }

  public shutdown() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioSynth = new CinematicAudioSynth();
