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
 * The Capability Trap Zoom — perfume-ad-style scroll-driven scene change.
 *
 * Opening — dark maroon scene with the statistic "35 crore people · 0 dedicated AI CoEs"
 *           and four other zero-state stats around the screen.
 * Scroll  — the central "0" inflates from font-size: 12rem → 600vmax, swallowing the
 *           viewport. The rest of the page (the surrounding statistics) zooms outward
 *           and fades. Through the "0", a second scene emerges in warm paper —
 *           the Vision answering the gap.
 *
 * Implementation — pinned ScrollTrigger over 3× viewport. We don't animate width or
 * height; we animate `scale` on the zoom-target text + `clipPath` reveal on the
 * second scene. Both are transform-based, GPU friendly.
 */
export function CapabilityZoom() {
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
            end: '+=420%',
            scrub: 0.6,             // input-responsive
            pin: true,
            anticipatePin: 1,
          },
        });

        // Under scrub, per-tween easings get sampled. `ease: 'none'` is correct
        // when scroll IS the timeline — Emil's rule.

        // Phase 1 — surrounding stats fade out + drift outward
        tl.to('.cz-stat',        { autoAlpha: 0, scale: 1.5, duration: 0.18, ease: 'none' }, 0);
        tl.to('.cz-frame-label', { autoAlpha: 0, y: -10, duration: 0.06, ease: 'none' }, 0.04);

        // Phase 2 — the zero inflates and consumes the viewport
        tl.to('.cz-zero', {
          scale: 70,
          color: '#4C0F0F',
          duration: 0.42,
          ease: 'none',
        }, 0.10);

        // Phase 3 — emerge into the Vision scene — circular reveal
        tl.fromTo('.cz-emerge',
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(160% at 50% 50%)', duration: 0.30, ease: 'none' },
          0.46);

        // Phase 4 — vision content settles in
        tl.from('.cz-emerge-kicker',  { autoAlpha: 0, y: 20, duration: 0.10, ease: 'none' }, 0.62);
        tl.from('.cz-emerge-display', { autoAlpha: 0, y: 30, duration: 0.14, ease: 'none' }, 0.66);
        tl.from('.cz-emerge-bn',      { autoAlpha: 0, y: 16, duration: 0.12, ease: 'none' }, 0.72);
        tl.from('.cz-emerge-body',    { autoAlpha: 0, y: 18, duration: 0.12, ease: 'none' }, 0.76);
        tl.from('.cz-emerge-cta',     { autoAlpha: 0, y: 14, duration: 0.10, ease: 'none' }, 0.82);

        // Phase 5 — HOLD — keep the final state visible while scroll continues
        tl.to({}, { duration: 0.18 }, 0.82);
      }, root);

      return () => ctx.revert();
    },
    { scope: root, dependencies: [reduce] },
  );

  return (
    <section
      ref={root}
      id="capability-zoom"
      className="relative w-full h-screen overflow-hidden bg-[color:var(--color-maroon-900)] text-[color:var(--color-paper)]"
      aria-label="The Capability Trap zooms through to the Vision"
    >
      {/* SCENE 1 — Dark maroon, the statistic of absence */}
      <div className="relative w-full h-full flex flex-col items-center justify-center px-6">
        <div className="cz-frame-label absolute top-10 left-1/2 -translate-x-1/2 text-center">
          <div
            className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--color-saffron-500)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            The Capability Trap · দক্ষতার ফাঁদ
          </div>
        </div>

        {/* Surrounding statistics that scale outward */}
        <div className="absolute inset-0 flex">
          <div className="cz-stat absolute left-[8%] top-[18%] max-w-[20ch]">
            <div className="text-5xl text-[color:var(--color-saffron-500)] tabular-nums" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}>
              35 cr
            </div>
            <div className="mt-1 text-sm text-[color:var(--color-paper-200)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
              total population, Eastern India
            </div>
          </div>

          <div className="cz-stat absolute right-[8%] top-[18%] max-w-[22ch] text-right">
            <div className="text-5xl text-[color:var(--color-saffron-500)] tabular-nums" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}>
              27 cr
            </div>
            <div className="mt-1 text-sm text-[color:var(--color-paper-200)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
              Bengali speakers worldwide
            </div>
          </div>

          <div className="cz-stat absolute left-[8%] bottom-[18%] max-w-[24ch]">
            <div className="text-5xl text-[color:var(--color-saffron-500)] tabular-nums" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}>
              36 %
            </div>
            <div className="mt-1 text-sm text-[color:var(--color-paper-200)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
              of elite graduates leave the state every year
            </div>
          </div>

          <div className="cz-stat absolute right-[8%] bottom-[18%] max-w-[24ch] text-right">
            <div className="text-5xl text-[color:var(--color-saffron-500)] tabular-nums" style={{ fontFamily: 'var(--font-spectral)', fontWeight: 500 }}>
              &lt;50
            </div>
            <div className="mt-1 text-sm text-[color:var(--color-paper-200)]" style={{ fontFamily: 'var(--font-source-serif)' }}>
              AI-focused startups in all of Eastern India
            </div>
          </div>
        </div>

        {/* THE ZERO — the void at the centre */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className="cz-frame-label text-[10px] uppercase tracking-[0.32em] text-[color:var(--color-saffron-500)] mb-4"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            Dedicated AI Centres of Excellence
          </div>
          <span
            className="cz-zero block tabular-nums leading-none"
            style={{
              fontFamily: 'var(--font-spectral)',
              fontWeight: 500,
              fontSize: 'clamp(10rem, 30vw, 24rem)',
              color: '#FAF6EE',
              letterSpacing: '-0.05em',
              willChange: 'transform, color',
            }}
            aria-label="Zero"
          >
            0
          </span>
          <div
            className="cz-frame-label mt-2 text-xs uppercase tracking-[0.24em] text-[color:var(--color-saffron-500)]"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            in Eastern India today
          </div>
        </div>
      </div>

      {/* SCENE 2 — Warm paper, the Vision emerges through the zero */}
      <div
        className="cz-emerge absolute inset-0 bg-[color:var(--color-paper)] text-[color:var(--color-ink-900)] flex flex-col items-center justify-center px-6 md:px-16"
        style={{ clipPath: reduce ? 'none' : 'circle(0% at 50% 50%)' }}
      >
        <div className="max-w-[1100px] mx-auto text-center">
          <div
            className="cz-emerge-kicker text-[10px] uppercase tracking-[0.32em] text-[color:var(--color-saffron-900)]"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            Vision · দৃষ্টিভঙ্গি
          </div>
          <h2
            className="cz-emerge-display mt-6 text-4xl md:text-6xl lg:text-7xl leading-[1.05] font-semibold text-[color:var(--color-maroon-900)] m-0 tracking-[-0.014em]"
            style={{ fontFamily: 'var(--font-spectral)' }}
          >
            One institution.<br />Anchored in Siliguri.<br />Serving 3 crore.
          </h2>
          <p
            lang="bn"
            className="cz-emerge-bn mt-6 text-xl md:text-2xl text-[color:var(--color-maroon-700)]"
            style={{ fontFamily: 'var(--font-noto-bengali)' }}
          >
            একটি প্রতিষ্ঠান। শিলিগুড়িতে। ৩ কোটি মানুষের সেবায়।
          </p>
          <p
            className="cz-emerge-body mt-10 max-w-[60ch] mx-auto text-lg leading-[1.55] italic text-[color:var(--color-ink-600)] border-t border-[color:var(--color-saffron-700)] pt-6"
            style={{ fontFamily: 'var(--font-spectral)' }}
          >
            To transform Eastern India's educational and technological landscape through the
            strategic integration of artificial intelligence — and to become the institutional anchor
            of the AI economy of the world's fifth-most-spoken language.
          </p>

          {/* CTA strip — gives the tail a destination */}
          <div className="cz-emerge-cta mt-12 flex flex-col md:flex-row items-center justify-center gap-5">
            <a
              href="#why-siliguri"
              className="inline-flex items-center gap-3 bg-[color:var(--color-maroon-900)] hover:bg-[color:var(--color-saffron-900)] text-[color:var(--color-paper)] px-7 py-4 text-base font-medium transition-colors"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              <span>Why Siliguri</span>
              <span aria-hidden>↓</span>
            </a>
            <span
              className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-ink-600)]"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Keep scrolling
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
