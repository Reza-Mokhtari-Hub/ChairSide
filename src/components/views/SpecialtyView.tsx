import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import { SPECIALTIES } from '../../data/specialties';
import { SUBCATEGORIES } from '../../data/subcategories';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistProgressMap,
  GuideReviewStatusMap,
  SpecialtyId,
} from '../../types/clinical';
import { searchGuides } from '../../utils/clinicalLogic';
import { ClinicalIcon } from '../common/ClinicalIcon';
import { EmptyState } from '../common/EmptyState';
import { GuideCard } from '../common/GuideCard';
import { SearchBar } from '../common/SearchBar';

interface SpecialtyViewProps {
  specialtyId: SpecialtyId;
  settings: AppSettings;
  favorites: string[];
  recentGuides: string[];
  checklistProgress: ChecklistProgressMap;
  guideReviewStatuses: GuideReviewStatusMap;
  t: Translations;
  onBack: () => void;
  onOpenGuide: (guideId: string) => void;
  onToggleFavorite: (guideId: string) => void;
}

export const SpecialtyView: React.FC<SpecialtyViewProps> = ({
  specialtyId,
  settings,
  favorites,
  recentGuides,
  checklistProgress,
  guideReviewStatuses,
  t,
  onBack,
  onOpenGuide,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const lang = settings.language;
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;

  useEffect(() => {
    setSelectedSubcategory('all');
    setQuery('');
  }, [specialtyId]);

  const specialty = SPECIALTIES.find((s) => s.id === specialtyId);
  const specialtySubcategories = useMemo(
    () => SUBCATEGORIES.filter((sub) => sub.specialtyId === specialtyId),
    [specialtyId]
  );
  const subcategoryMap = useMemo(
    () => new Map(specialtySubcategories.map((sub) => [sub.id, sub])),
    [specialtySubcategories]
  );

  const guideCountsBySubcategory = useMemo(() => {
    const counts = new Map<string, number>();
    for (const g of CLINICAL_GUIDES) {
      if (g.specialtyId === specialtyId) {
        counts.set(g.subcategoryId, (counts.get(g.subcategoryId) ?? 0) + 1);
      }
    }
    return counts;
  }, [specialtyId]);

  const guides = useMemo(
    () =>
      searchGuides(CLINICAL_GUIDES, query, specialtyId, 'all', {
        subcategoryId: selectedSubcategory,
        reviewStatuses: guideReviewStatuses,
      }),
    [guideReviewStatuses, query, selectedSubcategory, specialtyId]
  );

  if (!specialty) return null;

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-medium text-teal-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/50"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToDashboard}</span>
        </button>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${specialty.accentClass}`}
            >
              <ClinicalIcon name={specialty.icon} className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold text-[#0F2942] sm:text-2xl dark:text-white">
                  {specialty.title[lang]}
                </h2>
                <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                  {specialtySubcategories.length} {t.subcategoriesCount}
                </span>
              </div>
              {lang === 'fa' && settings.showEnglishTerminology && (
                <p
                  dir="ltr"
                  className="mt-0.5 text-right text-sm font-medium text-teal-700 dark:text-teal-300"
                >
                  {specialty.title.en}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {specialty.description[lang]}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={t.searchInSpecialty}
              ariaLabel={t.searchInSpecialty}
            />
          </div>

          {specialtySubcategories.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.subcategoriesHeading}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSubcategory('all')}
                  aria-pressed={selectedSubcategory === 'all'}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    selectedSubcategory === 'all'
                      ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {t.allSubcategories}
                </button>
                {specialtySubcategories.map((sub) => {
                  const active = selectedSubcategory === sub.id;
                  const count = guideCountsBySubcategory.get(sub.id) ?? 0;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSelectedSubcategory(sub.id)}
                      aria-pressed={active}
                      className={`min-h-[38px] rounded-xl px-3 py-1.5 text-start text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                        active
                          ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span>{sub.title[lang]}</span>
                      {lang === 'fa' && settings.showEnglishTerminology && (
                        <span className="ms-1.5 opacity-75">({sub.title.en})</span>
                      )}
                      {count > 1 && <span className="ms-1 tabular-nums opacity-75">· {count}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {guides.length === 0 ? (
        <EmptyState
          icon={specialty.icon}
          title={t.noResultsTitle}
          description={t.noResultsDesc}
          actionLabel={t.clearFilters}
          onAction={() => {
            setQuery('');
            setSelectedSubcategory('all');
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              specialty={specialty}
              subcategory={subcategoryMap.get(guide.subcategoryId)}
              language={lang}
              showEnglishTerminology={settings.showEnglishTerminology}
              isFavorite={favorites.includes(guide.id)}
              isRecent={recentGuides.includes(guide.id)}
              progressMap={checklistProgress}
              reviewStatuses={guideReviewStatuses}
              t={t}
              onOpen={onOpenGuide}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
