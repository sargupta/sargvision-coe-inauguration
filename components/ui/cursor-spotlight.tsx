'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export function CursorSpotlight() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 80, damping: 28, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 80, damping: 28, mass: 0.7 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    // Only enable on devices with a fine pointer (mouse). Touch devices skip it.
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [x, y, reduce]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-30 mix-blend-multiply"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
        width: 480,
        height: 480,
        background:
          'radial-gradient(circle, rgba(232,119,34,0.18) 0%, rgba(232,119,34,0.06) 35%, transparent 70%)',
      }}
    />
  );
}
