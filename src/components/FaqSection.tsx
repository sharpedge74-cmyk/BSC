import type { FaqItem } from '../data/routes';

interface FaqSectionProps {
  items?: FaqItem[];
  heading?: string;
}

/**
 * Renders FAQ pairs visibly in semantic HTML (<dl>) so answers stay immediately scannable
 * for readers, screen readers, and answer engines—matching FAQPage JSON-LD 1:1.
 */
export function FaqSection({ items, heading = 'Frequently asked questions' }: FaqSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="mt-12 border-t border-line pt-10" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-serif text-2xl font-semibold text-ink">
        {heading}
      </h2>
      <dl className="mt-5 divide-y divide-line rounded-lg border border-line bg-surface-card">
        {items.map((item) => (
          <div key={item.q} className="p-5 sm:p-6">
            <dt className="font-serif text-lg font-semibold leading-snug text-ink">{item.q}</dt>
            <dd className="prose-measure mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {item.a}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
