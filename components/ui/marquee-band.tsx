'use client';

import { motion, useReducedMotion } from 'motion/react';

const ITEMS = [
  { en: '27 crore Bengali speakers',         bn: '২৭ কোটি বাঙালি ভাষাভাষী' },
  { en: '5th most-spoken language',          bn: 'বিশ্বের পঞ্চম ভাষা' },
  { en: '35 crore Eastern Indians',          bn: '৩৫ কোটি পূর্ব ভারতীয়' },
  { en: '0 dedicated AI Centres today',      bn: 'বর্তমানে ০ AI কেন্দ্র' },
  { en: 'Siliguri · the chicken-neck',       bn: 'শিলিগুড়ি · সংকীর্ণ করিডর' },
  { en: '25 lakh AI-literate by Year 5',     bn: '৫ বছরে ২৫ লক্ষ AI-সাক্ষর' },
  { en: '75,000+ AI jobs catalysed',         bn: '৭৫,০০০+ নতুন কর্মসংস্থান' },
  { en: '11 open Bengali datasets',          bn: '১১টি উন্মুক্ত বাংলা ডেটাসেট' },
  { en: '4 open Bengali model families',     bn: '৪টি বাংলা মডেল পরিবার' },
  { en: '12 districts with active presence', bn: '১২টি জেলায় উপস্থিতি' },
];

export function MarqueeBand() {
  const reduce = useReducedMotion();
  // Duplicate set so the loop seams invisibly
  const seq = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Institutional headline statistics, scrolling"
      className="relative w-full bg-[color:var(--color-maroon-900)] text-[color:var(--color-paper)] overflow-hidden"
      style={{ borderTop: '1px solid var(--color-saffron-900)', borderBottom: '1px solid var(--color-saffron-900)' }}
    >
      <div className="py-5 md:py-6 flex items-center">
        <motion.div
          className="flex shrink-0 gap-12 md:gap-16 whitespace-nowrap pl-12"
          animate={reduce ? undefined : { x: ['0%', '-33.333%'] }}
          transition={reduce ? undefined : { duration: 90, ease: 'linear', repeat: Infinity }}
        >
          {seq.map((item, i) => (
            <span key={i} className="inline-flex items-baseline gap-3">
              <span
                className="text-base md:text-lg text-[color:var(--color-paper)]"
                style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
              >
                {item.en}
              </span>
              <span
                lang="bn"
                className="text-sm md:text-base text-[color:var(--color-saffron-500)]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                {item.bn}
              </span>
              <span
                aria-hidden
                className="text-[color:var(--color-saffron-700)] text-2xl leading-none pl-6"
                style={{ fontFamily: 'var(--font-spectral)' }}
              >
                ✦
              </span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Edge fades for cinematic look */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-32"
        style={{ background: 'linear-gradient(to right, var(--color-maroon-900) 0%, transparent 100%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-32"
        style={{ background: 'linear-gradient(to left, var(--color-maroon-900) 0%, transparent 100%)' }}
      />
    </div>
  );
}
