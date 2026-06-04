/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Music, Waves, Shirt, Sparkle, PartyPopper } from 'lucide-react';

interface EventItem {
  id: string;
  day: string;
  date: string;
  timeSlot: string;
  title: string;
  theme: string;
  description: string;
  dressCode?: {
    men: string;
    women: string;
  };
  specialVisual?: 'ripples' | 'lights' | 'standard';
}

export default function Itinerary() {
  const events: EventItem[] = [
    {
      id: 'event1',
      day: '28 JUNE',
      date: 'Sunday Evening',
      timeSlot: 'EVENING - 5:00 PM onwards',
      title: 'THE SARTORIAL GALA NIGHT',
      theme: 'Elegant Regal Reception',
      description: 'Step into an evening of culture, celebration, and elegance featuring captivating folk dance performances, exciting games, heartwarming interactions, and unforgettable memories as we mark this special Silver Jubilee milestone.',
      dressCode: {
        men: 'Traditional Kurta Pajama',
        women: 'Graceful Indian Suit',
      },
      specialVisual: 'standard',
    },
    {
      id: 'event2',
      day: '29 JUNE',
      date: 'Monday Morning',
      timeSlot: 'MORNING - 10:00 AM onwards',
      title: 'THE RIPPLES & RESORT POOL PARTY',
      theme: 'Sun-drenched Oasis Vibe',
      description: 'Soak up the sun with delicious mocktails, breezy beats, pool plunge, and light resort luxury games.',
      dressCode: {
        men: 'Light Linen Shirts, Resort Shorts or Swimming Trunks',
        women: 'Breezy Resort Sun Dresses, Kaftans or Swimming Costumes',
      },
      specialVisual: 'ripples',
    },
    {
      id: 'event3',
      day: '29 JUNE',
      date: 'Monday Evening',
      timeSlot: 'EVENING - 6:00 PM onwards',
      title: 'THE GRAND SANGEET FEAST',
      theme: 'Starlit Melodies & Dancing',
      description: 'An evening filled with music, dance, laughter, heavy celebration dhol, and unforgettable family dance-offs.',
      specialVisual: 'lights',
    },
  ];

  return (
    <div className="relative py-14 px-6 select-none overflow-hidden bg-royal-dark">
      {/* Background visual grids */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Heading Block */}
      <div className="max-w-xl mx-auto text-center mb-12 relative z-10">
        <div className="flex justify-center mb-2.5">
          <div className="p-2.5 rounded-full border border-gold/30 bg-royal-light/30 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <PartyPopper className="w-5 h-5 text-gold animate-float" />
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-gold-gradient tracking-wide mb-1 uppercase font-medium">
          The Festivities Unfold
        </h2>
        <p className="text-[10px] text-ivory/50 font-sans uppercase tracking-[0.25em] mb-2">
          Anniversary Celebration Schedule
        </p>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
      </div>

      {/* Timeline List */}
      <div className="relative max-w-lg mx-auto flex flex-col gap-10">
        {/* Central connecting gold timeline wire */}
        <div className="absolute top-12 bottom-12 left-4 md:left-1/2 w-[1px] bg-gradient-to-b from-gold/30 via-gold/80 to-gold/30 pointer-events-none" />

        {events.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: idx * 0.15 }}
            className={`relative flex flex-col md:flex-row gap-6 md:gap-12 w-full ${
              idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Timeline center pin node */}
            <div className="absolute left-4 md:left-1/2 top-4 -translate-y-1/2 -translate-x-1/2 z-20">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                className="w-4 h-4 rounded-full bg-gradient-to-b from-gold-light to-gold-dark border border-white flex items-center justify-center shadow-[0_0_10px_#d4af37]"
              />
            </div>

            {/* Date Badge Section */}
            <div className={`w-full md:w-1/2 pl-10 md:pl-0 flex flex-col ${
              idx % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
            }`}>
              <div className="inline-flex flex-col">
                <span className="font-serif text-2xl font-bold text-gold-gradient tracking-widest">{event.day}</span>
                <span className="text-xs uppercase text-gold/80 font-sans tracking-widest mt-0.5">{event.date}</span>
                <span className="text-[10px] text-ivory/40 font-mono tracking-widest uppercase mt-1">{event.timeSlot}</span>
              </div>
            </div>

            {/* Event Details Luxury Card */}
            <div className="w-full md:w-1/2 pl-10 md:pl-0">
              <div className="relative rounded-2xl bg-gradient-to-b from-royal-blue/90 to-royal-dark/95 border border-gold/25 p-5 shadow-[0_12px_25px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden">
                {/* Special Visual Decoration Elements */}
                {event.specialVisual === 'ripples' && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
                    <div className="absolute inset-x-0 bottom-0 h-16 flex items-end justify-around">
                      <div className="w-16 h-16 rounded-full border border-gold/40 animate-ping" style={{ animationDuration: '3s' }} />
                      <div className="w-24 h-24 rounded-full border border-gold/30 animate-ping" style={{ animationDuration: '4s' }} />
                      <div className="w-12 h-12 rounded-full border border-gold/50 animate-ping" style={{ animationDuration: '2.5s' }} />
                    </div>
                  </div>
                )}

                {event.specialVisual === 'lights' && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
                    {/* Floating music nodes notes */}
                    <div className="absolute top-4 left-6 animate-float" style={{ animationDelay: '0.4s' }}>
                      <Music className="w-4 h-4 text-gold" />
                    </div>
                    <div className="absolute bottom-6 right-12 animate-float animate-pulse" style={{ animationDelay: '1.2s' }}>
                      <Music className="w-5 h-5 text-gold-light" />
                    </div>
                  </div>
                )}

                {/* Sparkling corner star */}
                <div className="absolute top-3 right-3 text-gold/30">
                  <Sparkle className="w-4 h-4 text-gold" />
                </div>

                {/* Event text details */}
                <span className="text-[10px] uppercase text-gold/80 font-sans tracking-[0.25em] font-medium block mb-1">
                  {event.theme}
                </span>
                <h3 className="font-serif text-lg font-bold text-ivory tracking-wide mb-2">
                  {event.title}
                </h3>
                <p className="text-xs text-ivory/75 font-sans leading-relaxed font-light mb-4">
                  {event.description}
                </p>

                {event.dressCode && (
                  <>
                    <div className="h-[1px] bg-gradient-to-r from-gold/30 via-transparent to-transparent mb-4" />

                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 mb-1">
                        <Shirt className="w-4 h-4 text-gold/90" />
                        <span className="text-[10px] uppercase font-sans tracking-widest text-gold-gradient font-semibold">
                          DRESS CODE SPECIFIED
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        <div className="p-2 sm:p-2.5 rounded-lg bg-royal-dark/90 border border-gold/15">
                          <span className="text-[9px] uppercase tracking-widest text-gold/50 block mb-0.5">Gentlemen</span>
                          <span className="text-[11px] text-ivory font-sans leading-tight block">{event.dressCode.men}</span>
                        </div>

                        <div className="p-2 sm:p-2.5 rounded-lg bg-royal-dark/90 border border-gold/15">
                          <span className="text-[9px] uppercase tracking-widest text-gold/50 block mb-0.5">Ladies</span>
                          <span className="text-[11px] text-ivory font-sans leading-tight block">{event.dressCode.women}</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
