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
import { SITE_URL } from '../src/data/sizingData';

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

  const targetFile =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, 'utf-8');
  generatedCount += 1;
}

// Branded static 404 page for hosts like GitHub Pages (CNAME: brasizepro.com)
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
  '    <meta name="robots" content="noindex, follow" />\n  </head>',
);
notFoundHtml = notFoundHtml.replace('<div id="root"></div>', `<div id="root">${notFoundApp}</div>`);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

console.log(`Prerendered ${generatedCount} static HTML pages + 404.html into dist/`);
