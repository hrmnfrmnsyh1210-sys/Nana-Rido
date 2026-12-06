import React from 'react';
import { motion } from 'motion/react';

export const FloralCornerGarland: React.FC<{ className?: string }> = ({
  className = 'w-44 sm:w-56 h-auto',
}) => {
  return (
    <motion.svg
      viewBox="0 0 260 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <linearGradient id="cornerPetalA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B86B8E" />
          <stop offset="60%" stopColor="#6D1F45" />
          <stop offset="100%" stopColor="#35081B" />
        </linearGradient>
        <linearGradient id="cornerPetalB" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFB3C6" />
          <stop offset="55%" stopColor="#8E3862" />
          <stop offset="100%" stopColor="#460B27" />
        </linearGradient>
        <linearGradient id="cornerLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8AA84B" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#3E571D" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Flowing vine stem */}
      <motion.g
        style={{ transformOrigin: '250px 10px' }}
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M256 6 C210 22, 162 56, 116 112 C88 146, 56 172, 24 188"
          stroke="#6E8B3D"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M242 20 C226 68, 208 118, 178 168"
          stroke="#6E8B3D"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Botanical Leaves */}
        <path
          d="M174 52 C142 38, 118 48, 108 72 C136 74, 158 66, 174 52 Z"
          fill="url(#cornerLeaf)"
        />
        <path
          d="M206 94 C228 114, 232 142, 214 162 C196 140, 194 116, 206 94 Z"
          fill="url(#cornerLeaf)"
        />
        <path
          d="M126 106 C100 100, 74 110, 62 132 C88 134, 112 124, 126 106 Z"
          fill="url(#cornerLeaf)"
          opacity="0.85"
        />

        {/* Hero Upper-Right Calla Lily Bloom */}
        <g transform="translate(154, 18) rotate(22)">
          <path
            d="M16 48 C2 28, 18 2, 48 6 C74 10, 82 32, 66 56 C54 74, 30 68, 16 48 Z"
            fill="url(#cornerPetalA)"
          />
          <path
            d="M18 46 C30 22, 54 12, 74 22 C66 44, 48 62, 26 56 C20 54, 16 50, 18 46 Z"
            fill="url(#cornerPetalB)"
          />
          <path
            d="M44 46 C46 34, 52 24, 58 18"
            stroke="#F5E5B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Secondary Cascading Blossom */}
        <g transform="translate(148, 112) rotate(148) scale(0.75)">
          <path
            d="M16 48 C2 28, 18 2, 48 6 C74 10, 82 32, 66 56 C54 74, 30 68, 16 48 Z"
            fill="url(#cornerPetalA)"
          />
          <path
            d="M18 46 C30 22, 54 12, 74 22 C66 44, 48 62, 26 56 C20 54, 16 50, 18 46 Z"
            fill="url(#cornerPetalB)"
          />
          <path
            d="M44 46 C46 34, 52 24, 58 18"
            stroke="#F5E5B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Delicate Tip Bud */}
        <g transform="translate(36, 152) rotate(-135) scale(0.55)">
          <path
            d="M16 48 C4 26, 20 4, 46 8 C66 12, 72 34, 56 54 C44 68, 26 64, 16 48 Z"
            fill="url(#cornerPetalB)"
          />
        </g>
      </motion.g>
    </motion.svg>
  );
};

export const FloralDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-sm mx-auto',
}) => {
  return (
    <motion.div
      className={`flex items-center justify-center gap-4 ${className}`}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#5B0E33]/25" />
      <motion.svg
        viewBox="0 0 64 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-16 h-7 text-[#5B0E33] shrink-0"
        aria-hidden="true"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Left leaf */}
        <path
          d="M28 16 C18 12, 10 14, 4 20 C12 22, 20 20, 28 16 Z"
          fill="#6E8B3D"
          opacity="0.7"
        />
        {/* Right leaf */}
        <path
          d="M36 16 C46 12, 54 14, 60 20 C52 22, 44 20, 36 16 Z"
          fill="#6E8B3D"
          opacity="0.7"
        />
        {/* Center mini calla blossom */}
        <path
          d="M32 22 C24 17, 25 7, 32 4 C39 7, 40 17, 32 22 Z"
          fill="currentColor"
        />
        <path
          d="M32 18 V10"
          stroke="#F5E5B8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#5B0E33]/25" />
    </motion.div>
  );
};
