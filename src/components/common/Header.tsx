import React from 'react';
import { Languages, Minimize2, Moon, RefreshCw, Sun } from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { Language, ThemeMode } from '../../types/clinical';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  pageTitle: string;
  language: Language;
  theme: ThemeMode;
  t: Translations;
  needRefresh?: boolean;
  chairsideMode?: boolean;
  onApplyUpdate?: () => void;
  onExitChairsideMode?: () => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  pageTitle,
  language,
  theme,
  t,
  needRefresh = false,
  chairsideMode = false,
  onApplyUpdate,
  onExitChairsideMode,
  onToggleLanguage,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md lg:h-16 lg:px-8 dark:border-slate-800 dark:bg-[#0D1726]/90">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] text-white lg:hidden dark:bg-teal-600">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="#14B8A6" strokeWidth="2.2" />
            <path d="M12 7V17M7 12H17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="truncate text-base font-semibold text-slate-900 lg:text-lg dark:text-slate-100">
          {pageTitle}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {chairsideMode && onExitChairsideMode && (
          <button
            type="button"
            onClick={onExitChairsideMode}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-teal-500/40 bg-teal-50 px-3 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.chairsideMode.exit}</span>
          </button>
        )}

        {needRefresh && onApplyUpdate && (
          <button
            type="button"
            onClick={onApplyUpdate}
            title={t.pwaUpdate.availableDesc}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.pwaUpdate.updateNowBtn}</span>
          </button>
        )}

        <div className="lg:hidden">
          <OfflineIndicator
            onlineLabel={t.onlineMode}
            offlineLabel={t.offlineMode}
            statuses={t.offlineStatuses}
            compact
          />
        </div>

        <PWAInstallButton t={t} variant="compact" />

        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={language === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی'}
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Languages className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span className="whitespace-nowrap">{language === 'fa' ? 'EN' : 'فا'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
};
