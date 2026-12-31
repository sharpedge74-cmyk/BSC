/**
 * Zero-dependency build-time static HTML prerenderer for BraSizePro.
 * Generates crawlable static HTML for all 17 canonical routes in dist/ with
 * unique <title>, <meta name="description">, <link rel="canonical">,
 * OpenGraph/Twitter tags, route-specific JSON-LD, and full semantic body HTML.
 */

import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { buildStructuredData, ROUTES } from '../src/data/routes';
import { LAST_REVIEWED_DATE, SITE_URL } from '../src/data/sizingData';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
}

const templateHtml = fs.readFileSync(templatePath, 'utf-8');

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaTag(html: string, pattern: RegExp, replacement: string): string {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

let generatedCount = 0;

for (const route of ROUTES) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const ogImageUrl = `${SITE_URL}${route.ogImage}`;
  const ogType = route.schemaType === 'Article' ? 'article' : 'website';
  const renderedApp = renderToString(React.createElement(App, { initialPath: route.path }));
  const jsonLdScripts = buildStructuredData(route)
    .map(
      (block) =>
        `    <script type="application/ld+json" data-brasizepro-schema="true">${JSON.stringify(block)}</script>`,
    )
    .join('\n');

  let html = templateHtml;
  html = replaceMetaTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
  html = replaceMetaTag(
    html,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${ogType}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`,
  );
  html = replaceMetaTag(
    html,
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
  );
  html = html.replace('</head>', `${jsonLdScripts}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${renderedApp}</div>`);

  // Output extensionless .html files (e.g. dist/bra-size-calculator.html) so GitHub Pages
  // serves clean URLs without forcing a 301 redirect to a trailing slash (/).
  const targetFile =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, `${route.path.replace(/^\/+/, '')}.html`);

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, 'utf-8');
  generatedCount += 1;
}

// Branded static 404 page + smart single-hop redirector for GitHub Pages (CNAME: brasizepro.com)
const ghPagesRedirectScript = `    <script>
      (function () {
        var raw = (window.location.pathname || '/').replace(/\\/+$/, '').toLowerCase() || '/';
        var canonical = ${JSON.stringify(ROUTES.map((r) => r.path))};
        var redirects = {
          '/calculator': '/bra-size-calculator',
          '/bra-calculator': '/bra-size-calculator',
          '/cup-size-calculator': '/bra-size-calculator',
          '/band-size-calculator': '/bra-size-calculator',
          '/bust-size-calculator': '/bra-size-calculator',
          '/bra-measurement-calculator': '/bra-size-calculator',
          '/measure-bra-size': '/how-to-measure-bra-size',
          '/how-to-measure': '/how-to-measure-bra-size',
          '/measuring-guide': '/how-to-measure-bra-size',
          '/cup-size-chart': '/how-to-measure-bra-cup-size',
          '/measure-cup-size': '/how-to-measure-bra-cup-size',
          '/bra-cup-sizes': '/how-to-measure-bra-cup-size',
          '/bra-size-chart': '/international-bra-size-chart',
          '/size-chart': '/international-bra-size-chart',
          '/us-to-uk-bra-size': '/international-bra-size-chart',
          '/eu-bra-size-chart': '/international-bra-size-chart',
          '/au-bra-size-chart': '/international-bra-size-chart',
          '/conversion-chart': '/international-bra-size-chart',
          '/sister-size-calculator': '/bra-sister-sizes',
          '/sister-size-chart': '/bra-sister-sizes',
          '/sister-sizes': '/bra-sister-sizes',
          '/fit-guide': '/how-to-know-if-your-bra-fits',
          '/bra-fit-checklist': '/how-to-know-if-your-bra-fits',
          '/bra-fit-problems': '/how-to-know-if-your-bra-fits',
          '/victorias-secret-bra-size-calculator': '/bra-sizing-by-brand',
          '/wacoal-size-calculator': '/bra-sizing-by-brand',
          '/marks-and-spencer-size-chart': '/bra-sizing-by-brand',
          '/zivame-bra-size-calculator': '/bra-sizing-by-brand',
          '/thirdlove-size-chart': '/bra-sizing-by-brand',
          '/lane-bryant-size-chart': '/bra-sizing-by-brand',
          '/skims-size-chart': '/bra-sizing-by-brand',
          '/clovia-bra-size-calculator': '/bra-sizing-by-brand',
          '/cm-to-inches-bra-size': '/bra-measurements-inches-centimeters',
          '/bra-size-in-cm': '/bra-measurements-inches-centimeters',
          '/inches-to-cm': '/bra-measurements-inches-centimeters',
          '/how-bra-sizes-work': '/understanding-bra-band-and-cup-sizes',
          '/band-vs-cup': '/understanding-bra-band-and-cup-sizes',
          '/what-is-my-bra-size': '/understanding-bra-band-and-cup-sizes',
          '/about-us': '/about',
          '/contact-us': '/contact',
          '/privacy': '/privacy-policy',
          '/terms': '/terms-of-use'
        };
        var target = redirects[raw] || (raw.indexOf('/brand-charts/') === 0 ? '/bra-sizing-by-brand' : null);
        if (!target && canonical.indexOf(raw) !== -1 && raw !== window.location.pathname) {
          target = raw;
        }
        if (target && target !== window.location.pathname) {
          window.location.replace(target + window.location.search + window.location.hash);
        }
      })();
    </script>`;

const notFoundTitle = 'Page Not Found | BraSizePro';
const notFoundDescription =
  'The requested BraSizePro page could not be found. Visit our bra size calculator or browse our eight fitting guides.';
const notFoundApp = renderToString(React.createElement(App, { initialPath: '/404' }));

let notFoundHtml = templateHtml;
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<title>[\s\S]*?<\/title>/,
  `<title>${escapeAttr(notFoundTitle)}</title>`,
);
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
  `<meta name="description" content="${escapeAttr(notFoundDescription)}" />`,
);
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
  `<meta property="og:title" content="${escapeAttr(notFoundTitle)}" />`,
);
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
  `<meta property="og:description" content="${escapeAttr(notFoundDescription)}" />`,
);
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
  `<meta name="twitter:title" content="${escapeAttr(notFoundTitle)}" />`,
);
notFoundHtml = replaceMetaTag(
  notFoundHtml,
  /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
  `<meta name="twitter:description" content="${escapeAttr(notFoundDescription)}" />`,
);
notFoundHtml = notFoundHtml.replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/, '');
notFoundHtml = notFoundHtml.replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/, '');
notFoundHtml = notFoundHtml.replace(
  '</head>',
  `    <meta name="robots" content="noindex, follow" />\n${ghPagesRedirectScript}\n  </head>`,
);
notFoundHtml = notFoundHtml.replace('<div id="root"></div>', `<div id="root">${notFoundApp}</div>`);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

// Clean, strictly Google/Bing-compliant sitemap.xml generated from ROUTES.
// Omits deprecated tags (changefreq, priority, image:title, image:caption) and redundant
// single-language hreflang tags. Only includes <image:image> on pages that actually render a photo.
const PAGE_IMAGES: Record<string, string> = {
  '/': `${SITE_URL}/src/assets/images/hero_measuring_tape.webp`,
  '/how-to-measure-bra-size': `${SITE_URL}/src/assets/images/guide_home_measuring.webp`,
  '/bra-sizing-by-brand': `${SITE_URL}/src/assets/images/guide_brand_textiles.webp`,
  '/bra-measurements-inches-centimeters': `${SITE_URL}/src/assets/images/guide_precision_ruler.webp`,
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const sitemapEntries = ROUTES.map((route) => {
  const loc = `${SITE_URL}${route.path}`;
  const imgUrl = PAGE_IMAGES[route.path];
  const lines = [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${LAST_REVIEWED_DATE}</lastmod>`,
  ];
  if (imgUrl) {
    lines.push(
      '    <image:image>',
      `      <image:loc>${escapeXml(imgUrl)}</image:loc>`,
      '    </image:image>',
    );
  }
  lines.push('  </url>');
  return lines.join('\n');
}).join('\n');

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  sitemapEntries,
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.resolve(process.cwd(), 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Static HTML forwarding files for legacy URLs (excluded from sitemap.xml, no noindex).
const LEGACY_FORWARDS: Record<string, string> = {
  'bra-size-to-bust-size-chart': 'understanding-bra-band-and-cup-sizes#bust-size-chart',
  'bra-size-to-measurements': 'understanding-bra-band-and-cup-sizes#bust-size-chart',
  'bra-cup-size-guide': 'how-to-measure-bra-cup-size',
  'first-bra-calculator': 'bra-size-calculator',
  'bra-fit-checker': 'how-to-know-if-your-bra-fits',
  'signs-your-bra-doesnt-fit': 'how-to-know-if-your-bra-fits',
  'sister-sizing-explained': 'bra-sister-sizes',
  'how-bra-sizes-are-determined': 'understanding-bra-band-and-cup-sizes',
  'bra-sizing-methodology': 'understanding-bra-band-and-cup-sizes',
  'are-bra-sizes-universal': 'bra-sizing-by-brand',
  'brand-size-converter': 'bra-sizing-by-brand',
  'how-to-measure-bra-size-at-home': 'how-to-measure-bra-size',
  'bra-measurement-chart': 'bra-measurements-inches-centimeters',
};

let forwardCount = 0;
for (const [oldSlug, targetPath] of Object.entries(LEGACY_FORWARDS)) {
  const targetUrl = `${SITE_URL}/${targetPath}`;
  const forwardHtml = [
    '<!doctype html>',
    '<html lang="en">',
    '  <head>',
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    '    <title>Page Moved | BraSizePro</title>',
    `    <meta http-equiv="refresh" content="0; url=${escapeAttr(targetUrl)}" />`,
    `    <link rel="canonical" href="${escapeAttr(targetUrl)}" />`,
    '  </head>',
    '  <body style="font-family: system-ui, -apple-system, sans-serif; background: #faf9f7; color: #1a1918; margin: 0; padding: 4rem 1.5rem; text-align: center;">',
    '    <main style="max-width: 36rem; margin: 0 auto;">',
    '      <h1 style="font-size: 1.5rem; margin: 0 0 1rem;">This page has moved</h1>',
    '      <p style="color: #524d47; line-height: 1.6;">',
    `        If you are not redirected automatically, continue to <a href="${escapeAttr(targetUrl)}" style="color: #1e3a5f; text-decoration: underline;">${escapeAttr(targetUrl)}</a>.`,
    '      </p>',
    '    </main>',
    '  </body>',
    '</html>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, `${oldSlug}.html`), forwardHtml, 'utf-8');
  forwardCount += 1;
}

console.log(
  `Prerendered ${generatedCount} static HTML pages, ${forwardCount} forwarding pages, 404.html, and clean sitemap.xml`,
);
