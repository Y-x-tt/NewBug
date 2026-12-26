import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionTier } from '../../hooks/useMotionTier';

export const CursorSpotlight: React.FC = () => {
  const { isDesktopRich } = useMotionTier();
  const [active, setActive] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!isDesktopRich) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!active) setActive(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isDesktopRich, active, rawX, rawY]);

  if (!isDesktopRich) return null;

  return (
    <div className="cursor-spotlight-wrap" aria-hidden="true">
      <motion.div
        className="cursor-spotlight"
        style={{ x, y, opacity: active ? 1 : 0 }}
      />
    </div>
  );
};
