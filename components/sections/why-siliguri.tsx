'use client';

import { motion } from 'motion/react';
import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { BbinCorridor } from '@/components/ui/bbin-corridor';
import { PullQuoteFrame } from '@/components/ui/visual-companions';
import { easing } from '@/lib/tokens';

const CLAIMS = [
  {
    n: '01',
    en: 'Three-border catchment',
    bn: 'তিন-সীমান্ত পরিধি',
    body: 'Siliguri sits at the tri-border with Nepal, Bhutan, and Bangladesh — a three-crore-person catchment that no other Indian city of its size serves.',
  },
  {
    n: '02',
    en: 'The only corridor to the North-East',
    bn: 'উত্তর-পূর্বের একমাত্র করিডর',
    body: 'The Siliguri "chicken neck" is the sole land connectivity between mainland India and its four-crore-strong North-Eastern states. The institution that anchors here serves both at once.',
  },
  {
    n: '03',
    en: 'An expanding international airport',
    bn: 'একটি প্রসারিত আন্তর্জাতিক বিমানবন্দর',
    body: 'Bagdogra. Office costs three to four times lower than Bangalore. A mature university and engineering-college base — University of North Bengal, JGEC Jalpaiguri — ready to anchor partnerships from Day 1.',
  },
];

export function WhySiliguri() {
  return (
    <section
      id="why-siliguri"
      className="relative w-full bg-[color:var(--color-paper-100)] py-20 md:py-28"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">Why Siliguri · কেন শিলিগুড়ি</div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
          <div>
            <BilingualHeading
              id="why-heading"
              en="The location is not arbitrary."
              bn="স্থান নির্বাচন অনিচ্ছাকৃত নয়।"
              size="section"
              className="max-w-[24ch]"
            />

            <p
              className="mt-10 max-w-[60ch] text-xl leading-[1.55] text-[color:var(--color-ink-600)] italic"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              Siliguri is the single non-arbitrary site for a Centre of this kind in Eastern India.
              The geographic argument is set out below — and drawn, datum by datum, on the map.
            </p>
          </div>

          <PullQuoteFrame
            en="The question is no longer whether Bengali AI will be built. The question is whether it will be built in Siliguri or in Dhaka."
            bn="প্রশ্ন আর এই নয় যে বাংলা AI তৈরি হবে কি না। প্রশ্ন হলো এটি শিলিগুড়িতে তৈরি হবে, না কি ঢাকায়।"
            attribution="DPR v1.0 · §1.1 The Capability Trap"
          />
        </div>

        <div className="mt-14 md:mt-20 grid lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-20 items-start">
          {/* Left — three claims */}
          <ol className="space-y-12">
            {CLAIMS.map((c, i) => (
              <motion.li
                key={c.n}
                className="grid grid-cols-[auto_1fr] gap-6 border-t border-[color:var(--color-ink-200)] pt-8"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: easing.cinematic, delay: i * 0.08 }}
              >
                <span
                  className="text-sm tracking-[0.18em] text-[color:var(--color-saffron-900)]"
                  style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
                >
                  {c.n}
                </span>
                <div>
                  <h3
                    className="text-2xl md:text-3xl font-semibold text-[color:var(--color-maroon-900)] leading-tight m-0"
                    style={{ fontFamily: 'var(--font-spectral)' }}
                  >
                    {c.en}
                  </h3>
                  <p
                    lang="bn"
                    className="mt-2 text-base md:text-lg text-[color:var(--color-maroon-700)]"
                    style={{ fontFamily: 'var(--font-noto-bengali)' }}
                  >
                    {c.bn}
                  </p>
                  <p
                    className="mt-4 text-lg leading-[1.6] text-[color:var(--color-ink-900)] max-w-[58ch]"
                    style={{ fontFamily: 'var(--font-source-serif)' }}
                  >
                    {c.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Right — corridor diagram */}
          <div className="lg:sticky lg:top-32">
            <BbinCorridor />
            <p
              className="mt-6 text-sm text-[color:var(--color-ink-600)] italic max-w-[44ch]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              The BBIN corridor, drawn schematically. Siliguri marked. Country boundaries are
              indicative; this is a geographic argument, not a political map.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
