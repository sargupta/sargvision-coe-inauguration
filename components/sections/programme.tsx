'use client';

import { motion } from 'motion/react';
import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { DayArc } from '@/components/ui/visual-companions';
import { easing } from '@/lib/tokens';

interface Session {
  time: string;
  en: string;
  bn: string;
  who?: string;
  body?: string;
}

const PROGRAMME: Session[] = [
  {
    time: '09:00',
    en: 'Doors open · Registration · Tea',
    bn: 'দরজা খোলা · নিবন্ধন · চা',
    body: 'Guests received at the Centre forecourt. Press accreditation desk operates in parallel.',
  },
  {
    time: '10:00',
    en: 'Foundation Stone · Bilingual Address by the Founder',
    bn: 'ভিত্তিপ্রস্তর · প্রতিষ্ঠাতার দ্বিভাষিক ভাষণ',
    who: 'Abhishek Gupta · Founder',
    body: 'The Centre is opened. The Detailed Project Report is released to the public. The five-year commitments are read into the record in English and in Bangla.',
  },
  {
    time: '10:45',
    en: 'Reading of the Open Asset Commitment Ladder',
    bn: 'উন্মুক্ত সম্পদ অঙ্গীকার পাঠ',
    body: 'The eleven open dataset releases and four open Bengali model families committed across five years, named in sequence.',
  },
  {
    time: '11:30',
    en: 'Session I — The Bengali-Language AI Frontier',
    bn: 'অধিবেশন এক — বাংলা ভাষার AI সীমান্ত',
    who: 'Speakers to be confirmed',
    body: 'Foundation-model researchers, language technologists, and academic partners on the institutional architecture for the world\'s fifth-most-spoken language.',
  },
  {
    time: '13:00',
    en: 'Lunch · Field Demonstrations',
    bn: 'মধ্যাহ্নভোজ · মাঠ-প্রদর্শনী',
    body: 'Demonstrations of early Centre artefacts — the Bengali ASR pilot, AgriBangla crop-prediction prototypes, the BanglaBench evaluation suite.',
  },
  {
    time: '14:30',
    en: 'Session II — Industry Modernisation in Eastern India',
    bn: 'অধিবেশন দুই — পূর্ব ভারতের শিল্প-আধুনিকীকরণ',
    who: 'Speakers to be confirmed',
    body: 'Tea, jute, MSMEs, healthcare, logistics. Co-built production AI deployments — what works, what does not, what the Centre commits to ship.',
  },
  {
    time: '16:00',
    en: 'Session III — A National Architecture, A Regional Contribution',
    bn: 'অধিবেশন তিন — জাতীয় স্থাপত্য, আঞ্চলিক অবদান',
    who: 'Speakers to be confirmed',
    body: 'The Centre\'s contribution to the IndiaAI Mission, NEP 2020, the WB IT & ITeS Policy, and the Banglar Shiksha portal — read as contribution, not as application.',
  },
  {
    time: '17:30',
    en: 'Closing · The Eastern India AI Index, Pre-Registered',
    bn: 'সমাপনী · পূর্ব ভারত AI সূচক, পূর্ব-নিবন্ধিত',
    body: 'The first edition of the Centre\'s annual public-accountability instrument is pre-registered. Tea.',
  },
];

export function Programme() {
  return (
    <section
      id="programme"
      className="relative w-full bg-[color:var(--color-paper-100)] py-20 md:py-28"
      aria-labelledby="programme-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">Programme of the Day · দিনের কার্যক্রম</div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          <div>
            <BilingualHeading
              id="programme-heading"
              en="Eight hours. Five sessions. One foundation stone."
              bn="আট ঘণ্টা। পাঁচটি অধিবেশন। একটি ভিত্তিপ্রস্তর।"
              size="section"
              className="max-w-[24ch]"
            />

            <p
              className="mt-10 max-w-[60ch] text-xl leading-[1.55] text-[color:var(--color-ink-600)] italic"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              The schedule below is institutional, not ceremonial. There are no speeches to applaud. The
              Centre opens, the Detailed Project Report is released, three sessions of public conversation
              follow, the annual accountability instrument is pre-registered.
            </p>
          </div>

          <DayArc />
        </div>

        {/* Timetable */}
        <ol className="mt-14 md:mt-20 border-t border-[color:var(--color-ink-200)]">
          {PROGRAMME.map((s, i) => (
            <motion.li
              key={s.time}
              className="grid grid-cols-[90px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-12 py-10 border-b border-[color:var(--color-ink-200)]"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.0, ease: easing.cinematic, delay: Math.min(i * 0.04, 0.25) }}
            >
              <div className="pt-1">
                <div
                  className="text-2xl md:text-3xl tabular-nums text-[color:var(--color-maroon-900)] leading-none"
                  style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600, fontVariantNumeric: 'lining-nums tabular-nums' }}
                >
                  {s.time}
                </div>
                <div
                  className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-ink-400)]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  IST
                </div>
              </div>
              <div>
                <h3
                  className="text-xl md:text-2xl font-semibold text-[color:var(--color-maroon-900)] leading-tight m-0"
                  style={{ fontFamily: 'var(--font-spectral)' }}
                >
                  {s.en}
                </h3>
                <p
                  lang="bn"
                  className="mt-1 text-base md:text-lg text-[color:var(--color-maroon-700)]"
                  style={{ fontFamily: 'var(--font-noto-bengali)' }}
                >
                  {s.bn}
                </p>
                {s.who && (
                  <p
                    className="mt-3 text-sm uppercase tracking-[0.16em] text-[color:var(--color-saffron-900)]"
                    style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
                  >
                    {s.who}
                  </p>
                )}
                {s.body && (
                  <p
                    className="mt-3 text-base md:text-lg leading-[1.6] text-[color:var(--color-ink-600)] max-w-[64ch]"
                    style={{ fontFamily: 'var(--font-source-serif)' }}
                  >
                    {s.body}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
        <p
          className="mt-10 text-sm italic text-[color:var(--color-ink-600)]"
          style={{ fontFamily: 'var(--font-spectral)' }}
        >
          The session-speaker list is finalised by the first week of June and updated here as
          confirmations arrive.
        </p>
      </div>
    </section>
  );
}
