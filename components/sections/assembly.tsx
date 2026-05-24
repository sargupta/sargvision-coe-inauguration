'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from 'motion/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP as never);
}

/**
 * The Assembly — a pinned scroll narrative where the Centre is built piece by piece.
 *
 * Choreography (over 5 viewport heights of scroll):
 *  Phase 1 (0.00 → 0.10) — opening kicker fades in
 *  Phase 2 (0.10 → 0.18) — "VISION" stone lays at the foundation
 *  Phase 3 (0.18 → 0.36) — Three Mandates assemble as columns above the stone
 *  Phase 4 (0.36 → 0.58) — Three Pillars (Research · Training · Outreach) clip onto the columns
 *  Phase 5 (0.58 → 0.72) — IP Spine connective tissue draws between the pillars
 *  Phase 6 (0.72 → 0.88) — Governance roof (Editorial · Ethics · Audit) lowers onto the pillars
 *  Phase 7 (0.88 → 1.00) — Closing label reveals: "The Institution Stands."
 *
 * Each component slides in from a deterministic direction with a snap when it locks.
 */

const PILLARS = [
  { id: 'P1', label: 'AI for Every Citizen',  bn: 'প্রতি নাগরিকের জন্য' },
  { id: 'P2', label: 'Industry Modernisation', bn: 'শিল্পের আধুনিকীকরণ' },
  { id: 'P3', label: 'Outcome-Linked Discipline', bn: 'ফলাফল-নির্ভর শৃঙ্খলা' },
];

const PROGRAMS = [
  { id: 'R', label: 'Research',  bn: 'গবেষণা' },
  { id: 'T', label: 'Training',  bn: 'প্রশিক্ষণ' },
  { id: 'O', label: 'Outreach',  bn: 'প্রসার' },
];

const GOVERNANCE = [
  { id: 'E', label: 'Editorial Board' },
  { id: 'X', label: 'Ethics Office' },
  { id: 'A', label: 'Third-Party Audit' },
];

export function Assembly() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      if (!root.current) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=400%',         // 4× viewport of scroll
            scrub: 1.0,
            pin: true,
            anticipatePin: 1,
            // markers: true,       // uncomment for debugging
          },
        });

        // Phase 1 — kicker
        tl.from('.assy-kicker', { autoAlpha: 0, y: 30, duration: 0.1 }, 0);

        // Phase 2 — VISION foundation stone (rises from below, settles)
        tl.from('.assy-stone',
          { autoAlpha: 0, y: 220, scale: 0.5, duration: 0.08, ease: 'none' },
          0.10);
        tl.from('.assy-stone-label',
          { autoAlpha: 0, y: 20, duration: 0.05 },
          0.16);

        // Phase 3 — Three Mandate columns drop from above
        tl.from('.assy-column',
          {
            autoAlpha: 0,
            y: -300,
            stagger: 0.05,
            duration: 0.06,
            ease: 'none',
          },
          0.20);
        tl.from('.assy-column-label',
          { autoAlpha: 0, stagger: 0.04, duration: 0.04 },
          0.28);

        // Phase 4 — Pillars (R/T/O) clip onto the columns from the sides
        tl.from('.assy-pillar',
          {
            autoAlpha: 0,
            x: (i: number) => (i % 2 === 0 ? -260 : 260),
            stagger: 0.06,
            duration: 0.06,
            ease: 'none',
          },
          0.40);
        tl.from('.assy-pillar-label',
          { autoAlpha: 0, scale: 0.8, stagger: 0.04, duration: 0.05, ease: 'none' },
          0.48);

        // Phase 5 — IP Spine connective tissue draws between
        tl.from('.assy-spine-line',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            stagger: 0.04,
            duration: 0.08,
            ease: 'none',
          },
          0.60);
        tl.from('.assy-spine-label',
          { autoAlpha: 0, y: 12, duration: 0.05 },
          0.66);

        // Phase 6 — Governance roof descends
        tl.from('.assy-roof',
          {
            autoAlpha: 0,
            y: -150,
            stagger: 0.05,
            duration: 0.08,
            ease: 'none',
          },
          0.74);
        tl.from('.assy-roof-label',
          { autoAlpha: 0, stagger: 0.03, duration: 0.04 },
          0.80);
        tl.from('.assy-roof-rule',
          { scaleX: 0, transformOrigin: 'center', duration: 0.08, ease: 'none' },
          0.82);

        // Phase 7 — closing label and saffron flash
        tl.from('.assy-closing',
          { autoAlpha: 0, y: 24, duration: 0.08 },
          0.90);
        tl.from('.assy-flash',
          { scaleX: 0, transformOrigin: 'center', duration: 0.06 },
          0.94);
      }, root);

      return () => ctx.revert();
    },
    { scope: root, dependencies: [reduce] },
  );

  return (
    <section
      ref={root}
      id="assembly"
      className="relative w-full h-screen overflow-hidden bg-[color:var(--color-paper)]"
      aria-label="The Centre assembles — a scroll narrative"
    >
      {/* Background wash */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 70% at 50% 60%, rgba(251,227,206,0.55) 0%, rgba(250,246,238,0) 70%)',
        }}
      />

      {/* Grid lines — drafting paper feel */}
      <svg aria-hidden className="absolute inset-0 w-full h-full opacity-[0.18]" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <pattern id="assy-grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#A7461A" strokeWidth="0.1" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#assy-grid)" />
      </svg>

      {/* Frame */}
      <div className="relative h-full w-full mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14 py-12 md:py-16 flex flex-col">
        {/* Kicker + closing */}
        <div className="flex items-center justify-between mb-6 md:mb-10">
          <div className="assy-kicker">
            <span
              className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-saffron-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
            >
              The Centre · Assembled
            </span>
            <span
              lang="bn"
              className="ml-3 text-xs text-[color:var(--color-maroon-700)]"
              style={{ fontFamily: 'var(--font-noto-bengali)' }}
            >
              · কেন্দ্রের স্থাপত্য
            </span>
          </div>
          <div className="assy-closing">
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-maroon-900)]"
              style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
            >
              The Institution Stands
            </span>
            <span
              lang="bn"
              className="ml-3 text-xs text-[color:var(--color-saffron-900)]"
              style={{ fontFamily: 'var(--font-noto-bengali)' }}
            >
              প্রতিষ্ঠান দাঁড়িয়েছে
            </span>
          </div>
        </div>

        {/* The drawing — SVG architecture diagram, choreographed */}
        <div className="relative flex-1 w-full">
          <svg
            viewBox="0 0 1200 720"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Architectural diagram of the Centre — governance roof, three pillars, three mandate columns, vision foundation stone"
          >
            {/* Governance ROOF — three labels above */}
            <g>
              {GOVERNANCE.map((g, i) => {
                const x = 250 + i * 350;
                return (
                  <g key={g.id} className="assy-roof">
                    <rect x={x - 90} y={80} width={180} height={56} fill="#4C0F0F" />
                    <text
                      x={x} y={114}
                      textAnchor="middle"
                      fontFamily="var(--font-spectral)"
                      fontWeight="600"
                      fontSize="16"
                      fill="#FAF6EE"
                      className="assy-roof-label"
                    >
                      {g.label}
                    </text>
                  </g>
                );
              })}
            </g>
            {/* Roof rule */}
            <line
              x1={120} y1={156} x2={1080} y2={156}
              stroke="#A7461A" strokeWidth="2.5"
              className="assy-roof-rule"
            />
            <text
              x={600} y={178}
              textAnchor="middle"
              fontFamily="var(--font-inter)"
              fontSize="10"
              letterSpacing="0.22em"
              fill="#A7461A"
              fontWeight="600"
              className="assy-roof-label"
            >
              GOVERNANCE  ·  শাসন
            </text>

            {/* Three Pillars — Research / Training / Outreach */}
            {PROGRAMS.map((p, i) => {
              const x = 250 + i * 350;
              return (
                <g key={p.id}>
                  <rect
                    x={x - 70} y={210} width={140} height={120}
                    fill="#FAF6EE"
                    stroke="#6F1D1B" strokeWidth="2"
                    className="assy-pillar"
                  />
                  <text
                    x={x} y={262}
                    textAnchor="middle"
                    fontFamily="var(--font-spectral)"
                    fontWeight="600"
                    fontSize="20"
                    fill="#4C0F0F"
                    className="assy-pillar-label"
                  >
                    {p.label}
                  </text>
                  <text
                    x={x} y={290}
                    textAnchor="middle"
                    fontFamily="var(--font-noto-bengali)"
                    fontSize="14"
                    fill="#6F1D1B"
                    className="assy-pillar-label"
                  >
                    {p.bn}
                  </text>
                  <text
                    x={x} y={314}
                    textAnchor="middle"
                    fontFamily="var(--font-inter)"
                    fontSize="9"
                    letterSpacing="0.2em"
                    fill="#A7461A"
                    fontWeight="600"
                    className="assy-pillar-label"
                  >
                    PILLAR {p.id}
                  </text>
                </g>
              );
            })}

            {/* IP Spine — connective tissue between pillars at y=270 */}
            <g>
              <line x1={320} y1={270} x2={580} y2={270}
                stroke="#E87722" strokeWidth="2.5" strokeDasharray="6 4"
                className="assy-spine-line" />
              <line x1={620} y1={270} x2={930} y2={270}
                stroke="#E87722" strokeWidth="2.5" strokeDasharray="6 4"
                className="assy-spine-line" />
              <text
                x={600} y={196}
                textAnchor="middle"
                fontFamily="var(--font-inter)"
                fontSize="10"
                letterSpacing="0.24em"
                fill="#E87722"
                fontWeight="600"
                className="assy-spine-label"
              >
                IP SPINE  ·  বুদ্ধিবৃত্তিক মেরুদণ্ড
              </text>
            </g>

            {/* Three Mandate columns — vertical lintels under pillars */}
            {PILLARS.map((m, i) => {
              const x = 250 + i * 350;
              return (
                <g key={m.id}>
                  <rect
                    x={x - 30} y={350} width={60} height={170}
                    fill="#A7461A"
                    className="assy-column"
                  />
                  <text
                    x={x} y={395}
                    textAnchor="middle"
                    fontFamily="var(--font-spectral)"
                    fontWeight="700"
                    fontSize="36"
                    fill="#FAF6EE"
                    className="assy-column-label"
                  >
                    {m.id}
                  </text>
                  {/* Mandate name to the side */}
                  <text
                    x={x} y={550}
                    textAnchor="middle"
                    fontFamily="var(--font-spectral)"
                    fontWeight="600"
                    fontSize="15"
                    fill="#4C0F0F"
                    className="assy-column-label"
                  >
                    {m.label}
                  </text>
                  <text
                    x={x} y={572}
                    textAnchor="middle"
                    fontFamily="var(--font-noto-bengali)"
                    fontSize="12"
                    fill="#6F1D1B"
                    className="assy-column-label"
                  >
                    {m.bn}
                  </text>
                </g>
              );
            })}

            {/* VISION foundation stone */}
            <g>
              <rect x={460} y={600} width={280} height={48} fill="#4C0F0F" className="assy-stone" />
              <rect x={478} y={612} width={244} height={24} fill="#6F1D1B" className="assy-stone" />
              <text
                x={600} y={632}
                textAnchor="middle"
                fontFamily="var(--font-spectral)"
                fontWeight="700"
                fontSize="22"
                fill="#FAF6EE"
                letterSpacing="0.18em"
                className="assy-stone-label"
              >
                VISION
              </text>
              <text
                x={600} y={672}
                textAnchor="middle"
                fontFamily="var(--font-inter)"
                fontSize="10"
                letterSpacing="0.24em"
                fill="#A7461A"
                fontWeight="600"
                className="assy-stone-label"
              >
                FOUNDATION STONE  ·  ভিত্তিপ্রস্তর
              </text>
            </g>

            {/* Closing flash — saffron rule across at end */}
            <line
              x1={0} y1={710} x2={1200} y2={710}
              stroke="#E87722" strokeWidth="4"
              className="assy-flash"
            />
          </svg>
        </div>

        {/* Progress glyph (constant — implicit hint to keep scrolling) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[color:var(--color-ink-600)]">
          <span
            className="text-[9px] uppercase tracking-[0.32em]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Keep scrolling — the Centre assembles
          </span>
          <span aria-hidden className="w-8 h-px bg-[color:var(--color-saffron-700)]" />
        </div>
      </div>
    </section>
  );
}
