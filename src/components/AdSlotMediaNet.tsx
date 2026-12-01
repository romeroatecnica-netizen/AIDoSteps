import type {UITranslations} from '../i18n/translations';

interface AdSlotMediaNetProps {
  slotId: 'mid-workspace' | 'footer-banner';
  t: UITranslations;
}

export function AdSlotMediaNet({slotId, t}: AdSlotMediaNetProps) {
  return (
    <div
      aria-label={t.ads.label}
      data-ad-network="google-adsense"
      data-ad-slot={slotId}
      className="print:hidden w-full"
    >
      {/*
        Google AdSense Integration Slot (${slotId})
        1. Paste your Google AdSense <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script> in index.html once approved.
        2. Mount your single <ins class="adsbygoogle"> unit here (no parallel ad networks during review).
      */}
    </div>
  );
}
