/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { audioSynth } from '../utils/audioSynth';
import { youtubeAudio } from '../utils/youtubeAudio';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MusicController() {
  const [isMuted, setIsMuted] = useState(true);
  const playerHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    youtubeAudio.attachContainer(playerHostRef.current);
    setIsMuted(youtubeAudio.getIsMuted());

    const unsubscribe = youtubeAudio.subscribe((muted) => {
      setIsMuted(muted);
    });

    return () => unsubscribe();
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuteState = !isMuted;

    if (newMuteState) {
      audioSynth.setMute(true);
      youtubeAudio.mute();
    } else {
      audioSynth.setMute(false);
      youtubeAudio.unmuteFromUserGesture();
    }

    setIsMuted(newMuteState);
  };

  return (
    <div className="fixed top-5 right-5 z-[60] select-none">
      {/* Hidden YouTube player — always mounted, starts muted for mobile autoplay policies */}
      <div
        ref={playerHostRef}
        className="absolute opacity-0 pointer-events-none overflow-hidden"
        style={{ width: 1, height: 1, left: -9999, top: -9999 }}
        aria-hidden
      />

      <div className="relative flex items-center gap-3">
        <AnimatePresence>
          {isMuted && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              className="bg-royal-dark/90 text-gold-light border border-gold/30 rounded-full px-4 py-1.5 text-[10px] tracking-widest font-sans uppercase backdrop-blur-md shadow-lg"
            >
              <span>Tap for Music ♫</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          {!isMuted && (
            <>
              <div className="absolute -inset-1.5 rounded-full bg-gold/20 animate-ping opacity-60" />
              <div className="absolute -inset-2.5 rounded-full bg-gold/10 animate-pulse-slow" />
            </>
          )}

          <motion.button
            id="music_playback_control"
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleMute}
            className={`relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 border ${
              isMuted
                ? 'bg-royal-dark/80 text-gold/60 border-gold/20 hover:border-gold/50'
                : 'bg-gradient-to-b from-gold-light via-gold to-gold-dark text-royal-dark border-gold-light/40 shadow-[0_4px_12px_rgba(212,175,55,0.4)]'
            }`}
            aria-label={isMuted ? 'Play music' : 'Mute music'}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <div className="relative flex items-center justify-center p-2">
                <div className="flex gap-0.5 items-end h-4 w-5">
                  <motion.div
                    animate={{ height: ['20%', '80%', '20%'] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
                    className="w-1 bg-royal-dark rounded-full"
                  />
                  <motion.div
                    animate={{ height: ['20%', '100%', '20%'] }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                    className="w-1 bg-royal-dark rounded-full shadow-[0_0_4px_rgba(11,31,58,0.5)]"
                  />
                  <motion.div
                    animate={{ height: ['20%', '60%', '20%'] }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                    className="w-1 bg-royal-dark rounded-full"
                  />
                </div>
              </div>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
