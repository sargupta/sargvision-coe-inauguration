import type { Config } from 'tailwindcss';

// Tailwind v4 reads tokens from `@theme` in app/globals.css.
// This file is intentionally minimal — kept for IDE/linter compatibility.
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
};

export default config;
