import { useCallback, useEffect, useState } from 'react';
import { RouterLink } from './components/RouterLink';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { buildStructuredData, getRoute } from './data/routes';
import { SITE_URL } from './data/sizingData';
import { CalculatorPage } from './pages/CalculatorPage';
import {
  HowToMeasureCupGuide,
  HowToMeasureGuide,
  InternationalChartGuide,
  SisterSizesGuide,
} from './pages/guides/GuidesPartOne';
import {
  BandAndCupBasicsGuide,
  BraFitCheckGuide,
  BraSizingByBrandGuide,
  InchesCmGuide,
} from './pages/guides/GuidesPartTwo';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  EditorialPolicyPage,
  PrivacyPolicyPage,
  SourcesPage,
  TermsPage,
} from './pages/TrustPages';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

function updateHeadMeta(path: string) {
  const route = getRoute(path);
  const title = route ? route.title : 'Page Not Found | BraSizePro';
  const description = route
    ? route.description
    : 'The requested BraSizePro page could not be found. Visit our bra size calculator or browse our eight fitting guides.';
  const canonicalHref = route ? `${SITE_URL}${route.path}` : `${SITE_URL}/`;
  const ogImageHref = route ? `${SITE_URL}${route.ogImage}` : `${SITE_URL}/src/assets/images/hero_measuring_tape.webp`;
  const ogImageAlt = route
    ? route.ogImageAlt
    : 'Soft woven cream tailor measuring tape coiled neatly over folded alabaster linen fabric';
  const ogType = route?.schemaType === 'Article' ? 'article' : 'website';

  document.title = title;

  const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('name', 'description', description);
  setMeta('property', 'og:type', ogType);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:image', ogImageHref);
  setMeta('property', 'og:image:alt', ogImageAlt);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', ogImageHref);
  setMeta('name', 'twitter:image:alt', ogImageAlt);
  setMeta('name', 'robots', route ? 'index, follow' : 'noindex, follow');
  if (route) {
    setMeta('property', 'og:url', canonicalHref);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  } else {
    document.querySelector('link[rel="canonical"]')?.remove();
    document.querySelector('meta[property="og:url"]')?.remove();
  }

  document.querySelectorAll('script[data-brasizepro-schema="true"]').forEach((n) => n.remove());
  if (route) {
    const blocks = buildStructuredData(route);
    for (const block of blocks) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.brasizeproSchema = 'true';
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
    }
  }
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    initialPath !== undefined
      ? normalizePath(initialPath)
      : typeof window !== 'undefined'
      ? normalizePath(window.location.pathname)
      : '/',
  );
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (initialPath !== undefined || typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
          meta.setAttribute('content', next === 'dark' ? '#15161A' : '#FAF9F7');
        }
      }
      try {
        localStorage.setItem('brasizepro-theme', next);
      } catch {
        // Ignore storage errors (e.g. private browsing restrictions)
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem('brasizepro-theme')) return;
      } catch {
        // Ignore storage access errors
      }
      const next = e.matches ? 'dark' : 'light';
      setTheme(next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', next === 'dark' ? '#15161A' : '#FAF9F7');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const navigate = useCallback((to: string, hashTarget?: string) => {
    const target = normalizePath(to);
    const nextUrl = hashTarget ? `${target}#${hashTarget}` : target;
    if (typeof window !== 'undefined' && window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentPath(target);
    if (hashTarget) {
      setPendingSection(hashTarget);
    } else {
      setPendingSection(null);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    const stripTrailingSlash = () => {
      const { pathname, search, hash } = window.location;
      if (pathname.length > 1 && pathname.endsWith('/')) {
        const clean = normalizePath(pathname);
        window.history.replaceState({}, '', `${clean}${search}${hash}`);
        return clean;
      }
      return normalizePath(pathname);
    };

    const initialClean = stripTrailingSlash();
    setCurrentPath((prev) => (prev !== initialClean ? initialClean : prev));

    const onPopState = () => {
      setCurrentPath(stripTrailingSlash());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    updateHeadMeta(currentPath);
  }, [currentPath]);

  // Deterministic post-render scroll for hash targets like /#guides or #bust-size-chart
  useEffect(() => {
    const hashId = pendingSection ?? (typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '');
    if (!hashId) return;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(hashId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        if (pendingSection) setPendingSection(null);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [currentPath, pendingSection]);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/bra-size-calculator':
        return <CalculatorPage onNavigate={navigate} />;
      case '/how-to-measure-bra-size':
        return <HowToMeasureGuide onNavigate={navigate} />;
      case '/how-to-measure-bra-cup-size':
        return <HowToMeasureCupGuide onNavigate={navigate} />;
      case '/international-bra-size-chart':
        return <InternationalChartGuide onNavigate={navigate} />;
      case '/bra-sister-sizes':
        return <SisterSizesGuide onNavigate={navigate} />;
      case '/how-to-know-if-your-bra-fits':
        return <BraFitCheckGuide onNavigate={navigate} />;
      case '/bra-sizing-by-brand':
        return <BraSizingByBrandGuide onNavigate={navigate} />;
      case '/bra-measurements-inches-centimeters':
        return <InchesCmGuide onNavigate={navigate} />;
      case '/understanding-bra-band-and-cup-sizes':
        return <BandAndCupBasicsGuide onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case '/terms-of-use':
        return <TermsPage onNavigate={navigate} />;
      case '/disclaimer':
        return <DisclaimerPage onNavigate={navigate} />;
      case '/editorial-policy':
        return <EditorialPolicyPage onNavigate={navigate} />;
      case '/sources-and-references':
        return <SourcesPage onNavigate={navigate} />;
      default:
        return (
          <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
            <p className="font-mono text-sm text-ink-subtle">404</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink">
              We could not find that page
            </h1>
            <p className="mt-3 text-base text-ink-muted">
              The link may have moved during the BraSizePro redesign. Head to the calculator or
              return home to browse our eight fitting guides.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <RouterLink
                to="/bra-size-calculator"
                onNavigate={navigate}
                className="inline-flex min-h-11 items-center rounded-md bg-accent-fill px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
              >
                Open Bra Size Calculator
              </RouterLink>
              <RouterLink
                to="/"
                onNavigate={navigate}
                className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface-card px-5 py-2.5 text-sm font-medium text-ink hover:border-line-strong"
              >
                Back to Home
              </RouterLink>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader
        currentPath={currentPath}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
