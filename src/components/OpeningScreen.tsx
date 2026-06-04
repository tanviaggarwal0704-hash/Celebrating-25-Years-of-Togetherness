/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioSynth } from '../utils/audioSynth';
import { youtubeAudio } from '../utils/youtubeAudio';
import { Award, Heart } from 'lucide-react';

interface OpeningScreenProps {
  onOpen: () => void;
}

export default function OpeningScreen({ onOpen }: OpeningScreenProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; delay: number; scale: number }[]>([]);

  // Generate gentle ambient floating particles
  useEffect(() => {
    const list = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      scale: 0.5 + Math.random() * 1.2,
    }));
    setParticles(list);
  }, []);

  const handleReveal = () => {
    if (isOpening) return;
    setIsOpening(true);
    
    // Play the epic orchestral opening synthesizer chord
    audioSynth.playMagicSealReveal();
    // Initialize the background audio sequencer
    audioSynth.init();
    
    // Unmute YouTube in the same tap (required for iOS / Android autoplay rules)
    youtubeAudio.unmuteFromUserGesture();

    // Allow 1.6s for visual golden curtain split animation before telling parent to show full content
    setTimeout(() => {
      onOpen();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-royal-dark select-none">
      {/* Background ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: '100%' }}
            animate={{ 
              opacity: [0, 0.6, 0.6, 0], 
              y: '-10%',
              x: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`]
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear'
            }}
            className="absolute rounded-full bg-gold/40 shadow-[0_0_8px_#d4af37]"
            style={{
              left: `${p.x}%`,
              width: `${2 * p.scale}px`,
              height: `${2 * p.scale}px`,
            }}
          />
        ))}
      </div>

      {/* Cinematic Golden Light Line - Splits in two during opening */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent shadow-[0_0_12px_#d4af37]"
          />
        )}
      </AnimatePresence>

      {/* Curtain Panels - Left & Right Doors */}
      <div className="absolute inset-0 flex">
        {/* Left Door */}
        <motion.div
          animate={isOpening ? { x: '-100%' } : { x: '0%' }}
          transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-gradient-to-r from-royal-dark to-royal-blue border-r border-gold/10 relative"
        >
          {/* Subtle luxurious overlay pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]" />
        </motion.div>

        {/* Right Door */}
        <motion.div
          animate={isOpening ? { x: '100%' } : { x: '0%' }}
          transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-gradient-to-l from-royal-dark to-royal-blue border-l border-gold/10 relative"
        >
          {/* Subtle luxurious overlay pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]" />
        </motion.div>
      </div>

      {/* Main Center Seal & Monogram Container */}
      <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-6">
        <motion.div
          animate={isOpening ? { scale: 0.8, opacity: 0, y: -50 } : { scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="flex flex-col items-center text-center max-w-md"
        >
          {/* Royal Seal Monogram Decoration */}
          <div className="relative mb-8 p-12">
            {/* outer luxury rotating golden circles */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border border-dashed border-gold/30 rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 border border-dotted border-gold/20 rounded-full"
            />
            <div className="absolute inset-4 border border-gold/40 rounded-full flex items-center justify-center bg-royal-dark/95 shadow-[0_0_30px_rgba(11,31,58,0.8)]">
              {/* Inner glow backdrop */}
              <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] animate-pulse-slow" />
            </div>

            {/* Monogram A&M / 25 */}
            <div className="relative z-10 w-44 h-44 flex flex-col justify-center items-center">
              <span className="font-serif text-5xl font-light text-gold-gradient tracking-widest pl-1">A&M</span>
              
              <div className="my-1 w-16 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
              
              <div className="flex items-center gap-1.5 text-gold/80 text-xs tracking-[0.25em]">
                <Award className="w-3.5 h-3.5 text-gold animate-pulse" />
                <span>25 YEARS</span>
              </div>
              <span className="text-[10px] text-gold/50 font-sans tracking-widest font-normal uppercase mt-0.5">Silver Jubilee</span>
            </div>
          </div>

          {/* Luxury Text */}
          <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-2 animate-pulse-slow">
            Anniversary Invitation
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory tracking-wide leading-tight mb-8">
            Ashok <span className="font-sans text-xl text-gold/90 font-light">&amp;</span> Mamta
          </h1>

          {/* 3D Wax style gold interactive Seal Button */}
          <div className="relative">
            {/* Pulsing button shadow halo */}
            <div className="absolute -inset-4 rounded-full bg-gold/15 blur-lg animate-pulse" />
            
            <motion.button
              id="open_invitation_button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReveal}
              className="relative w-36 h-36 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark border border-gold-light/40 flex flex-col items-center justify-center text-royal-dark cursor-pointer shadow-[0_12px_25px_rgba(212,175,55,0.4),inset_0_2px_4px_rgba(255,255,255,0.6)] font-sans text-xs tracking-wider font-bold transition-all duration-300"
            >
              {/* Shining bar sliding overlay */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-30 -translate-x-[150%] animate-shimmer" style={{ animationDuration: '4s' }} />
              </div>

              {/* Heart logo */}
              <Heart className="w-6 h-6 text-royal-dark fill-royal-dark mb-1 animate-bounce" />
              <span className="uppercase text-[11px] tracking-widest mt-1">Tap to Open</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
