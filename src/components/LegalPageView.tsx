import {ArrowLeft, Check, Copy, ExternalLink, Mail, Send, ShieldCheck} from 'lucide-react';
import {useState} from 'react';
import type {LegalTabId, LegalTranslations} from '../i18n/legalTranslations';

interface LegalPageViewProps {
  activePage: LegalTabId;
  legal: LegalTranslations;
  isRtl: boolean;
  onSelectPage: (tab: LegalTabId) => void;
  onBackToApp: () => void;
  buildPageHref: (tab: LegalTabId) => string;
  homeHref: string;
}

const PAGE_ORDER: LegalTabId[] = ['about', 'privacy', 'cookies', 'legal', 'contact'];

export function LegalPageView({
  activePage,
  legal,
  isRtl,
  onSelectPage,
  onBackToApp,
  buildPageHref,
  homeHref,
}: LegalPageViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [messageText, setMessageText] = useState('');

  const section = legal.sections[activePage];
  const selectedTopic = legal.contactForm.topics[topicIdx] ?? legal.contactForm.topics[0];

  const handleCopyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const formattedSubject = `[AIDoSteps] ${selectedTopic}${senderName.trim() ? ` — ${senderName.trim()}` : ''}`;
  const formattedBody = `${senderName.trim() ? `${legal.contactForm.nameLabel}: ${senderName.trim()}\n` : ''}${legal.contactForm.topicLabel}: ${selectedTopic}\n\n${messageText.trim()}`;
  const mailtoHref = `mailto:${legal.contactEmail}?subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`;

  return (
    <section
      aria-labelledby="legal-page-heading"
      className="mx-auto max-w-4xl space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            onBackToApp();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-700"
        >
          <ArrowLeft className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{legal.backToApp}</span>
        </a>
        <p className="text-xs font-medium text-slate-500">{legal.pageGroupTitle}</p>
      </div>

      <nav
        aria-label={legal.pageGroupTitle}
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3"
      >
        {PAGE_ORDER.map((tabId) => {
          const isSelected = tabId === activePage;
          return (
            <a
              key={tabId}
              href={buildPageHref(tabId)}
              onClick={(e) => {
                e.preventDefault();
                onSelectPage(tabId);
              }}
              aria-current={isSelected ? 'page' : undefined}
              className={`whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {legal.labels[tabId]}
            </a>
          );
        })}
      </nav>

      <article className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <header className="border-b border-slate-100 pb-4">
          <h1
            id="legal-page-heading"
            className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            {section.title}
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-500">{section.updatedLabel}</p>
        </header>

        <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          {section.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {section.adsenseHighlight && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {section.adsenseHighlight.heading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {section.adsenseHighlight.body}
                </p>
                <ul className="mt-3 space-y-2">
                  {section.adsenseHighlight.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-800 hover:underline sm:text-sm"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/60 p-5 text-sm leading-relaxed text-slate-700">
            {section.bullets.map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-700"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {activePage === 'contact' && (
          <div className="space-y-5 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${legal.contactEmail}`}
                className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{legal.contactEmail}</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(legal.contactEmail, () => {
                    setCopiedEmail(true);
                    window.setTimeout(() => setCopiedEmail(false), 2000);
                  })
                }
                className={`inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                  copiedEmail
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                )}
                <span>{copiedEmail ? legal.copiedEmailBtn : legal.copyEmailBtn}</span>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailtoHref;
              }}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <h2 className="text-base font-bold text-slate-900">{legal.contactForm.heading}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {legal.contactForm.subheading}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                    {legal.contactForm.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={legal.contactForm.namePlaceholder}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
                    {legal.contactForm.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    value={topicIdx}
                    onChange={(e) => setTopicIdx(Number(e.target.value))}
                    className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                  >
                    {legal.contactForm.topics.map((topic, idx) => (
                      <option key={idx} value={idx}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    {legal.contactForm.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={legal.contactForm.messagePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-700/15"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-800"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{legal.contactForm.openMailBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(`${formattedSubject}\n\n${formattedBody}`, () => {
                      setCopiedBody(true);
                      window.setTimeout(() => setCopiedBody(false), 2000);
                    })
                  }
                  className={`inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                    copiedBody
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {copiedBody ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  )}
                  <span>{copiedBody ? legal.contactForm.copiedMessageBtn : legal.contactForm.copyMessageBtn}</span>
                </button>
              </div>
              <p className="mt-2.5 text-xs text-slate-500">{legal.contactForm.helperNote}</p>
            </form>
          </div>
        )}
      </article>
    </section>
  );
}
