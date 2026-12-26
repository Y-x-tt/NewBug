import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useMotionTier } from '../../hooks/useMotionTier';

export const ScrollProgressBar: React.FC = () => {
  const { isReduced } = useMotionTier();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (isReduced) return null;

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};
