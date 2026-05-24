'use client';

import { motion, useReducedMotion, useAnimationFrame } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { easing } from '@/lib/tokens';

/**
 * Live force-directed knowledge graph — runs a continuous simulation in
 * requestAnimationFrame so nodes drift organically. Edges follow.
 * ~50 nodes, ~130 edges. Paused when off-screen.
 */

interface Node {
  id: string;
  label: string;
  kind: 'foundation' | 'pillar' | 'model' | 'dataset' | 'eval' | 'governance' | 'people' | 'event' | 'partner' | 'sector' | 'publication';
}
interface Edge { source: string; target: string }

const NODES: Node[] = [
  { id: 'centre',       label: 'The Centre',          kind: 'foundation' },
  { id: 'vision',       label: 'Vision',              kind: 'foundation' },
  { id: 'mandates',     label: 'Three Mandates',      kind: 'foundation' },
  { id: 'commitments',  label: 'Commitments',         kind: 'foundation' },
  { id: 'trap',         label: 'Capability Trap',     kind: 'foundation' },
  { id: 'siliguri',     label: 'Siliguri',            kind: 'foundation' },
  { id: 'inauguration', label: 'Inauguration',        kind: 'event' },
  { id: 'research',     label: 'Research Pillar',     kind: 'pillar' },
  { id: 'training',     label: 'Training Pillar',     kind: 'pillar' },
  { id: 'outreach',     label: 'Outreach Pillar',     kind: 'pillar' },
  { id: 'ip-spine',     label: 'IP Spine',            kind: 'pillar' },
  { id: 'llm-v1',       label: 'Bengali LLM v1',      kind: 'model' },
  { id: 'llm-v2',       label: 'Bengali LLM v2',      kind: 'model' },
  { id: 'agribangla',   label: 'AgriBangla',          kind: 'model' },
  { id: 'healthbangla', label: 'HealthBangla',        kind: 'model' },
  { id: 'govbangla',    label: 'GovBangla',           kind: 'model' },
  { id: 'asr-corpus',   label: 'Bengali ASR',         kind: 'dataset' },
  { id: 'text-corpus',  label: 'Bengali Text Corpus', kind: 'dataset' },
  { id: 'agri-imagery', label: 'Agri Imagery',        kind: 'dataset' },
  { id: 'santali-pair', label: 'Bangla–Santali',      kind: 'dataset' },
  { id: 'health-text',  label: 'Clinical Text',       kind: 'dataset' },
  { id: 'banglabench',  label: 'BanglaBench',         kind: 'eval' },
  { id: 'safety-suite', label: 'Indic Safety Suite',  kind: 'eval' },
  { id: 'ai-index',     label: 'Eastern India AI Index', kind: 'eval' },
  { id: 'editorial',    label: 'Editorial Board',     kind: 'governance' },
  { id: 'ethics',       label: 'Ethics Office',       kind: 'governance' },
  { id: 'open-asset',   label: 'Open Asset Council',  kind: 'governance' },
  { id: 'audit',        label: 'Third-Party Audit',   kind: 'governance' },
  { id: 'founder',      label: 'Abhishek Gupta',      kind: 'people' },
  { id: 'director',     label: 'Director',            kind: 'people' },
  { id: 'fellows',      label: 'Research Fellows',    kind: 'people' },
  { id: 'cohorts',      label: 'GenAI Cohorts',       kind: 'people' },
  { id: 'iitkgp',       label: 'IIT Kharagpur',       kind: 'partner' },
  { id: 'jadavpur',     label: 'Jadavpur',            kind: 'partner' },
  { id: 'isi',          label: 'ISI Kolkata',         kind: 'partner' },
  { id: 'visva',        label: 'Visva-Bharati',       kind: 'partner' },
  { id: 'iiest',        label: 'IIEST Shibpur',       kind: 'partner' },
  { id: 'nbu',          label: 'Univ. of North Bengal', kind: 'partner' },
  { id: 'jgec',         label: 'JGEC Jalpaiguri',     kind: 'partner' },
  { id: 'nasscom',      label: 'NASSCOM',             kind: 'partner' },
  { id: 'indiaai',      label: 'IndiaAI Mission',     kind: 'partner' },
  { id: 'jpal',         label: 'J-PAL South Asia',    kind: 'partner' },
  { id: 'tea',          label: 'Tea',                 kind: 'sector' },
  { id: 'jute',         label: 'Jute',                kind: 'sector' },
  { id: 'agri',         label: 'Agriculture',         kind: 'sector' },
  { id: 'msme',         label: 'MSMEs',               kind: 'sector' },
  { id: 'health',       label: 'Healthcare',          kind: 'sector' },
  { id: 'finserv',      label: 'Financial Services',  kind: 'sector' },
  { id: 'logistics',    label: 'Logistics',           kind: 'sector' },
  { id: 'dpr',          label: 'DPR v1.0',            kind: 'publication' },
  { id: 'whitepaper',   label: 'Vision Whitepaper',   kind: 'publication' },
];

const RAW_EDGES: [string, string][] = [
  ['centre','vision'],['centre','mandates'],['centre','commitments'],['centre','siliguri'],
  ['centre','trap'],['centre','inauguration'],['centre','founder'],['centre','dpr'],
  ['centre','editorial'],['centre','ethics'],['centre','ai-index'],
  ['centre','research'],['centre','training'],['centre','outreach'],['centre','ip-spine'],
  ['vision','mandates'],['mandates','training'],['mandates','research'],['mandates','outreach'],
  ['commitments','ai-index'],['commitments','audit'],
  ['research','ip-spine'],['training','ip-spine'],['outreach','ip-spine'],['research','editorial'],
  ['research','llm-v1'],['research','llm-v2'],['research','agribangla'],
  ['research','healthbangla'],['research','govbangla'],
  ['llm-v1','llm-v2'],['llm-v1','agribangla'],['llm-v1','healthbangla'],['llm-v1','govbangla'],
  ['llm-v1','banglabench'],['llm-v2','banglabench'],['llm-v2','safety-suite'],
  ['asr-corpus','llm-v1'],['asr-corpus','llm-v2'],
  ['text-corpus','llm-v1'],['text-corpus','llm-v2'],['text-corpus','govbangla'],
  ['agri-imagery','agribangla'],['santali-pair','llm-v2'],['health-text','healthbangla'],
  ['research','asr-corpus'],['research','text-corpus'],['research','agri-imagery'],
  ['research','santali-pair'],['research','health-text'],
  ['banglabench','editorial'],['safety-suite','ethics'],['ai-index','editorial'],
  ['open-asset','llm-v1'],['open-asset','llm-v2'],['open-asset','agribangla'],
  ['open-asset','healthbangla'],['open-asset','govbangla'],
  ['open-asset','asr-corpus'],['open-asset','text-corpus'],['open-asset','banglabench'],
  ['founder','vision'],['founder','commitments'],['founder','dpr'],
  ['director','centre'],['fellows','research'],['cohorts','training'],
  ['training','cohorts'],['research','fellows'],
  ['iitkgp','research'],['jadavpur','research'],['isi','research'],['visva','research'],
  ['iiest','research'],['nbu','training'],['jgec','training'],
  ['iitkgp','editorial'],['isi','banglabench'],['visva','text-corpus'],['jadavpur','llm-v1'],
  ['indiaai','centre'],['indiaai','open-asset'],['nasscom','training'],['nasscom','cohorts'],
  ['jpal','audit'],['audit','ai-index'],
  ['outreach','tea'],['outreach','jute'],['outreach','agri'],['outreach','msme'],
  ['outreach','health'],['outreach','finserv'],['outreach','logistics'],
  ['agribangla','agri'],['agribangla','tea'],['healthbangla','health'],
  ['govbangla','msme'],['govbangla','finserv'],
  ['dpr','vision'],['dpr','mandates'],['dpr','commitments'],['dpr','siliguri'],
  ['dpr','trap'],['whitepaper','vision'],['whitepaper','centre'],
  ['inauguration','dpr'],['inauguration','ai-index'],['inauguration','siliguri'],
  ['inauguration','founder'],
  ['trap','siliguri'],['siliguri','indiaai'],['siliguri','nbu'],['siliguri','jgec'],
];
const EDGES: Edge[] = RAW_EDGES.map(([source, target]) => ({ source, target }));

const KIND_COLOR: Record<Node['kind'], string> = {
  foundation:'#FAF6EE',  pillar:'#F4A05E',     model:'#E87722',     dataset:'#C49544',
  eval:'#138808',        governance:'#FBE3CE', people:'#F4A05E',    event:'#A7461A',
  partner:'#8C2D2A',     sector:'#6F1D1B',     publication:'#FAF6EE',
};
const KIND_RADIUS: Record<Node['kind'], number> = {
  foundation:12, pillar:9, model:8, dataset:7, eval:8,
  governance:7, people:7, event:10, partner:6, sector:5, publication:8,
};
const KIND_LABEL: Record<Node['kind'], string> = {
  foundation:'foundation', pillar:'pillar', model:'open model', dataset:'open dataset',
  eval:'evaluation', governance:'governance', people:'people', event:'event',
  partner:'partner', sector:'sector', publication:'publication',
};

interface Pos { x: number; y: number; vx: number; vy: number }

const W = 1280, H = 760;

function seedPositions(nodes: Node[]): Map<string, Pos> {
  const pos = new Map<string, Pos>();
  const ringOrder: Node['kind'][] = ['foundation','pillar','event','model','dataset','eval','governance','people','publication','partner','sector'];
  const byKind = new Map<Node['kind'], Node[]>();
  nodes.forEach(n => {
    const arr = byKind.get(n.kind) ?? [];
    arr.push(n); byKind.set(n.kind, arr);
  });
  const cx = W / 2, cy = H / 2;
  let ringIdx = 0;
  for (const kind of ringOrder) {
    const arr = byKind.get(kind) ?? [];
    const ringR = Math.min(W, H) * (0.06 + ringIdx * 0.045);
    arr.forEach((n, i) => {
      const a = (i / Math.max(1, arr.length)) * Math.PI * 2 + (ringIdx * 0.35);
      pos.set(n.id, { x: cx + Math.cos(a) * ringR, y: cy + Math.sin(a) * ringR, vx: 0, vy: 0 });
    });
    ringIdx++;
  }
  return pos;
}

/** One physics step — repulsion + spring + center gravity + damping */
function step(pos: Map<string, Pos>, edges: Edge[], nodes: Node[], hovered: string | null) {
  const cx = W / 2, cy = H / 2;
  const REPEL = 2200;
  const SPRING = 0.018;
  const SPRING_LEN = 80;
  const CENTER = 0.004;
  const DAMP = 0.88;
  const MAX_V = 10;
  const NOISE = 2.6;        // strong Brownian drift — graph visibly breathes

  // Repulsion
  for (let i = 0; i < nodes.length; i++) {
    const a = pos.get(nodes[i].id)!;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = pos.get(nodes[j].id)!;
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist2 = dx*dx + dy*dy + 0.01;
      const f = REPEL / dist2;
      const dist = Math.sqrt(dist2);
      const fx = (dx / dist) * f, fy = (dy / dist) * f;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    }
  }
  // Springs
  for (const e of edges) {
    const a = pos.get(e.source); const b = pos.get(e.target);
    if (!a || !b) continue;
    const dx = b.x - a.x, dy = b.y - a.y;
    const dist = Math.sqrt(dx*dx + dy*dy) + 0.01;
    const f = SPRING * (dist - SPRING_LEN);
    const fx = (dx / dist) * f, fy = (dy / dist) * f;
    a.vx += fx; a.vy += fy;
    b.vx -= fx; b.vy -= fy;
  }
  // Center + Brownian noise + integrate
  for (const n of nodes) {
    const p = pos.get(n.id)!;
    p.vx += (cx - p.x) * CENTER;
    p.vy += (cy - p.y) * CENTER;
    // Slight drift to keep motion organic
    p.vx += (Math.random() - 0.5) * NOISE;
    p.vy += (Math.random() - 0.5) * NOISE;
    p.vx *= DAMP; p.vy *= DAMP;
    const v = Math.hypot(p.vx, p.vy);
    if (v > MAX_V) { p.vx = (p.vx / v) * MAX_V; p.vy = (p.vy / v) * MAX_V; }
    p.x += p.vx; p.y += p.vy;
    p.x = Math.max(30, Math.min(W - 30, p.x));
    p.y = Math.max(40, Math.min(H - 40, p.y));
  }
  // If a node is being hovered, anchor it gently to where it is — pretend the user is "holding" it
  if (hovered) {
    const p = pos.get(hovered);
    if (p) { p.vx *= 0.3; p.vy *= 0.3; }
  }
}

export function KnowledgeGraphTeaser() {
  const reduce = useReducedMotion();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const lineRefs = useRef<Map<number, SVGLineElement | null>>(new Map());
  const nodeRefs = useRef<Map<string, { circle: SVGCircleElement | null; glow: SVGCircleElement | null; ring: SVGCircleElement | null; text: SVGTextElement | null; bg: SVGCircleElement | null }>>(new Map());
  const positionsRef = useRef<Map<string, Pos>>(seedPositions(NODES));
  const hoveredRef = useRef<string | null>(null);
  const visibleRef = useRef<boolean>(true);

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Pre-warm sim with 80 steps so first paint isn't chaotic
  useMemo(() => {
    for (let i = 0; i < 80; i++) step(positionsRef.current, EDGES, NODES, null);
  }, []);

  // Visibility gate — pause sim when section is not on screen (perf)
  useEffect(() => {
    if (!containerRef.current) return;
    const io = new IntersectionObserver(
      (entries) => { visibleRef.current = entries[0]?.isIntersecting ?? true; },
      { threshold: 0, rootMargin: '200px 0px' },
    );
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, []);

  // The live loop — motion's useAnimationFrame is the canonical rAF in this project
  useAnimationFrame(() => {
    if (reduce) return;
    if (!visibleRef.current) return;
    step(positionsRef.current, EDGES, NODES, hoveredRef.current);

    // Apply positions directly to DOM (skip React reconciliation 60×/s)
    for (const n of NODES) {
      const p = positionsRef.current.get(n.id);
      if (!p) continue;
      const refs = nodeRefs.current.get(n.id);
      if (!refs) continue;
      const { circle, glow, ring, text, bg } = refs;
      if (circle) { circle.setAttribute('cx', String(p.x)); circle.setAttribute('cy', String(p.y)); }
      if (glow)   { glow.setAttribute('cx', String(p.x));   glow.setAttribute('cy', String(p.y));   }
      if (ring)   { ring.setAttribute('cx', String(p.x));   ring.setAttribute('cy', String(p.y));   }
      if (bg)     { bg.setAttribute('cx', String(p.x));     bg.setAttribute('cy', String(p.y));     }
      if (text)   {
        text.setAttribute('x', String(p.x));
        text.setAttribute('y', String(p.y + KIND_RADIUS[n.kind] + 14));
      }
    }
    EDGES.forEach((e, i) => {
      const a = positionsRef.current.get(e.source);
      const b = positionsRef.current.get(e.target);
      const line = lineRefs.current.get(i);
      if (!line || !a || !b) return;
      line.setAttribute('x1', String(a.x));
      line.setAttribute('y1', String(a.y));
      line.setAttribute('x2', String(b.x));
      line.setAttribute('y2', String(b.y));
    });
  });

  const connectedIds = (id: string) => {
    const set = new Set<string>([id]);
    EDGES.forEach(e => {
      if (e.source === id) set.add(e.target);
      if (e.target === id) set.add(e.source);
    });
    return set;
  };
  const hi = hoveredId ? connectedIds(hoveredId) : null;

  return (
    <div className="relative w-full" role="img" aria-label="The Centre's institutional knowledge graph — fifty nodes, one hundred and thirty connections — live force simulation">
      <svg ref={containerRef} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
        <defs>
          <radialGradient id="kg-bg-glow" cx="50%" cy="50%" r="65%">
            <stop offset="0%"   stopColor="#6F1D1B" stopOpacity="0.6" />
            <stop offset="60%"  stopColor="#4C0F0F" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2A0808" stopOpacity="0" />
          </radialGradient>
          <filter id="kg-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#kg-bg-glow)" />

        {/* Edges — live updated via ref */}
        <g>
          {EDGES.map((e, i) => {
            const onHi = hi && hi.has(e.source) && hi.has(e.target);
            const stroke = onHi ? '#F4A05E' : '#A7461A';
            const opacity = hi ? (onHi ? 0.9 : 0.06) : 0.28;
            const width = onHi ? 1.4 : 0.7;
            return (
              <line
                key={`${e.source}-${e.target}-${i}`}
                ref={(el) => { lineRefs.current.set(i, el); }}
                stroke={stroke}
                strokeWidth={width}
                style={{ opacity, transition: 'opacity 220ms ease-out, stroke 220ms ease-out, stroke-width 220ms ease-out' }}
              />
            );
          })}
        </g>

        {/* Nodes */}
        <g>
          {NODES.map((n) => {
            const isHi = hi ? hi.has(n.id) : true;
            const r = KIND_RADIUS[n.kind];
            const fill = KIND_COLOR[n.kind];
            return (
              <motion.g
                key={n.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                animate={{ opacity: isHi ? 1 : 0.18 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: easing.cinematic }}
                onMouseEnter={() => { setHoveredId(n.id); hoveredRef.current = n.id; }}
                onMouseLeave={() => { setHoveredId(null); hoveredRef.current = null; }}
                style={{ cursor: 'pointer' }}
              >
                {(n.kind === 'foundation' || n.kind === 'event') && (
                  <circle
                    ref={(el) => {
                      const cur = nodeRefs.current.get(n.id) ?? { circle: null, glow: null, ring: null, text: null, bg: null };
                      cur.glow = el;
                      nodeRefs.current.set(n.id, cur);
                    }}
                    r={r * 2.2} fill={fill}
                    opacity={isHi ? 0.18 : 0.05}
                    filter="url(#kg-glow-filter)"
                  />
                )}
                <circle
                  ref={(el) => {
                    const cur = nodeRefs.current.get(n.id) ?? { circle: null, glow: null, ring: null, text: null, bg: null };
                    cur.bg = el;
                    nodeRefs.current.set(n.id, cur);
                  }}
                  r={r + 1} fill="#4C0F0F" opacity={0.7}
                />
                <circle
                  ref={(el) => {
                    const cur = nodeRefs.current.get(n.id) ?? { circle: null, glow: null, ring: null, text: null, bg: null };
                    cur.circle = el;
                    nodeRefs.current.set(n.id, cur);
                  }}
                  r={r} fill={fill}
                />
                {n.kind === 'foundation' && (
                  <circle
                    ref={(el) => {
                      const cur = nodeRefs.current.get(n.id) ?? { circle: null, glow: null, ring: null, text: null, bg: null };
                      cur.ring = el;
                      nodeRefs.current.set(n.id, cur);
                    }}
                    r={r + 3} fill="none"
                    stroke={fill} strokeOpacity="0.4" strokeWidth="0.6"
                  />
                )}
                <text
                  ref={(el) => {
                    const cur = nodeRefs.current.get(n.id) ?? { circle: null, glow: null, ring: null, text: null, bg: null };
                    cur.text = el;
                    nodeRefs.current.set(n.id, cur);
                  }}
                  textAnchor="middle"
                  fontFamily="var(--font-spectral)"
                  fontSize={n.kind === 'foundation' ? 13 : n.kind === 'pillar' || n.kind === 'event' ? 11.5 : 10.5}
                  fontWeight={n.kind === 'foundation' ? 600 : 400}
                  fill="#FAF6EE"
                  style={{ pointerEvents: 'none', textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
                >
                  {n.label}
                </text>
              </motion.g>
            );
          })}
        </g>

        {/* Stats overlay */}
        <g>
          <text x={28} y={36} fontFamily="var(--font-inter)" fontSize="10" fontWeight="600" letterSpacing="0.22em" fill="#FBE3CE">
            COE · KNOWLEDGE GRAPH
          </text>
          <text x={28} y={54} fontFamily="var(--font-inter)" fontSize="9" letterSpacing="0.14em" fill="#F4A05E" opacity="0.7">
            {NODES.length} NODES  ·  {EDGES.length} EDGES  ·  LIVE
          </text>
        </g>
      </svg>

      <div
        className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-paper-200)]"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        {Object.entries(KIND_LABEL).map(([kind, label]) => (
          <span key={kind} className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: KIND_COLOR[kind as Node['kind']] }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
