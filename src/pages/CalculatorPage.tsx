import { AlertCircle, Check, Copy, Lock, RotateCcw, TriangleAlert } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { SixMeasurementDiagram, TapePlacementDiagram } from '../components/FittingDiagrams';
import { RouterLink } from '../components/RouterLink';
import { getRoute } from '../data/routes';
import {
  AU_CUP_CAVEAT,
  CUP_PROGRESSION,
  LAST_REVIEWED_LABEL,
  type MeasurementUnit,
  type SizingSystem,
} from '../data/sizingData';
import {
  calculateAdvancedSize,
  calculateBasicSize,
  cmToInches,
  inchesToCm,
  round1,
  type CalculationResult,
  type ValidationIssue,
} from '../lib/sizingEngine';

interface CalculatorPageProps {
  onNavigate: (path: string) => void;
}

const SYSTEMS: { id: SizingSystem; label: string; region: string }[] = [
  { id: 'US', label: 'US', region: 'United States' },
  { id: 'UK', label: 'UK', region: 'United Kingdom' },
  { id: 'EU', label: 'EU', region: 'Europe (Tag Equiv.)' },
  { id: 'AU', label: 'AU', region: 'Australia / NZ' },
];

function convertInputString(val: string, from: MeasurementUnit, to: MeasurementUnit): string {
  if (from === to) return val;
  const cleaned = val.trim().replace(',', '.');
  if (!cleaned) return '';
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return val;
  const converted = to === 'cm' ? inchesToCm(num) : cmToInches(num);
  return String(round1(converted));
}

export function CalculatorPage({ onNavigate }: CalculatorPageProps) {
  const calculatorRoute = getRoute('/bra-size-calculator');
  const [mode, setMode] = useState<'basic' | 'advanced'>('basic');
  const [unit, setUnit] = useState<MeasurementUnit>('in');
  const [primarySystem, setPrimarySystem] = useState<SizingSystem>('US');

  // Basic fields
  const [underbust, setUnderbust] = useState('32');
  const [bust, setBust] = useState('36');

  // Advanced fields
  const [looseUnderbust, setLooseUnderbust] = useState('32.5');
  const [snugUnderbust, setSnugUnderbust] = useState('31.5');
  const [tightUnderbust, setTightUnderbust] = useState('30');
  const [standingBust, setStandingBust] = useState('36');
  const [leaningBust, setLeaningBust] = useState('37.5');
  const [lyingBust, setLyingBust] = useState('36.2');

  const [hasSubmitted, setHasSubmitted] = useState(true);
  const [errors, setErrors] = useState<ValidationIssue[]>([]);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const errorBoxRef = useRef<HTMLDivElement>(null);

  const outcome = useMemo(() => {
    if (!hasSubmitted) return null;
    if (mode === 'basic') {
      return calculateBasicSize({ underbust, bust, unit });
    }
    return calculateAdvancedSize({
      looseUnderbust,
      snugUnderbust,
      tightUnderbust,
      standingBust,
      leaningBust,
      lyingBust,
      unit,
    });
  }, [
    hasSubmitted,
    mode,
    unit,
    underbust,
    bust,
    looseUnderbust,
    snugUnderbust,
    tightUnderbust,
    standingBust,
    leaningBust,
    lyingBust,
  ]);

  const result: CalculationResult | undefined = outcome?.ok ? outcome.result : undefined;
  const activeErrors = hasSubmitted ? (outcome && !outcome.ok ? outcome.errors : []) : errors;

  const getFieldError = (field: string) =>
    activeErrors.find((e) => e.field === field)?.message;

  const handleUnitChange = (nextUnit: MeasurementUnit) => {
    if (nextUnit === unit) return;
    setUnderbust((v) => convertInputString(v, unit, nextUnit));
    setBust((v) => convertInputString(v, unit, nextUnit));
    setLooseUnderbust((v) => convertInputString(v, unit, nextUnit));
    setSnugUnderbust((v) => convertInputString(v, unit, nextUnit));
    setTightUnderbust((v) => convertInputString(v, unit, nextUnit));
    setStandingBust((v) => convertInputString(v, unit, nextUnit));
    setLeaningBust((v) => convertInputString(v, unit, nextUnit));
    setLyingBust((v) => convertInputString(v, unit, nextUnit));
    setUnit(nextUnit);
    setCopyStatus('idle');
    setAnnouncement(`Switched measurement units to ${nextUnit === 'in' ? 'inches' : 'centimetres'}.`);
  };

  const handleModeChange = (nextMode: 'basic' | 'advanced') => {
    if (nextMode === mode) return;
    if (nextMode === 'advanced') {
      if (underbust.trim()) setSnugUnderbust(underbust);
      if (bust.trim()) setStandingBust(bust);
    } else {
      if (snugUnderbust.trim()) setUnderbust(snugUnderbust);
      if (standingBust.trim()) setBust(standingBust);
    }
    setErrors([]);
    setMode(nextMode);
    setCopyStatus('idle');
    setAnnouncement(
      `Switched to ${nextMode === 'basic' ? 'Basic 2-measurement' : 'Advanced 6-measurement'} mode.`,
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    setCopyStatus('idle');
    const check =
      mode === 'basic'
        ? calculateBasicSize({ underbust, bust, unit })
        : calculateAdvancedSize({
            looseUnderbust,
            snugUnderbust,
            tightUnderbust,
            standingBust,
            leaningBust,
            lyingBust,
            unit,
          });
    setErrors(check.ok ? [] : check.errors);
    if (check.ok && check.result) {
      const sz = check.result.sizes[primarySystem];
      setAnnouncement(`Estimated ${primarySystem} starting size is ${sz.full}.`);
      document
        .getElementById('calculator-results')
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      setAnnouncement(`${check.errors.length} input errors found. Please review the form.`);
      requestAnimationFrame(() => errorBoxRef.current?.focus());
    }
  };

  const handleReset = () => {
    if (mode === 'basic') {
      setUnderbust('');
      setBust('');
    } else {
      setLooseUnderbust('');
      setSnugUnderbust('');
      setTightUnderbust('');
      setStandingBust('');
      setLeaningBust('');
      setLyingBust('');
    }
    // Pause live validation until user submits again so typing "3" -> "32" never flashes errors
    setHasSubmitted(false);
    setErrors([]);
    setCopyStatus('idle');
    setAnnouncement('Form cleared. Enter new measurements and select Calculate Size.');
  };

  const handleCopySummary = async () => {
    if (!result) return;
    const primary = result.sizes[primarySystem];
    const summary = [
      `BraSizePro Estimated Size (${result.mode === 'basic' ? 'Basic 2-measurement' : 'Advanced 6-measurement'})`,
      `Primary (${primarySystem}): ${primary.full} (Band ${primary.band}, Cup ${primary.cup})`,
      `Conversions: US ${result.sizes.US.full} | UK ${result.sizes.UK.full} | EU ${result.sizes.EU.full} | AU ${result.sizes.AU.full}`,
      result.sisterSizes.length > 0
        ? `Sister sizes (${primarySystem}): ${result.sisterSizes.map((s) => s.sizes[primarySystem].full).join(' / ')}`
        : '',
      'Note: Estimated starting size only. Fit varies by brand, style, and shape.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus('copied');
      setAnnouncement('Copied size summary to clipboard.');
      setTimeout(() => setCopyStatus('idle'), 2800);
    } catch {
      setCopyStatus('failed');
      setAnnouncement('Could not copy automatically. Please copy the summary text manually.');
    }
  };

  const primarySize = result ? result.sizes[primarySystem] : null;
  const placeholderHint = unit === 'in' ? 'e.g. 32' : 'e.g. 81';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Breadcrumbs currentLabel="Bra Size Calculator" onNavigate={onNavigate} />

      {/* Concise screen-reader status node instead of wrapping entire results tables in aria-live */}
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
          Free Browser-Side Tool · Updated {LAST_REVIEWED_LABEL}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Bra Size Calculator
        </h1>
        <p data-speakable="true" className="mt-3 text-base leading-relaxed text-ink-muted">
          No &ldquo;+4 inches&rdquo; guesswork, no popups, and nothing uploaded to a server. Start
          with two quick measurements in Basic Mode—or switch to Advanced Mode for six readings
          that account for ribcage comfort and softer or projected shape.
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <section
          aria-label="Measurement inputs"
          className="rounded-lg border border-line bg-surface-card p-5 sm:p-7 lg:col-span-6"
        >
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div role="group" aria-label="Calculation mode" className="inline-flex rounded-md bg-surface p-1">
              <button
                type="button"
                onClick={() => handleModeChange('basic')}
                aria-pressed={mode === 'basic'}
                className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'basic'
                    ? 'bg-surface-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Basic (2)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('advanced')}
                aria-pressed={mode === 'advanced'}
                className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  mode === 'advanced'
                    ? 'bg-surface-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Advanced (6)
              </button>
            </div>

            <div role="group" aria-label="Measurement unit" className="inline-flex rounded-md bg-surface p-1">
              <button
                type="button"
                onClick={() => handleUnitChange('in')}
                aria-pressed={unit === 'in'}
                className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  unit === 'in'
                    ? 'bg-surface-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Inches (in)
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange('cm')}
                aria-pressed={unit === 'cm'}
                className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  unit === 'cm'
                    ? 'bg-surface-card text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Centimetres (cm)
              </button>
            </div>
          </div>

          <noscript>
            <p className="mt-4 rounded-md border border-warning-line bg-warning-bg px-3.5 py-2.5 text-xs leading-relaxed text-warning-ink">
              JavaScript is disabled. Live recalculation needs browser JavaScript, while the
              sample 32D estimate, cup difference chart below, and all eight fitting guides remain
              readable without it.
            </p>
          </noscript>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {mode === 'basic' ? (
              <>
                <InputField
                  id="basic-underbust"
                  label={`Underbust (${unit})`}
                  helper="Snug, level measurement directly beneath your breasts while breathing normally. Accepts decimals (dot or comma)."
                  value={underbust}
                  onChange={setUnderbust}
                  placeholder={placeholderHint}
                  unit={unit}
                  error={getFieldError('underbust')}
                />
                <InputField
                  id="basic-bust"
                  label={`Standing Bust (${unit})`}
                  helper="Measure around the fullest part of your chest without pressing down on tissue."
                  value={bust}
                  onChange={setBust}
                  placeholder={unit === 'in' ? 'e.g. 36' : 'e.g. 91'}
                  unit={unit}
                  error={getFieldError('bust')}
                />
              </>
            ) : (
              <>
                <div className="rounded-md bg-surface p-3.5 text-xs leading-relaxed text-ink-muted">
                  <strong>Multi-measurement method:</strong> Inspired by established six-measurement
                  fitting principles. This uses BraSizePro’s documented formulas below and is{' '}
                  <strong>not</strong> identical to A Bra That Fits or any proprietary brand tool.
                </div>

                <fieldset className="space-y-4">
                  <legend className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Underbust (Ribcage)
                  </legend>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <InputField
                      id="adv-loose"
                      label={`Loose (${unit})`}
                      helper="Lightly touching skin"
                      value={looseUnderbust}
                      onChange={setLooseUnderbust}
                      unit={unit}
                      error={getFieldError('looseUnderbust')}
                    />
                    <InputField
                      id="adv-snug"
                      label={`Snug (${unit})`}
                      helper="Firm, comfortable feel"
                      value={snugUnderbust}
                      onChange={setSnugUnderbust}
                      unit={unit}
                      error={getFieldError('snugUnderbust')}
                    />
                    <InputField
                      id="adv-tight"
                      label={`Tight (${unit})`}
                      helper="Pulled tight on exhale"
                      value={tightUnderbust}
                      onChange={setTightUnderbust}
                      unit={unit}
                      error={getFieldError('tightUnderbust')}
                    />
                  </div>
                </fieldset>

                <fieldset className="space-y-4 border-t border-line pt-4">
                  <legend className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Full Bust (3 Positions)
                  </legend>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <InputField
                      id="adv-standing"
                      label={`Standing (${unit})`}
                      helper="Upright, arms relaxed"
                      value={standingBust}
                      onChange={setStandingBust}
                      unit={unit}
                      error={getFieldError('standingBust')}
                    />
                    <InputField
                      id="adv-leaning"
                      label={`Leaning (${unit})`}
                      helper="Bent forward 90°"
                      value={leaningBust}
                      onChange={setLeaningBust}
                      unit={unit}
                      error={getFieldError('leaningBust')}
                    />
                    <InputField
                      id="adv-lying"
                      label={`Lying (${unit})`}
                      helper="Flat on your back"
                      value={lyingBust}
                      onChange={setLyingBust}
                      unit={unit}
                      error={getFieldError('lyingBust')}
                    />
                  </div>
                </fieldset>
              </>
            )}

            <div className="border-t border-line pt-4">
              <span className="block text-sm font-medium text-ink">Primary sizing system</span>
              <div role="group" aria-label="Primary sizing system" className="mt-2 grid grid-cols-4 gap-2">
                {SYSTEMS.map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setPrimarySystem(sys.id)}
                    aria-pressed={primarySystem === sys.id}
                    className={`min-h-11 rounded-md border px-2 py-2 text-sm font-medium transition-colors ${
                      primarySystem === sys.id
                        ? 'border-accent-fill bg-accent-fill text-white'
                        : 'border-line bg-canvas text-ink hover:border-line-strong'
                    }`}
                  >
                    {sys.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-md bg-accent-fill px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Calculate Size
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            </div>

            <p className="flex items-center gap-2 text-xs text-ink-subtle">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Private by design: calculations run inside your browser and are never sent to a server.
            </p>
          </form>

          <div className="mt-7">
            {mode === 'basic' ? <TapePlacementDiagram /> : <SixMeasurementDiagram />}
          </div>
        </section>

        <section
          id="calculator-results"
          aria-label="Calculation results"
          className="space-y-6 lg:col-span-6"
        >
          {!hasSubmitted && (
            <div className="rounded-lg border border-line bg-surface p-8 text-center">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Enter your measurements and select Calculate Size
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Results will display here with band size, cup size, sister sizes, regional
                conversions, and the exact steps used.
              </p>
            </div>
          )}

          {hasSubmitted && activeErrors.length > 0 && (
            <div
              ref={errorBoxRef}
              tabIndex={-1}
              role="alert"
              className="rounded-lg border border-error-line bg-error-bg p-5 text-error-ink"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-sm font-semibold">Please check your entries</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                    {activeErrors.map((err) => (
                      <li key={`${err.field}-${err.message}`}>{err.message}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {result && primarySize && (
            <>
              <div className="rounded-lg border border-line bg-surface-card p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                      Estimated {primarySystem} Starting Size ·{' '}
                      {result.mode === 'basic' ? 'Basic Mode' : 'Advanced 6-Measurement'}
                    </p>
                    <p className="mt-2 font-serif text-5xl font-semibold text-ink tabular-nums">
                      {primarySize.full}
                    </p>
                  </div>
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-ok-ink" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy summary
                        </>
                      )}
                    </button>
                    {copyStatus === 'failed' && (
                      <p className="mt-1 text-xs text-error-ink">
                        Clipboard blocked—select text to copy.
                      </p>
                    )}
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-5">
                  <div>
                    <dt className="text-xs text-ink-subtle">Band size</dt>
                    <dd className="mt-0.5 font-mono text-lg font-medium text-ink tabular-nums">
                      {primarySize.band}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-subtle">Cup size</dt>
                    <dd className="mt-0.5 font-mono text-lg font-medium text-ink">
                      {primarySize.cup}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-subtle">Bust − Band</dt>
                    <dd className="mt-0.5 font-mono text-lg font-medium text-ink tabular-nums">
                      {round1(result.rawDifferenceIn).toFixed(1)}"
                    </dd>
                  </div>
                </dl>

                {result.warnings.length > 0 && (
                  <div className="mt-5 space-y-2">
                    {result.warnings.map((w) => (
                      <div
                        key={w.message}
                        className="flex items-start gap-2.5 rounded-md border border-warning-line bg-warning-bg p-3.5 text-xs leading-relaxed text-warning-ink"
                      >
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{w.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-line bg-surface-card p-6">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  International size conversions
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Conversions are approximate starting equivalents. Check brand tags before buying.
                </p>
                <div className="editorial-table-wrap mt-4">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-line text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                      <tr>
                        <th className="py-2.5 pr-4">System</th>
                        <th className="py-2.5 pr-4">Band</th>
                        <th className="py-2.5 pr-4">Cup</th>
                        <th className="py-2.5">Complete Size</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line font-mono tabular-nums">
                      {SYSTEMS.map((sys) => {
                        const s = result.sizes[sys.id];
                        const isSelected = sys.id === primarySystem;
                        return (
                          <tr key={sys.id} className={isSelected ? 'bg-accent-soft' : ''}>
                            <td className="py-3 pr-4 font-sans font-medium text-ink">
                              {sys.label}
                              <span className="block text-xs font-normal text-ink-subtle">
                                {sys.region}
                              </span>
                            </td>
                            <td className="py-3 pr-4 text-ink">{s.band}</td>
                            <td className="py-3 pr-4 text-ink">{s.cup}</td>
                            <td className="py-3 font-semibold text-ink">{s.full}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-subtle">
                  <strong>EU note:</strong> {result.en13402ComparisonText}{' '}
                  <RouterLink
                    to="/international-bra-size-chart"
                    onNavigate={onNavigate}
                    className="text-accent underline underline-offset-4"
                  >
                    See full EU &amp; EN 13402 guide
                  </RouterLink>
                  .
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                  <strong>AU/NZ note:</strong> {AU_CUP_CAVEAT}
                </p>
              </div>

              <div className="rounded-lg border border-line bg-surface-card p-6">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Sister sizes &amp; nearby options
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Sister sizes hold a similar cup volume on a neighboring band. Try one step up or
                  down if the band feels too tight or too loose.
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {result.sisterSizes.map((sister) => (
                    <div key={sister.label} className="rounded-md border border-line bg-canvas p-4">
                      <p className="text-xs font-medium text-ink-subtle">{sister.label}</p>
                      <p className="mt-1 font-mono text-2xl font-semibold text-ink tabular-nums">
                        {sister.sizes[primarySystem].full}
                      </p>
                      <p className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
                        US {sister.sizes.US.full} · UK {sister.sizes.UK.full} · EU{' '}
                        {sister.sizes.EU.full} · AU {sister.sizes.AU.full}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {sister.description}
                      </p>
                    </div>
                  ))}
                </div>

                {result.alternativeSizes.length > 0 && (
                  <div className="mt-4 space-y-3 border-t border-line pt-4">
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Additional options to try
                    </h3>
                    {result.alternativeSizes.map((alt) => (
                      <div key={alt.label} className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-sm font-medium text-ink">{alt.label}</p>
                          <p className="text-xs text-ink-muted">{alt.reason}</p>
                        </div>
                        <span className="font-mono text-base font-semibold text-accent whitespace-nowrap shrink-0 tabular-nums">
                          {alt.sizes[primarySystem].full}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-line bg-surface-card p-6">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  How this estimate was calculated
                </h2>
                <ol className="mt-4 space-y-4">
                  {result.steps.map((step) => (
                    <li key={step.label} className="border-b border-line pb-3 last:border-b-0 last:pb-0">
                      <p className="text-xs font-semibold text-ink-muted">{step.label}</p>
                      <p className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                        {step.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{step.note}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-line bg-surface p-6">
                <h2 className="font-serif text-lg font-semibold text-ink">
                  Fit limitations &amp; next steps
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                  {result.fitNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  <RouterLink
                    to="/how-to-know-if-your-bra-fits"
                    onNavigate={onNavigate}
                    className="text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    Use the 7-point fit checklist
                  </RouterLink>
                  <RouterLink
                    to="/bra-sizing-by-brand"
                    onNavigate={onNavigate}
                    className="text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    Check brand sizing quirks
                  </RouterLink>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      <section className="mt-14 border-t border-line pt-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Cup difference measurement chart
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Subtract your calculated band size from your bust measurement to locate your row. Your
            current calculated cup row is highlighted automatically.
          </p>
        </div>

        <div className="editorial-table-wrap mt-6 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Bust − Band (in)</th>
                <th className="px-4 py-3">Approx. cm</th>
                <th className="px-4 py-3">UK Cup</th>
                <th className="px-4 py-3">US Cup</th>
                <th className="px-4 py-3">EU Tag Cup</th>
                <th className="px-4 py-3">AU / NZ Cup</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {CUP_PROGRESSION.slice(0, 13).map((row) => {
                const isActive = result?.cupIndex === row.index;
                return (
                  <tr
                    key={row.index}
                    className={isActive ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}
                  >
                    <td className="px-4 py-2.5">{row.diffInches}</td>
                    <td className="px-4 py-2.5 text-ink-muted">{row.diffCmApprox}</td>
                    <td className="px-4 py-2.5">{row.uk}</td>
                    <td className="px-4 py-2.5">{row.us}</td>
                    <td className="px-4 py-2.5">{row.euTag}</td>
                    <td className="px-4 py-2.5">{row.au}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-subtle">
          Need extended cups (UK J–K) or full band conversion rows? See our{' '}
          <RouterLink
            to="/international-bra-size-chart"
            onNavigate={onNavigate}
            className="text-accent underline underline-offset-4"
          >
            International Bra Size Chart and Conversion Guide
          </RouterLink>
          .
        </p>
      </section>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Basic Mode vs. Advanced Mode
        </h2>
        <div className="editorial-table-wrap mt-5 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Feature</th>
                <th className="px-4 py-3">Basic Mode (2 Measurements)</th>
                <th className="px-4 py-3">Advanced Mode (6 Measurements)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-muted">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Inputs needed</td>
                <td className="px-4 py-3">Snug underbust &amp; standing bust</td>
                <td className="px-4 py-3">Loose, snug, tight underbust + standing, leaning, lying bust</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Band selection</td>
                <td className="px-4 py-3">Direct underbust (+0), symmetric nearest even band</td>
                <td className="px-4 py-3">Adjusts for ribcage squish and keeps ≥ 2" over tight</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Shape handling</td>
                <td className="px-4 py-3">Standing snapshot only</td>
                <td className="px-4 py-3">Weights leaning bust higher if spread &gt; 2.5"</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Best for</td>
                <td className="px-4 py-3">Quick baseline estimate</td>
                <td className="px-4 py-3">Between sizes, softer tissue, or projected shapes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <FaqSection items={calculatorRoute?.faqs} heading="Common calculator questions" />
    </div>
  );
}

interface InputFieldProps {
  id: string;
  label: string;
  helper: string;
  value: string;
  onChange: (val: string) => void;
  unit: MeasurementUnit;
  placeholder?: string;
  error?: string;
}

function InputField({
  id,
  label,
  helper,
  value,
  onChange,
  unit,
  placeholder,
  error,
}: InputFieldProps) {
  const helperId = `${id}-help`;
  const errorId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${helperId} ${errorId}` : helperId}
          className={`min-h-11 w-full rounded-md border bg-canvas px-3.5 py-2 pr-10 font-mono text-sm text-ink tabular-nums transition-colors ${
            error
              ? 'border-error-ink focus-visible:outline-error-ink'
              : 'border-line-strong hover:border-ink-subtle'
          }`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-subtle"
        >
          {unit}
        </span>
      </div>
      <p id={helperId} className="mt-1 text-xs leading-relaxed text-ink-subtle">
        {helper}
      </p>
      {error && (
        <p id={errorId} className="mt-1 text-xs font-medium text-error-ink">
          {error}
        </p>
      )}
    </div>
  );
}
