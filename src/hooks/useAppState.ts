import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppSettings,
  BackupPayload,
  ChecklistItem,
  ChecklistProgressMap,
  ChecklistSessionsMap,
  CustomChecklist,
  CustomGuideStepsMap,
  GuideNotesMap,
  GuideReviewStatusMap,
  LocalizedText,
  MaterialAccessCountsMap,
  NavRoute,
  NoteTargetType,
  RecentReferenceItem,
  ReferenceEntityType,
  SpecialtyId,
  StandaloneNote,
  StorageErrorCode,
  StorageErrorEvent,
  TimerInstance,
  ToastMessage,
  VerificationStatus,
} from '../types/clinical';
import {
  completeActiveChecklistSession,
  migrateAndValidateBackupPayload,
  normalizeReviewStatus,
  pushRecentId,
  resetAndStartNewChecklistSession,
  resetSectionCheckedIds,
  startChecklistSession,
  syncActiveSessionProgress,
  toggleChecklistItem,
} from '../utils/clinicalLogic';
import { duplicateCustomChecklist } from '../utils/customChecklistLogic';
import {
  clearAllPersonalDataInIdb,
  clearLastStorageError,
  loadAllPersonalDataFromIdb,
  replaceAllPersonalDataInIdb,
  saveActivityBucketToIdb,
  saveFavoriteBucketToIdb,
  saveMetaToIdb,
  saveNotesBucketToIdb,
  savePreferencesToIdb,
  saveProgressTargetToIdb,
  saveSessionsTargetToIdb,
  subscribeStorageErrors,
} from '../utils/indexedDb';
import {
  clearLegacyLocalStorageData,
  DEFAULT_SETTINGS,
  downloadBackupJson,
  loadChecklistProgress,
  loadChecklistSessions,
  loadCustomChecklists,
  loadCustomGuideSteps,
  loadFavoriteChecklists,
  loadFavoriteInstruments,
  loadFavoriteMaterials,
  loadFavorites,
  loadGuideNotes,
  loadGuideReviewStatuses,
  loadMaterialAccessCounts,
  loadPinnedGuideNotes,
  loadPinnedGuides,
  loadRecentChecklists,
  loadRecentGuides,
  loadRecentReferences,
  loadRecoverySnapshot,
  loadSearchHistory,
  loadSettings,
  loadStandaloneNotes,
  loadTimers,
} from '../utils/storage';
import { translations } from '../i18n/translations';

export type ActiveViewState =
  | { type: 'route'; route: NavRoute }
  | { type: 'specialty'; specialtyId: SpecialtyId }
  | {
      type: 'guide';
      guideId: string;
      returnTo?: { type: 'route'; route: NavRoute } | { type: 'specialty'; specialtyId: SpecialtyId };
    };

export function useAppState() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [favoriteChecklists, setFavoriteChecklists] = useState<string[]>(() =>
    loadFavoriteChecklists()
  );
  const [favoriteMaterials, setFavoriteMaterials] = useState<string[]>(() =>
    loadFavoriteMaterials()
  );
  const [favoriteInstruments, setFavoriteInstruments] = useState<string[]>(() =>
    loadFavoriteInstruments()
  );
  const [recentGuides, setRecentGuides] = useState<string[]>(() => loadRecentGuides());
  const [recentChecklists, setRecentChecklists] = useState<string[]>(() => loadRecentChecklists());
  const [searchHistory, setSearchHistory] = useState<string[]>(() => loadSearchHistory());
  const [checklistProgress, setChecklistProgress] = useState<ChecklistProgressMap>(() =>
    loadChecklistProgress()
  );
  const [checklistSessions, setChecklistSessions] = useState<ChecklistSessionsMap>(() =>
    loadChecklistSessions()
  );
  const [guideNotes, setGuideNotes] = useState<GuideNotesMap>(() => loadGuideNotes());
  const [pinnedGuideNotes, setPinnedGuideNotes] = useState<string[]>(() => loadPinnedGuideNotes());
  const [standaloneNotes, setStandaloneNotes] = useState<StandaloneNote[]>(() =>
    loadStandaloneNotes()
  );
  const [customGuideSteps, setCustomGuideSteps] = useState<CustomGuideStepsMap>(() =>
    loadCustomGuideSteps()
  );
  const [guideReviewStatuses, setGuideReviewStatuses] = useState<GuideReviewStatusMap>(() =>
    loadGuideReviewStatuses()
  );
  const [pinnedGuides, setPinnedGuides] = useState<string[]>(() => loadPinnedGuides());
  const [recentReferences, setRecentReferences] = useState<RecentReferenceItem[]>(() =>
    loadRecentReferences()
  );
  const [materialAccessCounts, setMaterialAccessCounts] = useState<MaterialAccessCountsMap>(() =>
    loadMaterialAccessCounts()
  );
  const [customChecklists, setCustomChecklists] = useState<CustomChecklist[]>(() =>
    loadCustomChecklists()
  );
  const [timers, setTimers] = useState<TimerInstance[]>(() => loadTimers());
  const [recoverySnapshot, setRecoverySnapshot] = useState<BackupPayload | null>(() =>
    loadRecoverySnapshot()
  );
  const [view, setView] = useState<ActiveViewState>({ type: 'route', route: 'home' });
  const [chairsideMode, setChairsideMode] = useState(false);
  const [storageError, setStorageError] = useState<StorageErrorEvent | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const progressRef = useRef<ChecklistProgressMap>(checklistProgress);
  progressRef.current = checklistProgress;
  const sessionsRef = useRef<ChecklistSessionsMap>(checklistSessions);
  sessionsRef.current = checklistSessions;
  const recoverySnapshotRef = useRef<BackupPayload | null>(recoverySnapshot);
  recoverySnapshotRef.current = recoverySnapshot;

  const t = translations[settings.language];
  const tRef = useRef(t);
  tRef.current = t;

  // Hydrate ALL personal data collections from IndexedDB on mount
  useEffect(() => {
    let active = true;

    void loadAllPersonalDataFromIdb().then((idbData) => {
      if (!active || !idbData) return;

      const resolvedSettings: AppSettings = idbData.settings
        ? {
            ...DEFAULT_SETTINGS,
            ...idbData.settings,
            compactChecklistMode:
              typeof idbData.compactChecklistMode === 'boolean'
                ? idbData.compactChecklistMode
                : idbData.settings.compactChecklistMode ?? DEFAULT_SETTINGS.compactChecklistMode,
          }
        : {
            ...loadSettings(),
            compactChecklistMode:
              typeof idbData.compactChecklistMode === 'boolean'
                ? idbData.compactChecklistMode
                : loadSettings().compactChecklistMode,
          };

      const resolvedFavorites = idbData.favorites ?? loadFavorites();
      const resolvedFavChecklists = idbData.favoriteChecklists ?? loadFavoriteChecklists();
      const resolvedFavMaterials = idbData.favoriteMaterials ?? loadFavoriteMaterials();
      const resolvedFavInstruments = idbData.favoriteInstruments ?? loadFavoriteInstruments();
      const resolvedPinnedGuides = idbData.pinnedGuides ?? loadPinnedGuides();
      const resolvedRecentGuides = idbData.recentGuides ?? loadRecentGuides();
      const resolvedRecentChecklists = idbData.recentChecklists ?? loadRecentChecklists();
      const resolvedRecentReferences = idbData.recentReferences ?? loadRecentReferences();
      const resolvedMaterialAccessCounts =
        idbData.materialAccessCounts ?? loadMaterialAccessCounts();
      const resolvedSearchHistory = idbData.searchHistory ?? loadSearchHistory();
      const resolvedCustomChecklists = idbData.customChecklists ?? loadCustomChecklists();
      const resolvedTimers = idbData.timers ?? loadTimers();
      const resolvedProgress = idbData.hasProgressData
        ? idbData.progress
        : progressRef.current;
      const resolvedSessions = idbData.hasSessionsData
        ? idbData.sessions
        : sessionsRef.current;
      const resolvedGuideNotes = idbData.guideNotes ?? loadGuideNotes();
      const resolvedPinnedGuideNotes = idbData.pinnedGuideNotes ?? loadPinnedGuideNotes();
      const resolvedStandaloneNotes = idbData.standaloneNotes ?? loadStandaloneNotes();
      const resolvedCustomSteps = idbData.customGuideSteps ?? loadCustomGuideSteps();
      const resolvedReviewStatuses = idbData.guideReviewStatuses ?? loadGuideReviewStatuses();

      if (idbData.settings || typeof idbData.compactChecklistMode === 'boolean') {
        setSettings(resolvedSettings);
      }
      if (idbData.favorites) setFavorites(idbData.favorites);
      if (idbData.favoriteChecklists) setFavoriteChecklists(idbData.favoriteChecklists);
      if (idbData.favoriteMaterials) setFavoriteMaterials(idbData.favoriteMaterials);
      if (idbData.favoriteInstruments) setFavoriteInstruments(idbData.favoriteInstruments);
      if (idbData.pinnedGuides) setPinnedGuides(idbData.pinnedGuides);
      if (idbData.recentGuides) setRecentGuides(idbData.recentGuides);
      if (idbData.recentChecklists) setRecentChecklists(idbData.recentChecklists);
      if (idbData.recentReferences) setRecentReferences(idbData.recentReferences);
      if (idbData.materialAccessCounts) setMaterialAccessCounts(idbData.materialAccessCounts);
      if (idbData.searchHistory) setSearchHistory(idbData.searchHistory);
      if (idbData.customChecklists) setCustomChecklists(idbData.customChecklists);
      if (idbData.timers) setTimers(idbData.timers);
      if (idbData.hasProgressData) setChecklistProgress(idbData.progress);
      if (idbData.hasSessionsData) setChecklistSessions(idbData.sessions);
      if (idbData.guideNotes) setGuideNotes(idbData.guideNotes);
      if (idbData.pinnedGuideNotes) setPinnedGuideNotes(idbData.pinnedGuideNotes);
      if (idbData.standaloneNotes) setStandaloneNotes(idbData.standaloneNotes);
      if (idbData.customGuideSteps) setCustomGuideSteps(idbData.customGuideSteps);
      if (idbData.guideReviewStatuses) setGuideReviewStatuses(idbData.guideReviewStatuses);
      if (idbData.recoverySnapshot !== undefined) {
        setRecoverySnapshot(idbData.recoverySnapshot);
      }

      // Seed/migrate into IndexedDB if any store was empty, then clear legacy localStorage blobs
      const needsSeed =
        !idbData.settings ||
        !idbData.favorites ||
        !idbData.recentGuides ||
        !idbData.standaloneNotes ||
        !idbData.hasProgressData ||
        idbData.pinnedGuides === undefined ||
        idbData.customChecklists === undefined;

      if (needsSeed) {
        void replaceAllPersonalDataInIdb({
          settings: resolvedSettings,
          favorites: resolvedFavorites,
          favoriteChecklists: resolvedFavChecklists,
          favoriteMaterials: resolvedFavMaterials,
          favoriteInstruments: resolvedFavInstruments,
          pinnedGuides: resolvedPinnedGuides,
          recentGuides: resolvedRecentGuides,
          recentChecklists: resolvedRecentChecklists,
          recentReferences: resolvedRecentReferences,
          materialAccessCounts: resolvedMaterialAccessCounts,
          searchHistory: resolvedSearchHistory,
          customChecklists: resolvedCustomChecklists,
          timers: resolvedTimers,
          checklistProgress: resolvedProgress,
          checklistSessions: resolvedSessions,
          guideNotes: resolvedGuideNotes,
          pinnedGuideNotes: resolvedPinnedGuideNotes,
          standaloneNotes: resolvedStandaloneNotes,
          customGuideSteps: resolvedCustomSteps,
          guideReviewStatuses: resolvedReviewStatuses,
        }).then(() => {
          clearLegacyLocalStorageData();
        });
      } else {
        clearLegacyLocalStorageData();
      }
    });

    return () => {
      active = false;
    };
  }, []);

  // Sync HTML attributes for RTL/LTR, Dark Mode, and Font Scale
  useEffect(() => {
    const root = document.documentElement;
    root.lang = settings.language;
    root.dir = settings.language === 'fa' ? 'rtl' : 'ltr';
    root.dataset.fontScale = settings.fontScale;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    const mapCodeToMessage = (code: StorageErrorCode) => {
      const errs = tRef.current.storageErrors;
      switch (code) {
        case 'unsupported':
          return errs.unsupported;
        case 'init-failed':
          return errs.initFailed;
        case 'upgrade-failed':
          return errs.upgradeFailed;
        case 'upgrade-blocked':
          return errs.upgradeBlocked;
        case 'quota-exceeded':
          return errs.quotaExceeded;
        case 'transaction-aborted':
          return errs.transactionAborted;
        case 'write-failed':
        default:
          return errs.writeFailed;
      }
    };

    let lastNotifiedCode: StorageErrorCode | null = null;
    return subscribeStorageErrors((err) => {
      setStorageError(err);
      if (err && err.code !== lastNotifiedCode) {
        lastNotifiedCode = err.code;
        showToast(mapCodeToMessage(err.code), 'error');
      } else if (!err) {
        lastNotifiedCode = null;
      }
    });
  }, [showToast]);

  const dismissStorageError = useCallback(() => {
    clearLastStorageError();
    setStorageError(null);
  }, []);

  const navigateRoute = useCallback((route: NavRoute) => {
    setChairsideMode(false);
    setView({ type: 'route', route });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateSpecialty = useCallback((specialtyId: SpecialtyId) => {
    setChairsideMode(false);
    setView({ type: 'specialty', specialtyId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleChairsideMode = useCallback(() => {
    setChairsideMode((prev) => !prev);
  }, []);

  const recordReferenceAccess = useCallback((type: ReferenceEntityType, id: string) => {
    const accessedAt = new Date().toISOString();
    setRecentReferences((prev) => {
      const filtered = prev.filter((item) => !(item.type === type && item.id === id));
      const next = [{ type, id, accessedAt }, ...filtered].slice(0, 20);
      void saveActivityBucketToIdb('recentReferences', next);
      return next;
    });
  }, []);

  const recordMaterialAccess = useCallback(
    (materialId: string) => {
      setMaterialAccessCounts((prev) => {
        const next = { ...prev, [materialId]: (prev[materialId] ?? 0) + 1 };
        void saveActivityBucketToIdb('materialAccessCounts', next);
        return next;
      });
      recordReferenceAccess('material', materialId);
    },
    [recordReferenceAccess]
  );

  const openGuide = useCallback(
    (guideId: string) => {
      setRecentGuides((prev) => {
        const next = pushRecentId(prev, guideId, 15);
        void saveActivityBucketToIdb('recentGuides', next);
        return next;
      });
      recordReferenceAccess('guide', guideId);
      setView((current) => {
        const returnTo = current.type === 'guide' ? current.returnTo : current;
        return { type: 'guide', guideId, returnTo };
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [recordReferenceAccess]
  );

  const goBackFromGuide = useCallback(() => {
    setChairsideMode(false);
    setView((current) => {
      if (current.type === 'guide' && current.returnTo) {
        return current.returnTo;
      }
      return { type: 'route', route: 'home' };
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleFavorite = useCallback((guideId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [guideId, ...prev];
      void saveFavoriteBucketToIdb('guides', next);
      return next;
    });
  }, []);

  const toggleFavoriteChecklist = useCallback((refId: string) => {
    setFavoriteChecklists((prev) => {
      const next = prev.includes(refId) ? prev.filter((id) => id !== refId) : [refId, ...prev];
      void saveFavoriteBucketToIdb('checklists', next);
      return next;
    });
  }, []);

  const toggleFavoriteMaterial = useCallback((materialId: string) => {
    setFavoriteMaterials((prev) => {
      const next = prev.includes(materialId)
        ? prev.filter((id) => id !== materialId)
        : [materialId, ...prev];
      void saveFavoriteBucketToIdb('materials', next);
      return next;
    });
  }, []);

  const toggleFavoriteInstrument = useCallback((instrumentId: string) => {
    setFavoriteInstruments((prev) => {
      const next = prev.includes(instrumentId)
        ? prev.filter((id) => id !== instrumentId)
        : [instrumentId, ...prev];
      void saveFavoriteBucketToIdb('instruments', next);
      return next;
    });
  }, []);

  const togglePinGuide = useCallback((guideId: string) => {
    setPinnedGuides((prev) => {
      const next = prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [guideId, ...prev];
      void saveFavoriteBucketToIdb('pinnedGuides', next);
      return next;
    });
  }, []);

  const addSearchHistory = useCallback((query: string) => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      const next = [trimmed, ...filtered].slice(0, 10);
      void saveActivityBucketToIdb('searchHistory', next);
      return next;
    });
  }, []);

  const removeSearchHistoryItem = useCallback((query: string) => {
    setSearchHistory((prev) => {
      const next = prev.filter((item) => item !== query);
      void saveActivityBucketToIdb('searchHistory', next);
      return next;
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    void saveActivityBucketToIdb('searchHistory', []);
  }, []);

  const syncSessionsOnTarget = useCallback(
    (targetId: string, updatedCheckedCount: number, totalCount?: number) => {
      if (totalCount === undefined) return;
      const currentTargetSessions = sessionsRef.current[targetId];
      if (!currentTargetSessions || currentTargetSessions.length === 0) return;
      const nextTargetSessions = syncActiveSessionProgress(
        currentTargetSessions,
        updatedCheckedCount,
        totalCount
      );
      setChecklistSessions((prev) => ({ ...prev, [targetId]: nextTargetSessions }));
      void saveSessionsTargetToIdb(targetId, nextTargetSessions);
    },
    []
  );

  const toggleChecklistStep = useCallback(
    (
      targetId: string,
      itemId: string,
      isStandaloneChecklist = false,
      totalCount?: number,
      validItemIds?: string[]
    ) => {
      const current = progressRef.current[targetId] ?? [];
      const updated = toggleChecklistItem(current, itemId);
      setChecklistProgress((prev) => ({ ...prev, [targetId]: updated }));
      void saveProgressTargetToIdb(targetId, updated);

      const completedCount = validItemIds
        ? validItemIds.filter((id) => updated.includes(id)).length
        : updated.length;
      syncSessionsOnTarget(targetId, completedCount, totalCount);

      if (isStandaloneChecklist) {
        setRecentChecklists((prev) => {
          const next = pushRecentId(prev, targetId, 8);
          void saveActivityBucketToIdb('recentChecklists', next);
          return next;
        });
      }
    },
    [syncSessionsOnTarget]
  );

  const resetChecklistSection = useCallback(
    (
      targetId: string,
      sectionItems: ChecklistItem[],
      totalCount?: number,
      validItemIds?: string[]
    ) => {
      const current = progressRef.current[targetId] ?? [];
      const updated = resetSectionCheckedIds(current, sectionItems);
      setChecklistProgress((prev) => ({ ...prev, [targetId]: updated }));
      void saveProgressTargetToIdb(targetId, updated);

      const completedCount = validItemIds
        ? validItemIds.filter((id) => updated.includes(id)).length
        : updated.length;
      syncSessionsOnTarget(targetId, completedCount, totalCount);

      showToast(t.sectionResetToast, 'info');
    },
    [showToast, syncSessionsOnTarget, t.sectionResetToast]
  );

  const resetChecklist = useCallback(
    (targetId: string, totalCount?: number) => {
      setChecklistProgress((prev) => ({ ...prev, [targetId]: [] }));
      void saveProgressTargetToIdb(targetId, []);
      syncSessionsOnTarget(targetId, 0, totalCount);
      showToast(t.checklistReset, 'info');
    },
    [showToast, syncSessionsOnTarget, t.checklistReset]
  );

  const startSession = useCallback(
    (targetId: string, targetTitle: LocalizedText, totalCount: number, completedCount: number) => {
      const current = sessionsRef.current[targetId] ?? [];
      const updated = startChecklistSession(current, targetId, targetTitle, totalCount, completedCount);
      setChecklistSessions((prev) => ({ ...prev, [targetId]: updated }));
      void saveSessionsTargetToIdb(targetId, updated);
      showToast(t.sessionStartedToast, 'success');
    },
    [showToast, t.sessionStartedToast]
  );

  const completeSession = useCallback(
    (targetId: string, totalCount: number, completedCount: number) => {
      const current = sessionsRef.current[targetId] ?? [];
      const updated = completeActiveChecklistSession(current, completedCount, totalCount);
      setChecklistSessions((prev) => ({ ...prev, [targetId]: updated }));
      void saveSessionsTargetToIdb(targetId, updated);
      showToast(t.sessionCompletedToast, 'success');
    },
    [showToast, t.sessionCompletedToast]
  );

  const resetAndStartNewSession = useCallback(
    (targetId: string, targetTitle: LocalizedText, totalCount: number) => {
      setChecklistProgress((prev) => ({ ...prev, [targetId]: [] }));
      void saveProgressTargetToIdb(targetId, []);

      const current = sessionsRef.current[targetId] ?? [];
      const updated = resetAndStartNewChecklistSession(current, targetId, targetTitle, totalCount);
      setChecklistSessions((prev) => ({ ...prev, [targetId]: updated }));
      void saveSessionsTargetToIdb(targetId, updated);
      showToast(t.sessionResetNewToast, 'info');
    },
    [showToast, t.sessionResetNewToast]
  );

  const saveGuideNote = useCallback(
    (guideId: string, content: string) => {
      setGuideNotes((prev) => {
        const next = { ...prev, [guideId]: content };
        void saveNotesBucketToIdb('guideNotes', next);
        return next;
      });
      showToast(t.noteSaved, 'success');
    },
    [showToast, t.noteSaved]
  );

  const togglePinGuideNote = useCallback((guideId: string) => {
    setPinnedGuideNotes((prev) => {
      const next = prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [guideId, ...prev];
      void saveNotesBucketToIdb('pinnedGuideNotes', next);
      return next;
    });
  }, []);

  const upsertStandaloneNote = useCallback(
    (note: {
      id?: string;
      title: string;
      content: string;
      targetType?: NoteTargetType;
      specialtyId?: SpecialtyId;
      guideId?: string;
      materialId?: string;
      instrumentId?: string;
      pinned?: boolean;
    }) => {
      const now = new Date().toISOString();
      const targetType: NoteTargetType =
        note.targetType ?? (note.specialtyId ? 'specialty' : 'general');

      setStandaloneNotes((prev) => {
        const next = note.id
          ? prev.map((item) =>
              item.id === note.id
                ? {
                    ...item,
                    title: note.title,
                    content: note.content,
                    targetType,
                    specialtyId: targetType === 'specialty' ? note.specialtyId : undefined,
                    guideId: targetType === 'guide' ? note.guideId : undefined,
                    materialId: targetType === 'material' ? note.materialId : undefined,
                    instrumentId: targetType === 'instrument' ? note.instrumentId : undefined,
                    pinned: note.pinned ?? item.pinned,
                    updatedAt: now,
                  }
                : item
            )
          : [
              {
                id: `note-${Date.now()}`,
                title: note.title,
                content: note.content,
                targetType,
                specialtyId: targetType === 'specialty' ? note.specialtyId : undefined,
                guideId: targetType === 'guide' ? note.guideId : undefined,
                materialId: targetType === 'material' ? note.materialId : undefined,
                instrumentId: targetType === 'instrument' ? note.instrumentId : undefined,
                pinned: Boolean(note.pinned),
                updatedAt: now,
              },
              ...prev,
            ];
        void saveNotesBucketToIdb('standaloneNotes', next);
        return next;
      });
      showToast(t.noteSaved, 'success');
    },
    [showToast, t.noteSaved]
  );

  const togglePinStandaloneNote = useCallback((noteId: string) => {
    setStandaloneNotes((prev) => {
      const next = prev.map((item) => (item.id === noteId ? { ...item, pinned: !item.pinned } : item));
      void saveNotesBucketToIdb('standaloneNotes', next);
      return next;
    });
  }, []);

  const deleteStandaloneNote = useCallback((noteId: string) => {
    setStandaloneNotes((prev) => {
      const next = prev.filter((item) => item.id !== noteId);
      void saveNotesBucketToIdb('standaloneNotes', next);
      return next;
    });
  }, []);

  const saveCustomGuideStep = useCallback(
    (guideId: string, itemId: string, text: string) => {
      const trimmed = text.trim();
      setCustomGuideSteps((prev) => {
        const currentGuideSteps = { ...(prev[guideId] ?? {}) };
        if (!trimmed) {
          delete currentGuideSteps[itemId];
        } else {
          currentGuideSteps[itemId] = trimmed;
        }
        const next = { ...prev };
        if (Object.keys(currentGuideSteps).length === 0) {
          delete next[guideId];
        } else {
          next[guideId] = currentGuideSteps;
        }
        void saveNotesBucketToIdb('customGuideSteps', next);
        return next;
      });
      showToast(t.stepSaved, 'success');
    },
    [showToast, t.stepSaved]
  );

  const resetCustomGuideStep = useCallback((guideId: string, itemId: string) => {
    setCustomGuideSteps((prev) => {
      const currentGuideSteps = { ...(prev[guideId] ?? {}) };
      delete currentGuideSteps[itemId];
      const next = { ...prev };
      if (Object.keys(currentGuideSteps).length === 0) {
        delete next[guideId];
      } else {
        next[guideId] = currentGuideSteps;
      }
      void saveNotesBucketToIdb('customGuideSteps', next);
      return next;
    });
  }, []);

  const setGuideReviewStatus = useCallback(
    (guideId: string, status: VerificationStatus) => {
      const normalized = normalizeReviewStatus(status);
      setGuideReviewStatuses((prev) => {
        const next = { ...prev, [guideId]: normalized };
        void saveNotesBucketToIdb('guideReviewStatuses', next);
        return next;
      });
      showToast(t.localReviewNotice, 'info');
    },
    [showToast, t.localReviewNotice]
  );

  const toggleGuideReviewStatus = useCallback(
    (guideId: string, baseStatus: VerificationStatus) => {
      setGuideReviewStatuses((prev) => {
        const current = normalizeReviewStatus(prev[guideId] ?? baseStatus);
        const nextStatus: VerificationStatus =
          current === 'clinically-reviewed' || current === 'published'
            ? 'needs-clinical-review'
            : 'clinically-reviewed';
        const next = { ...prev, [guideId]: nextStatus };
        void saveNotesBucketToIdb('guideReviewStatuses', next);
        return next;
      });
      showToast(t.localReviewNotice, 'info');
    },
    [showToast, t.localReviewNotice]
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    if (typeof patch.compactChecklistMode === 'boolean') {
      void saveMetaToIdb('compactChecklistMode', patch.compactChecklistMode);
    }
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      void savePreferencesToIdb(next);
      return next;
    });
  }, []);

  const upsertCustomChecklist = useCallback(
    (checklist: CustomChecklist) => {
      setCustomChecklists((prev) => {
        const exists = prev.some((c) => c.id === checklist.id);
        const next = exists
          ? prev.map((c) => (c.id === checklist.id ? checklist : c))
          : [checklist, ...prev];
        void saveMetaToIdb('customChecklists', next);
        return next;
      });
      showToast(t.customChecklistBuilder.savedToast, 'success');
    },
    [showToast, t.customChecklistBuilder.savedToast]
  );

  const duplicateCustomChecklistById = useCallback(
    (checklistId: string) => {
      setCustomChecklists((prev) => {
        const source = prev.find((c) => c.id === checklistId);
        if (!source) return prev;
        const copy = duplicateCustomChecklist(source, t.customChecklistBuilder.copySuffix);
        const next = [copy, ...prev];
        void saveMetaToIdb('customChecklists', next);
        return next;
      });
      showToast(t.customChecklistBuilder.duplicatedToast, 'success');
    },
    [showToast, t.customChecklistBuilder.copySuffix, t.customChecklistBuilder.duplicatedToast]
  );

  const deleteCustomChecklist = useCallback(
    (checklistId: string) => {
      setCustomChecklists((prev) => {
        const next = prev.filter((c) => c.id !== checklistId);
        void saveMetaToIdb('customChecklists', next);
        return next;
      });
      showToast(t.customChecklistBuilder.deletedToast, 'info');
    },
    [showToast, t.customChecklistBuilder.deletedToast]
  );

  const updateTimers = useCallback(
    (updater: TimerInstance[] | ((prev: TimerInstance[]) => TimerInstance[])) => {
      setTimers((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        void saveMetaToIdb('timers', next);
        return next;
      });
    },
    []
  );

  const buildBackupPayload = useCallback((): BackupPayload => {
    return {
      version: 4,
      exportedAt: new Date().toISOString(),
      settings,
      favorites,
      favoriteChecklists,
      favoriteMaterials,
      favoriteInstruments,
      pinnedGuides,
      recentGuides,
      recentChecklists,
      recentReferences,
      materialAccessCounts,
      searchHistory,
      checklistProgress,
      checklistSessions,
      customChecklists,
      guideNotes,
      pinnedGuideNotes,
      standaloneNotes,
      customGuideSteps,
      guideReviewStatuses,
    };
  }, [
    checklistProgress,
    checklistSessions,
    customChecklists,
    customGuideSteps,
    favoriteChecklists,
    favoriteInstruments,
    favoriteMaterials,
    favorites,
    guideNotes,
    guideReviewStatuses,
    materialAccessCounts,
    pinnedGuideNotes,
    pinnedGuides,
    recentChecklists,
    recentGuides,
    recentReferences,
    searchHistory,
    settings,
    standaloneNotes,
  ]);

  const applyBackupPayload = useCallback((payload: BackupPayload) => {
    const mergedSettings: AppSettings = { ...DEFAULT_SETTINGS, ...payload.settings };
    const importedSessions = payload.checklistSessions ?? {};
    const importedFavChecklists = payload.favoriteChecklists ?? [];
    const importedFavMaterials = payload.favoriteMaterials ?? [];
    const importedFavInstruments = payload.favoriteInstruments ?? [];
    const importedPinnedGuides = payload.pinnedGuides ?? [];
    const importedRecentRefs = payload.recentReferences ?? [];
    const importedMaterialCounts = payload.materialAccessCounts ?? {};
    const importedCustomChecklists = payload.customChecklists ?? [];
    const importedSearchHistory = payload.searchHistory ?? [];
    const importedPinnedGuideNotes = payload.pinnedGuideNotes ?? [];
    const importedCustomSteps = payload.customGuideSteps ?? {};
    const importedReviewStatuses = payload.guideReviewStatuses ?? {};

    setSettings(mergedSettings);
    setFavorites(payload.favorites);
    setFavoriteChecklists(importedFavChecklists);
    setFavoriteMaterials(importedFavMaterials);
    setFavoriteInstruments(importedFavInstruments);
    setPinnedGuides(importedPinnedGuides);
    setRecentGuides(payload.recentGuides);
    setRecentChecklists(payload.recentChecklists);
    setRecentReferences(importedRecentRefs);
    setMaterialAccessCounts(importedMaterialCounts);
    setCustomChecklists(importedCustomChecklists);
    setSearchHistory(importedSearchHistory);
    setChecklistProgress(payload.checklistProgress);
    setChecklistSessions(importedSessions);
    setGuideNotes(payload.guideNotes);
    setPinnedGuideNotes(importedPinnedGuideNotes);
    setStandaloneNotes(payload.standaloneNotes);
    setCustomGuideSteps(importedCustomSteps);
    setGuideReviewStatuses(importedReviewStatuses);

    void replaceAllPersonalDataInIdb({
      settings: mergedSettings,
      favorites: payload.favorites,
      favoriteChecklists: importedFavChecklists,
      favoriteMaterials: importedFavMaterials,
      favoriteInstruments: importedFavInstruments,
      pinnedGuides: importedPinnedGuides,
      recentGuides: payload.recentGuides,
      recentChecklists: payload.recentChecklists,
      recentReferences: importedRecentRefs,
      materialAccessCounts: importedMaterialCounts,
      searchHistory: importedSearchHistory,
      customChecklists: importedCustomChecklists,
      checklistProgress: payload.checklistProgress,
      checklistSessions: importedSessions,
      guideNotes: payload.guideNotes,
      pinnedGuideNotes: importedPinnedGuideNotes,
      standaloneNotes: payload.standaloneNotes,
      customGuideSteps: importedCustomSteps,
      guideReviewStatuses: importedReviewStatuses,
    });
  }, []);

  const exportBackup = useCallback(() => {
    const payload = buildBackupPayload();
    downloadBackupJson(payload);
    showToast(t.settings.backupExported, 'success');
  }, [buildBackupPayload, showToast, t.settings.backupExported]);

  const parseAndValidateBackup = useCallback(
    (rawJson: string): { payload: BackupPayload; migratedFromVersion: number } | null => {
      try {
        const parsed: unknown = JSON.parse(rawJson);
        const validation = migrateAndValidateBackupPayload(parsed);
        if (!validation.ok) {
          showToast(t.settings.backupInvalid, 'error');
          return null;
        }
        return {
          payload: validation.payload,
          migratedFromVersion: validation.migratedFromVersion,
        };
      } catch {
        showToast(t.settings.backupInvalid, 'error');
        return null;
      }
    },
    [showToast, t.settings.backupInvalid]
  );

  const importBackupPayload = useCallback(
    (payload: BackupPayload) => {
      const snapshot = buildBackupPayload();
      setRecoverySnapshot(snapshot);
      void saveNotesBucketToIdb('recoverySnapshot', snapshot);
      applyBackupPayload(payload);
      showToast(t.settings.backupImported, 'success');
      return true;
    },
    [applyBackupPayload, buildBackupPayload, showToast, t.settings.backupImported]
  );

  const importBackup = useCallback(
    (rawJson: string) => {
      const parsed = parseAndValidateBackup(rawJson);
      if (!parsed) return false;
      return importBackupPayload(parsed.payload);
    },
    [importBackupPayload, parseAndValidateBackup]
  );

  const recoverFromSnapshot = useCallback(() => {
    const snapshot = recoverySnapshotRef.current;
    if (!snapshot) return false;
    const validation = migrateAndValidateBackupPayload(snapshot);
    if (!validation.ok) return false;
    applyBackupPayload(validation.payload);
    showToast(t.settings.recoverSuccess, 'success');
    return true;
  }, [applyBackupPayload, showToast, t.settings.recoverSuccess]);

  const resetPersonalData = useCallback(() => {
    setFavorites([]);
    setFavoriteChecklists([]);
    setFavoriteMaterials([]);
    setFavoriteInstruments([]);
    setPinnedGuides([]);
    setRecentGuides([]);
    setRecentChecklists([]);
    setRecentReferences([]);
    setMaterialAccessCounts({});
    setCustomChecklists([]);
    setTimers([]);
    setSearchHistory([]);
    setChecklistProgress({});
    setChecklistSessions({});
    setGuideNotes({});
    setPinnedGuideNotes([]);
    setStandaloneNotes([]);
    setCustomGuideSteps({});
    setGuideReviewStatuses({});
    setSettings(DEFAULT_SETTINGS);
    setRecoverySnapshot(null);
    clearLegacyLocalStorageData();
    void clearAllPersonalDataInIdb().then(() =>
      replaceAllPersonalDataInIdb({
        settings: DEFAULT_SETTINGS,
        favorites: [],
        favoriteChecklists: [],
        favoriteMaterials: [],
        favoriteInstruments: [],
        pinnedGuides: [],
        recentGuides: [],
        recentChecklists: [],
        recentReferences: [],
        materialAccessCounts: {},
        searchHistory: [],
        customChecklists: [],
        timers: [],
        checklistProgress: {},
        checklistSessions: {},
        guideNotes: {},
        pinnedGuideNotes: [],
        standaloneNotes: [],
        customGuideSteps: {},
        guideReviewStatuses: {},
      })
    );
    showToast(t.settings.dataResetDone, 'info');
  }, [showToast, t.settings.dataResetDone]);

  return {
    settings,
    updateSettings,
    t,
    view,
    navigateRoute,
    navigateSpecialty,
    openGuide,
    goBackFromGuide,
    favorites,
    toggleFavorite,
    favoriteChecklists,
    toggleFavoriteChecklist,
    favoriteMaterials,
    toggleFavoriteMaterial,
    favoriteInstruments,
    toggleFavoriteInstrument,
    pinnedGuides,
    togglePinGuide,
    recentGuides,
    recentChecklists,
    recentReferences,
    recordReferenceAccess,
    materialAccessCounts,
    recordMaterialAccess,
    searchHistory,
    addSearchHistory,
    removeSearchHistoryItem,
    clearSearchHistory,
    customChecklists,
    upsertCustomChecklist,
    duplicateCustomChecklistById,
    deleteCustomChecklist,
    timers,
    updateTimers,
    checklistProgress,
    checklistSessions,
    toggleChecklistStep,
    resetChecklistSection,
    resetChecklist,
    startSession,
    completeSession,
    resetAndStartNewSession,
    guideNotes,
    saveGuideNote,
    pinnedGuideNotes,
    togglePinGuideNote,
    standaloneNotes,
    upsertStandaloneNote,
    togglePinStandaloneNote,
    deleteStandaloneNote,
    customGuideSteps,
    saveCustomGuideStep,
    resetCustomGuideStep,
    guideReviewStatuses,
    setGuideReviewStatus,
    toggleGuideReviewStatus,
    toasts,
    showToast,
    dismissToast,
    exportBackup,
    parseAndValidateBackup,
    importBackupPayload,
    importBackup,
    hasRecoverySnapshot: recoverySnapshot !== null,
    recoverFromSnapshot,
    resetPersonalData,
    storageError,
    dismissStorageError,
    chairsideMode,
    toggleChairsideMode,
  };
}
