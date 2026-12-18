import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

interface SideFloralClusterProps {
  side: 'left' | 'right';
  className?: string;
}

/**
<<<<<<< HEAD
 * Dark Plum-Burgundy Calla Lily & Anthurium cluster with green stems and gold leaves.
 */
export const SideFloralCluster: React.FC<SideFloralClusterProps> = ({
  side,
  className = 'w-24 sm:w-32 md:w-40 h-auto',
}) => {
  const isRight = side === 'right';

  return (
    <div className={isRight ? 'scale-x-[-1]' : undefined}>
      <motion.img
        src="/assets/custom/calla-lily-hero.png"
        alt=""
        aria-hidden="true"
        className={`${className} select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.6)]`}
        style={{ transformOrigin: 'bottom left' }}
        animate={{ rotate: [-1.8, 1.8, -1.8] }}
=======
 * Multi-layered Royal Burgundy Velvet Rose, Peony Bud & Gold Eucalyptus cluster.
 */
export const SideFloralCluster: React.FC<SideFloralClusterProps> = ({
  side,
  className = 'w-28 sm:w-36 md:w-48 h-auto',
}) => {
  const isRight = side === 'right';
  const s = isRight ? 'R' : 'L';

  return (
    <div className={isRight ? 'scale-x-[-1]' : undefined}>
      <motion.svg
        viewBox="0 0 240 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        style={{ transformOrigin: '14px 236px' }}
        animate={{ rotate: [-1.6, 1.8, -1.6] }}
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
        transition={{
          duration: 6.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: isRight ? 0.5 : 0,
        }}
<<<<<<< HEAD
      />
=======
      >
        <defs>
          <radialGradient id={`srOuter${s}`} cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#CE4E70" />
            <stop offset="52%" stopColor="#7A1330" />
            <stop offset="100%" stopColor="#2B050F" />
          </radialGradient>
          <radialGradient id={`srMid${s}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#E6819A" />
            <stop offset="55%" stopColor="#941B3C" />
            <stop offset="100%" stopColor="#460819" />
          </radialGradient>
          <radialGradient id={`srCore${s}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#F7BDCB" />
            <stop offset="58%" stopColor="#A92548" />
            <stop offset="100%" stopColor="#5B0D22" />
          </radialGradient>
          <linearGradient id={`srLeafGold${s}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#755620" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E5C680" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`srLeafDeep${s}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#443010" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#A28240" stopOpacity="0.86" />
          </linearGradient>
        </defs>

        {/* Graceful Gold Botanical Vines */}
        <path
          d="M4 244 C32 192, 66 138, 122 80"
          stroke="#C8A054"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M12 246 C62 218, 118 194, 186 184"
          stroke="#C8A054"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.62"
        />

        {/* Eucalyptus & Fern Leaves */}
        <path
          d="M28 196 C12 146, 20 100, 52 70 C60 110, 52 156, 28 196 Z"
          fill={`url(#srLeafDeep${s})`}
        />
        <path
          d="M66 144 C78 108, 102 82, 138 72 C122 106, 96 130, 66 144 Z"
          fill={`url(#srLeafGold${s})`}
        />
        <path
          d="M64 222 C102 206, 146 206, 182 224 C144 240, 102 238, 64 222 Z"
          fill={`url(#srLeafGold${s})`}
          opacity="0.9"
        />
        <path
          d="M108 196 C132 172, 166 160, 198 164 C174 188, 140 198, 108 196 Z"
          fill={`url(#srLeafDeep${s})`}
          opacity="0.85"
        />

        {/* Hero Upper Velvet Rose */}
        <g transform="translate(88, 96)">
          <ellipse cx="0" cy="-28" rx="28" ry="20" fill={`url(#srOuter${s})`} transform="rotate(-10)" />
          <ellipse cx="26" cy="-6" rx="25" ry="21" fill={`url(#srOuter${s})`} transform="rotate(36)" />
          <ellipse cx="14" cy="24" rx="27" ry="20" fill={`url(#srOuter${s})`} transform="rotate(-24)" />
          <ellipse cx="-22" cy="18" rx="26" ry="20" fill={`url(#srOuter${s})`} transform="rotate(22)" />
          <ellipse cx="-26" cy="-12" rx="24" ry="18" fill={`url(#srOuter${s})`} transform="rotate(-38)" />

          <path d="M-24 -8 C-22 -28, 18 -34, 28 -10 C18 -14, -12 -14, -24 -8 Z" fill={`url(#srMid${s})`} />
          <path d="M22 -16 C38 2, 22 32, -5 28 C10 16, 16 0, 22 -16 Z" fill={`url(#srMid${s})`} />
          <path d="M-26 4 C-28 28, 5 36, 20 18 C4 18, -16 14, -26 4 Z" fill={`url(#srMid${s})`} />

          <circle cx="0" cy="0" r="17" fill={`url(#srCore${s})`} />
          <path
            d="M-11 -2 C-10 -14, 10 -15, 12 -1 C10 10, -6 11, -7 2 C-7 -5, 4 -7, 5 -1"
            stroke="#FCE4EB"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="0" cy="-1" r="3" fill="#F5E5BD" />
        </g>

        {/* Secondary Lower-Right Peony */}
        <g transform="translate(148, 178) scale(0.8)">
          <ellipse cx="0" cy="-24" rx="25" ry="18" fill={`url(#srOuter${s})`} />
          <ellipse cx="24" cy="-2" rx="23" ry="18" fill={`url(#srOuter${s})`} transform="rotate(38)" />
          <ellipse cx="8" cy="22" rx="24" ry="18" fill={`url(#srOuter${s})`} transform="rotate(-20)" />
          <ellipse cx="-22" cy="14" rx="23" ry="18" fill={`url(#srOuter${s})`} transform="rotate(24)" />
          <ellipse cx="-24" cy="-10" rx="21" ry="17" fill={`url(#srOuter${s})`} transform="rotate(-34)" />
          <circle cx="0" cy="0" r="15" fill={`url(#srMid${s})`} />
          <path
            d="M-9 -2 C-7 -12, 9 -12, 10 0 C8 8, -5 9, -6 1"
            stroke="#FAD8E2"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="0" cy="0" r="2.6" fill="#F5E5BD" />
        </g>

        {/* Lower Corner Accent Rosebud */}
        <g transform="translate(36, 176) scale(0.72)">
          <ellipse cx="0" cy="-20" rx="22" ry="16" fill={`url(#srOuter${s})`} />
          <ellipse cx="20" cy="4" rx="20" ry="16" fill={`url(#srOuter${s})`} transform="rotate(32)" />
          <ellipse cx="-18" cy="12" rx="21" ry="16" fill={`url(#srOuter${s})`} transform="rotate(-24)" />
          <circle cx="0" cy="0" r="14" fill={`url(#srCore${s})`} />
          <circle cx="0" cy="0" r="2.4" fill="#F5E5BD" />
        </g>

        {/* Delicate Upper Rosebud */}
        <g transform="translate(136, 66) rotate(42) scale(0.56)">
          <path d="M0 0 C-14 14, -12 36, 0 42 C12 36, 14 14, 0 0 Z" fill={`url(#srOuter${s})`} />
          <path d="M-6 10 C-2 22, 4 28, 8 12" stroke="#F5CBD7" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Gold Baby's Breath Pearls */}
        <circle cx="134" cy="116" r="3.4" fill="#F5E5BD" opacity="0.92" />
        <circle cx="148" cy="128" r="2.3" fill="#DEC07C" opacity="0.85" />
        <circle cx="192" cy="184" r="3.2" fill="#F5E5BD" opacity="0.9" />
        <circle cx="72" cy="48" r="2.8" fill="#DEC07C" opacity="0.85" />
      </motion.svg>
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
    </div>
  );
};

/**
<<<<<<< HEAD
 * Scroll-linked twin Calla Lily clusters emerging from both bottom-left
=======
 * Scroll-linked twin velvet rose clusters emerging from both bottom-left
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
 * and bottom-right sides as the visitor scrolls down the invitation.
 */
export const ScrollBottomFlorals: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const leftX = useTransform(smoothProgress, [0.06, 0.55], [-85, -8]);
  const rightX = useTransform(smoothProgress, [0.06, 0.55], [85, 8]);
  const bloomY = useTransform(smoothProgress, [0.06, 0.55], [52, 0]);
  const bloomScale = useTransform(smoothProgress, [0.06, 0.55], [0.7, 1]);
  const bloomOpacity = useTransform(smoothProgress, [0.06, 0.34], [0, 0.94]);
  const leftRotate = useTransform(smoothProgress, [0.06, 0.55], [-16, 0]);
  const rightRotate = useTransform(smoothProgress, [0.06, 0.55], [16, 0]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: leftX,
          y: bloomY,
          scale: bloomScale,
          opacity: bloomOpacity,
          rotate: leftRotate,
          transformOrigin: 'bottom left',
        }}
      >
        <SideFloralCluster
          side="left"
          className="w-26 sm:w-36 md:w-48 lg:w-56 h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
        />
      </motion.div>

      <motion.div
        style={{
          x: rightX,
          y: bloomY,
          scale: bloomScale,
          opacity: bloomOpacity,
          rotate: rightRotate,
          transformOrigin: 'bottom right',
        }}
      >
        <SideFloralCluster
          side="right"
          className="w-26 sm:w-36 md:w-48 lg:w-56 h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
        />
      </motion.div>
    </div>
  );
};

/**
<<<<<<< HEAD
 * Symmetrical blooming Calla Lilies that spring out from both sides of the
=======
 * Symmetrical blooming velvet roses that spring out from both sides of the
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
 * bottom section/footer when scrolled into view.
 */
export const FooterTwinFlorals: React.FC = () => {
  return (
    <div
      className="pointer-events-none relative w-full flex items-end justify-between -mt-2 mb-2 px-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, x: -48, rotate: -14, scale: 0.76 }}
        whileInView={{ opacity: 1, x: -6, rotate: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <SideFloralCluster side="left" className="w-28 sm:w-36 h-auto" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 48, rotate: 14, scale: 0.76 }}
        whileInView={{ opacity: 1, x: 6, rotate: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
      >
        <SideFloralCluster side="right" className="w-28 sm:w-36 h-auto" />
      </motion.div>
    </div>
  );
};
