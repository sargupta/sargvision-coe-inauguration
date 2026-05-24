'use client';

import { motion } from 'motion/react';
import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { HeroNumeral } from '@/components/ui/visual-companions';
import { Counter } from '@/components/ui/counter';
import { easing } from '@/lib/tokens';

const MANDATES = [
  {
    label: 'I',
    en: 'AI for Every Citizen',
    bn: 'প্রতি নাগরিকের জন্য কৃত্রিম বুদ্ধিমত্তা',
    body:
      'Foundational AI courses for citizens, schoolteachers, college professors, and small-business owners — delivered in Bengali, in the districts. Industry-ready tracks for students and graduates covering generative AI, retrieval-augmented generation, AI agents, and Model Context Protocol systems. This mandate is what makes the region AI-capable at population scale rather than merely AI-employed at the margins.',
  },
  {
    label: 'II',
    en: 'Industry Modernisation',
    bn: 'শিল্পের আধুনিকীকরণ',
    body:
      'Direct engagement with regional industry — tea, jute, agriculture, MSMEs, healthcare, financial services, logistics — through proofs of concept, co-built production AI deployments, and operational modernisation. Localised AI built by local talent, embedded in the businesses that actually employ Bengal.',
  },
  {
    label: 'III',
    en: 'Outcome-Linked Discipline',
    bn: 'ফলাফল-নির্ভর শৃঙ্খলা',
    body:
      'Third-party audits of placement outcomes and proof-of-concept ship rates. Trainer compensation tied to placement rate. Industry work measured on shipped systems, not white papers. A public dashboard. If results lag, the Centre does not scale — it diagnoses and fixes.',
  },
];

const COMMITMENTS: { n: number; suffix?: string; en: string; bn: string }[] = [
  { n: 25,    suffix: ' lakh', en: 'Citizens made AI-literate through Centre programmes', bn: 'AI-সাক্ষর নাগরিক' },
  { n: 75000, suffix: '+',     en: 'New AI job opportunities catalysed', bn: 'নতুন AI কর্মসংস্থান' },
  { n: 12,                     en: 'Districts with active Centre presence', bn: 'জেলায় উপস্থিতি', suffix: '' },
  { n: 11,                     en: 'Open Bengali datasets released, cumulative', bn: 'উন্মুক্ত বাংলা ডেটাসেট', suffix: '' },
  { n: 4,                      en: 'Open Bengali model families — LLM v1, v2; HealthBangla; GovBangla; AgriBangla', bn: 'বাংলা মডেল পরিবার', suffix: '' },
  { n: 120,                    en: 'Peer-reviewed publications', bn: 'পিয়ার-রিভিউড প্রকাশনা', suffix: '' },
  { n: 25,                     en: 'Industry MoUs signed', bn: 'শিল্প-এমওইউ', suffix: '' },
  { n: 2500,                   en: 'MSMEs with operational deployment of a Centre-built tool', bn: 'এমএসএমই-তে স্থাপনা', suffix: '' },
  { n: 35,    suffix: '%',     en: 'Earned-revenue share of budget by Year 5 — self-sustainability', bn: 'আত্ম-নির্ভরতা' },
];

export function WhatInaugurated() {
  return (
    <section
      id="what-inaugurated"
      className="relative w-full bg-[color:var(--color-paper)] py-20 md:py-28"
      aria-labelledby="what-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">What is being inaugurated · কী উদ্বোধিত হচ্ছে</div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-start">
          <BilingualHeading
            id="what-heading"
            en="An institution, a vision, three mandates, nine commitments."
            bn="একটি প্রতিষ্ঠান, একটি দৃষ্টিভঙ্গি, তিনটি লক্ষ্য, নয়টি অঙ্গীকার।"
            size="section"
            className="max-w-[26ch]"
          />
          <HeroNumeral
            value="27"
            unit="crore"
            caption="Bengali speakers worldwide — the world's fifth-most-spoken language. No production-grade foundation model in deployment."
            captionBn="বিশ্বের পঞ্চম সর্বাধিক কথিত ভাষার ২৭ কোটি বক্তা।"
          />
        </div>

        {/* Vision block */}
        <div className="mt-14 md:mt-20 grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <span
              className="kicker"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Vision · দৃষ্টিভঙ্গি
            </span>
          </div>
          <div>
            <p
              className="text-2xl md:text-[1.875rem] leading-[1.4] text-[color:var(--color-maroon-900)] italic"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              To transform Eastern India's educational and technological landscape through the strategic
              integration of artificial intelligence — and to become the institutional anchor of the AI
              economy of the world's fifth-most-spoken language. Sited deliberately in Siliguri, at the only
              connectivity corridor for India's North-East and the BBIN sub-regional gateway, the Centre
              serves a population of over three crore across West Bengal, Bihar, Jharkhand, Odisha, Assam,
              Sikkim, and the wider Northeast.
            </p>
          </div>
        </div>

        <hr className="rule-saffron my-16 md:my-20" />

        {/* Mandates — magazine spread, NOT 3-up card grid */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <span
              className="kicker"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Mission · The Three Mandates · তিনটি লক্ষ্য
            </span>
          </div>
          <ol className="space-y-20">
            {MANDATES.map((m, i) => (
              <motion.li
                key={m.label}
                className="grid grid-cols-[auto_1fr] gap-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease: easing.cinematic, delay: i * 0.08 }}
              >
                <span
                  className="text-6xl md:text-7xl text-[color:var(--color-saffron-900)] leading-none"
                  style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
                >
                  {m.label}
                </span>
                <div>
                  <h3
                    className="text-3xl md:text-4xl font-semibold text-[color:var(--color-maroon-900)] leading-tight m-0"
                    style={{ fontFamily: 'var(--font-spectral)' }}
                  >
                    {m.en}
                  </h3>
                  <p
                    lang="bn"
                    className="mt-2 text-lg md:text-xl text-[color:var(--color-maroon-700)]"
                    style={{ fontFamily: 'var(--font-noto-bengali)' }}
                  >
                    {m.bn}
                  </p>
                  <p
                    className="mt-5 text-lg leading-[1.65] text-[color:var(--color-ink-900)] max-w-[62ch]"
                    style={{ fontFamily: 'var(--font-source-serif)' }}
                  >
                    {m.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <hr className="rule-saffron my-16 md:my-20" />

        {/* Commitments — editorial table with hero numerals */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <span
              className="kicker"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Five-Year Commitments · পঞ্চবার্ষিক অঙ্গীকার
            </span>
            <p
              className="mt-4 text-base text-[color:var(--color-ink-600)] italic max-w-[36ch]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              The institutional contract for FY 2026-27 → FY 2030-31. These are the floor, not the ceiling.
            </p>
          </div>
          <dl className="divide-y divide-[color:var(--color-ink-200)] border-y border-[color:var(--color-ink-200)]">
            {COMMITMENTS.map((c, i) => (
              <motion.div
                key={c.en}
                className="grid grid-cols-[140px_1fr] md:grid-cols-[180px_1fr] gap-6 py-7 items-baseline"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: easing.cinematic, delay: i * 0.04 }}
              >
                <dt
                  className="text-3xl md:text-4xl text-[color:var(--color-maroon-900)] tabular-nums"
                  style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600, fontVariantNumeric: 'lining-nums tabular-nums' }}
                >
                  <Counter to={c.n} suffix={c.suffix ?? ''} duration={1600} />
                </dt>
                <dd className="m-0">
                  <p className="text-lg leading-[1.5] text-[color:var(--color-ink-900)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
                    {c.en}
                  </p>
                  <p
                    lang="bn"
                    className="mt-1 text-sm text-[color:var(--color-maroon-700)]"
                    style={{ fontFamily: 'var(--font-noto-bengali)' }}
                  >
                    {c.bn}
                  </p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
