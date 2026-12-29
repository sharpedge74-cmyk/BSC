import { GUIDE_ROUTES, TRUST_ROUTES } from '../data/routes';
import { LAST_REVIEWED_LABEL } from '../data/sizingData';
import { RouterLink } from './RouterLink';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <RouterLink
              to="/"
              onNavigate={onNavigate}
              className="font-serif text-xl font-semibold text-ink"
            >
              BraSizePro
            </RouterLink>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              A private, browser-side bra size calculator and plain-English fitting library.
              Your measurements never leave your device.
            </p>
            <div className="mt-5">
              <RouterLink
                to="/bra-size-calculator"
                onNavigate={onNavigate}
                className="inline-flex items-center text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                Open the Bra Size Calculator
              </RouterLink>
            </div>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Eight Fitting Guides
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {GUIDE_ROUTES.map((guide) => (
                <li key={guide.path}>
                  <RouterLink
                    to={guide.path}
                    onNavigate={onNavigate}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {guide.navLabel}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Transparency &amp; Policies
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {TRUST_ROUTES.map((page) => (
                <li key={page.path}>
                  <RouterLink
                    to={page.path}
                    onNavigate={onNavigate}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {page.navLabel}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            Sizing results are starting estimates, not a guarantee of fit. Fit varies by brand,
            fabric, and body shape.
          </p>
          <p className="whitespace-nowrap shrink-0">
            Last reviewed {LAST_REVIEWED_LABEL} · © {new Date().getFullYear()} BraSizePro
          </p>
        </div>
      </div>
    </footer>
  );
}
