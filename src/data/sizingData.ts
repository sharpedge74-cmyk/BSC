/**
 * Centralized reference data, verified regional conversion tables, brand notes,
 * optimized image assets, and authoritative source citations for BraSizePro.
 *
 * All sizing tables clearly separate industry tag-equivalent conversions from
 * strict metric EN 13402 intervals so differences stay transparent.
 */

export type SizingSystem = 'US' | 'UK' | 'EU' | 'AU';
export type MeasurementUnit = 'in' | 'cm';

export interface CupProgressionEntry {
  index: number;
  diffInches: string;
  diffCmApprox: string;
  uk: string;
  us: string;
  usShort: string;
  euTag: string;
  au: string;
}

export interface En13402Interval {
  cup: string;
  cmRange: string;
  inApprox: string;
}

export interface BandConversionEntry {
  usUk: number;
  euTag: number;
  auNz: number;
  underbustInRange: string;
  underbustCmRange: string;
}

export interface BrandReference {
  id: string;
  name: string;
  primarySystem: SizingSystem | 'India / UK-aligned';
  bandMethod: 'Direct underbust' | 'Above-bust guide' | '+2 / +3 rule' | 'Legacy +4 / +5 rule';
  cupProgression: string;
  keyQuirk: string;
  sizeRangeNote: string;
  shoppingTip: string;
  sourceName: string;
  sourceUrl: string;
}

export interface ReferenceSource {
  id: string;
  title: string;
  publisher: string;
  category: 'Standard' | 'Brand Chart' | 'Fitting Methodology';
  url: string;
  notes: string;
}

export const EDITORIAL_IMAGES = {
  heroTape: '/src/assets/images/hero_measuring_tape.webp',
  homeMeasuring: '/src/assets/images/guide_home_measuring.webp',
  brandTextiles: '/src/assets/images/guide_brand_textiles.webp',
  precisionRuler: '/src/assets/images/guide_precision_ruler.webp',
} as const;

export const IMAGE_DIMENSIONS = {
  width: 1200,
  height: 896,
} as const;

export const SITE_URL = 'https://brasizepro.com';
export const SITE_NAME = 'BraSizePro';
export const CONTACT_EMAIL = 'hello@brasizepro.com';
export const LAST_REVIEWED_DATE = '2026-12-29';
export const LAST_REVIEWED_LABEL = 'December 29, 2026';

export const CM_PER_INCH = 2.54;

/** Single source of truth for tag-equivalent band conversions. */
export function usUkBandToEuTag(bandIn: number): number {
  return Math.round(bandIn * 2.5 - 10);
}

export function usUkBandToAuNz(bandIn: number): number {
  return bandIn - 22;
}

export const AU_CUP_CAVEAT =
  'Most Australian and New Zealand specialty brands follow UK double-letter cup sizing (DD, E, F, FF, G, GG). Some mainstream AU retailers use single letters past F—check the store chart before ordering.';

/**
 * Verified UK/US/EU-tag/AU cup progression from AA (index 0) to UK K / US O / EU O (index 15).
 * Note: EN 13402 uses a separate metric baseline (10–12 cm = AA, 18–20 cm = D) and is kept
 * in EN_13402_INTERVALS below so two incompatible baselines are never mixed on the same row.
 */
export const CUP_PROGRESSION: CupProgressionEntry[] = [
  { index: 0, diffInches: '0–0.5"', diffCmApprox: '0–1.3 cm', uk: 'AA', us: 'AA', usShort: 'AA', euTag: 'AA', au: 'AA' },
  { index: 1, diffInches: '1"', diffCmApprox: '2.5 cm', uk: 'A', us: 'A', usShort: 'A', euTag: 'A', au: 'A' },
  { index: 2, diffInches: '2"', diffCmApprox: '5.1 cm', uk: 'B', us: 'B', usShort: 'B', euTag: 'B', au: 'B' },
  { index: 3, diffInches: '3"', diffCmApprox: '7.6 cm', uk: 'C', us: 'C', usShort: 'C', euTag: 'C', au: 'C' },
  { index: 4, diffInches: '4"', diffCmApprox: '10.2 cm', uk: 'D', us: 'D', usShort: 'D', euTag: 'D', au: 'D' },
  { index: 5, diffInches: '5"', diffCmApprox: '12.7 cm', uk: 'DD', us: 'DD (E)', usShort: 'DD', euTag: 'E', au: 'DD' },
  { index: 6, diffInches: '6"', diffCmApprox: '15.2 cm', uk: 'E', us: 'DDD (F)', usShort: 'DDD', euTag: 'F', au: 'E' },
  { index: 7, diffInches: '7"', diffCmApprox: '17.8 cm', uk: 'F', us: 'G (DDDD)', usShort: 'G', euTag: 'G', au: 'F' },
  { index: 8, diffInches: '8"', diffCmApprox: '20.3 cm', uk: 'FF', us: 'H', usShort: 'H', euTag: 'H', au: 'FF' },
  { index: 9, diffInches: '9"', diffCmApprox: '22.9 cm', uk: 'G', us: 'I', usShort: 'I', euTag: 'I', au: 'G' },
  { index: 10, diffInches: '10"', diffCmApprox: '25.4 cm', uk: 'GG', us: 'J', usShort: 'J', euTag: 'J', au: 'GG' },
  { index: 11, diffInches: '11"', diffCmApprox: '27.9 cm', uk: 'H', us: 'K', usShort: 'K', euTag: 'K', au: 'H' },
  { index: 12, diffInches: '12"', diffCmApprox: '30.5 cm', uk: 'HH', us: 'L', usShort: 'L', euTag: 'L', au: 'HH' },
  { index: 13, diffInches: '13"', diffCmApprox: '33.0 cm', uk: 'J', us: 'M', usShort: 'M', euTag: 'M', au: 'J' },
  { index: 14, diffInches: '14"', diffCmApprox: '35.6 cm', uk: 'JJ', us: 'N', usShort: 'N', euTag: 'N', au: 'JJ' },
  { index: 15, diffInches: '15"', diffCmApprox: '38.1 cm', uk: 'K', us: 'O', usShort: 'O', euTag: 'O', au: 'K' },
];

/**
 * Separate EN 13402-3 metric cup interval table (2 cm per step, AA starts at 10–12 cm).
 * Keeping this distinct from CUP_PROGRESSION avoids equating 4" (10.2 cm) with 18–20 cm.
 */
export const EN_13402_INTERVALS: En13402Interval[] = [
  { cup: 'AA', cmRange: '10–12 cm', inApprox: '3.9–4.7"' },
  { cup: 'A', cmRange: '12–14 cm', inApprox: '4.7–5.5"' },
  { cup: 'B', cmRange: '14–16 cm', inApprox: '5.5–6.3"' },
  { cup: 'C', cmRange: '16–18 cm', inApprox: '6.3–7.1"' },
  { cup: 'D', cmRange: '18–20 cm', inApprox: '7.1–7.9"' },
  { cup: 'E', cmRange: '20–22 cm', inApprox: '7.9–8.7"' },
  { cup: 'F', cmRange: '22–24 cm', inApprox: '8.7–9.4"' },
  { cup: 'G', cmRange: '24–26 cm', inApprox: '9.4–10.2"' },
  { cup: 'H', cmRange: '26–28 cm', inApprox: '10.2–11.0"' },
  { cup: 'I', cmRange: '28–30 cm', inApprox: '11.0–11.8"' },
  { cup: 'J', cmRange: '30–32 cm', inApprox: '11.8–12.6"' },
  { cup: 'K', cmRange: '32–34 cm', inApprox: '12.6–13.4"' },
];

/**
 * Industry tag-equivalent band table covering US/UK 28–48.
 */
export const BAND_CONVERSIONS: BandConversionEntry[] = [28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48].map(
  (usUk) => {
    const minIn = usUk - 1;
    const maxIn = usUk + 0.9;
    return {
      usUk,
      euTag: usUkBandToEuTag(usUk),
      auNz: usUkBandToAuNz(usUk),
      underbustInRange: `${minIn}–${maxIn}"`,
      underbustCmRange: `${Math.round(minIn * CM_PER_INCH)}–${Math.round(maxIn * CM_PER_INCH)} cm`,
    };
  },
);

export const BRAND_REFERENCES: BrandReference[] = [
  {
    id: 'victorias-secret',
    name: "Victoria's Secret",
    primarySystem: 'US',
    bandMethod: 'Above-bust guide',
    cupProgression: 'A, B, C, D, DD, DDD, G (varies by style)',
    keyQuirk:
      'Their official home-measuring instructions ask you to measure above the bust for the band rather than directly under the bust.',
    sizeRangeNote: 'Core lines commonly stock 30–40 bands, AA–G cups depending on collection.',
    shoppingTip:
      'Because measuring above the bust can add several inches compared to your ribcage, compare your direct-underbust estimate side by side before ordering.',
    sourceName: "Victoria's Secret Measuring Guide",
    sourceUrl: 'https://www.victoriassecret.com/us/bras/how-to-measure-bra-size',
  },
  {
    id: 'wacoal',
    name: 'Wacoal',
    primarySystem: 'US',
    bandMethod: 'Direct underbust',
    cupProgression: 'A, B, C, D, DD, DDD, G, H, I',
    keyQuirk:
      'Uses US single-letter sizing past DDD. Wacoal America, Wacoal India, and other regional sites publish separate regional charts.',
    sizeRangeNote: 'Known for broad fuller-bust options up to I cup in select US styles.',
    shoppingTip:
      'Check which regional site you are shopping on before converting past DD, because cup labels differ between US and UK/Asian lines.',
    sourceName: 'Wacoal America Fit Guide',
    sourceUrl: 'https://www.wacoal-america.com/fit-guide',
  },
  {
    id: 'marks-and-spencer',
    name: 'Marks & Spencer (M&S)',
    primarySystem: 'UK',
    bandMethod: 'Direct underbust',
    cupProgression: 'A, B, C, D, DD, E, F, G, GG, H (skips FF)',
    keyQuirk:
      'Unlike standard UK fuller-bust brands (such as Panache or Freya), Marks & Spencer omits the FF cup letter.',
    sizeRangeNote: 'Wide band and cup coverage across everyday and fuller-bust ranges.',
    shoppingTip:
      'If your calculated standard UK size is FF, M&S labels the next step after F as G. Double-check the garment size guide before switching brands.',
    sourceName: 'Marks & Spencer Bra Size Guide',
    sourceUrl: 'https://www.marksandspencer.com/c/help/size-guides',
  },
  {
    id: 'zivame',
    name: 'Zivame',
    primarySystem: 'India / UK-aligned',
    bandMethod: 'Direct underbust',
    cupProgression: 'A, B, C, D, DD, E, F, G (varies by product)',
    keyQuirk:
      'Uses even-inch bands and UK-style cup lettering for Indian shoppers, with product-level fit notes that vary by fabric and brand carried.',
    sizeRangeNote: 'Stocks Zivame house lines alongside partner brands that may follow slightly different charts.',
    shoppingTip:
      'Because Zivame sells both its own line and third-party labels, verify whether the individual product page uses UK or US cup labels past DD.',
    sourceName: 'Zivame Fit & Size Guide',
    sourceUrl: 'https://www.zivame.com/fitcode',
  },
  {
    id: 'thirdlove',
    name: 'ThirdLove',
    primarySystem: 'US',
    bandMethod: '+2 / +3 rule',
    cupProgression: 'AA, A, B, B½, C, C½, D, D½, DD, DD½, E, F, G, H, I',
    keyQuirk:
      'Publishes a +2" (even underbust) or +3" (odd underbust) chart adjustment and offers half-cup sizes between select whole letters.',
    sizeRangeNote: 'Focuses on smooth t-shirt, everyday, and plunge silhouettes with half-cup steps.',
    shoppingTip:
      'If you always feel stuck between two standard cup letters, half-cups may bridge the gap—just check how their +2/+3 band rule compares to your snug underbust.',
    sourceName: 'ThirdLove Sizing Guide',
    sourceUrl: 'https://www.thirdlove.com/pages/sizing-guide',
  },
  {
    id: 'lane-bryant',
    name: 'Lane Bryant (Cacique)',
    primarySystem: 'US',
    bandMethod: 'Direct underbust',
    cupProgression: 'B, C, D, DD, DDD, F, G, H, I, J, K',
    keyQuirk:
      'Inserts an extra F cup right after DDD, so Cacique G, H, I, J, and K sit one letter off from standard US sizing (where G immediately follows DDD).',
    sizeRangeNote: 'Specializes in extended band and fuller-bust sizing.',
    shoppingTip:
      'Never assume a standard US H equals a Cacique H. A standard US H (8" difference) typically aligns with a Cacique G.',
    sourceName: 'Lane Bryant Cacique Size Guide',
    sourceUrl: 'https://www.lanebryant.com/cacique-intimates/bra-size-guide',
  },
  {
    id: 'skims',
    name: 'SKIMS',
    primarySystem: 'US',
    bandMethod: 'Direct underbust',
    cupProgression: 'AA, A, B, C, D, DD, DDD, G, H (varies by style)',
    keyQuirk:
      'Pairs direct underband and overbust measurements across very stretchy lounge styles and firmer structured bras.',
    sizeRangeNote: 'Core bra range covers roughly 30AA–46H depending on collection.',
    shoppingTip:
      'Read individual collection notes: compression lounge bras and wireless styles feel much stretchier than structured molded underwire bras.',
    sourceName: 'SKIMS Size Guide',
    sourceUrl: 'https://skims.com/pages/size-guide',
  },
  {
    id: 'clovia',
    name: 'Clovia',
    primarySystem: 'India / UK-aligned',
    bandMethod: 'Legacy +4 / +5 rule',
    cupProgression: 'A, B, C, D, DD, E, F (style dependent)',
    keyQuirk:
      'Published Clovia measuring charts have historically used the +4 (even) / +5 (odd) inch band formula alongside even-inch Indian bands.',
    sizeRangeNote: 'Carries everyday, t-shirt, bralette, and cotton styles across core Indian sizes.',
    shoppingTip:
      'Compare a Clovia +4/+5 chart result with your direct underbust band. If the band rides up in back, check one band down and one cup up.',
    sourceName: 'Clovia Bra Size Guide',
    sourceUrl: 'https://www.clovia.com/bra-size-calculator/',
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: 'en-13402',
    title: 'EN 13402-3 — Size Designation of Clothes (Body Measurements & Intervals)',
    publisher: 'European Committee for Standardization (CEN) / iTeh Standards Catalog',
    category: 'Standard',
    url: 'https://standards.iteh.ai/catalog/standards/sist/6427487c-d020-410d-ad5d-1ae2acfc5c5e/sist-en-13402-3-2013',
    notes:
      'Catalog record for Europe’s body-measurement sizing standard (5 cm band steps, 2 cm cup intervals). Explains why strict EN 13402 metric cups differ in both baseline and step size from 1-inch (2.54 cm) UK/US cups.',
  },
  {
    id: 'uk-double-letter',
    title: 'UK Fuller-Bust Double-Letter Cup Convention',
    publisher: 'Panache / Freya / UK Specialty Lingerie Charts',
    category: 'Standard',
    url: 'https://www.panache-lingerie.com/us/size-guide',
    notes:
      'Documents the standard UK cup progression (D, DD, E, F, FF, G, GG, H, HH, J, JJ, K) omitting the letter I, used across most UK specialty brands.',
  },
  {
    id: 'abtf-framework',
    title: 'Six-Measurement Bra Fitting Framework',
    publisher: 'A Bra That Fits (Community Fitting Guide)',
    category: 'Fitting Methodology',
    url: 'https://www.abrathatfits.org/calculator.php',
    notes:
      'Public reference for collecting loose, snug, and tight underbust plus standing, leaning, and lying bust measurements. BraSizePro’s Advanced Mode is inspired by this multi-measurement principle and is not claimed to be identical to any external calculator.',
  },
  {
    id: 'vs-guide',
    title: "Victoria's Secret How to Measure Guide",
    publisher: "Victoria's Secret",
    category: 'Brand Chart',
    url: 'https://www.victoriassecret.com/us/bras/how-to-measure-bra-size',
    notes: 'Reference for the above-the-bust band measuring instruction used in their guide.',
  },
  {
    id: 'wacoal-guide',
    title: 'Wacoal America Fit Guide',
    publisher: 'Wacoal America',
    category: 'Brand Chart',
    url: 'https://www.wacoal-america.com/fit-guide',
    notes: 'Reference for direct underbust measuring and US single-letter cup progression past DDD.',
  },
  {
    id: 'ms-guide',
    title: 'Marks & Spencer Size Guides',
    publisher: 'Marks & Spencer',
    category: 'Brand Chart',
    url: 'https://www.marksandspencer.com/c/help/size-guides',
    notes: 'Reference for UK sizing and the documented omission of FF between F and G cups.',
  },
  {
    id: 'zivame-guide',
    title: 'Zivame Fitcode & Size Chart',
    publisher: 'Zivame',
    category: 'Brand Chart',
    url: 'https://www.zivame.com/fitcode',
    notes: 'Reference for Indian even-inch band and UK-aligned cup labeling.',
  },
  {
    id: 'thirdlove-guide',
    title: 'ThirdLove Sizing Guide',
    publisher: 'ThirdLove',
    category: 'Brand Chart',
    url: 'https://www.thirdlove.com/pages/sizing-guide',
    notes: 'Reference for published +2/+3 inch band table adjustments and half-cup sizes.',
  },
  {
    id: 'cacique-guide',
    title: 'Lane Bryant Cacique Bra Size Guide',
    publisher: 'Lane Bryant',
    category: 'Brand Chart',
    url: 'https://www.lanebryant.com/cacique-intimates/bra-size-guide',
    notes: 'Reference for the DDD → F → G → H → I → J → K cup sequence.',
  },
  {
    id: 'skims-guide',
    title: 'SKIMS Size Guide',
    publisher: 'SKIMS',
    category: 'Brand Chart',
    url: 'https://skims.com/pages/size-guide',
    notes: 'Reference for US direct underband/overbust sizing across lounge and structured styles.',
  },
  {
    id: 'clovia-guide',
    title: 'Clovia Bra Size Guide',
    publisher: 'Clovia',
    category: 'Brand Chart',
    url: 'https://www.clovia.com/bra-size-calculator/',
    notes: 'Reference for Indian sizing and documented +4 (even) / +5 (odd) band convention.',
  },
];
