'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { MeshGradient } from '@paper-design/shaders-react';
import { bengalCivic, easing } from '@/lib/tokens';

/* ============================================================================
 * Visual companions — code-built, identity-coherent fills for the right-side
 * voids. No stock photography. Every element is generative SVG / shader / type.
 * ========================================================================= */

/* -------- 1. Letter card — for the Invitation intro right column ---------- */
export function LetterCard() {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      className="relative aspect-[3/4] w-full max-w-[420px] mx-auto"
      initial={{ opacity: 0, y: 24, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.6, ease: easing.cinematic }}
    >
      <div
        className="absolute inset-0 bg-[color:var(--color-paper)] shadow-[0_30px_60px_-30px_rgba(76,15,15,0.35),0_8px_20px_-12px_rgba(76,15,15,0.25)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 31px, rgba(167,70,26,0.06) 31px 32px)',
        }}
      />
      {/* Saffron seal band */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[color:var(--color-saffron-700)]" />

      <div className="relative h-full p-8 md:p-10 flex flex-col">
        <div
          className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-saffron-900)]"
          style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
        >
          From the Founder's Office
        </div>
        <div
          className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-ink-400)]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          SARGVISION Intelligence Pvt. Ltd. · Kolkata
        </div>

        <div className="mt-12 flex-1 flex flex-col justify-center gap-6">
          <p
            className="text-2xl md:text-3xl leading-[1.25] italic text-[color:var(--color-maroon-900)]"
            style={{ fontFamily: 'var(--font-spectral)' }}
          >
            "Bengal's window is closing. The Centre is the lever."
          </p>
          <p
            lang="bn"
            className="text-base text-[color:var(--color-maroon-700)] leading-[1.5]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            "বাংলার দরজা বন্ধ হয়ে আসছে। কেন্দ্রটি সেই দরজা খোলার লিভার।"
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-[color:var(--color-ink-200)] pt-5">
          <div>
            <div
              className="text-base text-[color:var(--color-maroon-900)]"
              style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}
            >
              Abhishek Gupta
            </div>
            <div
              className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] mt-0.5"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Founder · May 2026
            </div>
          </div>
          {/* Wax seal */}
          <WaxSeal />
        </div>
      </div>
    </motion.figure>
  );
}

function WaxSeal() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="relative w-14 h-14"
      initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 1.2, ease: easing.cinematic, delay: 0.4 }}
    >
      <svg viewBox="0 0 60 60" className="w-full h-full" aria-hidden>
        <defs>
          <radialGradient id="seal-grad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#8C2D2A" />
            <stop offset="60%" stopColor="#4C0F0F" />
            <stop offset="100%" stopColor="#2A0808" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="30" r="26" fill="url(#seal-grad)" />
        <circle cx="30" cy="30" r="26" fill="none" stroke="#A7461A" strokeWidth="0.6" opacity="0.6" />
        <text
          x="30" y="34" textAnchor="middle"
          fontFamily="var(--font-spectral)" fontSize="11" fontWeight="600"
          fill="#FAF6EE" letterSpacing="0.06em"
        >
          SV
        </text>
        <circle cx="30" cy="30" r="22" fill="none" stroke="#FAF6EE" strokeWidth="0.4" opacity="0.4" />
      </svg>
    </motion.div>
  );
}

/* -------- 2. Hero numerals — large statistic for Vision right column ------ */
export function HeroNumeral({
  value,
  unit,
  caption,
  captionBn,
}: {
  value: string;
  unit?: string;
  caption: string;
  captionBn: string;
}) {
  return (
    <motion.figure
      className="relative border-l-2 border-[color:var(--color-saffron-700)] pl-8 py-2"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: easing.cinematic }}
    >
      <div className="flex items-baseline gap-3 leading-none">
        <span
          className="text-[7rem] md:text-[9rem] lg:text-[11rem] text-[color:var(--color-maroon-900)] tabular-nums tracking-[-0.03em]"
          style={{
            fontFamily: 'var(--font-spectral)',
            fontWeight: 500,
            fontVariantNumeric: 'lining-nums tabular-nums',
            lineHeight: 0.85,
          }}
        >
          {value}
        </span>
        {unit && (
          <span
            className="text-3xl md:text-4xl text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}
          >
            {unit}
          </span>
        )}
      </div>
      <figcaption className="mt-6 max-w-[28ch]">
        <div
          className="text-lg leading-[1.4] text-[color:var(--color-ink-900)]"
          style={{ fontFamily: 'var(--font-source-serif)' }}
        >
          {caption}
        </div>
        <div
          lang="bn"
          className="mt-1 text-base text-[color:var(--color-maroon-700)]"
          style={{ fontFamily: 'var(--font-noto-bengali)' }}
        >
          {captionBn}
        </div>
      </figcaption>
    </motion.figure>
  );
}

/* -------- 3. Day arc — sun rises across the day, marks session times ----- */
export function DayArc() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 30%'] });
  const sunProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Session markers along the arc (09:00 → 17:30 = 9 hours, 9 markers)
  const markers = [
    { t: 0.00, label: '09' },
    { t: 0.12, label: '10' },
    { t: 0.20, label: '10:45' },
    { t: 0.30, label: '11:30' },
    { t: 0.45, label: '13' },
    { t: 0.62, label: '14:30' },
    { t: 0.78, label: '16' },
    { t: 0.95, label: '17:30' },
  ];

  return (
    <div ref={ref} className="relative w-full max-w-[500px] mx-auto">
      <div className="relative bg-[color:var(--color-paper)] border-2 border-[color:var(--color-maroon-900)] p-4 md:p-5">
        <div className="absolute inset-1.5 border border-[color:var(--color-saffron-700)] pointer-events-none" aria-hidden />

        <div className="relative flex items-baseline justify-between border-b border-[color:var(--color-ink-200)] pb-2.5 mb-3">
          <span
            className="text-[9px] uppercase tracking-[0.28em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            21 June · The day, as an arc
          </span>
          <span
            lang="bn"
            className="text-[10px] text-[color:var(--color-maroon-700)]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            উদ্বোধনের দিন
          </span>
        </div>

      <svg viewBox="0 0 500 400" className="w-full h-auto block" aria-hidden>
        {/* Ground line */}
        <line x1="20" y1="320" x2="480" y2="320" stroke="#D6D1C5" strokeWidth="0.6" />
        {/* Arc — semicircle */}
        <path
          d="M 30 320 A 220 220 0 0 1 470 320"
          fill="none"
          stroke="#E87722"
          strokeWidth="1.2"
          strokeDasharray="2 4"
          opacity="0.5"
        />
        {/* Solid arc that draws with scroll */}
        <motion.path
          d="M 30 320 A 220 220 0 0 1 470 320"
          fill="none"
          stroke="#A7461A"
          strokeWidth="1.4"
          style={{ pathLength: reduce ? 1 : sunProgress }}
        />

        {/* Markers along the arc */}
        {markers.map((m) => {
          // Arc parameterised: angle from 180° → 0° as t goes 0 → 1
          const angle = Math.PI * (1 - m.t);
          const cx = 250 + 220 * Math.cos(angle);
          const cy = 320 - 220 * Math.sin(angle);
          return (
            <g key={m.label}>
              <line x1={cx} y1={cy} x2={cx} y2={cy + 6} stroke="#4A4540" strokeWidth="0.6" />
              <text
                x={cx} y={cy + 18}
                textAnchor="middle"
                fontFamily="var(--font-inter)"
                fontSize="9"
                fill="#4A4540"
                letterSpacing="0.1em"
              >
                {m.label}
              </text>
              <circle cx={cx} cy={cy} r="2.2" fill="#A7461A" />
            </g>
          );
        })}

        {/* Sun — slides along the arc with scroll */}
        <motion.circle
          r="14"
          fill="#F4A05E"
          opacity="0.95"
          style={{
            cx: useTransform(sunProgress, (p) => 250 + 220 * Math.cos(Math.PI * (1 - p))),
            cy: useTransform(sunProgress, (p) => 320 - 220 * Math.sin(Math.PI * (1 - p))),
          }}
        />
        {/* Sun glow */}
        <motion.circle
          r="30"
          fill="#F4A05E"
          opacity="0.18"
          style={{
            cx: useTransform(sunProgress, (p) => 250 + 220 * Math.cos(Math.PI * (1 - p))),
            cy: useTransform(sunProgress, (p) => 320 - 220 * Math.sin(Math.PI * (1 - p))),
          }}
        />

        {/* Foundation stone — pedestal at centre ground */}
        <g>
          <rect x="240" y="320" width="20" height="14" fill="#4C0F0F" />
          <text
            x="250" y="354" textAnchor="middle"
            fontFamily="var(--font-spectral)" fontSize="10" fontWeight="600"
            fill="#4C0F0F" letterSpacing="0.05em"
          >
            Foundation Stone
          </text>
          <text
            x="250" y="370" textAnchor="middle"
            fontFamily="var(--font-noto-bengali)" fontSize="9"
            fill="#6F1D1B"
          >
            ভিত্তিপ্রস্তর
          </text>
        </g>
      </svg>

        {/* Footer */}
        <div className="border-t border-[color:var(--color-ink-200)] mt-3 pt-2.5 flex items-baseline justify-between">
          <span
            className="text-[9px] uppercase tracking-[0.24em] text-[color:var(--color-ink-600)]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Eight markers · one foundation stone
          </span>
          <span
            className="text-[9px] uppercase tracking-[0.18em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            09:00 → 17:30 IST
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------- 4. Route diagram — Logistics intro right column ----------------- */
/** A schematic transport board — like an airport flight-information display.
 *  Two origin lanes (Air via IXB, Rail via NJP) routing to the Centre on the right.
 *  Vehicles glide along the route lines on a continuous loop. */
export function RouteDiagram() {
  return (
    <motion.div
      className="relative w-full max-w-[520px] mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.4, ease: easing.cinematic }}
    >
      {/* Notarial frame */}
      <div className="relative bg-[color:var(--color-paper)] border-2 border-[color:var(--color-maroon-900)]">
        <div className="absolute inset-1.5 border border-[color:var(--color-saffron-700)] pointer-events-none" aria-hidden />

        {/* Header */}
        <div className="relative flex items-baseline justify-between border-b border-[color:var(--color-ink-200)] px-5 py-3">
          <span
            className="text-[9px] uppercase tracking-[0.28em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            Arrivals · Centre, Siliguri
          </span>
          <span
            lang="bn"
            className="text-[10px] text-[color:var(--color-maroon-700)]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            পৌঁছনো
          </span>
        </div>

        <svg viewBox="0 0 520 360" className="block w-full h-auto" role="img" aria-label="Routes converging on the Centre — by air via Bagdogra airport in forty minutes, by rail via New Jalpaiguri in twenty">
          <defs>
            {/* Dashed route path */}
            <pattern id="rd-dash" width="14" height="2" patternUnits="userSpaceOnUse">
              <line x1="0" y1="1" x2="8" y2="1" stroke="#A7461A" strokeWidth="1.4" />
            </pattern>
          </defs>

          {/* Air lane */}
          <RouteLane
            y={90}
            originLabel="IXB"
            originSub="Bagdogra Intl."
            originBn="বাগডোগরা"
            kind="air"
            timeLabel="40 MIN BY ROAD"
            distLabel="22 KM"
            vehicleDelay={0}
          />

          {/* Rail lane */}
          <RouteLane
            y={250}
            originLabel="NJP"
            originSub="New Jalpaiguri Jn."
            originBn="নিউ জলপাইগুড়ি"
            kind="rail"
            timeLabel="20 MIN BY ROAD"
            distLabel="11 KM"
            vehicleDelay={2.5}
          />

          {/* The destination — Centre */}
          <g>
            {/* Anchor */}
            <line x1="430" y1="90" x2="430" y2="250" stroke="#4C0F0F" strokeWidth="0.8" />

            {/* Centre block */}
            <rect x="375" y="140" width="120" height="80" fill="#4C0F0F" />
            <rect x="375" y="140" width="120" height="80" fill="none" stroke="#A7461A" strokeWidth="2" />
            {/* Stone steps */}
            <rect x="365" y="220" width="140" height="8" fill="#6F1D1B" />
            <rect x="355" y="228" width="160" height="6" fill="#8C2D2A" />

            {/* SV·CoE mark */}
            <text x="435" y="178" textAnchor="middle" fontFamily="var(--font-spectral)" fontWeight="700" fontSize="20" fill="#FAF6EE" letterSpacing="0.04em">
              SV·CoE
            </text>
            <text x="435" y="200" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="8" fill="#F4A05E" letterSpacing="0.24em">
              CENTRE
            </text>

            {/* Label below */}
            <text x="435" y="260" textAnchor="middle" fontFamily="var(--font-spectral)" fontWeight="600" fontSize="13" fill="#4C0F0F">
              Siliguri
            </text>
            <text x="435" y="276" textAnchor="middle" fontFamily="var(--font-noto-bengali)" fontSize="11" fill="#6F1D1B">
              শিলিগুড়ি
            </text>
            <text x="435" y="294" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="8" fill="#4A4540" letterSpacing="0.2em">
              NORTH BENGAL
            </text>
          </g>
        </svg>

        {/* Footer note */}
        <div className="border-t border-[color:var(--color-ink-200)] px-5 py-3 flex items-baseline justify-between">
          <span
            className="text-[9px] uppercase tracking-[0.24em] text-[color:var(--color-ink-600)]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            All transfers arranged · travel@sargvision.ai
          </span>
          <span
            className="text-[9px] uppercase tracking-[0.18em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            ON-TIME
          </span>
        </div>
      </div>

      <p
        className="mt-4 text-xs italic text-[color:var(--color-ink-600)]"
        style={{ fontFamily: 'var(--font-spectral)' }}
      >
        Two ways to arrive. Both end at the same address.
      </p>
    </motion.div>
  );
}

interface LaneProps {
  y: number;
  originLabel: string;
  originSub: string;
  originBn: string;
  kind: 'air' | 'rail';
  timeLabel: string;
  distLabel: string;
  vehicleDelay: number;
}

function RouteLane({ y, originLabel, originSub, originBn, kind, timeLabel, distLabel, vehicleDelay }: LaneProps) {
  const reduce = useReducedMotion();
  const startX = 40;
  const endX = 375;
  return (
    <g>
      {/* Origin label block */}
      <rect x={20} y={y - 36} width={110} height={72} fill="#FAF6EE" stroke="#4C0F0F" strokeWidth="1.2" />
      <text x={startX + 5} y={y - 16} fontFamily="var(--font-inter)" fontSize="8" fill="#A7461A" letterSpacing="0.22em" fontWeight="700">
        {kind === 'air' ? 'BY AIR · বিমানে' : 'BY RAIL · ট্রেনে'}
      </text>
      <text x={startX + 5} y={y + 6} fontFamily="var(--font-spectral)" fontSize="22" fontWeight="700" fill="#4C0F0F" letterSpacing="0.04em">
        {originLabel}
      </text>
      <text x={startX + 5} y={y + 22} fontFamily="var(--font-spectral)" fontSize="11" fill="#6F1D1B">
        {originSub}
      </text>
      <text x={startX + 5} y={y + 34} fontFamily="var(--font-noto-bengali)" fontSize="10" fill="#6F1D1B">
        {originBn}
      </text>

      {/* Route path — dashed */}
      <line
        x1={140} y1={y}
        x2={endX} y2={y}
        stroke="#A7461A" strokeWidth="1.6" strokeDasharray="6 5"
      />

      {/* Vehicle gliding along the route */}
      {kind === 'air' ? (
        <motion.g
          initial={false}
          animate={reduce ? undefined : { x: [0, endX - 140 - 30] }}
          transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: vehicleDelay }}
        >
          {/* Plane silhouette */}
          <g transform={`translate(140, ${y - 12})`}>
            <path
              d="M 0 12 L 18 4 L 26 4 L 22 12 L 26 20 L 18 20 Z"
              fill="#4C0F0F"
            />
            <path d="M 8 12 L 14 6 L 14 18 Z" fill="#6F1D1B" />
            <circle cx="22" cy="12" r="1.5" fill="#F4A05E" />
          </g>
        </motion.g>
      ) : (
        <motion.g
          initial={false}
          animate={reduce ? undefined : { x: [0, endX - 140 - 50] }}
          transition={reduce ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: vehicleDelay }}
        >
          {/* Train carriages */}
          <g transform={`translate(140, ${y - 8})`}>
            <rect x="0" y="0" width="22" height="14" fill="#4C0F0F" />
            <rect x="2" y="2" width="4" height="6" fill="#F4A05E" />
            <rect x="9" y="2" width="4" height="6" fill="#F4A05E" />
            <rect x="16" y="2" width="4" height="6" fill="#F4A05E" />
            <rect x="24" y="0" width="22" height="14" fill="#6F1D1B" />
            <rect x="26" y="2" width="4" height="6" fill="#F4A05E" />
            <rect x="33" y="2" width="4" height="6" fill="#F4A05E" />
            <rect x="40" y="2" width="4" height="6" fill="#F4A05E" />
            {/* Wheels */}
            <circle cx="6" cy="16" r="1.6" fill="#4C0F0F" />
            <circle cx="18" cy="16" r="1.6" fill="#4C0F0F" />
            <circle cx="30" cy="16" r="1.6" fill="#4C0F0F" />
            <circle cx="42" cy="16" r="1.6" fill="#4C0F0F" />
          </g>
        </motion.g>
      )}

      {/* Time/distance badges */}
      <g transform={`translate(${(140 + endX) / 2}, ${y + 28})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" fill="#A7461A" letterSpacing="0.16em" fontWeight="700">
          {timeLabel}
        </text>
        <text x={0} y={14} textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" fill="#6F1D1B" letterSpacing="0.14em">
          {distLabel}
        </text>
      </g>
    </g>
  );
}


/* -------- 5. Pull-quote frame — for the Why-Siliguri intro right column --- */
export function PullQuoteFrame({
  en,
  bn,
  attribution,
}: {
  en: string;
  bn: string;
  attribution: string;
}) {
  return (
    <motion.figure
      className="relative w-full max-w-[460px] mx-auto bg-[color:var(--color-paper)] border border-[color:var(--color-ink-200)] p-10 md:p-12"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.4, ease: easing.cinematic }}
    >
      {/* Corner saffron mark */}
      <div className="absolute top-0 left-0 w-12 h-1 bg-[color:var(--color-saffron-700)]" />
      <div className="absolute top-0 left-0 w-1 h-12 bg-[color:var(--color-saffron-700)]" />

      <div
        className="text-[5rem] leading-none text-[color:var(--color-saffron-900)] font-serif select-none"
        style={{ fontFamily: 'var(--font-spectral)' }}
        aria-hidden
      >
        &ldquo;
      </div>
      <blockquote className="mt-2">
        <p
          className="text-2xl md:text-[1.75rem] leading-[1.3] italic text-[color:var(--color-maroon-900)]"
          style={{ fontFamily: 'var(--font-spectral)' }}
        >
          {en}
        </p>
        <p
          lang="bn"
          className="mt-5 text-lg text-[color:var(--color-maroon-700)] leading-[1.5]"
          style={{ fontFamily: 'var(--font-noto-bengali)' }}
        >
          {bn}
        </p>
      </blockquote>
      <figcaption
        className="mt-8 pt-5 border-t border-[color:var(--color-ink-200)] text-xs uppercase tracking-[0.2em] text-[color:var(--color-ink-600)]"
        style={{ fontFamily: 'var(--font-inter)', fontWeight: 500 }}
      >
        {attribution}
      </figcaption>
    </motion.figure>
  );
}

/* -------- 6. Paper-shader panel — generic warm mesh fill ------------------ */
export function PaperShaderPanel({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {!reduce ? (
        <MeshGradient
          colors={[
            bengalCivic.paper.DEFAULT,
            bengalCivic.saffron[100],
            bengalCivic.saffron[500],
            bengalCivic.saffron[700],
          ]}
          speed={0.12}
          distortion={0.65}
          swirl={0.35}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(140% 90% at 30% 30%, #FBE3CE 0%, #FAF6EE 70%)',
          }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 50%, transparent 0%, rgba(250,246,238,0.35) 70%, rgba(250,246,238,0.85) 100%)',
        }}
      />
    </div>
  );
}

/* -------- 7. Commitment ledger — for the Five-Year intro right column ----- */
export function CommitmentLedger() {
  const rows = [
    { v: '25', u: 'lakh', l: 'citizens AI-literate' },
    { v: '75k+',          l: 'jobs catalysed' },
    { v: '12',            l: 'districts' },
    { v: '11',            l: 'open datasets' },
    { v: '4',             l: 'open Bengali models' },
    { v: '120',           l: 'peer-reviewed publications' },
    { v: '25',            l: 'industry MoUs' },
    { v: '2,500',         l: 'MSME deployments' },
    { v: '35%',           l: 'self-sustainability' },
  ];
  return (
    <motion.div
      className="relative w-full max-w-[440px] mx-auto"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: easing.cinematic }}
    >
      <div
        className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-saffron-900)] mb-3"
        style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
      >
        Year 5 cumulative · ledger view
      </div>
      <ol className="divide-y divide-[color:var(--color-ink-200)] border-y border-[color:var(--color-ink-200)]">
        {rows.map((r, i) => (
          <motion.li
            key={r.l}
            className="grid grid-cols-[70px_1fr] gap-4 py-3 items-baseline"
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: easing.cinematic, delay: i * 0.05 }}
          >
            <div className="text-right">
              <span
                className="text-xl tabular-nums text-[color:var(--color-maroon-900)]"
                style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}
              >
                {r.v}
              </span>
              {r.u && (
                <span
                  className="ml-1 text-xs uppercase tracking-[0.14em] text-[color:var(--color-ink-600)]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {r.u}
                </span>
              )}
            </div>
            <div
              className="text-sm text-[color:var(--color-ink-900)]"
              style={{ fontFamily: 'var(--font-source-serif)' }}
            >
              {r.l}
            </div>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}
