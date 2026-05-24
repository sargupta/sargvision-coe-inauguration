# Deploy

The official site is a **static Next.js 14 build** (`output: 'export'`). It deploys to any static host. We use **Cloudflare Pages** with the GitHub integration so every push to `main` redeploys and every PR gets a preview URL.

---

## One-time setup — Cloudflare Pages

You need this once. ~3 minutes in the dashboard.

### 1. Create the Pages project

1. Go to **[Cloudflare Dashboard](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → Connect to Git**.
2. Authorise Cloudflare to read the GitHub repo. Pick **`sargupta/sargvision-coe-inauguration`** (or whatever the repo is named).
3. Project name: `sargvision-coe` (this becomes `sargvision-coe.pages.dev`).
4. Production branch: `main`.

### 2. Build settings

| Field | Value |
|---|---|
| **Framework preset** | `Next.js (Static HTML Export)` |
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Root directory** | *(leave blank)* |
| **Node version** | `20` *(set via env var `NODE_VERSION=20` if dropdown is missing)* |

### 3. Environment variables

Add under **Settings → Environment variables → Production**:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_GARDEN_URL` | `https://garden.coe.sargvision.ai` *(or whatever the Quartz second-brain URL is)* |
| `NODE_VERSION` | `20` |

Same for **Preview** (PR builds) — copy the same values.

### 4. Save → Deploy

First deploy runs ~3 minutes. When green, your site is at:

```
https://sargvision-coe.pages.dev
```

---

## Adding a custom domain (later)

1. **Settings → Custom domains → Set up a custom domain**
2. Enter your domain (e.g. `coe.sargvision.ai`).
3. If the domain is on Cloudflare DNS: one click, automatic certificate.
4. If on another DNS provider: Cloudflare shows the CNAME record to add.

DNS propagates in ~5 minutes. HTTPS auto-issued (Let's Encrypt + CF).

---

## The pipeline — what happens on every push

```
git push origin main
     │
     ├─→ GitHub Actions (./github/workflows/ci.yml)
     │      └─ tsc --noEmit + lint + npm run build + verify outputs
     │         (~3 min, blocks merge if it fails on a PR)
     │
     └─→ Cloudflare Pages
            └─ npm ci + npm run build + deploy out/ to edge
               (~3 min, live on https://sargvision-coe.pages.dev)
```

**On PR:** GitHub Actions runs the same build for sanity, and Cloudflare Pages publishes a **preview URL** (e.g. `https://abc1234.sargvision-coe.pages.dev`) commented automatically on the PR.

**On merge to `main`:** Cloudflare Pages deploys to the production URL.

**Rollback:** Cloudflare Pages → Deployments → "Rollback to this deployment" — one click, near-instant.

---

## Local dev mirror

```bash
npm install
npm run dev          # http://localhost:3030
```

Test the production build locally:

```bash
npm run build        # → ./out
npx serve out -p 4040   # http://localhost:4040
```

The CI workflow `Verify output` step asserts the same artifacts exist locally that Cloudflare expects — `out/index.html`, `out/press/DPR-v1.0.pdf`, `out/dpr/executive-summary.pdf`. If you change the build, run `npm run build && ls out/` to confirm before pushing.

---

## When we need server-side features

If we add an API route, server action, or middleware later, switch off static export:

1. Remove `output: 'export'` from `next.config.mjs`.
2. Switch Cloudflare Pages framework preset to `Next.js` (Workers runtime) — uses `@cloudflare/next-on-pages` adapter under the hood.
3. Add any secrets to **Settings → Environment variables → Production** (and **Preview**).

The current architecture is intentionally static — RSVP submits via `mailto:`, the Knowledge Garden is a separate Quartz site, the DPR PDFs are pre-built files. Keep it static unless we genuinely need a server.

---

## Performance posture

- **First Load JS:** 433 KB (R3F + GSAP for the hero + Assembly). Cached aggressively at the CF edge.
- **Hero LCP target:** under 2.5 s on a mid-tier mobile connection.
- **DPR PDF:** 16 MB. Served from CF edge — first download ~3 s on broadband; subsequent users hit cache. If usage spikes, move PDFs to Cloudflare R2 + a signed URL.
- **Reduced-motion:** the WebGL topographic hero, the GSAP pinned narratives, and the live knowledge graph all degrade gracefully — content remains accessible.
- **WCAG 2.2 AA.** Skip-to-content link in `app/layout.tsx`. Focus-visible outlines on every interactive element.

---

## Press / DPR release workflow

When a new DPR version drops:

1. Place new file at `public/press/DPR-vX.Y.pdf`.
2. Regenerate Executive Summary: extract front-matter + Ch 1 to `public/dpr/executive-summary.pdf`. (See `scripts/extract-exec-summary.py` *— TODO add this once we have a stable cadence.*)
3. Update version references in `components/sections/press-kit.tsx` and `components/layout/sticky-top-bar.tsx`.
4. Commit + push. Cloudflare redeploys.
5. The old PDF stays in repo history if you need to roll back.
