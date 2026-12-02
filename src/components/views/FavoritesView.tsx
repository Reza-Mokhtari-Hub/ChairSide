import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CheckSquare,
  FlaskConical,
  Wrench,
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
} from '../../types/clinical';
import {
  calculateChecklistProgress,
  getGuideChecklistSections,
  getGuidesByIds,
} from '../../utils/clinicalLogic';
import { parseGuideSectionChecklistRef } from '../../utils/searchEngine';
import { EmptyState } from '../common/EmptyState';
import { GuideCard } from '../common/GuideCard';
import { LinearProgress } from '../common/ProgressIndicator';

type FavoriteTab = 'all' | 'guides' | 'checklists' | 'materials' | 'instruments';

interface FavoritesViewProps {
  settings: AppSettings;
  favorites: string[];
  favoriteChecklists: string[];
  favoriteMaterials: string[];
  favoriteInstruments: string[];
  recentGuides: string[];
  checklistProgress: ChecklistProgressMap;
  guideReviewStatuses: GuideReviewStatusMap;
  t: Translations;
  onOpenGuide: (guideId: string) => void;
  onNavigateRoute: (route: NavRoute) => void;
  onOpenMaterialDetail: (materialId: string) => void;
  onOpenInstrumentDetail: (instrumentId: string) => void;
  onToggleFavorite: (guideId: string) => void;
  onToggleFavoriteChecklist: (refId: string) => void;
  onToggleFavoriteMaterial: (materialId: string) => void;
  onToggleFavoriteInstrument: (instrumentId: string) => void;
  onBrowseGuides: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  settings,
  favorites,
  favoriteChecklists,
  favoriteMaterials,
  favoriteInstruments,
  recentGuides,
  checklistProgress,
  guideReviewStatuses,
  t,
  onOpenGuide,
  onNavigateRoute,
  onOpenMaterialDetail,
  onOpenInstrumentDetail,
  onToggleFavorite,
  onToggleFavoriteChecklist,
  onToggleFavoriteMaterial,
  onToggleFavoriteInstrument,
  onBrowseGuides,
}) => {
  const [activeTab, setActiveTab] = useState<FavoriteTab>('all');
  const lang = settings.language;

  const specialtyMap = useMemo(() => new Map(SPECIALTIES.map((s) => [s.id, s])), []);
  const subcategoryMap = useMemo(() => new Map(SUBCATEGORIES.map((s) => [s.id, s])), []);
  const guideMap = useMemo(() => new Map(CLINICAL_GUIDES.map((g) => [g.id, g])), []);

  const favoriteGuides = useMemo(
    () => getGuidesByIds(CLINICAL_GUIDES, favorites),
    [favorites]
  );

  const savedChecklistItems = useMemo(() => {
    const standaloneMap = new Map(STANDALONE_CHECKLISTS.map((c) => [c.id, c]));
    return favoriteChecklists
      .map((refId) => {
        const parsed = parseGuideSectionChecklistRef(refId);
        if (parsed) {
          const guide = guideMap.get(parsed.guideId);
          if (!guide) return null;
          const section = getGuideChecklistSections(guide).find((s) => s.id === parsed.sectionId);
          if (!section) return null;
          const stats = calculateChecklistProgress(
            section.items,
            checklistProgress[guide.id] ?? []
          );
          return {
            refId,
            kind: 'guide-section' as const,
            title: section.title[lang],
            subtitle: guide.title[lang],
            stats,
            guideId: guide.id,
          };
        }
        const standalone = standaloneMap.get(refId);
        if (!standalone) return null;
        const stats = calculateChecklistProgress(
          standalone.items,
          checklistProgress[standalone.id] ?? []
        );
        return {
          refId,
          kind: 'standalone' as const,
          title: standalone.title[lang],
          subtitle: specialtyMap.get(standalone.specialtyId)?.title[lang] ?? '',
          stats,
          checklistId: standalone.id,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  }, [checklistProgress, favoriteChecklists, guideMap, lang, specialtyMap]);

  const savedMaterials = useMemo(() => {
    const map = new Map(DENTAL_MATERIALS.map((m) => [m.id, m]));
    return favoriteMaterials
      .map((id) => map.get(id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
  }, [favoriteMaterials]);

  const savedInstruments = useMemo(() => {
    const map = new Map(DENTAL_INSTRUMENTS.map((i) => [i.id, i]));
    return favoriteInstruments
      .map((id) => map.get(id))
      .filter((i): i is NonNullable<typeof i> => Boolean(i));
  }, [favoriteInstruments]);

  const totalSaved =
    favoriteGuides.length +
    savedChecklistItems.length +
    savedMaterials.length +
    savedInstruments.length;

  if (totalSaved === 0) {
    return (
      <EmptyState
        icon="Stethoscope"
        title={t.emptyFavoritesTitle}
        description={t.emptyFavoritesDesc}
        actionLabel={t.browseGuides}
        onAction={onBrowseGuides}
      />
    );
  }

  const tabs: Array<{ key: FavoriteTab; label: string; count: number }> = [
    { key: 'all', label: t.favoriteTabs.all, count: totalSaved },
    { key: 'guides', label: t.favoriteTabs.guides, count: favoriteGuides.length },
    { key: 'checklists', label: t.favoriteTabs.checklists, count: savedChecklistItems.length },
    { key: 'materials', label: t.favoriteTabs.materials, count: savedMaterials.length },
    { key: 'instruments', label: t.favoriteTabs.instruments, count: savedInstruments.length },
  ];

  const showGuides = (activeTab === 'all' || activeTab === 'guides') && favoriteGuides.length > 0;
  const showChecklists =
    (activeTab === 'all' || activeTab === 'checklists') && savedChecklistItems.length > 0;
  const showMaterials =
    (activeTab === 'all' || activeTab === 'materials') && savedMaterials.length > 0;
  const showInstruments =
    (activeTab === 'all' || activeTab === 'instruments') && savedInstruments.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200/90 bg-white p-3.5 dark:border-slate-800 dark:bg-[#101D2E]">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              aria-pressed={active}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <span>{tab.label}</span>
              <span className="tabular-nums opacity-80">({tab.count})</span>
            </button>
          );
        })}
      </div>

      {showGuides && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.favoriteTabs.guides} ({favoriteGuides.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {favoriteGuides.map((guide) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                specialty={specialtyMap.get(guide.specialtyId)}
                subcategory={subcategoryMap.get(guide.subcategoryId)}
                language={lang}
                showEnglishTerminology={settings.showEnglishTerminology}
                isFavorite
                isRecent={recentGuides.includes(guide.id)}
                progressMap={checklistProgress}
                reviewStatuses={guideReviewStatuses}
                t={t}
                onOpen={onOpenGuide}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {showChecklists && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <CheckSquare className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>
              {t.favoriteTabs.checklists} ({savedChecklistItems.length})
            </span>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {savedChecklistItems.map((item) => (
              <article
                key={item.refId}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
                        {item.subtitle}
                      </div>
                      <h3 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteChecklist(item.refId)}
                      aria-label={t.removeChecklistBookmark}
                      className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300"
                    >
                      <Bookmark className="h-4 w-4 fill-current" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3">
                    <LinearProgress
                      percentage={item.stats.percentage}
                      label={`${item.stats.completed}/${item.stats.total} ${t.steps}`}
                      compact
                    />
                  </div>
                </div>

                <div className="mt-3 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      item.kind === 'guide-section'
                        ? onOpenGuide(item.guideId)
                        : onNavigateRoute('checklists')
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
                  >
                    <span>
                      {item.kind === 'guide-section' ? t.openChecklistSection : t.tools.openChecklist}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {showMaterials && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <FlaskConical className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>
              {t.favoriteTabs.materials} ({savedMaterials.length})
            </span>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {savedMaterials.map((mat) => (
              <article
                key={mat.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
                        {t.materialCategories[mat.category]}
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-[#0F2942] dark:text-white">
                        {mat.name[lang]}
                      </h3>
                      {lang === 'fa' && settings.showEnglishTerminology && (
                        <p dir="ltr" className="rtl:text-right ltr:text-left text-xs text-slate-500 dark:text-slate-400">
                          {mat.englishName}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteMaterial(mat.id)}
                      aria-label={t.removeMaterialBookmark}
                      className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300"
                    >
                      <Bookmark className="h-4 w-4 fill-current" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {mat.indications[lang]}
                  </p>
                </div>

                <div className="mt-3 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onOpenMaterialDetail(mat.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
                  >
                    <span>{t.materialLabels.viewDetails}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {showInstruments && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <Wrench className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>
              {t.favoriteTabs.instruments} ({savedInstruments.length})
            </span>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {savedInstruments.map((inst) => (
              <article
                key={inst.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
                        {t.instrumentCategories[inst.category]}
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-[#0F2942] dark:text-white">
                        {inst.name[lang]}
                      </h3>
                      {lang === 'fa' && settings.showEnglishTerminology && (
                        <p dir="ltr" className="rtl:text-right ltr:text-left text-xs text-slate-500 dark:text-slate-400">
                          {inst.englishName}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteInstrument(inst.id)}
                      aria-label={t.removeInstrumentBookmark}
                      className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300"
                    >
                      <Bookmark className="h-4 w-4 fill-current" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {inst.primaryUse[lang]}
                  </p>
                </div>

                <div className="mt-3 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onOpenInstrumentDetail(inst.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
                  >
                    <span>{t.instrumentLabels.viewDetails}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
