'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const SECTIONS = [
  { id: 'invitation',      label: 'Invitation',     bn: 'নিমন্ত্রণ' },
  { id: 'why-siliguri',    label: 'Why Siliguri',   bn: 'কেন শিলিগুড়ি' },
  { id: 'what-inaugurated',label: 'Vision · Mandates · Commitments', bn: 'দৃষ্টি · লক্ষ্য · অঙ্গীকার' },
  { id: 'programme',       label: 'Programme',      bn: 'কার্যক্রম' },
  { id: 'logistics',       label: 'Logistics',      bn: 'ব্যবস্থা' },
  { id: 'rsvp',            label: 'RSVP',           bn: 'উত্তর' },
  { id: 'garden',          label: 'Knowledge Garden', bn: 'জ্ঞান-বাগান' },
  { id: 'press',           label: 'Press · DPR',    bn: 'সংবাদ' },
];

export function SectionNav() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const ids = SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const onClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-3"
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        const isHovered = hovered === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onClick(s.id)}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            className="group flex items-center justify-end gap-3 outline-none"
            aria-label={`Jump to ${s.label}`}
            aria-current={isActive ? 'true' : 'false'}
          >
            <motion.span
              className="text-xs whitespace-nowrap text-[color:var(--color-maroon-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
              initial={false}
              animate={{
                opacity: isHovered || isActive ? 1 : 0,
                x: isHovered || isActive ? 0 : 6,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.label}
            </motion.span>
            <motion.span
              className="relative block rounded-full"
              initial={false}
              animate={{
                width: isActive ? 28 : 8,
                height: 2,
                backgroundColor: isActive ? '#A7461A' : (isHovered ? '#E87722' : '#8A857C'),
                opacity: isActive ? 1 : isHovered ? 1 : 0.55,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </button>
        );
      })}
    </nav>
  );
}
