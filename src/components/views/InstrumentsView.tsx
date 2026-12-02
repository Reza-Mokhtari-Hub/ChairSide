import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  FlaskConical,
  NotebookPen,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { DENTAL_INSTRUMENTS, DENTAL_MATERIALS } from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  DentalInstrument,
  ReferenceEntityType,
  SpecialtyId,
} from '../../types/clinical';
import { matchesNormalizedQuery } from '../../utils/searchEngine';
import { EmptyState } from '../common/EmptyState';
import { InstrumentIllustration } from '../common/InstrumentIllustration';
import { SearchBar } from '../common/SearchBar';

interface InstrumentsViewProps {
  settings: AppSettings;
  favoriteInstruments: string[];
  initialSelectedInstrumentId?: string | null;
  t: Translations;
  onToggleFavoriteInstrument: (instrumentId: string) => void;
  onCreateNoteForInstrument: (instrumentId: string) => void;
  onClearInitialSelection?: () => void;
  onRecordReference?: (type: ReferenceEntityType, id: string) => void;
  onOpenMaterialDetail?: (materialId: string) => void;
}

type InstrumentCategoryFilter = 'all' | DentalInstrument['category'];

export const InstrumentsView: React.FC<InstrumentsViewProps> = ({
  settings,
  favoriteInstruments,
  initialSelectedInstrumentId,
  t,
  onToggleFavoriteInstrument,
  onCreateNoteForInstrument,
  onClearInitialSelection,
  onRecordReference,
  onOpenMaterialDetail,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<InstrumentCategoryFilter>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<SpecialtyId | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedInstrumentId ?? null);

  const lang = settings.language;
  const BackIcon = lang === 'fa' ? ArrowRight : ArrowLeft;
  const specialtyMap = useMemo(() => new Map(SPECIALTIES.map((s) => [s.id, s])), []);

  useEffect(() => {
    if (initialSelectedInstrumentId) {
      setSelectedId(initialSelectedInstrumentId);
      onRecordReference?.('instrument', initialSelectedInstrumentId);
      onClearInitialSelection?.();
    }
  }, [initialSelectedInstrumentId, onClearInitialSelection, onRecordReference]);

  const categories: InstrumentCategoryFilter[] = [
    'all',
    'diagnostic',
    'endodontic',
    'restorative',
    'periodontal',
    'surgical',
    'prosthodontic',
    'orthodontic',
  ];

  const availableSpecialties = useMemo(() => {
    const ids = new Set<SpecialtyId>();
    for (const inst of DENTAL_INSTRUMENTS) {
      ids.add(inst.specialtyId);
      inst.relatedSpecialties?.forEach((rel) => ids.add(rel));
    }
    return SPECIALTIES.filter((s) => ids.has(s.id));
  }, []);

  const filtered = useMemo(() => {
    return DENTAL_INSTRUMENTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (
        specialtyFilter !== 'all' &&
        item.specialtyId !== specialtyFilter &&
        !(item.relatedSpecialties ?? []).includes(specialtyFilter)
      ) {
        return false;
      }
      if (!query.trim()) return true;
      const specTitle = specialtyMap.get(item.specialtyId);
      const haystack = [
        item.name.fa,
        item.name.en,
        item.englishName,
        item.primaryUse.fa,
        item.primaryUse.en,
        item.usageNotes.fa,
        item.usageNotes.en,
        item.sterilization.fa,
        item.sterilization.en,
        item.clinicalTip.fa,
        item.clinicalTip.en,
        specTitle?.title.fa ?? '',
        specTitle?.title.en ?? '',
        ...item.associatedMaterials,
        ...item.tags,
      ].join(' ');
      return matchesNormalizedQuery(haystack, query);
    });
  }, [category, query, specialtyFilter, specialtyMap]);

  const selectedInstrument = useMemo(
    () => (selectedId ? DENTAL_INSTRUMENTS.find((item) => item.id === selectedId) ?? null : null),
    [selectedId]
  );

  const openInstrumentDetail = (instrumentId: string) => {
    setSelectedId(instrumentId);
    onRecordReference?.('instrument', instrumentId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const resolveLinkedMaterialId = (materialLabel: string): string | null => {
    const norm = materialLabel.trim().toLowerCase();
    const match = DENTAL_MATERIALS.find(
      (m) =>
        norm.includes(m.englishName.toLowerCase()) ||
        m.englishName.toLowerCase().includes(norm) ||
        norm.includes(m.name.fa.toLowerCase()) ||
        m.name.en.toLowerCase().includes(norm)
    );
    return match?.id ?? null;
  };

  if (selectedInstrument) {
    const isBookmarked = favoriteInstruments.includes(selectedInstrument.id);
    const primarySpec = specialtyMap.get(selectedInstrument.specialtyId);
    const relatedSpecs = (selectedInstrument.relatedSpecialties ?? [])
      .map((id) => specialtyMap.get(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-950/50"
          >
            <BackIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t.instrumentLabels.backToList}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCreateNoteForInstrument(selectedInstrument.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:border-slate-700 dark:bg-[#101D2E] dark:text-teal-300"
            >
              <NotebookPen className="h-4 w-4" aria-hidden="true" />
              <span>{t.addNoteForItem}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavoriteInstrument(selectedInstrument.id)}
              aria-pressed={isBookmarked}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-teal-500/40 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#101D2E] dark:text-slate-200'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>
                {isBookmarked ? t.removeInstrumentBookmark : t.bookmarkInstrument}
              </span>
            </button>
          </div>
        </div>

        <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="flex flex-col gap-5 border-b border-slate-100 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <InstrumentIllustration
              imageKey={selectedInstrument.imageKey}
              className="h-28 w-44 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
                  {t.instrumentCategories[selectedInstrument.category]}
                </span>
                {primarySpec && (
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {primarySpec.title[lang]}
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-2xl font-bold text-[#0F2942] dark:text-white">
                {selectedInstrument.name[lang]}
              </h2>
              {settings.showEnglishTerminology && (
                <p dir="ltr" className="mt-1 rtl:text-right ltr:text-left text-sm font-medium text-teal-700 dark:text-teal-300">
                  {selectedInstrument.englishName}
                </p>
              )}

              {relatedSpecs.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.instrumentLabels.relatedSpecialty}:
                  </span>
                  {relatedSpecs.map((spec) => (
                    <span
                      key={spec.id}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {spec.title[lang]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="text-xs font-bold text-[#0F2942] dark:text-teal-300">
                {t.instrumentLabels.primaryUse}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedInstrument.primaryUse[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="text-xs font-bold text-[#0F2942] dark:text-teal-300">
                {t.instrumentLabels.usageNotes}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedInstrument.usageNotes[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#0F2942] dark:text-teal-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.instrumentLabels.sterilization}</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedInstrument.sterilization[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 p-4 dark:border-teal-900/50 dark:bg-teal-950/20">
              <h3 className="text-xs font-bold text-teal-900 dark:text-teal-300">
                {t.instrumentLabels.clinicalTip}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {selectedInstrument.clinicalTip[lang]}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <FlaskConical className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.instrumentLabels.associatedMaterials}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedInstrument.associatedMaterials.map((matName) => {
                  const linkedMatId = resolveLinkedMaterialId(matName);
                  return linkedMatId && onOpenMaterialDetail ? (
                    <button
                      key={matName}
                      type="button"
                      onClick={() => onOpenMaterialDetail(linkedMatId)}
                      className="min-h-[32px] rounded-lg border border-teal-300 bg-teal-50 px-2.5 text-xs font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200"
                    >
                      {matName}
                    </button>
                  ) : (
                    <span
                      key={matName}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {matName}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Tag className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.instrumentLabels.tags}</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedInstrument.tags.map((tag) => (
                  <span
                    key={tag}
                    dir="ltr"
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={t.searchInstruments}
              ariaLabel={t.searchInstruments}
              clearLabel={t.searchUI.clearSearch}
            />
          </div>
          <select
            aria-label={t.instrumentLabels.groupBySpecialty}
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value as SpecialtyId | 'all')}
            className="min-h-[46px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">{t.instrumentLabels.allSpecialties}</option>
            {availableSpecialties.map((spec) => (
              <option key={spec.id} value={spec.id}>
                {spec.title[lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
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
                {t.instrumentCategories[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="Stethoscope"
          title={t.noResultsTitle}
          description={t.noResultsDesc}
          actionLabel={t.clearFilters}
          onAction={() => {
            setQuery('');
            setCategory('all');
            setSpecialtyFilter('all');
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((inst) => {
            const isBookmarked = favoriteInstruments.includes(inst.id);
            const spec = specialtyMap.get(inst.specialtyId);
            return (
              <article
                key={inst.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-teal-500/50 dark:border-slate-800 dark:bg-[#101D2E]"
              >
                <div>
                  <div className="mb-3 flex items-start justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => openInstrumentDetail(inst.id)}
                      className="flex min-w-0 flex-1 items-start gap-3 rtl:text-right ltr:text-left"
                    >
                      <InstrumentIllustration
                        imageKey={inst.imageKey}
                        className="h-14 w-20 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-teal-700 dark:text-teal-300">
                          <span>{t.instrumentCategories[inst.category]}</span>
                          {spec && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {spec.title[lang]}
                              </span>
                            </>
                          )}
                        </div>
                        <h2 className="mt-0.5 text-base font-bold text-[#0F2942] hover:text-teal-700 dark:text-white dark:hover:text-teal-300">
                          {inst.name[lang]}
                        </h2>
                        {lang === 'fa' && settings.showEnglishTerminology && (
                          <p dir="ltr" className="rtl:text-right ltr:text-left text-xs text-slate-500 dark:text-slate-400">
                            {inst.englishName}
                          </p>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavoriteInstrument(inst.id)}
                      aria-pressed={isBookmarked}
                      aria-label={
                        isBookmarked
                          ? `${t.removeInstrumentBookmark}: ${inst.name[lang]}`
                          : `${t.bookmarkInstrument}: ${inst.name[lang]}`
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
                        {t.instrumentLabels.primaryUse}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {inst.primaryUse[lang]}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-900/60">
                      <dt className="font-semibold text-teal-800 dark:text-teal-300">
                        {t.instrumentLabels.clinicalTip}
                      </dt>
                      <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                        {inst.clinicalTip[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => openInstrumentDetail(inst.id)}
                    className="inline-flex min-h-[36px] items-center rounded-lg bg-slate-100 px-3 text-xs font-semibold text-[#0F2942] hover:bg-teal-50 hover:text-teal-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-teal-950/50"
                  >
                    {t.instrumentLabels.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => onCreateNoteForInstrument(inst.id)}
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
