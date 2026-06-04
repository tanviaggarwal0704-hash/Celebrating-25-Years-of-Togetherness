/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CalendarDays, Gift } from 'lucide-react';

export default function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [particles, setParticles] = useState<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }[]>([]);
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reset dimensions to fit bounding container
    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const width = Math.ceil(rect.width);
      const height = Math.ceil(rect.height);

      canvas.width = width;
      canvas.height = height;

      // Draw metallic gold overlay
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#aa7c11');  // Gold Dark
      grad.addColorStop(0.3, '#f3e5ab'); // Gold Light
      grad.addColorStop(0.5, '#d4af37'); // Classic Gold
      grad.addColorStop(0.7, '#f3e5ab'); // Gold Light
      grad.addColorStop(1, '#aa7c11');  // Gold Dark

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Add elegant patterned texture to the scratch surface
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 50, height);
        ctx.stroke();
      }

      // Draw royal emblem stamp text on top of the scratch card
      ctx.fillStyle = '#050e1b'; // Deep Navy text on card
      ctx.font = 'bold 15px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 - 10);
      
      ctx.font = 'italic 11px Cormorant Garamond, serif';
      ctx.fillText('with love, Ashok & Mamta', width / 2, height / 2 + 15);

      // Simple golden boundary
      ctx.strokeStyle = '#050e1b';
      ctx.lineWidth = 2;
      ctx.strokeRect(8, 8, width - 16, height - 16);
    };

    // Buffer timeout for rendering layout stability
    const initTimer = setTimeout(resizeCanvas, 40);
    
    // Resize observer to support responsiveness
    const observer = new ResizeObserver(() => {
      // Re-initialize only if not already scratched to prevent losing scratching progress
      if (!isRevealed) {
        resizeCanvas();
      }
    });
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(initTimer);
      observer.disconnect();
    };
  }, [isRevealed]);

  // Scratch Action Helpers
  const getCoordinates = (e: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Support mouse or mobile touches
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startScratching = (e: any) => {
    setIsDrawing(true);
    scratch(e);
  };

  const endScratching = () => {
    setIsDrawing(false);
    checkScratchProgress();
  };

  const scratch = (e: any) => {
    if (!isDrawing || isRevealed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    // Composite operation to erase the gold layer
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2); // 22px scratch radius
    ctx.fill();

    // Create subtle local golden sparkle fragments on scratch point
    spawnSparkles(x, y);
  };

  // Particle Generation for interactiveness
  const spawnSparkles = (x: number, y: number) => {
    const newSparkles = Array.from({ length: 4 }).map(() => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      size: 2 + Math.random() * 4,
      alpha: 1,
    }));
    setParticles((prev) => [...prev.slice(-30), ...newSparkles]); // Cap to 30 particles max
  };

  // Run particle frame animator
  useEffect(() => {
    if (particles.length === 0) return;

    const id = requestAnimationFrame(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            alpha: p.alpha - 0.05,
          }))
          .filter((p) => p.alpha > 0)
      );
    });

    return () => cancelAnimationFrame(id);
  }, [particles]);

  // Read opaque pixels to determine scratch percentage
  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imgData.data;
    let transparentCount = 0;

    // Sample every 16th pixel to maintain smooth frame-rates on weaker chips
    for (let i = 3; i < pixels.length; i += 64) {
      if (pixels[i] === 0) {
        transparentCount++;
      }
    }

    const totalSampled = pixels.length / 64;
    const percentage = (transparentCount / totalSampled) * 100;

    // If 55% of the overlay is transparent, trigger full reveal
    if (percentage > 55) {
      setIsRevealed(true);
      // Spawn massive burst
      const burst: typeof particles = [];
      for (let i = 0; i < 40; i++) {
        burst.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: (Math.random() - 0.5) * 12,
          vy: (Math.random() - 0.5) * 12,
          size: 3 + Math.random() * 6,
          alpha: 1,
        });
      }
      setParticles(burst);
      
      // Delay to let canvas scale down
      setTimeout(() => {
        setIsFullyRevealed(true);
      }, 500);
    }
  };

  return (
    <div className="relative py-12 px-6 flex flex-col items-center justify-center max-w-lg mx-auto select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-6 relative z-10"
      >
        <div className="flex justify-center mb-2">
          <div className="p-2.5 rounded-full border border-gold/30 bg-royal-light/30 shadow-[0_0_12px_rgba(212,175,55,0.1)]">
            <Gift className="w-5 h-5 text-gold animate-float" />
          </div>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide mb-1 uppercase font-medium">
          Scratch To Reveal The Dates
        </h2>
      </motion.div>

      {/* The Scratch Container Block */}
      <div 
        ref={containerRef}
        className="relative w-full h-[325px] max-w-sm rounded-2xl bg-royal-blue border border-gold/25 shadow-[0_15px_40px_rgba(0,0,0,0.6)] overflow-hidden"
      >
        {/* Underneath Revealed content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-radial-gradient from-royal-light via-royal-dark to-royal-dark text-center p-6 border-2 border-gold-light/10 m-2 rounded-xl">
          {/* Glowing central ring */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[70%] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_60%)] pointer-events-none" />

          <motion.div
            animate={isRevealed ? { scale: [0.95, 1.05, 1] } : {}}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 bg-gold/10 border border-gold/30 rounded-full text-gold-light text-[10px] tracking-widest uppercase font-sans">
              <CalendarDays className="w-3 h-3 text-gold" />
              <span>You are invited</span>
            </div>

            <div className="flex flex-col gap-3 font-serif mt-2">
              <div className="text-center">
                <span className="text-[10px] sm:text-xs text-gold/40 font-sans tracking-wide block mb-0.5">An Evening of Joy &amp; Togetherness</span>
                <span className="text-2xl font-semibold text-gold-gradient tracking-widest block">28 JUNE 2026</span>
              </div>
              <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto" />
              <div className="text-center">
                <span className="text-[10px] sm:text-xs text-gold/40 font-sans tracking-wide block mb-0.5">The Anniversary Gala</span>
                <span className="text-2xl font-semibold text-gold-gradient tracking-widest block">29 JUNE 2026</span>
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-1.5 text-ivory/60 text-[10px] tracking-wider uppercase font-sans">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
              <span>Beautiful Milestones await!</span>
            </div>
          </motion.div>
        </div>

        {/* Floating Scratch Canvas Overlay */}
        <AnimatePresence>
          {!isFullyRevealed && (
            <motion.canvas
              ref={canvasRef}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              transition={{ duration: 0.5 }}
              onMouseDown={startScratching}
              onMouseMove={scratch}
              onMouseUp={endScratching}
              onMouseLeave={endScratching}
              onTouchStart={startScratching}
              onTouchMove={scratch}
              onTouchEnd={endScratching}
              className="absolute inset-0 cursor-crosshair z-20 touch-none"
            />
          )}
        </AnimatePresence>

        {/* Scratch Spawning Particle Layer */}
        <div className="absolute inset-0 pointer-events-none z-30">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute bg-gold rounded-full shadow-[0_0_6px_#f3e5ab]"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                opacity: p.alpha,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Sub-label */}
      <span className="text-xs uppercase text-gold/80 tracking-[0.3em] font-sans font-medium text-center mt-4 block">
        Save The Dates
      </span>
    </div>
  );
}
