import React from 'react';
import { motion } from 'motion/react';

interface CallaLilyBouquetProps {
  className?: string;
  animate?: boolean;
}

/**
 * Lush Royal Burgundy Rose & Peony Bouquet with Gold Eucalyptus and Champagne Satin Ribbon.
 */
export const CallaLilyBouquet: React.FC<CallaLilyBouquetProps> = ({
  className = 'w-full h-auto',
  animate = true,
}) => {
  return (
    <svg
      viewBox="0 0 320 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bqRoseOuter" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#CE4F72" />
          <stop offset="55%" stopColor="#7A1330" />
          <stop offset="100%" stopColor="#2B050F" />
        </radialGradient>
        <radialGradient id="bqRoseMid" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E5829B" />
          <stop offset="55%" stopColor="#941B3C" />
          <stop offset="100%" stopColor="#460819" />
        </radialGradient>
        <radialGradient id="bqRoseCore" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#F6BAC8" />
          <stop offset="60%" stopColor="#A92548" />
          <stop offset="100%" stopColor="#5B0D22" />
        </radialGradient>
        <linearGradient id="bqStem" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D5322" />
          <stop offset="50%" stopColor="#C8A054" />
          <stop offset="100%" stopColor="#523D17" />
        </linearGradient>
        <linearGradient id="bqLeafLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C985" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7C5D24" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="bqLeafDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9E7E3C" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#483412" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="bqRibbonCream" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDF9F2" />
          <stop offset="55%" stopColor="#EFE3CE" />
          <stop offset="100%" stopColor="#C9B28B" />
        </linearGradient>
        <linearGradient id="bqRibbonShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6C2A0" />
          <stop offset="100%" stopColor="#9A835E" />
        </linearGradient>
      </defs>

      {/* Stems & Leaves */}
      <motion.g
        style={{ transformOrigin: '160px 440px' }}
        animate={animate ? { rotate: [-1.2, 1.4, -1.2] } : undefined}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M110 155 C124 250, 146 350, 156 446" stroke="url(#bqStem)" strokeWidth="7" strokeLinecap="round" />
        <path d="M180 120 C172 230, 165 340, 160 446" stroke="url(#bqStem)" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M235 215 C208 295, 184 365, 166 446" stroke="url(#bqStem)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M72 240 C102 310, 130 375, 150 446" stroke="url(#bqStem)" strokeWidth="6.5" strokeLinecap="round" />

        {/* Eucalyptus Fan Leaves */}
        <path d="M136 330 C76 284, 46 218, 62 162 C98 202, 124 265, 142 330 Z" fill="url(#bqLeafDark)" />
        <path d="M184 334 C244 290, 276 226, 264 170 C226 208, 198 268, 178 334 Z" fill="url(#bqLeafDark)" />
        <path d="M148 220 C112 162, 110 98, 140 52 C164 98, 164 162, 154 220 Z" fill="url(#bqLeafLight)" />
        <path d="M174 226 C214 172, 234 114, 218 66 C188 106, 174 168, 168 226 Z" fill="url(#bqLeafLight)" />
        <path d="M116 290 C68 278, 32 288, 14 316 C48 320, 84 310, 116 290 Z" fill="url(#bqLeafLight)" opacity="0.88" />
        <path d="M204 292 C252 280, 288 290, 306 318 C272 322, 236 312, 204 292 Z" fill="url(#bqLeafLight)" opacity="0.88" />
      </motion.g>

      {/* Top-Center Hero Peony/Rose */}
      <motion.g
        style={{ transformOrigin: '168px 136px' }}
        animate={animate ? { rotate: [-1.5, 1.5, -1.5], scale: [1, 1.02, 1] } : undefined}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g transform="translate(172, 130)">
          <ellipse cx="0" cy="-34" rx="34" ry="24" fill="url(#bqRoseOuter)" transform="rotate(-8)" />
          <ellipse cx="32" cy="-8" rx="30" ry="25" fill="url(#bqRoseOuter)" transform="rotate(38)" />
          <ellipse cx="16" cy="30" rx="33" ry="24" fill="url(#bqRoseOuter)" transform="rotate(-22)" />
          <ellipse cx="-26" cy="22" rx="31" ry="24" fill="url(#bqRoseOuter)" transform="rotate(24)" />
          <ellipse cx="-32" cy="-14" rx="28" ry="22" fill="url(#bqRoseOuter)" transform="rotate(-38)" />

          <path d="M-28 -10 C-26 -34, 20 -40, 32 -12 C22 -18, -14 -18, -28 -10 Z" fill="url(#bqRoseMid)" />
          <path d="M26 -20 C44 2, 26 38, -6 34 C12 20, 20 0, 26 -20 Z" fill="url(#bqRoseMid)" />
          <path d="M-32 4 C-34 32, 6 44, 24 20 C4 22, -18 18, -32 4 Z" fill="url(#bqRoseMid)" />

          <circle cx="0" cy="0" r="20" fill="url(#bqRoseCore)" />
          <path
            d="M-13 -3 C-12 -16, 12 -17, 14 -1 C12 12, -7 13, -9 2 C-9 -6, 5 -8, 6 -1"
            stroke="#FCE4EB"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="0" cy="-1" r="3.5" fill="#F5E5BD" />
        </g>
      </motion.g>

      {/* Left Companion Rose */}
      <motion.g
        style={{ transformOrigin: '96px 206px' }}
        animate={animate ? { rotate: [1.5, -1.5, 1.5] } : undefined}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <g transform="translate(96, 202) scale(0.84)">
          <ellipse cx="0" cy="-28" rx="30" ry="22" fill="url(#bqRoseOuter)" />
          <ellipse cx="28" cy="-4" rx="27" ry="22" fill="url(#bqRoseOuter)" transform="rotate(35)" />
          <ellipse cx="10" cy="26" rx="29" ry="21" fill="url(#bqRoseOuter)" transform="rotate(-20)" />
          <ellipse cx="-24" cy="18" rx="28" ry="21" fill="url(#bqRoseOuter)" transform="rotate(22)" />
          <ellipse cx="-28" cy="-12" rx="25" ry="20" fill="url(#bqRoseOuter)" transform="rotate(-35)" />
          <circle cx="0" cy="0" r="18" fill="url(#bqRoseMid)" />
          <path
            d="M-11 -2 C-9 -14, 10 -15, 12 0 C10 10, -6 11, -7 1"
            stroke="#FAD8E2"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="0" cy="0" r="3" fill="#F5E5BD" />
        </g>
      </motion.g>

      {/* Right Companion Rose */}
      <motion.g
        style={{ transformOrigin: '226px 218px' }}
        animate={animate ? { rotate: [-1.4, 1.6, -1.4] } : undefined}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <g transform="translate(226, 214) scale(0.8)">
          <ellipse cx="0" cy="-28" rx="30" ry="22" fill="url(#bqRoseOuter)" />
          <ellipse cx="28" cy="-4" rx="27" ry="22" fill="url(#bqRoseOuter)" transform="rotate(35)" />
          <ellipse cx="10" cy="26" rx="29" ry="21" fill="url(#bqRoseOuter)" transform="rotate(-20)" />
          <ellipse cx="-24" cy="18" rx="28" ry="21" fill="url(#bqRoseOuter)" transform="rotate(22)" />
          <ellipse cx="-28" cy="-12" rx="25" ry="20" fill="url(#bqRoseOuter)" transform="rotate(-35)" />
          <circle cx="0" cy="0" r="18" fill="url(#bqRoseMid)" />
          <path
            d="M-11 -2 C-9 -14, 10 -15, 12 0 C10 10, -6 11, -7 1"
            stroke="#FAD8E2"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="0" cy="0" r="3" fill="#F5E5BD" />
        </g>
      </motion.g>

      {/* Center Lower Accent Blossom + Gold Berries */}
      <g transform="translate(158, 272) scale(0.68)">
        <ellipse cx="0" cy="-24" rx="26" ry="20" fill="url(#bqRoseOuter)" />
        <ellipse cx="24" cy="4" rx="24" ry="19" fill="url(#bqRoseOuter)" transform="rotate(35)" />
        <ellipse cx="-20" cy="14" rx="25" ry="19" fill="url(#bqRoseOuter)" transform="rotate(-25)" />
        <circle cx="0" cy="0" r="16" fill="url(#bqRoseCore)" />
        <circle cx="0" cy="0" r="2.8" fill="#F5E5BD" />
      </g>

      <circle cx="108" cy="120" r="4" fill="#F5E5BD" opacity="0.9" />
      <circle cx="94" cy="136" r="2.6" fill="#DEC07C" opacity="0.85" />
      <circle cx="236" cy="142" r="3.6" fill="#F5E5BD" opacity="0.9" />
      <circle cx="248" cy="158" r="2.5" fill="#DEC07C" opacity="0.85" />

      {/* Champagne Satin Ribbon Bow at Base */}
      <g transform="translate(102, 368)">
        <motion.path
          d="M48 34 C32 58, 18 80, 12 98 L30 92 L42 104 C44 82, 50 58, 56 38 Z"
          fill="url(#bqRibbonShadow)"
          style={{ transformOrigin: '52px 34px' }}
          animate={animate ? { rotate: [-2.5, 2.2, -2.5] } : undefined}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M66 34 C82 58, 96 80, 104 98 L86 92 L74 104 C70 82, 64 58, 60 38 Z"
          fill="url(#bqRibbonShadow)"
          style={{ transformOrigin: '62px 34px' }}
          animate={animate ? { rotate: [2.2, -2.5, 2.2] } : undefined}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        />
        <path d="M52 24 C24 2, -2 12, 4 32 C9 48, 32 42, 52 28 Z" fill="url(#bqRibbonCream)" />
        <path d="M48 25 C28 14, 10 20, 12 31" stroke="#C2A77D" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        <path d="M64 24 C92 2, 118 12, 112 32 C107 48, 84 42, 64 28 Z" fill="url(#bqRibbonCream)" />
        <path d="M68 25 C88 14, 106 20, 104 31" stroke="#C2A77D" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        <rect x="49" y="16" width="18" height="20" rx="6" fill="url(#bqRibbonCream)" stroke="#C6AC82" strokeWidth="1" />
      </g>
    </svg>
  );
};
