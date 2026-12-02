import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Edit3,
  Lock,
  Pin,
  PinOff,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { CLINICAL_GUIDES } from '../../data/guides';
import {
  DENTAL_INSTRUMENTS,
  DENTAL_MATERIALS,
} from '../../data/materialsAndInstruments';
import { SPECIALTIES } from '../../data/specialties';
import { Translations } from '../../i18n/translations';
import {
  AppSettings,
  GuideNotesMap,
  NavRoute,
  NoteTargetType,
  SpecialtyId,
  StandaloneNote,
} from '../../types/clinical';
import { matchesNormalizedQuery } from '../../utils/searchEngine';
import { EmptyState } from '../common/EmptyState';
import { Modal } from '../common/Modal';
import { SearchBar } from '../common/SearchBar';

export interface PendingNoteDraft {
  targetType: NoteTargetType;
  specialtyId?: SpecialtyId;
  guideId?: string;
  materialId?: string;
  instrumentId?: string;
}

interface NotesViewProps {
  settings: AppSettings;
  guideNotes: GuideNotesMap;
  pinnedGuideNotes: string[];
  standaloneNotes: StandaloneNote[];
  t: Translations;
  pendingNoteDraft?: PendingNoteDraft | null;
  onConsumePendingDraft?: () => void;
  onOpenGuide: (guideId: string) => void;
  onNavigateRoute: (route: NavRoute) => void;
  onUpsertStandaloneNote: (note: {
    id?: string;
    title: string;
    content: string;
    targetType?: NoteTargetType;
    specialtyId?: SpecialtyId;
    guideId?: string;
    materialId?: string;
    instrumentId?: string;
    pinned?: boolean;
  }) => void;
  onTogglePinStandaloneNote: (noteId: string) => void;
  onTogglePinGuideNote: (guideId: string) => void;
  onDeleteStandaloneNote: (noteId: string) => void;
  onExportNotesPdf?: (singleNote?: StandaloneNote) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  settings,
  guideNotes,
  pinnedGuideNotes,
  standaloneNotes,
  t,
  pendingNoteDraft,
  onConsumePendingDraft,
  onOpenGuide,
  onNavigateRoute,
  onUpsertStandaloneNote,
  onTogglePinStandaloneNote,
  onTogglePinGuideNote,
  onDeleteStandaloneNote,
  onExportNotesPdf,
}) => {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [targetType, setTargetType] = useState<NoteTargetType>('general');
  const [noteSpecialty, setNoteSpecialty] = useState<SpecialtyId | ''>('');
  const [noteGuideId, setNoteGuideId] = useState<string>('');
  const [noteMaterialId, setNoteMaterialId] = useState<string>('');
  const [noteInstrumentId, setNoteInstrumentId] = useState<string>('');
  const [notePinned, setNotePinned] = useState<boolean>(false);

  const lang = settings.language;
  const specialtyMap = useMemo(
    () => new Map(SPECIALTIES.map((s) => [s.id, s])),
    []
  );
  const guideMap = useMemo(
    () => new Map(CLINICAL_GUIDES.map((g) => [g.id, g])),
    []
  );
  const materialMap = useMemo(
    () => new Map(DENTAL_MATERIALS.map((m) => [m.id, m])),
    []
  );
  const instrumentMap = useMemo(
    () => new Map(DENTAL_INSTRUMENTS.map((i) => [i.id, i])),
    []
  );

  useEffect(() => {
    if (!pendingNoteDraft) return;
    setEditingId(undefined);
    setNoteTitle('');
    setNoteContent('');
    setTargetType(pendingNoteDraft.targetType);
    setNoteSpecialty(pendingNoteDraft.specialtyId ?? '');
    setNoteGuideId(pendingNoteDraft.guideId ?? CLINICAL_GUIDES[0]?.id ?? '');
    setNoteMaterialId(pendingNoteDraft.materialId ?? DENTAL_MATERIALS[0]?.id ?? '');
    setNoteInstrumentId(pendingNoteDraft.instrumentId ?? DENTAL_INSTRUMENTS[0]?.id ?? '');
    setNotePinned(false);
    setModalOpen(true);
    onConsumePendingDraft?.();
  }, [onConsumePendingDraft, pendingNoteDraft]);

  const resolveNoteAssociation = (note: StandaloneNote) => {
    const resolvedType: NoteTargetType =
      note.targetType ?? (note.specialtyId ? 'specialty' : 'general');
    if (resolvedType === 'guide' && note.guideId) {
      const g = guideMap.get(note.guideId);
      return {
        type: 'guide' as const,
        label: g ? `${t.noteTargetTypes.guide}: ${g.title[lang]}` : t.noteTargetTypes.guide,
        searchText: g ? `${g.title.fa} ${g.title.en} ${g.englishTerminology}` : '',
        action: g ? () => onOpenGuide(g.id) : undefined,
        actionLabel: t.openGuide,
      };
    }
    if (resolvedType === 'material' && note.materialId) {
      const m = materialMap.get(note.materialId);
      return {
        type: 'material' as const,
        label: m ? `${t.noteTargetTypes.material}: ${m.name[lang]}` : t.noteTargetTypes.material,
        searchText: m ? `${m.name.fa} ${m.name.en} ${m.englishName}` : '',
        action: () => onNavigateRoute('materials'),
        actionLabel: t.nav.materials,
      };
    }
    if (resolvedType === 'instrument' && note.instrumentId) {
      const inst = instrumentMap.get(note.instrumentId);
      return {
        type: 'instrument' as const,
        label: inst
          ? `${t.noteTargetTypes.instrument}: ${inst.name[lang]}`
          : t.noteTargetTypes.instrument,
        searchText: inst ? `${inst.name.fa} ${inst.name.en} ${inst.englishName}` : '',
        action: () => onNavigateRoute('instruments'),
        actionLabel: t.nav.instruments,
      };
    }
    if (resolvedType === 'specialty' && note.specialtyId) {
      const spec = specialtyMap.get(note.specialtyId);
      return {
        type: 'specialty' as const,
        label: spec ? spec.title[lang] : t.generalCategory,
        searchText: spec ? `${spec.title.fa} ${spec.title.en}` : '',
        action: undefined,
        actionLabel: '',
      };
    }
    return {
      type: 'general' as const,
      label: t.generalCategory,
      searchText: `${t.generalCategory} general`,
      action: undefined,
      actionLabel: '',
    };
  };

  const filteredStandalone = useMemo(
    () =>
      standaloneNotes.filter((n) => {
        if (!query.trim()) return true;
        const assoc = resolveNoteAssociation(n);
        return matchesNormalizedQuery(
          `${n.title} ${n.content} ${assoc.label} ${assoc.searchText}`,
          query
        );
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, standaloneNotes, lang]
  );

  const pinnedStandalone = useMemo(
    () => filteredStandalone.filter((n) => Boolean(n.pinned)),
    [filteredStandalone]
  );
  const unpinnedStandalone = useMemo(
    () => filteredStandalone.filter((n) => !n.pinned),
    [filteredStandalone]
  );

  const linkedGuideNoteEntries = useMemo(
    () =>
      Object.entries(guideNotes)
        .filter(([, text]) => text.trim().length > 0)
        .map(([guideId, text]) => ({
          guide: guideMap.get(guideId),
          guideId,
          text,
          pinned: pinnedGuideNotes.includes(guideId),
        }))
        .filter((entry) => {
          if (!entry.guide) return false;
          if (!query.trim()) return true;
          return matchesNormalizedQuery(
            `${entry.guide.title.fa} ${entry.guide.title.en} ${entry.guide.englishTerminology} ${entry.text}`,
            query
          );
        }),
    [guideMap, guideNotes, pinnedGuideNotes, query]
  );

  const pinnedGuideEntries = useMemo(
    () => linkedGuideNoteEntries.filter((e) => e.pinned),
    [linkedGuideNoteEntries]
  );
  const unpinnedGuideEntries = useMemo(
    () => linkedGuideNoteEntries.filter((e) => !e.pinned),
    [linkedGuideNoteEntries]
  );

  const openCreateModal = () => {
    setEditingId(undefined);
    setNoteTitle('');
    setNoteContent('');
    setTargetType('general');
    setNoteSpecialty('');
    setNoteGuideId(CLINICAL_GUIDES[0]?.id ?? '');
    setNoteMaterialId(DENTAL_MATERIALS[0]?.id ?? '');
    setNoteInstrumentId(DENTAL_INSTRUMENTS[0]?.id ?? '');
    setNotePinned(false);
    setModalOpen(true);
  };

  const openEditModal = (note: StandaloneNote) => {
    const resolvedType: NoteTargetType =
      note.targetType ?? (note.specialtyId ? 'specialty' : 'general');
    setEditingId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setTargetType(resolvedType);
    setNoteSpecialty(note.specialtyId ?? '');
    setNoteGuideId(note.guideId ?? CLINICAL_GUIDES[0]?.id ?? '');
    setNoteMaterialId(note.materialId ?? DENTAL_MATERIALS[0]?.id ?? '');
    setNoteInstrumentId(note.instrumentId ?? DENTAL_INSTRUMENTS[0]?.id ?? '');
    setNotePinned(Boolean(note.pinned));
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    onUpsertStandaloneNote({
      id: editingId,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      targetType,
      specialtyId: targetType === 'specialty' && noteSpecialty ? noteSpecialty : undefined,
      guideId: targetType === 'guide' && noteGuideId ? noteGuideId : undefined,
      materialId: targetType === 'material' && noteMaterialId ? noteMaterialId : undefined,
      instrumentId:
        targetType === 'instrument' && noteInstrumentId ? noteInstrumentId : undefined,
      pinned: notePinned,
    });
    setModalOpen(false);
  };

  const hasAnyNotes = standaloneNotes.length > 0 || linkedGuideNoteEntries.length > 0;
  const hasPinnedNotes = pinnedStandalone.length > 0 || pinnedGuideEntries.length > 0;

  const renderStandaloneCard = (note: StandaloneNote) => {
    const assoc = resolveNoteAssociation(note);
    const isPinned = Boolean(note.pinned);
    return (
      <article
        key={note.id}
        className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 ${
          isPinned
            ? 'border-amber-300/90 bg-amber-50/40 dark:border-amber-700/60 dark:bg-amber-950/20'
            : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#101D2E]'
        }`}
      >
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-teal-700 dark:text-teal-300">
              {assoc.label}
            </span>
            <button
              type="button"
              onClick={() => onTogglePinStandaloneNote(note.id)}
              aria-pressed={isPinned}
              aria-label={isPinned ? `${t.unpinNote}: ${note.title}` : `${t.pinNote}: ${note.title}`}
              className={`flex min-h-[34px] min-w-[34px] shrink-0 items-center justify-center rounded-lg transition-colors ${
                isPinned
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {isPinned ? (
                <PinOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pin className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
            {note.title}
          </h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {note.content}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="tabular-nums">
              {new Date(note.updatedAt).toLocaleDateString(
                lang === 'fa' ? 'fa-IR' : 'en-US'
              )}
            </span>
            {assoc.action && (
              <button
                type="button"
                onClick={assoc.action}
                className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-300"
              >
                <span>{assoc.actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1">
            {onExportNotesPdf && (
              <button
                type="button"
                onClick={() => onExportNotesPdf(note)}
                aria-label={`${t.exportTools.exportSingleNotePdf}: ${note.title}`}
                title={t.exportTools.exportSingleNotePdf}
                className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 hover:bg-teal-50 hover:text-teal-700 dark:text-slate-400 dark:hover:bg-teal-950/60 dark:hover:text-teal-300"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => openEditModal(note)}
              aria-label={`${t.editNote}: ${note.title}`}
              className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteStandaloneNote(note.id)}
              aria-label={`${t.deleteNote}: ${note.title}`}
              className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-700 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  const renderGuideNoteCard = (entry: (typeof linkedGuideNoteEntries)[number]) => {
    const isPinned = entry.pinned;
    return (
      <article
        key={`guide-note-${entry.guideId}`}
        className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 ${
          isPinned
            ? 'border-amber-300/90 bg-amber-50/40 dark:border-amber-700/60 dark:bg-amber-950/20'
            : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#101D2E]'
        }`}
      >
        <div>
          <div className="mb-1 flex items-start justify-between gap-2">
            <h3 className="text-base font-bold text-[#0F2942] dark:text-white">
              {entry.guide!.title[lang]}
            </h3>
            <button
              type="button"
              onClick={() => onTogglePinGuideNote(entry.guideId)}
              aria-pressed={isPinned}
              aria-label={isPinned ? t.unpinNote : t.pinNote}
              className={`flex min-h-[34px] min-w-[34px] shrink-0 items-center justify-center rounded-lg transition-colors ${
                isPinned
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                  : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {isPinned ? (
                <PinOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pin className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {entry.text}
          </p>
        </div>
        <div className="mt-4 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onOpenGuide(entry.guideId)}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
          >
            <span>{t.openGuide}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex-1">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={t.searchNotes}
            ariaLabel={t.searchNotes}
            clearLabel={t.searchUI.clearSearch}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {onExportNotesPdf && hasAnyNotes && (
            <button
              type="button"
              onClick={() => onExportNotesPdf()}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Printer className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.exportTools.exportNotesPdf}</span>
            </button>
          )}
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.newNote}</span>
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/75 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.privacyNotice.notesWarning}</span>
      </div>

      {!hasAnyNotes ? (
        <EmptyState
          icon="Stethoscope"
          title={t.emptyNotesTitle}
          description={t.emptyNotesDesc}
          actionLabel={t.newNote}
          onAction={openCreateModal}
        />
      ) : filteredStandalone.length === 0 && linkedGuideNoteEntries.length === 0 ? (
        <EmptyState
          icon="Search"
          title={t.noResultsTitle}
          description={t.noResultsDesc}
          actionLabel={t.clearFilters}
          onAction={() => setQuery('')}
        />
      ) : (
        <div className="space-y-8">
          {hasPinnedNotes && (
            <section className="space-y-3" aria-labelledby="pinned-notes-heading">
              <h2
                id="pinned-notes-heading"
                className="flex items-center gap-2 text-base font-semibold text-amber-800 dark:text-amber-300"
              >
                <Pin className="h-4 w-4" aria-hidden="true" />
                <span>{t.pinnedNotesSection}</span>
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {pinnedStandalone.map(renderStandaloneCard)}
                {pinnedGuideEntries.map(renderGuideNoteCard)}
              </div>
            </section>
          )}

          {unpinnedStandalone.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.standaloneNotesSection}
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {unpinnedStandalone.map(renderStandaloneCard)}
              </div>
            </section>
          )}

          {unpinnedGuideEntries.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.guideNotesSection}
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {unpinnedGuideEntries.map(renderGuideNoteCard)}
              </div>
            </section>
          )}
        </div>
      )}

      <Modal
        open={modalOpen}
        title={editingId ? t.editNote : t.newNote}
        closeLabel={t.close}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/75 p-2.5 text-[11px] leading-relaxed text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.privacyNotice.notesWarning}</span>
          </div>

          <div>
            <label
              htmlFor="standalone-note-title"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.noteTitleLabel}
            </label>
            <input
              id="standalone-note-title"
              type="text"
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="standalone-note-target-type"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.noteTargetTypeLabel}
            </label>
            <select
              id="standalone-note-target-type"
              value={targetType}
              onChange={(e) => setTargetType(e.target.value as NoteTargetType)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="general">{t.noteTargetTypes.general}</option>
              <option value="guide">{t.noteTargetTypes.guide}</option>
              <option value="specialty">{t.noteTargetTypes.specialty}</option>
              <option value="material">{t.noteTargetTypes.material}</option>
              <option value="instrument">{t.noteTargetTypes.instrument}</option>
            </select>
          </div>

          {targetType === 'specialty' && (
            <div>
              <label
                htmlFor="standalone-note-specialty"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t.noteSpecialtyOptional}
              </label>
              <select
                id="standalone-note-specialty"
                value={noteSpecialty}
                onChange={(e) => setNoteSpecialty(e.target.value as SpecialtyId | '')}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="">{t.generalCategory}</option>
                {SPECIALTIES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}

          {targetType === 'guide' && (
            <div>
              <label
                htmlFor="standalone-note-guide"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t.noteSelectGuide}
              </label>
              <select
                id="standalone-note-guide"
                value={noteGuideId}
                onChange={(e) => setNoteGuideId(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {CLINICAL_GUIDES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}

          {targetType === 'material' && (
            <div>
              <label
                htmlFor="standalone-note-material"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t.noteSelectMaterial}
              </label>
              <select
                id="standalone-note-material"
                value={noteMaterialId}
                onChange={(e) => setNoteMaterialId(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {DENTAL_MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}

          {targetType === 'instrument' && (
            <div>
              <label
                htmlFor="standalone-note-instrument"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t.noteSelectInstrument}
              </label>
              <select
                id="standalone-note-instrument"
                value={noteInstrumentId}
                onChange={(e) => setNoteInstrumentId(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {DENTAL_INSTRUMENTS.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="standalone-note-content"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.noteContentLabel}
            </label>
            <textarea
              id="standalone-note-content"
              rows={4}
              required
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={notePinned}
              onChange={(e) => setNotePinned(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span>{t.pinNote}</span>
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t.settings.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-teal-700 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              {t.saveNote}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
