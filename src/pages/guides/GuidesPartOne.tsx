import { useState } from 'react';
import {
  SisterSizeDiagonalDiagram,
  SixMeasurementDiagram,
  TapePlacementDiagram,
} from '../../components/FittingDiagrams';
import { GuideShell } from '../../components/GuideShell';
import { RouterLink } from '../../components/RouterLink';
import { getRoute } from '../../data/routes';
import {
  AU_CUP_CAVEAT,
  BAND_CONVERSIONS,
  CUP_PROGRESSION,
  EDITORIAL_IMAGES,
  EN_13402_INTERVALS,
  IMAGE_DIMENSIONS,
  type SizingSystem,
} from '../../data/sizingData';

interface GuideProps {
  onNavigate: (path: string) => void;
}

/* ============================================================================
 * GUIDE 1: /how-to-measure-bra-size
 * Focus: Prep, physical tape placement, posture, breathing, mistakes at home.
 * ============================================================================ */
export function HowToMeasureGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/how-to-measure-bra-size')!;
  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="You don’t need a fitting room curtain or a salesperson hovering outside—just a soft tape, a mirror, and two calm minutes to get numbers you can actually trust."
      directAnswer="Stand upright in front of a mirror wearing a thin, unpadded bra—or no bra at all—and take two level readings with a soft cloth tape: your underbust directly beneath your chest, and your fullest bust across your chest without squeezing."
      relatedPaths={[
        '/how-to-measure-bra-cup-size',
        '/bra-measurements-inches-centimeters',
        '/how-to-know-if-your-bra-fits',
      ]}
    >
      <figure className="overflow-hidden rounded-lg border border-line bg-surface">
        <img
          src={EDITORIAL_IMAGES.homeMeasuring}
          alt="Soft cloth measuring tape resting beside folded organic cotton fabric and a pale ceramic dish"
          width={IMAGE_DIMENSIONS.width}
          height={IMAGE_DIMENSIONS.height}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-64 w-full object-cover sm:h-80"
        />
        <figcaption className="border-t border-line bg-surface-card px-4 py-2.5 text-xs text-ink-muted">
          Use a flexible plastic or cloth tailor’s tape—never a stiff metal carpenter’s tape, which
          adds air gaps around curved areas.
        </figcaption>
      </figure>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">What to gather before you start</h2>
        <ul className="list-disc space-y-2 pl-5 text-ink-muted">
          <li>A soft measuring tape marked in inches, centimetres, or both.</li>
          <li>A wall mirror so you can confirm the tape stays straight across your back.</li>
          <li>A notepad or your phone to jot down decimal numbers right away.</li>
          <li>
            <strong>Tip if you have no tape:</strong> wrap a non-stretchy ribbon or phone charging
            cord around yourself, mark the overlap with a pen, and lay it flat next to a ruler.
          </li>
        </ul>
      </section>

      <TapePlacementDiagram />

      <section className="prose-measure space-y-6">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Step-by-step home measuring process
        </h2>

        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            Step 1: Dress lightly (and skip padded cups)
          </h3>
          <p className="mt-2 text-ink-muted">
            Measure bare skin if you feel comfortable, or wear your thinnest unlined, non-minimizing
            bra. Push-up foam and thick lace add extra bulk that can push your bust estimate up by a
            full cup letter or more.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            Step 2: Take your underbust reading
          </h3>
          <p className="mt-2 text-ink-muted">
            Place the tape directly beneath the fold where your chest meets your ribcage. Look
            sideways in the mirror to make sure the band of tape sits level all the way around.
            Take a normal breath, exhale softly, and pull the tape comfortably snug—tight enough
            that it would not slide down, never digging painfully in. Write down the exact number.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            Step 3: Take your standing bust reading
          </h3>
          <p className="mt-2 text-ink-muted">
            Slide the tape up to the fullest part of your chest (usually level with your nipples).
            Keep your arms relaxed down at your sides—raising your arms shifts your chest slightly
            and alters the reading. Hold the tape just firm enough so it touches skin without
            flattening tissue. Record the reading to the nearest half-inch or centimetre.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-xl font-semibold text-ink">
            Step 4: Measure twice (and check your posture)
          </h3>
          <p className="mt-2 text-ink-muted">
            If you measure again and get a number within half an inch, you have a reliable reading.
            If your two tries differ by more than an inch, check whether the tape slipped down your
            back. For softer or fuller chests, adding a 90° leaning reading in our{' '}
            <RouterLink
              to="/bra-size-calculator"
              onNavigate={onNavigate}
              className="font-medium text-accent underline underline-offset-4"
            >
              Advanced Calculator Mode
            </RouterLink>{' '}
            often gives a closer starting estimate.
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Common measuring mistakes to avoid
        </h2>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Mistake</th>
                <th className="px-4 py-3">What goes wrong</th>
                <th className="px-4 py-3">Simple fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-muted">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Measuring over thick sweaters</td>
                <td className="px-4 py-3">Adds 1–3" of fabric bulk to band and bust</td>
                <td className="px-4 py-3">Measure bare or over a single unlined layer</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Letting the tape dip in back</td>
                <td className="px-4 py-3">Slanted lines measure a larger diagonal circle</td>
                <td className="px-4 py-3">Check your back angle in a mirror before reading</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Holding a deep breath</td>
                <td className="px-4 py-3">Expands your ribs so the band ends up too loose</td>
                <td className="px-4 py-3">Read the snug tape after a relaxed exhale</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Using a stretched-out tape</td>
                <td className="px-4 py-3">Old vinyl tapes stretch slightly over time</td>
                <td className="px-4 py-3">Compare the first 12" against a rigid ruler once</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 2: /how-to-measure-bra-cup-size
 * Focus: Cup depth, difference math, leaning/lying readings, myths, worked cases.
 * ============================================================================ */
export function HowToMeasureCupGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/how-to-measure-bra-cup-size')!;
  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="Most people expect a single tape reading to hand them a cup letter—then wonder why the bra they order still gaps or spills over the top."
      directAnswer="Your bra cup size comes from the difference between your fullest bust measurement and your band size—roughly one cup letter for every 1 inch (2.54 cm) of difference in US, UK, and AU sizing, or every 2 cm in strict European EN 13402 charts."
      relatedPaths={[
        '/how-to-measure-bra-size',
        '/understanding-bra-band-and-cup-sizes',
        '/bra-sister-sizes',
      ]}
    >
      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why standing alone sometimes underestimates cup size
        </h2>
        <p className="text-ink-muted">
          A standing tape measurement only captures tissue that sits forward on its own. When
          tissue is soft, projected, or rests slightly lower without a bra, a standing reading
          misses part of the volume that a supportive cup will hold once lifted.
        </p>
        <p className="text-ink-muted">
          That is why multi-measurement fitting compares three angles: <strong>standing</strong>,{' '}
          <strong>leaning forward at 90°</strong>, and <strong>lying flat on your back</strong>.
          When those three numbers are within 2.5 inches of each other, their simple average is
          usually dependable. When leaning is much higher than standing, weighting the leaning
          measurement helps prevent cups that overflow.
        </p>
      </section>

      <SixMeasurementDiagram />

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Three worked cup-size examples
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Notice how the same math behaves across different ribcage sizes and regional letter
          conventions:
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div className="rounded-lg border border-line bg-surface-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Example A · Smaller band
            </p>
            <p className="mt-2 font-mono text-sm text-ink tabular-nums">
              Band: 30"<br />
              Bust: 34"<br />
              Diff: 34 − 30 = <strong>4"</strong>
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              A 4" difference maps to <strong>D</strong> across US, UK, EU, and AU tags:{' '}
              <strong className="text-ink">30D</strong> (EU 65D, AU 8D).
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Example B · Past D cup split
            </p>
            <p className="mt-2 font-mono text-sm text-ink tabular-nums">
              Band: 34"<br />
              Bust: 40"<br />
              Diff: 40 − 34 = <strong>6"</strong>
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              6" is <strong className="text-ink">US 34DDD</strong>,{' '}
              <strong className="text-ink">UK 34E</strong>,{' '}
              <strong className="text-ink">EU 75F</strong>, and{' '}
              <strong className="text-ink">AU 12E</strong>. Always check which region the tag uses.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Example C · Leaning spread
            </p>
            <p className="mt-2 font-mono text-sm text-ink tabular-nums">
              Band: 36"<br />
              Stand 41" · Lean 44" · Lie 41.5"<br />
              Weighted bust: <strong>42.5"</strong>
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              Spread is 3.0", so leaning lifts the estimate to ~6.5" diff—try both{' '}
              <strong className="text-ink">UK 36E &amp; 36F</strong> (US 36DDD &amp; 36G).
            </p>
          </div>
        </div>
      </section>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Handling uneven breasts (asymmetry)
        </h2>
        <p className="text-ink-muted">
          Most people have one breast slightly larger than the other—this is completely normal.
          When measuring, let the tape follow the fuller side without pulling it straight across a
          dip. Fit your bra to the <strong>larger side</strong> so it does not overflow or pinch,
          then tighten the strap slightly or slip a removable cookie pad into the smaller cup if
          you want extra symmetry.
        </p>
        <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
          Three cup myths worth clearing up
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong>“DD means very large.”</strong> Not on its own. A 28DD holds far less volume
            than a 38DD because cup letters scale with the band number.
          </li>
          <li>
            <strong>“A gap at the top means the cup is too big.”</strong> Sometimes a cup is actually
            too shallow or too narrow, so the breast pushes the cup away instead of settling in.
          </li>
          <li>
            <strong>“Cup letters are fixed worldwide.”</strong> After D, US, UK, EU, and individual
            retailers like Marks &amp; Spencer or Lane Bryant use noticeably different letter lists.
          </li>
        </ul>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 3: /international-bra-size-chart
 * Focus: Complete US/UK/EU/AU band & cup charts + EN 13402 2 cm drift warning.
 * ============================================================================ */
export function InternationalChartGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/international-bra-size-chart')!;
  const [highlightSystem, setHighlightSystem] = useState<SizingSystem | 'ALL'>('ALL');

  const isHi = (sys: SizingSystem) => highlightSystem === sys;

  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="Ordering a UK E when you meant a US E—or thinking EU 80 fits an 80 cm ribcage—is one of the easiest ways to end up paying return shipping."
      directAnswer="US and UK band numbers match (28–48), EU bands convert using 5 cm steps (UK 32 = EU 70 on physical tags), and Australian bands use dress-size numbers (UK 32 = AU 10). Cup letters match through D, then diverge sharply past DD."
      relatedPaths={[
        '/bra-measurements-inches-centimeters',
        '/bra-sizing-by-brand',
        '/bra-sister-sizes',
      ]}
    >
      <div className="flex flex-wrap items-center gap-2 no-print">
        <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Highlight system:
        </span>
        {(['ALL', 'US', 'UK', 'EU', 'AU'] as const).map((sys) => (
          <button
            key={sys}
            type="button"
            onClick={() => setHighlightSystem(sys)}
            aria-pressed={highlightSystem === sys}
            className={`min-h-9 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              highlightSystem === sys
                ? 'border-accent-fill bg-accent-fill text-white'
                : 'border-line bg-surface-card text-ink-muted hover:text-ink'
            }`}
          >
            {sys === 'ALL' ? 'All columns' : sys}
          </button>
        ))}
      </div>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Band size conversion chart (US, UK, EU &amp; AU/NZ)
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Based on standard physical garment tags. Note that EU band numbers appear about 10 cm
          lower than your actual ribcage measurement in centimetres (for example, an ~81 cm / 32"
          ribcage typically wears EU 70 in European brands).
        </p>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className={`px-4 py-3 ${isHi('US') ? 'bg-accent-soft text-accent' : ''}`}>US Band</th>
                <th className={`px-4 py-3 ${isHi('UK') ? 'bg-accent-soft text-accent' : ''}`}>UK Band</th>
                <th className={`px-4 py-3 ${isHi('EU') ? 'bg-accent-soft text-accent' : ''}`}>EU Tag</th>
                <th className={`px-4 py-3 ${isHi('AU') ? 'bg-accent-soft text-accent' : ''}`}>AU / NZ</th>
                <th className="px-4 py-3">Approx. Underbust (in / cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {BAND_CONVERSIONS.map((row) => (
                <tr key={row.usUk}>
                  <td className={`px-4 py-2.5 ${isHi('US') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.usUk}</td>
                  <td className={`px-4 py-2.5 ${isHi('UK') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.usUk}</td>
                  <td className={`px-4 py-2.5 ${isHi('EU') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.euTag}</td>
                  <td className={`px-4 py-2.5 ${isHi('AU') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.auNz}</td>
                  <td className="px-4 py-2.5 text-ink-muted">
                    {row.underbustInRange} · {row.underbustCmRange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Full cup size conversion chart (AA to UK K)
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Use the <strong>Bust − Band</strong> difference in inches (or approximate centimetres)
          to match physical tag equivalents across regions. Notice that UK and most Australian
          specialty brands skip the letter “I” and use double letters (DD, FF, GG, HH, JJ).
        </p>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[580px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Diff (in)</th>
                <th className="px-4 py-3">Approx. cm</th>
                <th className={`px-4 py-3 ${isHi('UK') ? 'bg-accent-soft text-accent' : ''}`}>UK</th>
                <th className={`px-4 py-3 ${isHi('US') ? 'bg-accent-soft text-accent' : ''}`}>US</th>
                <th className={`px-4 py-3 ${isHi('EU') ? 'bg-accent-soft text-accent' : ''}`}>EU Tag</th>
                <th className={`px-4 py-3 ${isHi('AU') ? 'bg-accent-soft text-accent' : ''}`}>AU / NZ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {CUP_PROGRESSION.map((row) => (
                <tr key={row.index}>
                  <td className="px-4 py-2.5 text-ink-muted">{row.diffInches}</td>
                  <td className="px-4 py-2.5 text-ink-subtle">{row.diffCmApprox}</td>
                  <td className={`px-4 py-2.5 ${isHi('UK') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.uk}</td>
                  <td className={`px-4 py-2.5 ${isHi('US') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.us}</td>
                  <td className={`px-4 py-2.5 ${isHi('EU') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.euTag}</td>
                  <td className={`px-4 py-2.5 ${isHi('AU') ? 'bg-accent-soft font-semibold text-accent' : 'text-ink'}`}>{row.au}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-subtle">
          <strong>AU/NZ note:</strong> {AU_CUP_CAVEAT}
        </p>
      </section>

      <section className="rounded-lg border border-warning-line bg-warning-bg p-6">
        <h2 className="font-serif text-xl font-semibold text-warning-ink">
          Separate reference: EN 13402-3 metric cup intervals (2 cm steps)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-warning-ink">
          Europe’s official <strong>EN 13402-3</strong> body-measurement standard uses a different
          starting point and step size than UK/US charts. It begins <strong>AA at 10–12 cm</strong>{' '}
          and adds <strong>2 cm</strong> per cup—so it is kept separate below rather than mixed into
          the inch-based tag table above. When buying a European brand that measures directly in
          centimetres, always verify that brand’s own chart.
        </p>
        <div className="editorial-table-wrap mt-4 rounded-md border border-warning-line bg-surface-card">
          <table className="w-full min-w-[360px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-2.5">EN 13402 Cup</th>
                <th className="px-4 py-2.5">Bust − Underbust (cm)</th>
                <th className="px-4 py-2.5">Approx. Inches</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {EN_13402_INTERVALS.map((iv) => (
                <tr key={iv.cup}>
                  <td className="px-4 py-2 font-semibold text-ink">{iv.cup}</td>
                  <td className="px-4 py-2 text-ink-muted">{iv.cmRange}</td>
                  <td className="px-4 py-2 text-ink-subtle">{iv.inApprox}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 4: /bra-sister-sizes
 * Focus: Band/cup volume diagonal, practical uses, 2+ step limit.
 * ============================================================================ */
export function SisterSizesGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/bra-sister-sizes')!;
  const families = [
    { start: '30C', down: '28D', up: '32B', note: 'Compact everyday volume' },
    { start: '32DD', down: '30E', up: '34D', note: 'UK labels shown (US: 30DDD / 32DD / 34D)' },
    { start: '34F', down: '32FF', up: '36E', note: 'UK labels shown (US: 32H / 34G / 36DDD)' },
    { start: '36D', down: '34DD', up: '38C', note: 'Matches US & UK lettering through D/DD' },
    { start: '38FF', down: '36G', up: '40F', note: 'UK labels shown (US: 36I / 38H / 40G)' },
  ];

  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="If the cups fit like a dream but the band feels slightly too tight—or your exact size is sold out—you may not need a different cup volume at all."
      directAnswer="Sister sizes are bra sizes whose cups hold nearly the same volume even though the band numbers differ. To find one, go down one band and up one cup (34C → 32D), or up one band and down one cup (34C → 36B)."
      relatedPaths={[
        '/understanding-bra-band-and-cup-sizes',
        '/how-to-know-if-your-bra-fits',
        '/bra-sizing-by-brand',
      ]}
    >
      <SisterSizeDiagonalDiagram />

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          When sister sizing actually helps
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong>A firm band feels too snug:</strong> Try one band up and one cup down on the
            loosest hook so your cups do not suddenly gap or shrink.
          </li>
          <li>
            <strong>A stretchy brand feels too loose:</strong> Try one band down and one cup up to
            restore ribcage anchor support.
          </li>
          <li>
            <strong>Your exact size is sold out:</strong> Trying one adjacent sister size in a
            store can still work well if the bra’s elastic fits slightly firm or loose.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Common sister-size reference table
        </h2>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Tighter Band (+1 Cup)</th>
                <th className="px-4 py-3 bg-accent-soft text-accent">Starting Size</th>
                <th className="px-4 py-3">Looser Band (−1 Cup)</th>
                <th className="px-4 py-3">Conversion Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {families.map((f) => (
                <tr key={f.start}>
                  <td className="px-4 py-3 text-ink">{f.down}</td>
                  <td className="px-4 py-3 bg-accent-soft font-semibold text-accent">{f.start}</td>
                  <td className="px-4 py-3 text-ink">{f.up}</td>
                  <td className="px-4 py-3 font-sans text-xs text-ink-muted">{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why moving two or more bands away usually fails
        </h2>
        <p className="text-ink-muted">
          Technically, 30E, 32DD, 34D, 36C, and 38B hold similar cup volume on paper. In real life,
          however, bras are built for a different torso width every time the band number jumps.
        </p>
        <p className="text-ink-muted">
          Jumping from a 30E to a 36C gives you a band 6 inches wider than your ribcage, wider
          shoulder straps that slip off, and cups placed further apart. As a practical rule, stick
          to <strong>one sister-size step</strong> up or down from your true measured band.
        </p>
        <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
          Sister sizing across US and UK tags
        </h2>
        <p className="text-ink-muted">
          Sister sizing still works when converting between regions—just convert <em>first</em>{' '}
          before stepping diagonally. For example, if you wear a <strong>US 34DDD</strong> (a
          6-inch difference), its UK match is <strong>UK 34E</strong>. Stepping one band down and
          one cup up gives <strong>UK 32F</strong>—which is labeled <strong>US 32G</strong> in
          standard US brands, not US 32F.
        </p>
      </section>
    </GuideShell>
  );
}
