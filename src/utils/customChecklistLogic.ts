import {
  ChecklistSection,
  CustomChecklist,
  CustomChecklistItem,
  CustomChecklistSection,
  SpecialtyId,
} from '../types/clinical';

export function moveArrayItem<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length ||
    fromIndex === toIndex
  ) {
    return items;
  }
  const copy = [...items];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

export function createEmptyCustomChecklist(
  specialtyId: SpecialtyId = 'general',
  defaults?: { sectionTitle?: string; itemText?: string }
): CustomChecklist {
  const now = new Date().toISOString();
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id: `custom-chk-${uid}`,
    title: '',
    description: '',
    specialtyId,
    sections: [
      {
        id: `csec-${uid}-1`,
        title: defaults?.sectionTitle ?? 'Section 1',
        items: [
          {
            id: `citem-${uid}-1`,
            text: defaults?.itemText ?? '',
            description: '',
            critical: false,
          },
        ],
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
}

export function duplicateCustomChecklist(
  source: CustomChecklist,
  copySuffix: string
): CustomChecklist {
  const now = new Date().toISOString();
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  return {
    ...source,
    id: `custom-chk-${uid}`,
    title: `${source.title} (${copySuffix})`,
    sections: source.sections.map((sec, sIdx) => ({
      ...sec,
      id: `csec-${uid}-${sIdx + 1}`,
      items: sec.items.map((item, iIdx) => ({
        ...item,
        id: `citem-${uid}-${sIdx + 1}-${iIdx + 1}`,
      })),
    })),
    createdAt: now,
    updatedAt: now,
  };
}

export function sanitizeCustomChecklist(draft: CustomChecklist): CustomChecklist {
  const now = new Date().toISOString();
  const cleanSections: CustomChecklistSection[] = draft.sections
    .map((sec, sIdx) => {
      const cleanItems: CustomChecklistItem[] = sec.items
        .map((item) => ({
          ...item,
          text: item.text.trim(),
          description: item.description?.trim() || undefined,
        }))
        .filter((item) => item.text.length > 0);

      return {
        ...sec,
        title: sec.title.trim() || `Section ${sIdx + 1}`,
        items: cleanItems,
      };
    })
    .filter((sec) => sec.items.length > 0);

  return {
    ...draft,
    title: draft.title.trim(),
    description: draft.description.trim(),
    sections: cleanSections,
    updatedAt: now,
  };
}

export function validateCustomChecklist(draft: CustomChecklist): {
  valid: boolean;
  reason?: 'missing-title' | 'missing-items';
} {
  if (!draft.title.trim()) {
    return { valid: false, reason: 'missing-title' };
  }
  const hasAnyValidItem = draft.sections.some((sec) =>
    sec.items.some((item) => item.text.trim().length > 0)
  );
  if (!hasAnyValidItem) {
    return { valid: false, reason: 'missing-items' };
  }
  return { valid: true };
}

export function customChecklistToChecklistSections(
  checklist: CustomChecklist
): ChecklistSection[] {
  return checklist.sections.map((sec) => ({
    id: sec.id,
    title: { fa: sec.title, en: sec.title },
    items: sec.items.map((item) => ({
      id: item.id,
      text: { fa: item.text, en: item.text },
      detail: item.description
        ? { fa: item.description, en: item.description }
        : undefined,
      critical: item.critical,
    })),
  }));
}
