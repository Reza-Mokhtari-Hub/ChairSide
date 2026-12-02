import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language, Specialty } from '../../types/clinical';
import { ClinicalIcon } from './ClinicalIcon';

interface SpecialtyCardProps {
  specialty: Specialty;
  guideCount: number;
  subcategoryCount?: number;
  language: Language;
  showEnglishTerminology: boolean;
  guidesCountLabel: string;
  subcategoriesCountLabel?: string;
  onSelect: (id: Specialty['id']) => void;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({
  specialty,
  guideCount,
  subcategoryCount,
  language,
  showEnglishTerminology,
  guidesCountLabel,
  subcategoriesCountLabel,
  onSelect,
}) => {
  const ArrowIcon = language === 'fa' ? ChevronLeft : ChevronRight;
  const primaryTitle = specialty.title[language];

  return (
    <button
      type="button"
      onClick={() => onSelect(specialty.id)}
      className="group flex w-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-teal-500/60 hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E] dark:hover:border-teal-500/50 dark:hover:bg-[#132338]"
    >
      <div className="min-w-0">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${specialty.accentClass}`}
          >
            <ClinicalIcon name={specialty.icon} className="h-5 w-5" />
          </div>
          <span className="text-end text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
            {typeof subcategoryCount === 'number' && subcategoriesCountLabel
              ? `${subcategoryCount} ${subcategoriesCountLabel} · `
              : ''}
            {guideCount} {guidesCountLabel}
          </span>
        </div>

        <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
          {primaryTitle}
        </h3>

        {language === 'fa' && showEnglishTerminology && (
          <p
            dir="ltr"
            className="mt-0.5 truncate text-right text-xs font-medium text-teal-700 dark:text-teal-300"
          >
            {specialty.title.en}
          </p>
        )}

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {specialty.description[language]}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-2.5 text-xs font-medium text-teal-700 dark:border-slate-800/80 dark:text-teal-300">
        <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
          <ArrowIcon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
};
