import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { BottomNav } from './components/common/BottomNav';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';
import { DashboardView } from './components/views/DashboardView';
import { CLINICAL_GUIDES } from './data/guides';
import { SPECIALTIES } from './data/specialties';
import { SUBCATEGORIES } from './data/subcategories';
import { useAppState } from './hooks/useAppState';
import { useOfflineReadiness } from './hooks/useOfflineReadiness';
import {
  ChecklistSection,
  ClinicalGuide,
  NavRoute,
  StandaloneNote,
} from './types/clinical';
import {
  buildChecklistDocument,
  buildGuideSummaryDocument,
  buildNotesDocument,
  PrintableDocument,
} from './utils/exportService';
import type { PendingNoteDraft } from './components/views/NotesView';

const GuidesDirectoryView = lazy(() =>
  import('./components/views/GuidesDirectoryView').then((m) => ({
    default: m.GuidesDirectoryView,
  }))
);
const ChecklistsView = lazy(() =>
  import('./components/views/ChecklistsView').then((m) => ({
    default: m.ChecklistsView,
  }))
);
const MaterialsView = lazy(() =>
  import('./components/views/MaterialsView').then((m) => ({
    default: m.MaterialsView,
  }))
);
const InstrumentsView = lazy(() =>
  import('./components/views/InstrumentsView').then((m) => ({
    default: m.InstrumentsView,
  }))
);
const QuickReferenceCardsView = lazy(() =>
  import('./components/views/QuickReferenceCardsView').then((m) => ({
    default: m.QuickReferenceCardsView,
  }))
);
const TimersView = lazy(() =>
  import('./components/views/TimersView').then((m) => ({
    default: m.TimersView,
  }))
);
const WorkspaceView = lazy(() =>
  import('./components/views/WorkspaceView').then((m) => ({
    default: m.WorkspaceView,
  }))
);
const FavoritesView = lazy(() =>
  import('./components/views/FavoritesView').then((m) => ({
    default: m.FavoritesView,
  }))
);
const NotesView = lazy(() =>
  import('./components/views/NotesView').then((m) => ({
    default: m.NotesView,
  }))
);
const SettingsView = lazy(() =>
  import('./components/views/SettingsView').then((m) => ({
    default: m.SettingsView,
  }))
);
const AboutLegalView = lazy(() =>
  import('./components/views/AboutLegalView').then((m) => ({
    default: m.AboutLegalView,
  }))
);
const SpecialtyView = lazy(() =>
  import('./components/views/SpecialtyView').then((m) => ({
    default: m.SpecialtyView,
  }))
);
const GuideDetailView = lazy(() =>
  import('./components/views/GuideDetailView').then((m) => ({
    default: m.GuideDetailView,
  }))
);
const PrintPreviewModal = lazy(() =>
  import('./components/common/PrintPreviewModal').then((m) => ({
    default: m.PrintPreviewModal,
  }))
);

export default function App() {
  const {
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
    toasts,
    showToast,
    dismissToast,
    exportBackup,
    parseAndValidateBackup,
    importBackupPayload,
    hasRecoverySnapshot,
    recoverFromSnapshot,
    resetPersonalData,
    storageError,
    dismissStorageError,
    chairsideMode,
    toggleChairsideMode,
  } = useAppState();

  const { needRefresh, applyUpdate } = useOfflineReadiness();

  const [pendingNoteDraft, setPendingNoteDraft] = useState<PendingNoteDraft | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [selectedInstrumentId, setSelectedInstrumentId] = useState<string | null>(null);
  const [printDocument, setPrintDocument] = useState<PrintableDocument | null>(null);

  const handleCreateNoteForMaterial = useCallback(
    (materialId: string) => {
      setPendingNoteDraft({ targetType: 'material', materialId });
      navigateRoute('notes');
    },
    [navigateRoute]
  );

  const handleCreateNoteForInstrument = useCallback(
    (instrumentId: string) => {
      setPendingNoteDraft({ targetType: 'instrument', instrumentId });
      navigateRoute('notes');
    },
    [navigateRoute]
  );

  const openMaterialDetail = useCallback(
    (materialId: string) => {
      setSelectedMaterialId(materialId);
      navigateRoute('materials');
    },
    [navigateRoute]
  );

  const openInstrumentDetail = useCallback(
    (instrumentId: string) => {
      setSelectedInstrumentId(instrumentId);
      navigateRoute('instruments');
    },
    [navigateRoute]
  );

  const consumePendingDraft = useCallback(() => {
    setPendingNoteDraft(null);
  }, []);

  const handleExportGuidePdf = useCallback(
    (guide: ClinicalGuide) => {
      const lang = settings.language;
      const spec = SPECIALTIES.find((s) => s.id === guide.specialtyId);
      const sub = SUBCATEGORIES.find((s) => s.id === guide.subcategoryId);
      setPrintDocument(
        buildGuideSummaryDocument({
          guide,
          specialtyTitle: spec ? spec.title[lang] : '',
          subcategoryTitle: sub ? sub.title[lang] : undefined,
          language: lang,
          checkedIds: checklistProgress[guide.id] ?? [],
          customSteps: customGuideSteps,
          personalNote: guideNotes[guide.id],
        })
      );
    },
    [checklistProgress, customGuideSteps, guideNotes, settings.language]
  );

  const handleExportChecklistPdf = useCallback(
    (params: {
      id: string;
      title: string;
      description?: string;
      specialtyTitle: string;
      sections: ChecklistSection[];
      checkedIds: string[];
    }) => {
      setPrintDocument(
        buildChecklistDocument({
          ...params,
          language: settings.language,
        })
      );
    },
    [settings.language]
  );

  const handleExportNotesPdf = useCallback(
    (singleNote?: StandaloneNote) => {
      const lang = settings.language;
      const guideTitleLookup = new Map(
        CLINICAL_GUIDES.map((g) => [g.id, g.title[lang]])
      );
      setPrintDocument(
        buildNotesDocument({
          standaloneNotes,
          guideNotes,
          guideTitleLookup,
          language: lang,
          singleNote,
        })
      );
    },
    [guideNotes, settings.language, standaloneNotes]
  );

  const activeRoute: NavRoute | null = view.type === 'route' ? view.route : null;
  const hideNavChrome = view.type === 'guide' && chairsideMode;

  const pageTitle = useMemo(() => {
    if (view.type === 'route') {
      return view.route === 'home'
        ? `${t.appName} · ${t.appSubtitle}`
        : t.nav[view.route];
    }
    if (view.type === 'specialty') {
      const spec = SPECIALTIES.find((s) => s.id === view.specialtyId);
      return spec ? spec.title[settings.language] : t.nav.guides;
    }
    const guide = CLINICAL_GUIDES.find((g) => g.id === view.guideId);
    return guide ? guide.title[settings.language] : t.nav.guides;
  }, [settings.language, t, view]);

  const totalFavoritesCount =
    favorites.length +
    favoriteChecklists.length +
    favoriteMaterials.length +
    favoriteInstruments.length;

  const notesCount =
    standaloneNotes.length +
    Object.values(guideNotes).filter((val) => val.trim().length > 0).length;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0F2942] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <div className="flex min-h-screen w-full overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#09111E] dark:text-slate-100">
        <Sidebar
          activeRoute={activeRoute}
          favoritesCount={totalFavoritesCount}
          notesCount={notesCount}
          hidden={hideNavChrome}
          t={t}
          onNavigate={navigateRoute}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            pageTitle={pageTitle}
            language={settings.language}
            theme={settings.theme}
            t={t}
            needRefresh={needRefresh}
            chairsideMode={hideNavChrome}
            onApplyUpdate={() => void applyUpdate()}
            onExitChairsideMode={toggleChairsideMode}
            onToggleLanguage={() =>
              updateSettings({ language: settings.language === 'fa' ? 'en' : 'fa' })
            }
            onToggleTheme={() =>
              updateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
            }
          />

          <main
            id="main-content"
            tabIndex={-1}
            className={`mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 pt-5 sm:px-6 lg:px-8 ${
              hideNavChrome ? 'pb-12' : 'pb-24 lg:pb-10'
            }`}
          >
            <Suspense
              fallback={
                <div
                  role="status"
                  aria-busy="true"
                  className="mx-auto max-w-3xl space-y-4 py-8"
                >
                  <div className="h-24 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60" />
                  <div className="h-44 animate-pulse rounded-2xl bg-slate-200/50 dark:bg-slate-800/40" />
                </div>
              }
            >
              {view.type === 'route' && view.route === 'home' && (
                <DashboardView
                  settings={settings}
                  favorites={favorites}
                  favoriteChecklists={favoriteChecklists}
                  favoriteMaterials={favoriteMaterials}
                  favoriteInstruments={favoriteInstruments}
                  recentGuides={recentGuides}
                  recentChecklists={recentChecklists}
                  searchHistory={searchHistory}
                  checklistProgress={checklistProgress}
                  guideReviewStatuses={guideReviewStatuses}
                  t={t}
                  onSelectSpecialty={navigateSpecialty}
                  onOpenGuide={openGuide}
                  onToggleFavorite={toggleFavorite}
                  onToggleFavoriteChecklist={toggleFavoriteChecklist}
                  onToggleFavoriteMaterial={toggleFavoriteMaterial}
                  onToggleFavoriteInstrument={toggleFavoriteInstrument}
                  onAddSearchHistory={addSearchHistory}
                  onRemoveSearchHistoryItem={removeSearchHistoryItem}
                  onClearSearchHistory={clearSearchHistory}
                  onNavigateRoute={navigateRoute}
                  onOpenMaterialDetail={openMaterialDetail}
                  onOpenInstrumentDetail={openInstrumentDetail}
                />
              )}

              {view.type === 'route' && view.route === 'guides' && (
                <GuidesDirectoryView
                  settings={settings}
                  favorites={favorites}
                  recentGuides={recentGuides}
                  checklistProgress={checklistProgress}
                  guideReviewStatuses={guideReviewStatuses}
                  t={t}
                  onOpenGuide={openGuide}
                  onToggleFavorite={toggleFavorite}
                />
              )}

              {view.type === 'route' && view.route === 'checklists' && (
                <ChecklistsView
                  settings={settings}
                  checklistProgress={checklistProgress}
                  checklistSessions={checklistSessions}
                  favoriteChecklists={favoriteChecklists}
                  customChecklists={customChecklists}
                  t={t}
                  onToggleCompactMode={() =>
                    updateSettings({ compactChecklistMode: !settings.compactChecklistMode })
                  }
                  onToggleFavoriteChecklist={toggleFavoriteChecklist}
                  onToggleChecklistItem={(checklistId, itemId, totalCount, validItemIds) =>
                    toggleChecklistStep(checklistId, itemId, true, totalCount, validItemIds)
                  }
                  onResetChecklistSection={resetChecklistSection}
                  onResetChecklist={resetChecklist}
                  onStartSession={startSession}
                  onCompleteSession={completeSession}
                  onResetAndStartNewSession={resetAndStartNewSession}
                  onUpsertCustomChecklist={upsertCustomChecklist}
                  onDuplicateCustomChecklist={duplicateCustomChecklistById}
                  onDeleteCustomChecklist={deleteCustomChecklist}
                  onExportChecklistPdf={handleExportChecklistPdf}
                  onRecordReference={recordReferenceAccess}
                />
              )}

              {view.type === 'route' && view.route === 'materials' && (
                <MaterialsView
                  settings={settings}
                  favoriteMaterials={favoriteMaterials}
                  initialSelectedMaterialId={selectedMaterialId}
                  t={t}
                  onToggleFavoriteMaterial={toggleFavoriteMaterial}
                  onCreateNoteForMaterial={handleCreateNoteForMaterial}
                  onRecordMaterialAccess={recordMaterialAccess}
                  onClearInitialSelection={() => setSelectedMaterialId(null)}
                />
              )}

              {view.type === 'route' && view.route === 'instruments' && (
                <InstrumentsView
                  settings={settings}
                  favoriteInstruments={favoriteInstruments}
                  initialSelectedInstrumentId={selectedInstrumentId}
                  t={t}
                  onToggleFavoriteInstrument={toggleFavoriteInstrument}
                  onCreateNoteForInstrument={handleCreateNoteForInstrument}
                  onClearInitialSelection={() => setSelectedInstrumentId(null)}
                  onRecordReference={recordReferenceAccess}
                  onOpenMaterialDetail={openMaterialDetail}
                />
              )}

              {view.type === 'route' && view.route === 'quick-cards' && (
                <QuickReferenceCardsView settings={settings} t={t} />
              )}

              {view.type === 'route' && view.route === 'timers' && (
                <TimersView
                  settings={settings}
                  timers={timers}
                  t={t}
                  onUpdateTimers={updateTimers}
                />
              )}

              {view.type === 'route' && view.route === 'workspace' && (
                <WorkspaceView
                  settings={settings}
                  pinnedGuides={pinnedGuides}
                  standaloneNotes={standaloneNotes}
                  customChecklists={customChecklists}
                  checklistProgress={checklistProgress}
                  materialAccessCounts={materialAccessCounts}
                  recentReferences={recentReferences}
                  t={t}
                  onOpenGuide={openGuide}
                  onTogglePinGuide={togglePinGuide}
                  onNavigateRoute={navigateRoute}
                  onOpenMaterialDetail={openMaterialDetail}
                  onOpenInstrumentDetail={openInstrumentDetail}
                />
              )}

              {view.type === 'route' && view.route === 'favorites' && (
                <FavoritesView
                  settings={settings}
                  favorites={favorites}
                  favoriteChecklists={favoriteChecklists}
                  favoriteMaterials={favoriteMaterials}
                  favoriteInstruments={favoriteInstruments}
                  recentGuides={recentGuides}
                  checklistProgress={checklistProgress}
                  guideReviewStatuses={guideReviewStatuses}
                  t={t}
                  onOpenGuide={openGuide}
                  onNavigateRoute={navigateRoute}
                  onOpenMaterialDetail={openMaterialDetail}
                  onOpenInstrumentDetail={openInstrumentDetail}
                  onToggleFavorite={toggleFavorite}
                  onToggleFavoriteChecklist={toggleFavoriteChecklist}
                  onToggleFavoriteMaterial={toggleFavoriteMaterial}
                  onToggleFavoriteInstrument={toggleFavoriteInstrument}
                  onBrowseGuides={() => navigateRoute('guides')}
                />
              )}

              {view.type === 'route' && view.route === 'notes' && (
                <NotesView
                  settings={settings}
                  guideNotes={guideNotes}
                  pinnedGuideNotes={pinnedGuideNotes}
                  standaloneNotes={standaloneNotes}
                  t={t}
                  pendingNoteDraft={pendingNoteDraft}
                  onConsumePendingDraft={consumePendingDraft}
                  onOpenGuide={openGuide}
                  onNavigateRoute={navigateRoute}
                  onUpsertStandaloneNote={upsertStandaloneNote}
                  onTogglePinStandaloneNote={togglePinStandaloneNote}
                  onTogglePinGuideNote={togglePinGuideNote}
                  onDeleteStandaloneNote={deleteStandaloneNote}
                  onExportNotesPdf={handleExportNotesPdf}
                />
              )}

              {view.type === 'route' && view.route === 'settings' && (
                <SettingsView
                  settings={settings}
                  hasRecoverySnapshot={hasRecoverySnapshot}
                  storageError={storageError}
                  t={t}
                  onUpdateSettings={updateSettings}
                  onExportBackup={exportBackup}
                  onParseBackup={parseAndValidateBackup}
                  onConfirmImportBackup={importBackupPayload}
                  onRecoverSnapshot={recoverFromSnapshot}
                  onResetPersonalData={resetPersonalData}
                  onDismissStorageError={dismissStorageError}
                  onOpenLegal={() => navigateRoute('info')}
                  onShowToast={showToast}
                />
              )}

              {view.type === 'route' && view.route === 'info' && (
                <AboutLegalView
                  settings={settings}
                  t={t}
                  onShowToast={showToast}
                />
              )}

              {view.type === 'specialty' && (
                <SpecialtyView
                  specialtyId={view.specialtyId}
                  settings={settings}
                  favorites={favorites}
                  recentGuides={recentGuides}
                  checklistProgress={checklistProgress}
                  guideReviewStatuses={guideReviewStatuses}
                  t={t}
                  onBack={() => navigateRoute('home')}
                  onOpenGuide={openGuide}
                  onToggleFavorite={toggleFavorite}
                />
              )}

              {view.type === 'guide' && (
                <GuideDetailView
                  guideId={view.guideId}
                  settings={settings}
                  favorites={favorites}
                  pinnedGuides={pinnedGuides}
                  favoriteChecklists={favoriteChecklists}
                  checklistProgress={checklistProgress}
                  checklistSessions={checklistSessions}
                  guideNotes={guideNotes}
                  pinnedGuideNotes={pinnedGuideNotes}
                  customGuideSteps={customGuideSteps}
                  guideReviewStatuses={guideReviewStatuses}
                  isChairsideMode={chairsideMode}
                  t={t}
                  onBack={goBackFromGuide}
                  onToggleChairsideMode={toggleChairsideMode}
                  onToggleFavorite={toggleFavorite}
                  onTogglePinGuide={togglePinGuide}
                  onExportGuidePdf={handleExportGuidePdf}
                  onToggleFavoriteChecklist={toggleFavoriteChecklist}
                  onTogglePinGuideNote={togglePinGuideNote}
                  onToggleCompactMode={() =>
                    updateSettings({ compactChecklistMode: !settings.compactChecklistMode })
                  }
                  onToggleChecklistItem={(guideId, itemId, totalCount, validItemIds) =>
                    toggleChecklistStep(guideId, itemId, false, totalCount, validItemIds)
                  }
                  onResetChecklistSection={resetChecklistSection}
                  onResetChecklist={resetChecklist}
                  onStartSession={startSession}
                  onCompleteSession={completeSession}
                  onResetAndStartNewSession={resetAndStartNewSession}
                  onSaveGuideNote={saveGuideNote}
                  onSaveCustomStep={saveCustomGuideStep}
                  onResetCustomStep={resetCustomGuideStep}
                  onSetReviewStatus={setGuideReviewStatus}
                  onOpenInstrumentDetail={openInstrumentDetail}
                  onOpenMaterialDetail={openMaterialDetail}
                />
              )}
            </Suspense>

            {!hideNavChrome && (
              <footer className="mt-10 border-t border-slate-200/80 pt-4 text-center dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => navigateRoute('info')}
                  className="inline-flex min-h-[36px] items-center justify-center rounded-xl px-3 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-300"
                >
                  {t.aboutLegal.footerLinkLabel}
                </button>
              </footer>
            )}
          </main>
        </div>

        <BottomNav
          activeRoute={activeRoute}
          hidden={hideNavChrome}
          t={t}
          onNavigate={navigateRoute}
        />

        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>

      {printDocument && (
        <Suspense fallback={null}>
          <PrintPreviewModal
            document={printDocument}
            t={t}
            onClose={() => setPrintDocument(null)}
          />
        </Suspense>
      )}
    </>
  );
}
