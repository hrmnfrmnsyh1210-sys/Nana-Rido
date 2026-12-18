import React from 'react';
import { motion } from 'motion/react';

interface InitialMonogramProps {
  brideInitial?: string;
  groomInitial?: string;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Luxury editorial wedding monogram with crystal-clear intertwined initials,
 * combining crisp Cinzel serif typography with a delicate gold calligraphic flourish.
 */
export const InitialMonogram: React.FC<InitialMonogramProps> = ({
  brideInitial = 'N',
  groomInitial = 'A',
  variant = 'light',
  className = '',
}) => {
  const isDarkText = variant === 'dark';
  const letterClass = isDarkText
    ? 'text-[#3D0814]'
    : 'gold-foil-text drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]';
  const subClass = isDarkText ? 'text-[#7A1530]/80' : 'text-[#F5E5BD]/85';
  const accentStroke = isDarkText ? '#9E7834' : '#DEC07C';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.18, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      role="img"
      aria-label={`Monogram Inisial ${brideInitial} dan ${groomInitial}`}
    >
      {/* Subtle small serif pair at the top */}
      <p className={`font-display-serif text-xs sm:text-sm tracking-[0.42em] uppercase mb-1 ${subClass}`}>
        {brideInitial} + {groomInitial}
      </p>

      {/* Clear Staggered Editorial Monogram with Delicate Calligraphic Flourish */}
      <div className="relative w-52 h-36 sm:w-60 sm:h-40 flex items-center justify-center">
        {/* Background Gold Orbital & Heart Flourish SVG */}
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Graceful sweeping top-to-bottom ribbon curve */}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            d="M28 118 C16 74, 48 22, 118 22 C188 22, 224 64, 212 110 C200 148, 148 150, 120 132"
            stroke={accentStroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            d="M42 132 C74 150, 152 146, 198 118"
            stroke={accentStroke}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Small delicate heart accent */}
          <path
            d="M120 77 C116 71, 108 72, 108 79 C108 85, 116 90, 120 93 C124 90, 132 85, 132 79 C132 72, 124 71, 120 77 Z"
            stroke={accentStroke}
            strokeWidth="1.5"
            fill={isDarkText ? '#9E7834' : '#DEC07C'}
            fillOpacity="0.18"
          />
        </svg>

        {/* Crystal-Clear Serif Initials */}
        <div className="relative z-10 flex items-center justify-center">
          <span
            className={`font-display-serif text-[72px] sm:text-[84px] font-medium leading-none -mt-5 mr-1 ${letterClass}`}
          >
            {brideInitial}
          </span>
          <span
            className="font-pinyon text-4xl sm:text-5xl text-[#C8A054] mx-0.5 mt-2"
            aria-hidden="true"
          >
            &amp;
          </span>
          <span
            className={`font-display-serif text-[72px] sm:text-[84px] font-medium leading-none mt-6 ml-1 ${letterClass}`}
          >
            {groomInitial}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
