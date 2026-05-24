'use client';

import { ArrowUpRight, Network, GitBranch, Sparkles } from 'lucide-react';
import { KnowledgeGraphTeaser } from '@/components/ui/knowledge-graph-teaser';

// Public URL of the Centre's second-brain (Quartz knowledge garden). Override in
// .env.local: NEXT_PUBLIC_GARDEN_URL=http://localhost:8080 during local dev.
const GARDEN_URL = process.env.NEXT_PUBLIC_GARDEN_URL ?? 'https://garden.coe.sargvision.ai';

const FEATURES = [
  {
    icon: Network,
    en: 'A published vault, not a website',
    bn: 'প্রকাশিত একটি ভাণ্ডার',
    body: 'Built with Quartz 4 from a single Obsidian vault. Every internal link is a real backlinked connection.',
  },
  {
    icon: GitBranch,
    en: 'Published on every commit',
    bn: 'প্রতিটি কমিটে প্রকাশিত',
    body: 'The Centre\'s knowledge graph grows in public. New chapters, datasets, evaluations appear the moment they are written.',
  },
  {
    icon: Sparkles,
    en: 'Bilingual where it matters',
    bn: 'যেখানে প্রয়োজন, দ্বিভাষিক',
    body: 'Notes are written in English with Bengali blockquotes where the institutional voice doubles up.',
  },
];

export function KnowledgeGarden() {
  return (
    <section
      id="garden"
      className="relative w-full bg-[color:var(--color-maroon-900)] text-[color:var(--color-paper)] py-20 md:py-28 overflow-hidden"
      aria-labelledby="garden-heading"
    >
      {/* Saffron top rule */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[color:var(--color-saffron-700)]" aria-hidden />

      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-12 mb-10 md:mb-14">
          <div>
            <div
              className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-500)] mb-5"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
            >
              Knowledge Garden · দ্বিতীয় মস্তিষ্ক · The Centre's second brain
            </div>
            <h2
              id="garden-heading"
              className="flex flex-col gap-3 m-0 font-semibold leading-[1.05]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              <span className="text-4xl md:text-5xl lg:text-6xl text-[color:var(--color-paper)] tracking-[-0.012em] max-w-[20ch]">
                An institution that thinks in public.
              </span>
              <span
                lang="bn"
                className="text-xl md:text-2xl text-[color:var(--color-saffron-500)] leading-[1.25]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                জনসমক্ষে চিন্তা করে এমন একটি প্রতিষ্ঠান।
              </span>
            </h2>
          </div>

          <a
            href={GARDEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 self-start md:self-end bg-[color:var(--color-saffron-900)] hover:bg-[color:var(--color-saffron-700)] text-[color:var(--color-paper)] px-7 py-4 text-base font-medium transition-colors group whitespace-nowrap"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            <span>Enter the garden</span>
            <ArrowUpRight strokeWidth={1.5} className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>

        {/* THE GRAPH — the dominant element */}
        <div
          className="relative border border-[color:var(--color-saffron-900)]/40 bg-[color:var(--color-maroon-900)] p-3 md:p-5"
          style={{
            boxShadow: 'inset 0 0 80px rgba(0,0,0,0.45), 0 30px 90px -20px rgba(0,0,0,0.5)',
          }}
        >
          {/* Corner brackets — institutional notarial marks */}
          <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[color:var(--color-saffron-700)]" aria-hidden />
          <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[color:var(--color-saffron-700)]" aria-hidden />
          <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[color:var(--color-saffron-700)]" aria-hidden />
          <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[color:var(--color-saffron-700)]" aria-hidden />

          <KnowledgeGraphTeaser />
        </div>

        {/* Lower row — three features inline */}
        <div className="mt-12 md:mt-14 grid md:grid-cols-3 gap-8 md:gap-10">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.en} className="grid grid-cols-[auto_1fr] gap-4 items-start">
                <span className="mt-1 inline-flex items-center justify-center w-9 h-9 border border-[color:var(--color-saffron-700)] text-[color:var(--color-saffron-500)]">
                  <Icon strokeWidth={1.5} className="w-4 h-4" aria-hidden />
                </span>
                <div>
                  <div
                    className="text-base md:text-lg font-semibold text-[color:var(--color-paper)] leading-snug"
                    style={{ fontFamily: 'var(--font-spectral)' }}
                  >
                    {f.en}
                  </div>
                  <div
                    lang="bn"
                    className="mt-0.5 text-sm text-[color:var(--color-saffron-500)]"
                    style={{ fontFamily: 'var(--font-noto-bengali)' }}
                  >
                    {f.bn}
                  </div>
                  <p
                    className="mt-2 text-sm leading-[1.55] text-[color:var(--color-paper-200)]"
                    style={{ fontFamily: 'var(--font-source-serif)' }}
                  >
                    {f.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech credit */}
        <p
          className="mt-12 text-xs uppercase tracking-[0.18em] text-[color:var(--color-paper-200)] opacity-70"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Powered by{' '}
          <a href="https://obsidian.md" target="_blank" rel="noopener noreferrer" className="text-[color:var(--color-saffron-500)] hover:text-[color:var(--color-paper)] transition-colors">Obsidian</a>
          {' · '}
          <a href="https://quartz.jzhao.xyz" target="_blank" rel="noopener noreferrer" className="text-[color:var(--color-saffron-500)] hover:text-[color:var(--color-paper)] transition-colors">Quartz 4</a>
          {' · '}garden.coe.sargvision.ai
        </p>
      </div>
    </section>
  );
}
