import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

interface SideFloralClusterProps {
  side: 'left' | 'right';
  className?: string;
}

/**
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
        transition={{
          duration: 6.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: isRight ? 0.5 : 0,
        }}
      />
    </div>
  );
};

/**
 * Scroll-linked twin Calla Lily clusters emerging from both bottom-left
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
 * Symmetrical blooming Calla Lilies that spring out from both sides of the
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
