import React from 'react';
import { motion } from 'motion/react';

interface CallaLilyBouquetProps {
  className?: string;
  animate?: boolean;
}

/**
<<<<<<< HEAD
 * Dark Plum-Burgundy Calla Lily & Anthurium Bouquet with green stems
 * and cream satin ribbon bow, inspired by the client's watercolor floral reference.
=======
 * Lush Royal Burgundy Rose & Peony Bouquet with Gold Eucalyptus and Champagne Satin Ribbon.
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
 */
export const CallaLilyBouquet: React.FC<CallaLilyBouquetProps> = ({
  className = 'w-full h-auto',
  animate = true,
}) => {
  return (
    <svg
<<<<<<< HEAD
      viewBox="0 0 320 500"
=======
      viewBox="0 0 320 480"
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
<<<<<<< HEAD
        {/* Dark Plum-Burgundy Calla Lily Spathe Gradients */}
        <linearGradient id="clMainSpathe" x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#1B0511" />
          <stop offset="45%" stopColor="#4A112E" />
          <stop offset="80%" stopColor="#7C2048" />
          <stop offset="100%" stopColor="#3B0B21" />
        </linearGradient>
        <linearGradient id="clTealSheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#58A890" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#2F6E5D" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1D3D35" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="clWineFold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C2D5B" />
          <stop offset="60%" stopColor="#5E1334" />
          <stop offset="100%" stopColor="#260614" />
        </linearGradient>
        <linearGradient id="clAnthurium" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#8F2855" />
          <stop offset="55%" stopColor="#5E1436" />
          <stop offset="100%" stopColor="#30081B" />
        </linearGradient>
        <linearGradient id="clSpadix" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6B2CC" />
          <stop offset="55%" stopColor="#B85584" />
          <stop offset="100%" stopColor="#702348" />
        </linearGradient>
        <linearGradient id="clGreenStem" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#365E18" />
          <stop offset="50%" stopColor="#6AA134" />
          <stop offset="100%" stopColor="#2E5114" />
        </linearGradient>
        <linearGradient id="clRibbonCream" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#EFE5D2" />
          <stop offset="100%" stopColor="#CBB896" />
        </linearGradient>
        <linearGradient id="clRibbonShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6C4A4" />
          <stop offset="100%" stopColor="#9A8562" />
        </linearGradient>
      </defs>

      {/* Botanical Green Stems */}
      <motion.g
        style={{ transformOrigin: '160px 460px' }}
        animate={animate ? { rotate: [-1.1, 1.3, -1.1] } : undefined}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Left Anthurium Stem */}
        <path
          d="M110 245 C122 315, 134 385, 146 476"
          stroke="url(#clGreenStem)"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        {/* Tall Center Main Calla Lily Stem */}
        <path
          d="M168 232 C164 315, 158 395, 156 478"
          stroke="url(#clGreenStem)"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        {/* Right Secondary Calla Lily Stem */}
        <path
          d="M196 292 C182 355, 168 415, 164 478"
          stroke="url(#clGreenStem)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Secondary Smaller Calla Lily (Right) */}
      <motion.g
        style={{ transformOrigin: '196px 292px' }}
        animate={animate ? { rotate: [-1.4, 1.5, -1.4] } : undefined}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <path
          d="M190 296 C174 268, 174 224, 198 196 C214 176, 240 168, 256 172 C240 184, 232 208, 224 238 C216 268, 204 288, 190 296 Z"
          fill="url(#clMainSpathe)"
        />
        {/* Iridescent teal sheen */}
        <path
          d="M194 260 C190 232, 202 204, 226 188 C216 212, 210 238, 198 268 Z"
          fill="url(#clTealSheen)"
        />
        {/* Wine inner fold */}
        <path
          d="M190 296 C188 268, 198 238, 218 220 C216 248, 206 276, 190 296 Z"
          fill="url(#clWineFold)"
          opacity="0.85"
        />
      </motion.g>

      {/* Hero Tall Dark Calla Lily (Center-Top) */}
      <motion.g
        style={{ transformOrigin: '168px 234px' }}
        animate={animate ? { rotate: [-1.2, 1.2, -1.2], scale: [1, 1.015, 1] } : undefined}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Outer curved spathe */}
        <path
          d="M164 238 C144 202, 114 156, 108 112 C102 68, 134 32, 182 22 C214 16, 246 28, 266 36 C244 42, 228 60, 224 92 C218 142, 202 198, 174 238 Z"
          fill="url(#clMainSpathe)"
        />
        {/* Iridescent green-teal watercolor highlight */}
        <path
          d="M148 164 C138 118, 152 68, 196 42 C186 76, 182 120, 174 170 Z"
          fill="url(#clTealSheen)"
        />
        {/* Deep wine-magenta inner trumpet fold */}
        <path
          d="M172 234 C162 194, 166 138, 198 92 C214 68, 228 58, 240 56 C230 88, 220 144, 182 234 Z"
          fill="url(#clWineFold)"
          opacity="0.92"
        />
        {/* Rim highlight */}
        <path
          d="M110 112 C108 70, 140 36, 186 26 C214 20, 244 30, 264 36"
          stroke="#9E3C66"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Delicate cream-gold spadix peeking inside */}
        <path
          d="M172 192 C173 158, 178 130, 184 114"
          stroke="#F5E5BD"
          strokeWidth="4.2"
          strokeLinecap="round"
          opacity="0.72"
        />
      </motion.g>

      {/* Left Companion Burgundy Anthurium */}
      <motion.g
        style={{ transformOrigin: '110px 248px' }}
        animate={animate ? { rotate: [1.4, -1.4, 1.4] } : undefined}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        {/* Heart-shaped spathe */}
        <path
          d="M112 252 C92 258, 66 242, 62 214 C58 188, 76 168, 92 152 C104 172, 126 178, 144 198 C158 214, 146 254, 112 252 Z"
          fill="url(#clAnthurium)"
        />
        {/* Subtle Anthurium leaf veins */}
        <path
          d="M108 238 C98 218, 86 204, 72 198 M108 238 C116 220, 128 212, 140 212 M108 238 C100 226, 86 228, 72 232"
          stroke="#A84270"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Anthurium Spadix */}
        <path
          d="M108 232 C104 212, 98 194, 92 182"
          stroke="url(#clSpadix)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M108 232 C104 212, 98 194, 92 182"
          stroke="#F7D5E5"
          strokeWidth="1.6"
          strokeDasharray="1.5 3.5"
          strokeLinecap="round"
          opacity="0.8"
        />
      </motion.g>

      {/* Cream / Ivory Satin Ribbon Bow at Base of Stems */}
      <g transform="translate(154, 378)">
        {/* Left & Right Flowing Ribbon Tails */}
        <path
          d="M-4 4 C-14 22, -18 42, -26 62 L-10 56 C-6 40, -2 22, 2 6 Z"
          fill="url(#clRibbonShadow)"
        />
        <path
          d="M6 4 C14 22, 22 42, 28 64 L12 58 C8 40, 4 22, 0 6 Z"
          fill="url(#clRibbonCream)"
        />
        {/* Left Bow Loop */}
        <path
          d="M-2 -2 C-24 -22, -46 -12, -42 8 C-38 22, -16 14, -2 4 Z"
          fill="url(#clRibbonCream)"
          stroke="#C8B490"
          strokeWidth="0.9"
        />
        <path
          d="M-6 0 C-22 -10, -34 -6, -34 5"
          stroke="#C4AF8C"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Right Bow Loop */}
        <path
          d="M2 -2 C24 -22, 46 -12, 42 8 C38 22, 16 14, 2 4 Z"
          fill="url(#clRibbonCream)"
          stroke="#C8B490"
          strokeWidth="0.9"
        />
        <path
          d="M6 0 C22 -10, 34 -6, 34 5"
          stroke="#C4AF8C"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Center Satin Knot */}
        <rect
          x="-8"
          y="-6"
          width="16"
          height="13"
          rx="5"
          fill="url(#clRibbonCream)"
          stroke="#C5B08A"
          strokeWidth="1"
        />
=======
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
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
      </g>
    </svg>
  );
};
