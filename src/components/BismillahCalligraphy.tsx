import React from 'react';
import { motion } from 'motion/react';

interface BismillahCalligraphyProps {
  className?: string;
}

export const BismillahCalligraphy: React.FC<BismillahCalligraphyProps> = ({
  className = 'w-64 sm:w-72 h-auto',
}) => {
  return (
    <motion.svg
      viewBox="0 0 420 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Bismillahirrahmanirrahim"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <text
        x="210"
        y="62"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: '"Amiri", "Traditional Arabic", "Scheherazade New", Georgia, serif',
          fontSize: '46px',
          fontWeight: 600,
          letterSpacing: '0.01em',
          direction: 'rtl',
        }}
      >
        بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
      </text>
      {/* Gold calligraphic flourish underline */}
      <motion.path
        d="M84 78 C145 86, 275 86, 336 76"
        stroke="#C8A054"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.75 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
      />
      <motion.path
        d="M168 85 C195 89, 225 89, 252 85"
        stroke="#C8A054"
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.55 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
      />
    </motion.svg>
  );
};
