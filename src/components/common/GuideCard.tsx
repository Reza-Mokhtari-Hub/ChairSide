import React, { useMemo } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileEdit,
} from 'lucide-react';
import { Translations } from '../../i18n/translations';
import {
  ChecklistProgressMap,
  ClinicalGuide,
  ContentReviewStatus,
  GuideReviewStatusMap,
  Language,
  Specialty,
  Subcategory,
} from '../../types/clinical';
import {
  calculateGuideTotalProgress,
  getEffectiveVerificationStatus,
} from '../../utils/clinicalLogic';
import { evaluateGuideCompleteness } from '../../utils/contentValidation';
import { ClinicalIcon } from './ClinicalIcon';
import { LinearProgress } from './ProgressIndicator';

interface GuideCardProps {
  guide: ClinicalGuide;
  specialty?: Specialty;
  subcategory?: Subcategory;
  language: Language;
  showEnglishTerminology: boolean;
  isFavorite: boolean;
  isRecent?: boolean;
  progressMap: ChecklistProgressMap;
  reviewStatuses?: GuideReviewStatusMap;
  t: Translations;
  onOpen: (guideId: string) => void;
  onToggleFavorite: (guideId: string) => void;
}

export const GuideCard: React.FC<GuideCardProps> = ({
  guide,
  specialty,
  subcategory,
  language,
  showEnglishTerminology,
  isFavorite,
  isRecent = false,
  progressMap,
  reviewStatuses,
  t,
  onOpen,
  onToggleFavorite,
}) => {
  const progress = calculateGuideTotalProgress(guide, progressMap);
  const titleText = guide.title[language];
  const effectiveStatus = getEffectiveVerificationStatus(guide, reviewStatuses);
  const completeness = useMemo(() => evaluateGuideCompleteness(guide), [guide]);

  const statusMeta: Record<ContentReviewStatus, { textClass: string; Icon: React.FC<{ className?: string }> }> = {
    draft: {
      textClass: 'text-slate-600 dark:text-slate-400',
      Icon: FileEdit,
    },
    'source-required': {
      textClass: 'text-amber-700 dark:text-amber-300',
      Icon: AlertCircle,
    },
    'needs-clinical-review': {
      textClass: 'text-sky-700 dark:text-sky-300',
      Icon: ClipboardCheck,
    },
    'clinically-reviewed': {
      textClass: 'text-emerald-700 dark:text-emerald-300',
      Icon: CheckCircle2,
    },
    published: {
      textClass: 'text-teal-700 dark:text-teal-300',
      Icon: CheckCircle2,
    },
  };
  const currentStatusMeta = statusMeta[effectiveStatus];
  const StatusIcon = currentStatusMeta.Icon;

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-teal-500/60 dark:border-slate-800 dark:bg-[#101D2E] dark:hover:border-teal-500/50">
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpen(guide.id)}
            className="flex min-w-0 flex-1 items-start gap-3 rounded-lg text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <div
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                specialty?.accentClass ??
                'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
              }`}
            >
              <ClinicalIcon name={guide.icon} className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                {titleText}
              </h3>
              {language === 'fa' && showEnglishTerminology && (
                <p
                  dir="ltr"
                  className="mt-0.5 truncate text-right text-xs font-medium text-slate-500 dark:text-slate-400"
                >
                  {guide.englishTerminology}
                </p>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(guide.id)}
            aria-label={
              isFavorite
                ? `${t.removeFromFavorites}: ${titleText}`
                : `${t.addToFavorites}: ${titleText}`
            }
            aria-pressed={isFavorite}
            className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isFavorite
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark
              className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpen(guide.id)}
          className="mt-2.5 block w-full text-start focus-visible:outline-none"
        >
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {guide.description[language]}
          </p>
        </button>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
          <span className={`inline-flex items-center gap-1 font-medium ${currentStatusMeta.textClass}`}>
            <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.verificationStatus[effectiveStatus]}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-600 dark:text-slate-300">
            {t.guideTypes[guide.guideType]}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-300">
            {completeness.completenessPercentage}%
          </span>
          {subcategory && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate font-medium text-slate-600 dark:text-slate-300">
                {subcategory.title[language]}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800/80">
        {progress.completed > 0 && (
          <LinearProgress
            percentage={progress.percentage}
            label={`${progress.completed}/${progress.total} ${t.steps}`}
            compact
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-1.5">
            {specialty && (
              <>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {specialty.title[language]}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{t.difficulty[guide.difficulty]}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.estimatedMinutes} {t.minutes}
            </span>
            {isRecent && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-teal-700 dark:text-teal-300">
                  {t.recentlyUsed}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpen(guide.id)}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-none focus-visible:underline dark:text-teal-300 dark:hover:text-teal-200"
          >
            {t.openGuide}
          </button>
        </div>
      </div>
    </article>
  );
};
