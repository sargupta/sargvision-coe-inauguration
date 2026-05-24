'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { easing } from '@/lib/tokens';

/**
 * BBIN Corridor — topographic schematic.
 *
 * Conventions:
 *  · Bhutan & Nepal — Himalayan foothills, drawn with diagonal contour hatching
 *  · Bangladesh — alluvial plain, drawn with horizontal river/silt strokes
 *  · India mainland — to the south, dotted topography
 *  · North-East India — beyond the chicken neck, lighter hatching
 *  · The corridor — a saffron flow line from mainland through Siliguri to the NE
 *  · Siliguri — marked with concentric ring + cross-hair
 *  · Major rivers — Teesta, Mahananda (light blue dotted)
 */
export function BbinCorridor() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 20%'] });
  const drawProgress = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const labelOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0, 1]);

  return (
    <div ref={ref} className="relative w-full max-w-[920px] mx-auto aspect-[5/4]">
      <svg
        viewBox="0 0 1000 800"
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Topographic schematic of the BBIN sub-region — Bhutan north, Nepal west, Bangladesh south-east, India main south, North-East across the Siliguri chicken-neck corridor"
      >
        <defs>
          {/* Diagonal hill hatching */}
          <pattern id="hills" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="14" stroke="#4C0F0F" strokeWidth="0.7" opacity="0.42" />
          </pattern>
          {/* Plain hatching — Bangladesh alluvium */}
          <pattern id="alluvium" width="10" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="3" x2="10" y2="3" stroke="#8C2D2A" strokeWidth="0.5" opacity="0.32" />
          </pattern>
          {/* Mainland dots */}
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="0.6" fill="#6F1D1B" opacity="0.45" />
          </pattern>
          {/* Northeast lighter */}
          <pattern id="ne-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
            <line x1="0" y1="0" x2="0" y2="12" stroke="#A7461A" strokeWidth="0.5" opacity="0.32" />
          </pattern>
          {/* Drop shadow */}
          <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dy="1" />
            <feComponentTransfer><feFuncA type="linear" slope="0.25" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Siliguri pulse glow */}
          <radialGradient id="sili-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"  stopColor="#E87722" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#E87722" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#E87722" stopOpacity="0" />
          </radialGradient>
          {/* Latitude grid */}
          <pattern id="lat-grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="50" stroke="#D6D1C5" strokeWidth="0.4" />
            <line x1="0" y1="0" x2="50" y2="0" stroke="#D6D1C5" strokeWidth="0.4" />
          </pattern>
        </defs>

        {/* Paper grid */}
        <rect width="1000" height="800" fill="url(#lat-grid)" opacity="0.55" />

        {/* Compass — top-right */}
        <g transform="translate(920, 60)">
          <circle cx="0" cy="0" r="28" fill="#FAF6EE" stroke="#4C0F0F" strokeWidth="0.8" opacity="0.85" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke="#4C0F0F" strokeWidth="0.6" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#4C0F0F" strokeWidth="0.6" />
          <polygon points="0,-24 -5,-10 0,-14 5,-10" fill="#A7461A" />
          <text x="0" y="-32" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" letterSpacing="0.18em" fill="#4C0F0F" fontWeight="700">N</text>
        </g>

        {/* Scale bar — bottom-left */}
        <g transform="translate(50, 760)">
          <line x1="0" y1="0" x2="120" y2="0" stroke="#4C0F0F" strokeWidth="1.4" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#4C0F0F" strokeWidth="1.4" />
          <line x1="60" y1="-3" x2="60" y2="3" stroke="#4C0F0F" strokeWidth="0.8" />
          <line x1="120" y1="-4" x2="120" y2="4" stroke="#4C0F0F" strokeWidth="1.4" />
          <text x="0" y="20" fontFamily="var(--font-inter)" fontSize="9" fill="#4A4540">0</text>
          <text x="60" y="20" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" fill="#4A4540">100</text>
          <text x="120" y="20" textAnchor="end" fontFamily="var(--font-inter)" fontSize="9" fill="#4A4540">200 km</text>
        </g>

        {/* === COUNTRY MASSES === */}

        {/* Nepal — north-west foothills */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 60 280 Q 200 240 380 250 L 420 320 L 380 380 L 280 400 L 60 380 Z"
            fill="url(#hills)"
            stroke="#4C0F0F" strokeWidth="1.4"
          />
        </motion.g>

        {/* Bhutan — north-east foothills */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 460 200 Q 600 180 760 200 Q 820 210 820 280 L 800 350 L 640 350 L 480 320 Z"
            fill="url(#hills)"
            stroke="#4C0F0F" strokeWidth="1.4"
          />
        </motion.g>

        {/* Bangladesh — south-east plain */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 540 460 Q 660 440 800 470 Q 900 490 940 540 L 940 760 L 460 760 L 460 520 Z"
            fill="url(#alluvium)"
            stroke="#8C2D2A" strokeWidth="1.4"
          />
        </motion.g>

        {/* India mainland — south */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 0 460 Q 120 440 240 460 Q 360 478 460 470 L 460 760 L 0 760 Z"
            fill="url(#dots)"
            stroke="#6F1D1B" strokeWidth="1.2"
          />
        </motion.g>

        {/* North-East India — east of corridor */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 540 360 Q 680 340 820 360 Q 920 370 940 420 L 940 520 L 700 540 Q 580 530 540 470 Z"
            fill="url(#ne-hatch)"
            stroke="#A7461A" strokeWidth="1.2"
          />
        </motion.g>

        {/* === RIVERS === */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }} stroke="#1F6FB8" fill="none" strokeWidth="1.2" strokeDasharray="3 3">
          {/* Teesta — from Sikkim through Siliguri to Bangladesh */}
          <path d="M 540 240 Q 510 320 480 400 Q 470 470 500 540 Q 540 620 620 700" />
          {/* Mahananda */}
          <path d="M 350 290 Q 370 360 400 420 Q 440 500 480 560" />
        </motion.g>

        {/* === THE CORRIDOR === */}
        {/* Thick saffron flow line from mainland → Siliguri → North-East */}
        <motion.g style={{ opacity: reduce ? 1 : drawProgress }}>
          <path
            d="M 240 470 Q 380 440 460 420 Q 500 410 540 400 Q 620 380 720 380"
            fill="none"
            stroke="#A7461A" strokeWidth="14" strokeLinecap="round" opacity="0.18"
            filter="url(#soft-shadow)"
          />
          <motion.path
            d="M 240 470 Q 380 440 460 420 Q 500 410 540 400 Q 620 380 720 380"
            fill="none"
            stroke="#A7461A" strokeWidth="4" strokeLinecap="round"
            style={{ pathLength: reduce ? 1 : drawProgress }}
          />
          {/* Flow arrows */}
          <g fill="#A7461A">
            {[[380, 442],[540, 400],[680, 384]].map(([cx,cy], i) => (
              <motion.polygon
                key={i}
                points={`${cx},${cy-5} ${cx+9},${cy} ${cx},${cy+5}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              />
            ))}
          </g>
        </motion.g>

        {/* === SILIGURI MARKER === */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: easing.cinematic, delay: 0.8 }}
        >
          {/* Glow */}
          <circle cx="460" cy="420" r="80" fill="url(#sili-glow)" />
          {/* Concentric rings — pulse */}
          <motion.circle
            cx="460" cy="420" r="20"
            fill="none" stroke="#A7461A" strokeWidth="1.2" opacity="0.5"
            animate={reduce ? undefined : { r: [16, 38, 16], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
          />
          {/* Cross-hair */}
          <line x1="440" y1="420" x2="480" y2="420" stroke="#4C0F0F" strokeWidth="1" />
          <line x1="460" y1="400" x2="460" y2="440" stroke="#4C0F0F" strokeWidth="1" />
          {/* Centre dot */}
          <circle cx="460" cy="420" r="8" fill="#A7461A" stroke="#FAF6EE" strokeWidth="2.5" />
          <circle cx="460" cy="420" r="3" fill="#FAF6EE" />
        </motion.g>

        {/* === LABELS === */}
        <motion.g style={{ opacity: reduce ? 1 : labelOpacity }}>
          {/* Country names */}
          <text x="180" y="340" fontFamily="var(--font-spectral)" fontSize="22" fontWeight="600" fill="#4C0F0F" letterSpacing="0.06em">NEPAL</text>
          <text x="180" y="362" fontFamily="var(--font-noto-bengali)" fontSize="13" fill="#6F1D1B" opacity="0.7">নেপাল</text>

          <text x="580" y="270" fontFamily="var(--font-spectral)" fontSize="22" fontWeight="600" fill="#4C0F0F" letterSpacing="0.06em">BHUTAN</text>
          <text x="580" y="292" fontFamily="var(--font-noto-bengali)" fontSize="13" fill="#6F1D1B" opacity="0.7">ভুটান</text>

          <text x="660" y="600" fontFamily="var(--font-spectral)" fontSize="22" fontWeight="600" fill="#4C0F0F" letterSpacing="0.06em">BANGLADESH</text>
          <text x="660" y="622" fontFamily="var(--font-noto-bengali)" fontSize="13" fill="#6F1D1B" opacity="0.7">বাংলাদেশ</text>

          <text x="100" y="600" fontFamily="var(--font-spectral)" fontSize="22" fontWeight="600" fill="#4C0F0F" letterSpacing="0.06em">INDIA</text>
          <text x="100" y="622" fontFamily="var(--font-noto-bengali)" fontSize="13" fill="#6F1D1B" opacity="0.7">ভারত · mainland</text>

          <text x="760" y="450" fontFamily="var(--font-spectral)" fontSize="18" fontWeight="600" fill="#4C0F0F" letterSpacing="0.04em">NORTH-EAST</text>
          <text x="760" y="468" fontFamily="var(--font-inter)" fontSize="10" fill="#6F1D1B" letterSpacing="0.14em">8 STATES · 4 CR PEOPLE</text>

          {/* River labels */}
          <text x="540" y="240" fontFamily="var(--font-spectral)" fontStyle="italic" fontSize="11" fill="#1F6FB8">Teesta</text>
          <text x="335" y="310" fontFamily="var(--font-spectral)" fontStyle="italic" fontSize="11" fill="#1F6FB8">Mahananda</text>

          {/* Corridor annotation */}
          <line x1="460" y1="420" x2="460" y2="490" stroke="#A7461A" strokeWidth="0.8" strokeDasharray="3 2" />
          <g transform="translate(460, 514)">
            <rect x="-95" y="-18" width="190" height="44" fill="#FAF6EE" stroke="#A7461A" strokeWidth="1" />
            <text x="0" y="-2" textAnchor="middle" fontFamily="var(--font-spectral)" fontSize="20" fontWeight="700" fill="#4C0F0F">Siliguri</text>
            <text x="0" y="18" textAnchor="middle" fontFamily="var(--font-noto-bengali)" fontSize="12" fill="#6F1D1B">শিলিগুড়ি</text>
          </g>
          <text x="460" y="568" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" letterSpacing="0.24em" fontWeight="700" fill="#A7461A">
            THE CHICKEN-NECK CORRIDOR
          </text>
          <text x="460" y="585" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="9" letterSpacing="0.14em" fill="#6F1D1B">
            ~21 KM AT NARROWEST  ·  ONLY LAND LINK TO THE NORTH-EAST
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
