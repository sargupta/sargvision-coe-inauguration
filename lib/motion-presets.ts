import type { Transition } from 'motion/react';

/**
 * Motion presets — tuned to Emil Kowalski's craft principles
 *  · `snap` covers all UI feedback (hover, focus, button press) under 300ms
 *  · `cinematic` is Apple's signature 600-900ms band — section reveals
 *  · `silk` updated to out-quart [0.32, 0.72, 0, 1] — asymmetric entrance
 *  · `ceremonial` reserved for hero/seal/foundation moments (≥1.4s)
 *  · `microSpring` for hover-lift on cards and CTAs
 */
export const motionPreset = {
  snap:       { duration: 0.18, ease: [0.4, 0, 0.2, 1] } as Transition,
  snappy:     { type: 'spring', stiffness: 400, damping: 24, mass: 0.8 } as Transition,
  microSpring:{ type: 'spring', stiffness: 500, damping: 30, mass: 0.5 } as Transition,
  gentle:     { type: 'spring', stiffness: 120, damping: 18, mass: 1 } as Transition,
  cinematic:  { duration: 0.7,  ease: [0.22, 1, 0.36, 1] } as Transition,
  silk:       { duration: 0.9,  ease: [0.32, 0.72, 0, 1] } as Transition,
  ceremonial: { duration: 1.4,  ease: [0.22, 1, 0.36, 1] } as Transition,
};

export const stagger = { chars: 0.014, words: 0.05, cards: 0.10 };
export const viewport = { once: true, amount: 0.25 } as const;
