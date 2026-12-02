import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  CheckSquare,
  Clock,
  FlaskConical,
  NotebookPen,
  Pin,
  PinOff,
  Plus,
} from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import {
  DENTAL_INSTRUMENTS,
  DENTAL_MATERIALS,
  STANDALONE_CHECKLISTS,
} from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  ChecklistProgressMap,
  CustomChecklist,
  MaterialAccessCountsMap,
  NavRoute,
  RecentReferenceItem,
  StandaloneNote,
} from '../../types/clinical';
import { getGuidesByIds } from '../../utils/clinicalLogic';
import { customChecklistToChecklistSections } from '../../utils/customChecklistLogic';
import { LinearProgress } from '../common/ProgressIndicator';

interface WorkspaceViewProps {
  settings: AppSettings;
  pinnedGuides: string[];
  standaloneNotes: StandaloneNote[];
  customChecklists: CustomChecklist[];
  checklistProgress: ChecklistProgressMap;
  materialAccessCounts: MaterialAccessCountsMap;
  recentReferences: RecentReferenceItem[];
  t: Translations;
  onOpenGuide: (guideId: string) => void;
  onTogglePinGuide: (guideId: string) => void;
  onNavigateRoute: (route: NavRoute) => void;
  onOpenMaterialDetail: (materialId: string) => void;
  onOpenInstrumentDetail: (instrumentId: string) => void;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  settings,
  pinnedGuides,
  standaloneNotes,
  customChecklists,
  checklistProgress,
  materialAccessCounts,
  recentReferences,
  t,
  onOpenGuide,
  onTogglePinGuide,
  onNavigateRoute,
  onOpenMaterialDetail,
  onOpenInstrumentDetail,
}) => {
  const lang = settings.language;

  const specialtyMap = useMemo(() => new Map(SPECIALTIES.map((s) => [s.id, s])), []);
  const guideMap = useMemo(() => new Map(CLINICAL_GUIDES.map((g) => [g.id, g])), []);
  const materialMap = useMemo(() => new Map(DENTAL_MATERIALS.map((m) => [m.id, m])), []);
  const instrumentMap = useMemo(() => new Map(DENTAL_INSTRUMENTS.map((i) => [i.id, i])), []);
  const checklistMap = useMemo(() => new Map(STANDALONE_CHECKLISTS.map((c) => [c.id, c])), []);
  const customChecklistMap = useMemo(
    () => new Map(customChecklists.map((c) => [c.id, c])),
    [customChecklists]
  );

  const pinnedGuideItems = useMemo(
    () => getGuidesByIds(CLINICAL_GUIDES, pinnedGuides),
    [pinnedGuides]
  );

  const sortedNotes = useMemo(
    () =>
      [...standaloneNotes]
        .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
        .slice(0, 6),
    [standaloneNotes]
  );

  const frequentMaterials = useMemo(() => {
    const entries = Object.entries(materialAccessCounts)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([id, count]) => ({ material: materialMap.get(id), count }))
      .filter((item): item is { material: NonNullable<typeof item.material>; count: number } =>
        Boolean(item.material)
      );
    return entries;
  }, [materialAccessCounts, materialMap]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h2 className="text-xl font-bold text-[#0F2942] dark:text-white">
          {t.workspace.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t.workspace.subtitle}
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Pinned Clinical Guides */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
              <Pin className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.workspace.pinnedGuidesTitle}</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateRoute('guides')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.workspace.openAll}
            </button>
          </div>

          {pinnedGuideItems.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              {t.workspace.pinnedGuidesEmpty}
            </p>
          ) : (
            <div className="space-y-2.5">
              {pinnedGuideItems.map((guide) => {
                const spec = specialtyMap.get(guide.specialtyId);
                return (
                  <div
                    key={guide.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 p-3 dark:border-slate-800"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenGuide(guide.id)}
                      className="min-w-0 flex-1 text-start"
                    >
                      <div className="truncate text-sm font-semibold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-300">
                        {guide.title[lang]}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {spec?.title[lang]} · {guide.estimatedMinutes} {t.minutes}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onTogglePinGuide(guide.id)}
                      aria-label={t.workspace.unpinGuide}
                      className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/50"
                    >
                      <PinOff className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 2. Custom Checklist Templates */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
              <CheckSquare className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.workspace.customChecklistsTitle}</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateRoute('checklists')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.workspace.createChecklist}</span>
            </button>
          </div>

          {customChecklists.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              {t.workspace.customChecklistsEmpty}
            </p>
          ) : (
            <div className="space-y-2.5">
              {customChecklists.slice(0, 5).map((chk) => {
                const sections = customChecklistToChecklistSections(chk);
                const allIds = sections.flatMap((s) => s.items.map((i) => i.id));
                const checked = (checklistProgress[chk.id] ?? []).filter((id) =>
                  allIds.includes(id)
                ).length;
                const pct = allIds.length > 0 ? Math.round((checked / allIds.length) * 100) : 0;
                const spec = specialtyMap.get(chk.specialtyId);

                return (
                  <button
                    key={chk.id}
                    type="button"
                    onClick={() => onNavigateRoute('checklists')}
                    className="w-full rounded-xl border border-slate-200/80 p-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {chk.title}
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                        {checked}/{allIds.length}
                      </span>
                    </div>
                    <div className="mb-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {spec?.title[lang]} · {chk.sections.length} {t.checklistSectionsHeading}
                    </div>
                    <LinearProgress percentage={pct} compact />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Custom Notes */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
              <NotebookPen className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.workspace.customNotesTitle}</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateRoute('notes')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.workspace.openAll}
            </button>
          </div>

          {sortedNotes.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              {t.workspace.customNotesEmpty}
            </p>
          ) : (
            <div className="space-y-2.5">
              {sortedNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onNavigateRoute('notes')}
                  className="w-full rounded-xl border border-slate-200/80 p-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {note.title}
                    </span>
                    {note.pinned && (
                      <Pin className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {note.content}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 4. Frequently Accessed Materials */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
              <FlaskConical className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.workspace.frequentMaterialsTitle}</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateRoute('materials')}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              {t.workspace.openAll}
            </button>
          </div>

          {frequentMaterials.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
              {t.workspace.frequentMaterialsEmpty}
            </p>
          ) : (
            <div className="space-y-2.5">
              {frequentMaterials.map(({ material, count }) => (
                <button
                  key={material.id}
                  type="button"
                  onClick={() => onOpenMaterialDetail(material.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 p-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {material.name[lang]}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {t.materialCategories[material.category]}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                    {count} {t.workspace.accessCountLabel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 5. Recently Used References */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white">
          <Clock className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span>{t.workspace.recentRefsTitle}</span>
        </h3>

        {recentReferences.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-900/60 dark:text-slate-400">
            {t.workspace.recentRefsEmpty}
          </p>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {recentReferences.slice(0, 9).map((ref) => {
              let title = '';
              let subtitle = '';
              let onClick: (() => void) | undefined;

              if (ref.type === 'guide') {
                const g = guideMap.get(ref.id);
                if (!g) return null;
                title = g.title[lang];
                subtitle = t.searchUI.categoryGuides;
                onClick = () => onOpenGuide(g.id);
              } else if (ref.type === 'material') {
                const m = materialMap.get(ref.id);
                if (!m) return null;
                title = m.name[lang];
                subtitle = t.nav.materials;
                onClick = () => onOpenMaterialDetail(m.id);
              } else if (ref.type === 'instrument') {
                const inst = instrumentMap.get(ref.id);
                if (!inst) return null;
                title = inst.name[lang];
                subtitle = t.nav.instruments;
                onClick = () => onOpenInstrumentDetail(inst.id);
              } else if (ref.type === 'checklist') {
                const chk = checklistMap.get(ref.id);
                if (!chk) return null;
                title = chk.title[lang];
                subtitle = t.nav.checklists;
                onClick = () => onNavigateRoute('checklists');
              } else if (ref.type === 'custom-checklist') {
                const cchk = customChecklistMap.get(ref.id);
                if (!cchk) return null;
                title = cchk.title;
                subtitle = t.customChecklistBuilder.customBadge;
                onClick = () => onNavigateRoute('checklists');
              } else {
                title = ref.id;
                subtitle = t.nav['quick-cards'];
                onClick = () => onNavigateRoute('quick-cards');
              }

              return (
                <button
                  key={`${ref.type}-${ref.id}`}
                  type="button"
                  onClick={onClick}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 p-3 text-start transition-colors hover:border-teal-500/60 dark:border-slate-800"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
