import React from 'react';
import { Bookmark, CheckCircle2, CheckSquare, Info, RotateCcw } from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { ChecklistSection, Language } from '../../types/clinical';
import { calculateDetailedChecklistProgress } from '../../utils/clinicalLogic';
import { ChecklistItemRow } from './ChecklistItemRow';
import { LinearProgress } from './ProgressIndicator';

interface ChecklistSectionCardProps {
  section: ChecklistSection;
  checkedIds: string[];
  language: Language;
  compact: boolean;
  customSteps: { [itemId: string]: string };
  showReferenceNotice?: boolean;
  isBookmarked?: boolean;
  t: Translations;
  onToggleItem: (itemId: string) => void;
  onRequestResetSection: (section: ChecklistSection) => void;
  onToggleBookmark?: () => void;
  onSaveCustomStep?: (itemId: string, text: string) => void;
  onResetCustomStep?: (itemId: string) => void;
  onOpenInstrument?: (instrumentId: string) => void;
  onOpenMaterial?: (materialId: string) => void;
}

export const ChecklistSectionCard: React.FC<ChecklistSectionCardProps> = ({
  section,
  checkedIds,
  language,
  compact,
  customSteps,
  showReferenceNotice = false,
  isBookmarked = false,
  t,
  onToggleItem,
  onRequestResetSection,
  onToggleBookmark,
  onSaveCustomStep,
  onResetCustomStep,
  onOpenInstrument,
  onOpenMaterial,
}) => {
  const stats = calculateDetailedChecklistProgress(section.items, checkedIds);
  const statusLabel = stats.isComplete
    ? t.sectionStatusComplete
    : stats.completed > 0
      ? t.sectionStatusInProgress
      : t.sectionStatusPending;

  const statusTextClass = stats.isComplete
    ? 'text-emerald-700 dark:text-emerald-300'
    : stats.completed > 0
      ? 'text-teal-700 dark:text-teal-300'
      : 'text-slate-500 dark:text-slate-400';

  return (
    <section
      className={`rounded-2xl border transition-colors ${
        stats.isComplete
          ? 'border-emerald-200/90 bg-white dark:border-emerald-900/60 dark:bg-[#101D2E]'
          : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#101D2E]'
      } ${compact ? 'space-y-2.5 p-3.5 sm:p-4' : 'space-y-3.5 p-5'}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {stats.isComplete ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            ) : (
              <CheckSquare
                className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300"
                aria-hidden="true"
              />
            )}
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {section.title[language]}
            </h3>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className={`font-semibold ${statusTextClass}`}>{statusLabel}</span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-medium tabular-nums text-slate-600 dark:text-slate-300">
              {stats.completed}/{stats.total} {t.completed}
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-slate-500 dark:text-slate-400">
              {stats.remaining} {t.remainingSteps}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {stats.percentage}%
          </span>
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? t.removeChecklistBookmark : t.bookmarkChecklist}
              title={isBookmarked ? t.removeChecklistBookmark : t.bookmarkChecklist}
              className={`flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isBookmarked
                  ? 'border-teal-500/40 bg-teal-50 text-teal-700 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:border-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          )}
          {stats.completed > 0 && (
            <button
              type="button"
              onClick={() => onRequestResetSection(section)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resetSection}</span>
            </button>
          )}
        </div>
      </div>

      <LinearProgress percentage={stats.percentage} compact={compact} />

      {showReferenceNotice && !compact && (
        <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.noReferencesNotice}</span>
        </div>
      )}

      <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
        {section.items.map((item, idx) => (
          <ChecklistItemRow
            key={item.id}
            item={item}
            index={idx}
            checked={checkedIds.includes(item.id)}
            language={language}
            criticalLabel={t.criticalStep}
            customText={customSteps[item.id]}
            editablePlaceholderLabel={t.editablePlaceholderLabel}
            editLabel={t.editStep}
            saveLabel={t.saveStep}
            resetLabel={t.resetStep}
            cancelLabel={t.settings.cancel}
            compact={compact}
            checklistDetails={t.checklistDetails}
            onToggle={onToggleItem}
            onSaveCustomText={onSaveCustomStep}
            onResetCustomText={onResetCustomStep}
            onOpenInstrument={onOpenInstrument}
            onOpenMaterial={onOpenMaterial}
          />
        ))}
      </div>
    </section>
  );
};
