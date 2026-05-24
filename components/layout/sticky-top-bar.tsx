'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Download } from 'lucide-react';

/**
 * Sticky top bar — emerges once the hero scrolls past.
 * Carries: institutional mark + Executive Summary download + RSVP link.
 * The Executive Summary (12pp · ~1MB) is the primary artifact for the
 * institutional reader; the full DPR (190pp · 14MB) stays in Press Kit.
 */
export function StickyTopBar() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Emerges after the hero begins to leave the viewport
  const opacity = useTransform(scrollY, [600, 800], [0, 1]);
  const y       = useTransform(scrollY, [600, 800], [-12, 0]);
  const pointer = useTransform(scrollY, [600, 800], ['none', 'auto']);

  return (
    <motion.div
      role="navigation"
      aria-label="Sticky utility bar"
      style={{
        opacity: reduce ? 1 : opacity,
        y: reduce ? 0 : y,
        pointerEvents: reduce ? 'auto' : (pointer as never),
      }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-[color:var(--color-ink-200)] bg-[color:var(--color-paper)]/92 backdrop-blur-[6px]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14 py-2.5 flex items-baseline justify-between gap-6">
        {/* Institutional mark */}
        <a href="#main" className="flex items-baseline gap-2 group">
          <span
            className="text-sm font-semibold text-[color:var(--color-maroon-900)] tracking-[0.04em]"
            style={{ fontFamily: 'var(--font-spectral)' }}
          >
            SARGVISION
          </span>
          <span
            className="hidden md:inline text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            · Centre of Excellence
          </span>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <a
            href="#programme"
            className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] hover:text-[color:var(--color-maroon-900)] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
          >
            Programme
          </a>
          <a
            href="#rsvp"
            className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] hover:text-[color:var(--color-maroon-900)] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
          >
            RSVP
          </a>

          {/* Primary artefact — the institutional reader's destination */}
          <a
            href="/dpr/executive-summary.pdf"
            download
            aria-label="Download Detailed Project Report Executive Summary, 21 pages, PDF"
            className="group inline-flex items-center gap-2 border border-[color:var(--color-maroon-900)] bg-[color:var(--color-maroon-900)] hover:bg-[color:var(--color-saffron-900)] hover:border-[color:var(--color-saffron-900)] text-[color:var(--color-paper)] px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            <Download className="w-3.5 h-3.5" aria-hidden />
            <span>DPR · Exec Summary · 21pp</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
