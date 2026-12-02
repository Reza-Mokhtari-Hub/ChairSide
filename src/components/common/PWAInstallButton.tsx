import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Translations } from '../../i18n/translations';
import { Modal } from './Modal';

interface PWAInstallButtonProps {
  t: Translations;
  variant?: 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  t,
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173A5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500 ${
          variant === 'full' ? 'w-full min-h-[44px] text-sm' : 'whitespace-nowrap shrink-0'
        }`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSModal(true)}
          className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 ${
            variant === 'full' ? 'w-full min-h-[44px] text-sm' : 'whitespace-nowrap shrink-0'
          }`}
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.installIOS}</span>
        </button>

        <Modal
          open={showIOSModal}
          title={t.iosInstallTitle}
          closeLabel={t.close}
          onClose={() => setShowIOSModal(false)}
        >
          <ol className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {t.iosInstallSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Modal>
      </>
    );
  }

  return null;
};
