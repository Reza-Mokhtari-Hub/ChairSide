import React, { useMemo, useState } from 'react';
import { BarChart3, Bookmark, CheckCircle2, AlertCircle } from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import { SPECIALTIES } from '../../data/specialties';
import { SUBCATEGORIES } from '../../data/subcategories';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistProgressMap,
  DifficultyLevel,
  GuideReviewStatusMap,
  SpecialtyId,
  VerificationStatus,
} from '../../types/clinical';
import { searchGuides, VALID_REVIEW_STATUSES } from '../../utils/clinicalLogic';
import { generateContentInventoryReport } from '../../utils/contentInventory';
import { EmptyState } from '../common/EmptyState';
import { GuideCard } from '../common/GuideCard';
import { Modal } from '../common/Modal';
import { LinearProgress } from '../common/ProgressIndicator';
import { SearchBar } from '../common/SearchBar';

interface GuidesDirectoryViewProps {
  settings: AppSettings;
  favorites: string[];
  recentGuides: string[];
  checklistProgress: ChecklistProgressMap;
  guideReviewStatuses: GuideReviewStatusMap;
  t: Translations;
  onOpenGuide: (guideId: string) => void;
  onToggleFavorite: (guideId: string) => void;
}

export const GuidesDirectoryView: React.FC<GuidesDirectoryViewProps> = ({
  settings,
  favorites,
  recentGuides,
  checklistProgress,
  guideReviewStatuses,
  t,
  onOpenGuide,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId | 'all'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [selectedVerification, setSelectedVerification] = useState<VerificationStatus | 'all'>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  const lang = settings.language;
  const specialtyMap = useMemo(
    () => new Map(SPECIALTIES.map((s) => [s.id, s])),
    []
  );
  const subcategoryMap = useMemo(
    () => new Map(SUBCATEGORIES.map((s) => [s.id, s])),
    []
  );

  const inventoryReport = useMemo(
    () =>
      auditModalOpen
        ? generateContentInventoryReport(CLINICAL_GUIDES, SPECIALTIES, SUBCATEGORIES)
        : null,
    [auditModalOpen]
  );

  const availableSubcategories = useMemo(
    () =>
      selectedSpecialty === 'all'
        ? SUBCATEGORIES
        : SUBCATEGORIES.filter((sub) => sub.specialtyId === selectedSpecialty),
    [selectedSpecialty]
  );

  const filtered = useMemo(
    () =>
      searchGuides(CLINICAL_GUIDES, query, selectedSpecialty, selectedDifficulty, {
        subcategoryId: selectedSubcategory,
        verificationStatus: selectedVerification,
        reviewStatuses: guideReviewStatuses,
        favoritesOnly,
        favoriteIds: favorites,
      }),
    [
      favorites,
      favoritesOnly,
      guideReviewStatuses,
      query,
      selectedDifficulty,
      selectedSpecialty,
      selectedSubcategory,
      selectedVerification,
    ]
  );

  const handleSpecialtyChange = (nextSpecialty: SpecialtyId | 'all') => {
    setSelectedSpecialty(nextSpecialty);
    setSelectedSubcategory('all');
  };

  const resetAll = () => {
    setQuery('');
    setSelectedSpecialty('all');
    setSelectedSubcategory('all');
    setSelectedDifficulty('all');
    setSelectedVerification('all');
    setFavoritesOnly(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={t.searchPlaceholder}
              ariaLabel={t.searchPlaceholder}
              clearLabel={t.searchUI.clearSearch}
            />
          </div>
          <button
            type="button"
            onClick={() => setAuditModalOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-950/70"
          >
            <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.contentInventory.buttonLabel}</span>
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'basic', 'intermediate', 'advanced'] as const).map((level) => {
              const active = selectedDifficulty === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedDifficulty(level)}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {level === 'all' ? t.filterAll : t.difficulty[level]}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              aria-pressed={favoritesOnly}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                favoritesOnly
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{t.searchUI.favoritesOnly}</span>
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <select
              aria-label={t.specialtiesHeading}
              value={selectedSpecialty}
              onChange={(e) => handleSpecialtyChange(e.target.value as SpecialtyId | 'all')}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="all">{t.filterAll} — {t.specialtiesHeading}</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.title[lang]}
                </option>
              ))}
            </select>

            <select
              aria-label={t.subcategoriesHeading}
              value={selectedSubcategory}
              onChange={(e) => setSelectedSubcategory(e.target.value)}
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="all">{t.allSubcategories}</option>
              {availableSubcategories.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.title[lang]}
                </option>
              ))}
            </select>

            <select
              aria-label={t.verificationFilterAll}
              value={selectedVerification}
              onChange={(e) =>
                setSelectedVerification(e.target.value as VerificationStatus | 'all')
              }
              className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="all">{t.verificationFilterAll}</option>
              {VALID_REVIEW_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {t.verificationStatus[status]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="BookOpen"
          title={t.noResultsTitle}
          description={t.noResultsDesc}
          actionLabel={t.clearFilters}
          onAction={resetAll}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              specialty={specialtyMap.get(guide.specialtyId)}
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

      {/* Content Library Audit Modal */}
      <Modal
        open={auditModalOpen}
        title={t.contentInventory.modalTitle}
        closeLabel={t.close}
        onClose={() => setAuditModalOpen(false)}
      >
        {inventoryReport && (
          <div className="max-h-[70vh] space-y-4 overflow-y-auto pe-1">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.contentInventory.subtitle}
            </p>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.contentInventory.totalGuides}
                </div>
                <div className="mt-0.5 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {inventoryReport.totalGuides}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.contentInventory.avgCompleteness}
                </div>
                <div className="mt-0.5 text-lg font-bold tabular-nums text-teal-700 dark:text-teal-300">
                  {inventoryReport.overallAverageCompleteness}%
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="text-[11px] text-emerald-800 dark:text-emerald-300">
                  {t.contentInventory.fullyPopulated}
                </div>
                <div className="mt-0.5 text-lg font-bold tabular-nums text-emerald-900 dark:text-emerald-200">
                  {inventoryReport.fullyPopulatedGuidesCount}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 dark:border-amber-900/50 dark:bg-amber-950/30">
                <div className="text-[11px] text-amber-800 dark:text-amber-300">
                  {t.contentInventory.needsExpansion}
                </div>
                <div className="mt-0.5 text-lg font-bold tabular-nums text-amber-900 dark:text-amber-200">
                  {inventoryReport.guidesNeedingExpansionCount}
                </div>
              </div>
            </div>

            {/* Per-specialty inventory list */}
            <div className="space-y-3">
              {inventoryReport.specialties.map((spec) => (
                <div
                  key={spec.specialtyId}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {spec.specialtyTitle[lang]}
                    </div>
                    <div className="flex items-center gap-2 text-xs tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">
                        {spec.totalGuides}/{spec.totalSubcategories} {t.guidesCount}
                      </span>
                      <span className="font-bold text-teal-700 dark:text-teal-300">
                        {spec.averageCompleteness}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-2">
                    <LinearProgress percentage={spec.averageCompleteness} compact />
                  </div>

                  {spec.uncoveredSubcategories.length === 0 && spec.incompleteGuides.length === 0 ? (
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.contentInventory.noIssues}</span>
                    </div>
                  ) : (
                    <div className="mt-2.5 space-y-2 text-xs">
                      {spec.uncoveredSubcategories.length > 0 && (
                        <div className="rounded-lg bg-rose-50/70 p-2 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
                          <span className="font-semibold">
                            {t.contentInventory.uncoveredSubcategories}:{' '}
                          </span>
                          {spec.uncoveredSubcategories.map((s) => s.title[lang]).join(' · ')}
                        </div>
                      )}

                      {spec.incompleteGuides.length > 0 && (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 font-medium text-amber-800 dark:text-amber-300">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contentInventory.incompleteGuides}:</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {spec.incompleteGuides.map((issue) => (
                              <button
                                key={issue.guideId}
                                type="button"
                                onClick={() => {
                                  setAuditModalOpen(false);
                                  onOpenGuide(issue.guideId);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/70 px-2 py-1 text-[11px] font-medium text-amber-900 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
                              >
                                <span>{issue.title[lang]}</span>
                                <span className="tabular-nums opacity-75">
                                  ({issue.completenessPercentage}%)
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {spec.recommendedMissingTopics.length > 0 && (
                    <div className="mt-2.5 border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <span className="font-semibold">{t.contentInventory.recommendedTopics}: </span>
                      {spec.recommendedMissingTopics.map((topic) => topic[lang]).join(' · ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

