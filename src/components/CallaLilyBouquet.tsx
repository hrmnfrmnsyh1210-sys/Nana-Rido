import React from 'react';
import { motion } from 'motion/react';

interface CallaLilyBouquetProps {
  className?: string;
  animate?: boolean;
}

/**
 * Dark Plum-Burgundy Calla Lily & Anthurium Bouquet with green stems
 * and cream satin ribbon bow, inspired by the client's watercolor floral reference.
 */
export const CallaLilyBouquet: React.FC<CallaLilyBouquetProps> = ({
  className = 'w-full h-auto',
  animate = true,
}) => {
  return (
    <svg
      viewBox="0 0 320 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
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
      </g>
    </svg>
  );
};
