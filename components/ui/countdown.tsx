'use client';

import { useEffect, useState } from 'react';

interface Props {
  /** ISO 8601 target date, e.g. '2026-06-21T10:00:00+05:30' */
  target: string;
  className?: string;
}

function diff(targetMs: number) {
  const now = Date.now();
  const ms = Math.max(0, targetMs - now);
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  return { days, hours, minutes, seconds };
}

export function Countdown({ target, className }: Props) {
  const targetMs = new Date(target).getTime();
  const [t, setT] = useState(() => diff(targetMs));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setT(diff(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  // SSR-safe — render zeros until mounted, then live values
  const v = mounted ? t : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const pad = (n: number) => String(n).padStart(2, '0');

  const cells = [
    { n: pad(v.days),    en: 'days',    bn: 'দিন' },
    { n: pad(v.hours),   en: 'hours',   bn: 'ঘণ্টা' },
    { n: pad(v.minutes), en: 'minutes', bn: 'মিনিট' },
    { n: pad(v.seconds), en: 'seconds', bn: 'সেকেন্ড' },
  ];

  return (
    <div
      className={className}
      role="timer"
      aria-live="polite"
      aria-label={`${v.days} days, ${v.hours} hours, ${v.minutes} minutes until inauguration`}
    >
      <div className="grid grid-cols-4 gap-0 border-y border-[color:var(--color-ink-200)]">
        {cells.map((c) => (
          <div
            key={c.en}
            className="flex flex-col items-start gap-1 px-4 py-5 border-r border-[color:var(--color-ink-200)] last:border-r-0"
          >
            <span
              className="text-4xl md:text-5xl tabular-nums font-medium text-[color:var(--color-maroon-900)] leading-none"
              style={{ fontFamily: 'var(--font-spectral)', fontVariantNumeric: 'lining-nums tabular-nums' }}
            >
              {c.n}
            </span>
            <span className="flex gap-2 items-baseline">
              <span
                className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {c.en}
              </span>
              <span
                lang="bn"
                className="text-xs text-[color:var(--color-saffron-900)]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                {c.bn}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
