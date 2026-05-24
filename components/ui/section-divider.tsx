'use client';

import { motion, useReducedMotion } from 'motion/react';
import { easing } from '@/lib/tokens';

interface Props {
  /** Optional label shown above the rule */
  label?: string;
  bn?: string;
  /** Numeric chapter index, eg "02" — when omitted, only the rule shows */
  index?: string;
  /** Variant — light section (default) or dark (maroon) */
  variant?: 'light' | 'dark';
}

export function SectionDivider({ label, bn, index, variant = 'light' }: Props) {
  const reduce = useReducedMotion();
  const color = variant === 'dark' ? 'var(--color-saffron-500)' : 'var(--color-saffron-900)';
  const bg = variant === 'dark' ? 'var(--color-maroon-900)' : 'var(--color-paper)';

  return (
    <div className="relative w-full overflow-hidden" style={{ background: bg }}>
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14 py-8 md:py-10 flex items-center gap-6">
        {index && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: easing.cinematic }}
            className="text-xs uppercase tracking-[0.28em]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600, color }}
          >
            {index}
          </motion.span>
        )}
        <motion.span
          aria-hidden
          className="block h-px flex-1 origin-left"
          style={{ background: color }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduce ? 0 : 1.4, ease: easing.cinematic }}
        />
        {label && (
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.0, ease: easing.cinematic, delay: 0.5 }}
            className="text-xs uppercase tracking-[0.22em] whitespace-nowrap"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, color }}
          >
            {label}
            {bn && (
              <span
                lang="bn"
                className="ml-3 normal-case tracking-normal"
                style={{ fontFamily: 'var(--font-noto-bengali)', opacity: 0.8 }}
              >
                {bn}
              </span>
            )}
          </motion.span>
        )}
      </div>
    </div>
  );
}
