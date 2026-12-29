/**
 * Canonical 17-route map, CTR-tuned SEO titles (30–60 chars), meta descriptions (120–160 chars),
 * humanized card hooks, visible AEO FAQs, and rich JSON-LD structured data for BraSizePro.
 */

import {
  CONTACT_EMAIL,
  EDITORIAL_IMAGES,
  LAST_REVIEWED_DATE,
  REFERENCE_SOURCES,
  SITE_NAME,
  SITE_URL,
} from './sizingData';

export type RouteCategory = 'home' | 'calculator' | 'guide' | 'trust';

export interface FaqItem {
  q: string;
  a: string;
}

export interface RouteDefinition {
  path: string;
  navLabel: string;
  title: string;
  h1: string;
  description: string;
  category: RouteCategory;
  readTime?: string;
  guideNumber?: number;
  summary?: string;
  ogImage: string;
  ogImageAlt: string;
  schemaType: 'WebSite' | 'WebApplication' | 'Article' | 'WebPage';
  aboutTopics?: string[];
  citationIds?: string[];
  faqs?: FaqItem[];
}

const HERO_IMG_ALT =
  'Soft woven cream tailor measuring tape coiled neatly over folded alabaster linen fabric';
const HOME_IMG_ALT =
  'Soft cloth measuring tape resting beside folded organic cotton fabric and a pale ceramic dish';
const BRAND_IMG_ALT =
  'Stacked swatches of ivory cotton, delicate grey mesh, stone knit, and deep slate microfiber on a wooden tailor bench';
const RULER_IMG_ALT =
  'Soft ivory fabric measuring tape laid straight beside a slender matte charcoal pencil on pale linen';

export const ROUTES: RouteDefinition[] = [
  {
    path: '/',
    navLabel: 'Home',
    title: 'BraSizePro – Free Bra Size Calculator & Honest Fit Guides',
    h1: 'Finally, bra sizing that makes sense for real bodies',
    description:
      'Skip the +4 sizing myth. Find your starting bra size in US, UK, EU, and AU systems with a private calculator and eight plain-English fitting guides.',
    category: 'home',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebSite',
  },
  {
    path: '/bra-size-calculator',
    navLabel: 'Calculator',
    title: 'Free Bra Size Calculator (US, UK, EU, AU) | BraSizePro',
    h1: 'Bra Size Calculator',
    description:
      'Get an honest starting bra size in seconds—no +4 guesswork or email gate. Switch Basic (2) or Advanced (6) mode, sister sizes, and US, UK, EU, AU conversions.',
    category: 'calculator',
    summary:
      'Calculate band, cup, sister sizes, and regional equivalents privately in your browser.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebApplication',
    faqs: [
      {
        q: 'Why does this calculator not add 4 inches to my band size?',
        a: 'Legacy "+4" charts came from an era before stretchy elastic bands. Modern bras are designed to stretch snugly around your true ribcage measurement, so adding 4 inches often puts you in a band that rides up your back and cups that run too small.',
      },
      {
        q: 'When should I use Advanced Mode (6 measurements) instead of Basic Mode?',
        a: 'Use Advanced Mode if you feel stuck between two sizes, have softer or projected tissue, or notice your standing bust reads noticeably smaller than when leaning forward. Comparing three bust angles and three underbust snugness levels gives a steadier starting point.',
      },
      {
        q: 'Why do my US, UK, EU, and Australian results look completely different?',
        a: 'Regional systems use different band numbering and split apart after a D cup. For example, a 6-inch bust-to-band difference is US DDD, UK E, EU tag F, and AU E, while UK 32 converts to roughly EU 70 and AU 10 on physical garment tags.',
      },
      {
        q: 'Are my measurements saved, logged, or sent to a server?',
        a: 'No. Every calculation runs locally inside your browser memory using client-side JavaScript. BraSizePro has no user accounts, no measurement database, and never uploads or tracks the numbers you type.',
      },
    ],
  },
  {
    path: '/how-to-measure-bra-size',
    navLabel: 'How to Measure Bra Size',
    title: 'How to Measure Bra Size at Home (2-Min Guide) | BraSizePro',
    h1: 'How to Measure Your Bra Size at Home',
    description:
      'Measure accurately in two minutes with a soft tape and a mirror. Exact band and bust placement, breathing cues, and four mistakes that throw off your size.',
    category: 'guide',
    guideNumber: 1,
    readTime: '6 min read',
    summary: 'Grab a soft tape and a mirror—get two reliable readings in under two minutes.',
    ogImage: EDITORIAL_IMAGES.homeMeasuring,
    ogImageAlt: HOME_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra measuring', 'Underbust measurement', 'Standing bust measurement'],
    citationIds: ['abtf-framework'],
    faqs: [
      {
        q: 'Should I measure my bra size with a bra on or off?',
        a: 'Measure bare skin if you are comfortable, or wear your thinnest unpadded, non-minimizing bra. Push-up foam, thick lace, or tight sports bras reshape your chest and can shift your estimate by a full cup letter or more.',
      },
      {
        q: 'How do I measure my bra size without a soft measuring tape?',
        a: 'Wrap a non-stretchy ribbon, string, or phone charging cord snugly around your body, mark the exact overlap with a pen, and lay it flat against a rigid ruler to read the length.',
      },
      {
        q: 'Should I breathe in or exhale when measuring my underbust?',
        a: 'Take a relaxed, normal breath and record the snug underbust reading after a gentle exhale. Holding a deep breath expands your ribcage and can lead to a band that feels too loose.',
      },
    ],
  },
  {
    path: '/how-to-measure-bra-cup-size',
    navLabel: 'How to Measure Cup Size',
    title: 'How to Measure Bra Cup Size (+ Examples) | BraSizePro',
    h1: 'How to Measure Your Bra Cup Size',
    description:
      'See how bust minus band creates your cup letter—with three worked examples, leaning bust tips for softer tissue, asymmetry advice, and three myths debunked.',
    category: 'guide',
    guideNumber: 2,
    readTime: '5 min read',
    summary: 'Why standing alone can miss a full cup—plus worked math you can actually follow.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra cup size', 'Cup difference calculation', 'Breast asymmetry'],
    citationIds: ['abtf-framework', 'uk-double-letter'],
    faqs: [
      {
        q: 'How many inches equal one bra cup size?',
        a: 'In standard US, UK, and most Australian specialty sizing, each 1 inch (2.54 cm) of difference between your fullest bust and band size equals roughly one cup step: 1" is A, 2" is B, 3" is C, 4" is D, and 5" is DD.',
      },
      {
        q: 'Why can a cup gape at the top even when it is not too big?',
        a: 'Gaping often comes from a shape mismatch—especially in stiff molded t-shirt cups. If your breast tissue needs more forward depth than a shallow cup offers, it pushes the cup away and leaves an empty pocket near the strap.',
      },
      {
        q: 'Which side should I fit if one breast is larger than the other?',
        a: 'Always fit your bra to your larger side so cups do not dig in or spill over. You can lightly tighten the strap or add a thin removable pad on the smaller side for balanced comfort.',
      },
    ],
  },
  {
    path: '/international-bra-size-chart',
    navLabel: 'International Size Chart',
    title: 'International Bra Size Chart: US, UK, EU & AU | BraSizePro',
    h1: 'International Bra Size Chart and Conversion Guide',
    description:
      'Convert US, UK, EU, and Australian bra bands and cups (AA to UK K) without ordering the wrong tag. Includes DD/DDD/E/FF charts and EN 13402 2 cm warnings.',
    category: 'guide',
    guideNumber: 3,
    readTime: '7 min read',
    summary: 'Compare US, UK, EU, and AU tags side by side—and catch the DD/E/F/FF traps fast.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['International bra size conversion', 'EN 13402-3', 'US UK EU AU bra charts'],
    citationIds: ['en-13402', 'uk-double-letter'],
    faqs: [
      {
        q: 'What is a UK 32DD in US, EU, and Australian bra sizes?',
        a: 'A UK 32DD (5-inch bust-to-band difference) converts to roughly US 32DD (sometimes labeled 32E), EU tag 70E, and AU/NZ 10DD. Always verify individual brand charts before ordering internationally.',
      },
      {
        q: 'Why is my EU bra band number about 10 cm smaller than my ribcage?',
        a: 'European physical garment tags offset band numbers below your actual centimetre underbust measurement. An ~81 cm (32-inch) ribcage usually corresponds to an EU 70 tag, not EU 80.',
      },
      {
        q: 'Why does Europe’s EN 13402 standard disagree with UK/US cup letters?',
        a: 'EN 13402-3 starts cup AA at 10–12 cm and steps every 2 cm per cup letter, whereas UK and US charts step every 1 inch (2.54 cm). Because both the starting point and step size differ, they drift apart sharply past D.',
      },
    ],
  },
  {
    path: '/bra-sister-sizes',
    navLabel: 'Bra Sister Sizes',
    title: 'Bra Sister Size Chart: Same Cup, New Band | BraSizePro',
    h1: 'Bra Sister Sizes Explained',
    description:
      'Band too tight or sold out of your size? Learn the band-up, cup-down sister size rule with an instant chart, US/UK swap tips, and why to stop at one step.',
    category: 'guide',
    guideNumber: 4,
    readTime: '5 min read',
    summary: 'Out of your size or band feels snug? Swap one step diagonally without losing cup room.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra sister sizes', 'Cup volume equivalence'],
    citationIds: ['uk-double-letter'],
    faqs: [
      {
        q: 'What are the sister sizes for 34C?',
        a: 'For 34C, going down one band and up one cup gives 32D (snugger band, similar cup volume). Going up one band and down one cup gives 36B (looser band, similar cup volume).',
      },
      {
        q: 'Can I jump two or three sister sizes away if my band is uncomfortable?',
        a: 'Usually no. Moving two or more band sizes changes strap spacing, wire width, and back anchor support noticeably. Stick to one sister-size step up or down from your true measured band whenever possible.',
      },
      {
        q: 'How do I find a sister size between US and UK brands?',
        a: 'Convert to the target region first, then step diagonally. For instance, US 34DDD equals UK 34E; one band down and one cup up is UK 32F, which translates to US 32G—not US 32F.',
      },
    ],
  },
  {
    path: '/how-to-know-if-your-bra-fits',
    navLabel: 'Bra Fit Check',
    title: 'Does Your Bra Fit? 7-Point Fit Checklist | BraSizePro',
    h1: 'How to Know If Your Bra Fits Correctly',
    description:
      'Check your bra in 60 seconds with our interactive 7-point checklist. Learn the scoop-and-swoop trick and exact fixes for riding bands, gore gaps, and strap dig.',
    category: 'guide',
    guideNumber: 5,
    readTime: '6 min read',
    summary: 'Test your bra in 60 seconds with our interactive checklist and symptom-to-fix chart.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra fit checklist', 'Scoop and swoop', 'Bra troubleshooting'],
    citationIds: ['abtf-framework'],
    faqs: [
      {
        q: 'Which hook should a brand-new bra fasten on?',
        a: 'A new bra should feel comfortably snug and level on the loosest hook. That gives you the middle and tightest hooks to move inward naturally as the elastic relaxes over months of wear.',
      },
      {
        q: 'Why does the center gore float away from my chest?',
        a: 'On an underwire bra, a floating center gore almost always means the cups are too small or too shallow, pushing the band outward. Keeping the band firm and going up one to two cup sizes usually fixes it.',
      },
      {
        q: 'Why do my bra straps keep digging into my shoulders?',
        a: 'Digging straps usually point to a band that is too loose to carry support. Try tightening straps slightly only after confirming a firmer, level band—otherwise shoulders end up carrying weight the ribcage band should hold.',
      },
    ],
  },
  {
    path: '/bra-sizing-by-brand',
    navLabel: 'Sizing by Brand',
    title: 'Bra Sizing by Brand: 8 Major Charts Compared | BraSizePro',
    h1: 'Understanding Bra Sizes Across Different Brands',
    description:
      'See why brands fit differently: verified rules for Victoria’s Secret, Wacoal, M&S, Zivame, ThirdLove, Lane Bryant (Cacique), SKIMS, and Clovia.',
    category: 'guide',
    guideNumber: 6,
    readTime: '8 min read',
    summary: 'M&S skips FF, Cacique adds an F—check 8 major brand rules before clicking buy.',
    ogImage: EDITORIAL_IMAGES.brandTextiles,
    ogImageAlt: BRAND_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra sizing by brand', 'Marks & Spencer FF', 'Lane Bryant Cacique F cup'],
    citationIds: [
      'vs-guide',
      'wacoal-guide',
      'ms-guide',
      'zivame-guide',
      'thirdlove-guide',
      'cacique-guide',
      'skims-guide',
      'clovia-guide',
    ],
    faqs: [
      {
        q: 'Why does Marks & Spencer bra sizing jump straight from F to G?',
        a: 'Marks & Spencer omits the FF letter used by most other UK fuller-bust brands. If your standard UK size is FF (an 8-inch difference), M&S typically labels that step as G—check the garment chart before ordering.',
      },
      {
        q: 'How is Lane Bryant (Cacique) cup sizing different from standard US brands?',
        a: 'Cacique inserts an extra F cup right after DDD (DDD → F → G → H), whereas standard US sizing jumps from DDD directly to G. That puts Cacique G, H, I, J, and K one letter off from standard US labels.',
      },
      {
        q: 'Why does Victoria’s Secret home measuring sometimes recommend a bigger band?',
        a: 'Victoria’s Secret’s published measuring instructions ask shoppers to take the band reading above the bust rather than directly underneath it, which can read several inches wider than a snug ribcage measurement.',
      },
    ],
  },
  {
    path: '/bra-measurements-inches-centimeters',
    navLabel: 'Inches & Centimetres',
    title: 'Bra Size in cm & Inches: Exact 2.54 Chart | BraSizePro',
    h1: 'Bra Measurements in Inches and Centimetres',
    description:
      'Convert underbust and bust from cm to inches without rounding errors. Exact 1 in = 2.54 cm lookup chart, decimal boundary tips, and why 2.5 shortcuts miss.',
    category: 'guide',
    guideNumber: 7,
    readTime: '5 min read',
    summary: 'Stop multiplying by 2.5—exact 2.54 cm lookup tables and decimal rounding fixes.',
    ogImage: EDITORIAL_IMAGES.precisionRuler,
    ogImageAlt: RULER_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Centimetres to inches bra conversion', 'Band rounding rules'],
    citationIds: ['en-13402'],
    faqs: [
      {
        q: 'How do I convert my bra measurements from centimetres to inches accurately?',
        a: 'Divide both your underbust and bust measurements in centimetres by exactly 2.54 and keep one decimal place. Avoid dividing by 2.5, which can shift a 96 cm reading by more than half an inch.',
      },
      {
        q: 'What band size should I try if I measure right at 32.5 inches?',
        a: 'At 32.5 inches (82.6 cm), you sit right between a 32 and a 34 band. Try a 32 for firmer support if your ribcage compresses easily, or a 34 for a more relaxed feel—or test both with sister-size cups.',
      },
    ],
  },
  {
    path: '/understanding-bra-band-and-cup-sizes',
    navLabel: 'Band & Cup Basics',
    title: 'Bra Band & Cup Sizes Explained (Not Fixed!) | BraSizePro',
    h1: 'Understanding Bra Band and Cup Sizes',
    description:
      'A 32D is much smaller than a 36D—here is why. Understand how band numbers carry 80% of support, how cup letters scale, and why breast shape matters too.',
    category: 'guide',
    guideNumber: 8,
    readTime: '5 min read',
    summary: 'Why a 32D is nowhere near a 36D, and how the band—not straps—carries the weight.',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'Article',
    aboutTopics: ['Bra band size', 'Proportional cup volume', 'Shallow vs projected shape'],
    citationIds: ['uk-double-letter'],
    faqs: [
      {
        q: 'Is a 32D the same cup size as a 36D?',
        a: 'No. Every time the band size goes up by 2 inches, the cup wire and volume grow proportionally larger to match a wider frame. A 32D holds roughly the same cup volume as a 34C or 36B—not a 36D.',
      },
      {
        q: 'What percentage of support should come from the bra band vs. straps?',
        a: 'A well-fitting ribcage band carries roughly 80% of a bra’s support. Shoulder straps mainly smooth the top of the cup and provide gentle balance, which is why overly tight straps often mean the band is too loose.',
      },
    ],
  },
  {
    path: '/about',
    navLabel: 'About Us',
    title: 'About BraSizePro – Mission & Privacy-First Design',
    h1: 'About BraSizePro',
    description:
      'Learn why BraSizePro built one honest calculator and eight focused guides instead of dozens of thin tools—plus how browser-only privacy protects visitors.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/contact',
    navLabel: 'Contact Us',
    title: 'Contact BraSizePro – Corrections & Feedback',
    h1: 'Contact BraSizePro',
    description:
      'Spot an outdated brand chart or a conversion error? Email the BraSizePro editorial team directly to report updates, broken links, or accessibility issues.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy – Browser-Only Sizing | BraSizePro',
    h1: 'Privacy Policy',
    description:
      'Your measurements never leave your device. Read how BraSizePro handles browser-side calculations, standard hosting logs, cookies, and future ads openly.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/terms-of-use',
    navLabel: 'Terms of Use',
    title: 'Terms of Use & Informational Scope | BraSizePro',
    h1: 'Terms of Use',
    description:
      'Review the plain-language terms for using the free BraSizePro calculator, international sizing charts, brand comparison notes, and educational guides.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/disclaimer',
    navLabel: 'Disclaimer',
    title: 'Sizing & Content Disclaimer | BraSizePro',
    h1: 'Sizing & Content Disclaimer',
    description:
      'Understand the real-world limits of online bra size estimates, why brand patterns vary, and why calculated sizes are starting points—not medical advice.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/editorial-policy',
    navLabel: 'Editorial Policy',
    title: 'Editorial & Methodology Policy | BraSizePro',
    h1: 'Editorial and Methodology Policy',
    description:
      'See how BraSizePro writes plain-English guides, checks calculation formulas, discloses assumptions honestly, and reviews official sizing references.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
  {
    path: '/sources-and-references',
    navLabel: 'Sources & References',
    title: 'Sources & References Policy | BraSizePro',
    h1: 'Sources and References',
    description:
      'Browse the complete list of official standards (EN 13402-3), multi-measurement fitting guides, and eight brand size charts cited across BraSizePro.',
    category: 'trust',
    ogImage: EDITORIAL_IMAGES.heroTape,
    ogImageAlt: HERO_IMG_ALT,
    schemaType: 'WebPage',
  },
];

export const GUIDE_ROUTES = ROUTES.filter((r) => r.category === 'guide');
export const TRUST_ROUTES = ROUTES.filter((r) => r.category === 'trust');

export function getRoute(path: string): RouteDefinition | undefined {
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
  return ROUTES.find((r) => r.path === normalized);
}

/**
 * Generates justified JSON-LD structured data aligned with visible page content,
 * breadcrumbs (Home -> Page), citations, HowTo steps (Guide 1), and visible FAQs.
 */
export function buildStructuredData(route: RouteDefinition): Record<string, unknown>[] {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const ogImageUrl = `${SITE_URL}${route.ogImage}`;
  const blocks: Record<string, unknown>[] = [];

  if (route.path === '/') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en',
      description: route.description,
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    });
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${EDITORIAL_IMAGES.heroTape}`,
      description:
        'Independent bra-sizing reference resource offering private browser-side estimation tools and educational fitting guides.',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial support',
        email: CONTACT_EMAIL,
      },
    });
    return blocks;
  }

  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: route.navLabel, item: canonicalUrl },
    ],
  });

  if (route.schemaType === 'WebApplication') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'BraSizePro Bra Size Calculator',
      url: canonicalUrl,
      image: ogImageUrl,
      inLanguage: 'en',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript for live recalculation; reference tables render without JS.',
      dateModified: LAST_REVIEWED_DATE,
      description: route.description,
      featureList: [
        'Basic 2-measurement mode (direct underbust + standing bust)',
        'Advanced 6-measurement mode (loose, snug, tight underbust + standing, leaning, lying bust)',
        'Inches and centimetres unit conversion',
        'US, UK, EU tag-equivalent, and AU/NZ size conversions',
        'Sister sizes, alternative size options, and transparent step-by-step math',
        'Browser-only processing with zero measurement uploads',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    });
  } else if (route.schemaType === 'Article') {
    const citations = (route.citationIds ?? [])
      .map((id) => REFERENCE_SOURCES.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({
        '@type': 'CreativeWork',
        name: s.title,
        publisher: { '@type': 'Organization', name: s.publisher },
        url: s.url,
      }));

    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: route.h1,
      description: route.description,
      image: [ogImageUrl],
      inLanguage: 'en',
      url: canonicalUrl,
      datePublished: LAST_REVIEWED_DATE,
      dateModified: LAST_REVIEWED_DATE,
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      author: {
        '@type': 'Organization',
        name: `${SITE_NAME} Editorial Team`,
        url: `${SITE_URL}/editorial-policy`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: canonicalUrl,
      ...(route.aboutTopics?.length
        ? { about: route.aboutTopics.map((name) => ({ '@type': 'Thing', name })) }
        : {}),
      ...(citations.length ? { citation: citations } : {}),
    });

    if (route.path === '/how-to-measure-bra-size') {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Measure Your Bra Size at Home',
        description: route.description,
        image: ogImageUrl,
        totalTime: 'PT2M',
        supply: [
          { '@type': 'HowToSupply', name: 'Soft cloth or plastic measuring tape' },
          { '@type': 'HowToSupply', name: 'Wall mirror' },
          { '@type': 'HowToSupply', name: 'Notepad or phone for recording decimals' },
        ],
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Dress lightly and skip padded cups',
            text: 'Measure bare skin if comfortable, or wear your thinnest unlined, non-minimizing bra so padding does not inflate the cup estimate.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Take your underbust reading',
            text: 'Wrap the tape level directly beneath your chest fold, exhale softly, pull comfortably snug without digging in, and record the exact number.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Take your standing bust reading',
            text: 'Slide the tape level across the fullest part of your chest with arms relaxed at your sides, touching skin without flattening tissue, and record to the nearest half-inch or centimetre.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Measure twice and check posture',
            text: 'Repeat both measurements to confirm they fall within half an inch; if tissue is soft or fuller, also record a 90-degree leaning reading for Advanced Mode.',
          },
        ],
      });
    }
  }

  if (route.faqs && route.faqs.length > 0) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return blocks;
}
