import React from 'react';

interface BismillahCalligraphyProps {
  className?: string;
}

export const BismillahCalligraphy: React.FC<BismillahCalligraphyProps> = ({
  className = 'w-64 sm:w-72 h-auto',
}) => {
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Bismillahirrahmanirrahim"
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
      {/* Subtle calligraphic flourish underline */}
      <path
        d="M84 78 C145 86, 275 86, 336 76"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M168 85 C195 89, 225 89, 252 85"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};
