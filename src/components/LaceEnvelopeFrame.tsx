import React from 'react';
import { motion } from 'motion/react';

interface LaceEnvelopeFrameProps {
  children: React.ReactNode;
  className?: string;
  showCallaBouquet?: boolean;
  /** Use 'mount' on the cover curtain, or 'inView' for scrolled sections */
  trigger?: 'mount' | 'inView';
  compact?: boolean;
}

const LACE_COUNT = 36;
const LACE_ANGLES = Array.from({ length: LACE_COUNT }, (_, i) => (i * 360) / LACE_COUNT);

export const WhiteButterfly: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    animate={{
      scaleX: [1, 0.68, 1],
      y: [0, -3.5, 0],
      rotate: [-8, -2, -8],
    }}
    transition={{
      duration: 2.1,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    <path
      d="M32 32 C22 14, 6 12, 8 28 C10 38, 22 40, 32 34 Z"
      fill="#FFFDF9"
      stroke="#E2D7C8"
      strokeWidth="0.9"
    />
    <path
      d="M32 34 C22 40, 14 52, 22 56 C28 58, 32 46, 32 36 Z"
      fill="#F5EFE6"
      stroke="#E2D7C8"
      strokeWidth="0.9"
    />
    <path
      d="M32 32 C42 14, 58 12, 56 28 C54 38, 42 40, 32 34 Z"
      fill="#FFFDF9"
      stroke="#E2D7C8"
      strokeWidth="0.9"
    />
    <path
      d="M32 34 C42 40, 50 52, 42 56 C36 58, 32 46, 32 36 Z"
      fill="#F5EFE6"
      stroke="#E2D7C8"
      strokeWidth="0.9"
    />
    <ellipse cx="32" cy="36" rx="1.5" ry="7.5" fill="#7C6A58" />
    <path d="M31 28 C28 22, 26 20, 24 20" stroke="#7C6A58" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M33 28 C36 22, 38 20, 40 20" stroke="#7C6A58" strokeWidth="0.9" strokeLinecap="round" />
  </motion.svg>
);

export const MaroonTassel: React.FC<{ className?: string }> = ({
  className = 'w-14 h-24',
}) => (
  <motion.svg
    viewBox="0 0 60 115"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    style={{ transformOrigin: '30px 9px' }}
    animate={{ rotate: [-2.2, 2.2, -2.2] }}
    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
  >
    <defs>
      <linearGradient id="tasselBody" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#26030B" />
        <stop offset="35%" stopColor="#5C0D22" />
        <stop offset="65%" stopColor="#400715" />
        <stop offset="100%" stopColor="#1B0208" />
      </linearGradient>
    </defs>
    <circle cx="30" cy="9" r="6" fill="#460817" stroke="#22030A" strokeWidth="1" />
    <rect x="25.5" y="15" width="9" height="5.5" rx="2" fill="#360511" />
    <path
      d="M25 20.5 C21 48, 14 80, 10 106 C18 110, 42 110, 50 106 C46 80, 39 48, 35 20.5 Z"
      fill="url(#tasselBody)"
    />
    <path
      d="M27 23 L20 106 M30 23 L30 108 M33 23 L40 106 M25 32 L15 104 M35 32 L45 104"
      stroke="#781832"
      strokeWidth="0.9"
      opacity="0.5"
    />
  </motion.svg>
);

/**
 * Trailing maroon amaranthus tassels cascading beside the Calla Lily bouquet,
 * matching the lush drooping floral silhouette in the reference video.
 */
const HangingAmaranthus: React.FC<{ className?: string }> = ({
  className = 'w-16 h-24',
}) => (
  <motion.svg
    viewBox="0 0 70 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    style={{ transformOrigin: '20px 6px' }}
    animate={{ rotate: [-1.8, 1.8, -1.8] }}
    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
  >
    {[
      { d: 'M18 4 C14 28, 12 58, 14 96', w: 5 },
      { d: 'M28 8 C26 32, 26 62, 28 102', w: 5.5 },
      { d: 'M38 6 C40 30, 42 54, 44 88', w: 4.5 },
      { d: 'M48 12 C52 32, 54 52, 56 76', w: 4 },
    ].map((strand, idx) => (
      <g key={idx}>
        <path
          d={strand.d}
          stroke="#4E0B1D"
          strokeWidth={strand.w}
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
        <path
          d={strand.d}
          stroke="#7A1833"
          strokeWidth={strand.w * 0.45}
          strokeLinecap="round"
          strokeDasharray="1.5 4.5"
          opacity="0.7"
        />
      </g>
    ))}
  </motion.svg>
);

export const LaceEnvelopeFrame: React.FC<LaceEnvelopeFrameProps> = ({
  children,
  className = '',
  showCallaBouquet = true,
  trigger = 'inView',
  compact = false,
}) => {
  const motionProps =
    trigger === 'mount'
      ? {
          initial: { opacity: 0, y: 46, scale: 0.94 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] as const },
        }
      : {
          initial: { opacity: 0, y: 46, scale: 0.94 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.12 },
          transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className={`relative w-full max-w-[430px] mx-auto pt-3 pb-4 ${className}`}>
      {/* Rising Cream Victorian Lace Oval Card */}
      <motion.div {...motionProps} className="relative z-20 mx-auto w-[90%] sm:w-[86%]">
        {/* Top-Left Maroon Lily Asset, Trailing Amaranthus & White Butterfly */}
        {showCallaBouquet && (
          <div className="pointer-events-none absolute -top-7 -left-7 sm:-left-9 z-30">
            <div className="relative w-28 sm:w-32 drop-shadow-[0_12px_22px_rgba(0,0,0,0.6)]">
              <motion.img
                src="/assets/custom/lily-bloom.png"
                alt=""
                aria-hidden="true"
                animate={{ rotate: [-12, -8, -12] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-auto select-none"
              />
              <div className="absolute -bottom-8 right-2">
                <HangingAmaranthus className="w-14 h-20" />
              </div>
              <div className="absolute -top-1 right-0">
                <WhiteButterfly className="w-9 h-9 sm:w-11 sm:h-11 drop-shadow-md" />
              </div>
            </div>
          </div>
        )}

        {/* Delicate Cutout Cream Lace Oval Backdrop */}
        <div
          className={`relative rounded-[999px] px-12 sm:px-14 flex items-center justify-center ${
            compact ? 'py-16 sm:py-20 min-h-[380px]' : 'py-20 sm:py-24 min-h-[460px] sm:min-h-[490px]'
          }`}
        >
          <svg
            viewBox="0 0 400 560"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
            aria-hidden="true"
          >
            {/* Outer Openwork Lace Arches & Spokes (transparent cutouts, no dark dots) */}
            {LACE_ANGLES.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const outerX = 200 + 186 * Math.cos(rad);
              const outerY = 280 + 266 * Math.sin(rad);
              const innerX = 200 + 162 * Math.cos(rad);
              const innerY = 280 + 242 * Math.sin(rad);
              return (
                <g key={deg}>
                  {/* Radial lace spoke */}
                  <line
                    x1={innerX}
                    y1={innerY}
                    x2={outerX}
                    y2={outerY}
                    stroke="#F4EDE2"
                    strokeWidth="2.4"
                  />
                  {/* Scalloped lace arch */}
                  <circle
                    cx={outerX}
                    cy={outerY}
                    r="11"
                    fill="none"
                    stroke="#F4EDE2"
                    strokeWidth="2.6"
                  />
                  {/* Delicate picot pearl */}
                  <circle
                    cx={200 + 196 * Math.cos(rad)}
                    cy={280 + 276 * Math.sin(rad)}
                    r="2.2"
                    fill="#F7F1E7"
                  />
                </g>
              );
            })}

            {/* Lace Inner Trim Ring */}
            <ellipse
              cx="200"
              cy="280"
              rx="172"
              ry="252"
              fill="none"
              stroke="#F3EBE0"
              strokeWidth="4"
            />
            <ellipse
              cx="200"
              cy="280"
              rx="164"
              ry="244"
              fill="#F8F3EB"
              stroke="#DFD2BF"
              strokeWidth="1.5"
            />
            <ellipse
              cx="200"
              cy="280"
              rx="156"
              ry="236"
              fill="#FAF6EE"
              stroke="#D5C4AA"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          </svg>

          {/* Subtle Translucent Lily Botanical Watermark inside Lace Oval */}
          <img
            src="/assets/custom/lily-stem.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] object-contain opacity-15 mix-blend-multiply rounded-[999px] select-none"
          />

          {/* Card Content Inside the Lace Oval */}
          <div className="relative z-10 text-center text-[#2D0610]">
            {children}
          </div>
        </div>
      </motion.div>

      {/* Open Cream Envelope with Deep Maroon Velvet Inner Lining & Hanging Tassel */}
      <div
        className={`relative z-10 mx-auto w-full pointer-events-none select-none ${
          compact ? '-mt-24 sm:-mt-28' : '-mt-28 sm:-mt-32'
        }`}
      >
        <div className="relative">
          {/* Hanging Maroon Silk Tassel at Center */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30">
            <MaroonTassel className="w-12 h-22 sm:w-14 sm:h-24 drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]" />
          </div>

          <svg
            viewBox="0 0 440 215"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="envMaroonVelvet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5B0D22" />
                <stop offset="50%" stopColor="#3B0613" />
                <stop offset="100%" stopColor="#21030A" />
              </linearGradient>
              <linearGradient id="envCream" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FAF6EF" />
                <stop offset="100%" stopColor="#EAE0D1" />
              </linearGradient>
            </defs>

            {/* Scalloped Envelope Top Back Flap */}
            <path
              d="M12 66 L140 8 C180 -6, 260 -6, 300 8 L428 66 L428 210 L12 210 Z"
              fill="#F3ECE1"
            />
            {/* Deep Maroon Velvet Inner Lining */}
            <polygon points="22,66 418,66 220,184" fill="url(#envMaroonVelvet)" />

            {/* Left & Right Cream Envelope Flaps */}
            <polygon points="12,66 220,184 12,210" fill="url(#envCream)" />
            <polygon points="428,66 220,184 428,210" fill="#EFE6D8" />
            {/* Bottom Fold */}
            <path
              d="M12 210 L182 142 C206 132, 234 132, 258 142 L428 210 Z"
              fill="#F8F3EB"
              stroke="#DFD3C1"
              strokeWidth="1"
            />
          </svg>

          {/* Bottom-Right Small Maroon Lily Accent */}
          {showCallaBouquet && (
            <motion.img
              src="/assets/custom/lily-bloom.png"
              alt=""
              aria-hidden="true"
              animate={{ rotate: [10, 14, 10] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 -right-2 w-24 sm:w-28 h-auto z-30 opacity-95 drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)] select-none"
            />
          )}
        </div>
      </div>
    </div>
  );
};
