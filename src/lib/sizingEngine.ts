/**
 * Pure, browser-side bra size calculation engine.
 *
 * Fixes applied from pre-launch QA audit:
 * - C1: Clean EN 13402 comparison copy (no alarming "AA (< 12 cm)" shown on A–D cups)
 * - C2: Cup difference uses the unclamped rounded band so extreme inputs (20/24 or 60/64)
 *       never silently distort cup letters by 4–6 sizes; emits explicit range warnings
 * - H2: Symmetric nearest-even band rounding (32.4 and 32.5 -> 32; 33.0 -> 34 with 32 alt)
 * - H3: Advanced Mode emits > 15" chart-limit warnings, bust < snug warnings, and
 *       specific inverted underbust ordering warnings
 * - M5: Reuses usUkBandToEuTag and usUkBandToAuNz from sizingData.ts (single source of truth)
 */

import {
  CM_PER_INCH,
  CUP_PROGRESSION,
  usUkBandToAuNz,
  usUkBandToEuTag,
  type CupProgressionEntry,
  type MeasurementUnit,
  type SizingSystem,
} from '../data/sizingData';

export { usUkBandToAuNz, usUkBandToEuTag };

export interface BasicInputs {
  underbust: string;
  bust: string;
  unit: MeasurementUnit;
}

export interface AdvancedInputs {
  looseUnderbust: string;
  snugUnderbust: string;
  tightUnderbust: string;
  standingBust: string;
  leaningBust: string;
  lyingBust: string;
  unit: MeasurementUnit;
}

export interface ValidationIssue {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface FormattedSize {
  system: SizingSystem;
  band: number;
  cup: string;
  cupShort: string;
  full: string;
  fullShort: string;
}

export interface SisterSizePair {
  label: string;
  direction: 'down' | 'up';
  description: string;
  sizes: Record<SizingSystem, FormattedSize>;
}

export interface CalculationStep {
  label: string;
  value: string;
  note: string;
}

export interface CalculationResult {
  mode: 'basic' | 'advanced';
  unit: MeasurementUnit;
  primaryBandUsUk: number;
  cupIndex: number;
  cupEntry: CupProgressionEntry;
  rawDifferenceIn: number;
  rawDifferenceCm: number;
  trueBustMinusUnderbustIn: number;
  effectiveUnderbustIn: number;
  effectiveBustIn: number;
  standingLeaningSpreadIn?: number;
  ribcageSquishIn?: number;
  outOfStandardBandRange: 'below' | 'above' | null;
  sizes: Record<SizingSystem, FormattedSize>;
  alternativeSizes: {
    label: string;
    reason: string;
    sizes: Record<SizingSystem, FormattedSize>;
  }[];
  sisterSizes: SisterSizePair[];
  steps: CalculationStep[];
  warnings: ValidationIssue[];
  fitNotes: string[];
  en13402ComparisonText: string;
}

export interface CalculationOutcome {
  ok: boolean;
  errors: ValidationIssue[];
  result?: CalculationResult;
}

export function inchesToCm(inches: number): number {
  return inches * CM_PER_INCH;
}

export function cmToInches(cm: number): number {
  return cm / CM_PER_INCH;
}

export function toInches(value: number, unit: MeasurementUnit): number {
  return unit === 'cm' ? cmToInches(value) : value;
}

export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function formatDual(inches: number): string {
  return `${round1(inches).toFixed(1)}" (${round1(inchesToCm(inches)).toFixed(1)} cm)`;
}

/**
 * Symmetric nearest-even band rounding (unclamped so cup math stays accurate).
 * Examples:
 *  - 32.0 -> 32
 *  - 32.4 -> 32
 *  - 32.5 -> 32
 *  - 33.0 -> 34 (midpoint rounds up to even band; 32 offered as firmer alternative)
 *  - 33.1 -> 34
 */
export function roundBandBasic(underbustIn: number): number {
  const nearestEven = Math.round(underbustIn / 2) * 2;
  return nearestEven;
}

export function getCupEntry(index: number): CupProgressionEntry {
  const safeIndex = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(index)));
  return CUP_PROGRESSION[safeIndex];
}

export function formatAllSystems(bandUsUk: number, cupIndex: number): Record<SizingSystem, FormattedSize> {
  const entry = getCupEntry(cupIndex);
  const euBand = usUkBandToEuTag(bandUsUk);
  const auBand = usUkBandToAuNz(bandUsUk);

  return {
    US: {
      system: 'US',
      band: bandUsUk,
      cup: entry.us,
      cupShort: entry.usShort,
      full: `${bandUsUk}${entry.usShort}`,
      fullShort: `${bandUsUk}${entry.usShort}`,
    },
    UK: {
      system: 'UK',
      band: bandUsUk,
      cup: entry.uk,
      cupShort: entry.uk,
      full: `${bandUsUk}${entry.uk}`,
      fullShort: `${bandUsUk}${entry.uk}`,
    },
    EU: {
      system: 'EU',
      band: euBand,
      cup: entry.euTag,
      cupShort: entry.euTag,
      full: `${euBand}${entry.euTag}`,
      fullShort: `${euBand}${entry.euTag}`,
    },
    AU: {
      system: 'AU',
      band: auBand,
      cup: entry.au,
      cupShort: entry.au,
      full: `${auBand}${entry.au}`,
      fullShort: `${auBand}${entry.au}`,
    },
  };
}

/**
 * Plain-English EN 13402 comparison copy that never alarms A–D cup shoppers with "AA".
 */
export function describeEn13402Comparison(diffCm: number, euTagCup: string): string {
  if (diffCm < 12) {
    return `Your raw difference (${round1(diffCm).toFixed(1)} cm) is below EN 13402's metric A threshold (12 cm), because EN 13402 uses a different baseline (AA = 10–12 cm, D = 18–20 cm). Physical European bra tags map inch-based differences directly (EU cup ${euTagCup}).`;
  }
  const letters = ['AA', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'];
  const idx = Math.floor((diffCm - 10) / 2);
  const enCup = idx >= letters.length ? `${letters[letters.length - 1]}+` : letters[Math.max(0, idx)];
  return `Under strict EN 13402 metric intervals (2 cm per cup starting at 10–12 cm = AA), ${round1(diffCm).toFixed(1)} cm corresponds to metric cup ${enCup}—different from physical EU tag equivalent ${euTagCup}. Always check the brand's own centimetre chart.`;
}

export function buildSisterSizes(bandUsUk: number, cupIndex: number): SisterSizePair[] {
  const pairs: SisterSizePair[] = [];

  if (bandUsUk - 2 >= 26 && cupIndex + 1 < CUP_PROGRESSION.length) {
    pairs.push({
      label: 'Band down, cup up',
      direction: 'down',
      description: 'Try this if the band feels loose or rides up in back, while the cup volume feels right.',
      sizes: formatAllSystems(bandUsUk - 2, cupIndex + 1),
    });
  }

  if (bandUsUk + 2 <= 52 && cupIndex - 1 >= 0) {
    pairs.push({
      label: 'Band up, cup down',
      direction: 'up',
      description: 'Try this if the band feels snug on the loosest hook, while the cup volume feels right.',
      sizes: formatAllSystems(bandUsUk + 2, cupIndex - 1),
    });
  }

  return pairs;
}

function parsePositiveNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.');
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

function checkBandRange(band: number, warnings: ValidationIssue[]): 'below' | 'above' | null {
  if (band < 28) {
    warnings.push({
      field: 'band',
      message: `Band ${band} is below standard retail charts (US/UK 28–48; AU 6–26). Look for specialist petite-band brands or custom tailoring; AU conversions below 6 rarely exist in stores.`,
      severity: 'warning',
    });
    return 'below';
  }
  if (band > 48) {
    warnings.push({
      field: 'band',
      message: `Band ${band} is above standard chart rows (US/UK 28–48). Look for specialist extended-band brands and verify each brand’s exact garment measurements.`,
      severity: 'warning',
    });
    return 'above';
  }
  return null;
}

function buildFitNotes(
  rawDiffIn: number,
  cupIndex: number,
  mode: 'basic' | 'advanced',
  spreadIn?: number,
): string[] {
  const notes: string[] = [
    'Treat this as a starting size, not a guarantee. Every brand cuts bands and cups differently.',
    'Always fasten a new bra on the loosest hook first so you can tighten it as the elastic relaxes.',
  ];

  if (rawDiffIn < 0.5) {
    notes.push(
      'Your bust and band measurements are very close. Look for AA cups, soft bralettes, or wireless styles designed for flatter profiles.',
    );
  }
  if (cupIndex >= 15) {
    notes.push(
      'Your difference exceeds the top of this standard chart (UK K). Consider specialist fuller-bust fitters or custom-sized brands.',
    );
  }
  if (mode === 'advanced' && spreadIn !== undefined && spreadIn > 2.5) {
    notes.push(
      `Your leaning bust is ${round1(spreadIn).toFixed(1)}" larger than standing, which often signals softer or projected tissue. Unlined seamed cups usually shape better than stiff molded cups.`,
    );
  }
  if (cupIndex >= 5) {
    notes.push(
      'Above a D/DD cup, check whether the retailer uses US or UK cup letters—many online stores sell UK brands using UK tags.',
    );
  }

  return notes;
}

export function calculateBasicSize(inputs: BasicInputs): CalculationOutcome {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];
  const unit = inputs.unit;

  const rawUnder = parsePositiveNumber(inputs.underbust);
  const rawBust = parsePositiveNumber(inputs.bust);

  const minUnder = unit === 'in' ? 20 : 51;
  const maxUnder = unit === 'in' ? 60 : 152;
  const minBust = unit === 'in' ? 22 : 56;
  const maxBust = unit === 'in' ? 75 : 191;

  if (rawUnder === null) {
    errors.push({
      field: 'underbust',
      message: `Enter your underbust measurement in ${unit === 'in' ? 'inches' : 'centimetres'}.`,
      severity: 'error',
    });
  } else if (rawUnder < minUnder || rawUnder > maxUnder) {
    errors.push({
      field: 'underbust',
      message: `Underbust should be between ${minUnder} and ${maxUnder} ${unit}. Check that you read the correct side of the tape.`,
      severity: 'error',
    });
  }

  if (rawBust === null) {
    errors.push({
      field: 'bust',
      message: `Enter your standing bust measurement in ${unit === 'in' ? 'inches' : 'centimetres'}.`,
      severity: 'error',
    });
  } else if (rawBust < minBust || rawBust > maxBust) {
    errors.push({
      field: 'bust',
      message: `Bust measurement should be between ${minBust} and ${maxBust} ${unit}.`,
      severity: 'error',
    });
  }

  if (errors.length > 0 || rawUnder === null || rawBust === null) {
    return { ok: false, errors };
  }

  const underIn = toInches(rawUnder, unit);
  const bustIn = toInches(rawBust, unit);

  if (bustIn < underIn - 0.5) {
    errors.push({
      field: 'bust',
      message:
        'Your bust measurement is smaller than your underbust. Measure the fullest part of your chest and double-check both numbers.',
      severity: 'error',
    });
    return { ok: false, errors };
  }

  // Unclamped nearest-even band preserves true cup difference at extreme inputs (e.g., 60/64 -> 60D)
  const primaryBand = roundBandBasic(underIn);
  const outOfStandardBandRange = checkBandRange(primaryBand, warnings);

  const rawDiffIn = bustIn - primaryBand;
  const rawDiffCm = inchesToCm(rawDiffIn);
  const trueDiffIn = bustIn - underIn;

  if (rawDiffIn < 0) {
    warnings.push({
      field: 'bust',
      message:
        'Rounding your band up made it slightly larger than your bust. We mapped the starting cup to AA; trying one band down may also feel more secure.',
      severity: 'warning',
    });
  }

  if (trueDiffIn > 15.5) {
    warnings.push({
      field: 'bust',
      message:
        'Your bust-to-underbust difference is above 15". Standard matrix charts stop at UK K; check specialist fuller-bust fitting options.',
      severity: 'warning',
    });
  }

  const cupIndex = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(rawDiffIn)));
  const cupEntry = getCupEntry(cupIndex);

  const alternativeSizes: CalculationResult['alternativeSizes'] = [];
  // When underbust lands near an odd inch (within 0.4" of midpoint), show the adjacent even band
  const distToBand = primaryBand - underIn;
  if (distToBand >= 0.7 && primaryBand - 2 >= 20) {
    const altBand = primaryBand - 2;
    const altCupIndex = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(bustIn - altBand)));
    alternativeSizes.push({
      label: 'Snugger band option',
      reason: `Your underbust (${formatDual(underIn)}) sits near the midpoint below ${primaryBand}. If bands ride up on you, try this firmer option.`,
      sizes: formatAllSystems(altBand, altCupIndex),
    });
  } else if (distToBand <= -0.7 && primaryBand + 2 <= 60) {
    const altBand = primaryBand + 2;
    const altCupIndex = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(bustIn - altBand)));
    alternativeSizes.push({
      label: 'Relaxed band option',
      reason: `Your underbust (${formatDual(underIn)}) sits slightly above ${primaryBand}. If bands feel too tight, try this looser option.`,
      sizes: formatAllSystems(altBand, altCupIndex),
    });
  }

  const frac = rawDiffIn - Math.floor(rawDiffIn);
  if (rawDiffIn > 0.5 && frac >= 0.35 && frac <= 0.65) {
    const altCup = frac >= 0.5 ? Math.max(0, cupIndex - 1) : Math.min(CUP_PROGRESSION.length - 1, cupIndex + 1);
    if (altCup !== cupIndex) {
      alternativeSizes.push({
        label: 'Adjacent cup option',
        reason: `Your bust difference (${round1(rawDiffIn).toFixed(1)}") falls right between two whole cup letters. Try both depending on style and fullness.`,
        sizes: formatAllSystems(primaryBand, altCup),
      });
    }
  }

  const en13402ComparisonText = describeEn13402Comparison(inchesToCm(trueDiffIn), cupEntry.euTag);

  const steps: CalculationStep[] = [
    {
      label: '1. Convert to inches',
      value: `Underbust ${formatDual(underIn)} · Bust ${formatDual(bustIn)}`,
      note:
        unit === 'cm'
          ? 'Divided centimetre entries by exactly 2.54 to match inch-based US, UK, and AU scales.'
          : 'Used your exact inch measurements directly (1 inch = 2.54 cm).',
    },
    {
      label: '2. Find band size (direct +0 rule)',
      value: `${primaryBand} (US/UK) · EU ${usUkBandToEuTag(primaryBand)} · AU ${usUkBandToAuNz(primaryBand)}`,
      note: 'Modern elastic bands match your ribcage directly—no legacy +4 inches added. Rounded symmetrically to the nearest even band (exact odd midpoints like 33.0" round up to 34).',
    },
    {
      label: '3. Subtract band from bust',
      value: `${round1(bustIn).toFixed(1)}" − ${primaryBand}" = ${round1(rawDiffIn).toFixed(1)}" (${round1(rawDiffCm).toFixed(1)} cm)`,
      note:
        Math.abs(trueDiffIn - rawDiffIn) >= 0.5
          ? `Raw bust − underbust difference is ${round1(trueDiffIn).toFixed(1)}" (${round1(inchesToCm(trueDiffIn)).toFixed(1)} cm); rounding the band shifted the working cup difference slightly.`
          : 'Rounded difference determines your starting cup letter along each regional system.',
    },
    {
      label: '4. Map to regional cup letters',
      value: `UK ${cupEntry.uk} · US ${cupEntry.us} · EU ${cupEntry.euTag} · AU ${cupEntry.au}`,
      note: en13402ComparisonText,
    },
  ];

  return {
    ok: true,
    errors: [],
    result: {
      mode: 'basic',
      unit,
      primaryBandUsUk: primaryBand,
      cupIndex,
      cupEntry,
      rawDifferenceIn: rawDiffIn,
      rawDifferenceCm: rawDiffCm,
      trueBustMinusUnderbustIn: trueDiffIn,
      effectiveUnderbustIn: underIn,
      effectiveBustIn: bustIn,
      outOfStandardBandRange,
      sizes: formatAllSystems(primaryBand, cupIndex),
      alternativeSizes,
      sisterSizes: buildSisterSizes(primaryBand, cupIndex),
      steps,
      warnings,
      fitNotes: buildFitNotes(rawDiffIn, cupIndex, 'basic'),
      en13402ComparisonText,
    },
  };
}

export function calculateAdvancedSize(inputs: AdvancedInputs): CalculationOutcome {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];
  const unit = inputs.unit;

  const minUnder = unit === 'in' ? 20 : 51;
  const maxUnder = unit === 'in' ? 60 : 152;
  const minBust = unit === 'in' ? 22 : 56;
  const maxBust = unit === 'in' ? 75 : 191;

  const fieldDefs: { key: keyof AdvancedInputs; label: string; min: number; max: number }[] = [
    { key: 'looseUnderbust', label: 'Loose underbust', min: minUnder, max: maxUnder },
    { key: 'snugUnderbust', label: 'Snug underbust', min: minUnder, max: maxUnder },
    { key: 'tightUnderbust', label: 'Tight underbust', min: minUnder, max: maxUnder },
    { key: 'standingBust', label: 'Standing bust', min: minBust, max: maxBust },
    { key: 'leaningBust', label: 'Leaning bust', min: minBust, max: maxBust },
    { key: 'lyingBust', label: 'Lying bust', min: minBust, max: maxBust },
  ];

  const parsed: Record<string, number> = {};

  for (const def of fieldDefs) {
    const val = parsePositiveNumber(String(inputs[def.key]));
    if (val === null) {
      errors.push({
        field: def.key,
        message: `Enter your ${def.label.toLowerCase()} in ${unit === 'in' ? 'inches' : 'centimetres'}.`,
        severity: 'error',
      });
    } else if (val < def.min || val > def.max) {
      errors.push({
        field: def.key,
        message: `${def.label} should be between ${def.min} and ${def.max} ${unit}.`,
        severity: 'error',
      });
    } else {
      parsed[def.key] = val;
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const looseIn = toInches(parsed.looseUnderbust, unit);
  const snugIn = toInches(parsed.snugUnderbust, unit);
  const tightIn = toInches(parsed.tightUnderbust, unit);
  const standIn = toInches(parsed.standingBust, unit);
  const leanIn = toInches(parsed.leaningBust, unit);
  const lieIn = toInches(parsed.lyingBust, unit);

  // Specific ordering warnings (H3)
  if (tightIn > looseIn + 0.1) {
    warnings.push({
      field: 'tightUnderbust',
      message:
        'Your tight underbust is larger than your loose underbust. Tight should be your smallest reading (pulled firm on exhale).',
      severity: 'warning',
    });
  } else {
    if (tightIn > snugIn + 0.1) {
      warnings.push({
        field: 'tightUnderbust',
        message:
          'Your tight underbust is slightly larger than your snug reading. Re-check tape tension so tight ≤ snug.',
        severity: 'warning',
      });
    }
    if (snugIn > looseIn + 0.1) {
      warnings.push({
        field: 'snugUnderbust',
        message:
          'Your snug underbust is slightly larger than your loose reading. Re-check tape tension so snug ≤ loose.',
        severity: 'warning',
      });
    }
  }

  const maxBustIn = Math.max(standIn, leanIn, lieIn);
  if (maxBustIn < Math.min(looseIn, snugIn) - 0.5) {
    errors.push({
      field: 'standingBust',
      message:
        'Your bust measurements are smaller than your underbust readings. Double-check all six entries.',
      severity: 'error',
    });
    return { ok: false, errors };
  }

  // Band selection (unclamped so cup math stays intact at extreme sizes)
  const squish = Math.max(0, looseIn - tightIn);
  const looseToSnug = Math.max(0, looseIn - snugIn);
  const snugToTight = Math.max(0, snugIn - tightIn);

  let bandRationale = '';
  let candidateBand: number;

  if (looseToSnug < 1 && snugToTight < 1) {
    candidateBand = Math.ceil(snugIn / 2) * 2;
    bandRationale =
      'Low ribcage compressibility detected (less than 1" between loose/snug and snug/tight). Rounded up to the next even band for comfort.';
  } else {
    candidateBand = Math.round(snugIn / 2) * 2;
    bandRationale =
      'Standard compressibility detected. Anchored to your snug underbust rounded to the nearest even band.';
  }

  // Comfort guardrail: band should be at least tight + 2"
  if (candidateBand < tightIn + 2) {
    const bumped = Math.round((tightIn + 2) / 2) * 2;
    if (bumped > candidateBand) {
      candidateBand = bumped;
      bandRationale += ` Adjusted up to ${candidateBand} to keep at least 2" of breathing room over your tight underbust.`;
    }
  }

  const outOfStandardBandRange = checkBandRange(candidateBand, warnings);

  // Composite bust calculation
  const spreadIn = leanIn - standIn;
  let compositeBustIn: number;
  let bustRationale: string;

  if (spreadIn <= 2.5) {
    compositeBustIn = (standIn + leanIn + lieIn) / 3;
    bustRationale =
      'Standing-to-leaning spread is 2.5" or less, so all three bust readings were averaged equally.';
  } else {
    compositeBustIn = standIn * 0.35 + leanIn * 0.45 + lieIn * 0.2;
    bustRationale = `Standing-to-leaning spread is ${round1(spreadIn).toFixed(1)}" (> 2.5"). Weighted leaning slightly higher (45% leaning, 35% standing, 20% lying) to account for softer or projected tissue.`;
  }

  if (compositeBustIn < snugIn - 0.1) {
    warnings.push({
      field: 'standingBust',
      message:
        'Your combined bust reading is slightly below your snug underbust. Re-check all three bust positions; starting cup was mapped to AA.',
      severity: 'warning',
    });
  }

  const rawDiffIn = compositeBustIn - candidateBand;
  const rawDiffCm = inchesToCm(rawDiffIn);
  const trueDiffIn = compositeBustIn - snugIn;

  if (rawDiffIn > 15.5) {
    warnings.push({
      field: 'leaningBust',
      message:
        'Your calculated bust-to-band difference is above 15". Standard matrix charts stop at UK K; check specialist fuller-bust fitting options.',
      severity: 'warning',
    });
  }

  const cupIndex = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(rawDiffIn)));
  const cupEntry = getCupEntry(cupIndex);

  const alternativeSizes: CalculationResult['alternativeSizes'] = [];
  if (spreadIn > 2.5) {
    const upperIdx = Math.min(CUP_PROGRESSION.length - 1, cupIndex + 1);
    const lowerIdx = Math.max(0, cupIndex - 1);
    if (upperIdx !== cupIndex) {
      alternativeSizes.push({
        label: 'One cup up option',
        reason: 'Helpful if you have fuller upper tissue or prefer unlined seamed bras without spillover.',
        sizes: formatAllSystems(candidateBand, upperIdx),
      });
    }
    if (lowerIdx !== cupIndex) {
      alternativeSizes.push({
        label: 'One cup down option',
        reason: 'Helpful if you have softer tissue that settles comfortably in shorter molded cups.',
        sizes: formatAllSystems(candidateBand, lowerIdx),
      });
    }
  } else if (candidateBand - snugIn >= 1 && candidateBand - 2 >= tightIn + 1.5 && candidateBand - 2 >= 20) {
    const altBand = candidateBand - 2;
    const altCup = Math.max(0, Math.min(CUP_PROGRESSION.length - 1, Math.round(compositeBustIn - altBand)));
    alternativeSizes.push({
      label: 'Firmer band option',
      reason: `Because your tight underbust (${formatDual(tightIn)}) gives extra room to compress, you could also test a firmer ${altBand} band.`,
      sizes: formatAllSystems(altBand, altCup),
    });
  }

  const en13402ComparisonText = describeEn13402Comparison(inchesToCm(trueDiffIn), cupEntry.euTag);

  const steps: CalculationStep[] = [
    {
      label: '1. Ribcage range (3 underbust readings)',
      value: `Loose ${formatDual(looseIn)} · Snug ${formatDual(snugIn)} · Tight ${formatDual(tightIn)}`,
      note: `Compressibility (loose − tight) = ${round1(squish).toFixed(1)}" (${round1(inchesToCm(squish)).toFixed(1)} cm).`,
    },
    {
      label: '2. Band estimate',
      value: `${candidateBand} (US/UK) · EU ${usUkBandToEuTag(candidateBand)} · AU ${usUkBandToAuNz(candidateBand)}`,
      note: bandRationale,
    },
    {
      label: '3. Composite bust estimate',
      value: formatDual(compositeBustIn),
      note: bustRationale,
    },
    {
      label: '4. Bust minus band difference',
      value: `${round1(compositeBustIn).toFixed(1)}" − ${candidateBand}" = ${round1(rawDiffIn).toFixed(1)}" (${round1(rawDiffCm).toFixed(1)} cm)`,
      note: `Mapped to UK ${cupEntry.uk} / US ${cupEntry.us} / EU ${cupEntry.euTag} / AU ${cupEntry.au}. ${en13402ComparisonText}`,
    },
  ];

  return {
    ok: true,
    errors: [],
    result: {
      mode: 'advanced',
      unit,
      primaryBandUsUk: candidateBand,
      cupIndex,
      cupEntry,
      rawDifferenceIn: rawDiffIn,
      rawDifferenceCm: rawDiffCm,
      trueBustMinusUnderbustIn: trueDiffIn,
      effectiveUnderbustIn: snugIn,
      effectiveBustIn: compositeBustIn,
      standingLeaningSpreadIn: spreadIn,
      ribcageSquishIn: squish,
      outOfStandardBandRange,
      sizes: formatAllSystems(candidateBand, cupIndex),
      alternativeSizes,
      sisterSizes: buildSisterSizes(candidateBand, cupIndex),
      steps,
      warnings,
      fitNotes: buildFitNotes(rawDiffIn, cupIndex, 'advanced', spreadIn),
      en13402ComparisonText,
    },
  };
}
