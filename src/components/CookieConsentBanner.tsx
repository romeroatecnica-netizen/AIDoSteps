import {Shield, SlidersHorizontal} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {CookieBannerContent, LegalTabId} from '../i18n/legalTranslations';

export const CONSENT_STORAGE_KEY = 'aidosteps_cookie_consent_v1';

export interface CookieConsentState {
  essential: true;
  advertising: boolean;
  updatedAt: string;
}

export function loadStoredConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.advertising === 'boolean') {
      return {
        essential: true,
        advertising: parsed.advertising,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch {
    // Ignore malformed consent storage
  }
  return null;
}

interface CookieConsentBannerProps {
  content: CookieBannerContent;
  isRtl: boolean;
  forceOpen: boolean;
  onClose: () => void;
  onOpenCookiesPage: (tab: LegalTabId) => void;
  buildPageHref: (tab: LegalTabId) => string;
}

export function CookieConsentBanner({
  content,
  isRtl,
  forceOpen,
  onClose,
  onOpenCookiesPage,
  buildPageHref,
}: CookieConsentBannerProps) {
  const [stored, setStored] = useState<CookieConsentState | null>(loadStoredConsent);
  const [showCustomize, setShowCustomize] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState<boolean>(() => stored?.advertising ?? false);

  useEffect(() => {
    if (forceOpen) {
      setShowCustomize(true);
      setAdsEnabled(stored?.advertising ?? false);
    }
  }, [forceOpen, stored]);

  const isVisible = forceOpen || stored === null;
  if (!isVisible) return null;

  const saveChoice = (advertising: boolean) => {
    const next: CookieConsentState = {
      essential: true,
      advertising,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    setStored(next);
    setShowCustomize(false);
    onClose();
  };

  return (
    <aside
      dir={isRtl ? 'rtl' : 'ltr'}
      role="region"
      aria-label={content.title}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/98 p-4 shadow-lg backdrop-blur-sm print:hidden"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" aria-hidden="true" />
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-slate-900">{content.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {content.description}{' '}
                <a
                  href={buildPageHref('cookies')}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onOpenCookiesPage('cookies');
                  }}
                  className="font-semibold text-indigo-700 hover:underline"
                >
                  {content.policyLink}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowCustomize((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.customize}</span>
            </button>
            <button
              type="button"
              onClick={() => saveChoice(false)}
              className="inline-flex h-9 items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              {content.essentialOnly}
            </button>
            <button
              type="button"
              onClick={() => saveChoice(true)}
              className="inline-flex h-9 items-center whitespace-nowrap rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-800"
            >
              {content.acceptAll}
            </button>
          </div>
        </div>

        {showCustomize && (
          <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
            <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <p className="text-xs font-bold text-slate-900">{content.essentialLabel}</p>
                <p className="mt-0.5 text-xs text-slate-600">{content.essentialDesc}</p>
              </div>
              <span className="shrink-0 text-[11px] font-semibold text-emerald-700">
                {content.alwaysActive}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <label htmlFor="consent-ads-toggle" className="text-xs font-bold text-slate-900">
                  {content.advertisingLabel}
                </label>
                <p className="mt-0.5 text-xs text-slate-600">{content.advertisingDesc}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <input
                  id="consent-ads-toggle"
                  type="checkbox"
                  checked={adsEnabled}
                  onChange={(e) => setAdsEnabled(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-slate-300 text-indigo-700 focus:ring-indigo-700"
                />
                <button
                  type="button"
                  onClick={() => saveChoice(adsEnabled)}
                  className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-800"
                >
                  {content.savePreferences}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
