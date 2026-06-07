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
    <div className={`flex flex-col items-center gap-2 sm:gap-2.5 ${className}`}>
      <img
        src={ganeshaMandala}
        alt=""
        aria-hidden
        className="ganesha-emblem w-full max-w-[8.5rem] sm:max-w-[10rem] h-auto object-contain"
        draggable={false}
        decoding="async"
      />
      <p
        className="ganesha-mantra text-gold-gradient text-base sm:text-lg leading-snug text-center whitespace-nowrap"
        lang="sa"
      >
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
}
