import React from 'react';
import {
  Check,
  Copy,
  Info,
  Lock,
  MessageSquareText,
  ShieldAlert,
} from 'lucide-react';
import { useOfflineReadiness } from '../../hooks/useOfflineReadiness';
import { Translations } from '../../i18n/translations';
import { AppSettings, ToastMessage } from '../../types/clinical';

interface AboutLegalViewProps {
  settings: AppSettings;
  t: Translations;
  onShowToast?: (message: string, type?: ToastMessage['type']) => void;
}

export const AboutLegalView: React.FC<AboutLegalViewProps> = ({
  settings,
  t,
  onShowToast,
}) => {
  const { isOnline, swState, offlineReady, cachedEntryCount, storage } = useOfflineReadiness();
  const [copied, setCopied] = React.useState(false);

  const handleCopyDiagnostics = async () => {
    const summaryLines = [
      `App: Chairside (${t.settings.versionLabel})`,
      `Language: ${settings.language.toUpperCase()}`,
      `Theme: ${settings.theme}`,
      `Connectivity: ${isOnline ? 'online' : 'offline'}`,
      `ServiceWorker: ${swState}`,
      `OfflineReady: ${offlineReady ? 'yes' : 'no'}`,
      `CachedEntries: ${cachedEntryCount}`,
      storage.supported
        ? `StorageUsedBytes: ${storage.usageBytes}`
        : 'StorageEstimate: unsupported',
      `Timestamp: ${new Date().toISOString()}`,
    ];
    const summaryText = summaryLines.join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        setCopied(true);
        onShowToast?.(t.aboutLegal.contact.diagnosticsCopied, 'success');
        window.setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onShowToast?.(t.aboutLegal.contact.diagnosticsCopied, 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      onShowToast?.(t.storageErrors.writeFailed, 'error');
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#0F2942] dark:text-white">
          {t.aboutLegal.pageTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t.aboutLegal.pageSubtitle}
        </p>
      </div>

      {/* About Chairside */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
          <Info className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.aboutLegal.about.heading}</span>
        </h3>
        <div className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {t.aboutLegal.about.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* Privacy Policy */}
      <section className="rounded-2xl border border-teal-200/90 bg-white p-5 sm:p-6 dark:border-teal-900/50 dark:bg-[#101D2E]">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
          <Lock className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.aboutLegal.privacy.heading}</span>
        </h3>
        <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {t.aboutLegal.privacy.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Medical & Educational Disclaimer */}
      <section className="rounded-2xl border border-amber-300/80 bg-amber-50/70 p-5 sm:p-6 dark:border-amber-900/60 dark:bg-amber-950/20">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-amber-950 dark:text-amber-200">
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.aboutLegal.disclaimer.heading}</span>
        </h3>
        <ul className="space-y-2.5 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
          {t.aboutLegal.disclaimer.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact, Feedback & Diagnostics */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
          <MessageSquareText className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.aboutLegal.contact.heading}</span>
        </h3>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {t.aboutLegal.contact.description}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t.aboutLegal.contact.feedbackNote}
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => void handleCopyDiagnostics()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            )}
            <span>{t.aboutLegal.contact.diagnosticsBtn}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
