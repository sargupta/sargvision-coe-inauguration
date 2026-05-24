/**
 * Bengal Civic v2 — design tokens as TS export
 * Mirror of @theme in app/globals.css. Use for inline R3F / shader / canvas code
 * where Tailwind classes don't reach.
 */
export const bengalCivic = {
  saffron: { 900: '#A7461A', 700: '#E87722', 500: '#F4A05E', 100: '#FBE3CE' },
  maroon:  { 900: '#4C0F0F', 700: '#6F1D1B', 500: '#8C2D2A' },
  paper:   { DEFAULT: '#FAF6EE', 100: '#F2EDDE', 200: '#E8E0CC' },
  ink:     { 900: '#1A1814', 600: '#4A4540', 400: '#8A857C', 200: '#D6D1C5', 50: '#EFEAE0' },
  positive: '#138808',
  font: {
    spectral:    'var(--font-spectral)',
    sourceSerif: 'var(--font-source-serif)',
    noto:        'var(--font-noto-bengali)',
    inter:       'var(--font-inter)',
    mono:        'var(--font-plex-mono)',
  },
};

export const easing = {
  cinematic: [0.22, 1, 0.36, 1] as [number, number, number, number],
  silk:      [0.65, 0, 0.35, 1] as [number, number, number, number],
  snap:      [0.35, 0.2, 0.14, 0.95] as [number, number, number, number],
};
