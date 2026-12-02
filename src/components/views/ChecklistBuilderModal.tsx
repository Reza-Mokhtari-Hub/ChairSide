import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { SPECIALTIES } from '../../data/specialties';
import { Translations } from '../../i18n/translations';
import { CustomChecklist, Language, SpecialtyId } from '../../types/clinical';
import {
  createEmptyCustomChecklist,
  moveArrayItem,
  sanitizeCustomChecklist,
  validateCustomChecklist,
} from '../../utils/customChecklistLogic';
import { Modal } from '../common/Modal';

interface ChecklistBuilderModalProps {
  open: boolean;
  initialChecklist: CustomChecklist | null;
  language: Language;
  t: Translations;
  onClose: () => void;
  onSave: (checklist: CustomChecklist) => void;
}

export const ChecklistBuilderModal: React.FC<ChecklistBuilderModalProps> = ({
  open,
  initialChecklist,
  language,
  t,
  onClose,
  onSave,
}) => {
  const [draft, setDraft] = useState<CustomChecklist>(() =>
    createEmptyCustomChecklist('general', {
      sectionTitle: t.customChecklistBuilder.sectionTitlePlaceholder,
    })
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    if (initialChecklist) {
      setDraft({
        ...initialChecklist,
        sections: initialChecklist.sections.map((s) => ({
          ...s,
          items: s.items.map((it) => ({ ...it })),
        })),
      });
    } else {
      setDraft(
        createEmptyCustomChecklist('general', {
          sectionTitle: language === 'fa' ? 'بخش ۱' : 'Section 1',
        })
      );
    }
  }, [initialChecklist, language, open]);

  const handleAddSection = () => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setDraft((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          id: `csec-${uid}`,
          title:
            language === 'fa'
              ? `بخش ${prev.sections.length + 1}`
              : `Section ${prev.sections.length + 1}`,
          items: [
            {
              id: `citem-${uid}-1`,
              text: '',
              description: '',
              critical: false,
            },
          ],
        },
      ],
    }));
  };

  const handleRemoveSection = (sectionId: string) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.filter((sec) => sec.id !== sectionId),
    }));
  };

  const handleMoveSection = (index: number, delta: -1 | 1) => {
    setDraft((prev) => ({
      ...prev,
      sections: moveArrayItem(prev.sections, index, index + delta),
    }));
  };

  const handleSectionTitleChange = (sectionId: string, title: string) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => (sec.id === sectionId ? { ...sec, title } : sec)),
    }));
  };

  const handleAddItem = (sectionId: string) => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              items: [
                ...sec.items,
                { id: `citem-${uid}`, text: '', description: '', critical: false },
              ],
            }
          : sec
      ),
    }));
  };

  const handleRemoveItem = (sectionId: string, itemId: string) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? { ...sec, items: sec.items.filter((item) => item.id !== itemId) }
          : sec
      ),
    }));
  };

  const handleMoveItem = (sectionId: string, index: number, delta: -1 | 1) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? { ...sec, items: moveArrayItem(sec.items, index, index + delta) }
          : sec
      ),
    }));
  };

  const handleUpdateItem = (
    sectionId: string,
    itemId: string,
    patch: { text?: string; description?: string; critical?: boolean }
  ) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              items: sec.items.map((item) =>
                item.id === itemId ? { ...item, ...patch } : item
              ),
            }
          : sec
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateCustomChecklist(draft);
    if (!check.valid) {
      setErrorMsg(
        check.reason === 'missing-title'
          ? t.customChecklistBuilder.validationMissingTitle
          : t.customChecklistBuilder.validationMissingItems
      );
      return;
    }
    const clean = sanitizeCustomChecklist(draft);
    onSave(clean);
    onClose();
  };

  return (
    <Modal
      open={open}
      title={
        initialChecklist
          ? t.customChecklistBuilder.editChecklist
          : t.customChecklistBuilder.createNew
      }
      closeLabel={t.close}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {errorMsg}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="custom-chk-title"
              className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.customChecklistBuilder.titleLabel}
            </label>
            <input
              id="custom-chk-title"
              type="text"
              value={draft.title}
              onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
              placeholder={t.customChecklistBuilder.titlePlaceholder}
              className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="custom-chk-specialty"
              className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              {t.customChecklistBuilder.specialtyLabel}
            </label>
            <select
              id="custom-chk-specialty"
              value={draft.specialtyId}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  specialtyId: e.target.value as SpecialtyId,
                }))
              }
              className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.title[language]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="custom-chk-desc"
            className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {t.customChecklistBuilder.descLabel}
          </label>
          <input
            id="custom-chk-desc"
            type="text"
            value={draft.description}
            onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
            placeholder={t.customChecklistBuilder.descPlaceholder}
            className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#0F2942] dark:text-white">
              {t.customChecklistBuilder.sectionsHeading} ({draft.sections.length})
            </h4>
            <button
              type="button"
              onClick={handleAddSection}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-50 px-3 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-200"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.customChecklistBuilder.addSection}</span>
            </button>
          </div>

          <div className="max-h-[46vh] space-y-4 overflow-y-auto pe-1">
            {draft.sections.map((section, secIdx) => (
              <div
                key={section.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={section.title}
                    onChange={(e) => handleSectionTitleChange(section.id, e.target.value)}
                    placeholder={t.customChecklistBuilder.sectionTitlePlaceholder}
                    aria-label={t.customChecklistBuilder.sectionTitleLabel}
                    className="min-h-[38px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-[#0F2942] focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-[#101D2E] dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleMoveSection(secIdx, -1)}
                    disabled={secIdx === 0}
                    aria-label={t.customChecklistBuilder.moveUp}
                    className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveSection(secIdx, 1)}
                    disabled={secIdx === draft.sections.length - 1}
                    aria-label={t.customChecklistBuilder.moveDown}
                    className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {draft.sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSection(section.id)}
                      aria-label={t.customChecklistBuilder.removeSection}
                      className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <div
                      key={item.id}
                      className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101D2E]"
                    >
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={item.text}
                          onChange={(e) =>
                            handleUpdateItem(section.id, item.id, { text: e.target.value })
                          }
                          placeholder={t.customChecklistBuilder.itemTextPlaceholder}
                          className="min-h-[36px] flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleMoveItem(section.id, itemIdx, -1)}
                          disabled={itemIdx === 0}
                          aria-label={t.customChecklistBuilder.moveUp}
                          className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-35 dark:hover:bg-slate-800"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveItem(section.id, itemIdx, 1)}
                          disabled={itemIdx === section.items.length - 1}
                          aria-label={t.customChecklistBuilder.moveDown}
                          className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-35 dark:hover:bg-slate-800"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {section.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(section.id, item.id)}
                            aria-label={t.customChecklistBuilder.removeItem}
                            className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={item.description ?? ''}
                          onChange={(e) =>
                            handleUpdateItem(section.id, item.id, { description: e.target.value })
                          }
                          placeholder={t.customChecklistBuilder.itemDescPlaceholder}
                          className="min-h-[32px] flex-1 rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 text-[11px] text-slate-700 focus:border-teal-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-rose-700 dark:text-rose-300">
                          <input
                            type="checkbox"
                            checked={Boolean(item.critical)}
                            onChange={(e) =>
                              handleUpdateItem(section.id, item.id, {
                                critical: e.target.checked,
                              })
                            }
                            className="h-3.5 w-3.5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                          />
                          <span>{t.customChecklistBuilder.criticalToggle}</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleAddItem(section.id)}
                  className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.customChecklistBuilder.addItem}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.settings.cancel}
          </button>
          <button
            type="submit"
            className="min-h-[42px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {t.customChecklistBuilder.saveChecklist}
          </button>
        </div>
      </form>
    </Modal>
  );
};
