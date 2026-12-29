import { ArrowRight, Lock, Ruler, Globe2, BookOpen } from 'lucide-react';
import { GUIDE_ROUTES } from '../data/routes';
import { EDITORIAL_IMAGES, IMAGE_DIMENSIONS } from '../data/sizingData';
import { RouterLink } from '../components/RouterLink';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Hero Split */}
      <section className="grid items-stretch gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">
            US · UK · EU · Australian Sizing
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] text-ink sm:text-5xl">
            Finally, bra sizing that makes sense for real bodies
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Ever bought a 34D that felt perfect—then tried another brand’s 34D that dug in all day?
            Get an honest starting size with a private calculator that skips legacy +4 guesswork,
            shows its math, and explains what every regional tag actually means.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <RouterLink
              to="/bra-size-calculator"
              onNavigate={onNavigate}
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-accent-fill px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Open Bra Size Calculator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </RouterLink>
            <RouterLink
              to="/how-to-measure-bra-size"
              onNavigate={onNavigate}
              className="inline-flex min-h-12 items-center px-2 py-3 text-sm font-medium text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink"
            >
              Learn how to measure first
            </RouterLink>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-ink-subtle">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            All calculations stay in your browser. Measurements are never uploaded.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg border border-line bg-surface">
            <img
              src={EDITORIAL_IMAGES.heroTape}
              alt="Soft woven cream tailor measuring tape coiled neatly over folded alabaster linen fabric on a pale limestone table"
              width={IMAGE_DIMENSIONS.width}
              height={IMAGE_DIMENSIONS.height}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Quiet Key Facts Strip */}
      <section
        aria-label="What BraSizePro offers"
        className="grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums">2 Modes</p>
          <p className="mt-1 text-sm text-ink-muted">
            Basic 2-measurement and optional 6-measurement estimates.
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums">4 Systems</p>
          <p className="mt-1 text-sm text-ink-muted">
            US, UK, EU, and Australian band and cup conversions.
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums">8 Guides</p>
          <p className="mt-1 text-sm text-ink-muted">
            Distinct, practical resources covering fit, charts, and brands.
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums">100% Local</p>
          <p className="mt-1 text-sm text-ink-muted">
            No sign-in, no tracking of measurements, no server storage.
          </p>
        </div>
      </section>

      {/* Three Common Surprises (humanized hook + quotable GEO facts) */}
      <section className="py-12 border-b border-line" aria-labelledby="surprises-heading">
        <h2 id="surprises-heading" className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Three sizing rules almost nobody gets told
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-line bg-surface-card p-5">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Skip the old “+4 inches” habit
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Modern bands stretch around your true ribcage. Adding 4 inches often puts you in a
              loose band that climbs your back while leaving the cups too small.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface-card p-5">
            <h3 className="font-serif text-lg font-semibold text-ink">
              A “D cup” is not one fixed size
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Cup letters measure the gap between bust and band—so a 32D holds noticeably less
              volume than a 36D. Volume always scales alongside the band number.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface-card p-5">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Tags split apart right after D
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              A 6-inch difference is US DDD, UK E, EU tag F, and AU E. Even single brands like
              Marks &amp; Spencer and Cacique skip or insert letters differently.
            </p>
          </div>
        </div>
      </section>

      {/* Measurement Inputs & Systems Overview */}
      <section className="grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-ink-muted">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">Measurement Inputs</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Start simple or go deeper
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Use the <strong>Basic Mode</strong> when you only have two readings—snug underbust and
            standing full bust—in either inches or centimetres.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Switch to <strong>Advanced Mode</strong> for six readings (loose, snug, and tight
            underbust plus standing, leaning, and lying bust) when you want a closer starting
            estimate for softer or more projected tissue.
          </p>
          <div className="mt-5">
            <RouterLink
              to="/bra-size-calculator"
              onNavigate={onNavigate}
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Try both modes in the calculator
            </RouterLink>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 text-ink-muted">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">Regional Systems</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Why region labels do not match
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Cup letters are nearly identical through D, then split apart. UK and most Australian
            specialty brands use double letters (DD, FF, GG). US brands switch to DDD, G, H, and I.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            European bands use 5 cm numbers and Australian bands use dress sizes, so reading raw
            numbers straight across systems rarely matches. BraSizePro flags key regional gaps
            clearly before you shop.
          </p>
          <div className="mt-5">
            <RouterLink
              to="/international-bra-size-chart"
              onNavigate={onNavigate}
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              See the full US, UK, EU &amp; AU chart
            </RouterLink>
          </div>
        </div>
      </section>

      {/* Eight Educational Guides Directory */}
      <section id="guides" className="scroll-mt-24 border-t border-line py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-ink-muted">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">Fitting Library</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
              Eight essential bra-sizing guides
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted">
            Each guide answers one specific question clearly—no repeated formulas or filler.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDE_ROUTES.map((guide) => (
            <article
              key={guide.path}
              className="group flex flex-col justify-between rounded-lg border border-line bg-surface-card p-5 transition-colors hover:border-line-strong"
            >
              <div>
                <p className="text-xs text-ink-subtle tabular-nums">
                  {String(guide.guideNumber).padStart(2, '0')} · {guide.readTime}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-ink">
                  <RouterLink
                    to={guide.path}
                    onNavigate={onNavigate}
                    className="hover:text-accent hover:underline underline-offset-4"
                  >
                    {guide.navLabel}
                  </RouterLink>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{guide.summary}</p>
              </div>
              <div className="mt-5">
                <RouterLink
                  to={guide.path}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-accent-hover"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </RouterLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial Transparency Band */}
      <section className="rounded-lg border border-line bg-surface p-8 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Transparent math and real-world limits
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              No online formula can guarantee a perfect fit. Breast shape, wire width, fabric
              stretch, and brand patterns all affect how a size feels. BraSizePro documents its
              assumptions openly, links directly to published brand charts, and avoids fake reviews
              or invented credentials.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-start">
            <RouterLink
              to="/editorial-policy"
              onNavigate={onNavigate}
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Read our editorial &amp; methodology policy
            </RouterLink>
            <RouterLink
              to="/sources-and-references"
              onNavigate={onNavigate}
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Browse verified sources &amp; references
            </RouterLink>
            <RouterLink
              to="/disclaimer"
              onNavigate={onNavigate}
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Review sizing disclaimer
            </RouterLink>
          </div>
        </div>
      </section>
    </div>
  );
}
