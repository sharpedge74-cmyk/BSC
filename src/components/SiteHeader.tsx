import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RouterLink } from './RouterLink';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string, hashTarget?: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Calculator', to: '/bra-size-calculator' },
  { label: 'Size Chart', to: '/international-bra-size-chart' },
  { label: 'How to Measure', to: '/how-to-measure-bra-size' },
  { label: 'Guides', to: '/#guides' },
];

export function SiteHeader({
  currentPath,
  onNavigate,
  theme,
  onToggleTheme,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  // Close mobile drawer on Escape and return focus cleanly to the toggle button
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLink = (to: string) => {
    setMenuOpen(false);
    if (to === '/#guides') {
      onNavigate('/', 'guides');
      return;
    }
    onNavigate(to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <RouterLink
          to="/"
          onNavigate={() => handleLink('/')}
          className="font-serif text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          BraSizePro
        </RouterLink>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => {
            const isActive = link.to !== '/#guides' && currentPath === link.to;
            return (
              <RouterLink
                key={link.to}
                to={link.to}
                onNavigate={() => handleLink(link.to)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-ink ${
                  isActive ? 'text-ink underline underline-offset-8 decoration-accent decoration-2' : ''
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </RouterLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface-card text-ink-muted transition-colors hover:border-line-strong hover:text-ink shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <RouterLink
            to="/bra-size-calculator"
            onNavigate={() => handleLink('/bra-size-calculator')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-accent-fill px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-accent-hover"
          >
            Find My Size
          </RouterLink>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-line bg-canvas px-4 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line/70">
            {NAV_LINKS.map((link) => {
              const isActive = link.to !== '/#guides' && currentPath === link.to;
              return (
                <li key={link.to}>
                  <RouterLink
                    to={link.to}
                    onNavigate={() => handleLink(link.to)}
                    className={`flex min-h-12 items-center text-base font-medium ${
                      isActive ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {link.label}
                  </RouterLink>
                </li>
              );
            })}
          </ul>
          <div className="mt-4">
            <RouterLink
              to="/bra-size-calculator"
              onNavigate={() => handleLink('/bra-size-calculator')}
              className="flex min-h-11 w-full items-center justify-center rounded-md bg-accent-fill px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Find My Size
            </RouterLink>
          </div>
        </nav>
      )}
    </header>
  );
}
