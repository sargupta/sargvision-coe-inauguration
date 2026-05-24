# SARGVISION AI Centre of Excellence — Official Site

The official website of the **SARGVISION AI Centre of Excellence for Eastern India**, inaugurating in Siliguri on **21 June 2026**.

This is a self-published institutional site. It carries the Centre's vision and mission, the Detailed Project Report, the inauguration programme, and the institutional response form. Built as a static, edge-deployable Next.js 14 application.

পূর্ব ভারতের জন্য কৃত্রিম বুদ্ধিমত্তা উৎকর্ষ কেন্দ্রের অফিসিয়াল ওয়েবসাইট।

---

## What this is

- **Institutional identity** — Bengal Civic v2 palette (Saffron + Maroon + Warm Paper), bilingual Spectral + Noto Serif Bengali typography, ceremonial pacing, no startup tropes
- **Cinematic scroll narratives** — GSAP ScrollTrigger pinned sequences for the *Capability Trap → Vision zoom* and the *Assembly* (a satellite-build-style choreography where the Centre's architecture assembles piece by piece)
- **WebGL topographic hero** — React Three Fiber, procedural relief of Eastern India with a saffron volumetric beam rising from Siliguri
- **Live force-directed knowledge graph** — 50 nodes, 130 edges, continuous physics simulation
- **Persona Router** — 7 audience tiles (state govt, union ministry, academic, industry, philanthropy, press, public), each persists the audience to `sessionStorage` and pre-fills the RSVP form
- **Wax-seal scratch-to-reveal** download interaction for the Detailed Project Report
- **Bilingual everywhere** — English + Bangla pairings at every hero moment

## Stack

- **Next.js 14** App Router · TypeScript · Tailwind v4 (CSS-first `@theme` tokens)
- **motion/react** (Framer Motion v12) for component motion · **GSAP** + ScrollTrigger for pinned narratives · **Lenis** for smooth scroll
- **React Three Fiber** + `@react-three/drei` + `@paper-design/shaders-react` for the hero
- **Static export** (`output: 'export'`) — deploys to any static host (Cloudflare Pages, Vercel, Netlify, GitHub Pages)

## Run locally

```bash
npm install
npm run dev          # http://localhost:3030
```

Optional `.env.local`:

```bash
# Override the Knowledge Garden link (Quartz second-brain). Defaults to prod URL.
NEXT_PUBLIC_GARDEN_URL=http://localhost:8080
```

## Build

```bash
npm run build        # → ./out (static)
npx serve out        # serve the production build locally
```

## Deploy

See [DEPLOY.md](./DEPLOY.md) for step-by-step Cloudflare Pages setup. TL;DR:
1. Push to GitHub `main`
2. Cloudflare Pages → Create a project → Connect to Git → select this repo
3. Framework preset: **Next.js (Static HTML Export)** · Build command: `npm run build` · Output directory: `out`
4. Deploy. CF auto-redeploys on every push to `main`; every PR gets a preview URL.

## License

[MIT](./LICENSE). © 2026 SARGVISION Intelligence Pvt. Ltd.
