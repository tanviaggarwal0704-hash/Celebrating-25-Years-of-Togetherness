/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioSynth } from './utils/audioSynth';
import { Heart, ChevronDown, Sparkles, UserCheck } from 'lucide-react';

// Modular Component Imports
import OpeningScreen from './components/OpeningScreen';
import MusicController from './components/MusicController';
import JourneyTimeline from './components/JourneyTimeline';
import CountdownTimer from './components/CountdownTimer';
import ScratchCard from './components/ScratchCard';
import Itinerary from './components/Itinerary';
import VenueShowcase from './components/VenueShowcase';
import GrandFinale from './components/GrandFinale';
import GaneshaEmblem from './components/GaneshaEmblem';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; speed: number }[]>([]);

  // Refs for tracking active scroll positions to transition music
  const headerRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const celebrationRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);

  // Generate beautiful background particles for the invite space
  useEffect(() => {
    const list = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      speed: 15 + Math.random() * 15,
    }));
    setParticles(list);
  }, []);

  // Scroll spy effect to crossfade music themes based on active layout position
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Calculate vertical offsets
      const storyTop = storyRef.current?.offsetTop || vh;
      const celebrationTop = celebrationRef.current?.offsetTop || (vh * 2.5);
      const finaleTop = finaleRef.current?.offsetTop || (vh * 5.5);

      // Map scrolling levels to respective synth tracks
      if (scrollY >= finaleTop - (vh / 2)) {
        audioSynth.playTheme('finale');
      } else if (scrollY >= celebrationTop - (vh / 2)) {
        audioSynth.playTheme('celebration');
      } else if (scrollY >= storyTop - (vh / 2)) {
        audioSynth.playTheme('story');
      } else {
        audioSynth.playTheme('opening');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    // Smooth start on opening theme
    audioSynth.playTheme('opening');
  };

  return (
    <div className="relative min-h-screen bg-royal-dark text-ivory antialiased font-sans scroll-smooth">
      {/* Music player always mounted so playback can start on the opening tap */}
      <MusicController />

      {/* Absolute Opening Gate overlay panel */}
      <AnimatePresence>
        {!isOpen && (
          <OpeningScreen onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      {/* Main Core Invitation Content (revealed after tapping seal click) */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0 }}
          className="relative w-full overflow-hidden"
        >
          {/* Universal floating stars backdrop layer */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                animate={{ 
                  y: ['100vh', '-10vh'],
                  x: [`${p.x}vw`, `${p.x + (Math.random() * 8 - 4)}vw`]
                }}
                transition={{
                  duration: p.speed,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute w-[2px] h-[2px] bg-gold rounded-full shadow-[0_0_8px_#d4af37]"
                style={{
                  left: `${p.x}vw`,
                  top: `${p.y}vh`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  opacity: 0.2 + Math.random() * 0.4
                }}
              />
            ))}
          </div>

          {/* SECTION 2 & 3: GRAND REVEAL LANDING HERO (Opening track) */}
          <div 
            ref={headerRef}
            className="relative h-screen flex flex-col justify-center items-center px-6 py-16 sm:py-20 text-center select-none"
          >
            <div className="flex flex-col items-center gap-4 sm:gap-5 max-w-md w-full">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0 }}
                className="flex justify-center pointer-events-none"
              >
                <GaneshaEmblem />
              </motion.div>

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 1.0, delay: 0.3 }}
                className="text-[11px] uppercase tracking-[0.4em] text-gold-light font-medium"
              >
                25 Years of Togetherness
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="font-serif text-5xl sm:text-7xl text-gold-gradient tracking-wide leading-none flex flex-col items-center gap-1 sm:gap-1.5"
              >
                <span>Ashok</span>
                <span className="font-sans text-xl sm:text-2xl text-gold/90 font-light tracking-widest">&</span>
                <span>Mamta</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1.0, delay: 1.0 }}
                className="text-xs tracking-[0.2em] uppercase text-ivory/60 max-w-sm leading-relaxed"
              >
                CELEBRATING A SILVER LIFETIME OF ENDURING LOVE
              </motion.p>

              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>

            {/* Scroll Indicator (Section 3) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4, repeat: Infinity, repeatType: 'reverse' }}
              className="absolute bottom-10 flex flex-col items-center gap-1.5 cursor-pointer"
              onClick={() => {
                storyRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="text-[10px] text-gold-light/60 uppercase tracking-[0.25em] font-sans">
                Scroll to Relive the Journey
              </span>
              <ChevronDown className="w-5 h-5 text-gold animate-bounce" />
            </motion.div>
          </div>

          {/* SECTION 4: INVITATION MESSAGE CARD (Soft Piano track continues) */}
          <div className="relative py-14 px-6 border-t border-gold/10 bg-royal-dark/95 z-10">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="relative rounded-3xl bg-gradient-to-b from-royal-blue/90 to-royal-dark border border-gold/25 p-8 sm:p-12 text-center shadow-[0_20px_45px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden"
              >
                {/* Shiny gold corner ornaments decor border */}
                <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
                <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

                <div className="flex justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                </div>

                <p className="font-serif text-lg sm:text-xl text-gold-light italic leading-relaxed font-light mb-6">
                  "A journey of love, trust, laughter, and countless cherished memories has beautifully unfolded over the past 25 years."
                </p>

                <p className="text-xs sm:text-[14px] text-ivory/85 font-sans leading-loose tracking-wide font-light max-w-lg mx-auto mb-8">
                  As we celebrate this remarkable milestone in our lives, we warmly invite you and your family to join us in honoring the bond that has grown stronger with every passing year. Your presence will make this celebration even more meaningful and memorable.
                </p>

                {/* Card Ending Line */}
                <p className="mt-4 text-[10px] sm:text-xs text-gold-gradient font-medium tracking-widest uppercase">
                  Join us as we celebrate 25 Years of Togetherness
                </p>
              </motion.div>
            </div>
          </div>

          {/* SECTION 5: HOSTED BY SHOWCASE VIEW (Crossfades into Story track) */}
          <div 
            ref={storyRef}
            className="relative py-14 px-6 bg-gradient-to-b from-royal-dark to-royal-blue select-none z-10"
          >
            <div className="max-w-xl mx-auto text-center relative z-10">
              <span className="text-[10px] uppercase text-gold/60 tracking-[0.3em] font-sans font-medium block mb-1">
                Warmest Invitations From
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-gold-gradient tracking-wide mb-10 uppercase font-medium">
                Hosted With Love By
              </h2>

              {/* Luxury Frame Grid holding Hosts details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center mt-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="rounded-2xl border border-gold/20 bg-royal-dark/90 p-5 shadow-lg relative"
                >
                  <div className="absolute top-2 right-2 text-gold/30">
                    <Heart className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] text-gold-light/40 uppercase tracking-widest block mb-1 font-mono">Duo of Honour</span>
                  <p className="font-serif text-xl font-bold text-ivory tracking-wide">Ashok &amp; Mamta</p>
                  <span className="text-[11px] text-ivory/60 font-sans tracking-wide block mt-1">Sustaining 25 beautiful years</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="rounded-2xl border border-gold/20 bg-royal-dark/90 p-5 shadow-lg relative"
                >
                  <div className="absolute top-2 right-2 text-gold/30">
                    <UserCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] text-gold-light/40 uppercase tracking-widest block mb-1 font-mono">Loving Family</span>
                  <p className="font-serif text-xl font-bold text-ivory tracking-wide">Tanvi Aggarwal</p>
                  <p className="font-serif text-xl font-bold text-ivory tracking-wide mt-1">Keshav Aggarwal</p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* SECTION 6: THE CELESTIAL HORIZONTAL PHOTO GALLERY (Story track continues) */}
          <JourneyTimeline />

          {/* SECTIONS 7 & 8 & 9: THE SPECTATOR CELEBRATION (Celebration track) */}
          <div 
            ref={celebrationRef}
            className="relative border-t border-gold/10 bg-royal-dark/90"
          >
            {/* Live Count countdown clock */}
            <CountdownTimer />

            {/* Interactive scratching block */}
            <ScratchCard />

            {/* Timeline Itinerary of events */}
            <Itinerary />
          </div>

          {/* SECTION 11 & 12: THE GRAND REVELATIONS (Finale track) */}
          <div 
            ref={finaleRef}
            className="relative border-t border-gold/10"
          >
            {/* Showcasing maps detail */}
            <VenueShowcase />

            {/* Ending quotes visual card */}
            <GrandFinale />
          </div>
        </motion.div>
      )}
    </div>
  );
}
