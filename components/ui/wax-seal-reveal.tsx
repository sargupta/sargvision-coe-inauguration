'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import { easing } from '@/lib/tokens';

/**
 * WaxSealReveal — a ceremonial download interaction.
 *
 * A maroon wax seal covers the DPR download CTA. The user drags across the
 * seal to "break" it — canvas erases under the cursor with a soft brush.
 * At ~55% erased, the seal cracks open and the DPR download button is revealed.
 *
 * Honours prefers-reduced-motion by skipping the scratch and rendering the
 * download button immediately.
 */

interface Props {
  href: string;
  /** What the user is downloading once the seal breaks */
  fileLabel: string;        // e.g. "Detailed Project Report v1.0"
  fileMeta: string;         // e.g. "190 pages · 14 MB · PDF"
  className?: string;
}

const WIDTH = 520;
const HEIGHT = 280;
const BRUSH_RADIUS = 32;
const THRESHOLD = 0.45;     // 45% scratched → reveal

export function WaxSealReveal({ href, fileLabel, fileMeta, className }: Props) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);
  const [revealed, setRevealed] = useState(reduce);

  const paintSeal = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.globalCompositeOperation = 'source-over';
    // Background wax (maroon)
    const grd = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 30, WIDTH / 2, HEIGHT / 2, WIDTH * 0.65);
    grd.addColorStop(0, '#8C2D2A');
    grd.addColorStop(0.6, '#4C0F0F');
    grd.addColorStop(1, '#2A0808');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Wax texture — random specks
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * WIDTH;
      const y = Math.random() * HEIGHT;
      const r = Math.random() * 1.4;
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Embossed seal — concentric rings
    ctx.strokeStyle = '#A7461A';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(WIDTH / 2, HEIGHT / 2, 78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(250,246,238,0.35)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(WIDTH / 2, HEIGHT / 2, 68, 0, Math.PI * 2);
    ctx.stroke();

    // Centre monogram
    ctx.fillStyle = '#FAF6EE';
    ctx.font = "700 38px 'Spectral', serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SV·CoE', WIDTH / 2, HEIGHT / 2 - 2);
    ctx.font = "600 9px 'Inter', sans-serif";
    ctx.fillStyle = 'rgba(250,246,238,0.7)';
    ctx.fillText('SARGVISION · 2026', WIDTH / 2, HEIGHT / 2 + 26);

    // Instructions
    ctx.font = "600 10px 'Inter', sans-serif";
    ctx.fillStyle = 'rgba(250,246,238,0.55)';
    ctx.fillText('SCRATCH TO BREAK THE SEAL', WIDTH / 2, HEIGHT - 24);
  }, []);

  // Paint the seal once on mount
  useEffect(() => {
    if (reduce) return;
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    paintSeal(ctx);
  }, [paintSeal, reduce]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * WIDTH;
    const y = ((clientY - rect.top) / rect.height) * HEIGHT;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    const grad = ctx.createRadialGradient(x, y, 0, x, y, BRUSH_RADIUS);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.5)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const checkProgress = useCallback(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    // Sample at lower resolution for perf
    const data = ctx.getImageData(0, 0, WIDTH, HEIGHT).data;
    let cleared = 0;
    const total = WIDTH * HEIGHT;
    // Step by 4 (R) every 4 pixels (16 stride) — ~25k samples
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared++;
    }
    const ratio = cleared / (total / 4);
    if (ratio > THRESHOLD) setRevealed(true);
  }, []);

  const handleMove = useCallback(
    (e: PointerEvent) => {
      if (!draggingRef.current) return;
      scratchAt(e.clientX, e.clientY);
    },
    [scratchAt],
  );
  const handleUp = useCallback(() => {
    draggingRef.current = false;
    checkProgress();
  }, [checkProgress]);

  useEffect(() => {
    if (reduce) return;
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [handleMove, handleUp, reduce]);

  return (
    <div className={`relative w-full max-w-[520px] mx-auto ${className ?? ''}`}>
      <div className="relative" style={{ aspectRatio: `${WIDTH}/${HEIGHT}` }}>
        {/* Underlying reveal — the download CTA */}
        <div className="absolute inset-0 bg-[color:var(--color-paper)] border border-[color:var(--color-maroon-900)] flex flex-col items-center justify-center px-10 text-center">
          <div
            className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-saffron-900)] mb-3"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 700 }}
          >
            The Document
          </div>
          <div
            className="text-2xl md:text-3xl text-[color:var(--color-maroon-900)] mb-2"
            style={{ fontFamily: 'var(--font-spectral)', fontWeight: 600 }}
          >
            {fileLabel}
          </div>
          <div
            className="text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-600)] mb-6"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            {fileMeta}
          </div>
          <a
            href={href}
            download
            className="inline-flex items-center gap-2 bg-[color:var(--color-maroon-900)] hover:bg-[color:var(--color-saffron-900)] text-[color:var(--color-paper)] px-6 py-3 text-sm uppercase tracking-[0.16em] transition-colors"
            style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
          >
            <Download className="w-4 h-4" aria-hidden />
            <span>Download</span>
          </a>
        </div>

        {/* Wax seal layer — fades + scales away on reveal */}
        {!reduce && (
          <motion.canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none touch-none"
            style={{ pointerEvents: revealed ? 'none' : 'auto' }}
            initial={false}
            animate={revealed ? { opacity: 0, scale: 1.06, rotate: -2 } : { opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: easing.cinematic }}
            onPointerDown={(e) => {
              draggingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
          />
        )}
      </div>

      <p
        className="mt-4 text-xs italic text-center text-[color:var(--color-ink-600)]"
        style={{ fontFamily: 'var(--font-spectral)' }}
      >
        {revealed || reduce
          ? 'The seal is broken. The document is yours to read.'
          : 'Click and drag across the wax to break the seal.'}
      </p>
    </div>
  );
}
