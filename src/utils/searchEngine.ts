import {
  ChecklistSection,
  ClinicalGuide,
  DentalInstrument,
  DentalMaterial,
  Language,
  Specialty,
  SpecialtyId,
  StandaloneChecklist,
  Subcategory,
} from '../types/clinical';

function resolveGuideChecklistSections(guide: ClinicalGuide): ChecklistSection[] {
  if (guide.checklistSections && guide.checklistSections.length > 0) {
    return guide.checklistSections;
  }
  const sections: ChecklistSection[] = [];
  if (guide.preparationChecklist.length > 0) {
    sections.push({
      id: `${guide.id}-sec-prep`,
      title: { fa: 'آماده‌سازی پیش از درمان', en: 'Pre-Procedure Preparation' },
      items: guide.preparationChecklist,
    });
  }
  if (guide.procedureChecklist.length > 0) {
    sections.push({
      id: `${guide.id}-sec-proc`,
      title: { fa: 'مراحل اجرا', en: 'Procedure Reference' },
      items: guide.procedureChecklist,
    });
  }
  return sections;
}

export type SearchResultCategory = 'all' | 'guides' | 'checklists' | 'materials' | 'instruments';

export interface ChecklistReferenceResult {
  refId: string;
  kind: 'standalone' | 'guide-section';
  specialtyId: SpecialtyId;
  title: { fa: string; en: string };
  subtitle: { fa: string; en: string };
  itemCount: number;
  guideId?: string;
  sectionId?: string;
  checklistId?: string;
}

export interface GlobalSearchResults {
  guides: ClinicalGuide[];
  checklists: ChecklistReferenceResult[];
  materials: DentalMaterial[];
  instruments: DentalInstrument[];
  totalCount: number;
}

export interface GlobalSearchFilters {
  category?: SearchResultCategory;
  specialtyId?: SpecialtyId | 'all';
  favoritesOnly?: boolean;
  favoriteGuideIds?: string[];
  favoriteChecklistRefs?: string[];
  favoriteMaterialIds?: string[];
  favoriteInstrumentIds?: string[];
}

export function makeGuideSectionChecklistRef(guideId: string, sectionId: string): string {
  return `guide::${guideId}::${sectionId}`;
}

export function parseGuideSectionChecklistRef(
  refId: string
): { guideId: string; sectionId: string } | null {
  if (!refId.startsWith('guide::')) return null;
  const parts = refId.split('::');
  if (parts.length !== 3 || !parts[1] || !parts[2]) return null;
  return { guideId: parts[1], sectionId: parts[2] };
}

/**
 * Normalizes Persian, Arabic, and English text for tolerant offline search:
 * - Maps Arabic Yeh/Alef Maksura (ي, ى, ئ) -> Persian ی
 * - Maps Arabic Kaf (ك) -> Persian ک
 * - Maps Teh Marbuta (ة) -> ه and Alef variants (أ, إ, آ, ٱ) -> ا
 * - Removes Arabic diacritics (tashkeel) and tatweel (ـ)
 * - Normalizes ZWNJ (\u200c), punctuation, hyphens, slashes, and whitespace
 * - Converts Persian/Arabic digits to ASCII digits
 */
export function normalizeSearchText(input: string): string {
  if (!input) return '';
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u064A\u0649\u0626]/g, 'ی')
    .replace(/\u0643/g, 'ک')
    .replace(/[\u0622\u0623\u0625\u0671]/g, 'ا')
    .replace(/\u0629/g, 'ه')
    .replace(/\u0624/g, 'و')
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u200C\u200D\u00A0\-_/\\|.,،؛:()[\]{}«»"'`]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeCompactSearchText(input: string): string {
  return normalizeSearchText(input).replace(/\s+/g, '');
}

export function matchesNormalizedQuery(haystack: string, rawQuery: string): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;

  const normalizedHaystack = normalizeSearchText(haystack);
  if (normalizedHaystack.includes(normalizedQuery)) {
    return true;
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length > 1 && tokens.every((token) => normalizedHaystack.includes(token))) {
    return true;
  }

  // Handle joined vs spaced words (e.g. "درمانریشه" vs "درمان ریشه" or "می شود" vs "میشود")
  const compactQuery = normalizedQuery.replace(/\s+/g, '');
  if (compactQuery.length >= 2) {
    const compactHaystack = normalizedHaystack.replace(/\s+/g, '');
    if (compactHaystack.includes(compactQuery)) {
      return true;
    }
  }

  return false;
}

function scoreGuideMatch(
  guide: ClinicalGuide,
  specialty: Specialty | undefined,
  subcategory: Subcategory | undefined,
  rawQuery: string
): number {
  const q = normalizeSearchText(rawQuery);
  if (!q) return 1;

  const titleText = normalizeSearchText(`${guide.title.fa} ${guide.title.en}`);
  const termText = normalizeSearchText(guide.englishTerminology);
  const metaText = normalizeSearchText(
    `${specialty?.title.fa ?? ''} ${specialty?.title.en ?? ''} ${subcategory?.title.fa ?? ''} ${subcategory?.title.en ?? ''} ${guide.tags.join(' ')}`
  );
  const equipmentText = normalizeSearchText(
    [
      ...guide.requiredInstruments.flatMap((i) => [i.fa, i.en]),
      ...guide.materials.flatMap((m) => [m.fa, m.en]),
    ].join(' ')
  );
  const checklistText = normalizeSearchText(
    resolveGuideChecklistSections(guide)
      .flatMap((sec) => [
        sec.title.fa,
        sec.title.en,
        ...sec.items.flatMap((item) => [
          item.text.fa,
          item.text.en,
          item.detail?.fa ?? '',
          item.detail?.en ?? '',
          item.warning?.fa ?? '',
          item.warning?.en ?? '',
          item.educationalNote?.fa ?? '',
          item.educationalNote?.en ?? '',
        ]),
      ])
      .join(' ')
  );
  const bodyText = normalizeSearchText(
    [
      guide.summary?.fa ?? '',
      guide.summary?.en ?? '',
      guide.description.fa,
      guide.description.en,
      guide.purpose.fa,
      guide.purpose.en,
      ...(guide.indications ?? []).flatMap((i) => [i.fa, i.en]),
      ...(guide.equipmentPreparation ?? []).flatMap((e) => [e.fa, e.en]),
      ...(guide.contentSections ?? []).flatMap((cs) => [
        cs.title.fa,
        cs.title.en,
        cs.body.fa,
        cs.body.en,
        ...(cs.bullets ?? []).flatMap((b) => [b.fa, b.en]),
        cs.clinicalNote?.fa ?? '',
        cs.clinicalNote?.en ?? '',
      ]),
      ...(guide.qualityControl ?? []).flatMap((q) => [q.fa, q.en]),
      ...(guide.troubleshooting ?? []).flatMap((tr) => [tr.fa, tr.en]),
      ...(guide.documentation ?? []).flatMap((d) => [d.fa, d.en]),
      ...(guide.warnings ?? []).flatMap((w) => [w.fa, w.en]),
      ...guide.safetyNotes.flatMap((s) => [s.fa, s.en]),
      ...guide.commonMistakes.flatMap((c) => [c.fa, c.en]),
      ...(guide.contraindications ?? []).flatMap((c) => [c.fa, c.en]),
      ...(guide.patientFactors ?? []).flatMap((p) => [p.fa, p.en]),
    ].join(' ')
  );

  const combined = `${titleText} ${termText} ${metaText} ${equipmentText} ${checklistText} ${bodyText}`;
  if (!matchesNormalizedQuery(combined, q)) {
    return 0;
  }

  let score = 10;
  if (matchesNormalizedQuery(titleText, q)) score += 60;
  if (matchesNormalizedQuery(termText, q)) score += 45;
  if (matchesNormalizedQuery(metaText, q)) score += 30;
  if (matchesNormalizedQuery(equipmentText, q)) score += 20;
  if (matchesNormalizedQuery(checklistText, q)) score += 15;
  return score;
}

export function buildAllChecklistReferences(
  guides: ClinicalGuide[],
  standaloneChecklists: StandaloneChecklist[],
  specialtyMap: Map<SpecialtyId, Specialty>
): ChecklistReferenceResult[] {
  const results: ChecklistReferenceResult[] = [];

  for (const chk of standaloneChecklists) {
    const spec = specialtyMap.get(chk.specialtyId);
    results.push({
      refId: chk.id,
      kind: 'standalone',
      specialtyId: chk.specialtyId,
      title: chk.title,
      subtitle: {
        fa: `${spec?.title.fa ?? ''} · چک‌لیست مستقل`,
        en: `${spec?.title.en ?? ''} · Standalone Checklist`,
      },
      itemCount: chk.items.length,
      checklistId: chk.id,
    });
  }

  for (const guide of guides) {
    const sections: ChecklistSection[] = resolveGuideChecklistSections(guide);
    for (const sec of sections) {
      results.push({
        refId: makeGuideSectionChecklistRef(guide.id, sec.id),
        kind: 'guide-section',
        specialtyId: guide.specialtyId,
        title: sec.title,
        subtitle: guide.title,
        itemCount: sec.items.length,
        guideId: guide.id,
        sectionId: sec.id,
      });
    }
  }

  return results;
}

export function executeGlobalSearch(
  rawQuery: string,
  datasets: {
    guides: ClinicalGuide[];
    specialties: Specialty[];
    subcategories: Subcategory[];
    standaloneChecklists: StandaloneChecklist[];
    materials: DentalMaterial[];
    instruments: DentalInstrument[];
  },
  filters: GlobalSearchFilters = {}
): GlobalSearchResults {
  const {
    category = 'all',
    specialtyId = 'all',
    favoritesOnly = false,
    favoriteGuideIds = [],
    favoriteChecklistRefs = [],
    favoriteMaterialIds = [],
    favoriteInstrumentIds = [],
  } = filters;

  const trimmed = normalizeSearchText(rawQuery);
  const specialtyMap = new Map(datasets.specialties.map((s) => [s.id, s]));
  const subcategoryMap = new Map(datasets.subcategories.map((s) => [s.id, s]));

  const favGuidesSet = new Set(favoriteGuideIds);
  const favChecklistsSet = new Set(favoriteChecklistRefs);
  const favMaterialsSet = new Set(favoriteMaterialIds);
  const favInstrumentsSet = new Set(favoriteInstrumentIds);

  // 1. Guides
  const matchedGuidesScored: Array<{ guide: ClinicalGuide; score: number }> = [];
  if (category === 'all' || category === 'guides') {
    for (const guide of datasets.guides) {
      if (specialtyId !== 'all' && guide.specialtyId !== specialtyId) continue;
      if (favoritesOnly && !favGuidesSet.has(guide.id)) continue;

      const score = scoreGuideMatch(
        guide,
        specialtyMap.get(guide.specialtyId),
        subcategoryMap.get(guide.subcategoryId),
        trimmed
      );
      if (score > 0) {
        matchedGuidesScored.push({ guide, score });
      }
    }
    matchedGuidesScored.sort((a, b) => b.score - a.score);
  }

  // 2. Checklists (Standalone + Guide Sections)
  const matchedChecklists: ChecklistReferenceResult[] = [];
  if (category === 'all' || category === 'checklists') {
    for (const chk of datasets.standaloneChecklists) {
      if (specialtyId !== 'all' && chk.specialtyId !== specialtyId) continue;
      if (favoritesOnly && !favChecklistsSet.has(chk.id)) continue;

      const spec = specialtyMap.get(chk.specialtyId);
      const haystack = [
        chk.title.fa,
        chk.title.en,
        chk.description.fa,
        chk.description.en,
        spec?.title.fa ?? '',
        spec?.title.en ?? '',
        ...chk.items.flatMap((i) => [i.text.fa, i.text.en]),
      ].join(' ');

      if (!trimmed || matchesNormalizedQuery(haystack, trimmed)) {
        matchedChecklists.push({
          refId: chk.id,
          kind: 'standalone',
          specialtyId: chk.specialtyId,
          title: chk.title,
          subtitle: {
            fa: `${spec?.title.fa ?? ''} · چک‌لیست مستقل`,
            en: `${spec?.title.en ?? ''} · Standalone Checklist`,
          },
          itemCount: chk.items.length,
          checklistId: chk.id,
        });
      }
    }

    for (const guide of datasets.guides) {
      if (specialtyId !== 'all' && guide.specialtyId !== specialtyId) continue;
      const spec = specialtyMap.get(guide.specialtyId);
      const sections = resolveGuideChecklistSections(guide);
      for (const sec of sections) {
        const refId = makeGuideSectionChecklistRef(guide.id, sec.id);
        if (favoritesOnly && !favChecklistsSet.has(refId)) continue;

        const haystack = [
          sec.title.fa,
          sec.title.en,
          guide.title.fa,
          guide.title.en,
          guide.englishTerminology,
          spec?.title.fa ?? '',
          spec?.title.en ?? '',
          ...sec.items.flatMap((item) => [item.text.fa, item.text.en]),
        ].join(' ');

        if (!trimmed || matchesNormalizedQuery(haystack, trimmed)) {
          matchedChecklists.push({
            refId,
            kind: 'guide-section',
            specialtyId: guide.specialtyId,
            title: sec.title,
            subtitle: guide.title,
            itemCount: sec.items.length,
            guideId: guide.id,
            sectionId: sec.id,
          });
        }
      }
    }
  }

  // 3. Dental Materials (when specialtyId === 'all' or matches guide tags/domain)
  const matchedMaterials: DentalMaterial[] = [];
  if (category === 'all' || category === 'materials') {
    for (const mat of datasets.materials) {
      if (favoritesOnly && !favMaterialsSet.has(mat.id)) continue;
      if (specialtyId !== 'all') {
        const matSpecMap: Record<DentalMaterial['category'], SpecialtyId[]> = {
          restorative: ['restorative', 'dental-materials', 'pediatric'],
          endodontic: ['endodontics', 'dental-materials'],
          impression: ['prosthodontics', 'orthodontics', 'dental-materials'],
          cement: ['prosthodontics', 'restorative', 'dental-materials'],
          preventive: ['pediatric', 'general', 'dental-materials'],
          adhesive: ['restorative', 'prosthodontics', 'orthodontics', 'dental-materials'],
        };
        if (!matSpecMap[mat.category].includes(specialtyId)) continue;
      }

      const haystack = [
        mat.name.fa,
        mat.name.en,
        mat.englishName,
        mat.composition.fa,
        mat.composition.en,
        mat.indications.fa,
        mat.indications.en,
        mat.commonApplications.fa,
        mat.commonApplications.en,
        mat.handlingNotes.fa,
        mat.handlingNotes.en,
        mat.storageRequirements.fa,
        mat.storageRequirements.en,
      ].join(' ');

      if (!trimmed || matchesNormalizedQuery(haystack, trimmed)) {
        matchedMaterials.push(mat);
      }
    }
  }

  // 4. Instruments
  const matchedInstruments: DentalInstrument[] = [];
  if (category === 'all' || category === 'instruments') {
    for (const inst of datasets.instruments) {
      if (favoritesOnly && !favInstrumentsSet.has(inst.id)) continue;
      if (specialtyId !== 'all') {
        const matchesDirectSpecialty =
          inst.specialtyId === specialtyId ||
          (inst.relatedSpecialties?.includes(specialtyId) ?? false);
        const instSpecMap: Record<DentalInstrument['category'], SpecialtyId[]> = {
          diagnostic: ['general', 'periodontics', 'endodontics', 'pediatric'],
          endodontic: ['endodontics'],
          surgical: ['oral-surgery', 'periodontics'],
          restorative: ['restorative', 'prosthodontics'],
          periodontal: ['periodontics'],
          prosthodontic: ['prosthodontics', 'restorative'],
          orthodontic: ['orthodontics', 'pediatric'],
        };
        if (!matchesDirectSpecialty && !instSpecMap[inst.category].includes(specialtyId)) continue;
      }

      const haystack = [
        inst.name.fa,
        inst.name.en,
        inst.englishName,
        inst.primaryUse.fa,
        inst.primaryUse.en,
        inst.usageNotes.fa,
        inst.usageNotes.en,
        inst.sterilization.fa,
        inst.sterilization.en,
        inst.clinicalTip.fa,
        inst.clinicalTip.en,
        ...inst.associatedMaterials,
        ...inst.tags,
      ].join(' ');

      if (!trimmed || matchesNormalizedQuery(haystack, trimmed)) {
        matchedInstruments.push(inst);
      }
    }
  }

  const guides = matchedGuidesScored.map((item) => item.guide);
  return {
    guides,
    checklists: matchedChecklists,
    materials: matchedMaterials,
    instruments: matchedInstruments,
    totalCount:
      guides.length +
      matchedChecklists.length +
      matchedMaterials.length +
      matchedInstruments.length,
  };
}

export function getSearchSuggestions(
  rawQuery: string,
  language: Language,
  datasets: {
    guides: ClinicalGuide[];
    specialties: Specialty[];
    materials: DentalMaterial[];
    instruments: DentalInstrument[];
  },
  limit = 6
): string[] {
  const defaultSuggestionsFa = [
    'درمان ریشه',
    'کامپوزیت خلفی',
    'رابردم',
    'بی‌حسی IANB',
    'روکش و قالب‌گیری',
    'اورژانس مطب',
  ];
  const defaultSuggestionsEn = [
    'Root Canal',
    'Posterior Composite',
    'Rubber Dam',
    'IANB Anesthesia',
    'Crown Impression',
    'Medical Emergency',
  ];

  const q = normalizeSearchText(rawQuery);
  if (!q) {
    return (language === 'fa' ? defaultSuggestionsFa : defaultSuggestionsEn).slice(0, limit);
  }

  const candidates = new Set<string>();
  for (const spec of datasets.specialties) {
    const label = spec.title[language];
    if (matchesNormalizedQuery(`${spec.title.fa} ${spec.title.en}`, q)) {
      candidates.add(label);
    }
  }
  for (const guide of datasets.guides) {
    if (
      matchesNormalizedQuery(
        `${guide.title.fa} ${guide.title.en} ${guide.englishTerminology} ${guide.tags.join(' ')}`,
        q
      )
    ) {
      candidates.add(guide.title[language]);
    }
    if (candidates.size >= limit * 2) break;
  }
  for (const mat of datasets.materials) {
    if (matchesNormalizedQuery(`${mat.name.fa} ${mat.name.en} ${mat.englishName}`, q)) {
      candidates.add(mat.name[language]);
    }
  }
  for (const inst of datasets.instruments) {
    if (matchesNormalizedQuery(`${inst.name.fa} ${inst.name.en} ${inst.englishName}`, q)) {
      candidates.add(inst.name[language]);
    }
  }

  return Array.from(candidates).slice(0, limit);
}
