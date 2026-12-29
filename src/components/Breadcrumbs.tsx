import { ChevronRight } from 'lucide-react';
import { RouterLink } from './RouterLink';

interface BreadcrumbsProps {
  currentLabel: string;
  onNavigate: (path: string) => void;
  sectionLabel?: string;
  sectionPath?: string;
}

export function Breadcrumbs({
  currentLabel,
  onNavigate,
  sectionLabel,
  sectionPath,
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted no-print">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <RouterLink to="/" onNavigate={onNavigate} className="hover:text-ink hover:underline underline-offset-4">
            Home
          </RouterLink>
        </li>
        {sectionLabel && sectionPath && (
          <>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-ink-subtle" />
            </li>
            <li>
              <RouterLink
                to={sectionPath}
                onNavigate={onNavigate}
                className="hover:text-ink hover:underline underline-offset-4"
              >
                {sectionLabel}
              </RouterLink>
            </li>
          </>
        )}
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-ink-subtle" />
        </li>
        <li aria-current="page" className="font-medium text-ink">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
