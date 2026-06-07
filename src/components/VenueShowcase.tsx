/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Compass, Sparkles } from 'lucide-react';
import nandaHillImg from '../assets/images/nanda_hill_resort.png';

export default function VenueShowcase() {
  const mapUrl = 'https://share.google/1XEBl6gcTehd0ORON';

  return (
    <div className="relative py-14 px-6 select-none bg-royal-blue overflow-hidden">
      {/* Background elegant golden sparkles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Heading Block */}
      <div className="max-w-xl mx-auto text-center mb-10 relative z-10">
        <div className="flex justify-center mb-2.5">
          <div className="p-2.5 rounded-full border border-gold/30 bg-royal-light/30 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Compass className="w-5 h-5 text-gold animate-spin" style={{ animationDuration: '20s' }} />
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-gold-gradient tracking-wide mb-1 uppercase font-medium">
          The Celebration Destination
        </h2>
        <p className="text-[10px] text-ivory/50 font-sans uppercase tracking-[0.25em] mb-2">
          Discover The Royal Venue
        </p>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Parallax Card Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative rounded-3xl bg-gradient-to-b from-royal-blue/90 to-royal-dark border border-gold/25 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Drone-style Cinematic Zoom Image block */}
          <div className="relative aspect-video w-full rounded-t-3xl overflow-hidden group shadow-inner">
            <img
              src={nandaHillImg}
              alt="Nanda Hill Resort"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-10000 ease-out transform scale-100 group-hover:scale-110 animate-pulse-slow"
              style={{ animationDuration: '5s' }}
            />
            
            {/* Top glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/95 via-transparent to-transparent opacity-90" />
            
            {/* Floating destination badge */}
            <div className="absolute bottom-4 left-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal-dark/90 backdrop-blur-md border border-gold/40 text-gold-light shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
              <MapPin className="w-4 h-4 text-gold shrink-0 animate-bounce" />
              <span className="font-serif tracking-widest text-xs uppercase font-medium">THE NANDA HILLS</span>
            </div>
          </div>

          {/* Under-panel Detail notes */}
          <div className="p-6 sm:p-8 flex flex-col items-center text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-gold">
              <Sparkles className="w-5 h-5 text-gold animate-pulse-slow" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide mb-3 font-semibold">
              Nanda Hill
            </h3>
            
            <p className="text-xs sm:text-sm text-ivory/80 font-sans leading-relaxed tracking-wider font-light max-w-lg mb-8">
              "Nestled amidst breathtaking views and serene surroundings, Nanda Hill sets the perfect stage for celebrating 25 beautiful years of togetherness."
            </p>

            <div className="h-[1px] w-40 bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />

            <div className="w-full max-w-sm mx-auto">
              <a
                id="maps_view_venue"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-gold/40 bg-royal-dark/90 text-gold-light hover:bg-gold hover:text-royal-dark transition-all duration-300 font-sans text-xs tracking-widest uppercase font-semibold hover:scale-103 cursor-pointer shadow-[0_4px_15px_rgba(212,175,55,0.05)]"
              >
                <MapPin className="w-4 h-4" />
                <span>View Venue on Map</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
