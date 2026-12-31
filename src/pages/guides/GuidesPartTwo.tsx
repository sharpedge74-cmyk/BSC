import { Check, Search } from 'lucide-react';
import { useState } from 'react';
import { GuideShell } from '../../components/GuideShell';
import { RouterLink } from '../../components/RouterLink';
import { getRoute } from '../../data/routes';
import {
  BAND_CONVERSIONS,
  BRAND_REFERENCES,
  CM_PER_INCH,
  CUP_PROGRESSION,
  EDITORIAL_IMAGES,
  IMAGE_DIMENSIONS,
  usUkBandToEuTag,
} from '../../data/sizingData';

interface GuideProps {
  onNavigate: (path: string) => void;
}

/* ============================================================================
 * GUIDE 5: /how-to-know-if-your-bra-fits
 * Focus: Interactive 7-point self-check, scoop-and-swoop, symptom -> fix table.
 * ============================================================================ */
const FIT_CHECK_ITEMS = [
  {
    id: 'band-hook',
    title: 'Loosest hook holds firmly',
    detail: 'A brand-new bra feels snug and stable on the loosest hook—leaving tighter hooks for later as elastic stretches.',
  },
  {
    id: 'band-level',
    title: 'Band sits level in back',
    detail: 'Look sideways in a mirror: the back of the band runs straight across, not climbing toward your shoulder blades.',
  },
  {
    id: 'center-gore',
    title: 'Center gore rests flat',
    detail: 'On underwire bras, the small fabric bridge between the cups lies flat against your breastbone without floating.',
  },
  {
    id: 'underwire',
    title: 'Wires frame tissue cleanly',
    detail: 'Underwires follow your natural breast fold underneath and on the sides—never poking into soft breast tissue.',
  },
  {
    id: 'cup-smooth',
    title: 'Smooth cup edge (no double-bust)',
    detail: 'Tissue stays inside the cup without spilling over the top edge or leaving large empty pockets when standing straight.',
  },
  {
    id: 'straps',
    title: 'Straps stay put without digging',
    detail: 'Shoulder straps adjust lightly to stay on without carrying heavy weight or leaving deep grooves.',
  },
  {
    id: 'movement',
    title: 'Stays anchored when you move',
    detail: 'Raise both arms overhead and twist gently. The band should stay down beneath your chest without riding over tissue.',
  },
];

export function BraFitCheckGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/how-to-know-if-your-bra-fits')!;
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="Straps slipping down your arm by lunch, or a band sneaking up your shoulder blades? Before blaming your posture, run this 60-second fit check."
      directAnswer="A well-fitting bra feels anchored by a level band on the loosest hook, keeps its center gore flat against your breastbone (for underwire styles), wraps all breast tissue cleanly inside the cups, and stays in place when you lift your arms."
      relatedPaths={[
        '/bra-sister-sizes',
        '/bra-sizing-by-brand',
        '/how-to-measure-bra-size',
      ]}
    >
      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Do the “scoop and swoop” before judging fit
        </h2>
        <p className="text-ink-muted">
          Always lean forward slightly, slip your opposite hand into the cup, and gently gather all
          tissue from the side under your arm forward into the cup. Adjust the wire directly into
          your natural crease, stand back up, and only <em>then</em> check the fit points below.
          Skipping this step often hides a cup that is one or two sizes too small.
        </p>
      </section>

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Interactive 7-point bra fit checklist
          </h2>
          <p className="font-mono text-sm text-ink-muted tabular-nums">
            {checked.length} of {FIT_CHECK_ITEMS.length} checked
          </p>
        </div>
        <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface-card">
          {FIT_CHECK_ITEMS.map((item) => {
            const isDone = checked.includes(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-4 p-4 transition-colors hover:bg-canvas sm:p-5"
              >
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggle(item.id)}
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-line-strong bg-canvas checked:border-accent-fill checked:bg-accent-fill"
                  />
                  {isDone && (
                    <Check
                      className="pointer-events-none absolute h-3.5 w-3.5 text-white"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span>
                  <span className={`block text-sm font-semibold ${isDone ? 'text-accent' : 'text-ink'}`}>
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-muted">{item.detail}</span>
                </span>
              </label>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Common fit problems and exact fixes
        </h2>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[580px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">What you notice</th>
                <th className="px-4 py-3">Most likely cause</th>
                <th className="px-4 py-3">What to try next</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-muted">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Band rides up your back</td>
                <td className="px-4 py-3">Band is too big or stretched out</td>
                <td className="px-4 py-3">Go down one band size and up one cup (sister size)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Overflow / “quadboob” at top</td>
                <td className="px-4 py-3">Cup is too small or too closed on top</td>
                <td className="px-4 py-3">Try one to two cup sizes up on the same band</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Cup gapes near straps</td>
                <td className="px-4 py-3">Cup too big, or shape too shallow/tall</td>
                <td className="px-4 py-3">Try a shorter plunge or unlined cup before sizing down</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Center gore floats off chest</td>
                <td className="px-4 py-3">Cups too small, forcing band outward</td>
                <td className="px-4 py-3">Keep band firm and try one to two cup sizes larger</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Straps dig into shoulders</td>
                <td className="px-4 py-3">Band is too loose to carry support</td>
                <td className="px-4 py-3">Loosen straps slightly and test a firmer band size</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Underwire pokes underarm</td>
                <td className="px-4 py-3">Wire too narrow or sitting on breast tissue</td>
                <td className="px-4 py-3">Try one cup larger or a wider-wire brand</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 6: /bra-sizing-by-brand
 * Focus: Verified notes on 8 specific brands (VS, Wacoal, M&S, Zivame,
 * ThirdLove, Lane Bryant/Cacique, SKIMS, Clovia). Filterable & source-linked.
 * ============================================================================ */
export function BraSizingByBrandGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/bra-sizing-by-brand')!;
  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'US' | 'UK' | 'India / UK-aligned'>('ALL');

  const filtered = BRAND_REFERENCES.filter((brand) => {
    const matchesRegion = regionFilter === 'ALL' || brand.primarySystem === regionFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      brand.name.toLowerCase().includes(q) ||
      brand.keyQuirk.toLowerCase().includes(q) ||
      brand.bandMethod.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="If you’ve ever wondered why you wear one letter at Victoria’s Secret and a totally different one at Marks & Spencer or Lane Bryant, it isn’t you—it’s the chart."
      directAnswer="Bra brands do not share one universal formula. Some use direct underbust sizing, others publish +2/+3 or +4/+5 charts, Victoria’s Secret measures above the bust, Marks & Spencer skips FF, and Lane Bryant’s Cacique inserts an extra F cup after DDD."
      relatedPaths={[
        '/international-bra-size-chart',
        '/bra-sister-sizes',
        '/sources-and-references',
      ]}
    >
      <figure className="overflow-hidden rounded-lg border border-line bg-surface">
        <img
          src={EDITORIAL_IMAGES.brandTextiles}
          alt="Stacked swatches of ivory cotton, delicate grey mesh, stone knit, and deep slate microfiber on a wooden tailor bench"
          width={IMAGE_DIMENSIONS.width}
          height={IMAGE_DIMENSIONS.height}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-60 w-full object-cover sm:h-72"
        />
        <figcaption className="border-t border-line bg-surface-card px-4 py-2.5 text-xs text-ink-muted">
          Beyond label systems, fabric stretch (cotton vs. bonded microfiber vs. rigid mesh) alters
          how true-to-size a bra feels on the body.
        </figcaption>
      </figure>

      <section className="prose-measure space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why we do not make separate “brand calculators”
        </h2>
        <p className="text-ink-muted">
          Most lingerie brands follow standard inch-band sizing with a few specific chart habits
          or cup letter omissions. Instead of inventing fake brand formulas, BraSizePro documents
          each brand’s published differences right here so you can adjust your{' '}
          <RouterLink
            to="/bra-size-calculator"
            onNavigate={onNavigate}
            className="font-medium text-accent underline underline-offset-4"
          >
            calculator estimate
          </RouterLink>{' '}
          with eyes wide open.
        </p>
      </section>

      {/* Filter Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between no-print">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter brands (e.g. M&S, Cacique)..."
            aria-label="Filter brands by name or sizing rule"
            className="min-h-10 w-full rounded-md border border-line-strong bg-surface-card pl-9 pr-3 text-sm text-ink"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'US', 'UK', 'India / UK-aligned'] as const).map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setRegionFilter(reg)}
              aria-pressed={regionFilter === reg}
              className={`min-h-9 rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                regionFilter === reg
                  ? 'border-accent-fill bg-accent-fill text-white'
                  : 'border-line bg-surface-card text-ink-muted hover:text-ink'
              }`}
            >
              {reg === 'ALL' ? 'All 8 brands' : reg}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.length === 0 && (
          <p className="rounded-lg border border-line bg-surface p-6 text-sm text-ink-muted md:col-span-2">
            No brands matched your filter. Try clearing the search box.
          </p>
        )}
        {filtered.map((brand) => (
          <article
            key={brand.id}
            className="flex flex-col justify-between rounded-lg border border-line bg-surface-card p-5"
          >
            <div>
              <p className="text-xs text-ink-subtle">
                {brand.primarySystem} · {brand.bandMethod}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-ink">{brand.name}</h3>
              <p className="mt-2 font-mono text-xs text-ink-muted">
                Cups: {brand.cupProgression}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{brand.keyQuirk}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                <strong className="text-ink">Shopping tip:</strong> {brand.shoppingTip}
              </p>
            </div>
            <div className="mt-4 border-t border-line pt-3 text-xs text-ink-subtle">
              Reference:{' '}
              <a
                href={brand.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                {brand.sourceName}
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-lg border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Quick comparison: two common cup traps
        </h2>
        <div className="editorial-table-wrap mt-4">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-line text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="py-2.5 pr-4">Bust − Band</th>
                <th className="py-2.5 pr-4">Standard UK</th>
                <th className="py-2.5 pr-4">Marks &amp; Spencer</th>
                <th className="py-2.5 pr-4">Standard US</th>
                <th className="py-2.5">Lane Bryant (Cacique)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              <tr><td className="py-2.5 pr-4">6"</td><td className="py-2.5 pr-4">E</td><td className="py-2.5 pr-4">E</td><td className="py-2.5 pr-4">DDD</td><td className="py-2.5">DDD</td></tr>
              <tr><td className="py-2.5 pr-4">7"</td><td className="py-2.5 pr-4">F</td><td className="py-2.5 pr-4">F</td><td className="py-2.5 pr-4">G</td><td className="py-2.5 font-semibold text-accent">F</td></tr>
              <tr><td className="py-2.5 pr-4">8"</td><td className="py-2.5 pr-4">FF</td><td className="py-2.5 pr-4 font-semibold text-accent">G (skips FF)</td><td className="py-2.5 pr-4">H</td><td className="py-2.5 font-semibold text-accent">G</td></tr>
              <tr><td className="py-2.5 pr-4">9"</td><td className="py-2.5 pr-4">G</td><td className="py-2.5 pr-4 font-semibold text-accent">GG</td><td className="py-2.5 pr-4">I</td><td className="py-2.5 font-semibold text-accent">H</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-subtle">
          Brand size charts can change over time. Always verify the current chart on the retailer’s
          product page before ordering.
        </p>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 7: /bra-measurements-inches-centimeters
 * Focus: Exact 1 in = 2.54 cm tables, rounding rules, precision traps.
 * ============================================================================ */
export function InchesCmGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/bra-measurements-inches-centimeters')!;
  const inchesRows = [26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50];

  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="Most soft tapes show centimetres on one side and inches on the other—yet quick mental math with “2.5” quietly drifts just far enough to nudge you into the wrong band."
      directAnswer="Multiply inches by exactly 2.54 to get centimetres, or divide centimetres by 2.54 to get inches. Avoid rounding 1 inch to 2.5 cm—at a 40-inch bust, that shortcut leaves you off by 1.6 cm (over half a cup step)."
      relatedPaths={[
        '/international-bra-size-chart',
        '/how-to-measure-bra-size',
        '/bra-size-calculator',
      ]}
    >
      <figure className="overflow-hidden rounded-lg border border-line bg-surface">
        <img
          src={EDITORIAL_IMAGES.precisionRuler}
          alt="Soft ivory fabric measuring tape laid straight beside a slender matte charcoal pencil on pale linen"
          width={IMAGE_DIMENSIONS.width}
          height={IMAGE_DIMENSIONS.height}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-56 w-full object-cover sm:h-72"
        />
        <figcaption className="border-t border-line bg-surface-card px-4 py-2.5 text-xs text-ink-muted">
          Centimetre markings are smaller and easier to read to the nearest 0.5 cm; convert with
          2.54 instead of estimating by eye.
        </figcaption>
      </figure>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Exact conversion vs. quick mental math
        </h2>
        <p className="text-ink-muted">
          On a 10 cm span, multiplying by 2.5 instead of 2.54 only shifts the number by 0.16 cm.
          On a 38-inch ribcage, however, <span className="font-mono">38 × 2.5 = 95.0 cm</span>{' '}
          while the exact figure is <span className="font-mono">38 × 2.54 = 96.5 cm</span>—enough
          to land on the wrong side of a band rounding boundary.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Exact inches to centimetres lookup table
        </h2>
        <div className="editorial-table-wrap mt-4 rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Inches (in)</th>
                <th className="px-4 py-3">Exact Centimetres (cm)</th>
                <th className="px-4 py-3">If Underbust → Basic US/UK Band</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {inchesRows.map((inch) => (
                <tr key={inch}>
                  <td className="px-4 py-2.5 text-ink">{inch}.0"</td>
                  <td className="px-4 py-2.5 text-ink">{(inch * CM_PER_INCH).toFixed(1)} cm</td>
                  <td className="px-4 py-2.5 text-ink-muted">
                    {inch} (EU {usUkBandToEuTag(inch)}
                    {inch === 26 ? ', specialty' : ''})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          How rounding works at “in-between” decimals
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong>At 32.5" (82.6 cm):</strong> You sit between a 32 and 34 band. Round up for a
            gentler fit, or check a firmer 32 band if your ribcage compresses easily.
          </li>
          <li>
            <strong>Buying a US or UK bra with a cm tape:</strong> Measure your underbust and bust
            in centimetres, divide both by <span className="font-mono">2.54</span>, and keep one
            decimal place. For instance, <span className="font-mono">83 cm ÷ 2.54 = 32.7"</span>{' '}
            and <span className="font-mono">96 cm ÷ 2.54 = 37.8"</span> (about a 32DD/34D starting
            range).
          </li>
          <li>
            <strong>Why EU tag numbers look ~10 cm smaller:</strong> Physical EU tags offset band
            numbers below your ribcage cm measurement. See the{' '}
            <RouterLink
              to="/international-bra-size-chart"
              onNavigate={onNavigate}
              className="text-accent underline underline-offset-4"
            >
              International Size Chart
            </RouterLink>{' '}
            for both tag-equivalent tables and EN 13402 intervals.
          </li>
          <li>
            <strong>One decimal place is plenty:</strong> Human breathing shifts chest size by
            roughly 0.5–1.5 cm automatically. Measuring to the nearest 0.5 cm or 0.25" gives all the
            precision you need.
          </li>
        </ul>
      </section>
    </GuideShell>
  );
}

/* ============================================================================
 * GUIDE 8: /understanding-bra-band-and-cup-sizes
 * Focus: Mental model of band+cup, 80% band support, proportional cup volume.
 * ============================================================================ */
export function BandAndCupBasicsGuide({ onNavigate }: GuideProps) {
  const route = getRoute('/understanding-bra-band-and-cup-sizes')!;
  return (
    <GuideShell
      route={route}
      onNavigate={onNavigate}
      hook="Almost everyone grows up thinking “D” means one fixed cup size. Learning how the band number and cup letter move together makes shopping click overnight."
      directAnswer="A bra size has two connected parts: the band number gives your approximate ribcage size and carries most of the support, while the cup letter describes how many inches larger your bust is than that band. A cup letter never has one fixed size on its own."
      relatedPaths={[
        '/bra-sister-sizes',
        '/how-to-measure-bra-cup-size',
        '/how-to-know-if-your-bra-fits',
      ]}
    >
      <section className="rounded-lg border border-line bg-surface-card p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
          Anatomy of a bra label
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <div className="flex items-baseline gap-1 font-serif text-6xl font-semibold text-ink">
            <span className="border-b-4 border-accent pb-1">34</span>
            <span className="border-b-4 border-warning-ink pb-1">D</span>
          </div>
          <div className="max-w-md space-y-2 text-sm text-ink-muted">
            <p>
              <strong className="text-accent">34 (Band):</strong> Designed to fit snugly around a
              ~34-inch ribcage. Provides roughly 80% of the bra’s support.
            </p>
            <p>
              <strong className="text-warning-ink">D (Cup):</strong> Stands for a 4-inch difference
              between bust and band—meaning about a 38-inch fullest bust on a 34 band.
            </p>
          </div>
        </div>
      </section>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why a 32D is smaller than a 36D
        </h2>
        <p className="text-ink-muted">
          The biggest surprise for most shoppers is learning that a <strong>D cup</strong> is not a
          single shape or bowl size. Think of it like a ratio: every time the band goes up by 2
          inches, the cup wire and volume grow slightly larger to stay proportional to a wider
          chest.
        </p>
        <div className="editorial-table-wrap rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">Bra Size</th>
                <th className="px-4 py-3">Band</th>
                <th className="px-4 py-3">Bust − Band</th>
                <th className="px-4 py-3">Relative Cup Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              <tr><td className="px-4 py-2.5 text-ink">30D</td><td className="px-4 py-2.5">30"</td><td className="px-4 py-2.5">4"</td><td className="px-4 py-2.5 font-sans text-ink-muted">Smallest of these four</td></tr>
              <tr><td className="px-4 py-2.5 text-ink">32D</td><td className="px-4 py-2.5">32"</td><td className="px-4 py-2.5">4"</td><td className="px-4 py-2.5 font-sans text-ink-muted">Same volume as 30DD / 34C</td></tr>
              <tr><td className="px-4 py-2.5 text-ink">34D</td><td className="px-4 py-2.5">34"</td><td className="px-4 py-2.5">4"</td><td className="px-4 py-2.5 font-sans text-ink-muted">Same volume as 32DD / 36C</td></tr>
              <tr><td className="px-4 py-2.5 text-ink">36D</td><td className="px-4 py-2.5">36"</td><td className="px-4 py-2.5">4"</td><td className="px-4 py-2.5 font-sans text-ink-muted">Largest of these four</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="bust-size-chart" className="scroll-mt-24 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Bra Size to Bust Size Chart
        </h2>
        <p className="prose-measure text-ink-muted">
          <strong>Bust size</strong> is your full chest body measurement in inches or centimetres,
          while <strong>bra size</strong> combines your band number (approximate underbust) with a
          cup letter (how many inches fuller your bust is than that band).
        </p>
        <p className="prose-measure text-sm text-ink-muted">
          The table below covers bands <strong>28–44</strong> and cups <strong>A–G</strong> using
          our standard 1-inch-per-cup reference progression. Because UK and US cup labels differ
          above DD, columns past DD show both labels side by side (<strong>UK E / US DDD</strong>{' '}
          and <strong>UK F / US G</strong>). All values are <strong>approximate</strong> starting
          points—real-world fit varies by brand, fabric stretch, and breast shape.
        </p>

        <div className="editorial-table-wrap rounded-lg border border-line bg-surface-card">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="border-b border-line bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-3.5 py-3">Band</th>
                {CUP_PROGRESSION.slice(1, 8).map((cup) => (
                  <th key={cup.index} className="px-3.5 py-3">
                    {cup.uk === cup.usShort ? cup.uk : `UK ${cup.uk} / US ${cup.usShort}`}
                    <span className="block font-mono text-[11px] font-normal normal-case text-ink-subtle">
                      +{cup.index}"
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-mono tabular-nums">
              {BAND_CONVERSIONS.filter((b) => b.usUk >= 28 && b.usUk <= 44).map((band) => (
                <tr key={band.usUk}>
                  <td className="px-3.5 py-2.5 font-semibold text-ink">{band.usUk}</td>
                  {CUP_PROGRESSION.slice(1, 8).map((cup) => {
                    const bustIn = band.usUk + cup.index;
                    const bustCm = (bustIn * CM_PER_INCH).toFixed(1);
                    return (
                      <td key={cup.index} className="px-3.5 py-2.5 text-ink">
                        <span>{bustIn}"</span>
                        <span className="block text-xs text-ink-subtle">{bustCm} cm</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="prose-measure rounded-md border border-line bg-surface p-4 text-sm text-ink-muted">
          <strong className="text-ink">Worked example (34D):</strong> A 34 band represents an
          approximate 34" underbust, and a D cup adds 4" of bust-to-band difference.{' '}
          <span className="font-mono text-ink">34 + 4 = 38"</span> (about{' '}
          <span className="font-mono text-ink">{(38 * CM_PER_INCH).toFixed(1)} cm</span> full bust).
        </p>
      </section>

      <section className="prose-measure space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why the band carries the weight—not the straps
        </h2>
        <p className="text-ink-muted">
          Shoulder straps are mainly there to keep the tops of the cups flat against your body and
          offer gentle balance. The stretchy band around your ribcage is the structural anchor.
          When someone wears a band that is 2 to 4 inches too wide (a common leftover habit from
          legacy "+4" sizing charts), the band slides up the back and forces the shoulder straps to
          pull downward—which is why straps dig in and ache by afternoon.
        </p>

        <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
          Shape matters just as much as size
        </h2>
        <p className="text-ink-muted">
          Two people can measure identically—say, both at 32F UK—and still need different bra
          styles. Shallow tissue spreads gently across a wider base and likes open, lower-cut
          molded cups. Projected tissue extends further forward and usually feels better in
          seamed, unlined balconette or full-cup styles with deeper bowls.
        </p>

        <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
          How band stretch changes after washing and wear
        </h2>
        <p className="text-ink-muted">
          Elastic relaxes naturally over months of wear. That is why a new bra should start on the
          <strong> loosest hook</strong>. As the band loosens, step inward to the middle and then
          tightest hook. Hand-washing in cool water and air-drying flat keeps elastic support
          consistent much longer than hot dryers.
        </p>
      </section>
    </GuideShell>
  );
}
