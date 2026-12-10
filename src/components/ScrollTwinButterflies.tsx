import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

interface ButterflyProps {
  idSuffix: string;
  flapDuration?: number;
}

const GoldBurgundyButterfly: React.FC<ButterflyProps> = ({
  idSuffix,
  flapDuration = 1.4,
}) => {
  return (
    <div className="relative w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center">
      {/* Subtle Golden Halo */}
      <motion.div
        animate={{ scale: [0.9, 1.22, 0.9], opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-1 rounded-full bg-[#EBD399]/25 blur-md"
        aria-hidden="true"
      />

      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
        animate={{ scaleX: [1, 0.42, 1] }}
        transition={{
          duration: flapDuration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient id={`wingGrad${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E5BD" />
            <stop offset="48%" stopColor="#D4AF6A" />
            <stop offset="100%" stopColor="#7A1330" />
          </linearGradient>
          <linearGradient id={`wingInner${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A2042" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#3D0814" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Left Upper & Lower Wings */}
        <path
          d="M31 29 C22 10, 4 8, 6 24 C8 34, 21 36, 31 33 Z"
          fill={`url(#wingGrad${idSuffix})`}
          stroke="#F5E5BD"
          strokeWidth="0.9"
        />
        <path
          d="M27 28 C20 16, 11 16, 11 24 C12 30, 20 32, 27 31 Z"
          fill={`url(#wingInner${idSuffix})`}
        />
        <path
          d="M31 34 C21 36, 10 43, 15 52 C20 58, 28 49, 31 39 Z"
          fill={`url(#wingGrad${idSuffix})`}
          stroke="#F5E5BD"
          strokeWidth="0.85"
        />

        {/* Right Upper & Lower Wings */}
        <path
          d="M33 29 C42 10, 60 8, 58 24 C56 34, 43 36, 33 33 Z"
          fill={`url(#wingGrad${idSuffix})`}
          stroke="#F5E5BD"
          strokeWidth="0.9"
        />
        <path
          d="M37 28 C44 16, 53 16, 53 24 C52 30, 44 32, 37 31 Z"
          fill={`url(#wingInner${idSuffix})`}
        />
        <path
          d="M33 34 C43 36, 54 43, 49 52 C44 58, 36 49, 33 39 Z"
          fill={`url(#wingGrad${idSuffix})`}
          stroke="#F5E5BD"
          strokeWidth="0.85"
        />

        {/* Delicate Wing Dust Pearls */}
        <circle cx="14" cy="22" r="1.4" fill="#FFFDF9" opacity="0.9" />
        <circle cx="50" cy="22" r="1.4" fill="#FFFDF9" opacity="0.9" />
        <circle cx="19" cy="46" r="1.1" fill="#FFFDF9" opacity="0.8" />
        <circle cx="45" cy="46" r="1.1" fill="#FFFDF9" opacity="0.8" />

        {/* Body & Antennae */}
        <ellipse cx="32" cy="34" rx="1.8" ry="8.5" fill="#F5E5BD" />
        <path d="M31 26 C29 20, 26 18, 24 17" stroke="#F5E5BD" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M33 26 C35 20, 38 18, 40 17" stroke="#F5E5BD" strokeWidth="0.9" strokeLinecap="round" />
      </motion.svg>
    </div>
  );
};

/**
 * Twin Gold-Foil & Burgundy Butterflies gliding gracefully inward along curved paths
 * from both sides of the screen as the visitor scrolls down.
 */
export const ScrollTwinButterflies: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 20,
    restDelta: 0.001,
  });

  // Left butterfly glides gently in & arcs upward from mid-left
  const leftX = useTransform(smooth, [0.1, 0.45, 0.85], [-46, 12, 6]);
  const leftY = useTransform(smooth, [0.1, 0.5, 0.95], [40, -18, -56]);
  const leftRotate = useTransform(smooth, [0.1, 0.5, 0.95], [22, 10, -8]);

  // Right butterfly glides gently in & arcs upward from mid-right
  const rightX = useTransform(smooth, [0.1, 0.45, 0.85], [46, -12, -6]);
  const rightY = useTransform(smooth, [0.1, 0.5, 0.95], [20, -28, -68]);
  const rightRotate = useTransform(smooth, [0.1, 0.5, 0.95], [-22, -10, 8]);

  const opacity = useTransform(smooth, [0.06, 0.22, 0.92, 1], [0, 0.95, 0.95, 0.75]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 flex items-end justify-between pb-28 sm:pb-36 px-1 sm:px-6 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div style={{ x: leftX, y: leftY, rotate: leftRotate, opacity }}>
        <GoldBurgundyButterfly idSuffix="L" flapDuration={1.35} />
      </motion.div>

      <motion.div style={{ x: rightX, y: rightY, rotate: rightRotate, opacity }}>
        <GoldBurgundyButterfly idSuffix="R" flapDuration={1.5} />
      </motion.div>
    </div>
  );
};
