import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqSection } from './FaqSection';
import { RouterLink } from './RouterLink';
import { GUIDE_ROUTES, type RouteDefinition } from '../data/routes';
import { LAST_REVIEWED_LABEL, REFERENCE_SOURCES } from '../data/sizingData';

interface GuideShellProps {
  route: RouteDefinition;
  hook?: string;
  directAnswer: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
  relatedPaths?: string[];
}

export function GuideShell({
  route,
  hook,
  directAnswer,
  onNavigate,
  children,
  relatedPaths = [],
}: GuideShellProps) {
  const related = GUIDE_ROUTES.filter(
    (g) => relatedPaths.includes(g.path) && g.path !== route.path,
  ).slice(0, 3);

  const citations = (route.citationIds ?? [])
    .map((id) => REFERENCE_SOURCES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Breadcrumbs currentLabel={route.navLabel} onNavigate={onNavigate} />

      <header className="border-b border-line pb-7">
        <p className="text-xs text-ink-subtle">
          Guide {String(route.guideNumber ?? 1).padStart(2, '0')} of 08 · {route.readTime} · Updated{' '}
          {LAST_REVIEWED_LABEL}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {route.h1}
        </h1>
        {hook && (
          <p className="prose-measure mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            {hook}
          </p>
        )}
        <p
          data-speakable="true"
          className="mt-5 rounded-lg border border-line bg-surface p-5 text-base leading-relaxed text-ink"
        >
          <strong className="font-semibold">Quick answer: </strong>
          {directAnswer}
        </p>
      </header>

      <div className="mt-9 space-y-10 text-base leading-relaxed text-ink">{children}</div>

      <FaqSection items={route.faqs} heading="Quick questions on this topic" />

      {citations.length > 0 && (
        <section className="mt-10 border-t border-line pt-6" aria-label="Sources cited in this guide">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
            References cited
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-muted">
            {citations.map((src) => (
              <li key={src.id}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  {src.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Inline Calculator CTA */}
      <aside className="mt-12 rounded-lg border border-line bg-accent-soft p-6 sm:p-7 no-print">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Ready to run your own numbers?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Enter your measurements privately in our browser-side calculator for US, UK, EU, and
              AU estimates.
            </p>
          </div>
          <RouterLink
            to="/bra-size-calculator"
            onNavigate={onNavigate}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-fill px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-accent-hover"
          >
            Open Calculator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </aside>

      {/* Related Guides */}
      {related.length > 0 && (
        <section className="mt-12 border-t border-line pt-8 no-print">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Continue Reading
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <RouterLink
                key={item.path}
                to={item.path}
                onNavigate={onNavigate}
                className="rounded-lg border border-line bg-surface-card p-4 transition-colors hover:border-line-strong"
              >
                <p className="text-xs text-ink-subtle tabular-nums">
                  {String(item.guideNumber).padStart(2, '0')} · {item.readTime}
                </p>
                <p className="mt-1.5 font-serif text-base font-semibold leading-snug text-ink">
                  {item.navLabel}
                </p>
              </RouterLink>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
