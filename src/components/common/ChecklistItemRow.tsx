import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Info,
  Pencil,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { DENTAL_INSTRUMENTS, DENTAL_MATERIALS } from '../../data/materialsAndInstruments';
import { Translations } from '../../i18n/translations';
import { ChecklistItem, Language } from '../../types/clinical';

interface ChecklistItemRowProps {
  item: ChecklistItem;
  index: number;
  checked: boolean;
  language: Language;
  criticalLabel: string;
  customText?: string;
  editablePlaceholderLabel?: string;
  editLabel?: string;
  saveLabel?: string;
  resetLabel?: string;
  cancelLabel?: string;
  compact?: boolean;
  checklistDetails?: Translations['checklistDetails'];
  onToggle: (itemId: string) => void;
  onSaveCustomText?: (itemId: string, text: string) => void;
  onResetCustomText?: (itemId: string) => void;
  onOpenInstrument?: (instrumentId: string) => void;
  onOpenMaterial?: (materialId: string) => void;
}

const INSTRUMENT_BY_ID = new Map(DENTAL_INSTRUMENTS.map((inst) => [inst.id, inst]));
const MATERIAL_BY_ID = new Map(DENTAL_MATERIALS.map((mat) => [mat.id, mat]));

export const ChecklistItemRow: React.FC<ChecklistItemRowProps> = ({
  item,
  index,
  checked,
  language,
  criticalLabel,
  customText,
  editablePlaceholderLabel,
  editLabel,
  saveLabel,
  resetLabel,
  cancelLabel,
  compact = false,
  checklistDetails,
  onToggle,
  onSaveCustomText,
  onResetCustomText,
  onOpenInstrument,
  onOpenMaterial,
}) => {
  const hasCustomOverride = typeof customText === 'string' && customText.trim().length > 0;
  const displayedText = hasCustomOverride ? customText : item.text[language];
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(displayedText);
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    setDraft(hasCustomOverride ? customText : item.text[language]);
  }, [customText, hasCustomOverride, item.text, language]);

  const linkedInstrument = useMemo(
    () => (item.instrumentRef ? INSTRUMENT_BY_ID.get(item.instrumentRef) : undefined),
    [item.instrumentRef]
  );
  const linkedMaterial = useMemo(
    () => (item.materialRef ? MATERIAL_BY_ID.get(item.materialRef) : undefined),
    [item.materialRef]
  );

  const canEdit = Boolean(item.isEditablePlaceholder && onSaveCustomText);
  const detailText = !compact ? item.detail?.[language]?.trim() : undefined;
  const warningText = !compact ? item.warning?.[language]?.trim() : undefined;
  const educationalNoteText = !compact ? item.educationalNote?.[language]?.trim() : undefined;
  const sourceRefText = !compact ? item.sourceRef?.trim() : undefined;

  const hasEnrichedMeta = Boolean(
    !compact &&
      (detailText ||
        warningText ||
        educationalNoteText ||
        linkedInstrument ||
        linkedMaterial ||
        sourceRefText)
  );

  const handleSave = () => {
    if (!onSaveCustomText) return;
    onSaveCustomText(item.id, draft);
    setIsEditing(false);
  };

  return (
    <div
      className={`rounded-xl border transition-colors ${
        checked
          ? 'border-teal-300/80 bg-teal-50/75 dark:border-teal-800/80 dark:bg-teal-950/35'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#101D2E]'
      }`}
    >
      <div className={`flex items-start gap-2 ${compact ? 'p-1' : 'p-2'}`}>
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          onClick={() => onToggle(item.id)}
          className={`flex min-h-[44px] min-w-0 flex-1 items-start rounded-lg text-start hover:bg-slate-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:hover:bg-[#132338]/70 ${
            compact ? 'gap-2.5 px-2 py-1.5' : 'gap-3.5 p-1.5'
          }`}
        >
          <span
            className={`mt-0.5 flex shrink-0 items-center justify-center rounded-lg border transition-colors ${
              compact ? 'h-5 w-5' : 'h-6 w-6'
            } ${
              checked
                ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
            }`}
            aria-hidden="true"
          >
            {checked && <Check className={compact ? 'h-3.5 w-3.5 stroke-[2.75]' : 'h-4 w-4 stroke-[2.75]'} />}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`${compact ? 'text-[13px] leading-snug' : 'text-sm leading-relaxed'} ${
                  checked
                    ? 'text-slate-600 line-through decoration-teal-700/60 dark:text-slate-300 dark:decoration-teal-300/60'
                    : 'font-medium text-slate-900 dark:text-slate-100'
                }`}
              >
                {displayedText}
              </span>
            </div>

            {item.critical && (
              <div
                className={`${compact ? 'mt-0.5' : 'mt-1'} inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-300`}
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{criticalLabel}</span>
              </div>
            )}

            {item.isEditablePlaceholder && !hasCustomOverride && editablePlaceholderLabel && !compact && (
              <div className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {editablePlaceholderLabel}
              </div>
            )}
          </div>
        </button>

        {canEdit && !isEditing && (
          <button
            type="button"
            onClick={() => {
              setDraft(displayedText);
              setIsEditing(true);
            }}
            aria-label={editLabel ?? 'Edit step'}
            title={editLabel ?? 'Edit step'}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-300"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {hasEnrichedMeta && (
        <div className="space-y-2 border-t border-slate-100/90 px-4 pt-2 pb-3 text-xs dark:border-slate-800/70">
          {detailText && (
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">{detailText}</p>
          )}

          {warningText && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-2 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0 leading-relaxed">
                {checklistDetails?.warning && (
                  <span className="font-semibold">{checklistDetails.warning}: </span>
                )}
                <span>{warningText}</span>
              </div>
            </div>
          )}

          {(linkedInstrument || linkedMaterial || educationalNoteText || sourceRefText) && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {linkedInstrument && (
                <button
                  type="button"
                  onClick={() => onOpenInstrument?.(linkedInstrument.id)}
                  disabled={!onOpenInstrument}
                  className="inline-flex min-h-[30px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-default dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-teal-600 dark:hover:text-teal-300"
                >
                  <Wrench className="h-3 w-3 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                  <span>
                    {checklistDetails?.linkedInstrument ? `${checklistDetails.linkedInstrument}: ` : ''}
                    {linkedInstrument.name[language]}
                  </span>
                </button>
              )}

              {linkedMaterial && (
                <button
                  type="button"
                  onClick={() => onOpenMaterial?.(linkedMaterial.id)}
                  disabled={!onOpenMaterial}
                  className="inline-flex min-h-[30px] items-center gap-1.5 rounded-lg border border-sky-200/80 bg-sky-50/70 px-2.5 py-1 text-[11px] font-medium text-sky-800 transition-colors hover:border-sky-400 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-default dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-sky-200 dark:hover:border-sky-700"
                >
                  <FlaskConical className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>
                    {checklistDetails?.linkedMaterial ? `${checklistDetails.linkedMaterial}: ` : ''}
                    {linkedMaterial.name[language]}
                  </span>
                </button>
              )}

              {educationalNoteText && (
                <button
                  type="button"
                  onClick={() => setNoteOpen((prev) => !prev)}
                  aria-expanded={noteOpen}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-teal-200 bg-teal-50/70 px-2.5 py-1 text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
                >
                  <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>
                    {noteOpen
                      ? checklistDetails?.hideNote ?? 'Hide Note'
                      : checklistDetails?.showNote ?? 'Educational Note'}
                  </span>
                  {noteOpen ? (
                    <ChevronUp className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              )}

              {sourceRefText && (
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>
                    {checklistDetails?.source ? `${checklistDetails.source}: ` : ''}
                    {sourceRefText}
                  </span>
                </span>
              )}
            </div>
          )}

          {noteOpen && educationalNoteText && (
            <div className="rounded-lg border border-teal-200/70 bg-teal-50/50 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-teal-900/50 dark:bg-teal-950/25 dark:text-slate-200">
              {checklistDetails?.educationalNote && (
                <span className="font-semibold text-teal-800 dark:text-teal-300">
                  {checklistDetails.educationalNote}:{' '}
                </span>
              )}
              {educationalNoteText}
            </div>
          )}
        </div>
      )}

      {isEditing && canEdit && (
        <div className="border-t border-slate-100 px-3.5 pt-2.5 pb-3.5 dark:border-slate-800/80">
          <textarea
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={editLabel ?? 'Edit step'}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm leading-relaxed text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
            {hasCustomOverride && onResetCustomText && (
              <button
                type="button"
                onClick={() => {
                  onResetCustomText(item.id);
                  setIsEditing(false);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{resetLabel ?? 'Reset'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="min-h-[38px] rounded-lg px-3 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {cancelLabel ?? 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[38px] rounded-lg bg-teal-700 px-3.5 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              {saveLabel ?? 'Save'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

