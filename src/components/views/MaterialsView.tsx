import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Info,
  NotebookPen,
  Package,
} from 'lucide-react';
import { DENTAL_MATERIALS } from '../../data/materialsAndInstruments';
import { Translations } from '../../i18n/translations';
import { AppSettings, DentalMaterial } from '../../types/clinical';
import { matchesNormalizedQuery } from '../../utils/searchEngine';
import { EmptyState } from '../common/EmptyState';
import { SearchBar } from '../common/SearchBar';

interface MaterialsViewProps {
  settings: AppSettings;
  favoriteMaterials: string[];
  initialSelectedMaterialId?: string | null;
  t: Translations;
  onToggleFavoriteMaterial: (materialId: string) => void;
  onCreateNoteForMaterial: (materialId: string) => void;
  onRecordMaterialAccess?: (materialId: string) => void;
  onClearInitialSelection?: () => void;
}

type MaterialCategoryFilter = 'all' | DentalMaterial['category'];

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  settings,
  favoriteMaterials,
  initialSelectedMaterialId,
  t,
  onToggleFavoriteMaterial,
  onCreateNoteForMaterial,
  onRecordMaterialAccess,
  onClearInitialSelection,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<MaterialCategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedMaterialId ?? null);

  const lang = settings.language;
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;

  useEffect(() => {
    if (initialSelectedMaterialId) {
      setSelectedId(initialSelectedMaterialId);
      onRecordMaterialAccess?.(initialSelectedMaterialId);
      onClearInitialSelection?.();
    }
  }, [initialSelectedMaterialId, onClearInitialSelection, onRecordMaterialAccess]);

  const categories: MaterialCategoryFilter[] = [
    'all',
    'restorative',
    'adhesive',
    'endodontic',
    'impression',
    'cement',
    'preventive',
  ];

  const filtered = useMemo(() => {
    return DENTAL_MATERIALS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!query.trim()) return true;
      const haystack = [
        item.name.fa,
        item.name.en,
        item.englishName,
        item.composition.fa,
        item.composition.en,
        item.indications.fa,
        item.indications.en,
        item.commonApplications.fa,
        item.commonApplications.en,
        item.handlingNotes.fa,
        item.handlingNotes.en,
        item.storageRequirements.fa,
        item.storageRequirements.en,
        ...item.advantages.map((a) => `${a.fa} ${a.en}`),
        ...item.limitations.map((l) => `${l.fa} ${l.en}`),
      ].join(' ');
      return matchesNormalizedQuery(haystack, query);
    });
  }, [category, query]);

  const selectedMaterial = useMemo(
    () => (selectedId ? DENTAL_MATERIALS.find((m) => m.id === selectedId) ?? null : null),
    [selectedId]
  );

  const openMaterialDetail = (materialId: string) => {
    setSelectedId(materialId);
    onRecordMaterialAccess?.(materialId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (selectedMaterial) {
    const isBookmarked = favoriteMaterials.includes(selectedMaterial.id);
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-950/50"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t.materialLabels.backToList}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCreateNoteForMaterial(selectedMaterial.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:border-slate-700 dark:bg-[#101D2E] dark:text-teal-300"
            >
              <NotebookPen className="h-4 w-4" aria-hidden="true" />
              <span>{t.addNoteForItem}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavoriteMaterial(selectedMaterial.id)}
              aria-pressed={isBookmarked}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-teal-500/40 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#101D2E] dark:text-slate-200'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>
                {isBookmarked ? t.removeMaterialBookmark : t.bookmarkMaterial}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          <p className="font-medium">{t.materialLabels.genericIfuNotice}</p>
        </div>

        <article className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#101D2E]">
          <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
            <span className="inline-block rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
              {t.materialCategories[selectedMaterial.category]}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0F2942] dark:text-white">
              {selectedMaterial.name[lang]}
            </h2>
            {settings.showEnglishTerminology && (
              <p dir="ltr" className="mt-1 rtl:text-right ltr:text-left text-sm font-medium text-teal-700 dark:text-teal-300">
                {selectedMaterial.englishName}
              </p>
            )}
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="text-xs font-bold text-[#0F2942] dark:text-teal-300">
                {t.materialLabels.composition}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.composition[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="text-xs font-bold text-[#0F2942] dark:text-teal-300">
                {t.materialLabels.commonApplications}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.commonApplications[lang]}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/15">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.materialLabels.advantages}</span>
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <span>{adv[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/15">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.materialLabels.limitations}</span>
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.limitations.map((lim, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" />
                    <span>{lim[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="text-xs font-bold text-[#0F2942] dark:text-teal-300">
                {t.materialLabels.settingTime}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.settingTime[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#0F2942] dark:text-teal-300">
                <Package className="h-4 w-4" aria-hidden="true" />
                <span>{t.materialLabels.storageRequirements}</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedMaterial.storageRequirements[lang]}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-900/60">
            <h3 className="text-xs font-bold text-teal-800 dark:text-teal-300">
              {t.materialLabels.handlingNotes}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {selectedMaterial.handlingNotes[lang]}
            </p>
          </div>

          <div className="grid gap-4 border-t border-slate-100 pt-4 md:grid-cols-2 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t.materialLabels.manufacturerReference}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {selectedMaterial.manufacturerReference[lang]}
              </p>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <FileText className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.materialLabels.productDocumentation}</span>
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {selectedMaterial.productDocumentation[lang]}
              </p>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={t.searchMaterials}
          ariaLabel={t.searchMaterials}
          clearLabel={t.searchUI.clearSearch}
        />

        <div className="mt-4 flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t.materialCategories[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="FlaskConical"
          title={t.noResultsTitle}
          description={t.noResultsDesc}
          actionLabel={t.clearFilters}
          onAction={() => {
            setQuery('');
            setCategory('all');
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((mat) => {
            const isBookmarked = favoriteMaterials.includes(mat.id);
            return (
              <article
                key={mat.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-teal-500/50 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div>
                  <div className="mb-3 flex items-start justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => openMaterialDetail(mat.id)}
                      className="min-w-0 flex-1 rtl:text-right ltr:text-left"
                    >
                      <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
                        {t.materialCategories[mat.category]}
                      </div>
                      <h2 className="mt-0.5 text-base font-bold text-[#0F2942] hover:text-teal-700 dark:text-white dark:hover:text-teal-300">
                        {mat.name[lang]}
                      </h2>
                      {lang === 'fa' && settings.showEnglishTerminology && (
                        <p dir="ltr" className="rtl:text-right ltr:text-left text-xs text-slate-500 dark:text-slate-400">
                          {mat.englishName}
                        </p>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavoriteMaterial(mat.id)}
                      aria-pressed={isBookmarked}
                      aria-label={
                        isBookmarked
                          ? `${t.removeMaterialBookmark}: ${mat.name[lang]}`
                          : `${t.bookmarkMaterial}: ${mat.name[lang]}`
                      }
                      className={`flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                        isBookmarked
                          ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Bookmark
                        className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <dl className="space-y-2 text-xs leading-relaxed">
                    <div>
                      <dt className="font-semibold text-slate-700 dark:text-slate-200">
                        {t.materialLabels.composition}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {mat.composition[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-700 dark:text-slate-200">
                        {t.materialLabels.indications}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {mat.indications[lang]}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-900/60">
                      <dt className="font-semibold text-teal-800 dark:text-teal-300">
                        {t.materialLabels.handlingNotes}
                      </dt>
                      <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                        {mat.handlingNotes[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openMaterialDetail(mat.id)}
                    className="inline-flex min-h-[36px] items-center rounded-lg bg-slate-100 px-3 text-xs font-semibold text-[#0F2942] hover:bg-teal-50 hover:text-teal-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-teal-950/50"
                  >
                    {t.materialLabels.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => onCreateNoteForMaterial(mat.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-950/50"
                  >
                    <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.addNoteForItem}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
