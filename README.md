# BraSizePro (`brasizepro.com`)

**BraSizePro** is a privacy-first, browser-side bra sizing calculator and plain-English fitting library built with React, Vite, TypeScript, and Tailwind CSS. Every calculation runs locally in the visitor's browser—measurements are never uploaded, logged, or stored on a server.

The site consists of **17 canonical pages** (1 homepage, 1 dual-mode calculator, 8 distinct educational guides, and 7 trust/policy pages), plus a branded `404.html` page. All routes are statically prerendered at build time into `dist/` for search crawlers and instant first-paint rendering.

---

## Core Tool & Homepage

| Page | URL | Description |
| --- | --- | --- |
| **Homepage** | https://brasizepro.com/ | Overview of BraSizePro, key sizing truths (skipping the +4 rule, proportional cup volume, regional tag splits), and directory linking to the calculator and all eight fitting guides. |
| **Bra Size Calculator** | https://brasizepro.com/bra-size-calculator | Dual-mode, browser-only calculator supporting **Basic Mode** (2 measurements: snug underbust & standing bust) and **Advanced Mode** (6 measurements: loose, snug, tight underbust + standing, leaning, lying bust). Converts between inches and centimetres, displays **US, UK, EU tag-equivalent, and AU/NZ** sizes, sister sizes, alternative starting sizes, step-by-step math explanations, a highlighted cup difference chart, EN 13402-3 comparison notes, copy-to-clipboard summary, and common calculator FAQs. |

---

## Eight Fitting Guides

Each guide answers one specific question without duplicated formulas or filler, and includes a quick-answer summary, relatable opening hook, inline primary source citations, and visible FAQs matching structured data.

| # | Guide | URL | Description |
| --- | --- | --- | --- |
| 01 | **How to Measure Your Bra Size at Home** | https://brasizepro.com/how-to-measure-bra-size | Step-by-step home measuring guide (preparation, tape placement diagram, posture, relaxed exhale cues, string-and-ruler fallback, and common mistakes to avoid). Includes `HowTo` structured data. |
| 02 | **How to Measure Your Bra Cup Size** | https://brasizepro.com/how-to-measure-bra-cup-size | Explains how bust-minus-band differences map to cup letters, why standing alone can underestimate softer or projected tissue, 3-angle bust comparison diagram, three worked math examples, asymmetry tips, and cup myths debunked. |
| 03 | **International Bra Size Chart and Conversion Guide** | https://brasizepro.com/international-bra-size-chart | Interactive column-highlighting band and cup conversion charts (AA to UK K) across US, UK, EU physical tags, and AU/NZ, plus a separate **EN 13402-3** metric cup interval table (2 cm steps) explaining why metric standards drift from inch-based tags. |
| 04 | **Bra Sister Sizes Explained** | https://brasizepro.com/bra-sister-sizes | Explains how band-up/cup-down sister sizes preserve cup volume, includes a diagonal volume diagram, common sister-size families table, US/UK conversion ordering rules, and why to stop at one step away. |
| 05 | **How to Know If Your Bra Fits Correctly** | https://brasizepro.com/how-to-know-if-your-bra-fits | Scoop-and-swoop instructions, an **interactive 7-point self-fit checklist**, and a symptom-to-fix troubleshooting table covering riding bands, overflow, gaping cups, floating gores, digging straps, and poking underwires. |
| 06 | **Understanding Bra Sizes Across Different Brands** | https://brasizepro.com/bra-sizing-by-brand | Searchable, region-filterable reference comparing documented sizing rules and quirks across **8 major brands**: Victoria's Secret, Wacoal, Marks & Spencer (skips FF), Zivame, ThirdLove (+2/+3 & half cups), Lane Bryant / Cacique (extra F cup after DDD), SKIMS, and Clovia (+4/+5 chart note). |
| 07 | **Bra Measurements in Inches and Centimetres** | https://brasizepro.com/bra-measurements-inches-centimeters | Exact `1 in = 2.54 cm` lookup table (26–50 in), decimal rounding rules at in-between boundaries (e.g., `32.5"`), EU band offset tips, and why using a `2.5` shortcut causes sizing drift. |
| 08 | **Understanding Bra Band and Cup Sizes** | https://brasizepro.com/understanding-bra-band-and-cup-sizes | Anatomy of a bra label (`34D`), why cup letters are proportional rather than fixed sizes (`32D` vs `36D`), why the band carries ~80% of support, shallow vs. projected shapes, and elastic care over time. |

---

## Trust, Transparency & Policy Pages

| Page | URL | Description |
| --- | --- | --- |
| **About BraSizePro** | https://brasizepro.com/about | Site mission, why there is one focused calculator instead of duplicate tools, privacy-first design, and honest scope limits. |
| **Contact BraSizePro** | https://brasizepro.com/contact | Direct editorial contact email (`hello@brasizepro.com`) for chart corrections, broken links, or accessibility feedback (no backend form). |
| **Privacy Policy** | https://brasizepro.com/privacy-policy | Plain-language disclosure confirming calculator measurements stay in browser memory, plus hosting logs, cookies, and future advertising consent notes. |
| **Terms of Use** | https://brasizepro.com/terms-of-use | Informational scope, attribution rules, trademark references, and limitation of liability. |
| **Sizing & Content Disclaimer** | https://brasizepro.com/disclaimer | Explains why online estimates are starting points rather than guaranteed fit or medical advice. |
| **Editorial and Methodology Policy** | https://brasizepro.com/editorial-policy | Writing standards, Basic vs. Advanced formula disclosures, and chart update practices. |
| **Sources and References** | https://brasizepro.com/sources-and-references | Full bibliography covering **EN 13402-3** (CEN / iTeh), UK double-letter conventions, the six-measurement fitting framework, and all eight official brand size guides. |

---

## Key Features

- **Privacy-First Calculations:** Zero user accounts, zero databases, and zero measurement uploads.
- **Light & Dark Themes:** Warm Alabaster (light) and Evening Linen (warm charcoal dark) themes with system-preference detection, flash-free reload persistence (`localStorage`), and WCAG AA contrast verified across both palettes.
- **Accessibility:** Semantic landmarks, skip-to-content link, `aria-live` status announcements, Escape-to-close mobile menu with focus return, `<noscript>` fallback note on the calculator, and reduced-motion support.
- **SEO, AEO & GEO Ready:**
  - Static HTML prerendering for all 17 routes + `dist/404.html` (`noindex, follow`) via `scripts/prerender.tsx`.
  - `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, and `CNAME` (`brasizepro.com`).
  - Route-specific OpenGraph / Twitter cards with WebP images, canonical links, and valid JSON-LD (`WebSite`, `Organization`, `BreadcrumbList`, `WebApplication`, `Article` with `citation`, `HowTo`, and `FAQPage`).

---

## Useful Commands

```bash
# Start development server on port 3000
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle and prerender all 17 routes + 404.html into dist/
npm run build

# Preview production build locally
npm run preview
```

## Deploy to GitHub Pages

1. Push the repository to GitHub with `main` as the default branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds and prerenders all 17 static routes, `CNAME` (`brasizepro.com`), `.nojekyll`, and `404.html` into `dist/`, then publishes automatically on every push to `main`.
4. `404.html` redirects known legacy paths (e.g., `/calculator` → `/bra-size-calculator`, `/size-chart` → `/international-bra-size-chart`) and case/trailing-slash mismatches directly to their canonical URLs, while unknown paths render the branded `noindex, follow` 404 page instead of redirecting blindly to the homepage.

For DNS and redirect details when replacing legacy URLs on `brasizepro.com`, see [`MIGRATION.md`](./MIGRATION.md).
