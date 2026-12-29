# BraSizePro.com — Domain Migration & 301 Redirect Guide

This guide prepares the switch from any previous `brasizepro.com` site structure to the new 17-route BraSizePro architecture. Apply permanent **301 redirects** at your web server, CDN, or host layer (Cloudflare, Netlify, Vercel, or Nginx) so there are **zero redirect chains** and unrelated pages are never dumped onto the homepage.

## 1. Canonical Final Architecture (17 Routes)

- `/` — Homepage
- `/bra-size-calculator` — Bra Size Calculator (Basic + Advanced modes)
- `/how-to-measure-bra-size` — Guide 1: How to Measure Your Bra Size at Home
- `/how-to-measure-bra-cup-size` — Guide 2: How to Measure Your Bra Cup Size
- `/international-bra-size-chart` — Guide 3: International Bra Size Chart and Conversion Guide
- `/bra-sister-sizes` — Guide 4: Bra Sister Sizes Explained
- `/how-to-know-if-your-bra-fits` — Guide 5: How to Know If Your Bra Fits Correctly
- `/bra-sizing-by-brand` — Guide 6: Understanding Bra Sizes Across Different Brands
- `/bra-measurements-inches-centimeters` — Guide 7: Bra Measurements in Inches and Centimetres
- `/understanding-bra-band-and-cup-sizes` — Guide 8: Understanding Bra Band and Cup Sizes
- `/about` — About Us
- `/contact` — Contact Us
- `/privacy-policy` — Privacy Policy
- `/terms-of-use` — Terms of Use
- `/disclaimer` — Disclaimer
- `/editorial-policy` — Editorial and Methodology Policy
- `/sources-and-references` — Sources and References

## 2. Recommended Legacy URL → New URL 301 Mapping

Audit your live Search Console URLs and sitemap export against this table before cutover:

| Legacy URL Pattern | Status | Target Destination | Reason |
|---|---|---|---|
| `/calculator`, `/bra-calculator`, `/cup-size-calculator`, `/band-size-calculator`, `/bust-size-calculator`, `/bra-measurement-calculator` | 301 | `/bra-size-calculator` | Consolidate overlapping calculator synonyms into one tool |
| `/measure-bra-size`, `/how-to-measure`, `/measuring-guide` | 301 | `/how-to-measure-bra-size` | Single home-measuring intent page |
| `/cup-size-chart`, `/measure-cup-size`, `/bra-cup-sizes` | 301 | `/how-to-measure-bra-cup-size` | Single cup-measurement guide |
| `/bra-size-chart`, `/size-chart`, `/us-to-uk-bra-size`, `/eu-bra-size-chart`, `/au-bra-size-chart`, `/conversion-chart` | 301 | `/international-bra-size-chart` | Consolidate regional charts |
| `/sister-size-calculator`, `/sister-size-chart`, `/sister-sizes` | 301 | `/bra-sister-sizes` | Merge sister-size intent |
| `/fit-guide`, `/bra-fit-checklist`, `/bra-fit-problems` | 301 | `/how-to-know-if-your-bra-fits` | Merge fit symptoms and checklists |
| `/victorias-secret-bra-size-calculator`, `/wacoal-size-calculator`, `/marks-and-spencer-size-chart`, `/zivame-bra-size-calculator`, `/thirdlove-size-chart`, `/lane-bryant-size-chart`, `/skims-size-chart`, `/clovia-bra-size-calculator`, `/brand-charts/*` | 301 | `/bra-sizing-by-brand` | Retire thin doorway brand pages |
| `/cm-to-inches-bra-size`, `/bra-size-in-cm`, `/inches-to-cm` | 301 | `/bra-measurements-inches-centimeters` | Consolidate unit-conversion intent |
| `/how-bra-sizes-work`, `/band-vs-cup`, `/what-is-my-bra-size` | 301 | `/understanding-bra-band-and-cup-sizes` | Single foundational explainer |
| `/about-us` | 301 | `/about` | Match final trust route |
| `/contact-us` | 301 | `/contact` | Match final trust route |
| `/privacy` | 301 | `/privacy-policy` | Match final trust route |
| `/terms` | 301 | `/terms-of-use` | Match final trust route |
| Thin tag/category/author/search/pagination archives with zero links | 410 Gone | *(retire)* | Clean crawl budget, avoid soft-404s |

## 3. Pre-Launch Checklist

1. Replace the placeholder contact email (`hello@brasizepro.com`) in `/src/data/sizingData.ts` with your active domain inbox.
2. Export all indexed URLs from Google Search Console on the existing site and verify every URL with backlinks or impressions maps directly (1 hop) to the table above.
3. Configure SPA history fallback so direct visits to routes like `/bra-size-calculator` serve `index.html` with HTTP `200` (while unknown paths are handled cleanly with `noindex`).
4. Consider adding a build-time static prerender plugin (e.g., Playwright/Vite prerender) during hosting CI if you want raw HTML snapshots for crawlers that do not execute JavaScript.
5. Run `npm run build` and deploy `dist/` over HTTPS to `https://brasizepro.com`.
6. Confirm HTTP → HTTPS and `www` → non-`www` (or preferred canonical host) 301 redirects match `SITE_URL` (`https://brasizepro.com`).
7. Submit `https://brasizepro.com/sitemap.xml` in Google Search Console and verify `robots.txt` accessibility.
8. Monitor Search Console coverage, 404 errors, and Core Web Vitals for 30 days after launch.
