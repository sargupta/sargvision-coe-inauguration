'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';
import { Countdown } from '@/components/ui/countdown';
import { TopographicScene } from '@/components/hero/topographic-scene';
import { bengalCivic, easing } from '@/lib/tokens';

const INAUGURATION_DATE = '2026-06-21T10:00:00+05:30';

function CharReveal({
  text,
  className,
  style,
  delay = 0,
  charStagger = 0.014,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  charStagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className} style={style}>{text}</span>;
  return (
    <span className={className} style={style} aria-label={text}>
      {text.split(' ').map((word, wi, words) => (
        <span
          key={`w-${wi}`}
          className="inline-block whitespace-nowrap"
          style={{ marginRight: wi < words.length - 1 ? '0.28em' : 0 }}
        >
          {word.split('').map((ch, i) => (
            <motion.span
              key={`${ch}-${wi}-${i}`}
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: '0.4em' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: easing.cinematic,
                delay: delay + (wi * 0.12) + i * charStagger,
              }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}

/* Inauguration stamp — compressed corner version */
function InaugurationStamp() {
  return (
    <motion.figure
      className="relative w-full"
      initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
      animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
      transition={{ duration: 0.9, ease: easing.cinematic, delay: 0.75 }}
    >
      <div className="relative w-full max-w-[420px] mx-auto bg-[color:var(--color-paper)] shadow-[0_40px_80px_-30px_rgba(76,15,15,0.35),0_15px_30px_-12px_rgba(76,15,15,0.20)]">
        <div className="absolute inset-3 border border-[color:var(--color-saffron-700)]" aria-hidden />
        <div className="absolute inset-3 border border-[color:var(--color-saffron-700)] m-1" aria-hidden />

        <div className="relative flex flex-col p-7 md:p-9">
          {/* Tab */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <div
                className="text-[9px] uppercase tracking-[0.32em] text-[color:var(--color-saffron-900)]"
                style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
              >
                Inauguration
              </div>
              <div
                lang="bn"
                className="text-xs text-[color:var(--color-maroon-700)] mt-0.5"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                উদ্বোধন
              </div>
            </div>
            <div className="w-9 h-9 border border-[color:var(--color-maroon-900)] flex items-center justify-center">
              <span className="text-[10px] tracking-[0.06em] text-[color:var(--color-maroon-900)]" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 700 }}>
                SV
              </span>
            </div>
          </div>

          <hr className="border-0 border-t border-[color:var(--color-ink-200)] mb-5" />

          {/* Date */}
          <div className="flex items-baseline gap-3">
            <span
              className="text-[5rem] leading-none text-[color:var(--color-maroon-900)] tabular-nums"
              style={{
                fontFamily: 'var(--font-spectral)',
                fontWeight: 500,
                fontVariantNumeric: 'lining-nums tabular-nums',
                letterSpacing: '-0.04em',
              }}
            >
              21
            </span>
            <div className="flex flex-col">
              <span
                className="text-2xl text-[color:var(--color-maroon-900)] leading-none"
                style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
              >
                June
              </span>
              <span
                className="text-xl text-[color:var(--color-saffron-900)] mt-1"
                style={{ fontFamily: 'var(--font-spectral)' }}
              >
                2026
              </span>
            </div>
          </div>
          <div
            lang="bn"
            className="mt-2 text-base text-[color:var(--color-maroon-700)]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            ২১ জুন ২০২৬  ·  ১০:০০ IST
          </div>

          <hr className="border-0 border-t border-[color:var(--color-ink-200)] my-5" />

          {/* Place + Stone */}
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 60 60" className="w-10 h-10 flex-shrink-0" aria-hidden>
              <rect x="10" y="40" width="40" height="14" fill="#4C0F0F" />
              <rect x="14" y="30" width="32" height="10" fill="#6F1D1B" />
              <rect x="18" y="22" width="24" height="8" fill="#8C2D2A" />
              <line x1="10" y1="54" x2="50" y2="54" stroke="#A7461A" strokeWidth="1.5" />
              <circle cx="30" cy="14" r="3.5" fill="#E87722" opacity="0.85" />
              <line x1="30" y1="17.5" x2="30" y2="22" stroke="#A7461A" strokeWidth="0.8" />
            </svg>
            <div>
              <div className="text-sm text-[color:var(--color-maroon-900)]" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}>
                Siliguri · North Bengal
              </div>
              <div
                lang="bn"
                className="text-xs text-[color:var(--color-maroon-700)] mt-0.5"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                শিলিগুড়ি · উত্তরবঙ্গ
              </div>
              <div
                className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] mt-1.5"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Foundation stone · ভিত্তিপ্রস্তর
              </div>
            </div>
          </div>

          <hr className="border-0 border-t border-[color:var(--color-ink-200)] mt-5 mb-4" />

          {/* Stamp footer */}
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-[color:var(--color-ink-600)]" style={{ fontFamily: 'var(--font-inter)' }}>
                Published by
              </div>
              <div className="text-[11px] text-[color:var(--color-maroon-900)] mt-0.5" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}>
                SARGVISION Intelligence Pvt. Ltd.
              </div>
            </div>
            <motion.div
              className="relative w-14 h-14"
              initial={{ scale: 0.4, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: easing.cinematic, delay: 1.3 }}
            >
              <svg viewBox="0 0 70 70" className="w-full h-full" aria-hidden>
                <defs>
                  <radialGradient id="hero-seal" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#E87722" />
                    <stop offset="60%" stopColor="#A7461A" />
                    <stop offset="100%" stopColor="#6F1D1B" />
                  </radialGradient>
                </defs>
                <circle cx="35" cy="35" r="30" fill="url(#hero-seal)" />
                <circle cx="35" cy="35" r="26" fill="none" stroke="#FAF6EE" strokeWidth="0.5" opacity="0.5" />
                <text x="35" y="38" textAnchor="middle" fontFamily="var(--font-spectral)" fontWeight="700" fontSize="12" fill="#FAF6EE" letterSpacing="0.04em">
                  SV·CoE
                </text>
                <text x="35" y="52" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="6" fill="#FAF6EE" letterSpacing="0.18em" opacity="0.7">
                  2026
                </text>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.figure>
  );
}

export function InaugurationHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const meshOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.85, 0.45, 0.1]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden"
      aria-label="Centre of Excellence — official site"
    >
      {/* Backdrop — paper-shader sky as ground layer */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ opacity: reduce ? 0.4 : 0.55 }}
      >
        {!reduce ? (
          <MeshGradient
            colors={[
              bengalCivic.paper.DEFAULT,
              bengalCivic.saffron[100],
              bengalCivic.saffron[500],
              bengalCivic.saffron[700],
              bengalCivic.maroon[700],
            ]}
            speed={0.10}
            distortion={0.6}
            swirl={0.40}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background:
                'radial-gradient(120% 80% at 80% 20%, #FBE3CE 0%, #FAF6EE 60%, #FAF6EE 100%)',
            }}
          />
        )}
      </motion.div>

      {/* Topographic relief WebGL — Eastern India + Siliguri saffron beam */}
      <motion.div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ opacity: reduce ? 0 : meshOpacity }}
      >
        <TopographicScene />
      </motion.div>

      {/* Paper wash — keeps left-side text legible against the 3D scene */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(250,246,238,0.95) 0%, rgba(250,246,238,0.78) 38%, rgba(250,246,238,0.20) 68%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14 pt-10 md:pt-14 pb-12 min-h-[100svh] flex flex-col">
        {/* Top institutional bar — official identity */}
        <div className="flex items-baseline justify-between gap-6 mb-10 md:mb-14">
          <div className="flex items-baseline gap-3">
            <span
              className="text-base font-semibold text-[color:var(--color-maroon-900)] tracking-[0.04em]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              SARGVISION
            </span>
            <span
              className="text-xs uppercase tracking-[0.22em] text-[color:var(--color-saffron-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
            >
              · Centre of Excellence
            </span>
          </div>
          <div className="hidden md:flex items-baseline gap-4">
            <span
              className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-ink-600)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
            >
              Official site
            </span>
            <span aria-hidden className="w-px h-3 bg-[color:var(--color-ink-300,_rgba(0,0,0,0.15))]" />
            <span
              className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
            >
              Inaugurating 21 June 2026
            </span>
          </div>
        </div>

        {/* Hero body — institutional identity dominates */}
        <div className="flex-1 grid lg:grid-cols-[1.55fr_1fr] gap-10 lg:gap-14 items-center">
          {/* Left — institutional name + tagline */}
          <motion.div style={{ y: reduce ? 0 : titleY }}>
            {/* Kicker */}
            <motion.div
              className="flex items-baseline gap-3 mb-6 md:mb-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easing.cinematic, delay: 0.05 }}
            >
              <span
                className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--color-saffron-900)]"
                style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
              >
                AI Centre of Excellence
              </span>
              <span aria-hidden className="w-10 h-px bg-[color:var(--color-saffron-700)]" />
              <span
                className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)]"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Eastern India · পূর্ব ভারত
              </span>
            </motion.div>

            {/* Display lockup — the institutional name */}
            <h1 className="m-0">
              <CharReveal
                text="SARGVISION"
                className="block text-[3.5rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[7.5rem] xl:text-[8.5rem] leading-[0.92] font-semibold tracking-[-0.024em] text-[color:var(--color-maroon-900)]"
                style={{ fontFamily: 'var(--font-spectral)' }}
                delay={0.1}
              />
              <motion.span
                className="block mt-2 md:mt-3 text-[2rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem] leading-[1.02] font-normal tracking-[-0.014em] text-[color:var(--color-saffron-900)] italic"
                style={{ fontFamily: 'var(--font-spectral)' }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: easing.cinematic, delay: 0.55 }}
              >
                AI Centre of Excellence
              </motion.span>
              <motion.span
                lang="bn"
                className="block mt-5 md:mt-6 text-xl md:text-2xl lg:text-[1.75rem] leading-[1.25] text-[color:var(--color-maroon-700)]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: easing.cinematic, delay: 0.85 }}
              >
                পূর্ব ভারতের জন্য কৃত্রিম বুদ্ধিমত্তা উৎকর্ষ কেন্দ্র
              </motion.span>
            </h1>

            {/* Tagline */}
            <motion.p
              className="mt-10 md:mt-12 max-w-[52ch] text-lg md:text-xl leading-[1.5] italic text-[color:var(--color-ink-600)] border-l-2 border-[color:var(--color-saffron-700)] pl-5"
              style={{ fontFamily: 'var(--font-spectral)' }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing.cinematic, delay: 1.15 }}
            >
              A self-published institutional centre anchoring the AI economy of the world's
              fifth-most-spoken language. Sited in Siliguri — serving Eastern India's
              thirty-five crore people through the BBIN tri-border catchment.
            </motion.p>

            {/* Inauguration countdown — secondary */}
            <motion.div
              className="mt-10 md:mt-12"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing.cinematic, delay: 1.4 }}
            >
              <div className="flex items-baseline gap-3 mb-3">
                <span
                  className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-saffron-900)]"
                  style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
                >
                  Inauguration in
                </span>
                <span
                  lang="bn"
                  className="text-xs text-[color:var(--color-maroon-700)]"
                  style={{ fontFamily: 'var(--font-noto-bengali)' }}
                >
                  উদ্বোধন বাকি
                </span>
              </div>
              <Countdown target={INAUGURATION_DATE} className="max-w-[540px]" />
            </motion.div>
          </motion.div>

          {/* Right — inauguration stamp card */}
          <div className="hidden lg:block">
            <InaugurationStamp />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[color:var(--color-ink-600)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
      >
        <span
          className="text-[10px] uppercase tracking-[0.28em]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Scroll · নিচে
        </span>
        <motion.div
          className="h-10 w-px bg-[color:var(--color-saffron-700)]"
          animate={reduce ? undefined : { scaleY: [0.4, 1, 0.4], originY: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
