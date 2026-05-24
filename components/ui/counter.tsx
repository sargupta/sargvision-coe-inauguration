'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface Props {
  to: number;
  /** Display formatter — e.g. (n) => n.toLocaleString('en-IN') */
  format?: (n: number) => string;
  /** Duration in ms */
  duration?: number;
  /** Suffix after the number (e.g. '+', 'k', '%', ' lakh') */
  suffix?: string;
  /** Prefix before the number (e.g. '₹') */
  prefix?: string;
  className?: string;
  style?: React.CSSProperties;
}

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function Counter({
  to,
  format = (n) => Math.round(n).toLocaleString('en-IN'),
  duration = 1800,
  suffix = '',
  prefix = '',
  className,
  style,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) { setValue(to); return; }
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(easeOutExpo(t) * to);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={style}
      aria-label={`${prefix}${to}${suffix}`}
    >
      {prefix}
      {format(value)}
      {suffix}
    </motion.span>
  );
}
