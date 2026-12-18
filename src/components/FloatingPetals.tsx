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
  kind: 'petal' | 'sparkle';
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 7, size: 14, duration: 15, delay: 0, swayX: 26, rotateStart: 0, rotateEnd: 240, color: '#8A1C3A', opacity: 0.34, kind: 'petal' },
  { id: 2, leftPercent: 18, size: 7, duration: 13, delay: 1.8, swayX: -18, rotateStart: 0, rotateEnd: 180, color: '#EBD399', opacity: 0.55, kind: 'sparkle' },
  { id: 3, leftPercent: 30, size: 15, duration: 17, delay: 4.5, swayX: 30, rotateStart: -20, rotateEnd: 210, color: '#610E25', opacity: 0.28, kind: 'petal' },
  { id: 4, leftPercent: 44, size: 6, duration: 14, delay: 0.8, swayX: -22, rotateStart: 20, rotateEnd: 260, color: '#D4AF6A', opacity: 0.5, kind: 'sparkle' },
  { id: 5, leftPercent: 57, size: 13, duration: 16, delay: 6.0, swayX: 24, rotateStart: 15, rotateEnd: 260, color: '#A52A4A', opacity: 0.3, kind: 'petal' },
  { id: 6, leftPercent: 70, size: 8, duration: 12, delay: 3.1, swayX: -20, rotateStart: -30, rotateEnd: 200, color: '#F3E1B6', opacity: 0.6, kind: 'sparkle' },
  { id: 7, leftPercent: 83, size: 14, duration: 14.5, delay: 7.2, swayX: 22, rotateStart: 30, rotateEnd: 290, color: '#6D112A', opacity: 0.28, kind: 'petal' },
  { id: 8, leftPercent: 92, size: 6, duration: 15, delay: 2.6, swayX: -18, rotateStart: 45, rotateEnd: 310, color: '#DEC07C', opacity: 0.5, kind: 'sparkle' },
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
            height: petal.kind === 'petal' ? petal.size * 1.3 : petal.size,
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
          {petal.kind === 'petal' ? (
            <svg viewBox="0 0 24 30" fill="none" className="w-full h-full">
              <path
                d="M12 2 C19 6, 22 16, 14 26 C10 29, 5 25, 4 18 C3 11, 7 5, 12 2 Z"
                fill={petal.color}
              />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
              <path
                d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z"
                fill={petal.color}
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};
