import React from 'react';
import { motion } from 'motion/react';

interface CallaLilyBouquetProps {
  className?: string;
  animate?: boolean;
}

export const CallaLilyBouquet: React.FC<CallaLilyBouquetProps> = ({
  className = 'w-full h-auto',
  animate = true,
}) => {
  return (
    <svg
      viewBox="0 0 320 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lilyOuterA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B55D86" />
          <stop offset="45%" stopColor="#6D1F45" />
          <stop offset="100%" stopColor="#2F0718" />
        </linearGradient>
        <linearGradient id="lilyInnerA" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#8E3862" />
          <stop offset="55%" stopColor="#460B27" />
          <stop offset="100%" stopColor="#1B030E" />
        </linearGradient>
        <linearGradient id="lilyOuterB" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C47498" />
          <stop offset="50%" stopColor="#77264D" />
          <stop offset="100%" stopColor="#35081B" />
        </linearGradient>
        <linearGradient id="lilyRimHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EAD0DC" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#9B4A70" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3E0922" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F6B28" />
          <stop offset="45%" stopColor="#8AA84B" />
          <stop offset="100%" stopColor="#3E571D" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C9A42" />
          <stop offset="100%" stopColor="#384F1A" />
        </linearGradient>
        <linearGradient id="spadixGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8EBC7" />
          <stop offset="100%" stopColor="#C9A35E" />
        </linearGradient>
        <linearGradient id="ribbonCream" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDF9F2" />
          <stop offset="55%" stopColor="#ECE1CE" />
          <stop offset="100%" stopColor="#C9B99F" />
        </linearGradient>
        <linearGradient id="ribbonShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6C6AE" />
          <stop offset="100%" stopColor="#9E8B70" />
        </linearGradient>
      </defs>

      {/* Subtle Botanical Leaves Behind Stems */}
      <motion.g
        style={{ transformOrigin: '140px 460px' }}
        animate={animate ? { rotate: [-1.2, 1.4, -1.2] } : undefined}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M126 420 C65 360, 42 290, 64 235 C92 275, 118 345, 134 420 Z"
          fill="url(#leafGrad)"
          opacity="0.72"
        />
        <path
          d="M156 430 C212 375, 250 315, 244 260 C210 292, 178 355, 152 430 Z"
          fill="url(#leafGrad)"
          opacity="0.65"
        />
      </motion.g>

      {/* Stem & Bloom 1 (Top Left - tall hero bloom) */}
      <motion.g
        style={{ transformOrigin: '134px 495px' }}
        initial={animate ? { opacity: 0, scale: 0.92, rotate: -4 } : undefined}
        animate={
          animate
            ? {
                opacity: 1,
                scale: 1,
                rotate: [-1.6, 1.8, -1.6],
              }
            : undefined
        }
        transition={
          animate
            ? {
                opacity: { duration: 0.9, ease: 'easeOut' },
                scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
                rotate: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
              }
            : undefined
        }
      >
        <path
          d="M84 148 C96 250, 128 360, 134 495"
          stroke="url(#stemGrad)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g transform="translate(8, 12)">
          <path
            d="M34 44 C10 66, 20 116, 62 152 C74 162, 85 156, 92 142 C110 105, 118 68, 98 42 C78 18, 48 26, 34 44 Z"
            fill="url(#lilyInnerA)"
          />
          <path
            d="M32 45 C14 78, 38 128, 72 152 C82 157, 90 150, 96 134 C118 82, 132 58, 145 50 C115 56, 96 36, 76 28 C58 21, 40 28, 32 45 Z"
            fill="url(#lilyOuterA)"
          />
          <path
            d="M34 44 C46 27, 68 25, 86 35 C106 46, 124 54, 142 50"
            stroke="url(#lilyRimHighlight)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M74 114 C69 92, 65 74, 66 56"
            stroke="url(#spadixGrad)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Stem & Bloom 2 (Center-Right Hero Bloom) */}
      <motion.g
        style={{ transformOrigin: '146px 495px' }}
        initial={animate ? { opacity: 0, scale: 0.9, rotate: 4 } : undefined}
        animate={
          animate
            ? {
                opacity: 1,
                scale: 1,
                rotate: [1.5, -1.7, 1.5],
              }
            : undefined
        }
        transition={
          animate
            ? {
                opacity: { duration: 1.0, delay: 0.12, ease: 'easeOut' },
                scale: { duration: 1.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                rotate: { duration: 7.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
              }
            : undefined
        }
      >
        <path
          d="M178 210 C166 290, 152 385, 146 495"
          stroke="url(#stemGrad)"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <g transform="translate(96, 86)">
          <path
            d="M52 24 C22 44, 24 102, 72 142 C85 152, 95 144, 102 128 C122 86, 146 56, 198 54 C162 42, 140 16, 102 10 C78 6, 62 16, 52 24 Z"
            fill="url(#lilyInnerA)"
          />
          <path
            d="M50 26 C26 62, 46 118, 82 144 C92 148, 104 134, 118 106 C136 70, 166 58, 198 54 C164 56, 142 36, 118 22 C90 7, 64 12, 50 26 Z"
            fill="url(#lilyOuterB)"
          />
          <path
            d="M48 28 C64 10, 94 10, 120 24 C144 37, 166 52, 196 54"
            stroke="url(#lilyRimHighlight)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M84 104 C82 82, 85 62, 92 44"
            stroke="url(#spadixGrad)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Stem & Bloom 3 (Lower Right graceful bloom) */}
      <motion.g
        style={{ transformOrigin: '155px 495px' }}
        initial={animate ? { opacity: 0, scale: 0.9, rotate: 3 } : undefined}
        animate={
          animate
            ? {
                opacity: 1,
                scale: 1,
                rotate: [-1.2, 2.0, -1.2],
              }
            : undefined
        }
        transition={
          animate
            ? {
                opacity: { duration: 1.0, delay: 0.24, ease: 'easeOut' },
                scale: { duration: 1.2, delay: 0.24, ease: [0.16, 1, 0.3, 1] },
                rotate: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
              }
            : undefined
        }
      >
        <path
          d="M222 335 C195 395, 168 440, 155 495"
          stroke="url(#stemGrad)"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <g transform="translate(116, 224)">
          <path
            d="M66 16 C28 32, 30 94, 88 128 C102 135, 112 126, 120 108 C134 76, 146 46, 134 22 C118 -2, 88 4, 66 16 Z"
            fill="url(#lilyInnerA)"
          />
          <path
            d="M62 18 C36 52, 56 106, 94 128 C106 132, 116 120, 124 96 C136 60, 152 44, 174 38 C144 40, 124 22, 104 12 C84 2, 70 8, 62 18 Z"
            fill="url(#lilyOuterA)"
          />
          <path
            d="M64 18 C80 4, 100 8, 120 20 C138 30, 154 38, 172 38"
            stroke="url(#lilyRimHighlight)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M92 92 C92 72, 94 56, 98 42"
            stroke="url(#spadixGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Stem & Bloom 4 (Lower Left side bud) */}
      <motion.g
        style={{ transformOrigin: '124px 495px' }}
        initial={animate ? { opacity: 0, scale: 0.92, rotate: -3 } : undefined}
        animate={
          animate
            ? {
                opacity: 1,
                scale: 1,
                rotate: [1.4, -1.8, 1.4],
              }
            : undefined
        }
        transition={
          animate
            ? {
                opacity: { duration: 1.0, delay: 0.3, ease: 'easeOut' },
                scale: { duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] },
                rotate: { duration: 6.9, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
              }
            : undefined
        }
      >
        <path
          d="M36 270 C65 345, 98 410, 124 495"
          stroke="url(#stemGrad)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <g transform="translate(-14, 196)">
          <path
            d="M28 16 C4 38, 12 92, 46 118 C54 122, 62 114, 66 96 C74 62, 70 28, 52 14 C40 6, 34 10, 28 16 Z"
            fill="url(#lilyOuterB)"
          />
          <path
            d="M28 16 C40 6, 56 14, 64 34"
            stroke="url(#lilyRimHighlight)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Cream Satin Ribbon Bow at Base with gentle tail flutter */}
      <g transform="translate(82, 412)">
        <motion.path
          d="M48 34 C32 58, 18 80, 12 98 L30 92 L42 104 C44 82, 50 58, 56 38 Z"
          fill="url(#ribbonShadow)"
          style={{ transformOrigin: '52px 34px' }}
          animate={animate ? { rotate: [-2.5, 2.2, -2.5] } : undefined}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M66 34 C82 58, 96 80, 104 98 L86 92 L74 104 C70 82, 64 58, 60 38 Z"
          fill="url(#ribbonShadow)"
          style={{ transformOrigin: '62px 34px' }}
          animate={animate ? { rotate: [2.2, -2.5, 2.2] } : undefined}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        />
        <path
          d="M52 24 C24 2, -2 12, 4 32 C9 48, 32 42, 52 28 Z"
          fill="url(#ribbonCream)"
        />
        <path
          d="M48 25 C28 14, 10 20, 12 31"
          stroke="#C2B197"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M64 24 C92 2, 118 12, 112 32 C107 48, 84 42, 64 28 Z"
          fill="url(#ribbonCream)"
        />
        <path
          d="M68 25 C88 14, 106 20, 104 31"
          stroke="#C2B197"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        <rect
          x="49"
          y="16"
          width="18"
          height="20"
          rx="6"
          fill="url(#ribbonCream)"
          stroke="#C6B59C"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
};
