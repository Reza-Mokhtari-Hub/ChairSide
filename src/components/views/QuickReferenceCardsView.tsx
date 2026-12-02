import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  FlaskConical,
  Grid2x2,
  Layers,
  Stethoscope,
  Type,
} from 'lucide-react';
import {
  COMMON_INSTRUMENT_NAMES,
  DENTAL_ABBREVIATIONS,
  DENTAL_SURFACE_TERMS,
  FDI_PERMANENT_TEETH,
  FDI_PRIMARY_TEETH,
  FdiToothInfo,
  MATERIAL_TERMINOLOGY_CARDS,
  TOOTH_ANATOMY_LAYERS,
} from '../../data/quickReferenceCards';
import { Translations } from '../../i18n/translations';
import { AppSettings } from '../../types/clinical';
import { matchesNormalizedQuery } from '../../utils/searchEngine';
import { SearchBar } from '../common/SearchBar';

interface QuickReferenceCardsViewProps {
  settings: AppSettings;
  t: Translations;
}

type QuickCardTab =
  | 'fdi'
  | 'surfaces'
  | 'anatomy'
  | 'instruments'
  | 'materials'
  | 'abbreviations';

export const QuickReferenceCardsView: React.FC<QuickReferenceCardsViewProps> = ({
  settings,
  t,
}) => {
  const lang = settings.language;
  const [activeTab, setActiveTab] = useState<QuickCardTab>('fdi');
  const [query, setQuery] = useState('');
  const [selectedFdi, setSelectedFdi] = useState<FdiToothInfo>(
    () => FDI_PERMANENT_TEETH.find((tooth) => tooth.fdi === '16') ?? FDI_PERMANENT_TEETH[0]
  );
  const [selectedLayerId, setSelectedLayerId] = useState<string>('enamel');

  const tabs: Array<{
    key: QuickCardTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: 'fdi', label: t.quickCards.tabs.fdi, icon: Grid2x2 },
    { key: 'surfaces', label: t.quickCards.tabs.surfaces, icon: Type },
    { key: 'anatomy', label: t.quickCards.tabs.anatomy, icon: Layers },
    { key: 'instruments', label: t.quickCards.tabs.instruments, icon: Stethoscope },
    { key: 'materials', label: t.quickCards.tabs.materials, icon: FlaskConical },
    { key: 'abbreviations', label: t.quickCards.tabs.abbreviations, icon: BookMarked },
  ];

  const filteredSurfaces = useMemo(
    () =>
      DENTAL_SURFACE_TERMS.filter(
        (item) =>
          !query.trim() ||
          matchesNormalizedQuery(
            `${item.code} ${item.name.fa} ${item.name.en} ${item.englishTerm} ${item.description.fa} ${item.description.en}`,
            query
          )
      ),
    [query]
  );

  const filteredInstruments = useMemo(
    () =>
      COMMON_INSTRUMENT_NAMES.filter(
        (item) =>
          !query.trim() ||
          matchesNormalizedQuery(
            `${item.name.fa} ${item.name.en} ${item.englishTerm} ${item.role.fa} ${item.role.en}`,
            query
          )
      ),
    [query]
  );

  const filteredMaterials = useMemo(
    () =>
      MATERIAL_TERMINOLOGY_CARDS.filter(
        (item) =>
          !query.trim() ||
          matchesNormalizedQuery(
            `${item.term.fa} ${item.term.en} ${item.englishTerm} ${item.explanation.fa} ${item.explanation.en}`,
            query
          )
      ),
    [query]
  );

  const filteredAbbreviations = useMemo(
    () =>
      DENTAL_ABBREVIATIONS.filter(
        (item) =>
          !query.trim() ||
          matchesNormalizedQuery(
            `${item.abbr} ${item.full} ${item.meaning.fa} ${item.meaning.en}`,
            query
          )
      ),
    [query]
  );

  const selectedLayer =
    TOOTH_ANATOMY_LAYERS.find((layer) => layer.id === selectedLayerId) ??
    TOOTH_ANATOMY_LAYERS[0];

  const renderQuadrantRow = (
    teeth: FdiToothInfo[],
    reverseOrder: boolean
  ) => {
    const ordered = reverseOrder ? [...teeth].reverse() : teeth;
    return (
      <div className="flex flex-wrap gap-1.5">
        {ordered.map((tooth) => {
          const active = selectedFdi.fdi === tooth.fdi;
          return (
            <button
              key={tooth.fdi}
              type="button"
              onClick={() => setSelectedFdi(tooth)}
              aria-pressed={active}
              className={`min-h-[40px] min-w-[40px] rounded-xl border px-2 text-xs font-bold tabular-nums transition-colors ${
                active
                  ? 'border-teal-600 bg-teal-700 text-white dark:bg-teal-600'
                  : 'border-slate-200 bg-slate-50 text-[#0F2942] hover:border-teal-400 hover:bg-teal-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              {tooth.fdi}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h2 className="text-xl font-bold text-[#0F2942] dark:text-white">
          {t.quickCards.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t.quickCards.subtitle}
        </p>

        <div className="mt-4">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={t.quickCards.searchPlaceholder}
            ariaLabel={t.quickCards.searchPlaceholder}
            clearLabel={t.searchUI.clearSearch}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tabs.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                aria-pressed={active}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#0F2942] text-white dark:bg-teal-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tab 1: FDI Tooth Numbering */}
      {activeTab === 'fdi' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5 dark:border-teal-900/60 dark:bg-teal-950/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  {selectedFdi.arch[lang]} · {selectedFdi.side[lang]}
                </div>
                <h3 className="mt-1 text-lg font-bold text-[#0F2942] dark:text-white">
                  <span dir="ltr" className="me-2 inline-block tabular-nums text-teal-700 dark:text-teal-300">
                    #{selectedFdi.fdi}
                  </span>
                  <span>{selectedFdi.name[lang]}</span>
                </h3>
                {lang === 'fa' && settings.showEnglishTerminology && (
                  <p dir="ltr" className="rtl:text-right ltr:text-left text-xs text-slate-500 dark:text-slate-400">
                    FDI {selectedFdi.fdi} — {selectedFdi.name.en}
                  </p>
                )}
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedFdi.rootsNote[lang]}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
            <h3 className="mb-3 text-sm font-bold text-[#0F2942] dark:text-white">
              {t.quickCards.fdiPermanent}
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              {t.quickCards.fdiSelectPrompt}
            </p>
            <div dir="ltr" className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiUpperRight}
                </div>
                {renderQuadrantRow(
                  FDI_PERMANENT_TEETH.filter((item) => item.quadrant === 1),
                  true
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiUpperLeft}
                </div>
                {renderQuadrantRow(
                  FDI_PERMANENT_TEETH.filter((item) => item.quadrant === 2),
                  false
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiLowerRight}
                </div>
                {renderQuadrantRow(
                  FDI_PERMANENT_TEETH.filter((item) => item.quadrant === 4),
                  true
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiLowerLeft}
                </div>
                {renderQuadrantRow(
                  FDI_PERMANENT_TEETH.filter((item) => item.quadrant === 3),
                  false
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
            <h3 className="mb-3 text-sm font-bold text-[#0F2942] dark:text-white">
              {t.quickCards.fdiPrimary}
            </h3>
            <div dir="ltr" className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiUpperRight}
                </div>
                {renderQuadrantRow(
                  FDI_PRIMARY_TEETH.filter((item) => item.quadrant === 5),
                  true
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiUpperLeft}
                </div>
                {renderQuadrantRow(
                  FDI_PRIMARY_TEETH.filter((item) => item.quadrant === 6),
                  false
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiLowerRight}
                </div>
                {renderQuadrantRow(
                  FDI_PRIMARY_TEETH.filter((item) => item.quadrant === 8),
                  true
                )}
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.quickCards.fdiLowerLeft}
                </div>
                {renderQuadrantRow(
                  FDI_PRIMARY_TEETH.filter((item) => item.quadrant === 7),
                  false
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Dental Surface Terminology */}
      {activeTab === 'surfaces' && (
        filteredSurfaces.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
            {t.noResultsTitle}
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredSurfaces.map((surface) => (
            <article
              key={surface.code}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
                  {surface.name[lang]}
                </h3>
                <span
                  dir="ltr"
                  className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                >
                  {surface.code}
                </span>
              </div>
              <p dir="ltr" className="mt-2 text-start text-xs font-medium text-slate-500 dark:text-slate-400">
                {surface.englishTerm}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {surface.description[lang]}
              </p>
            </article>
          ))}
        </div>
        )
      )}

      {/* Tab 3: Interactive Tooth Anatomy SVG */}
      {activeTab === 'anatomy' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <section className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#101D2E]">
            <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
              {t.quickCards.anatomyClickPrompt}
            </p>
            <svg
              viewBox="0 0 260 300"
              className="w-full max-w-[260px]"
              role="img"
              aria-label={t.quickCards.tabs.anatomy}
            >
              {/* Alveolar Bone */}
              <path
                d="M25 145 L235 145 L235 280 L25 280 Z"
                onClick={() => setSelectedLayerId('alveolar-bone')}
                className={`cursor-pointer transition-opacity ${
                  selectedLayerId === 'alveolar-bone'
                    ? 'fill-amber-100 stroke-teal-600'
                    : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
                }`}
                strokeWidth="2"
              />
              {/* PDL Space */}
              <path
                d="M78 135 L68 258 C68 270 92 272 98 242 L130 180 L162 242 C168 272 192 270 192 258 L182 135 Z"
                onClick={() => setSelectedLayerId('pdl')}
                className={`cursor-pointer ${
                  selectedLayerId === 'pdl'
                    ? 'fill-teal-200 stroke-teal-700'
                    : 'fill-teal-50 stroke-teal-400 dark:fill-teal-950/60 dark:stroke-teal-700'
                }`}
                strokeWidth="2"
              />
              {/* Cementum */}
              <path
                d="M84 132 L75 250 C76 260 90 260 95 236 L130 170 L165 236 C170 260 184 260 185 250 L176 132 Z"
                onClick={() => setSelectedLayerId('cementum')}
                className={`cursor-pointer ${
                  selectedLayerId === 'cementum'
                    ? 'fill-amber-200 stroke-amber-700'
                    : 'fill-amber-100 stroke-amber-400 dark:fill-amber-900/50 dark:stroke-amber-700'
                }`}
                strokeWidth="2"
              />
              {/* Enamel Crown */}
              <path
                d="M68 128 C60 80 76 34 106 34 C118 34 123 44 130 44 C137 44 142 34 154 34 C184 34 200 80 192 128 Z"
                onClick={() => setSelectedLayerId('enamel')}
                className={`cursor-pointer ${
                  selectedLayerId === 'enamel'
                    ? 'fill-sky-100 stroke-teal-700'
                    : 'fill-white stroke-[#0F2942] dark:fill-slate-200 dark:stroke-slate-400'
                }`}
                strokeWidth="3"
              />
              {/* Dentin Core */}
              <path
                d="M84 128 C78 88 92 52 112 52 C121 52 125 60 130 60 C135 60 139 52 148 52 C168 52 182 88 176 128 L170 242 C169 248 164 248 162 238 L130 172 L98 238 C96 248 91 248 90 242 Z"
                onClick={() => setSelectedLayerId('dentin')}
                className={`cursor-pointer ${
                  selectedLayerId === 'dentin'
                    ? 'fill-amber-200 stroke-amber-700'
                    : 'fill-amber-50 stroke-amber-500'
                }`}
                strokeWidth="2"
              />
              {/* Pulp Chamber & Canals */}
              <path
                d="M108 118 C105 94 114 78 122 82 C126 84 128 92 130 92 C132 92 134 84 138 82 C146 78 155 94 152 118 L158 236 L151 236 L136 146 L124 146 L109 236 L102 236 Z"
                onClick={() => setSelectedLayerId('pulp')}
                className={`cursor-pointer ${
                  selectedLayerId === 'pulp'
                    ? 'fill-rose-500 stroke-rose-800'
                    : 'fill-rose-400 stroke-rose-600'
                }`}
                strokeWidth="2"
              />
            </svg>
          </section>

          <section className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5">
              {TOOTH_ANATOMY_LAYERS.map((layer) => {
                const active = layer.id === selectedLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-200'
                    }`}
                  >
                    {layer.name[lang]}
                  </button>
                );
              })}
            </div>

            <article className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
              <h3 className="text-lg font-bold text-[#0F2942] dark:text-white">
                {selectedLayer.name[lang]}
              </h3>
              <p dir="ltr" className="rtl:text-right ltr:text-left text-xs font-medium text-teal-700 dark:text-teal-300">
                {selectedLayer.englishTerm}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedLayer.summary[lang]}
              </p>
              <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                <strong className="text-teal-800 dark:text-teal-300">
                  {t.instrumentLabels.clinicalTip}:{' '}
                </strong>
                {selectedLayer.clinicalNote[lang]}
              </div>
            </article>
          </section>
        </div>
      )}

      {/* Tab 4: Common Instrument Names */}
      {activeTab === 'instruments' && (
        filteredInstruments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
            {t.noResultsTitle}
          </div>
        ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredInstruments.map((inst) => (
            <article
              key={inst.englishTerm}
              className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <h3 className="text-sm font-bold text-[#0F2942] dark:text-white">
                {inst.name[lang]}
              </h3>
              <p dir="ltr" className="rtl:text-right ltr:text-left text-xs font-medium text-teal-700 dark:text-teal-300">
                {inst.englishTerm}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {inst.role[lang]}
              </p>
            </article>
          ))}
        </div>
        )
      )}

      {/* Tab 5: Material Terminology */}
      {activeTab === 'materials' && (
        filteredMaterials.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
            {t.noResultsTitle}
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredMaterials.map((card) => (
            <article
              key={card.englishTerm}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
                {card.term[lang]}
              </h3>
              <p dir="ltr" className="rtl:text-right ltr:text-left text-xs font-medium text-teal-700 dark:text-teal-300">
                {card.englishTerm}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {card.explanation[lang]}
              </p>
            </article>
          ))}
        </div>
        )
      )}

      {/* Tab 6: Dental Abbreviations */}
      {activeTab === 'abbreviations' && (
        filteredAbbreviations.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#101D2E] dark:text-slate-400">
            {t.noResultsTitle}
          </div>
        ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAbbreviations.map((item) => (
            <article
              key={item.abbr}
              className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#101D2E]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="text-base font-bold tracking-tight text-teal-700 dark:text-teal-300"
                >
                  {item.abbr}
                </span>
              </div>
              <p dir="ltr" className="mt-0.5 text-start text-xs font-semibold text-[#0F2942] dark:text-slate-200">
                {item.full}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.meaning[lang]}
              </p>
            </article>
          ))}
        </div>
        )
      )}
    </div>
  );
};
