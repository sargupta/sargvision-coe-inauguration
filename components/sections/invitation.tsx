'use client';

import { motion } from 'motion/react';
import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { LetterCard } from '@/components/ui/visual-companions';
import { easing } from '@/lib/tokens';

export function Invitation() {
  return (
    <section
      id="invitation"
      className="relative w-full bg-[color:var(--color-paper)] py-20 md:py-28"
      aria-labelledby="invitation-heading"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">Invitation · নিমন্ত্রণ</div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
          {/* Left — heading + companion seal card */}
          <div className="lg:sticky lg:top-32 space-y-12">
            <div>
              <BilingualHeading
                id="invitation-heading"
                en="A letter, addressed to the public."
                bn="জনসমক্ষে একটি চিঠি।"
                size="section"
              />
              <hr className="rule-saffron w-16 mt-8" />
              <p
                className="mt-8 text-sm uppercase tracking-[0.2em] text-[color:var(--color-ink-600)]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                From the Founder's Office<br />SARGVISION Intelligence Pvt. Ltd.
              </p>
            </div>
            <div className="hidden lg:block">
              <LetterCard />
            </div>
          </div>

          {/* Right — the letter, editorial long-form */}
          <article className="prose-block">
            {/* TL;DR card — bilingual institutional ask, for the reader with 30 seconds */}
            <motion.div
              className="mb-12 border border-[color:var(--color-ink-200)] bg-[color:var(--color-paper-100)] p-6 md:p-7 relative"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: easing.cinematic }}
            >
              <div aria-hidden className="absolute top-0 left-0 w-14 h-0.5 bg-[color:var(--color-saffron-700)]" />
              <div
                className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-900)] mb-3"
                style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
              >
                In thirty seconds · ৩০ সেকেন্ডে
              </div>
              <p
                className="text-lg md:text-xl leading-[1.45] text-[color:var(--color-maroon-900)]"
                style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
              >
                On 21 June 2026 we found India's first Bengali-language AI Centre of Excellence in
                Siliguri. We are inviting the Government of your state, your ministry, your institution
                to participate as a founding partner — or simply to be present on the day.
              </p>
              <p
                lang="bn"
                className="mt-4 text-base leading-[1.55] text-[color:var(--color-maroon-700)]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                ২১ জুন ২০২৬-এ আমরা শিলিগুড়িতে ভারতের প্রথম বাংলা-ভাষাভিত্তিক AI উৎকর্ষ কেন্দ্র
                প্রতিষ্ঠা করছি। আপনার রাজ্য সরকার, মন্ত্রক বা প্রতিষ্ঠানকে প্রতিষ্ঠাতা অংশীদার হিসাবে —
                অথবা কেবল দিনটিতে উপস্থিত হিসাবে — আমন্ত্রণ জানাচ্ছি।
              </p>
            </motion.div>

            <motion.p
              className="text-2xl md:text-[1.75rem] leading-[1.4] italic text-[color:var(--color-maroon-900)] mb-10"
              style={{ fontFamily: 'var(--font-spectral)' }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: easing.cinematic }}
            >
              The first time I sat in a room and listened to colleagues in Bangalore describe the
              artificial-intelligence roadmap for India, I realised something that has stayed with me through
              the twelve months that produced this institution: not a single sentence of that roadmap
              mentioned my home.
            </motion.p>

            <div className="space-y-6 text-lg leading-[1.65] text-[color:var(--color-ink-900)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
              <p>
                Eastern India was an absence. Bengal — the region that produced India's first Nobel laureate,
                its first IIT, its first modern university, and the world's fifth-most-spoken language — was
                simply not in the conversation that will determine where the country's twenty-first-century
                jobs, capital, and intellectual capital concentrate.
              </p>
              <p>
                What is recoverable, and what this Centre is about, is the next decade. The AI economy is not
                yet built. The institutional architecture for Bengali-language AI is not yet in place. The
                producers of the foundation models, the datasets, the safety frameworks, and the regional
                capacity have not yet been named. The window in which Bengal can move from absence to
                leadership in the language-AI build-out for twenty-seven crore Bengali speakers is open today
                and is closing fast.
              </p>
              <p>
                On the twenty-first of June, two thousand and twenty-six, the SARGVISION AI Centre of
                Excellence for Eastern India opens its doors in Siliguri. It is the institution that
                consolidates the foundational Bengali-AI infrastructure. It is the institution that anchors
                the AI economy of the world's fifth-most-spoken language. It will exist whether the reader
                agrees or not. With the reader's contribution, it will exist sooner, be larger, and serve its
                public better.
              </p>
              <p>
                I am writing to invite you to be present on the day. There are no speeches to applaud and no
                ribbons to cut. There is a foundation stone to lay, a document to release, and a public to
                whom the Centre's commitments will be made openly and on the record.
              </p>
              <p
                lang="bn"
                className="text-[color:var(--color-maroon-700)] text-xl leading-[1.6] mt-10 mb-2"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                বাংলার দরজা বন্ধ হয়ে আসছে। কেন্দ্রটি সেই দরজা খোলার লিভার। এই উদ্বোধনে আপনাকে আমন্ত্রণ জানাচ্ছি।
              </p>
              <p
                className="mt-10 italic text-[color:var(--color-ink-600)]"
                style={{ fontFamily: 'var(--font-spectral)' }}
              >
                — Abhishek Gupta · Founder · Kolkata · May 2026
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
