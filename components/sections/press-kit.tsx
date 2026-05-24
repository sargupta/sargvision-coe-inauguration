'use client';

import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { WaxSealReveal } from '@/components/ui/wax-seal-reveal';
import { FileText, Image as ImageIcon, Quote, Users, Download } from 'lucide-react';

const ASSETS = [
  {
    icon: FileText,
    en: 'Detailed Project Report v1.0',
    bn: 'বিস্তারিত প্রকল্প প্রতিবেদন',
    body: 'The full 190-page bilingual institutional DPR. Twelve chapters, thirteen annexures, every claim sourced.',
    cta: 'Download PDF · 14 MB',
    href: '/press/DPR-v1.0.pdf',
  },
  {
    icon: ImageIcon,
    en: 'Identity assets',
    bn: 'পরিচয়-সম্পদ',
    body: 'Bengal Civic palette, typography specification, wordmark, and chapter-opener illustrations in their fixed form.',
    cta: 'Download archive · ZIP',
    href: '/press/bengal-civic-identity.zip',
  },
  {
    icon: Quote,
    en: 'Press release',
    bn: 'সংবাদ-বিজ্ঞপ্তি',
    body: 'Bilingual launch-day release. Three hundred words. One pull-quote from the Founder. The press contact and the DPR download address.',
    cta: 'Download · EN + BN',
    href: '/press/press-release.pdf',
  },
  {
    icon: Users,
    en: 'Founder & institutional fact sheet',
    bn: 'প্রতিষ্ঠাতা ও প্রাতিষ্ঠানিক তথ্য',
    body: 'Founder biography (short and long), institutional fact sheet, the three mandates, the five-year commitments table, contact addresses.',
    cta: 'Download · PDF',
    href: '/press/fact-sheet.pdf',
  },
];

export function PressKit() {
  return (
    <section
      id="press"
      className="relative w-full bg-[color:var(--color-paper-100)] py-20 md:py-28"
      aria-labelledby="press-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">Press Kit · DPR · সংবাদ-সামগ্রী</div>

        <BilingualHeading
          id="press-heading"
          en="The institutional record, in your hands."
          bn="প্রাতিষ্ঠানিক নথি, আপনার হাতে।"
          size="section"
          className="max-w-[26ch]"
        />

        <p
          className="mt-10 max-w-[58ch] text-lg leading-[1.6] text-[color:var(--color-ink-600)] italic"
          style={{ fontFamily: 'var(--font-spectral)' }}
        >
          Every public claim the Centre makes is traceable to the documents below. Tier-one press
          receive the Detailed Project Report under embargo seventy-two hours before launch. The press
          desk is available at press@sargvision.ai.
        </p>

        {/* Ceremonial wax seal reveal — the DPR's institutional moment of release */}
        <div className="mt-16 md:mt-20">
          <WaxSealReveal
            href="/press/DPR-v1.0.pdf"
            fileLabel="Detailed Project Report v1.0"
            fileMeta="189 pages · 16 MB · PDF · bilingual"
          />
        </div>

        <div className="mt-20 grid md:grid-cols-2 gap-8 lg:gap-10">
          {ASSETS.map((a) => {
            const Icon = a.icon;
            return (
              <article
                key={a.en}
                className="group flex flex-col border border-[color:var(--color-ink-200)] hover:border-[color:var(--color-saffron-700)] transition-colors bg-[color:var(--color-paper)] p-8 md:p-10"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 border border-[color:var(--color-saffron-700)] text-[color:var(--color-saffron-900)]">
                  <Icon strokeWidth={1.4} className="w-5 h-5" aria-hidden />
                </span>
                <h3
                  className="mt-6 text-2xl md:text-3xl font-semibold text-[color:var(--color-maroon-900)] leading-tight m-0"
                  style={{ fontFamily: 'var(--font-spectral)' }}
                >
                  {a.en}
                </h3>
                <p
                  lang="bn"
                  className="mt-1 text-base text-[color:var(--color-maroon-700)]"
                  style={{ fontFamily: 'var(--font-noto-bengali)' }}
                >
                  {a.bn}
                </p>
                <p
                  className="mt-4 text-base leading-[1.6] text-[color:var(--color-ink-900)] flex-1"
                  style={{ fontFamily: 'var(--font-source-serif)' }}
                >
                  {a.body}
                </p>
                <a
                  href={a.href}
                  className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-[0.16em] text-[color:var(--color-saffron-900)] hover:text-[color:var(--color-maroon-900)] transition-colors"
                  style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
                >
                  <Download strokeWidth={1.6} className="w-4 h-4" aria-hidden />
                  {a.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
