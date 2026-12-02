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
  StorageErrorCode,
  StorageErrorEvent,
  TimerInstance,
} from '../types/clinical';

const DB_NAME = 'chairside_clinical_db';
const DB_VERSION = 2;

const STORE_PROGRESS = 'checklistProgress';
const STORE_SESSIONS = 'checklistSessions';
const STORE_META = 'appMeta';
const STORE_NOTES = 'userNotes';
const STORE_FAVORITES = 'favorites';
const STORE_ACTIVITY = 'activityHistory';
const STORE_PREFERENCES = 'userPreferences';

interface ProgressRecord {
  targetId: string;
  checkedIds: string[];
  updatedAt: string;
}

interface SessionsRecord {
  targetId: string;
  sessions: ChecklistSessionsMap[string];
  updatedAt: string;
}

interface KeyValueRecord<T = unknown> {
  key: string;
  value: T;
  updatedAt?: string;
}

type StorageErrorListener = (event: StorageErrorEvent) => void;
const errorListeners = new Set<StorageErrorListener>();
let lastStorageError: StorageErrorEvent | null = null;

function emitStorageError(code: StorageErrorCode, detail?: string): void {
  const event: StorageErrorEvent = {
    code,
    detail,
    timestamp: new Date().toISOString(),
  };
  lastStorageError = event;
  for (const listener of errorListeners) {
    listener(event);
  }
}

export function subscribeStorageErrors(listener: StorageErrorListener): () => void {
  errorListeners.add(listener);
  return () => {
    errorListeners.delete(listener);
  };
}

export function getLastStorageError(): StorageErrorEvent | null {
  return lastStorageError;
}

export function clearLastStorageError(): void {
  lastStorageError = null;
}

function classifyTxError(err: DOMException | Error | null | undefined): StorageErrorCode {
  if (!err) return 'write-failed';
  if (err.name === 'QuotaExceededError') return 'quota-exceeded';
  if (err.name === 'AbortError') return 'transaction-aborted';
  return 'write-failed';
}

function hasIndexedDb(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) {
    emitStorageError('unsupported');
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        try {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
            db.createObjectStore(STORE_PROGRESS, { keyPath: 'targetId' });
          }
          if (!db.objectStoreNames.contains(STORE_SESSIONS)) {
            db.createObjectStore(STORE_SESSIONS, { keyPath: 'targetId' });
          }
          if (!db.objectStoreNames.contains(STORE_META)) {
            db.createObjectStore(STORE_META, { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains(STORE_NOTES)) {
            db.createObjectStore(STORE_NOTES, { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains(STORE_FAVORITES)) {
            db.createObjectStore(STORE_FAVORITES, { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains(STORE_ACTIVITY)) {
            db.createObjectStore(STORE_ACTIVITY, { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains(STORE_PREFERENCES)) {
            db.createObjectStore(STORE_PREFERENCES, { keyPath: 'key' });
          }
        } catch (err) {
          emitStorageError('upgrade-failed', err instanceof Error ? err.message : undefined);
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
        };
        resolve(db);
      };
      request.onerror = () => {
        const msg = request.error?.message;
        emitStorageError(
          request.error?.name === 'VersionError' ? 'upgrade-failed' : 'init-failed',
          msg
        );
        resolve(null);
      };
      request.onblocked = () => {
        emitStorageError('upgrade-blocked');
        resolve(null);
      };
    } catch (err) {
      emitStorageError('init-failed', err instanceof Error ? err.message : undefined);
      resolve(null);
    }
  });
}

function readAllFromStore<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve) => {
    try {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve([]);
        return;
      }
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) ?? []);
      req.onerror = () => resolve([]);
      tx.onerror = () => resolve([]);
      tx.onabort = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

function toRecordMap(rows: KeyValueRecord[]): Map<string, unknown> {
  const map = new Map<string, unknown>();
  for (const row of rows) {
    if (row && typeof row.key === 'string') {
      map.set(row.key, row.value);
    }
  }
  return map;
}

export interface HydratedPersonalIdbData {
  hasProgressData: boolean;
  progress: ChecklistProgressMap;
  hasSessionsData: boolean;
  sessions: ChecklistSessionsMap;
  settings?: Partial<AppSettings>;
  compactChecklistMode?: boolean;
  favorites?: string[];
  favoriteChecklists?: string[];
  favoriteMaterials?: string[];
  favoriteInstruments?: string[];
  pinnedGuides?: string[];
  recentGuides?: string[];
  recentChecklists?: string[];
  recentReferences?: RecentReferenceItem[];
  materialAccessCounts?: MaterialAccessCountsMap;
  searchHistory?: string[];
  customChecklists?: CustomChecklist[];
  timers?: TimerInstance[];
  guideNotes?: GuideNotesMap;
  pinnedGuideNotes?: string[];
  standaloneNotes?: StandaloneNote[];
  customGuideSteps?: CustomGuideStepsMap;
  guideReviewStatuses?: GuideReviewStatusMap;
  recoverySnapshot?: BackupPayload | null;
}

export async function loadAllPersonalDataFromIdb(): Promise<HydratedPersonalIdbData | null> {
  const db = await openDb();
  if (!db) return null;

  try {
    const [
      progressRows,
      sessionRows,
      metaRows,
      noteRows,
      favRows,
      activityRows,
      prefRows,
    ] = await Promise.all([
      readAllFromStore<ProgressRecord>(db, STORE_PROGRESS),
      readAllFromStore<SessionsRecord>(db, STORE_SESSIONS),
      readAllFromStore<KeyValueRecord>(db, STORE_META),
      readAllFromStore<KeyValueRecord>(db, STORE_NOTES),
      readAllFromStore<KeyValueRecord>(db, STORE_FAVORITES),
      readAllFromStore<KeyValueRecord>(db, STORE_ACTIVITY),
      readAllFromStore<KeyValueRecord>(db, STORE_PREFERENCES),
    ]);

    const progress: ChecklistProgressMap = {};
    for (const row of progressRows) {
      if (row && typeof row.targetId === 'string' && Array.isArray(row.checkedIds)) {
        progress[row.targetId] = row.checkedIds;
      }
    }

    const sessions: ChecklistSessionsMap = {};
    for (const row of sessionRows) {
      if (row && typeof row.targetId === 'string' && Array.isArray(row.sessions)) {
        sessions[row.targetId] = row.sessions;
      }
    }

    const metaMap = toRecordMap(metaRows);
    const notesMap = toRecordMap(noteRows);
    const favMap = toRecordMap(favRows);
    const activityMap = toRecordMap(activityRows);
    const prefMap = toRecordMap(prefRows);

    const compactMeta = metaMap.get('compactChecklistMode');

    return {
      hasProgressData: progressRows.length > 0,
      progress,
      hasSessionsData: sessionRows.length > 0,
      sessions,
      settings: prefMap.get('settings') as Partial<AppSettings> | undefined,
      compactChecklistMode: typeof compactMeta === 'boolean' ? compactMeta : undefined,
      favorites: favMap.get('guides') as string[] | undefined,
      favoriteChecklists: favMap.get('checklists') as string[] | undefined,
      favoriteMaterials: favMap.get('materials') as string[] | undefined,
      favoriteInstruments: favMap.get('instruments') as string[] | undefined,
      pinnedGuides: favMap.get('pinnedGuides') as string[] | undefined,
      recentGuides: activityMap.get('recentGuides') as string[] | undefined,
      recentChecklists: activityMap.get('recentChecklists') as string[] | undefined,
      recentReferences: activityMap.get('recentReferences') as RecentReferenceItem[] | undefined,
      materialAccessCounts: activityMap.get('materialAccessCounts') as
        | MaterialAccessCountsMap
        | undefined,
      searchHistory: activityMap.get('searchHistory') as string[] | undefined,
      customChecklists: metaMap.get('customChecklists') as CustomChecklist[] | undefined,
      timers: metaMap.get('timers') as TimerInstance[] | undefined,
      guideNotes: notesMap.get('guideNotes') as GuideNotesMap | undefined,
      pinnedGuideNotes: notesMap.get('pinnedGuideNotes') as string[] | undefined,
      standaloneNotes: notesMap.get('standaloneNotes') as StandaloneNote[] | undefined,
      customGuideSteps: notesMap.get('customGuideSteps') as CustomGuideStepsMap | undefined,
      guideReviewStatuses: notesMap.get('guideReviewStatuses') as GuideReviewStatusMap | undefined,
      recoverySnapshot: notesMap.get('recoverySnapshot') as BackupPayload | null | undefined,
    };
  } finally {
    db.close();
  }
}

async function putKeyValue(storeName: string, key: string, value: unknown): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      try {
        if (!db.objectStoreNames.contains(storeName)) {
          resolve();
          return;
        }
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).put({
          key,
          value,
          updatedAt: new Date().toISOString(),
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => {
          emitStorageError(classifyTxError(tx.error), tx.error?.message);
          resolve();
        };
        tx.onabort = () => {
          emitStorageError(
            tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
            tx.error?.message
          );
          resolve();
        };
      } catch (err) {
        emitStorageError(
          classifyTxError(err instanceof Error ? err : null),
          err instanceof Error ? err.message : undefined
        );
        resolve();
      }
    });
  } finally {
    db.close();
  }
}

export function savePreferencesToIdb(settings: AppSettings): Promise<void> {
  return putKeyValue(STORE_PREFERENCES, 'settings', settings);
}

export function saveFavoriteBucketToIdb(
  bucket: 'guides' | 'checklists' | 'materials' | 'instruments' | 'pinnedGuides',
  ids: string[]
): Promise<void> {
  return putKeyValue(STORE_FAVORITES, bucket, ids);
}

export function saveActivityBucketToIdb(
  bucket:
    | 'recentGuides'
    | 'recentChecklists'
    | 'searchHistory'
    | 'recentReferences'
    | 'materialAccessCounts',
  items: unknown
): Promise<void> {
  return putKeyValue(STORE_ACTIVITY, bucket, items);
}

export function saveNotesBucketToIdb(
  bucket:
    | 'standaloneNotes'
    | 'guideNotes'
    | 'pinnedGuideNotes'
    | 'customGuideSteps'
    | 'guideReviewStatuses'
    | 'recoverySnapshot',
  value: unknown
): Promise<void> {
  return putKeyValue(STORE_NOTES, bucket, value);
}

export function saveMetaToIdb(key: string, value: unknown): Promise<void> {
  return putKeyValue(STORE_META, key, value);
}

export async function saveProgressTargetToIdb(
  targetId: string,
  checkedIds: string[]
): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_PROGRESS, 'readwrite');
      const store = tx.objectStore(STORE_PROGRESS);
      const record: ProgressRecord = {
        targetId,
        checkedIds,
        updatedAt: new Date().toISOString(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        emitStorageError(classifyTxError(tx.error), tx.error?.message);
        resolve();
      };
      tx.onabort = () => {
        emitStorageError(
          tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
          tx.error?.message
        );
        resolve();
      };
    });
  } finally {
    db.close();
  }
}

export async function saveSessionsTargetToIdb(
  targetId: string,
  sessions: ChecklistSessionsMap[string]
): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_SESSIONS, 'readwrite');
      const store = tx.objectStore(STORE_SESSIONS);
      const record: SessionsRecord = {
        targetId,
        sessions,
        updatedAt: new Date().toISOString(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        emitStorageError(classifyTxError(tx.error), tx.error?.message);
        resolve();
      };
      tx.onabort = () => {
        emitStorageError(
          tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
          tx.error?.message
        );
        resolve();
      };
    });
  } finally {
    db.close();
  }
}

export async function replaceAllChecklistDataInIdb(
  progressMap: ChecklistProgressMap,
  sessionsMap: ChecklistSessionsMap
): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_PROGRESS, STORE_SESSIONS], 'readwrite');
      const progressStore = tx.objectStore(STORE_PROGRESS);
      const sessionsStore = tx.objectStore(STORE_SESSIONS);
      progressStore.clear();
      sessionsStore.clear();

      const now = new Date().toISOString();
      for (const [targetId, checkedIds] of Object.entries(progressMap)) {
        progressStore.put({ targetId, checkedIds, updatedAt: now });
      }
      for (const [targetId, sessions] of Object.entries(sessionsMap)) {
        sessionsStore.put({ targetId, sessions, updatedAt: now });
      }

      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        emitStorageError(classifyTxError(tx.error), tx.error?.message);
        resolve();
      };
      tx.onabort = () => {
        emitStorageError(
          tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
          tx.error?.message
        );
        resolve();
      };
    });
  } finally {
    db.close();
  }
}

export async function replaceAllPersonalDataInIdb(data: {
  settings: AppSettings;
  favorites: string[];
  favoriteChecklists: string[];
  favoriteMaterials: string[];
  favoriteInstruments: string[];
  pinnedGuides?: string[];
  recentGuides: string[];
  recentChecklists: string[];
  recentReferences?: RecentReferenceItem[];
  materialAccessCounts?: MaterialAccessCountsMap;
  searchHistory: string[];
  customChecklists?: CustomChecklist[];
  timers?: TimerInstance[];
  checklistProgress: ChecklistProgressMap;
  checklistSessions: ChecklistSessionsMap;
  guideNotes: GuideNotesMap;
  pinnedGuideNotes: string[];
  standaloneNotes: StandaloneNote[];
  customGuideSteps: CustomGuideStepsMap;
  guideReviewStatuses: GuideReviewStatusMap;
}): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(
        [
          STORE_PROGRESS,
          STORE_SESSIONS,
          STORE_PREFERENCES,
          STORE_FAVORITES,
          STORE_ACTIVITY,
          STORE_NOTES,
          STORE_META,
        ],
        'readwrite'
      );

      const now = new Date().toISOString();

      const progressStore = tx.objectStore(STORE_PROGRESS);
      progressStore.clear();
      for (const [targetId, checkedIds] of Object.entries(data.checklistProgress)) {
        progressStore.put({ targetId, checkedIds, updatedAt: now });
      }

      const sessionsStore = tx.objectStore(STORE_SESSIONS);
      sessionsStore.clear();
      for (const [targetId, sessions] of Object.entries(data.checklistSessions)) {
        sessionsStore.put({ targetId, sessions, updatedAt: now });
      }

      tx.objectStore(STORE_PREFERENCES).put({ key: 'settings', value: data.settings, updatedAt: now });
      const metaStore = tx.objectStore(STORE_META);
      metaStore.put({
        key: 'compactChecklistMode',
        value: Boolean(data.settings.compactChecklistMode),
        updatedAt: now,
      });
      if (data.customChecklists !== undefined) {
        metaStore.put({ key: 'customChecklists', value: data.customChecklists, updatedAt: now });
      }
      if (data.timers !== undefined) {
        metaStore.put({ key: 'timers', value: data.timers, updatedAt: now });
      }

      const favStore = tx.objectStore(STORE_FAVORITES);
      favStore.put({ key: 'guides', value: data.favorites, updatedAt: now });
      favStore.put({ key: 'checklists', value: data.favoriteChecklists, updatedAt: now });
      favStore.put({ key: 'materials', value: data.favoriteMaterials, updatedAt: now });
      favStore.put({ key: 'instruments', value: data.favoriteInstruments, updatedAt: now });
      if (data.pinnedGuides !== undefined) {
        favStore.put({ key: 'pinnedGuides', value: data.pinnedGuides, updatedAt: now });
      }

      const actStore = tx.objectStore(STORE_ACTIVITY);
      actStore.put({ key: 'recentGuides', value: data.recentGuides, updatedAt: now });
      actStore.put({ key: 'recentChecklists', value: data.recentChecklists, updatedAt: now });
      actStore.put({ key: 'searchHistory', value: data.searchHistory, updatedAt: now });
      if (data.recentReferences !== undefined) {
        actStore.put({ key: 'recentReferences', value: data.recentReferences, updatedAt: now });
      }
      if (data.materialAccessCounts !== undefined) {
        actStore.put({
          key: 'materialAccessCounts',
          value: data.materialAccessCounts,
          updatedAt: now,
        });
      }

      const notesStore = tx.objectStore(STORE_NOTES);
      notesStore.put({ key: 'guideNotes', value: data.guideNotes, updatedAt: now });
      notesStore.put({ key: 'pinnedGuideNotes', value: data.pinnedGuideNotes, updatedAt: now });
      notesStore.put({ key: 'standaloneNotes', value: data.standaloneNotes, updatedAt: now });
      notesStore.put({ key: 'customGuideSteps', value: data.customGuideSteps, updatedAt: now });
      notesStore.put({ key: 'guideReviewStatuses', value: data.guideReviewStatuses, updatedAt: now });

      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        emitStorageError(classifyTxError(tx.error), tx.error?.message);
        resolve();
      };
      tx.onabort = () => {
        emitStorageError(
          tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
          tx.error?.message
        );
        resolve();
      };
    });
  } finally {
    db.close();
  }
}

export async function clearAllPersonalDataInIdb(): Promise<void> {
  const db = await openDb();
  if (!db) return;

  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(
        [
          STORE_PROGRESS,
          STORE_SESSIONS,
          STORE_PREFERENCES,
          STORE_FAVORITES,
          STORE_ACTIVITY,
          STORE_NOTES,
          STORE_META,
        ],
        'readwrite'
      );
      tx.objectStore(STORE_PROGRESS).clear();
      tx.objectStore(STORE_SESSIONS).clear();
      tx.objectStore(STORE_PREFERENCES).clear();
      tx.objectStore(STORE_FAVORITES).clear();
      tx.objectStore(STORE_ACTIVITY).clear();
      tx.objectStore(STORE_NOTES).clear();
      tx.objectStore(STORE_META).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        emitStorageError(classifyTxError(tx.error), tx.error?.message);
        resolve();
      };
      tx.onabort = () => {
        emitStorageError(
          tx.error ? classifyTxError(tx.error) : 'transaction-aborted',
          tx.error?.message
        );
        resolve();
      };
    });
  } finally {
    db.close();
  }
}
