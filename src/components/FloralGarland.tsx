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
        <radialGradient id="roseOuterGrad" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#C94B6D" />
          <stop offset="55%" stopColor="#7A1330" />
          <stop offset="100%" stopColor="#2E0510" />
        </radialGradient>
        <radialGradient id="roseMidGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E47A94" />
          <stop offset="55%" stopColor="#941B3C" />
          <stop offset="100%" stopColor="#460819" />
        </radialGradient>
        <radialGradient id="roseCoreGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#F5B2C2" />
          <stop offset="55%" stopColor="#A92548" />
          <stop offset="100%" stopColor="#5B0D22" />
        </radialGradient>
        <linearGradient id="roseGoldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C985" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C5D24" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="roseDarkLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8C6E32" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#463312" stopOpacity="0.88" />
        </linearGradient>
      </defs>

      <motion.g
        style={{ transformOrigin: '268px 12px' }}
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Flowing Gold Vines */}
        <path
          d="M276 8 C222 24, 168 58, 114 116 C82 152, 52 178, 22 198"
          stroke="#C8A054"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M258 22 C244 78, 224 134, 190 192"
          stroke="#C8A054"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Eucalyptus & Botanical Leaves */}
        <path
          d="M174 44 C140 30, 112 38, 98 62 C128 66, 154 58, 174 44 Z"
          fill="url(#roseGoldLeaf)"
        />
        <path
          d="M148 80 C114 74, 88 86, 76 112 C106 112, 130 100, 148 80 Z"
          fill="url(#roseDarkLeaf)"
        />
        <path
          d="M226 102 C250 124, 254 156, 236 180 C216 154, 214 126, 226 102 Z"
          fill="url(#roseGoldLeaf)"
        />
        <path
          d="M196 144 C214 166, 212 194, 192 214 C178 190, 180 166, 196 144 Z"
          fill="url(#roseDarkLeaf)"
        />
        <path
          d="M108 134 C82 132, 58 144, 48 168 C74 166, 94 154, 108 134 Z"
          fill="url(#roseGoldLeaf)"
          opacity="0.85"
        />

        {/* Hero Upper-Right Layered Velvet Rose */}
        <g transform="translate(206, 56)">
          {/* Outer petals */}
          <ellipse cx="0" cy="-22" rx="22" ry="16" fill="url(#roseOuterGrad)" transform="rotate(-12)" />
          <ellipse cx="22" cy="-4" rx="20" ry="17" fill="url(#roseOuterGrad)" transform="rotate(35)" />
          <ellipse cx="10" cy="20" rx="22" ry="16" fill="url(#roseOuterGrad)" transform="rotate(-25)" />
          <ellipse cx="-18" cy="14" rx="21" ry="16" fill="url(#roseOuterGrad)" transform="rotate(20)" />
          <ellipse cx="-22" cy="-10" rx="19" ry="15" fill="url(#roseOuterGrad)" transform="rotate(-40)" />

          {/* Mid-layer ruffled petals */}
          <path d="M-20 -6 C-18 -24, 14 -28, 22 -8 C16 -12, -10 -12, -20 -6 Z" fill="url(#roseMidGrad)" />
          <path d="M18 -14 C30 2, 18 26, -4 24 C8 14, 14 0, 18 -14 Z" fill="url(#roseMidGrad)" />
          <path d="M-22 2 C-24 22, 4 30, 16 14 C2 16, -12 12, -22 2 Z" fill="url(#roseMidGrad)" />

          {/* Inner spiral petals */}
          <circle cx="0" cy="0" r="14" fill="url(#roseCoreGrad)" />
          <path
            d="M-9 -2 C-8 -11, 8 -12, 10 -1 C8 8, -5 9, -6 1 C-6 -4, 3 -6, 4 -1"
            stroke="#F8DCE4"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
            fill="none"
          />
          <circle cx="0" cy="-1" r="2.6" fill="#F5E5BD" opacity="0.9" />
        </g>

        {/* Secondary Cascading Peony Blossom */}
        <g transform="translate(154, 128) scale(0.76)">
          <ellipse cx="0" cy="-20" rx="20" ry="15" fill="url(#roseOuterGrad)" />
          <ellipse cx="19" cy="2" rx="18" ry="15" fill="url(#roseOuterGrad)" transform="rotate(40)" />
          <ellipse cx="-2" cy="18" rx="20" ry="15" fill="url(#roseOuterGrad)" />
          <ellipse cx="-19" cy="0" rx="18" ry="15" fill="url(#roseOuterGrad)" transform="rotate(-35)" />
          <circle cx="0" cy="0" r="13" fill="url(#roseMidGrad)" />
          <path
            d="M-8 -1 C-6 -9, 7 -10, 9 0 C7 7, -4 8, -5 1"
            stroke="#F5D0DA"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="0" cy="0" r="2.5" fill="#F5E5BD" />
        </g>

        {/* Rosebud Tip */}
        <g transform="translate(68, 168) rotate(-130) scale(0.55)">
          <path d="M0 0 C-14 14, -12 36, 0 42 C12 36, 14 14, 0 0 Z" fill="url(#roseOuterGrad)" />
          <path d="M-6 8 C-2 22, 4 28, 8 12" stroke="#F4C7D3" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Golden Baby's Breath Pearls */}
        <circle cx="118" cy="64" r="3" fill="#F5E5BD" opacity="0.9" />
        <circle cx="106" cy="76" r="2" fill="#DEC07C" opacity="0.8" />
        <circle cx="204" cy="176" r="2.8" fill="#F5E5BD" opacity="0.85" />
        <circle cx="40" cy="186" r="2.4" fill="#DEC07C" opacity="0.85" />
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
        viewBox="0 0 80 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-7 shrink-0"
        aria-hidden="true"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M30 15 C20 10, 10 12, 4 19 C13 21, 22 19, 30 15 Z"
          fill="#C8A054"
          opacity="0.78"
        />
        <path
          d="M50 15 C60 10, 70 12, 76 19 C67 21, 58 19, 50 15 Z"
          fill="#C8A054"
          opacity="0.78"
        />
        <circle cx="40" cy="15" r="8.5" fill="#6B0F26" />
        <circle cx="40" cy="15" r="5.5" fill="#9A2042" />
        <path
          d="M36.5 14.5 C37 11.5, 42.5 11.5, 43 15 C42.5 17.5, 38 17.8, 38 15"
          stroke="#F5E5BD"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="40" cy="15" r="1.4" fill="#F5E5BD" />
      </motion.svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A054]/45 to-[#C8A054]/85" />
    </motion.div>
  );
};
