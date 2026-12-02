import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  History,
  Info,
  Minimize2,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { STANDALONE_CHECKLISTS } from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistItem,
  ChecklistProgressMap,
  ChecklistSection,
  ChecklistSessionsMap,
  CustomChecklist,
  Language,
  LocalizedText,
  ReferenceEntityType,
} from '../../types/clinical';
import {
  calculateDetailedChecklistProgress,
  getActiveSession,
  getChecklistItemsFromSections,
  getCompletedSessions,
} from '../../utils/clinicalLogic';
import { customChecklistToChecklistSections } from '../../utils/customChecklistLogic';
import { ChecklistItemRow } from '../common/ChecklistItemRow';
import { ChecklistSectionCard } from '../common/ChecklistSectionCard';
import { Modal } from '../common/Modal';
import { CircularProgress, LinearProgress } from '../common/ProgressIndicator';
import { ChecklistBuilderModal } from './ChecklistBuilderModal';

interface ChecklistsViewProps {
  settings: AppSettings;
  checklistProgress: ChecklistProgressMap;
  checklistSessions: ChecklistSessionsMap;
  favoriteChecklists: string[];
  customChecklists: CustomChecklist[];
  t: Translations;
  onToggleCompactMode: () => void;
  onToggleFavoriteChecklist: (refId: string) => void;
  onToggleChecklistItem: (
    checklistId: string,
    itemId: string,
    totalCount: number,
    validItemIds: string[]
  ) => void;
  onResetChecklistSection?: (
    checklistId: string,
    sectionItems: ChecklistItem[],
    totalCount: number,
    validItemIds: string[]
  ) => void;
  onResetChecklist: (checklistId: string, totalCount: number) => void;
  onStartSession: (
    checklistId: string,
    targetTitle: LocalizedText,
    totalCount: number,
    completedCount: number
  ) => void;
  onCompleteSession: (checklistId: string, totalCount: number, completedCount: number) => void;
  onResetAndStartNewSession: (
    checklistId: string,
    targetTitle: LocalizedText,
    totalCount: number
  ) => void;
  onUpsertCustomChecklist: (checklist: CustomChecklist) => void;
  onDuplicateCustomChecklist: (checklistId: string) => void;
  onDeleteCustomChecklist: (checklistId: string) => void;
  onExportChecklistPdf: (params: {
    id: string;
    title: string;
    description?: string;
    specialtyTitle: string;
    sections: ChecklistSection[];
    checkedIds: string[];
  }) => void;
  onRecordReference?: (type: ReferenceEntityType, id: string) => void;
}

type PendingStandaloneReset =
  | { type: 'reset'; checklistId: string; totalCount: number }
  | { type: 'section'; checklistId: string; section: ChecklistSection; totalCount: number; validItemIds: string[] }
  | { type: 'new-session'; checklistId: string; title: LocalizedText; totalCount: number }
  | { type: 'delete-custom'; checklistId: string }
  | null;

function formatShortTime(iso: string, language: Language): string {
  try {
    return new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso.slice(11, 16);
  }
}

export const ChecklistsView: React.FC<ChecklistsViewProps> = ({
  settings,
  checklistProgress,
  checklistSessions,
  favoriteChecklists,
  customChecklists,
  t,
  onToggleCompactMode,
  onToggleFavoriteChecklist,
  onToggleChecklistItem,
  onResetChecklistSection,
  onResetChecklist,
  onStartSession,
  onCompleteSession,
  onResetAndStartNewSession,
  onUpsertCustomChecklist,
  onDuplicateCustomChecklist,
  onDeleteCustomChecklist,
  onExportChecklistPdf,
  onRecordReference,
}) => {
  const lang = settings.language;
  const compact = Boolean(settings.compactChecklistMode);
  const specialtyMap = useMemo(() => new Map(SPECIALTIES.map((s) => [s.id, s])), []);
  const [expandedHistoryIds, setExpandedHistoryIds] = useState<Record<string, boolean>>({});
  const [pendingAction, setPendingAction] = useState<PendingStandaloneReset>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [editingCustom, setEditingCustom] = useState<CustomChecklist | null>(null);

  const toggleHistory = (id: string) => {
    setExpandedHistoryIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleConfirm = () => {
    if (!pendingAction) return;
    if (pendingAction.type === 'reset') {
      onResetChecklist(pendingAction.checklistId, pendingAction.totalCount);
    } else if (pendingAction.type === 'section') {
      onResetChecklistSection?.(
        pendingAction.checklistId,
        pendingAction.section.items,
        pendingAction.totalCount,
        pendingAction.validItemIds
      );
    } else if (pendingAction.type === 'new-session') {
      onResetAndStartNewSession(
        pendingAction.checklistId,
        pendingAction.title,
        pendingAction.totalCount
      );
    } else if (pendingAction.type === 'delete-custom') {
      onDeleteCustomChecklist(pendingAction.checklistId);
    }
    setPendingAction(null);
  };

  const openNewBuilder = () => {
    setEditingCustom(null);
    setBuilderOpen(true);
  };

  const openEditBuilder = (chk: CustomChecklist) => {
    setEditingCustom(chk);
    setBuilderOpen(true);
  };

  const confirmModalTitle =
    pendingAction?.type === 'delete-custom'
      ? t.customChecklistBuilder.deleteConfirmTitle
      : pendingAction?.type === 'new-session'
        ? t.resetAndNewSessionConfirmTitle
        : pendingAction?.type === 'section'
          ? t.resetSectionConfirmTitle
          : t.resetAllConfirmTitle;

  const confirmModalDesc =
    pendingAction?.type === 'delete-custom'
      ? t.customChecklistBuilder.deleteConfirmDesc
      : pendingAction?.type === 'new-session'
        ? t.resetAndNewSessionConfirmDesc
        : pendingAction?.type === 'section'
          ? `${pendingAction.section.title[lang]} — ${t.resetSectionConfirmDesc}`
          : t.resetAllConfirmDesc;

  return (
    <div className="space-y-6">
      {/* Top Disclaimer, Create Custom Checklist & Compact Mode Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          <p className="font-medium">{t.checklistDisclaimer}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openNewBuilder}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.customChecklistBuilder.createNew}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCompactMode}
            aria-pressed={compact}
            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              compact
                ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.compactModeLabel}</span>
          </button>
        </div>
      </div>

      {/* Custom Checklists Section */}
      <section className="space-y-3" aria-labelledby="custom-checklists-heading">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="custom-checklists-heading"
            className="text-base font-bold text-[#0F2942] dark:text-white"
          >
            {t.customChecklistBuilder.customSectionTitle} ({customChecklists.length})
          </h2>
        </div>

        {customChecklists.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-[#101D2E]">
            <div>
              <h3 className="text-sm font-semibold text-[#0F2942] dark:text-white">
                {t.customChecklistBuilder.emptyCustomTitle}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {t.customChecklistBuilder.emptyCustomDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={openNewBuilder}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-teal-600 px-3.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:border-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.customChecklistBuilder.createNew}</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {customChecklists.map((customChk) => {
              const sections = customChecklistToChecklistSections(customChk);
              const allItems = getChecklistItemsFromSections(sections);
              const validItemIds = allItems.map((it) => it.id);
              const checkedIds = checklistProgress[customChk.id] ?? [];
              const stats = calculateDetailedChecklistProgress(allItems, checkedIds);
              const specialty = specialtyMap.get(customChk.specialtyId);
              const sessions = checklistSessions[customChk.id] ?? [];
              const activeSession = getActiveSession(sessions);
              const completedSessions = getCompletedSessions(sessions);
              const showHistory = Boolean(expandedHistoryIds[customChk.id]);
              const titlePair: LocalizedText = { fa: customChk.title, en: customChk.title };

              return (
                <section
                  key={customChk.id}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-teal-200/80 bg-white p-5 dark:border-teal-900/60 dark:bg-[#101D2E]"
                >
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-md bg-teal-50 px-2 py-0.5 font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                            {t.customChecklistBuilder.customBadge}
                          </span>
                          {specialty && (
                            <span className="font-medium text-slate-500 dark:text-slate-400">
                              {specialty.title[lang]}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-[#0F2942] dark:text-white">
                          {customChk.title}
                        </h3>
                        {customChk.description && !compact && (
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {customChk.description}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onExportChecklistPdf({
                              id: customChk.id,
                              title: customChk.title,
                              description: customChk.description,
                              specialtyTitle: specialty?.title[lang] ?? '',
                              sections,
                              checkedIds,
                            })
                          }
                          aria-label={t.exportTools.exportChecklistPdf}
                          title={t.exportTools.exportChecklistPdf}
                          className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <Printer className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <CircularProgress percentage={stats.percentage} size={46} strokeWidth={4} />
                      </div>
                    </div>

                    <div className="mb-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-medium tabular-nums text-slate-700 dark:text-slate-200">
                          {stats.completed}/{stats.total} {t.completed}
                        </span>
                        <span className="tabular-nums text-slate-500 dark:text-slate-400">
                          {stats.remaining} {t.remainingSteps}
                        </span>
                      </div>
                      <LinearProgress percentage={stats.percentage} compact={compact} />
                    </div>

                    {/* Session Controls */}
                    <div className="mb-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {t.sessionModeTitle}
                          </span>
                          {activeSession && (
                            <div className="mt-0.5 tabular-nums text-teal-700 dark:text-teal-300">
                              {t.sessionStartedAt}: {formatShortTime(activeSession.startedAt, lang)}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {!activeSession ? (
                            <button
                              type="button"
                              onClick={() =>
                                onStartSession(
                                  customChk.id,
                                  titlePair,
                                  stats.total,
                                  stats.completed
                                )
                              }
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-teal-700 px-2.5 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600"
                            >
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.startSession}</span>
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  onCompleteSession(customChk.id, stats.total, stats.completed)
                                }
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-emerald-700 px-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.markSessionCompleted}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingAction({
                                    type: 'new-session',
                                    checklistId: customChk.id,
                                    title: titlePair,
                                    totalCount: stats.total,
                                  })
                                }
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.resetAndNewSession}</span>
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleHistory(customChk.id)}
                            aria-expanded={showHistory}
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          >
                            <History className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>({completedSessions.length})</span>
                          </button>
                        </div>
                      </div>

                      {showHistory && (
                        <div className="mt-2 border-t border-slate-200/80 pt-2 dark:border-slate-800">
                          {completedSessions.length === 0 ? (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {t.noPreviousSessions}
                            </p>
                          ) : (
                            <ul className="space-y-1">
                              {completedSessions.map((sess) => (
                                <li
                                  key={sess.id}
                                  className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1 text-xs dark:bg-[#101D2E]"
                                >
                                  <span className="text-slate-600 dark:text-slate-300">
                                    {formatShortTime(sess.startedAt, lang)}
                                  </span>
                                  <span className="font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                                    {sess.completedCount}/{sess.totalCount} ({sess.percentage}%)
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Multi-section items */}
                    <div className="space-y-3">
                      {sections.map((section) => (
                        <ChecklistSectionCard
                          key={section.id}
                          section={section}
                          checkedIds={checkedIds}
                          language={lang}
                          compact={compact}
                          customSteps={{}}
                          t={t}
                          onToggleItem={(itemId) => {
                            onToggleChecklistItem(customChk.id, itemId, stats.total, validItemIds);
                            onRecordReference?.('custom-checklist', customChk.id);
                          }}
                          onRequestResetSection={(sec) =>
                            setPendingAction({
                              type: 'section',
                              checklistId: customChk.id,
                              section: sec,
                              totalCount: stats.total,
                              validItemIds,
                            })
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Management Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditBuilder(customChk)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.customChecklistBuilder.editChecklist}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateCustomChecklist(customChk.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.customChecklistBuilder.duplicateChecklist}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingAction({ type: 'delete-custom', checklistId: customChk.id })
                        }
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 font-medium text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.customChecklistBuilder.deleteChecklist}</span>
                      </button>
                    </div>

                    {stats.completed > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPendingAction({
                            type: 'reset',
                            checklistId: customChk.id,
                            totalCount: stats.total,
                          })
                        }
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.resetChecklist}</span>
                      </button>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>

      {/* Built-in Clinical Checklists Section */}
      <section className="space-y-3" aria-labelledby="builtin-checklists-heading">
        <h2
          id="builtin-checklists-heading"
          className="text-base font-bold text-[#0F2942] dark:text-white"
        >
          {t.customChecklistBuilder.builtinSectionTitle} ({STANDALONE_CHECKLISTS.length})
        </h2>

        <div className="grid gap-5 lg:grid-cols-2">
          {STANDALONE_CHECKLISTS.map((checklist) => {
            const checkedIds = checklistProgress[checklist.id] ?? [];
            const validItemIds = checklist.items.map((item) => item.id);
            const stats = calculateDetailedChecklistProgress(checklist.items, checkedIds);
            const specialty = specialtyMap.get(checklist.specialtyId);
            const sessions = checklistSessions[checklist.id] ?? [];
            const activeSession = getActiveSession(sessions);
            const completedSessions = getCompletedSessions(sessions);
            const showHistory = Boolean(expandedHistoryIds[checklist.id]);

            return (
              <section
                key={checklist.id}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#101D2E] ${
                  compact ? 'p-4' : 'p-5'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        {specialty && (
                          <>
                            <span className="font-medium text-teal-700 dark:text-teal-300">
                              {specialty.title[lang]}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {checklist.estimatedMinutes} {t.minutes}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#0F2942] dark:text-white">
                        {checklist.title[lang]}
                      </h3>
                      {!compact && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {checklist.description[lang]}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onExportChecklistPdf({
                            id: checklist.id,
                            title: checklist.title[lang],
                            description: checklist.description[lang],
                            specialtyTitle: specialty?.title[lang] ?? '',
                            sections: [
                              {
                                id: `${checklist.id}-main`,
                                title: checklist.title,
                                items: checklist.items,
                              },
                            ],
                            checkedIds,
                          })
                        }
                        aria-label={t.exportTools.exportChecklistPdf}
                        title={t.exportTools.exportChecklistPdf}
                        className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Printer className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavoriteChecklist(checklist.id)}
                        aria-pressed={favoriteChecklists.includes(checklist.id)}
                        aria-label={
                          favoriteChecklists.includes(checklist.id)
                            ? t.removeChecklistBookmark
                            : t.bookmarkChecklist
                        }
                        className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                          favoriteChecklists.includes(checklist.id)
                            ? 'border-teal-500/40 bg-teal-50 text-teal-700 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                            : 'border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:border-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${favoriteChecklists.includes(checklist.id) ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      <CircularProgress percentage={stats.percentage} size={48} strokeWidth={4} />
                    </div>
                  </div>

                  <div className="mb-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium tabular-nums text-slate-700 dark:text-slate-200">
                        {stats.completed}/{stats.total} {t.completed}
                      </span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        {stats.remaining} {t.remainingSteps}
                      </span>
                    </div>
                    <LinearProgress percentage={stats.percentage} compact={compact} />
                  </div>

                  {/* Session Controls */}
                  <div className="mb-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {t.sessionModeTitle}
                        </span>
                        {activeSession && (
                          <div className="mt-0.5 tabular-nums text-teal-700 dark:text-teal-300">
                            {t.sessionStartedAt}: {formatShortTime(activeSession.startedAt, lang)}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {!activeSession ? (
                          <button
                            type="button"
                            onClick={() =>
                              onStartSession(
                                checklist.id,
                                checklist.title,
                                stats.total,
                                stats.completed
                              )
                            }
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.startSession}</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                onCompleteSession(checklist.id, stats.total, stats.completed)
                              }
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-700 px-2.5 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.markSessionCompleted}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPendingAction({
                                  type: 'new-session',
                                  checklistId: checklist.id,
                                  title: checklist.title,
                                  totalCount: stats.total,
                                })
                              }
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.resetAndNewSession}</span>
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleHistory(checklist.id)}
                          aria-expanded={showHistory}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          <History className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>({completedSessions.length})</span>
                        </button>
                      </div>
                    </div>

                    {showHistory && (
                      <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                        {completedSessions.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {t.noPreviousSessions}
                          </p>
                        ) : (
                          <ul className="space-y-1.5">
                            {completedSessions.map((sess) => (
                              <li
                                key={sess.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-xs dark:bg-[#101D2E]"
                              >
                                <span className="text-slate-600 dark:text-slate-300">
                                  {formatShortTime(sess.startedAt, lang)}
                                  {sess.completedAt ? ` → ${formatShortTime(sess.completedAt, lang)}` : ''}
                                </span>
                                <span className="font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                                  {sess.completedCount}/{sess.totalCount} ({sess.percentage}%)
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
                    {checklist.items.map((item, idx) => (
                      <ChecklistItemRow
                        key={item.id}
                        item={item}
                        index={idx}
                        checked={checkedIds.includes(item.id)}
                        language={lang}
                        criticalLabel={t.criticalStep}
                        compact={compact}
                        onToggle={(itemId) => {
                          onToggleChecklistItem(checklist.id, itemId, stats.total, validItemIds);
                          onRecordReference?.('checklist', checklist.id);
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="font-medium tabular-nums text-slate-500 dark:text-slate-400">
                    {stats.completed}/{stats.total} {t.completed} · {stats.remaining} {t.remainingSteps}
                  </span>

                  {stats.completed > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPendingAction({
                          type: 'reset',
                          checklistId: checklist.id,
                          totalCount: stats.total,
                        })
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.resetChecklist}</span>
                    </button>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <ChecklistBuilderModal
        open={builderOpen}
        initialChecklist={editingCustom}
        language={lang}
        t={t}
        onClose={() => setBuilderOpen(false)}
        onSave={onUpsertCustomChecklist}
      />

      <Modal
        open={pendingAction !== null}
        title={confirmModalTitle}
        closeLabel={t.close}
        onClose={() => setPendingAction(null)}
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {confirmModalDesc}
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setPendingAction(null)}
            className="min-h-[42px] rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.settings.cancel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="min-h-[42px] rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500"
          >
            {pendingAction?.type === 'delete-custom'
              ? t.customChecklistBuilder.confirmDelete
              : t.confirmReset}
          </button>
        </div>
      </Modal>
    </div>
  );
};
