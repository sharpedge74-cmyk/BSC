import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RouterLink } from '../components/RouterLink';
import { getRoute } from '../data/routes';
import {
  CONTACT_EMAIL,
  LAST_REVIEWED_LABEL,
  REFERENCE_SOURCES,
} from '../data/sizingData';

interface TrustPageProps {
  onNavigate: (path: string) => void;
}

function TrustShell({
  path,
  onNavigate,
  children,
}: {
  path: string;
  onNavigate: (p: string) => void;
  children: React.ReactNode;
}) {
  const route = getRoute(path)!;
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Breadcrumbs currentLabel={route.navLabel} onNavigate={onNavigate} />
      <header className="border-b border-line pb-6">
        <p className="text-xs text-ink-subtle">Last updated {LAST_REVIEWED_LABEL}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          {route.h1}
        </h1>
      </header>
      <div className="prose-measure mt-8 space-y-6 text-base leading-relaxed text-ink-muted">
        {children}
      </div>
    </article>
  );
}

export function AboutPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/about" onNavigate={onNavigate}>
      <p className="text-ink">
        <strong>BraSizePro</strong> is published by the <strong>BraSizePro Team</strong>. We built
        it to provide a free bra size calculator and plain-English fitting guides in one place—no
        accounts, no popups, and no hidden formulas.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">What we offer</h2>
      <p>
        BraSizePro centers on a free{' '}
        <RouterLink
          to="/bra-size-calculator"
          onNavigate={onNavigate}
          className="text-accent underline underline-offset-4"
        >
          Bra Size Calculator
        </RouterLink>{' '}
        supported by eight focused fitting guides covering home measuring, cup differences,
        international conversions, sister sizes, fit checks, brand charts, unit conversion, and
        band-and-cup basics.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">How the calculator works</h2>
      <p>
        The calculator runs entirely inside your browser, so the numbers you enter stay on your
        device. Basic Mode uses a direct underbust (+0) method rather than adding four inches, and
        Advanced Mode applies documented six-measurement steps displayed next to every result.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Sources &amp; references</h2>
      <p>
        Our brand notes and size conversions draw on published brand size guides and public sizing
        references. You can review the full list on our{' '}
        <RouterLink
          to="/sources-and-references"
          onNavigate={onNavigate}
          className="text-accent underline underline-offset-4"
        >
          Sources and References
        </RouterLink>{' '}
        page.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        Starting estimates &amp; corrections
      </h2>
      <p>
        Every size shown on BraSizePro is a starting estimate—actual fit varies by brand, fabric,
        and style. If you spot a broken link, outdated chart note, or math error, email the
        BraSizePro Team at <span className="font-mono text-ink">{CONTACT_EMAIL}</span>.
      </p>
    </TrustShell>
  );
}

export function ContactPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/contact" onNavigate={onNavigate}>
      <p className="text-ink">
        Notice a mistake in a conversion table, an outdated brand chart link, or a confusing
        explanation? We welcome clear corrections and feedback.
      </p>
      <div className="rounded-lg border border-line bg-surface-card p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">Editorial &amp; Support Email</h2>
        <p className="mt-2 font-mono text-base text-accent">{CONTACT_EMAIL}</p>
        <p className="mt-2 text-sm text-ink-muted">
          Because BraSizePro runs as a static website without a backend server, there is no contact
          form collecting data here. Email directly to report broken links, chart updates, or
          accessibility issues.
        </p>
      </div>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        Please do not send personal measurements
      </h2>
      <p>
        We cannot offer personal one-on-one fitting consultations over email. For personalized fit
        checks, visit a trusted local lingerie boutique or review our{' '}
        <RouterLink
          to="/how-to-know-if-your-bra-fits"
          onNavigate={onNavigate}
          className="text-accent underline underline-offset-4"
        >
          7-point fit checklist
        </RouterLink>
        .
      </p>
    </TrustShell>
  );
}

export function PrivacyPolicyPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/privacy-policy" onNavigate={onNavigate}>
      <p className="text-ink">
        Your privacy matters—especially when using a body-measurement tool. This policy explains
        how BraSizePro handles data in plain language.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        1. Calculator measurements stay on your device
      </h2>
      <p>
        Every number you enter into the Bra Size Calculator—whether in Basic Mode or Advanced
        Mode—is processed strictly inside your browser memory using client-side JavaScript. Those
        numbers are <strong>never</strong> uploaded, logged, sold, or sent to any external server
        or database. Closing or refreshing the page clears them completely.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        2. Standard hosting logs
      </h2>
      <p>
        Like most websites, our static hosting provider may record standard technical request logs
        (such as IP address, browser type, requested page URL, and timestamp) strictly for security,
        uptime, and abuse prevention. These logs never contain measurements entered into the
        calculator.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        3. Website analytics (Ahrefs Web Analytics)
      </h2>
      <p>
        BraSizePro uses <strong>Ahrefs Web Analytics</strong> (loaded from{' '}
        <span className="font-mono text-ink">analytics.ahrefs.com</span>) to measure basic,
        aggregated website traffic—such as page views, referral sources, and general device or
        country trends—so we can understand which guides readers use most. Ahrefs Web Analytics is
        designed to collect aggregate site statistics without using cookies to track you across
        other websites.
      </p>
      <p>
        Numbers you enter into the Bra Size Calculator are <strong>never</strong> shared with
        Ahrefs Web Analytics and always stay inside your browser.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">4. External links</h2>
      <p>
        Our brand sizing and reference pages link out to official manufacturer websites. Once you
        leave BraSizePro, those sites operate under their own privacy policies.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">5. Questions</h2>
      <p>
        For privacy questions, email <span className="font-mono text-ink">{CONTACT_EMAIL}</span>.
      </p>
    </TrustShell>
  );
}

export function TermsPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/terms-of-use" onNavigate={onNavigate}>
      <p className="text-ink">
        By using BraSizePro, you agree to these straightforward terms of use.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Informational purpose</h2>
      <p>
        The calculator, charts, and educational articles on BraSizePro are provided for general
        informational and educational use at no charge. They are not professional fitting
        guarantees or medical advice.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Content &amp; attribution</h2>
      <p>
        You may share links to any BraSizePro page and quote brief excerpts with clear attribution.
        Copying the entire website, calculator code, or full guides for republication without
        permission is not permitted. Brand names such as Victoria’s Secret, Wacoal, Marks &amp;
        Spencer, Zivame, ThirdLove, Lane Bryant, Cacique, SKIMS, and Clovia remain the trademarks
        of their respective owners and are referenced strictly for informational comparison.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Limitation of liability</h2>
      <p>
        While we strive for clear, verified math and up-to-date charts, BraSizePro is provided “as
        is” without warranties of any kind. We are not responsible for purchases, returns, or
        sizing mismatches resulting from brand differences or measurement errors.
      </p>
    </TrustShell>
  );
}

export function DisclaimerPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/disclaimer" onNavigate={onNavigate}>
      <p className="text-ink">
        No online calculator can measure tissue firmness, breast root width, ribcage angle, or how
        firmly a specific brand stitches its elastic. Treat every result on BraSizePro as a{' '}
        <strong>starting estimate</strong>.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Why sizes vary</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Brand differences:</strong> Manufacturers use different fit models, cup blocks,
          and fabric stretch. See our{' '}
          <RouterLink
            to="/bra-sizing-by-brand"
            onNavigate={onNavigate}
            className="text-accent underline underline-offset-4"
          >
            Sizing by Brand guide
          </RouterLink>{' '}
          for specific examples.
        </li>
        <li>
          <strong>Regional conversion limits:</strong> European EN 13402 charts step cups every
          2 cm rather than every 1 inch (2.54 cm), creating drift above a D cup.
        </li>
        <li>
          <strong>Body changes:</strong> Hormones, weight shifts, exercise, posture, pregnancy, and
          surgery all change bra fit over time.
        </li>
      </ul>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Not medical advice</h2>
      <p>
        BraSizePro does not provide medical advice, diagnosis, or post-surgical garment
        recommendations. If you experience persistent pain, swelling, skin changes, or need
        post-mastectomy or medical-grade support, consult a qualified healthcare professional or
        certified medical fitter.
      </p>
    </TrustShell>
  );
}

export function EditorialPolicyPage({ onNavigate }: TrustPageProps) {
  return (
    <TrustShell path="/editorial-policy" onNavigate={onNavigate}>
      <p className="text-ink">
        BraSizePro follows clear publishing rules designed for usefulness, honesty, and easy
        reading.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Writing &amp; clarity standards</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Write in plain, respectful English near a seventh-grade reading level.</li>
        <li>Lead guides with a direct, accurate answer before diving into extra detail.</li>
        <li>Give every page a single clear purpose—never duplicate formulas or filler just to hit a word count.</li>
        <li>Explain uncertainty honestly instead of claiming guaranteed results.</li>
      </ul>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">
        Calculation &amp; methodology disclosure
      </h2>
      <p>
        Basic Mode applies a direct underbust rule (no legacy +4 inches) rounded up to the nearest
        even band. Advanced Mode is inspired by established six-measurement fitting principles
        (loose, snug, tight underbust; standing, leaning, lying bust) using documented formulas
        shown right next to every result. We never claim that Advanced Mode is identical to any
        external website or proprietary brand calculator.
      </p>
      <h2 className="pt-2 font-serif text-2xl font-semibold text-ink">Updates &amp; corrections</h2>
      <p>
        We display our most recent review date on calculator and guide pages. When a retailer
        changes a published size chart or a reader flags a conversion error, we check the primary
        source directly and update the site promptly.
      </p>
    </TrustShell>
  );
}

export function SourcesPage({ onNavigate }: TrustPageProps) {
  const categories = ['Standard', 'Fitting Methodology', 'Brand Chart'] as const;

  return (
    <TrustShell path="/sources-and-references" onNavigate={onNavigate}>
      <p className="text-ink">
        BraSizePro relies exclusively on published sizing standards, official manufacturer size
        guides, and documented community fitting references listed below. We never invent fake
        studies, endorsements, or proprietary formulas.
      </p>

      {categories.map((cat) => {
        const items = REFERENCE_SOURCES.filter((s) => s.category === cat);
        return (
          <section key={cat} className="pt-2">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {cat === 'Standard'
                ? 'Sizing Standards & Conventions'
                : cat === 'Fitting Methodology'
                ? 'Multi-Measurement Methodology'
                : 'Official Brand Sizing References'}
            </h2>
            <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface-card">
              {items.map((src) => (
                <li key={src.id} className="p-5">
                  <p className="font-sans text-sm font-semibold text-ink">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      {src.title}
                    </a>
                  </p>
                  <p className="mt-0.5 text-xs text-ink-subtle">{src.publisher}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{src.notes}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </TrustShell>
  );
}
