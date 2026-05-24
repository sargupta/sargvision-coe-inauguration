'use client';

import { motion } from 'motion/react';
import { motionPreset } from '@/lib/motion-presets';

/**
 * Governance Strip — sits directly after the hero. The institutional
 * credibility markers a state-government or union-ministry reader checks
 * before reading anything else: who runs this, who advises, what's the
 * fiscal host, what's the legal entity, what's the methodology link.
 *
 * Placeholders flagged "[TBC]" until the advisory board confirms.
 */
export function GovernanceStrip() {
  return (
    <section
      id="governance"
      aria-label="Governance and accountability"
      className="relative w-full border-y border-[color:var(--color-ink-200)] bg-[color:var(--color-paper-100)]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14 py-10 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={motionPreset.cinematic}
          className="flex items-baseline gap-3 mb-7"
        >
          <span
            className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            Governance · Accountability
          </span>
          <span aria-hidden className="flex-1 h-px bg-[color:var(--color-ink-300)] mx-2" />
          <span
            lang="bn"
            className="text-xs text-[color:var(--color-maroon-700)]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            শাসন ও দায়বদ্ধতা
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-10 gap-y-6">
          <Block
            label="Founder · প্রতিষ্ঠাতা"
            primary="Abhishek Gupta"
            secondary="Sole signing authority for institutional commitments"
          />
          <Block
            label="Advisory Board · উপদেষ্টা মণ্ডল"
            primary="4 members"
            secondary={`To be confirmed at inauguration. Names announced under embargo to tier-one press.`}
          />
          <Block
            label="Fiscal Host · আর্থিক হোস্ট"
            primary="SARGVISION Intelligence Pvt. Ltd."
            secondary="CIN: U72200WB2026PTC[XXXXXX] · Kolkata"
          />
          <Block
            label="Accountability · দায়বদ্ধতা"
            primary="Eastern India AI Index"
            secondary={
              <>
                Pre-registered annual audit ·{' '}
                <a
                  href="#assembly"
                  className="text-[color:var(--color-saffron-900)] underline-offset-4 hover:underline"
                >
                  Editorial · Ethics · Third-Party Audit
                </a>
              </>
            }
          />
        </div>

        {/* Methodology link */}
        <div className="mt-8 pt-5 border-t border-[color:var(--color-ink-200)] flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <a
            href="/dpr/executive-summary.pdf"
            className="text-[12px] uppercase tracking-[0.18em] text-[color:var(--color-maroon-900)] hover:text-[color:var(--color-saffron-900)] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            → Read the Detailed Project Report
          </a>
          <a
            href="/dpr/executive-summary.pdf#page=3"
            className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] hover:text-[color:var(--color-maroon-900)] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
          >
            Methodology
          </a>
          <a
            href="#assembly"
            className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] hover:text-[color:var(--color-maroon-900)] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
          >
            Institutional Architecture
          </a>
          <a
            href="mailto:office@sargvision.ai"
            className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] hover:text-[color:var(--color-maroon-900)] transition-colors ml-auto"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
          >
            office@sargvision.ai
          </a>
        </div>
      </div>
    </section>
  );
}

interface BlockProps {
  label: string;
  primary: string;
  secondary: React.ReactNode;
}

function Block({ label, primary, secondary }: BlockProps) {
  return (
    <div className="flex flex-col">
      <div
        className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-ink-600)] mb-1.5"
        style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
      >
        {label}
      </div>
      <div
        className="text-lg text-[color:var(--color-maroon-900)] leading-[1.2]"
        style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}
      >
        {primary}
      </div>
      <div
        className="mt-1.5 text-[13px] leading-[1.4] text-[color:var(--color-ink-600)]"
        style={{ fontFamily: 'var(--font-source-serif)' }}
      >
        {secondary}
      </div>
    </div>
  );
}
