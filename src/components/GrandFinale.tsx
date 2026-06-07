/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart } from 'lucide-react';

export default function GrandFinale() {
  return (
    <div className="relative py-16 px-6 select-none bg-gradient-to-b from-royal-blue to-royal-dark text-center overflow-hidden flex flex-col justify-center min-h-[85vh]">
      <div className="max-w-xl mx-auto flex flex-col items-center relative z-10">
        {/* Reappearing Family Logo / Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
          className="relative mb-8 p-6"
        >
          {/* Glowing outer orbit rings */}
          <div className="absolute inset-0 border border-gold/20 rounded-full animate-spin" style={{ animationDuration: '30s' }} />
          <div className="absolute inset-2 border border-dotted border-gold/15 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
          
          <div className="relative w-28 h-28 rounded-full border border-gold/30 bg-royal-dark/90 flex flex-col items-center justify-center p-3 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Heart className="w-5 h-5 text-gold-gradient fill-gold/20 animate-pulse-slow mb-0.5" />
            <span className="font-serif text-2xl font-light text-gold-gradient pl-0.5">A&amp;M</span>
            
            <div className="mt-1 flex items-center gap-1 text-[8px] text-gold-light/60 tracking-[0.2em]">
              <Award className="w-2.5 h-2.5 text-gold" />
              <span>EST. 2001</span>
            </div>
          </div>
        </motion.div>

        {/* Cinematic Grand Quote */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-lg sm:text-xl text-ivory/90 leading-relaxed font-light italic mb-10 max-w-lg px-4"
        >
          "Your presence will be the greatest gift as we celebrate 25 years of love, togetherness, and memories."
        </motion.p>

        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mb-10" />

        {/* Core Invite statement block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[11px] text-gold uppercase tracking-[0.35em] font-semibold animate-pulse-slow">
            We Await Your Presence
          </span>
          
          <span className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide uppercase font-medium mt-1">
            28 – 29 June 2026
          </span>
          
          <span className="text-xs uppercase text-ivory/60 tracking-wider font-light mt-0.5">
            Nanda Hill, Udaipur
          </span>

          <div className="flex flex-col gap-0.5 mt-8 items-center text-center">
            <span className="text-[10px] sm:text-xs uppercase text-gold-light/90 tracking-[0.25em] font-medium block mb-1">
              With Blessings Of
            </span>
            <span className="font-serif text-lg text-ivory/90 font-medium tracking-wide">
              Shrimati Giniya Devi & Shrimati Gayatri Devi
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
