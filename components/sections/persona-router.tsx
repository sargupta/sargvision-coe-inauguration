'use client';

import { motion } from 'motion/react';
import { Landmark, Building2, GraduationCap, Factory, Heart, Newspaper, Users, ArrowRight } from 'lucide-react';
import { motionPreset, stagger } from '@/lib/motion-presets';
import type { ReactElement } from 'react';

interface Persona {
  id: string;
  enLabel: string;
  bnLabel: string;
  icon: ReactElement;
  /** Anchor + RSVP default the reader is routed to */
  href: string;
  rsvpAudience: string;
  /** The one-line ask for this audience */
  ask: string;
}

const PERSONAS: Persona[] = [
  {
    id: 'state',
    enLabel: 'State Government',
    bnLabel: 'রাজ্য সরকার',
    icon: <Landmark className="w-5 h-5" />,
    href: '#why-siliguri',
    rsvpAudience: 'State Government',
    ask: 'Read the policy convergence',
  },
  {
    id: 'union',
    enLabel: 'Union Ministry',
    bnLabel: 'কেন্দ্রীয় মন্ত্রক',
    icon: <Building2 className="w-5 h-5" />,
    href: '#what-inaugurated',
    rsvpAudience: 'Union Ministry',
    ask: 'See the National AI contribution',
  },
  {
    id: 'academic',
    enLabel: 'Academic Partner',
    bnLabel: 'শিক্ষা সহযোগী',
    icon: <GraduationCap className="w-5 h-5" />,
    href: '#assembly',
    rsvpAudience: 'Academic Partner',
    ask: 'Inspect the Three Pillars',
  },
  {
    id: 'industry',
    enLabel: 'Industry',
    bnLabel: 'শিল্প',
    icon: <Factory className="w-5 h-5" />,
    href: '#what-inaugurated',
    rsvpAudience: 'Industry',
    ask: 'See the sector deployments',
  },
  {
    id: 'philanthropy',
    enLabel: 'Philanthropy',
    bnLabel: 'দাতব্য সংস্থা',
    icon: <Heart className="w-5 h-5" />,
    href: '#what-inaugurated',
    rsvpAudience: 'Philanthropy',
    ask: 'See the Five-Year Commitments',
  },
  {
    id: 'press',
    enLabel: 'Press',
    bnLabel: 'সাংবাদিক',
    icon: <Newspaper className="w-5 h-5" />,
    href: '#press',
    rsvpAudience: 'Press',
    ask: 'Open the press kit',
  },
  {
    id: 'public',
    enLabel: 'Public · Civil Society',
    bnLabel: 'সাধারণ জনগণ',
    icon: <Users className="w-5 h-5" />,
    href: '#invitation',
    rsvpAudience: 'Public',
    ask: 'Read the founder\'s letter',
  },
];

export function PersonaRouter() {
  return (
    <section
      id="persona-router"
      aria-label="I am here as"
      className="relative w-full bg-[color:var(--color-paper)] border-b border-[color:var(--color-ink-200)]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14 py-12 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={motionPreset.cinematic}
          className="flex items-baseline justify-between gap-6 mb-7"
        >
          <div>
            <div
              className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
            >
              I am here as · আমি এসেছি একজন
            </div>
            <p
              className="mt-3 text-lg md:text-xl text-[color:var(--color-maroon-900)] max-w-[44ch]"
              style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
            >
              Tell us who you are. The Centre will route you to what matters for your office.
            </p>
          </div>
        </motion.div>

        <ul
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-px bg-[color:var(--color-ink-200)] border border-[color:var(--color-ink-200)]"
          role="list"
        >
          {PERSONAS.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...motionPreset.cinematic, delay: i * stagger.cards }}
              className="bg-[color:var(--color-paper)]"
            >
              <a
                href={p.href}
                onClick={() => {
                  try { sessionStorage.setItem('coe.persona', p.rsvpAudience); } catch {}
                }}
                className="group block h-full p-5 hover:bg-[color:var(--color-paper-100)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-saffron-900)] focus-visible:-outline-offset-2"
              >
                <div className="text-[color:var(--color-saffron-900)] mb-3">{p.icon}</div>
                <div
                  className="text-[14px] leading-[1.25] text-[color:var(--color-maroon-900)]"
                  style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}
                >
                  {p.enLabel}
                </div>
                <div
                  lang="bn"
                  className="mt-0.5 text-[11px] text-[color:var(--color-maroon-700)]"
                  style={{ fontFamily: 'var(--font-noto-bengali)' }}
                >
                  {p.bnLabel}
                </div>
                <div className="mt-4 pt-3 border-t border-[color:var(--color-ink-200)] flex items-baseline gap-1.5">
                  <span
                    className="text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-600)] group-hover:text-[color:var(--color-saffron-900)] transition-colors"
                    style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
                  >
                    {p.ask}
                  </span>
                  <ArrowRight
                    className="w-3 h-3 text-[color:var(--color-saffron-900)] -translate-x-0.5 group-hover:translate-x-0 transition-transform"
                    aria-hidden
                  />
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
