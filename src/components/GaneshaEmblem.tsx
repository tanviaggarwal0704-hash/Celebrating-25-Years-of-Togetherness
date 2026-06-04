/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ganeshaMandala from '../assets/ganesha-mandala.png';

interface GaneshaEmblemProps {
  className?: string;
}

export default function GaneshaEmblem({ className = '' }: GaneshaEmblemProps) {
  return (
    <div className={`flex flex-col items-center gap-1.5 sm:gap-2 overflow-visible ${className}`}>
      <img
        src={ganeshaMandala}
        alt=""
        aria-hidden
        className="ganesha-emblem w-full max-w-[9.5rem] sm:max-w-[11rem] h-auto object-contain"
        draggable={false}
        decoding="async"
      />
      <p
        className="ganesha-mantra text-gold-gradient text-lg sm:text-xl leading-relaxed text-center"
        lang="sa"
      >
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
}
