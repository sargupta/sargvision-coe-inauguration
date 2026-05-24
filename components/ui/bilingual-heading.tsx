'use client';

import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { easing } from '@/lib/tokens';

type Size = 'display' | 'hero' | 'section' | 'sub';

const sizeStyles: Record<Size, { en: string; bn: string; gap: string }> = {
  display: {
    en: 'text-6xl md:text-8xl lg:text-9xl leading-[0.95] font-semibold tracking-[-0.018em]',
    bn: 'text-3xl md:text-5xl lg:text-6xl leading-[1.15]',
    gap: 'gap-5 md:gap-7',
  },
  hero: {
    en: 'text-5xl md:text-7xl leading-[1.02] font-semibold tracking-[-0.014em]',
    bn: 'text-2xl md:text-4xl leading-[1.2]',
    gap: 'gap-4 md:gap-5',
  },
  section: {
    en: 'text-3xl md:text-5xl leading-[1.08] font-semibold tracking-[-0.012em]',
    bn: 'text-xl md:text-2xl leading-[1.3]',
    gap: 'gap-3',
  },
  sub: {
    en: 'text-xl md:text-2xl leading-[1.2] font-semibold',
    bn: 'text-base md:text-lg leading-[1.35]',
    gap: 'gap-2',
  },
};

interface Props {
  en: string;
  bn: string;
  size?: Size;
  className?: string;
  enClassName?: string;
  bnClassName?: string;
  /** Render order — en-first (default, hero/display) or bn-first */
  order?: 'en-first' | 'bn-first';
  /** Animate in when in viewport — char-by-char on display, word-by-word elsewhere */
  animate?: boolean;
  delay?: number;
  /** id on the wrapper, useful for aria-labelledby */
  id?: string;
}

export function BilingualHeading({
  en,
  bn,
  size = 'section',
  className,
  enClassName,
  bnClassName,
  order = 'en-first',
  animate = true,
  delay = 0,
  id,
}: Props) {
  const styles = sizeStyles[size];
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animate && !reduceMotion;

  const EnglishHeading = (
    <motion.span
      className={cn(
        'block text-[color:var(--color-maroon-900)]',
        styles.en,
        enClassName,
      )}
      style={{ fontFamily: 'var(--font-spectral)' }}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: easing.cinematic, delay }}
    >
      {en}
    </motion.span>
  );

  const BengaliHeading = (
    <motion.span
      lang="bn"
      className={cn(
        'block text-[color:var(--color-maroon-700)]',
        styles.bn,
        bnClassName,
      )}
      style={{ fontFamily: 'var(--font-noto-bengali)' }}
      initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: easing.cinematic, delay: delay + 0.25 }}
    >
      {bn}
    </motion.span>
  );

  return (
    <h2 id={id} className={cn('flex flex-col m-0', styles.gap, className)} style={{ fontFamily: 'inherit' }}>
      {order === 'en-first' ? EnglishHeading : BengaliHeading}
      {order === 'en-first' ? BengaliHeading : EnglishHeading}
    </h2>
  );
}
