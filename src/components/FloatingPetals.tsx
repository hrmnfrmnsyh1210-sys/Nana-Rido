import React from 'react';
import { motion } from 'motion/react';

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  swayX: number;
  rotateStart: number;
  rotateEnd: number;
  color: string;
  opacity: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 8, size: 15, duration: 14, delay: 0, swayX: 32, rotateStart: 0, rotateEnd: 240, color: '#9B4A70', opacity: 0.28 },
  { id: 2, leftPercent: 18, size: 11, duration: 17, delay: 2.5, swayX: -26, rotateStart: 40, rotateEnd: 310, color: '#C47498', opacity: 0.24 },
  { id: 3, leftPercent: 31, size: 16, duration: 15, delay: 5, swayX: 38, rotateStart: -20, rotateEnd: 200, color: '#6D1F45', opacity: 0.22 },
  { id: 4, leftPercent: 46, size: 12, duration: 19, delay: 1.2, swayX: -34, rotateStart: 80, rotateEnd: 340, color: '#DFB3C6', opacity: 0.35 },
  { id: 5, leftPercent: 60, size: 14, duration: 16, delay: 6.5, swayX: 28, rotateStart: 15, rotateEnd: 260, color: '#8E3862', opacity: 0.25 },
  { id: 6, leftPercent: 74, size: 13, duration: 18, delay: 3.4, swayX: -30, rotateStart: -45, rotateEnd: 220, color: '#C47498', opacity: 0.28 },
  { id: 7, leftPercent: 86, size: 15, duration: 13.5, delay: 7.8, swayX: 24, rotateStart: 30, rotateEnd: 290, color: '#6D1F45', opacity: 0.2 },
  { id: 8, leftPercent: 93, size: 11, duration: 20, delay: 4.2, swayX: -22, rotateStart: 60, rotateEnd: 320, color: '#DFB3C6', opacity: 0.3 },
];

export const FloatingPetals: React.FC<{ active?: boolean }> = ({ active = true }) => {
  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            position: 'absolute',
            left: `${petal.leftPercent}%`,
            top: '-32px',
            width: petal.size,
            height: petal.size * 1.3,
          }}
          initial={{ y: -40, x: 0, rotate: petal.rotateStart, opacity: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, petal.swayX, -petal.swayX * 0.6, petal.swayX * 0.4, 0],
            rotate: [petal.rotateStart, petal.rotateEnd],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 24 30" fill="none" className="w-full h-full">
            <path
              d="M12 2 C19 6, 22 16, 14 26 C10 29, 5 25, 4 18 C3 11, 7 5, 12 2 Z"
              fill={petal.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
