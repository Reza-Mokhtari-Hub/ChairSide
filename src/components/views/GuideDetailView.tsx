import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
  FileEdit,
  FlaskConical,
  HelpCircle,
  Info,
  Layers,
  ListChecks,
  Lock,
  Maximize2,
  Minimize2,
  NotebookPen,
  Pin,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import { DENTAL_INSTRUMENTS, DENTAL_MATERIALS } from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { SUBCATEGORIES } from '../../data/subcategories';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistItem,
  ChecklistProgressMap,
  ChecklistSection,
  ChecklistSessionsMap,
  ClinicalGuide,
  ContentReviewStatus,
  CustomGuideStepsMap,
  GuideNotesMap,
  GuideReviewStatusMap,
  LocalizedText,
  SectionCompletenessStatus,
  VerificationStatus,
} from '../../types/clinical';
import {
  calculateGuideTotalProgress,
  getChecklistItemsFromSections,
  getEffectiveVerificationStatus,
  getGuideChecklistSections,
  VALID_REVIEW_STATUSES,
} from '../../utils/clinicalLogic';
import { evaluateGuideCompleteness } from '../../utils/contentValidation';
import { makeGuideSectionChecklistRef } from '../../utils/searchEngine';
import { ChecklistSectionCard } from '../common/ChecklistSectionCard';
import { ChecklistSessionBar } from '../common/ChecklistSessionBar';
import { Modal } from '../common/Modal';
import { CircularProgress, LinearProgress } from '../common/ProgressIndicator';

type PendingConfirmAction =
  | { type: 'section'; section: ChecklistSection }
  | { type: 'all' }
  | { type: 'new-session' }
  | null;

const INSTRUMENT_BY_ID = new Map(DENTAL_INSTRUMENTS.map((inst) => [inst.id, inst]));
const MATERIAL_BY_ID = new Map(DENTAL_MATERIALS.map((mat) => [mat.id, mat]));

function isSafeExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  return url.startsWith('https://') || url.startsWith('http://');
}

interface GuideDetailViewProps {
  guideId: string;
  settings: AppSettings;
  favorites: string[];
  pinnedGuides: string[];
  favoriteChecklists: string[];
  checklistProgress: ChecklistProgressMap;
  checklistSessions: ChecklistSessionsMap;
  guideNotes: GuideNotesMap;
  pinnedGuideNotes: string[];
  customGuideSteps: CustomGuideStepsMap;
  guideReviewStatuses: GuideReviewStatusMap;
  isChairsideMode?: boolean;
  t: Translations;
  onBack: () => void;
  onToggleChairsideMode?: () => void;
  onToggleFavorite: (guideId: string) => void;
  onTogglePinGuide: (guideId: string) => void;
  onExportGuidePdf: (guide: ClinicalGuide) => void;
  onToggleFavoriteChecklist: (refId: string) => void;
  onTogglePinGuideNote: (guideId: string) => void;
  onToggleCompactMode: () => void;
  onToggleChecklistItem: (
    guideId: string,
    itemId: string,
    totalCount: number,
    validItemIds: string[]
  ) => void;
  onResetChecklistSection: (
    guideId: string,
    sectionItems: ChecklistItem[],
    totalCount: number,
    validItemIds: string[]
  ) => void;
  onResetChecklist: (guideId: string, totalCount: number) => void;
  onStartSession: (
    guideId: string,
    targetTitle: LocalizedText,
    totalCount: number,
    completedCount: number
  ) => void;
  onCompleteSession: (guideId: string, totalCount: number, completedCount: number) => void;
  onResetAndStartNewSession: (
    guideId: string,
    targetTitle: LocalizedText,
    totalCount: number
  ) => void;
  onSaveGuideNote: (guideId: string, content: string) => void;
  onSaveCustomStep: (guideId: string, itemId: string, text: string) => void;
  onResetCustomStep: (guideId: string, itemId: string) => void;
  onSetReviewStatus: (guideId: string, status: VerificationStatus) => void;
  onOpenInstrumentDetail?: (instrumentId: string) => void;
  onOpenMaterialDetail?: (materialId: string) => void;
}

export const GuideDetailView: React.FC<GuideDetailViewProps> = ({
  guideId,
  settings,
  favorites,
  pinnedGuides,
  favoriteChecklists,
  checklistProgress,
  checklistSessions,
  guideNotes,
  pinnedGuideNotes,
  customGuideSteps,
  guideReviewStatuses,
  isChairsideMode = false,
  t,
  onBack,
  onToggleChairsideMode,
  onToggleFavorite,
  onTogglePinGuide,
  onExportGuidePdf,
  onToggleFavoriteChecklist,
  onTogglePinGuideNote,
  onToggleCompactMode,
  onToggleChecklistItem,
  onResetChecklistSection,
  onResetChecklist,
  onStartSession,
  onCompleteSession,
  onResetAndStartNewSession,
  onSaveGuideNote,
  onSaveCustomStep,
  onResetCustomStep,
  onSetReviewStatus,
  onOpenInstrumentDetail,
  onOpenMaterialDetail,
}) => {
  const guide = CLINICAL_GUIDES.find((g) => g.id === guideId);
  const [noteDraft, setNoteDraft] = useState(guideNotes[guideId] ?? '');
  const [pendingAction, setPendingAction] = useState<PendingConfirmAction>(null);
  const [completenessExpanded, setCompletenessExpanded] = useState(false);

  useEffect(() => {
    setNoteDraft(guideNotes[guideId] ?? '');
    setPendingAction(null);
    setCompletenessExpanded(false);
  }, [guideId, guideNotes]);

  const completeness = useMemo(
    () => (guide ? evaluateGuideCompleteness(guide) : null),
    [guide]
  );

  if (!guide || !completeness) return null;

  const lang = settings.language;
  const compact = Boolean(settings.compactChecklistMode);
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;
  const specialty = SPECIALTIES.find((s) => s.id === guide.specialtyId);
  const subcategory = SUBCATEGORIES.find((sub) => sub.id === guide.subcategoryId);
  const isFavorite = favorites.includes(guide.id);
  const isPinnedToWorkspace = pinnedGuides.includes(guide.id);
  const checkedIds = checklistProgress[guide.id] ?? [];
  const sessions = checklistSessions[guide.id] ?? [];
  const sections = getGuideChecklistSections(guide);
  const allChecklistItems = getChecklistItemsFromSections(sections);
  const allItemIds = allChecklistItems.map((item) => item.id);
  const totalProgress = calculateGuideTotalProgress(guide, checklistProgress);
  const effectiveStatus = getEffectiveVerificationStatus(guide, guideReviewStatuses);
  const guideCustomSteps = customGuideSteps[guide.id] ?? {};

  const linkedInstruments = (guide.instrumentRefs ?? [])
    .map((id) => INSTRUMENT_BY_ID.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const linkedMaterials = (guide.materialRefs ?? [])
    .map((id) => MATERIAL_BY_ID.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const statusStyles: Record<
    ContentReviewStatus,
    { badge: string; Icon: React.FC<{ className?: string }> }
  > = {
    draft: {
      badge: 'text-slate-700 dark:text-slate-300',
      Icon: FileEdit,
    },
    'source-required': {
      badge: 'text-amber-700 dark:text-amber-300',
      Icon: AlertCircle,
    },
    'needs-clinical-review': {
      badge: 'text-sky-700 dark:text-sky-300',
      Icon: ClipboardCheck,
    },
    'clinically-reviewed': {
      badge: 'text-emerald-700 dark:text-emerald-300',
      Icon: CheckCircle2,
    },
    published: {
      badge: 'text-teal-700 dark:text-teal-300',
      Icon: ShieldCheck,
    },
  };
  const currentStatusStyle = statusStyles[effectiveStatus];
  const StatusIcon = currentStatusStyle.Icon;

  const domainStatusClass: Record<SectionCompletenessStatus, string> = {
    complete:
      'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300',
    incomplete:
      'border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300',
    'not-applicable':
      'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400',
    'requires-clinical-review':
      'border-sky-200 bg-sky-50/70 text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-300',
    'requires-source-verification':
      'border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300',
  };

  const hasQualityOrDocs =
    (guide.qualityControl?.length ?? 0) > 0 ||
    (guide.troubleshooting?.length ?? 0) > 0 ||
    (guide.documentation?.length ?? 0) > 0;

  const hasSafetyBlock =
    guide.warnings.length > 0 ||
    guide.safetyNotes.length > 0 ||
    guide.commonMistakes.length > 0 ||
    (guide.contraindications?.length ?? 0) > 0 ||
    (guide.patientFactors?.length ?? 0) > 0;

  const tocItems = [
    { id: 'guide-overview', label: t.tocLabels.overview, show: true },
    {
      id: 'guide-instruments',
      label: t.tocLabels.instruments,
      show: guide.requiredInstruments.length > 0 || linkedInstruments.length > 0,
    },
    {
      id: 'guide-materials',
      label: t.tocLabels.materials,
      show: guide.materials.length > 0 || linkedMaterials.length > 0,
    },
    {
      id: 'guide-preparation',
      label: t.tocLabels.preparation,
      show: (guide.equipmentPreparation?.length ?? 0) > 0,
    },
    {
      id: 'guide-workflow',
      label: t.tocLabels.workflow,
      show: guide.contentSections.length > 0,
    },
    { id: 'guide-checklists', label: t.tocLabels.checklists, show: sections.length > 0 },
    { id: 'guide-quality-control', label: t.tocLabels.qualityControl, show: hasQualityOrDocs },
    { id: 'guide-safety', label: t.tocLabels.safety, show: hasSafetyBlock },
    { id: 'guide-completeness', label: t.tocLabels.completeness, show: true },
    { id: 'guide-references', label: t.tocLabels.references, show: guide.references.length > 0 },
    { id: 'guide-notes', label: t.tocLabels.notes, show: true },
  ].filter((item) => item.show);

  const confirmModalTitle =
    pendingAction?.type === 'section'
      ? t.resetSectionConfirmTitle
      : pendingAction?.type === 'new-session'
        ? t.resetAndNewSessionConfirmTitle
        : t.resetAllConfirmTitle;

  const confirmModalDesc =
    pendingAction?.type === 'section'
      ? `${pendingAction.section.title[lang]} — ${t.resetSectionConfirmDesc}`
      : pendingAction?.type === 'new-session'
        ? t.resetAndNewSessionConfirmDesc
        : t.resetAllConfirmDesc;

  const handleConfirmPendingAction = () => {
    if (!pendingAction) return;
    if (pendingAction.type === 'section') {
      onResetChecklistSection(
        guide.id,
        pendingAction.section.items,
        totalProgress.total,
        allItemIds
      );
    } else if (pendingAction.type === 'all') {
      onResetChecklist(guide.id, totalProgress.total);
    } else if (pendingAction.type === 'new-session') {
      onResetAndStartNewSession(guide.id, guide.title, totalProgress.total);
    }
    setPendingAction(null);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-teal-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/50"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {onToggleChairsideMode && (
            <button
              type="button"
              onClick={onToggleChairsideMode}
              aria-pressed={isChairsideMode}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isChairsideMode
                  ? 'border-teal-600 bg-teal-700 text-white hover:bg-teal-800 dark:border-teal-500 dark:bg-teal-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-200'
              }`}
            >
              {isChairsideMode ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              )}
              <span>{isChairsideMode ? t.chairsideMode.exit : t.chairsideMode.enter}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onExportGuidePdf(guide)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-200"
          >
            <Printer className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.exportTools.exportGuidePdf}</span>
          </button>

          <button
            type="button"
            onClick={() => onTogglePinGuide(guide.id)}
            aria-pressed={isPinnedToWorkspace}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isPinnedToWorkspace
                ? 'border-amber-400/70 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-200'
            }`}
          >
            <Pin className={`h-4 w-4 ${isPinnedToWorkspace ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{isPinnedToWorkspace ? t.workspace.unpinGuide : t.workspace.pinGuide}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(guide.id)}
            aria-pressed={isFavorite}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isFavorite
                ? 'border-teal-500/40 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-200'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{isFavorite ? t.removeFromFavorites : t.addToFavorites}</span>
          </button>
        </div>
      </div>

      {/* Chairside Compact Sticky Bar */}
      {isChairsideMode && (
        <div className="sticky top-14 z-20 rounded-2xl border border-teal-500/40 bg-white/95 p-3 shadow-md backdrop-blur-md lg:top-16 dark:border-teal-700/60 dark:bg-[#101D2E]/95">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-200">
                {t.chairsideMode.activeBadge}
              </span>
              <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                {guide.title[lang]}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold tabular-nums text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                {totalProgress.completed}/{totalProgress.total} ({totalProgress.percentage}%)
              </span>
              {sections.length > 0 && (
                <a
                  href="#guide-checklists"
                  className="inline-flex min-h-[34px] items-center rounded-lg bg-teal-50 px-2.5 font-semibold text-teal-800 hover:bg-teal-100 dark:bg-teal-950/70 dark:text-teal-200"
                >
                  {t.tocLabels.checklists}
                </a>
              )}
              {hasSafetyBlock && (
                <a
                  href="#guide-safety"
                  className="inline-flex min-h-[34px] items-center rounded-lg bg-rose-50 px-2.5 font-semibold text-rose-800 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-200"
                >
                  {t.tocLabels.safety}
                </a>
              )}
              <a
                href="#guide-notes"
                className="inline-flex min-h-[34px] items-center rounded-lg bg-slate-100 px-2.5 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
              >
                {t.tocLabels.notes}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Header Card */}
      <header
        id="guide-overview"
        className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#101D2E]"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              {specialty && (
                <>
                  <span className="font-semibold text-teal-700 dark:text-teal-300">
                    {specialty.title[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {subcategory && (
                <>
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {subcategory.title[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {t.guideTypes[guide.guideType]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.difficulty[guide.difficulty]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {guide.estimatedMinutes} {t.minutes}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t.lastUpdated}: {guide.lastUpdated}
              </span>
              {guide.lastReviewedDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {t.lastReviewedLabel}: {guide.lastReviewedDate}
                  </span>
                </>
              )}
            </div>

            <h2 className="text-balance text-2xl font-bold leading-snug text-[#0F2942] sm:text-3xl dark:text-white">
              {guide.title[lang]}
            </h2>

            {settings.showEnglishTerminology && (
              <p
                dir="ltr"
                className={`mt-1 text-sm font-medium text-teal-700 dark:text-teal-300 ${
                  lang === 'fa' ? 'text-right' : 'text-left'
                }`}
              >
                {guide.englishTerminology}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {guide.description[lang]}
            </p>

            {guide.summary?.[lang] && (
              <div className="mt-4 rounded-xl border border-teal-200/70 bg-teal-50/45 p-3.5 dark:border-teal-900/50 dark:bg-teal-950/20">
                <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  {t.summaryTitle}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {guide.summary[lang]}
                </p>
              </div>
            )}

            {/* Purpose */}
            <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {t.purpose}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {guide.purpose[lang]}
              </p>
            </div>

            {/* Indications */}
            {guide.indications && guide.indications.length > 0 && (
              <div className="mt-3 rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/40">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Stethoscope className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                  <span>{t.indicationsTitle}</span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {guide.indications.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 5-Stage Verification Status Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
              <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${currentStatusStyle.badge}`}>
                <StatusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.verificationStatus[effectiveStatus]}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="guide-review-status-select"
                  className="text-[11px] font-medium text-slate-500 dark:text-slate-400"
                >
                  {t.reviewStatusSelectLabel}:
                </label>
                <select
                  id="guide-review-status-select"
                  value={effectiveStatus}
                  onChange={(e) =>
                    onSetReviewStatus(guide.id, e.target.value as VerificationStatus)
                  }
                  className="min-h-[36px] rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {VALID_REVIEW_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {t.verificationStatus[status]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
            <CircularProgress percentage={totalProgress.percentage} size={52} strokeWidth={5} />
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.progress}</div>
              <div className="text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {totalProgress.completed}/{totalProgress.total} {t.steps}
              </div>
              <div className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {totalProgress.remaining} {t.remainingSteps}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Immediate Critical Warnings Strip in Chairside Reading Mode */}
      {isChairsideMode && (guide.warnings.length > 0 || guide.safetyNotes.length > 0) && (
        <section
          aria-label={t.chairsideMode.criticalWarningsTitle}
          className="rounded-2xl border-2 border-rose-300 bg-rose-50/85 p-4 dark:border-rose-800/80 dark:bg-rose-950/35"
        >
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-rose-900 dark:text-rose-200">
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.chairsideMode.criticalWarningsTitle}</span>
          </h3>
          <ul className="space-y-1.5 text-sm leading-relaxed text-rose-950 dark:text-rose-100">
            {[...guide.warnings, ...guide.safetyNotes.slice(0, 2)].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400" />
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Scrollable Table of Contents */}
      <nav
        aria-label={t.tocLabels.overview}
        className="rounded-2xl border border-slate-200/90 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#101D2E]"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {tocItems.map((toc) => (
            <a
              key={toc.id}
              href={`#${toc.id}`}
              className="inline-flex min-h-[34px] shrink-0 items-center rounded-xl bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-teal-950/50 dark:hover:text-teal-300"
            >
              {toc.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Instruments & Materials Grid */}
      {(guide.requiredInstruments.length > 0 ||
        guide.materials.length > 0 ||
        linkedInstruments.length > 0 ||
        linkedMaterials.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {(guide.requiredInstruments.length > 0 || linkedInstruments.length > 0) && (
            <section
              id="guide-instruments"
              className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                <Wrench className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.requiredInstruments}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {guide.requiredInstruments.map((inst, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                    <span>{inst[lang]}</span>
                  </li>
                ))}
              </ul>
              {linkedInstruments.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {linkedInstruments.map((inst) => (
                    <button
                      key={inst.id}
                      type="button"
                      onClick={() => onOpenInstrumentDetail?.(inst.id)}
                      disabled={!onOpenInstrumentDetail}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-default dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-600 dark:hover:text-teal-300"
                    >
                      <Wrench className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                      <span>{inst.name[lang]}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}

          {(guide.materials.length > 0 || linkedMaterials.length > 0) && (
            <section
              id="guide-materials"
              className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                <FlaskConical className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.materialsNeeded}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {guide.materials.map((mat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                    <span>{mat[lang]}</span>
                  </li>
                ))}
              </ul>
              {linkedMaterials.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  {linkedMaterials.map((mat) => (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => onOpenMaterialDetail?.(mat.id)}
                      disabled={!onOpenMaterialDetail}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-sky-200/80 bg-sky-50/70 px-2.5 py-1 text-xs font-medium text-sky-900 transition-colors hover:border-sky-400 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-default dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-sky-200 dark:hover:border-sky-700"
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{mat.name[lang]}</span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* Equipment Preparation */}
      {guide.equipmentPreparation && guide.equipmentPreparation.length > 0 && (
        <section
          id="guide-preparation"
          className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
        >
          <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <Layers className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.equipmentPrepTitle}</span>
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {guide.equipmentPreparation.map((prep, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                <span>{prep[lang]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Structured Educational Content Sections */}
      {guide.contentSections.length > 0 && (
        <section id="guide-workflow" className="scroll-mt-20 space-y-3.5">
          <div className="flex items-center gap-2 px-1">
            <BookOpen className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
              {t.contentSectionsTitle}
            </h3>
          </div>

          <div className="space-y-3.5">
            {guide.contentSections.map((section) => (
              <article
                key={section.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                    {t.completenessDomains[section.domain]}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {section.title[lang]}
                </h4>
                <p
                  className={`mt-2 leading-relaxed text-slate-700 dark:text-slate-300 ${
                    isChairsideMode ? 'text-[15px]' : 'text-sm'
                  }`}
                >
                  {section.body[lang]}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul
                    className={`mt-3 space-y-2 leading-relaxed text-slate-700 dark:text-slate-300 ${
                      isChairsideMode ? 'text-[15px]' : 'text-sm'
                    }`}
                  >
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.clinicalNote?.[lang] && (
                  <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-teal-200/80 bg-teal-50/55 p-3 text-xs leading-relaxed text-slate-700 dark:border-teal-900/50 dark:bg-teal-950/25 dark:text-slate-200">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                    <span>{section.clinicalNote[lang]}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Checklist Control Bar & Session Mode */}
      <div id="guide-checklists" className="scroll-mt-20 space-y-4">
        <ChecklistSessionBar
          stats={totalProgress}
          sessions={sessions}
          language={lang}
          compact={compact}
          t={t}
          onToggleCompact={onToggleCompactMode}
          onStartSession={() =>
            onStartSession(guide.id, guide.title, totalProgress.total, totalProgress.completed)
          }
          onCompleteSession={() =>
            onCompleteSession(guide.id, totalProgress.total, totalProgress.completed)
          }
          onRequestResetAndNewSession={() => setPendingAction({ type: 'new-session' })}
          onRequestResetAll={() => setPendingAction({ type: 'all' })}
        />

        {/* Multi-Section Interactive Checklists */}
        <div className={compact ? 'space-y-3' : 'space-y-4'}>
          <div className="flex items-center gap-2 px-1">
            <ListChecks className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
              {t.checklistSectionsHeading} ({sections.length})
            </h3>
          </div>

          {sections.map((section) => {
            const isProcedureSection = section.id.endsWith('-sec-procedure');
            const secRefId = makeGuideSectionChecklistRef(guide.id, section.id);
            return (
              <ChecklistSectionCard
                key={section.id}
                section={section}
                checkedIds={checkedIds}
                language={lang}
                compact={compact}
                customSteps={guideCustomSteps}
                showReferenceNotice={isProcedureSection && guide.references.length === 0}
                isBookmarked={favoriteChecklists.includes(secRefId)}
                t={t}
                onToggleItem={(itemId) =>
                  onToggleChecklistItem(guide.id, itemId, totalProgress.total, allItemIds)
                }
                onRequestResetSection={(sec) => setPendingAction({ type: 'section', section: sec })}
                onToggleBookmark={() => onToggleFavoriteChecklist(secRefId)}
                onSaveCustomStep={(itemId, text) => onSaveCustomStep(guide.id, itemId, text)}
                onResetCustomStep={(itemId) => onResetCustomStep(guide.id, itemId)}
                onOpenInstrument={onOpenInstrumentDetail}
                onOpenMaterial={onOpenMaterialDetail}
              />
            );
          })}
        </div>
      </div>

      {/* Quality Control, Troubleshooting & Documentation */}
      {hasQualityOrDocs && (
        <div id="guide-quality-control" className="scroll-mt-20 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {guide.qualityControl && guide.qualityControl.length > 0 && (
              <section className="rounded-2xl border border-emerald-200/80 bg-white p-5 dark:border-emerald-900/50 dark:bg-[#101D2E]">
                <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                  <span>{t.qualityControlTitle}</span>
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {guide.qualityControl.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {guide.troubleshooting && guide.troubleshooting.length > 0 && (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
                <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <HelpCircle className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                  <span>{t.troubleshootingTitle}</span>
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {guide.troubleshooting.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {guide.documentation && guide.documentation.length > 0 && (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                <ClipboardCheck className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.documentationTitle}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {guide.documentation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500 dark:bg-slate-400" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Safety, Warnings, Mistakes, Contraindications & Patient Factors */}
      {hasSafetyBlock && (
        <div id="guide-safety" className="scroll-mt-20 space-y-4">
          {guide.warnings.length > 0 && (
            <section className="rounded-2xl border border-rose-300/80 bg-rose-50/75 p-5 dark:border-rose-900/60 dark:bg-rose-950/25">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-rose-900 dark:text-rose-200">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.warningsTitle}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-rose-900/95 dark:text-rose-100/90">
                {guide.warnings.map((warning, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400" />
                    <span>{warning[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guide.commonMistakes.length > 0 && (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                <AlertOctagon className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <span>{t.commonMistakes}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {guide.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" />
                    <span>{mistake[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {guide.safetyNotes.length > 0 && (
            <section className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/20">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.safetyNotes}</span>
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/90">
                {guide.safetyNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                    <span>{note[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {((guide.contraindications && guide.contraindications.length > 0) ||
            (guide.patientFactors && guide.patientFactors.length > 0)) && (
            <div className="grid gap-4 md:grid-cols-2">
              {guide.contraindications && guide.contraindications.length > 0 && (
                <section className="rounded-2xl border border-rose-200/90 bg-rose-50/60 p-5 dark:border-rose-900/60 dark:bg-rose-950/20">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-rose-900 dark:text-rose-200">
                    <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.contraindications}</span>
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-rose-900/90 dark:text-rose-100/90">
                    {guide.contraindications.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400" />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {guide.patientFactors && guide.patientFactors.length > 0 && (
                <section className="rounded-2xl border border-blue-200/90 bg-blue-50/60 p-5 dark:border-blue-900/60 dark:bg-blue-950/20">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-blue-900 dark:text-blue-200">
                    <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.patientFactors}</span>
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-blue-900/90 dark:text-blue-100/90">
                    {guide.patientFactors.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>
      )}

      {/* 15-Domain Content Completeness Report */}
      <section
        id="guide-completeness"
        className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
              <ShieldCheck className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.completenessReport.title}</span>
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {completeness.isContentComplete
                ? t.completenessReport.allComplete
                : `${t.completenessReport.issuesFound}: ${completeness.incompleteCount + completeness.requiresSourceVerificationCount}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-end">
              <div className="text-xs font-bold tabular-nums text-teal-700 dark:text-teal-300">
                {completeness.completenessPercentage}%
              </div>
              <div className="text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                {completeness.completeCount}/{completeness.applicableCount}{' '}
                {t.completenessReport.completeDomains}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCompletenessExpanded((prev) => !prev)}
              aria-expanded={completenessExpanded}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>
                {completenessExpanded
                  ? t.completenessReport.collapseReport
                  : t.completenessReport.expandReport}
              </span>
              {completenessExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-3">
          <LinearProgress percentage={completeness.completenessPercentage} compact />
        </div>

        {completenessExpanded && (
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {completeness.domains.map((dom) => (
              <div
                key={dom.domain}
                className={`rounded-xl border px-3 py-2 text-xs ${domainStatusClass[dom.status]}`}
              >
                <div className="font-semibold">{t.completenessDomains[dom.domain]}</div>
                <div className="mt-0.5 text-[11px] opacity-90">
                  {t.completenessStatuses[dom.status]}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* References */}
      {guide.references.length > 0 && (
        <section
          id="guide-references"
          className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
        >
          <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <BookOpen className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.references}</span>
          </h3>
          <ul className="space-y-2.5 text-xs">
            {guide.references.map((ref, idx) => {
              const isVerified = ref.verified !== false;
              const isIfuOrUnverified = !isVerified || ref.sourceType === 'manufacturer-ifu';
              return (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        isVerified
                          ? 'bg-emerald-100/80 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100/80 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isVerified ? t.sourceMeta.verified : t.sourceMeta.unverified}
                      </span>
                    </span>
                    {ref.year && (
                      <span className="tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                        {t.sourceMeta.year}: {ref.year}
                      </span>
                    )}
                  </div>

                  <div dir="ltr" className="text-start">
                    <div className="font-semibold text-slate-800 dark:text-slate-100">
                      {ref.title}
                    </div>
                    <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                      {ref.source}
                      {ref.authorOrOrganization ? ` · ${ref.authorOrOrganization}` : ''}
                    </div>
                    {ref.relevantSection && (
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {t.sourceMeta.section}: {ref.relevantSection}
                      </div>
                    )}
                    {isSafeExternalUrl(ref.doiOrUrl) && (
                      <a
                        href={ref.doiOrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 hover:underline dark:text-teal-300"
                      >
                        <span className="break-all">{ref.doiOrUrl}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {isIfuOrUnverified && (
                    <div className="mt-2 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                      {t.sourceMeta.ifuWarning}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Personal Notes */}
      <section
        id="guide-notes"
        className="scroll-mt-20 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <NotebookPen className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.personalNotes}</span>
          </h3>
          <button
            type="button"
            onClick={() => onTogglePinGuideNote(guide.id)}
            aria-pressed={pinnedGuideNotes.includes(guide.id)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              pinnedGuideNotes.includes(guide.id)
                ? 'border-amber-400/70 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Pin className={`h-3.5 w-3.5 ${pinnedGuideNotes.includes(guide.id) ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{pinnedGuideNotes.includes(guide.id) ? t.unpinNote : t.pinNote}</span>
          </button>
        </div>
        <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.privacyNotice.notesWarning}</span>
        </div>
        <textarea
          rows={4}
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder={t.personalNotesPlaceholder}
          aria-label={t.personalNotes}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => onSaveGuideNote(guide.id, noteDraft)}
            className="min-h-[44px] rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {t.saveNote}
          </button>
        </div>
      </section>

      {/* Confirmation Dialog for Resetting Section, Full Checklist, or New Session */}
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
            onClick={handleConfirmPendingAction}
            className="min-h-[42px] rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500"
          >
            {t.confirmReset}
          </button>
        </div>
      </Modal>
    </div>
  );
};

