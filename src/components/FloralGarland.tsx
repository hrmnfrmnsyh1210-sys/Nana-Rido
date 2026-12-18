import React from 'react';
import { motion } from 'motion/react';

export const FloralCornerGarland: React.FC<{ className?: string }> = ({
  className = 'w-44 sm:w-56 h-auto',
}) => {
  return (
    <motion.svg
      viewBox="0 0 280 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <linearGradient id="fgCallaMain" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#1B0511" />
          <stop offset="48%" stopColor="#4C1130" />
          <stop offset="85%" stopColor="#80224B" />
          <stop offset="100%" stopColor="#3B0B21" />
        </linearGradient>
        <linearGradient id="fgCallaTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#58A890" stopOpacity="0.42" />
          <stop offset="60%" stopColor="#2F6E5D" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1D3D35" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fgCallaFold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C2D5B" />
          <stop offset="65%" stopColor="#5E1334" />
          <stop offset="100%" stopColor="#260614" />
        </linearGradient>
        <linearGradient id="fgStem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B661A" />
          <stop offset="55%" stopColor="#6AA134" />
          <stop offset="100%" stopColor="#2E5114" />
        </linearGradient>
        <linearGradient id="fgGoldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C985" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C5D24" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <motion.g
        style={{ transformOrigin: '268px 12px' }}
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Cascading Stems */}
        <path
          d="M276 8 C236 28, 198 62, 162 114 C132 156, 102 184, 72 204"
          stroke="url(#fgStem)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M262 18 C248 72, 232 128, 206 184"
          stroke="url(#fgStem)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Botanical Gold Accents */}
        <path
          d="M174 44 C140 30, 112 38, 98 62 C128 66, 154 58, 174 44 Z"
          fill="url(#fgGoldLeaf)"
        />
        <path
          d="M226 108 C250 130, 254 162, 236 186 C216 160, 214 132, 226 108 Z"
          fill="url(#fgGoldLeaf)"
        />
        <path
          d="M116 138 C88 134, 62 146, 50 170 C78 168, 100 156, 116 138 Z"
          fill="url(#fgGoldLeaf)"
          opacity="0.82"
        />

        {/* Hero Upper-Right Dark Calla Lily */}
        <g transform="translate(214, 68) rotate(-135) scale(0.75)">
          <path
            d="M0 70 C-22 36, -42 -10, -40 -52 C-38 -94, -4 -122, 34 -126 C62 -128, 92 -114, 106 -104 C84 -98, 70 -80, 66 -48 C60 0, 42 46, 12 70 Z"
            fill="url(#fgCallaMain)"
          />
          <path
            d="M-12 10 C-20 -30, -8 -74, 30 -96 C22 -64, 18 -24, 10 22 Z"
            fill="url(#fgCallaTeal)"
          />
          <path
            d="M8 66 C0 30, 6 -20, 34 -62 C48 -82, 62 -90, 74 -92 C64 -62, 54 -14, 18 66 Z"
            fill="url(#fgCallaFold)"
            opacity="0.9"
          />
          <path
            d="M12 30 C13 0, 18 -24, 24 -38"
            stroke="#F5E5BD"
            strokeWidth="3.8"
            strokeLinecap="round"
            opacity="0.78"
          />
        </g>

        {/* Secondary Cascading Calla Lily */}
        <g transform="translate(154, 134) rotate(-152) scale(0.54)">
          <path
            d="M0 64 C-20 34, -36 -6, -34 -46 C-32 -84, -2 -110, 32 -114 C56 -116, 82 -104, 96 -94 C76 -88, 64 -72, 60 -42 C54 4, 38 42, 12 64 Z"
            fill="url(#fgCallaMain)"
          />
          <path
            d="M8 60 C0 28, 6 -16, 30 -54 C44 -72, 56 -80, 66 -82 C58 -54, 48 -10, 16 60 Z"
            fill="url(#fgCallaFold)"
            opacity="0.9"
          />
          <path
            d="M10 26 C11 0, 16 -22, 22 -34"
            stroke="#F5E5BD"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>

        {/* Burgundy Anthurium Accent */}
        <g transform="translate(198, 178) rotate(148) scale(0.45)">
          <path
            d="M0 40 C-20 46, -46 30, -50 2 C-54 -24, -36 -44, -20 -60 C-8 -40, 14 -34, 32 -14 C46 2, 34 42, 0 40 Z"
            fill="url(#fgCallaFold)"
          />
          <path
            d="M-4 20 C-8 0, -14 -18, -20 -30"
            stroke="#E6B2CC"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="0" cy="-1" r="2.6" fill="#F5E5BD" opacity="0.9" />
        </g>

        {/* Golden Baby's Breath Pearls */}
        <circle cx="118" cy="64" r="2.8" fill="#F5E5BD" opacity="0.9" />
        <circle cx="106" cy="76" r="2" fill="#DEC07C" opacity="0.8" />
        <circle cx="62" cy="186" r="2.4" fill="#DEC07C" opacity="0.85" />
      </motion.g>
    </motion.svg>
  );
};

export const FloralDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-xs mx-auto',
}) => {
  return (
    <motion.div
      className={`flex items-center justify-center gap-3 ${className}`}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8A054]/45 to-[#C8A054]/85" />
      <motion.svg
        viewBox="0 0 80 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-8 shrink-0"
        aria-hidden="true"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M28 16 C18 11, 9 13, 4 20 C12 22, 21 20, 28 16 Z"
          fill="#C8A054"
          opacity="0.78"
        />
        <path
          d="M52 16 C62 11, 71 13, 76 20 C68 22, 59 20, 52 16 Z"
          fill="#C8A054"
          opacity="0.78"
        />
        {/* Stylized miniature Calla Lily emblem */}
        <path
          d="M40 26 C34 21, 31 14, 34 8 C36 4, 42 3, 47 5 C45 9, 44 15, 42 26 Z"
          fill="#5B0D22"
        />
        <path
          d="M40 24 C38 17, 40 11, 44 7"
          stroke="#F5E5BD"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="40" cy="15" r="1.4" fill="#F5E5BD" />
      </motion.svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A054]/45 to-[#C8A054]/85" />
    </motion.div>
  );
};
