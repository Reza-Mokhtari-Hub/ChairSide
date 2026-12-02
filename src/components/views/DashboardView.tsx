import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  BriefcaseMedical,
  CheckSquare,
  Clock,
  FlaskConical,
  Grid2x2,
  History,
  Sparkles,
  Syringe,
  Timer,
  Wrench,
  X,
} from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import {
  DENTAL_INSTRUMENTS,
  DENTAL_MATERIALS,
  STANDALONE_CHECKLISTS,
} from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { SUBCATEGORIES } from '../../data/subcategories';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistProgressMap,
  GuideReviewStatusMap,
  NavRoute,
  SpecialtyId,
} from '../../types/clinical';
import {
  AnestheticAgent,
  calculateChecklistProgress,
  calculateMaxAnestheticDose,
  getGuidesByIds,
} from '../../utils/clinicalLogic';
import {
  executeGlobalSearch,
  getSearchSuggestions,
  SearchResultCategory,
} from '../../utils/searchEngine';
import { GuideCard } from '../common/GuideCard';
import { Modal } from '../common/Modal';
import { OfflineIndicator } from '../common/OfflineIndicator';
import { LinearProgress } from '../common/ProgressIndicator';
import { SearchBar } from '../common/SearchBar';
import { SpecialtyCard } from '../common/SpecialtyCard';

interface DashboardViewProps {
  settings: AppSettings;
  favorites: string[];
  favoriteChecklists: string[];
  favoriteMaterials: string[];
  favoriteInstruments: string[];
  recentGuides: string[];
  recentChecklists: string[];
  searchHistory: string[];
  checklistProgress: ChecklistProgressMap;
  guideReviewStatuses: GuideReviewStatusMap;
  t: Translations;
  onSelectSpecialty: (id: SpecialtyId) => void;
  onOpenGuide: (guideId: string) => void;
  onToggleFavorite: (guideId: string) => void;
  onToggleFavoriteChecklist: (refId: string) => void;
  onToggleFavoriteMaterial: (materialId: string) => void;
  onToggleFavoriteInstrument: (instrumentId: string) => void;
  onAddSearchHistory: (query: string) => void;
  onRemoveSearchHistoryItem: (query: string) => void;
  onClearSearchHistory: () => void;
  onNavigateRoute: (route: NavRoute) => void;
  onOpenMaterialDetail?: (materialId: string) => void;
  onOpenInstrumentDetail?: (instrumentId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  favorites,
  favoriteChecklists,
  favoriteMaterials,
  favoriteInstruments,
  recentGuides,
  recentChecklists,
  searchHistory,
  checklistProgress,
  guideReviewStatuses,
  t,
  onSelectSpecialty,
  onOpenGuide,
  onToggleFavorite,
  onToggleFavoriteChecklist,
  onToggleFavoriteMaterial,
  onToggleFavoriteInstrument,
  onAddSearchHistory,
  onRemoveSearchHistoryItem,
  onClearSearchHistory,
  onNavigateRoute,
  onOpenMaterialDetail,
  onOpenInstrumentDetail,
}) => {
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchResultCategory>('all');
  const [searchSpecialty, setSearchSpecialty] = useState<SpecialtyId | 'all'>('all');
  const [searchFavoritesOnly, setSearchFavoritesOnly] = useState(false);
  const [activeToolModal, setActiveToolModal] = useState<'anesthesia' | null>(null);

  // Anesthesia Calculator State
  const [weightKg, setWeightKg] = useState<string>('70');
  const [agent, setAgent] = useState<AnestheticAgent>('lidocaine_2_epi');

  const lang = settings.language;
  const specialtyMap = useMemo(
    () => new Map(SPECIALTIES.map((s) => [s.id, s])),
    []
  );
  const subcategoryMap = useMemo(
    () => new Map(SUBCATEGORIES.map((s) => [s.id, s])),
    []
  );

  const guideCountsBySpecialty = useMemo(() => {
    const counts = new Map<SpecialtyId, number>();
    for (const g of CLINICAL_GUIDES) {
      counts.set(g.specialtyId, (counts.get(g.specialtyId) ?? 0) + 1);
    }
    return counts;
  }, []);

  const subcategoryCountsBySpecialty = useMemo(() => {
    const counts = new Map<SpecialtyId, number>();
    for (const sub of SUBCATEGORIES) {
      counts.set(sub.specialtyId, (counts.get(sub.specialtyId) ?? 0) + 1);
    }
    return counts;
  }, []);

  const recentGuideItems = useMemo(
    () => getGuidesByIds(CLINICAL_GUIDES, recentGuides).slice(0, 15),
    [recentGuides]
  );

  const favoriteGuideItems = useMemo(
    () => getGuidesByIds(CLINICAL_GUIDES, favorites).slice(0, 6),
    [favorites]
  );

  const recentChecklistItems = useMemo(() => {
    const map = new Map(STANDALONE_CHECKLISTS.map((c) => [c.id, c]));
    return recentChecklists
      .map((id) => map.get(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .slice(0, 4);
  }, [recentChecklists]);

  const hasActiveSearch =
    globalQuery.trim().length > 0 ||
    searchSpecialty !== 'all' ||
    searchFavoritesOnly ||
    searchCategory !== 'all';

  const searchResults = useMemo(() => {
    if (!hasActiveSearch) {
      return {
        guides: [],
        checklists: [],
        materials: [],
        instruments: [],
        totalCount: 0,
      };
    }
    return executeGlobalSearch(
      globalQuery,
      {
        guides: CLINICAL_GUIDES,
        specialties: SPECIALTIES,
        subcategories: SUBCATEGORIES,
        standaloneChecklists: STANDALONE_CHECKLISTS,
        materials: DENTAL_MATERIALS,
        instruments: DENTAL_INSTRUMENTS,
      },
      {
        category: 'all',
        specialtyId: searchSpecialty,
        favoritesOnly: searchFavoritesOnly,
        favoriteGuideIds: favorites,
        favoriteChecklistRefs: favoriteChecklists,
        favoriteMaterialIds: favoriteMaterials,
        favoriteInstrumentIds: favoriteInstruments,
      }
    );
  }, [
    favoriteChecklists,
    favoriteInstruments,
    favoriteMaterials,
    favorites,
    globalQuery,
    hasActiveSearch,
    searchFavoritesOnly,
    searchSpecialty,
  ]);

  const suggestions = useMemo(
    () =>
      getSearchSuggestions(globalQuery, lang, {
        guides: CLINICAL_GUIDES,
        specialties: SPECIALTIES,
        materials: DENTAL_MATERIALS,
        instruments: DENTAL_INSTRUMENTS,
      }),
    [globalQuery, lang]
  );

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalQuery.trim().length >= 2) {
      onAddSearchHistory(globalQuery);
    }
  };

  const applySuggestionOrHistory = (term: string) => {
    setGlobalQuery(term);
    onAddSearchHistory(term);
  };

  const resetSearchState = () => {
    setGlobalQuery('');
    setSearchCategory('all');
    setSearchSpecialty('all');
    setSearchFavoritesOnly(false);
  };

  const showGuides =
    (searchCategory === 'all' || searchCategory === 'guides') && searchResults.guides.length > 0;
  const showChecklists =
    (searchCategory === 'all' || searchCategory === 'checklists') &&
    searchResults.checklists.length > 0;
  const showMaterials =
    (searchCategory === 'all' || searchCategory === 'materials') &&
    searchResults.materials.length > 0;
  const showInstruments =
    (searchCategory === 'all' || searchCategory === 'instruments') &&
    searchResults.instruments.length > 0;

  const doseResult = calculateMaxAnestheticDose(Number(weightKg) || 0, agent);

  return (
    <div className="space-y-8">
      {/* Welcome & Global Search Section */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl dark:text-white">
              {t.welcomeTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.welcomeSubtitle}
            </p>
          </div>
          <div className="shrink-0">
            <OfflineIndicator
              onlineLabel={t.offlineReady}
              offlineLabel={t.offlineMode}
              statuses={t.offlineStatuses}
            />
          </div>
        </div>

        <form onSubmit={handleSubmitSearch} className="mt-5 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="min-w-0 flex-1">
              <SearchBar
                value={globalQuery}
                onChange={setGlobalQuery}
                placeholder={t.searchPlaceholder}
                ariaLabel={t.searchPlaceholder}
                clearLabel={t.searchUI.clearSearch}
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] shrink-0 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              {t.searchUI.saveSearch}
            </button>
          </div>

          {/* Global Search Filters: Specialty + Favorites-Only + Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={t.searchUI.allSpecialties}
              value={searchSpecialty}
              onChange={(e) => setSearchSpecialty(e.target.value as SpecialtyId | 'all')}
              className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="all">{t.searchUI.allSpecialties}</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.title[lang]}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSearchFavoritesOnly((prev) => !prev)}
              aria-pressed={searchFavoritesOnly}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors ${
                searchFavoritesOnly
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${searchFavoritesOnly ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{t.searchUI.favoritesOnly}</span>
            </button>

            {hasActiveSearch && (
              <button
                type="button"
                onClick={resetSearchState}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.clearFilters}</span>
              </button>
            )}
          </div>

          {/* Recent Searches & Suggestions */}
          <div className="space-y-2 pt-1">
            {searchHistory.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <History className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.searchUI.recentSearchesLabel}:</span>
                </span>
                {searchHistory.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => applySuggestionOrHistory(item)}
                      className="min-h-[30px] px-2.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {item}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveSearchHistoryItem(item)}
                      aria-label={`${t.close}: ${item}`}
                      className="flex min-h-[30px] min-w-[26px] items-center justify-center border-s border-slate-200 text-slate-400 hover:text-rose-600 dark:border-slate-700"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={onClearSearchHistory}
                  className="px-2 text-[11px] font-medium text-slate-500 underline hover:text-rose-600 dark:text-slate-400"
                >
                  {t.searchUI.clearHistory}
                </button>
              </div>
            )}

            {suggestions.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 dark:text-teal-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.searchUI.suggestionsLabel}:</span>
                </span>
                {suggestions.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => applySuggestionOrHistory(sug)}
                    className="min-h-[30px] rounded-lg border border-teal-200/80 bg-teal-50/70 px-2.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-900/60"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}
          </div>
        </form>

        {/* Global Search Results Panel */}
        {hasActiveSearch && (
          <div className="mt-5 space-y-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { key: 'all', label: t.searchUI.categoryAll, count: searchResults.totalCount },
                  {
                    key: 'guides',
                    label: t.searchUI.categoryGuides,
                    count: searchResults.guides.length,
                  },
                  {
                    key: 'checklists',
                    label: t.searchUI.categoryChecklists,
                    count: searchResults.checklists.length,
                  },
                  {
                    key: 'materials',
                    label: t.searchUI.categoryMaterials,
                    count: searchResults.materials.length,
                  },
                  {
                    key: 'instruments',
                    label: t.searchUI.categoryInstruments,
                    count: searchResults.instruments.length,
                  },
                ] as const
              ).map((cat) => {
                const active = searchCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSearchCategory(cat.key)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="tabular-nums opacity-80">({cat.count})</span>
                  </button>
                );
              })}
            </div>

            {!showGuides && !showChecklists && !showMaterials && !showInstruments ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.noResultsTitle}</p>
            ) : (
              <div className="space-y-5">
                {showGuides && (
                  <div>
                    <h3 className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.searchUI.categoryGuides} ({searchResults.guides.length})
                    </h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      {searchResults.guides.slice(0, 6).map((guide) => (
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
                          onOpen={(id) => {
                            if (globalQuery.trim().length >= 2) {
                              onAddSearchHistory(globalQuery);
                            }
                            onOpenGuide(id);
                          }}
                          onToggleFavorite={onToggleFavorite}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {showChecklists && (
                  <div>
                    <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.searchUI.categoryChecklists} ({searchResults.checklists.length})
                      </span>
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {searchResults.checklists.slice(0, 6).map((chkRef) => {
                        const isSaved = favoriteChecklists.includes(chkRef.refId);
                        return (
                          <div
                            key={chkRef.refId}
                            className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (globalQuery.trim().length >= 2) {
                                  onAddSearchHistory(globalQuery);
                                }
                                if (chkRef.kind === 'guide-section' && chkRef.guideId) {
                                  onOpenGuide(chkRef.guideId);
                                } else {
                                  onNavigateRoute('checklists');
                                }
                              }}
                              className="min-w-0 flex-1 text-start"
                            >
                              <div className="truncate text-sm font-semibold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-300">
                                {chkRef.title[lang]}
                              </div>
                              <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                                {chkRef.subtitle[lang]} · {chkRef.itemCount} {t.steps}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleFavoriteChecklist(chkRef.refId)}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved ? t.removeChecklistBookmark : t.bookmarkChecklist
                              }
                              className={`flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg ${
                                isSaved
                                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              <Bookmark
                                className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {showMaterials && (
                  <div>
                    <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.searchUI.categoryMaterials} ({searchResults.materials.length})
                      </span>
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {searchResults.materials.slice(0, 6).map((mat) => {
                        const isSaved = favoriteMaterials.includes(mat.id);
                        return (
                          <div
                            key={mat.id}
                            className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onOpenMaterialDetail
                                  ? onOpenMaterialDetail(mat.id)
                                  : onNavigateRoute('materials')
                              }
                              className="min-w-0 flex-1 text-start"
                            >
                              <div className="truncate text-sm font-semibold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-300">
                                {mat.name[lang]}
                              </div>
                              <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                                {mat.indications[lang]}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleFavoriteMaterial(mat.id)}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved ? t.removeMaterialBookmark : t.bookmarkMaterial
                              }
                              className={`flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg ${
                                isSaved
                                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              <Bookmark
                                className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {showInstruments && (
                  <div>
                    <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.searchUI.categoryInstruments} ({searchResults.instruments.length})
                      </span>
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {searchResults.instruments.slice(0, 6).map((inst) => {
                        const isSaved = favoriteInstruments.includes(inst.id);
                        return (
                          <div
                            key={inst.id}
                            className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onOpenInstrumentDetail
                                  ? onOpenInstrumentDetail(inst.id)
                                  : onNavigateRoute('instruments')
                              }
                              className="min-w-0 flex-1 text-start"
                            >
                              <div className="truncate text-sm font-semibold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-300">
                                {inst.name[lang]}
                              </div>
                              <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                                {inst.primaryUse[lang]}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleFavoriteInstrument(inst.id)}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved ? t.removeInstrumentBookmark : t.bookmarkInstrument
                              }
                              className={`flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg ${
                                isSaved
                                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              <Bookmark
                                className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Quick Access Chairside Tools */}
      <section aria-labelledby="quick-tools-heading">
        <h2
          id="quick-tools-heading"
          className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100"
        >
          {t.quickTools}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <button
            type="button"
            onClick={() => setActiveToolModal('anesthesia')}
            className="flex min-h-[76px] items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-teal-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Syringe className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.tools.anesthesiaTitle}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.tools.anesthesiaDesc}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateRoute('timers')}
            className="flex min-h-[76px] items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-teal-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
              <Timer className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.tools.timerTitle}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.tools.timerDesc}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateRoute('quick-cards')}
            className="flex min-h-[76px] items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-teal-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Grid2x2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.tools.quickCardsTitle}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.tools.quickCardsDesc}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateRoute('workspace')}
            className="flex min-h-[76px] items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-teal-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <BriefcaseMedical className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.tools.workspaceTitle}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.tools.workspaceDesc}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenGuide('general-medical-emergency')}
            className="flex min-h-[76px] items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 text-start transition-colors hover:border-rose-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-800 dark:bg-[#101D2E]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.tools.emergencyTitle}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.tools.emergencyDesc}
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Recent & Favorites Activity Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recently Opened Guides (last 10+ guides tracked locally) */}
        <section className="min-w-0 space-y-3" aria-labelledby="recent-guides-heading">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="recent-guides-heading"
              className="flex min-w-0 items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              <Clock className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span className="truncate">{t.recentGuides}</span>
              {recentGuideItems.length > 0 && (
                <span className="shrink-0 text-xs font-medium tabular-nums text-slate-400">
                  ({recentGuideItems.length})
                </span>
              )}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateRoute('guides')}
              className="shrink-0 text-xs font-medium text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.allGuides}
            </button>
          </div>

          {recentGuideItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
              {t.emptyRecentGuides}
            </div>
          ) : (
            <div className="max-h-[420px] space-y-2.5 overflow-y-auto pe-1">
              {recentGuideItems.map((guide) => {
                const spec = specialtyMap.get(guide.specialtyId);
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onOpenGuide(guide.id)}
                    className="flex min-h-[58px] w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800 dark:bg-[#101D2E]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {guide.title[lang]}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {spec?.title[lang]} · {guide.estimatedMinutes} {t.minutes}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Favorite Guides */}
        <section className="min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex min-w-0 items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
              <Bookmark className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span className="truncate">{t.favoriteGuides}</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigateRoute('favorites')}
              className="shrink-0 text-xs font-medium text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.nav.favorites}
            </button>
          </div>

          {favoriteGuideItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
              {t.emptyFavoritesDesc}
            </div>
          ) : (
            <div className="space-y-2.5">
              {favoriteGuideItems.slice(0, 4).map((guide) => {
                const spec = specialtyMap.get(guide.specialtyId);
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => onOpenGuide(guide.id)}
                    className="flex min-h-[60px] w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800 dark:bg-[#101D2E]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {guide.title[lang]}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {spec?.title[lang]} · {t.difficulty[guide.difficulty]}
                      </div>
                    </div>
                    <Bookmark
                      className="h-4 w-4 shrink-0 fill-teal-600 text-teal-600 dark:fill-teal-400 dark:text-teal-400"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Recently Used Checklists */}
        <section className="min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex min-w-0 items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
              <CheckSquare className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span className="truncate">{t.recentChecklists}</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigateRoute('checklists')}
              className="shrink-0 text-xs font-medium text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.nav.checklists}
            </button>
          </div>

          {recentChecklistItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
              {t.emptyRecentChecklists}
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentChecklistItems.map((chk) => {
                const stats = calculateChecklistProgress(
                  chk.items,
                  checklistProgress[chk.id] ?? []
                );
                return (
                  <button
                    key={chk.id}
                    type="button"
                    onClick={() => onNavigateRoute('checklists')}
                    className="w-full min-w-0 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800 dark:bg-[#101D2E]"
                  >
                    <div className="mb-2 flex min-w-0 items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {chk.title[lang]}
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                        {stats.completed}/{stats.total}
                      </span>
                    </div>
                    <LinearProgress percentage={stats.percentage} compact />
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Dental Specialties Grid (All 12) */}
      <section aria-labelledby="specialties-grid-heading">
        <div className="mb-4">
          <h2
            id="specialties-grid-heading"
            className="text-lg font-bold text-[#0F2942] dark:text-white"
          >
            {t.specialtiesHeading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.specialtiesSubheading}
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SPECIALTIES.map((specialty) => (
            <SpecialtyCard
              key={specialty.id}
              specialty={specialty}
              guideCount={guideCountsBySpecialty.get(specialty.id) ?? 0}
              subcategoryCount={subcategoryCountsBySpecialty.get(specialty.id) ?? 0}
              language={lang}
              showEnglishTerminology={settings.showEnglishTerminology}
              guidesCountLabel={t.guidesCount}
              subcategoriesCountLabel={t.subcategoriesCount}
              onSelect={onSelectSpecialty}
            />
          ))}
        </div>
      </section>

      {/* Local Anesthetic Dose Calculator Modal */}
      <Modal
        open={activeToolModal === 'anesthesia'}
        title={t.tools.anesthesiaTitle}
        closeLabel={t.close}
        onClose={() => setActiveToolModal(null)}
      >
        <div className="space-y-4">
          <div>
            <label
              htmlFor="patient-weight-input"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.tools.weightKg}
            </label>
            <input
              id="patient-weight-input"
              type="number"
              min={5}
              max={200}
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm tabular-nums text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="anesthetic-agent-select"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.tools.anestheticAgent}
            </label>
            <select
              id="anesthetic-agent-select"
              value={agent}
              onChange={(e) => setAgent(e.target.value as AnestheticAgent)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="lidocaine_2_epi">Lidocaine 2% + Epinephrine 1:100k (7 mg/kg)</option>
              <option value="articaine_4_epi">Articaine 4% + Epinephrine 1:100k (7 mg/kg)</option>
              <option value="mepivacaine_3_plain">Mepivacaine 3% Plain (6.6 mg/kg)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.tools.maxDoseResult}
              </div>
              <div className="mt-1 text-xl font-bold tabular-nums text-[#0F2942] dark:text-white">
                {doseResult.maxMg} mg
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.tools.maxCartridges}
              </div>
              <div className="mt-1 text-xl font-bold tabular-nums text-teal-700 dark:text-teal-300">
                {doseResult.maxCartridges}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
