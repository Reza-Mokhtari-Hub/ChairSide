import {
  AppSettings,
  BackupPayload,
  ChecklistProgressMap,
  ChecklistSessionsMap,
  CustomChecklist,
  CustomGuideStepsMap,
  GuideNotesMap,
  GuideReviewStatusMap,
  MaterialAccessCountsMap,
  RecentReferenceItem,
  StandaloneNote,
  TimerInstance,
} from '../types/clinical';

const STORAGE_KEYS = {
  SETTINGS: 'chairside_settings_v1',
  FAVORITES: 'chairside_favorites_v1',
  FAVORITE_CHECKLISTS: 'chairside_fav_checklists_v1',
  FAVORITE_MATERIALS: 'chairside_fav_materials_v1',
  FAVORITE_INSTRUMENTS: 'chairside_fav_instruments_v1',
  RECENT_GUIDES: 'chairside_recent_guides_v1',
  RECENT_CHECKLISTS: 'chairside_recent_checklists_v1',
  SEARCH_HISTORY: 'chairside_search_history_v1',
  CHECKLIST_PROGRESS: 'chairside_checklist_progress_v1',
  CHECKLIST_SESSIONS: 'chairside_checklist_sessions_v1',
  GUIDE_NOTES: 'chairside_guide_notes_v1',
  PINNED_GUIDE_NOTES: 'chairside_pinned_guide_notes_v1',
  STANDALONE_NOTES: 'chairside_standalone_notes_v1',
  CUSTOM_GUIDE_STEPS: 'chairside_custom_steps_v1',
  GUIDE_REVIEW_STATUSES: 'chairside_review_statuses_v1',
  RECOVERY_SNAPSHOT: 'chairside_pre_import_recovery_v1',
  PINNED_GUIDES: 'chairside_pinned_guides_v1',
  RECENT_REFERENCES: 'chairside_recent_references_v1',
  MATERIAL_ACCESS_COUNTS: 'chairside_material_access_counts_v1',
  CUSTOM_CHECKLISTS: 'chairside_custom_checklists_v1',
  TIMERS: 'chairside_timers_v1',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'fa',
  theme: 'light',
  fontScale: 'md',
  offlineAutoCache: true,
  showEnglishTerminology: true,
  compactChecklistMode: false,
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota full or restricted mode
  }
}

export function loadSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...readJson<Partial<AppSettings>>(STORAGE_KEYS.SETTINGS, {}) };
}

export function saveSettings(settings: AppSettings): void {
  writeJson(STORAGE_KEYS.SETTINGS, settings);
}

export function loadFavorites(): string[] {
  return readJson<string[]>(STORAGE_KEYS.FAVORITES, ['endo-rct-molar', 'rest-class2-composite']);
}

export function saveFavorites(favorites: string[]): void {
  writeJson(STORAGE_KEYS.FAVORITES, favorites);
}

export function loadFavoriteChecklists(): string[] {
  return readJson<string[]>(STORAGE_KEYS.FAVORITE_CHECKLISTS, []);
}

export function saveFavoriteChecklists(ids: string[]): void {
  writeJson(STORAGE_KEYS.FAVORITE_CHECKLISTS, ids);
}

export function loadFavoriteMaterials(): string[] {
  return readJson<string[]>(STORAGE_KEYS.FAVORITE_MATERIALS, []);
}

export function saveFavoriteMaterials(ids: string[]): void {
  writeJson(STORAGE_KEYS.FAVORITE_MATERIALS, ids);
}

export function loadFavoriteInstruments(): string[] {
  return readJson<string[]>(STORAGE_KEYS.FAVORITE_INSTRUMENTS, []);
}

export function saveFavoriteInstruments(ids: string[]): void {
  writeJson(STORAGE_KEYS.FAVORITE_INSTRUMENTS, ids);
}

export function loadRecentGuides(): string[] {
  return readJson<string[]>(STORAGE_KEYS.RECENT_GUIDES, ['endo-rct-molar', 'anesth-ianb']);
}

export function saveRecentGuides(recentGuides: string[]): void {
  writeJson(STORAGE_KEYS.RECENT_GUIDES, recentGuides);
}

export function loadRecentChecklists(): string[] {
  return readJson<string[]>(STORAGE_KEYS.RECENT_CHECKLISTS, ['chk-emergency-kit', 'chk-rubber-dam']);
}

export function saveRecentChecklists(recentChecklists: string[]): void {
  writeJson(STORAGE_KEYS.RECENT_CHECKLISTS, recentChecklists);
}

export function loadSearchHistory(): string[] {
  return readJson<string[]>(STORAGE_KEYS.SEARCH_HISTORY, []);
}

export function saveSearchHistory(history: string[]): void {
  writeJson(STORAGE_KEYS.SEARCH_HISTORY, history);
}

export function loadChecklistProgress(): ChecklistProgressMap {
  return readJson<ChecklistProgressMap>(STORAGE_KEYS.CHECKLIST_PROGRESS, {
    'chk-emergency-kit': ['chk-em-1', 'chk-em-2'],
  });
}

export function saveChecklistProgress(progress: ChecklistProgressMap): void {
  writeJson(STORAGE_KEYS.CHECKLIST_PROGRESS, progress);
}

export function loadChecklistSessions(): ChecklistSessionsMap {
  return readJson<ChecklistSessionsMap>(STORAGE_KEYS.CHECKLIST_SESSIONS, {});
}

export function saveChecklistSessions(sessions: ChecklistSessionsMap): void {
  writeJson(STORAGE_KEYS.CHECKLIST_SESSIONS, sessions);
}

export function loadGuideNotes(): GuideNotesMap {
  return readJson<GuideNotesMap>(STORAGE_KEYS.GUIDE_NOTES, {});
}

export function saveGuideNotes(notes: GuideNotesMap): void {
  writeJson(STORAGE_KEYS.GUIDE_NOTES, notes);
}

export function loadPinnedGuideNotes(): string[] {
  return readJson<string[]>(STORAGE_KEYS.PINNED_GUIDE_NOTES, []);
}

export function savePinnedGuideNotes(ids: string[]): void {
  writeJson(STORAGE_KEYS.PINNED_GUIDE_NOTES, ids);
}

export function loadStandaloneNotes(): StandaloneNote[] {
  return readJson<StandaloneNote[]>(STORAGE_KEYS.STANDALONE_NOTES, [
    {
      id: 'note-seed-1',
      title: 'تنظیمات گشتاور فایل روتاری مولر',
      content: 'برای فایل‌های انعطاف‌پذیر ۳۵۰ دور بر دقیقه و گشتاور ۲.۰ نیوتن‌سانتی‌متر با شستشوی مداوم هیپوکلریت.',
      targetType: 'specialty',
      specialtyId: 'endodontics',
      pinned: true,
      updatedAt: '2026-11-26T08:30:00.000Z',
    },
  ]);
}

export function saveStandaloneNotes(notes: StandaloneNote[]): void {
  writeJson(STORAGE_KEYS.STANDALONE_NOTES, notes);
}

export function loadCustomGuideSteps(): CustomGuideStepsMap {
  return readJson<CustomGuideStepsMap>(STORAGE_KEYS.CUSTOM_GUIDE_STEPS, {});
}

export function saveCustomGuideSteps(steps: CustomGuideStepsMap): void {
  writeJson(STORAGE_KEYS.CUSTOM_GUIDE_STEPS, steps);
}

export function loadGuideReviewStatuses(): GuideReviewStatusMap {
  return readJson<GuideReviewStatusMap>(STORAGE_KEYS.GUIDE_REVIEW_STATUSES, {});
}

export function saveGuideReviewStatuses(statuses: GuideReviewStatusMap): void {
  writeJson(STORAGE_KEYS.GUIDE_REVIEW_STATUSES, statuses);
}

export function loadRecoverySnapshot(): BackupPayload | null {
  return readJson<BackupPayload | null>(STORAGE_KEYS.RECOVERY_SNAPSHOT, null);
}

export function saveRecoverySnapshot(payload: BackupPayload | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (payload === null) {
      window.localStorage.removeItem(STORAGE_KEYS.RECOVERY_SNAPSHOT);
    } else {
      window.localStorage.setItem(STORAGE_KEYS.RECOVERY_SNAPSHOT, JSON.stringify(payload));
    }
  } catch {
    // Ignore quota failure
  }
}

export function loadPinnedGuides(): string[] {
  return readJson<string[]>(STORAGE_KEYS.PINNED_GUIDES, ['endo-rct-molar']);
}

export function loadRecentReferences(): RecentReferenceItem[] {
  return readJson<RecentReferenceItem[]>(STORAGE_KEYS.RECENT_REFERENCES, []);
}

export function loadMaterialAccessCounts(): MaterialAccessCountsMap {
  return readJson<MaterialAccessCountsMap>(STORAGE_KEYS.MATERIAL_ACCESS_COUNTS, {});
}

export function loadCustomChecklists(): CustomChecklist[] {
  return readJson<CustomChecklist[]>(STORAGE_KEYS.CUSTOM_CHECKLISTS, []);
}

export function loadTimers(): TimerInstance[] {
  return readJson<TimerInstance[]>(STORAGE_KEYS.TIMERS, []);
}

export function clearLegacyLocalStorageData(): void {
  if (typeof window === 'undefined') return;
  try {
    for (const key of Object.values(STORAGE_KEYS)) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors
  }
}

export function downloadBackupJson(payload: BackupPayload): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const dateTag = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `chairside-backup-${dateTag}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
