import {
  AppSettings,
  BackupPayload,
  ChecklistItem,
  ChecklistProgressMap,
  ChecklistSection,
  ChecklistSession,
  ClinicalGuide,
  CustomGuideStepsMap,
  DifficultyLevel,
  GuideReviewStatusMap,
  Language,
  LocalizedText,
  SpecialtyId,
  Subcategory,
  VerificationStatus,
} from '../types/clinical';
import { SPECIALTIES } from '../data/specialties';
import { SUBCATEGORIES } from '../data/subcategories';
import { matchesNormalizedQuery } from './searchEngine';

export interface ChecklistProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

export interface DetailedChecklistProgressStats extends ChecklistProgressStats {
  remaining: number;
  isComplete: boolean;
}

export function getGuideChecklistSections(guide: ClinicalGuide): ChecklistSection[] {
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

export function getChecklistItemsFromSections(sections: ChecklistSection[]): ChecklistItem[] {
  return sections.flatMap((section) => section.items);
}

export function calculateChecklistProgress(
  items: ChecklistItem[],
  checkedIds: string[]
): ChecklistProgressStats {
  const total = items.length;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }
  const checkedSet = new Set(checkedIds);
  const completed = items.reduce((count, item) => (checkedSet.has(item.id) ? count + 1 : count), 0);
  const percentage = Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function calculateDetailedChecklistProgress(
  items: ChecklistItem[],
  checkedIds: string[]
): DetailedChecklistProgressStats {
  const base = calculateChecklistProgress(items, checkedIds);
  const remaining = Math.max(0, base.total - base.completed);
  const isComplete = base.total > 0 && remaining === 0;
  return { ...base, remaining, isComplete };
}

export function calculateGuideTotalProgress(
  guide: ClinicalGuide,
  progressMap: ChecklistProgressMap
): DetailedChecklistProgressStats {
  const sections = getGuideChecklistSections(guide);
  const allItems = getChecklistItemsFromSections(sections);
  const checkedIds = progressMap[guide.id] ?? [];
  return calculateDetailedChecklistProgress(allItems, checkedIds);
}

export function toggleChecklistItem(
  currentCheckedIds: string[],
  itemId: string
): string[] {
  const exists = currentCheckedIds.includes(itemId);
  if (exists) {
    return currentCheckedIds.filter((id) => id !== itemId);
  }
  return [...currentCheckedIds, itemId];
}

export function resetSectionCheckedIds(
  currentCheckedIds: string[],
  sectionItems: ChecklistItem[]
): string[] {
  const sectionIds = new Set(sectionItems.map((item) => item.id));
  return currentCheckedIds.filter((id) => !sectionIds.has(id));
}

export function getActiveSession(sessions: ChecklistSession[]): ChecklistSession | undefined {
  return sessions.find((s) => s.status === 'active');
}

export function getCompletedSessions(sessions: ChecklistSession[]): ChecklistSession[] {
  return sessions.filter((s) => s.status === 'completed');
}

export function startChecklistSession(
  sessions: ChecklistSession[],
  targetId: string,
  targetTitle: LocalizedText,
  totalCount: number,
  completedCount: number,
  nowIso = new Date().toISOString()
): ChecklistSession[] {
  const existingActive = getActiveSession(sessions);
  if (existingActive) {
    return syncActiveSessionProgress(sessions, completedCount, totalCount);
  }
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const newSession: ChecklistSession = {
    id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    targetId,
    targetTitle,
    startedAt: nowIso,
    status: 'active',
    completedCount,
    totalCount,
    percentage,
  };
  return [newSession, ...sessions];
}

export function syncActiveSessionProgress(
  sessions: ChecklistSession[],
  completedCount: number,
  totalCount: number
): ChecklistSession[] {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return sessions.map((session) =>
    session.status === 'active'
      ? {
          ...session,
          completedCount,
          totalCount,
          percentage,
        }
      : session
  );
}

export function completeActiveChecklistSession(
  sessions: ChecklistSession[],
  completedCount: number,
  totalCount: number,
  nowIso = new Date().toISOString()
): ChecklistSession[] {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return sessions.map((session) =>
    session.status === 'active'
      ? {
          ...session,
          status: 'completed',
          completedAt: nowIso,
          completedCount,
          totalCount,
          percentage,
        }
      : session
  );
}

export function resetAndStartNewChecklistSession(
  sessions: ChecklistSession[],
  targetId: string,
  targetTitle: LocalizedText,
  totalCount: number,
  nowIso = new Date().toISOString()
): ChecklistSession[] {
  const archived = sessions.map((session) =>
    session.status === 'active'
      ? {
          ...session,
          status: 'completed' as const,
          completedAt: session.completedAt ?? nowIso,
        }
      : session
  );
  const fresh: ChecklistSession = {
    id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    targetId,
    targetTitle,
    startedAt: nowIso,
    status: 'active',
    completedCount: 0,
    totalCount,
    percentage: 0,
  };
  return [fresh, ...archived].slice(0, 25);
}

export const VALID_REVIEW_STATUSES: VerificationStatus[] = [
  'draft',
  'source-required',
  'needs-clinical-review',
  'clinically-reviewed',
  'published',
];

export function normalizeReviewStatus(
  status: string | undefined,
  fallback: VerificationStatus = 'draft'
): VerificationStatus {
  if (!status) return fallback;
  if (status === 'reviewed') return 'clinically-reviewed';
  if ((VALID_REVIEW_STATUSES as string[]).includes(status)) {
    return status as VerificationStatus;
  }
  return fallback;
}

export function getEffectiveVerificationStatus(
  guide: ClinicalGuide,
  reviewStatuses: GuideReviewStatusMap = {}
): VerificationStatus {
  const override = reviewStatuses[guide.id];
  if (override) {
    return normalizeReviewStatus(override, guide.reviewStatus ?? guide.verificationStatus);
  }
  return normalizeReviewStatus(guide.reviewStatus ?? guide.verificationStatus);
}

export function getEffectiveStepText(
  guideId: string,
  item: ChecklistItem,
  lang: Language,
  customSteps: CustomGuideStepsMap = {}
): string {
  const override = customSteps[guideId]?.[item.id];
  if (typeof override === 'string' && override.trim().length > 0) {
    return override;
  }
  return item.text[lang];
}

export interface SearchGuidesOptions {
  subcategoryId?: string | 'all';
  verificationStatus?: VerificationStatus | 'all';
  reviewStatuses?: GuideReviewStatusMap;
  favoritesOnly?: boolean;
  favoriteIds?: string[];
}

const SPECIALTY_BY_ID = new Map(SPECIALTIES.map((s) => [s.id, s]));
const SUBCATEGORY_BY_ID = new Map(SUBCATEGORIES.map((s) => [s.id, s]));

export function searchGuides(
  guides: ClinicalGuide[],
  query: string,
  specialtyId?: SpecialtyId | 'all',
  difficulty?: DifficultyLevel | 'all',
  options: SearchGuidesOptions = {}
): ClinicalGuide[] {
  const trimmed = query.trim();
  const {
    subcategoryId = 'all',
    verificationStatus = 'all',
    reviewStatuses = {},
    favoritesOnly = false,
    favoriteIds = [],
  } = options;
  const favSet = favoritesOnly ? new Set(favoriteIds) : null;

  return guides.filter((guide) => {
    if (favSet && !favSet.has(guide.id)) {
      return false;
    }
    if (specialtyId && specialtyId !== 'all' && guide.specialtyId !== specialtyId) {
      return false;
    }
    if (subcategoryId && subcategoryId !== 'all' && guide.subcategoryId !== subcategoryId) {
      return false;
    }
    if (difficulty && difficulty !== 'all' && guide.difficulty !== difficulty) {
      return false;
    }
    if (verificationStatus && verificationStatus !== 'all') {
      const effectiveStatus = getEffectiveVerificationStatus(guide, reviewStatuses);
      if (effectiveStatus !== normalizeReviewStatus(verificationStatus)) {
        return false;
      }
    }
    if (!trimmed) {
      return true;
    }

    const spec = SPECIALTY_BY_ID.get(guide.specialtyId);
    const sub = SUBCATEGORY_BY_ID.get(guide.subcategoryId);
    const sections = getGuideChecklistSections(guide);

    const searchableText = [
      guide.title.fa,
      guide.title.en,
      guide.englishTerminology,
      spec?.title.fa ?? '',
      spec?.title.en ?? '',
      sub?.title.fa ?? '',
      sub?.title.en ?? '',
      guide.summary?.fa ?? '',
      guide.summary?.en ?? '',
      guide.description.fa,
      guide.description.en,
      guide.purpose.fa,
      guide.purpose.en,
      ...guide.tags,
      ...(guide.indications ?? []).flatMap((i) => [i.fa, i.en]),
      ...guide.materials.flatMap((m) => [m.fa, m.en]),
      ...guide.requiredInstruments.flatMap((i) => [i.fa, i.en]),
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
      ...sections.flatMap((sec) => [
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
      ]),
      ...(guide.qualityControl ?? []).flatMap((q) => [q.fa, q.en]),
      ...(guide.troubleshooting ?? []).flatMap((tr) => [tr.fa, tr.en]),
      ...(guide.documentation ?? []).flatMap((d) => [d.fa, d.en]),
      ...(guide.warnings ?? []).flatMap((w) => [w.fa, w.en]),
      ...guide.safetyNotes.flatMap((s) => [s.fa, s.en]),
      ...guide.commonMistakes.flatMap((c) => [c.fa, c.en]),
      ...(guide.contraindications ?? []).flatMap((c) => [c.fa, c.en]),
      ...(guide.patientFactors ?? []).flatMap((p) => [p.fa, p.en]),
    ].join(' ');

    return matchesNormalizedQuery(searchableText, trimmed);
  });
}

export function validateGuideLibraryIntegrity(
  guides: ClinicalGuide[],
  subcategories: Subcategory[]
): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const subcategoryMap = new Map(subcategories.map((sub) => [sub.id, sub]));
  const coveredSubcategories = new Set<string>();

  for (const guide of guides) {
    if (!guide.id.trim()) errors.push('Guide missing id');
    if (seenIds.has(guide.id)) errors.push(`Duplicate guide id: ${guide.id}`);
    seenIds.add(guide.id);

    if (!guide.title.fa.trim() || !guide.title.en.trim()) {
      errors.push(`Guide ${guide.id} missing bilingual title`);
    }
    if (!guide.description.fa.trim() || !guide.description.en.trim()) {
      errors.push(`Guide ${guide.id} missing description`);
    }
    if (!guide.purpose.fa.trim() || !guide.purpose.en.trim()) {
      errors.push(`Guide ${guide.id} missing purpose`);
    }
    if (!guide.lastUpdated.trim()) {
      errors.push(`Guide ${guide.id} missing lastUpdated`);
    }
    if (!(VALID_REVIEW_STATUSES as string[]).includes(guide.verificationStatus)) {
      errors.push(`Guide ${guide.id} invalid verificationStatus`);
    }
    if (guide.guideType !== 'anatomy' && guide.requiredInstruments.length === 0) {
      errors.push(`Guide ${guide.id} has no requiredInstruments`);
    }
    if (guide.guideType !== 'anatomy' && guide.materials.length === 0) {
      errors.push(`Guide ${guide.id} has no materials`);
    }
    const sections = getGuideChecklistSections(guide);
    if (sections.length < 2) {
      errors.push(`Guide ${guide.id} missing multi-section checklistSections`);
    } else {
      for (const section of sections) {
        if (!section.items || section.items.length === 0) {
          errors.push(`Guide ${guide.id} section ${section.id} has no items`);
        }
      }
    }
    if (guide.safetyNotes.length === 0 && (guide.warnings?.length ?? 0) === 0) {
      errors.push(`Guide ${guide.id} has no safetyNotes`);
    }
    if (guide.commonMistakes.length === 0) {
      errors.push(`Guide ${guide.id} has no commonMistakes`);
    }

    const sub = subcategoryMap.get(guide.subcategoryId);
    if (!sub) {
      errors.push(`Guide ${guide.id} references unknown subcategory ${guide.subcategoryId}`);
    } else if (sub.specialtyId !== guide.specialtyId) {
      errors.push(
        `Guide ${guide.id} specialty ${guide.specialtyId} mismatches subcategory ${sub.id} (${sub.specialtyId})`
      );
    } else {
      coveredSubcategories.add(sub.id);
    }
  }

  for (const sub of subcategories) {
    if (!coveredSubcategories.has(sub.id)) {
      errors.push(`Subcategory ${sub.id} (${sub.specialtyId}) has no associated guide`);
    }
  }

  return errors;
}

export function getGuidesByIds(guides: ClinicalGuide[], ids: string[]): ClinicalGuide[] {
  const map = new Map(guides.map((g) => [g.id, g]));
  return ids.map((id) => map.get(id)).filter((g): g is ClinicalGuide => Boolean(g));
}

export function pushRecentId(list: string[], id: string, maxItems = 6): string[] {
  const filtered = list.filter((item) => item !== id);
  return [id, ...filtered].slice(0, maxItems);
}

export interface AnesthesiaDoseResult {
  maxMg: number;
  maxCartridges: number;
}

export type AnestheticAgent = 'lidocaine_2_epi' | 'articaine_4_epi' | 'mepivacaine_3_plain';

const AGENT_SPECS: Record<
  AnestheticAgent,
  { mgPerKg: number; absoluteMaxMg: number; mgPerCartridge: number }
> = {
  lidocaine_2_epi: { mgPerKg: 7.0, absoluteMaxMg: 500, mgPerCartridge: 36 },
  articaine_4_epi: { mgPerKg: 7.0, absoluteMaxMg: 500, mgPerCartridge: 72 },
  mepivacaine_3_plain: { mgPerKg: 6.6, absoluteMaxMg: 400, mgPerCartridge: 54 },
};

export function calculateMaxAnestheticDose(
  weightKg: number,
  agent: AnestheticAgent
): AnesthesiaDoseResult {
  const safeWeight = Number.isFinite(weightKg) ? Math.max(0, Math.min(200, weightKg)) : 0;
  const spec = AGENT_SPECS[agent];
  const calculated = Math.min(safeWeight * spec.mgPerKg, spec.absoluteMaxMg);
  const maxMg = Math.round(calculated);
  const maxCartridges = Math.floor((calculated / spec.mgPerCartridge) * 10) / 10;
  return { maxMg, maxCartridges };
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function stripUnsafeKeys<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => stripUnsafeKeys(item)) as unknown as T;
  }
  if (isPlainObject(input)) {
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(input)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      clean[key] = stripUnsafeKeys(val);
    }
    return clean as T;
  }
  return input;
}

export type BackupValidationResult =
  | {
      ok: true;
      payload: BackupPayload;
      migratedFromVersion: number;
    }
  | {
      ok: false;
      reason: 'invalid-shape' | 'unsupported-version' | 'invalid-settings';
    };

export function migrateAndValidateBackupPayload(value: unknown): BackupValidationResult {
  if (!isPlainObject(value)) {
    return { ok: false, reason: 'invalid-shape' };
  }

  const sanitized = stripUnsafeKeys(value as Record<string, unknown>);
  const rawVersion = sanitized.version;
  if (typeof rawVersion !== 'number' || !Number.isInteger(rawVersion) || rawVersion < 1) {
    return { ok: false, reason: 'unsupported-version' };
  }
  if (rawVersion > 4) {
    return { ok: false, reason: 'unsupported-version' };
  }

  if (!isPlainObject(sanitized.settings)) {
    return { ok: false, reason: 'invalid-settings' };
  }
  const rawSettings = sanitized.settings as Partial<AppSettings>;
  if (rawSettings.language !== 'fa' && rawSettings.language !== 'en') {
    return { ok: false, reason: 'invalid-settings' };
  }
  if (rawSettings.theme !== 'light' && rawSettings.theme !== 'dark') {
    return { ok: false, reason: 'invalid-settings' };
  }
  if (
    rawSettings.fontScale !== 'sm' &&
    rawSettings.fontScale !== 'md' &&
    rawSettings.fontScale !== 'lg'
  ) {
    return { ok: false, reason: 'invalid-settings' };
  }

  const normalizedSettings: AppSettings = {
    language: rawSettings.language,
    theme: rawSettings.theme,
    fontScale: rawSettings.fontScale,
    offlineAutoCache:
      typeof rawSettings.offlineAutoCache === 'boolean' ? rawSettings.offlineAutoCache : true,
    showEnglishTerminology:
      typeof rawSettings.showEnglishTerminology === 'boolean'
        ? rawSettings.showEnglishTerminology
        : true,
    compactChecklistMode: Boolean(rawSettings.compactChecklistMode),
  };

  if (!isStringArray(sanitized.favorites)) return { ok: false, reason: 'invalid-shape' };
  if (!isStringArray(sanitized.recentGuides)) return { ok: false, reason: 'invalid-shape' };
  if (!isStringArray(sanitized.recentChecklists)) return { ok: false, reason: 'invalid-shape' };
  if (!isPlainObject(sanitized.checklistProgress)) return { ok: false, reason: 'invalid-shape' };
  if (!isPlainObject(sanitized.guideNotes)) return { ok: false, reason: 'invalid-shape' };
  if (!Array.isArray(sanitized.standaloneNotes)) return { ok: false, reason: 'invalid-shape' };

  for (const note of sanitized.standaloneNotes) {
    if (
      !isPlainObject(note) ||
      typeof note.id !== 'string' ||
      typeof note.title !== 'string' ||
      typeof note.content !== 'string'
    ) {
      return { ok: false, reason: 'invalid-shape' };
    }
  }

  if (sanitized.favoriteChecklists !== undefined && !isStringArray(sanitized.favoriteChecklists)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.favoriteMaterials !== undefined && !isStringArray(sanitized.favoriteMaterials)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.favoriteInstruments !== undefined && !isStringArray(sanitized.favoriteInstruments)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.searchHistory !== undefined && !isStringArray(sanitized.searchHistory)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.pinnedGuideNotes !== undefined && !isStringArray(sanitized.pinnedGuideNotes)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.pinnedGuides !== undefined && !isStringArray(sanitized.pinnedGuides)) {
    return { ok: false, reason: 'invalid-shape' };
  }
  if (sanitized.customChecklists !== undefined) {
    if (!Array.isArray(sanitized.customChecklists)) return { ok: false, reason: 'invalid-shape' };
    for (const chk of sanitized.customChecklists) {
      if (
        !isPlainObject(chk) ||
        typeof chk.id !== 'string' ||
        typeof chk.title !== 'string' ||
        !Array.isArray(chk.sections)
      ) {
        return { ok: false, reason: 'invalid-shape' };
      }
    }
  }

  // Normalize checklistProgress values to string[]
  const normalizedProgress: ChecklistProgressMap = {};
  for (const [k, v] of Object.entries(sanitized.checklistProgress)) {
    if (!isStringArray(v)) return { ok: false, reason: 'invalid-shape' };
    normalizedProgress[k] = v;
  }

  // Normalize guideNotes values to string
  const normalizedGuideNotes: Record<string, string> = {};
  for (const [k, v] of Object.entries(sanitized.guideNotes)) {
    if (typeof v !== 'string') return { ok: false, reason: 'invalid-shape' };
    normalizedGuideNotes[k] = v;
  }

  const migratedPayload: BackupPayload = {
    version: 4,
    exportedAt:
      typeof sanitized.exportedAt === 'string' && !Number.isNaN(Date.parse(sanitized.exportedAt))
        ? sanitized.exportedAt
        : new Date().toISOString(),
    settings: normalizedSettings,
    favorites: sanitized.favorites,
    favoriteChecklists: (sanitized.favoriteChecklists as string[] | undefined) ?? [],
    favoriteMaterials: (sanitized.favoriteMaterials as string[] | undefined) ?? [],
    favoriteInstruments: (sanitized.favoriteInstruments as string[] | undefined) ?? [],
    pinnedGuides: (sanitized.pinnedGuides as string[] | undefined) ?? [],
    recentGuides: sanitized.recentGuides,
    recentChecklists: sanitized.recentChecklists,
    recentReferences: Array.isArray(sanitized.recentReferences)
      ? (sanitized.recentReferences as BackupPayload['recentReferences'])
      : [],
    materialAccessCounts: isPlainObject(sanitized.materialAccessCounts)
      ? (sanitized.materialAccessCounts as BackupPayload['materialAccessCounts'])
      : {},
    searchHistory: (sanitized.searchHistory as string[] | undefined) ?? [],
    checklistProgress: normalizedProgress,
    checklistSessions: isPlainObject(sanitized.checklistSessions)
      ? (sanitized.checklistSessions as BackupPayload['checklistSessions'])
      : {},
    customChecklists: (sanitized.customChecklists as BackupPayload['customChecklists']) ?? [],
    guideNotes: normalizedGuideNotes,
    pinnedGuideNotes: (sanitized.pinnedGuideNotes as string[] | undefined) ?? [],
    standaloneNotes: sanitized.standaloneNotes as BackupPayload['standaloneNotes'],
    customGuideSteps: isPlainObject(sanitized.customGuideSteps)
      ? (sanitized.customGuideSteps as BackupPayload['customGuideSteps'])
      : {},
    guideReviewStatuses: isPlainObject(sanitized.guideReviewStatuses)
      ? (sanitized.guideReviewStatuses as BackupPayload['guideReviewStatuses'])
      : {},
  };

  return {
    ok: true,
    payload: migratedPayload,
    migratedFromVersion: rawVersion,
  };
}

export function isValidBackupPayload(value: unknown): value is BackupPayload {
  return migrateAndValidateBackupPayload(value).ok;
}

export interface BackupSummary {
  exportedAt: string;
  favoritesTotal: number;
  notesTotal: number;
  checklistsTracked: number;
  sessionsCount: number;
  customChecklistsCount?: number;
}

export function summarizeBackupPayload(payload: BackupPayload): BackupSummary {
  const favoritesTotal =
    payload.favorites.length +
    (payload.favoriteChecklists?.length ?? 0) +
    (payload.favoriteMaterials?.length ?? 0) +
    (payload.favoriteInstruments?.length ?? 0);

  const guideNotesCount = Object.values(payload.guideNotes).filter(
    (text) => typeof text === 'string' && text.trim().length > 0
  ).length;
  const notesTotal = payload.standaloneNotes.length + guideNotesCount;

  const checklistsTracked = Object.values(payload.checklistProgress).filter(
    (items) => Array.isArray(items) && items.length > 0
  ).length;

  const sessionsCount = payload.checklistSessions
    ? Object.values(payload.checklistSessions).reduce(
        (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
        0
      )
    : 0;

  return {
    exportedAt: payload.exportedAt,
    favoritesTotal,
    notesTotal,
    checklistsTracked,
    sessionsCount,
    customChecklistsCount: payload.customChecklists?.length ?? 0,
  };
}
