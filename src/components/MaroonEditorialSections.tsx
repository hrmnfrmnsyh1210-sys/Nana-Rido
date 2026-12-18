import React from 'react';
import { motion } from 'motion/react';

interface BaroqueOvalFrameProps {
  initial: string;
  photoSrc?: string;
  photoAlt?: string;
  floralSide?: 'left' | 'right';
}

/**
 * Ornate Gold Baroque Oval Frame matching Screens 2 & 3,
 * displaying the couple's portrait inside (from /assets/photos/) with
 * Calla Lily / Maroon Lily cluster at the bottom corner.
 */
export const BaroqueOvalFrame: React.FC<BaroqueOvalFrameProps> = ({
  initial,
  photoSrc,
  photoAlt = 'Foto Mempelai',
  floralSide = 'left',
}) => {
  return (
    <div className="relative w-40 h-52 sm:w-44 sm:h-56 shrink-0 mx-auto">
      {/* Inner Portrait Photo clipped to the Oval */}
      {photoSrc && (
        <div
          className="pointer-events-none absolute inset-[14px_18px] overflow-hidden rounded-[999px] bg-[#2B050F]"
          aria-hidden="true"
        >
          <img
            src={photoSrc}
            alt={photoAlt}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#24040C]/20" />
        </div>
      )}

      <svg
        viewBox="0 0 180 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="baroqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E5BD" />
            <stop offset="35%" stopColor="#C8A054" />
            <stop offset="70%" stopColor="#8E6A2A" />
            <stop offset="100%" stopColor="#E6C985" />
          </linearGradient>
          <radialGradient id="baroqueInner" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#5B0D22" />
            <stop offset="70%" stopColor="#350612" />
            <stop offset="100%" stopColor="#1D0208" />
          </radialGradient>
        </defs>

        {/* Ornate Scalloped Baroque Outer Crest */}
        <ellipse
          cx="90"
          cy="115"
          rx="74"
          ry="98"
          fill={photoSrc ? 'none' : 'url(#baroqueInner)'}
          stroke="url(#baroqueGold)"
          strokeWidth="8"
        />
        <ellipse
          cx="90"
          cy="115"
          rx="81"
          ry="105"
          stroke="url(#baroqueGold)"
          strokeWidth="2"
          strokeDasharray="6 4"
          opacity="0.85"
        />
        {/* Top & Bottom Baroque Crown Flourishes */}
        <path
          d="M66 18 C74 4, 106 4, 114 18 C102 12, 78 12, 66 18 Z"
          fill="url(#baroqueGold)"
        />
        <path
          d="M66 212 C74 226, 106 226, 114 212 C102 218, 78 218, 66 212 Z"
          fill="url(#baroqueGold)"
        />
        {/* Left & Right Side Scrolls */}
        <path
          d="M12 96 C2 106, 2 124, 12 134"
          stroke="url(#baroqueGold)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M168 96 C178 106, 178 124, 168 134"
          stroke="url(#baroqueGold)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Inner Beveled Gold Ring */}
        <ellipse
          cx="90"
          cy="115"
          rx="66"
          ry="90"
          stroke="#F5E5BD"
          strokeWidth="1.2"
          opacity="0.55"
        />
      </svg>

      {/* Monogram Initial Overlay when no photo or subtle badge */}
      {!photoSrc && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="font-pinyon text-6xl sm:text-7xl gold-foil-text drop-shadow-md">
            {initial}
          </span>
        </div>
      )}

      {/* Bottom Corner Maroon Lily + Translucent Lily Accent */}
      <motion.img
        src="/assets/custom/lily-bloom.png"
        alt=""
        aria-hidden="true"
        animate={{ rotate: floralSide === 'left' ? [-14, -10, -14] : [14, 10, 14] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none absolute -bottom-5 w-20 sm:w-24 h-auto z-20 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] select-none ${
          floralSide === 'left' ? '-left-5' : '-right-5'
        }`}
      />
      <motion.img
        src="/assets/custom/lily-translucent.png"
        alt=""
        aria-hidden="true"
        animate={{ rotate: floralSide === 'left' ? [8, 12, 8] : [-8, -12, -8] }}
        transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        className={`pointer-events-none absolute -top-4 w-16 sm:w-20 h-auto z-20 opacity-80 drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] select-none ${
          floralSide === 'left' ? '-right-4' : '-left-4 scale-x-[-1]'
        }`}
      />
    </div>
  );
};

/**
 * Delicate White Calla Lily Pair Divider matching Screen 5.
 */
export const WhiteCallaDivider: React.FC<{ className?: string }> = ({
  className = 'w-32 h-14 mx-auto',
}) => (
  <motion.svg
    viewBox="0 0 140 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.7 }}
  >
    {/* Green Stems */}
    <path d="M18 38 C52 34, 82 32, 118 30" stroke="#6E9440" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M36 22 C66 26, 94 30, 124 34" stroke="#577A2E" strokeWidth="1.8" strokeLinecap="round" />
    {/* Lower-Left White Calla Lily */}
    <path
      d="M10 38 C16 26, 30 22, 42 28 C34 34, 24 42, 10 38 Z"
      fill="#FAF5EC"
      stroke="#E5DCCD"
      strokeWidth="0.9"
    />
    <path d="M22 33 C28 31, 33 31, 37 31" stroke="#E0B65A" strokeWidth="2" strokeLinecap="round" />
    {/* Upper-Right White Calla Lily */}
    <path
      d="M44 18 C50 6, 62 4, 70 12 C62 18, 54 24, 44 18 Z"
      fill="#FFFDF9"
      stroke="#E5DCCD"
      strokeWidth="0.9"
    />
    <path d="M52 15 C57 12, 61 11, 64 11" stroke="#E0B65A" strokeWidth="1.8" strokeLinecap="round" />
  </motion.svg>
);

/**
 * Transparent Maroon & Gold Pelaminan Venue illustration matching Screen 4,
 * blending seamlessly onto the maroon velvet curtain.
 */
export const ManorSketch: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[380px] mx-auto',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    className={`relative -mt-4 ${className}`}
  >
    <img
      src="/assets/custom/pelaminan-venue.png"
      alt="Dekorasi Pelaminan Pernikahan"
      className="w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_98%)]"
    />
  </motion.div>
);

/**
 * Minimalist Hand-Drawn White Gift Box with Sparkles matching Screen 6.
 */
export const GiftBoxSketch: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16 mx-auto',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Gift Box Body */}
    <rect x="18" y="34" width="44" height="32" rx="2" stroke="#FAF5EC" strokeWidth="2" />
    {/* Gift Lid */}
    <rect x="14" y="25" width="52" height="9" rx="2" stroke="#FAF5EC" strokeWidth="2" />
    {/* Vertical Ribbon */}
    <line x1="40" y1="25" x2="40" y2="66" stroke="#FAF5EC" strokeWidth="2" />
    {/* Ribbon Bow */}
    <path d="M40 25 C32 13, 20 17, 25 25 C28 28, 36 26, 40 25 Z" stroke="#FAF5EC" strokeWidth="1.8" />
    <path d="M40 25 C48 13, 60 17, 55 25 C52 28, 44 26, 40 25 Z" stroke="#FAF5EC" strokeWidth="1.8" />
    {/* Sparkles */}
    <path d="M68 20 L70 24 L74 26 L70 28 L68 32 L66 28 L62 26 L66 24 Z" fill="#F5E5BD" />
    <circle cx="12" cy="18" r="1.5" fill="#F5E5BD" />
  </svg>
);
