/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Film } from 'lucide-react';
import weddingDayImg from '../assets/images/wedding_day_2001.jpg';
import travels2019Img from '../assets/images/travels_2019.jpg';
import silverTogethernessImg from '../assets/images/silver_togetherness_2026.jpg';
import familyMilestonesImg from '../assets/images/family_milestones_2012.jpg';
import earlyYearsImg from '../assets/images/early_years_2006.jpg';

interface TimelineCard {
  year: string;
  title: string;
  caption: string;
  image: string;
}

const AUTO_ROTATE_MS = 2000;
const PAUSE_AFTER_INTERACTION_MS = 6000;

const JOURNEY_CARDS: TimelineCard[] = [
  {
    year: '2001',
    title: 'The Sacred Wedding Day',
    caption: 'Two souls united under sacred vows. The breathtaking beginning of an enduring royal journey built on eternal love.',
    image: weddingDayImg,
  },
  {
    year: '2006',
    title: 'Our Early Years Together',
    caption: 'Nurturing trust and painting beautiful dreams. Savoring the quiet warmth of cozy evenings and countless hearty laughs.',
    image: earlyYearsImg,
  },
  {
    year: '2012',
    title: 'Blossoming Family Milestones',
    caption: 'The golden laughter of children filled our hallways. Every step a celebration, every milestone a treasured core memory.',
    image: familyMilestonesImg,
  },
  {
    year: '2019',
    title: 'Cherished Memories & Travels',
    caption: 'Wandering through peaceful vistas and creating sweet stories in foreign skies. Growing together side-by-side.',
    image: travels2019Img,
  },
  {
    year: '2026',
    title: '25 Years of Silver Togetherness',
    caption: 'Holding hands across twenty-five years of shared trust, beautiful laughter, and endless devotion.',
    image: silverTogethernessImg,
  },
];

function JourneyCard({ card, animateIn }: { card: TimelineCard; animateIn: boolean }) {
  const isWeddingCard = card.year === '2001';
  const isEarlyYearsCard = card.year === '2006';
  const isFamilyCard = card.year === '2012';
  const isTravelsCard = card.year === '2019';
  const isSilverCard = card.year === '2026';

  return (
    <motion.div
      data-journey-card
      initial={animateIn ? { opacity: 0, x: 50, scale: 0.95 } : false}
      whileInView={animateIn ? { opacity: 1, x: 0, scale: 1 } : undefined}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7 }}
      className="flex-shrink-0 w-[290px] sm:w-[340px] snap-center rounded-2xl bg-gradient-to-b from-royal-blue/90 to-royal-dark border border-gold/20 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.5)] relative flex flex-col justify-between"
    >
      <div className="journey-cinematic-frame relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 border border-gold/10 group shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        <div className="journey-cinematic-inner overflow-hidden">
          <img
            src={card.image}
            alt={card.title}
            referrerPolicy="no-referrer"
            className={`journey-cinematic-photo ${
              isWeddingCard
                ? 'journey-cinematic-photo--wedding'
                : isEarlyYearsCard
                  ? 'journey-cinematic-photo--early-years'
                  : isFamilyCard
                    ? 'journey-cinematic-photo--family'
                    : isTravelsCard
                      ? 'journey-cinematic-photo--travels'
                      : isSilverCard
                        ? 'journey-cinematic-photo--silver'
                        : ''
            }`}
          />
        </div>

        <div className="journey-cinematic-glow" aria-hidden />
        <div className="journey-cinematic-grain" aria-hidden />
        <div className="journey-cinematic-vignette" aria-hidden />
        <div className="absolute inset-0 z-[6] bg-gradient-to-t from-royal-dark/40 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          <h3 className="font-serif text-lg font-medium text-gold-gradient tracking-wide">
            {card.title}
          </h3>
        </div>
        <p className="text-xs sm:text-[13px] text-ivory/70 font-sans leading-relaxed font-light">
          {card.caption}
        </p>
      </div>
    </motion.div>
  );
}

export default function JourneyTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isJumping = useRef(false);
  const currentIndexRef = useRef(JOURNEY_CARDS.length);
  const pauseUntilRef = useRef(0);
  const userInteractingRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const loopCards = useMemo(
    () => [...JOURNEY_CARDS, ...JOURNEY_CARDS, ...JOURNEY_CARDS],
    []
  );

  const getScrollStep = useCallback(() => {
    const el = scrollRef.current;
    if (!el?.firstElementChild) return 320;
    const card = el.firstElementChild as HTMLElement;
    return card.offsetWidth + 24;
  }, []);

  const getSetWidth = useCallback(() => {
    const el = scrollRef.current;
    const n = JOURNEY_CARDS.length;
    if (!el || el.children.length < n * 2) return 0;
    const first = el.children[0] as HTMLElement;
    const middleStart = el.children[n] as HTMLElement;
    return middleStart.offsetLeft - first.offsetLeft;
  }, []);

  const scrollToPosition = useCallback((left: number, smooth: boolean) => {
    const el = scrollRef.current;
    if (!el) return;
    if (!smooth) {
      const prev = el.style.scrollBehavior;
      el.style.scrollBehavior = 'auto';
      el.scrollLeft = left;
      void el.offsetHeight;
      el.style.scrollBehavior = prev || 'smooth';
      return;
    }
    el.scrollTo({ left, behavior: 'smooth' });
  }, []);

  const alignToMiddleSet = useCallback(() => {
    const el = scrollRef.current;
    const n = JOURNEY_CARDS.length;
    if (!el || el.children.length < n) return;
    const middleStart = el.children[n] as HTMLElement;
    scrollToPosition(middleStart.offsetLeft, false);
  }, [scrollToPosition]);

  const normalizeScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || isJumping.current) return;
    const setWidth = getSetWidth();
    if (setWidth <= 0) return;

    const { scrollLeft } = el;
    const middleStart = setWidth;
    const middleEnd = setWidth * 2;

    if (scrollLeft < middleStart - getScrollStep() * 0.5) {
      isJumping.current = true;
      scrollToPosition(scrollLeft + setWidth, false);
      isJumping.current = false;
    } else if (scrollLeft > middleEnd - getScrollStep() * 0.5) {
      isJumping.current = true;
      scrollToPosition(scrollLeft - setWidth, false);
      isJumping.current = false;
    }
  }, [getSetWidth, getScrollStep, scrollToPosition]);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollRef.current;
    if (!el?.children[index]) return;
    const card = el.children[index] as HTMLElement;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, []);

  const syncIndexAfterNormalize = useCallback(() => {
    const n = JOURNEY_CARDS.length;
    if (currentIndexRef.current >= n * 2) {
      currentIndexRef.current -= n;
    } else if (currentIndexRef.current < n) {
      currentIndexRef.current += n;
    }
  }, []);

  const pauseAuto = useCallback(() => {
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
    setIsPaused(true);
  }, []);

  const advanceAuto = useCallback(() => {
    currentIndexRef.current += 1;
    scrollToIndex(currentIndexRef.current);
    window.setTimeout(() => {
      normalizeScroll();
      syncIndexAfterNormalize();
    }, 520);
  }, [scrollToIndex, normalizeScroll, syncIndexAfterNormalize]);

  const scrollRight = useCallback(() => {
    pauseAuto();
    advanceAuto();
  }, [pauseAuto, advanceAuto]);

  const scrollLeft = useCallback(() => {
    pauseAuto();
    currentIndexRef.current -= 1;
    scrollToIndex(currentIndexRef.current);
    window.setTimeout(() => {
      normalizeScroll();
      syncIndexAfterNormalize();
    }, 520);
  }, [pauseAuto, scrollToIndex, normalizeScroll, syncIndexAfterNormalize]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const init = () => {
      alignToMiddleSet();
      currentIndexRef.current = JOURNEY_CARDS.length;
      setIsReady(true);
    };

    requestAnimationFrame(init);

    const onScroll = () => {
      if (!isJumping.current) {
        normalizeScroll();
        syncIndexAfterNormalize();
      }
      if (userInteractingRef.current) pauseAuto();
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', init);

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', init);
    };
  }, [alignToMiddleSet, normalizeScroll, syncIndexAfterNormalize, pauseAuto]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08, rootMargin: '40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Resume auto-play after interaction cooldown
  useEffect(() => {
    const tick = setInterval(() => {
      if (Date.now() >= pauseUntilRef.current) {
        setIsPaused(false);
      }
    }, 400);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!isReady || !isVisible || isPaused) return;
    const timer = setInterval(advanceAuto, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [isReady, isVisible, isPaused, advanceAuto]);

  return (
    <div
      ref={sectionRef}
      className="relative py-12 px-4 select-none overflow-hidden bg-gradient-to-b from-royal-blue via-royal-dark to-royal-blue"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-xl mx-auto text-center mb-8 relative z-10">
        <div className="flex justify-center mb-2">
          <div className="p-2.5 rounded-full border border-gold/30 bg-royal-light/30 shadow-[0_0_12px_rgba(212,175,55,0.15)]">
            <Film className="w-5 h-5 text-gold animate-float" />
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-gold-gradient tracking-wide mb-1 uppercase font-medium">
          Our Journey
        </h2>
        <p className="text-[10px] text-ivory/50 font-sans uppercase tracking-[0.25em] mb-2">
          Twenty-Five Years Through The Lens
        </p>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
      </div>

      <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 z-20 hidden md:flex justify-between pointer-events-none">
        <button
          onClick={scrollLeft}
          className="w-10 h-10 rounded-full bg-royal-dark/90 text-gold border border-gold/30 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-gold hover:text-royal-dark transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={scrollRight}
          className="w-10 h-10 rounded-full bg-royal-dark/90 text-gold border border-gold/30 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-gold hover:text-royal-dark transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 md:px-12 py-6 no-scrollbar touch-pan-x"
        style={{ scrollBehavior: 'smooth' }}
        onPointerDown={() => {
          userInteractingRef.current = true;
          pauseAuto();
        }}
        onPointerUp={() => {
          userInteractingRef.current = false;
        }}
        onPointerLeave={() => {
          userInteractingRef.current = false;
        }}
        onTouchEnd={() => {
          userInteractingRef.current = false;
        }}
      >
        {loopCards.map((card, idx) => (
          <JourneyCard
            key={`${card.year}-${idx}`}
            card={card}
            animateIn={idx >= JOURNEY_CARDS.length && idx < JOURNEY_CARDS.length * 2}
          />
        ))}
      </div>
    </div>
  );
}
