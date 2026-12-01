import {ExternalLink} from 'lucide-react';
import type {UITranslations} from '../i18n/translations';

interface AffiliateRecommendationsProps {
  t: UITranslations;
}

export function AffiliateRecommendations({t}: AffiliateRecommendationsProps) {
  return (
    <section
      aria-labelledby="affiliate-heading"
      className="print:hidden rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-1 border-b border-slate-100 pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="affiliate-heading" className="text-base font-bold text-slate-900">
            {t.affiliate.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">{t.affiliate.subheading}</p>
        </div>
        <p className="text-[11px] text-slate-500">{t.affiliate.disclosure}</p>
      </div>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {t.affiliate.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3.5 py-3"
          >
            <div>
              <p className="text-xs font-semibold text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.reason}</p>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-indigo-700 hover:underline"
            >
              <span>{t.affiliate.cta}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
