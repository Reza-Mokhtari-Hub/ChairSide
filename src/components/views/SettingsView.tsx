import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Database,
  Download,
  Globe,
  HardDrive,
  Info,
  Lock,
  Moon,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { useOfflineReadiness } from '../../hooks/useOfflineReadiness';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  BackupPayload,
  FontScale,
  Language,
  StorageErrorCode,
  StorageErrorEvent,
  ThemeMode,
  ToastMessage,
} from '../../types/clinical';
import { summarizeBackupPayload } from '../../utils/clinicalLogic';
import { Modal } from '../common/Modal';
import { OfflineIndicator } from '../common/OfflineIndicator';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface SettingsViewProps {
  settings: AppSettings;
  hasRecoverySnapshot: boolean;
  storageError?: StorageErrorEvent | null;
  t: Translations;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportBackup: () => void;
  onParseBackup: (
    rawJson: string
  ) => { payload: BackupPayload; migratedFromVersion: number } | null;
  onConfirmImportBackup: (payload: BackupPayload) => boolean;
  onRecoverSnapshot: () => boolean;
  onResetPersonalData: () => void;
  onDismissStorageError?: () => void;
  onOpenLegal?: () => void;
  onShowToast?: (message: string, type?: ToastMessage['type']) => void;
}

const MAX_BACKUP_FILE_BYTES = 5 * 1024 * 1024;

function formatMegabytes(bytes: number, lang: Language): string {
  const mb = bytes / (1024 * 1024);
  const formatted = mb >= 100 ? Math.round(mb).toString() : mb.toFixed(1);
  return `${formatted} MB${lang === 'fa' ? ' (مگابایت)' : ''}`;
}

function getStorageErrorText(code: StorageErrorCode, t: Translations): string {
  switch (code) {
    case 'unsupported':
      return t.storageErrors.unsupported;
    case 'init-failed':
      return t.storageErrors.initFailed;
    case 'upgrade-failed':
      return t.storageErrors.upgradeFailed;
    case 'upgrade-blocked':
      return t.storageErrors.upgradeBlocked;
    case 'quota-exceeded':
      return t.storageErrors.quotaExceeded;
    case 'transaction-aborted':
      return t.storageErrors.transactionAborted;
    case 'write-failed':
    default:
      return t.storageErrors.writeFailed;
  }
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  hasRecoverySnapshot,
  storageError = null,
  t,
  onUpdateSettings,
  onExportBackup,
  onParseBackup,
  onConfirmImportBackup,
  onRecoverSnapshot,
  onResetPersonalData,
  onDismissStorageError,
  onOpenLegal,
  onShowToast,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearCacheOpen, setConfirmClearCacheOpen] = useState(false);
  const [pendingImport, setPendingImport] = useState<{
    payload: BackupPayload;
    migratedFromVersion: number;
  } | null>(null);

  const {
    swState,
    needRefresh,
    cachedEntryCount,
    storage,
    refreshDiagnostics,
    clearCache,
    applyUpdate,
  } = useOfflineReadiness();
  const { isInstalled, isInstallable, isIOS } = usePWAInstall();

  useEffect(() => {
    void refreshDiagnostics();
  }, [refreshDiagnostics]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_BACKUP_FILE_BYTES) {
      onShowToast?.(t.settings.backupFileTooLarge, 'error');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const parsed = onParseBackup(reader.result);
        if (parsed) {
          setPendingImport(parsed);
        }
      }
    };
    reader.onerror = () => {
      onShowToast?.(t.settings.backupReadError, 'error');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const pendingSummary = pendingImport ? summarizeBackupPayload(pendingImport.payload) : null;
  const lang = settings.language;

  const cachedAppLabel =
    swState === 'active'
      ? t.settings.swStatusActive
      : swState === 'installing' || swState === 'waiting'
      ? t.settings.swStatusInstalling
      : t.settings.swStatusNone;

  const installStatusText = isInstalled
    ? t.settings.installStatusInstalled
    : isInstallable
    ? t.settings.installStatusInstallable
    : isIOS
    ? t.settings.installStatusIOS
    : t.settings.installStatusBrowser;

  const handleClearCacheConfirm = async () => {
    await clearCache();
    setConfirmClearCacheOpen(false);
    onShowToast?.(t.settings.cacheClearedToast, 'info');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#0F2942] dark:text-white">
          {t.settings.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t.settings.subtitle}
        </p>
      </div>

      {/* IndexedDB Error Diagnostics Banner */}
      {storageError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-xs text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/35 dark:text-rose-100"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300" aria-hidden="true" />
            <div className="space-y-1">
              <div className="font-bold">{t.storageErrors.title}</div>
              <p className="leading-relaxed">{getStorageErrorText(storageError.code, t)}</p>
              <p className="opacity-90">{t.storageErrors.recoveryHint}</p>
            </div>
          </div>
          {onDismissStorageError && (
            <button
              type="button"
              onClick={onDismissStorageError}
              aria-label={t.storageErrors.dismiss}
              className="flex min-h-[34px] min-w-[34px] shrink-0 items-center justify-center rounded-lg text-rose-800 hover:bg-rose-200/60 dark:text-rose-200 dark:hover:bg-rose-900/60"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Language & Direction */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <Globe className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.settings.languageSection}</span>
        </h3>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              {t.settings.languageLabel}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.settings.languageDesc}
            </p>
          </div>
          <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
            {(['fa', 'en'] as Language[]).map((langOption) => {
              const active = settings.language === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  onClick={() => onUpdateSettings({ language: langOption })}
                  className={`min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#0F2942] shadow-xs dark:bg-teal-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {langOption === 'fa' ? t.settings.persian : t.settings.english}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appearance & Font Scale */}
      <section className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <Type className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.settings.appearanceSection}</span>
        </h3>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {t.settings.themeLabel}
          </div>
          <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
            {(['light', 'dark'] as ThemeMode[]).map((mode) => {
              const active = settings.theme === mode;
              const Icon = mode === 'light' ? Sun : Moon;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onUpdateSettings({ theme: mode })}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#0F2942] shadow-xs dark:bg-teal-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{mode === 'light' ? t.settings.lightMode : t.settings.darkMode}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {t.settings.fontSizeLabel}
          </div>
          <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
            {(['sm', 'md', 'lg'] as FontScale[]).map((scale) => {
              const active = settings.fontScale === scale;
              const label =
                scale === 'sm'
                  ? t.settings.fontSmall
                  : scale === 'md'
                  ? t.settings.fontMedium
                  : t.settings.fontLarge;
              return (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onUpdateSettings({ fontScale: scale })}
                  className={`min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#0F2942] shadow-xs dark:bg-teal-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              {t.settings.terminologyLabel}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.settings.terminologyDesc}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.showEnglishTerminology}
            onClick={() =>
              onUpdateSettings({ showEnglishTerminology: !settings.showEnglishTerminology })
            }
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              settings.showEnglishTerminology
                ? 'bg-teal-600'
                : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                settings.showEnglishTerminology
                  ? 'ltr:translate-x-6 rtl:-translate-x-6'
                  : 'ltr:translate-x-1 rtl:-translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Offline Readiness, Cache, Storage & Install Diagnostics */}
      <section
        aria-labelledby="offline-storage-heading"
        className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
      >
        <div className="flex items-center justify-between gap-3">
          <h3
            id="offline-storage-heading"
            className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            <HardDrive className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.settings.offlineSection}</span>
          </h3>
          <button
            type="button"
            onClick={() => void refreshDiagnostics()}
            aria-label={t.settings.refreshCacheStatus}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.settings.refreshCacheStatus}</span>
          </button>
        </div>

        {needRefresh && (
          <div className="flex flex-col gap-3 rounded-xl border border-teal-300 bg-teal-50/80 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-teal-800 dark:bg-teal-950/40">
            <div>
              <div className="text-xs font-bold text-teal-900 dark:text-teal-200">
                {t.pwaUpdate.availableTitle}
              </div>
              <p className="mt-0.5 text-xs text-teal-800 dark:text-teal-300">
                {t.pwaUpdate.availableDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void applyUpdate()}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.pwaUpdate.updateNowBtn}</span>
            </button>
          </div>
        )}

        <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50">
          <div>
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              {t.settings.offlineStatusLabel}
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.settings.offlineAutoCacheDesc}
            </p>
          </div>
          <div className="shrink-0">
            <OfflineIndicator
              onlineLabel={t.settings.swStatusReady}
              offlineLabel={t.offlineMode}
              statuses={t.offlineStatuses}
            />
          </div>
        </div>

        <div className="space-y-1 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/35 dark:text-slate-300">
          <p>{t.pwaUpdate.firstLoadHint}</p>
          <p className="text-slate-500 dark:text-slate-400">{t.pwaUpdate.offlineVerifiedHint}</p>
        </div>

        {/* Diagnostics Grid */}
        <dl className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 p-3.5 dark:border-slate-800">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.settings.cachedAppStatusLabel}
            </dt>
            <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {cachedAppLabel}
            </dd>
            <dd className="mt-1 text-[11px] tabular-nums text-teal-700 dark:text-teal-300">
              {t.settings.cachedAssetsCountLabel}: {cachedEntryCount}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-200/80 p-3.5 dark:border-slate-800">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.settings.storageInfoLabel}
            </dt>
            {storage.supported ? (
              <>
                <dd className="mt-1 text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {t.settings.storageUsedLabel}: {formatMegabytes(storage.usageBytes, lang)}
                </dd>
                <dd className="mt-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {t.settings.storageAvailableLabel}:{' '}
                  {formatMegabytes(Math.max(0, storage.quotaBytes - storage.usageBytes), lang)}
                </dd>
              </>
            ) : (
              <dd className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.settings.storageUnsupported}
              </dd>
            )}
          </div>

          <div className="rounded-xl border border-slate-200/80 p-3.5 dark:border-slate-800">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.settings.installStatusLabel}
            </dt>
            <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
              {installStatusText}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <PWAInstallButton t={t} variant="full" />
          </div>
          <button
            type="button"
            onClick={() => setConfirmClearCacheOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/60"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.settings.clearCacheBtn}</span>
          </button>
        </div>
      </section>

      {/* Data Backup, Recovery & Reset */}
      <section className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <Database className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.settings.backupSection}</span>
        </h3>

        <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.privacyNotice.backupWarning}</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.settings.exportBackup}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Upload className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.settings.importBackup}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.settings.resetAllData}</span>
          </button>
        </div>

        {hasRecoverySnapshot && (
          <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:bg-amber-950/20">
            <p className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
              {t.settings.recoverSnapshotDesc}
            </p>
            <button
              type="button"
              onClick={onRecoverSnapshot}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:bg-amber-900/60"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.settings.recoverSnapshotBtn}</span>
            </button>
          </div>
        )}

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            {t.settings.recoveryInstructionsTitle}
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t.settings.recoveryInstructionsSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleFileChange}
          className="hidden"
          aria-hidden="true"
        />
      </section>

      {/* About Application */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          <Info className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.settings.aboutSection}</span>
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.settings.aboutDesc}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t.settings.architectureNote}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs font-medium text-teal-700 dark:text-teal-300">
            {t.appName} · {t.settings.versionLabel}
          </span>
          {onOpenLegal && (
            <button
              type="button"
              onClick={onOpenLegal}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.settings.legalLinkBtn}</span>
            </button>
          )}
        </div>
      </section>

      {/* Confirm Clear Cache Modal */}
      <Modal
        open={confirmClearCacheOpen}
        title={t.settings.clearCacheConfirmTitle}
        closeLabel={t.close}
        onClose={() => setConfirmClearCacheOpen(false)}
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.settings.clearCacheConfirmDesc}
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setConfirmClearCacheOpen(false)}
            className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.settings.cancel}
          </button>
          <button
            type="button"
            onClick={() => void handleClearCacheConfirm()}
            className="min-h-[44px] rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
          >
            {t.settings.confirmClearCache}
          </button>
        </div>
      </Modal>

      {/* Overwrite Warning & Confirmation Modal for Backup Import */}
      <Modal
        open={pendingImport !== null}
        title={t.settings.importConfirmTitle}
        closeLabel={t.close}
        onClose={() => setPendingImport(null)}
      >
        {pendingSummary && pendingImport && (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.settings.importConfirmDesc}</span>
            </div>

            {pendingImport.migratedFromVersion < 4 && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2 text-xs font-medium text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/35 dark:text-teal-200">
                {t.settings.migratedNotice} (v{pendingImport.migratedFromVersion} → v4)
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 font-semibold text-slate-800 dark:text-slate-200">
                {t.settings.importConfirmStats}
              </div>
              <dl className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                <div>
                  <dt className="text-[11px] text-slate-400">{t.lastUpdated}</dt>
                  <dd className="font-medium tabular-nums">
                    {new Date(pendingSummary.exportedAt).toLocaleString(
                      lang === 'fa' ? 'fa-IR' : 'en-US'
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-slate-400">{t.nav.favorites}</dt>
                  <dd className="font-semibold tabular-nums">{pendingSummary.favoritesTotal}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-slate-400">{t.nav.notes}</dt>
                  <dd className="font-semibold tabular-nums">{pendingSummary.notesTotal}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-slate-400">{t.nav.checklists}</dt>
                  <dd className="font-semibold tabular-nums">
                    {pendingSummary.checklistsTracked} ({pendingSummary.sessionsCount})
                  </dd>
                </div>
                {(pendingSummary.customChecklistsCount ?? 0) > 0 && (
                  <div>
                    <dt className="text-[11px] text-slate-400">
                      {t.customChecklistBuilder.customSectionTitle}
                    </dt>
                    <dd className="font-semibold tabular-nums">
                      {pendingSummary.customChecklistsCount}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t.settings.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pendingImport) {
                    onConfirmImportBackup(pendingImport.payload);
                  }
                  setPendingImport(null);
                }}
                className="min-h-[44px] rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {t.settings.confirmImportOverwrite}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Confirm Clear Personal Data Modal */}
      <Modal
        open={confirmResetOpen}
        title={t.settings.resetConfirmTitle}
        closeLabel={t.close}
        onClose={() => setConfirmResetOpen(false)}
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.settings.resetConfirmDesc}
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(false)}
            className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.settings.cancel}
          </button>
          <button
            type="button"
            onClick={() => {
              onResetPersonalData();
              setConfirmResetOpen(false);
            }}
            className="min-h-[44px] rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
          >
            {t.settings.confirmReset}
          </button>
        </div>
      </Modal>
    </div>
  );
};
