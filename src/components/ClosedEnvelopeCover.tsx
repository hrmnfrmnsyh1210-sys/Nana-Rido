import React from 'react';
import { motion } from 'motion/react';

interface ClosedEnvelopeCoverProps {
  brideInitial: string;
  groomInitial: string;
  guestName: string;
  onOpen: () => void;
  onCustomize: () => void;
}

/**
 * Screen 1 Cover: Maroon velvet draped curtain with glowing candles,
 * "We're GETTING MARRIED" + "N & A" initials, and an interactive closed
 * cream envelope with lace-trimmed V-flap, maroon wax seal, and Calla Lilies.
 */
export const ClosedEnvelopeCover: React.FC<ClosedEnvelopeCoverProps> = ({
  brideInitial,
  groomInitial,
  guestName,
  onOpen,
  onCustomize,
}) => {
  return (
    <div className="relative z-10 w-full max-w-[440px] mx-auto flex flex-col items-center text-center px-4 py-4">
      {/* Top Editorial Typography + Uploaded A & N Floral Monogram */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-1 mb-5 sm:mb-7 flex flex-col items-center"
      >
        <p className="font-pinyon text-3xl sm:text-4xl text-[#FAF5EC] leading-none">
          We&apos;re
        </p>
        <p className="font-display-serif text-base sm:text-lg tracking-[0.28em] uppercase text-[#F5EFE6] font-normal">
          GETTING MARRIED
        </p>
        {/* Uploaded A & N Maroon Floral Monogram on Soft Cream Glow */}
        <div className="relative mt-2 w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
          <div
            className="pointer-events-none absolute inset-2 rounded-full bg-radial from-[#FAF5EC]/95 via-[#F3E9DB]/75 to-transparent blur-md"
            aria-hidden="true"
          />
          <img
            src="/assets/custom/monogram-an.png"
            alt={`Monogram ${groomInitial} & ${brideInitial}`}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(36,4,12,0.35)] select-none"
          />
        </div>
      </motion.div>

      {/* Interactive Closed Cream Envelope with Lace V-Flap & Maroon Wax Seal */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[330px] sm:max-w-[360px]"
      >
        {/* Top-Left Burgundy Calla Lily */}
        <motion.img
          src="/assets/custom/calla-lily-hero.png"
          alt=""
          aria-hidden="true"
          animate={{ rotate: [-16, -12, -16] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-14 -left-9 w-24 sm:w-28 h-auto z-20 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] select-none"
        />

        {/* Bottom-Right Burgundy Calla Lily */}
        <motion.img
          src="/assets/custom/calla-lily-hero.png"
          alt=""
          aria-hidden="true"
          animate={{ rotate: [14, 18, 14] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="pointer-events-none absolute -bottom-12 -right-8 w-24 sm:w-28 h-auto z-20 scale-x-[-1] drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] select-none"
        />

        {/* Clickable Envelope */}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.025, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="group relative w-full block cursor-pointer focus:outline-none"
          aria-label="Klik amplop untuk membuka undangan"
        >
          <svg
            viewBox="0 0 380 245"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-[0_22px_45px_rgba(0,0,0,0.65)]"
          >
            <defs>
              <linearGradient id="covEnvBase" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAF6EE" />
                <stop offset="55%" stopColor="#F2EAE0" />
                <stop offset="100%" stopColor="#E4D9CA" />
              </linearGradient>
              <linearGradient id="covEnvFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#ECE2D4" />
              </linearGradient>
              <radialGradient id="covWaxSeal" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#9A213F" />
                <stop offset="55%" stopColor="#630E23" />
                <stop offset="100%" stopColor="#2E040E" />
              </radialGradient>
            </defs>

            {/* Envelope Body */}
            <rect x="6" y="6" width="368" height="233" rx="6" fill="url(#covEnvBase)" />

            {/* Side & Bottom Fold Lines */}
            <path d="M6 239 L190 112 L374 239" stroke="#DDD1C0" strokeWidth="1.4" />
            <path d="M6 6 L190 128 L374 6" fill="url(#covEnvFlap)" stroke="#DDD1C0" strokeWidth="1.2" />

            {/* Delicate White Lace Trim along the V-Flap */}
            <path
              d="M14 10 L190 124 L366 10"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeDasharray="2 7"
              strokeLinecap="round"
              opacity="0.9"
            />
            <path
              d="M22 14 L190 122 L358 14"
              stroke="#D8C8B2"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity="0.7"
            />

            {/* Maroon Wax-Seal Rose Stamp at Center */}
            <g transform="translate(190, 122)">
              <circle cx="0" cy="2" r="27" fill="#1C0208" opacity="0.28" />
              <circle cx="0" cy="0" r="25" fill="url(#covWaxSeal)" stroke="#420715" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="19" fill="none" stroke="#B54965" strokeWidth="1" opacity="0.55" />
              {/* Embossed Rose Swirl */}
              <path
                d="M-8 -3 C-7 -12, 8 -13, 10 -1 C9 9, -5 10, -6 2 C-6 -4, 3 -5, 4 -1"
                stroke="#D98A9E"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="0" cy="0" r="2.2" fill="#E8B4C2" opacity="0.75" />
            </g>
          </svg>
        </motion.button>
      </motion.div>

      {/* Click Envelope Prompt & Guest Name */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.7 }}
        className="mt-5 space-y-3"
      >
        <button
          type="button"
          onClick={onOpen}
          className="font-display-serif text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#F5EFE6]/90 hover:text-[#DEC07C] transition-colors cursor-pointer"
        >
          CLICK ENVELOPE TO OPEN
        </button>

        <div className="pt-1">
          <p className="text-[11px] text-[#DEC07C]/85 tracking-wide">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-0.5 font-serif text-lg font-semibold text-white">
            {guestName || 'Tamu Undangan'}
          </p>
        </div>

        <button
          type="button"
          onClick={onCustomize}
          className="text-[11px] text-[#DEC07C]/70 hover:text-[#F5E5BD] underline-offset-4 hover:underline transition-colors cursor-pointer"
        >
          Sesuaikan &amp; Kirim Link Tamu
        </button>
      </motion.div>
    </div>
  );
};
