import {
  CompletenessDomain,
  ContentReviewStatus,
  DifficultyLevel,
  GuideTemplateType,
  Language,
  NavRoute,
  SectionCompletenessStatus,
} from '../types/clinical';

export interface Translations {
  appName: string;
  appSubtitle: string;
  nav: Record<NavRoute, string>;
  more: string;
  close: string;
  skipToContent: string;
  chairsideMode: {
    enter: string;
    exit: string;
    activeBadge: string;
    criticalWarningsTitle: string;
    noWarningsText: string;
  };
  privacyNotice: {
    notesWarning: string;
    backupWarning: string;
  };
  storageErrors: {
    title: string;
    dismiss: string;
    unsupported: string;
    initFailed: string;
    upgradeFailed: string;
    upgradeBlocked: string;
    quotaExceeded: string;
    transactionAborted: string;
    writeFailed: string;
    recoveryHint: string;
  };
  pwaUpdate: {
    availableTitle: string;
    availableDesc: string;
    updateNowBtn: string;
    firstLoadHint: string;
    offlineVerifiedHint: string;
  };
  aboutLegal: {
    pageTitle: string;
    pageSubtitle: string;
    footerLinkLabel: string;
    about: {
      heading: string;
      paragraphs: string[];
    };
    privacy: {
      heading: string;
      points: string[];
    };
    disclaimer: {
      heading: string;
      points: string[];
    };
    contact: {
      heading: string;
      description: string;
      feedbackNote: string;
      diagnosticsBtn: string;
      diagnosticsCopied: string;
    };
  };
  searchPlaceholder: string;
  searchInSpecialty: string;
  searchMaterials: string;
  searchInstruments: string;
  searchNotes: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  offlineReady: string;
  offlineMode: string;
  onlineMode: string;
  offlineStatuses: {
    online: string;
    offline: string;
    installing: string;
    readyOffline: string;
  };
  cachedLocally: string;
  installApp: string;
  installIOS: string;
  iosInstallTitle: string;
  iosInstallSteps: string[];
  specialtiesHeading: string;
  specialtiesSubheading: string;
  subcategoriesHeading: string;
  allSubcategories: string;
  recentGuides: string;
  favoriteGuides: string;
  recentChecklists: string;
  quickTools: string;
  allGuides: string;
  guidesCount: string;
  subcategoriesCount: string;
  minutes: string;
  difficulty: Record<DifficultyLevel, string>;
  verificationStatus: Record<ContentReviewStatus, string>;
  guideTypes: Record<GuideTemplateType, string>;
  completenessDomains: Record<CompletenessDomain, string>;
  completenessStatuses: Record<SectionCompletenessStatus, string>;
  verificationFilterAll: string;
  reviewStatusSelectLabel: string;
  markAsReviewed: string;
  markAsDraft: string;
  localReviewNotice: string;
  lastReviewedLabel: string;
  recentlyUsed: string;
  addToFavorites: string;
  removeFromFavorites: string;
  openGuide: string;
  back: string;
  backToDashboard: string;
  purpose: string;
  summaryTitle: string;
  indicationsTitle: string;
  equipmentPrepTitle: string;
  contentSectionsTitle: string;
  qualityControlTitle: string;
  troubleshootingTitle: string;
  documentationTitle: string;
  warningsTitle: string;
  lastUpdated: string;
  requiredInstruments: string;
  materialsNeeded: string;
  preparationChecklist: string;
  procedureChecklist: string;
  safetyNotes: string;
  commonMistakes: string;
  contraindications: string;
  patientFactors: string;
  references: string;
  noReferencesNotice: string;
  editablePlaceholderLabel: string;
  tocLabels: {
    overview: string;
    instruments: string;
    materials: string;
    preparation: string;
    workflow: string;
    qualityControl: string;
    safety: string;
    checklists: string;
    completeness: string;
    references: string;
    notes: string;
  };
  checklistDetails: {
    warning: string;
    educationalNote: string;
    linkedInstrument: string;
    linkedMaterial: string;
    source: string;
    showNote: string;
    hideNote: string;
  };
  sourceMeta: {
    verified: string;
    unverified: string;
    ifuWarning: string;
    author: string;
    year: string;
    section: string;
    type: string;
  };
  completenessReport: {
    title: string;
    scoreLabel: string;
    applicableDomains: string;
    completeDomains: string;
    expandReport: string;
    collapseReport: string;
    allComplete: string;
    issuesFound: string;
  };
  contentInventory: {
    buttonLabel: string;
    modalTitle: string;
    subtitle: string;
    totalGuides: string;
    avgCompleteness: string;
    fullyPopulated: string;
    needsExpansion: string;
    uncoveredSubcategories: string;
    recommendedTopics: string;
    incompleteGuides: string;
    noIssues: string;
    openGuide: string;
  };
  editStep: string;
  saveStep: string;
  resetStep: string;
  stepSaved: string;
  personalNotes: string;
  personalNotesPlaceholder: string;
  saveNote: string;
  noteSaved: string;
  resetChecklist: string;
  checklistReset: string;
  checklistSectionsHeading: string;
  checklistDisclaimer: string;
  progress: string;
  completed: string;
  remainingSteps: string;
  steps: string;
  criticalStep: string;
  sectionStatusComplete: string;
  sectionStatusInProgress: string;
  sectionStatusPending: string;
  resetSection: string;
  resetSectionConfirmTitle: string;
  resetSectionConfirmDesc: string;
  resetAllConfirmTitle: string;
  resetAllConfirmDesc: string;
  confirmReset: string;
  sectionResetToast: string;
  compactModeLabel: string;
  sessionModeTitle: string;
  startSession: string;
  sessionActiveLabel: string;
  sessionStartedAt: string;
  completedAtLabel: string;
  markSessionCompleted: string;
  resetAndNewSession: string;
  sessionCompletedBadge: string;
  previousSessions: string;
  noPreviousSessions: string;
  sessionStartedToast: string;
  sessionCompletedToast: string;
  sessionResetNewToast: string;
  resetAndNewSessionConfirmTitle: string;
  resetAndNewSessionConfirmDesc: string;
  noResultsTitle: string;
  noResultsDesc: string;
  clearFilters: string;
  emptyFavoritesTitle: string;
  emptyFavoritesDesc: string;
  browseGuides: string;
  emptyRecentGuides: string;
  emptyRecentChecklists: string;
  emptyNotesTitle: string;
  emptyNotesDesc: string;
  newNote: string;
  editNote: string;
  deleteNote: string;
  pinNote: string;
  unpinNote: string;
  pinnedNotesSection: string;
  noteTitleLabel: string;
  noteContentLabel: string;
  noteTargetTypeLabel: string;
  noteTargetTypes: {
    general: string;
    guide: string;
    specialty: string;
    material: string;
    instrument: string;
  };
  noteSelectGuide: string;
  noteSelectMaterial: string;
  noteSelectInstrument: string;
  noteSpecialtyOptional: string;
  addNoteForItem: string;
  generalCategory: string;
  guideNotesSection: string;
  standaloneNotesSection: string;
  filterAll: string;
  searchUI: {
    suggestionsLabel: string;
    recentSearchesLabel: string;
    clearHistory: string;
    clearSearch: string;
    favoritesOnly: string;
    allSpecialties: string;
    categoryAll: string;
    categoryGuides: string;
    categoryChecklists: string;
    categoryMaterials: string;
    categoryInstruments: string;
    saveSearch: string;
    checklistRefBadge: string;
    showMoreRecentGuides: string;
    showLessRecentGuides: string;
  };
  favoriteTabs: {
    all: string;
    guides: string;
    checklists: string;
    materials: string;
    instruments: string;
  };
  bookmarkChecklist: string;
  removeChecklistBookmark: string;
  bookmarkMaterial: string;
  removeMaterialBookmark: string;
  bookmarkInstrument: string;
  removeInstrumentBookmark: string;
  openChecklistSection: string;
  materialCategories: {
    all: string;
    restorative: string;
    endodontic: string;
    impression: string;
    cement: string;
    preventive: string;
    adhesive: string;
  };
  instrumentCategories: {
    all: string;
    diagnostic: string;
    endodontic: string;
    surgical: string;
    restorative: string;
    periodontal: string;
    prosthodontic: string;
    orthodontic: string;
  };
  materialLabels: {
    composition: string;
    indications: string;
    commonApplications: string;
    advantages: string;
    limitations: string;
    settingTime: string;
    handlingNotes: string;
    storageRequirements: string;
    manufacturerReference: string;
    productDocumentation: string;
    viewDetails: string;
    backToList: string;
    genericIfuNotice: string;
  };
  instrumentLabels: {
    primaryUse: string;
    usageNotes: string;
    sterilization: string;
    clinicalTip: string;
    relatedSpecialty: string;
    associatedMaterials: string;
    tags: string;
    groupBySpecialty: string;
    allSpecialties: string;
    viewDetails: string;
    backToList: string;
  };
  tools: {
    anesthesiaTitle: string;
    anesthesiaDesc: string;
    weightKg: string;
    anestheticAgent: string;
    maxDoseResult: string;
    maxCartridges: string;
    timerTitle: string;
    timerDesc: string;
    startTimer: string;
    pauseTimer: string;
    resetTimer: string;
    presetEtch: string;
    presetBond: string;
    presetSodium: string;
    emergencyTitle: string;
    emergencyDesc: string;
    openChecklist: string;
    quickCardsTitle: string;
    quickCardsDesc: string;
    workspaceTitle: string;
    workspaceDesc: string;
  };
  timersView: {
    title: string;
    subtitle: string;
    clinicalDisclaimer: string;
    addCountdown: string;
    addStopwatch: string;
    timerLabelPlaceholder: string;
    minutesLabel: string;
    secondsLabel: string;
    presetsHeading: string;
    activeTimersHeading: string;
    soundOn: string;
    soundOff: string;
    testSound: string;
    deleteTimer: string;
    completedBadge: string;
    runningBadge: string;
    pausedBadge: string;
    countdownLabel: string;
    stopwatchLabel: string;
    emptyTimers: string;
  };
  quickCards: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    tabs: {
      fdi: string;
      surfaces: string;
      anatomy: string;
      instruments: string;
      materials: string;
      abbreviations: string;
    };
    fdiPermanent: string;
    fdiPrimary: string;
    fdiUpperRight: string;
    fdiUpperLeft: string;
    fdiLowerLeft: string;
    fdiLowerRight: string;
    fdiSelectPrompt: string;
    anatomyClickPrompt: string;
  };
  workspace: {
    title: string;
    subtitle: string;
    pinnedGuidesTitle: string;
    pinnedGuidesEmpty: string;
    pinGuide: string;
    unpinGuide: string;
    customNotesTitle: string;
    customNotesEmpty: string;
    customChecklistsTitle: string;
    customChecklistsEmpty: string;
    frequentMaterialsTitle: string;
    frequentMaterialsEmpty: string;
    recentRefsTitle: string;
    recentRefsEmpty: string;
    accessCountLabel: string;
    openAll: string;
    createChecklist: string;
  };
  customChecklistBuilder: {
    builtinSectionTitle: string;
    customSectionTitle: string;
    createNew: string;
    editChecklist: string;
    duplicateChecklist: string;
    deleteChecklist: string;
    deleteConfirmTitle: string;
    deleteConfirmDesc: string;
    confirmDelete: string;
    titleLabel: string;
    titlePlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    specialtyLabel: string;
    sectionsHeading: string;
    addSection: string;
    removeSection: string;
    sectionTitleLabel: string;
    sectionTitlePlaceholder: string;
    addItem: string;
    removeItem: string;
    itemTextPlaceholder: string;
    itemDescPlaceholder: string;
    criticalToggle: string;
    moveUp: string;
    moveDown: string;
    saveChecklist: string;
    savedToast: string;
    duplicatedToast: string;
    deletedToast: string;
    copySuffix: string;
    validationMissingTitle: string;
    validationMissingItems: string;
    emptyCustomTitle: string;
    emptyCustomDesc: string;
    customBadge: string;
  };
  exportTools: {
    exportGuidePdf: string;
    exportChecklistPdf: string;
    exportNotesPdf: string;
    exportSingleNotePdf: string;
    exportJsonBackup: string;
    previewTitle: string;
    printOrSavePdf: string;
    downloadHtmlFallback: string;
    pdfHint: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageSection: string;
    languageLabel: string;
    languageDesc: string;
    persian: string;
    english: string;
    appearanceSection: string;
    themeLabel: string;
    lightMode: string;
    darkMode: string;
    fontSizeLabel: string;
    fontSmall: string;
    fontMedium: string;
    fontLarge: string;
    terminologyLabel: string;
    terminologyDesc: string;
    offlineSection: string;
    offlineStatusLabel: string;
    offlineAutoCacheLabel: string;
    offlineAutoCacheDesc: string;
    swStatusActive: string;
    swStatusReady: string;
    swStatusInstalling: string;
    swStatusNone: string;
    cachedAppStatusLabel: string;
    cachedAssetsCountLabel: string;
    storageInfoLabel: string;
    storageUsedLabel: string;
    storageAvailableLabel: string;
    storageUnsupported: string;
    installStatusLabel: string;
    installStatusInstalled: string;
    installStatusInstallable: string;
    installStatusIOS: string;
    installStatusBrowser: string;
    refreshCacheStatus: string;
    clearCacheBtn: string;
    clearCacheConfirmTitle: string;
    clearCacheConfirmDesc: string;
    confirmClearCache: string;
    cacheClearedToast: string;
    backupSection: string;
    exportBackup: string;
    importBackup: string;
    resetAllData: string;
    resetConfirmTitle: string;
    resetConfirmDesc: string;
    confirmReset: string;
    cancel: string;
    backupExported: string;
    backupImported: string;
    backupInvalid: string;
    backupFileTooLarge: string;
    backupReadError: string;
    migratedNotice: string;
    recoveryInstructionsTitle: string;
    recoveryInstructionsSteps: string[];
    importConfirmTitle: string;
    importConfirmDesc: string;
    importConfirmStats: string;
    confirmImportOverwrite: string;
    recoverSnapshotBtn: string;
    recoverSnapshotDesc: string;
    recoverSuccess: string;
    dataResetDone: string;
    aboutSection: string;
    aboutDesc: string;
    architectureNote: string;
    legalLinkBtn: string;
    versionLabel: string;
  };
}

export const translations: Record<Language, Translations> = {
  fa: {
    appName: 'Chairside',
    appSubtitle: 'راهنمای هوشمند کنار یونیت',
    nav: {
      home: 'داشبورد',
      guides: 'راهنماهای بالینی',
      checklists: 'چک‌لیست‌ها',
      materials: 'مواد دندانی',
      instruments: 'ابزارها',
      'quick-cards': 'کارت‌های مرجع',
      timers: 'تایمر بالینی',
      workspace: 'میز کار شخصی',
      favorites: 'علاقه‌مندی‌ها',
      notes: 'یادداشت‌ها',
      settings: 'تنظیمات',
      info: 'درباره و حریم خصوصی',
    },
    more: 'بیشتر',
    close: 'بستن',
    skipToContent: 'پرش به محتوای اصلی',
    chairsideMode: {
      enter: 'حالت مطالعه کنار یونیت',
      exit: 'خروج از حالت کنار یونیت',
      activeBadge: 'حالت کنار یونیت فعال',
      criticalWarningsTitle: 'هشدارها و نکات ایمنی فوری',
      noWarningsText: 'هشدار ویژه ثبت نشده است.',
    },
    privacyNotice: {
      notesWarning:
        'هشدار حریم خصوصی: از وارد کردن نام بیمار، کد ملی، شماره تماس یا اطلاعات هویتی/پزشکی قابل شناسایی (PHI/PII) در یادداشت‌ها خودداری کنید.',
      backupWarning:
        'فایل پشتیبان JSON به‌صورت متن ساده ذخیره می‌شود و فقط روی دستگاه شما نگهداری می‌گردد؛ از ذخیره اطلاعات هویتی بیماران در آن خودداری کنید.',
    },
    storageErrors: {
      title: 'خطا در ذخیره‌سازی محلی (IndexedDB)',
      dismiss: 'بستن اعلان',
      unsupported: 'مرورگر فعلی از IndexedDB پشتیبانی نمی‌کند؛ تغییرات پس از بسته شدن تب حفظ نمی‌شوند.',
      initFailed: 'راه‌اندازی پایگاه داده محلی با خطا مواجه شد. فضای ذخیره و دسترسی مرورگر را بررسی کنید.',
      upgradeFailed: 'به‌روزرسانی ساختار پایگاه داده محلی ناموفق بود. از داده‌ها خروجی JSON بگیرید.',
      upgradeBlocked: 'نسخه دیگری از برنامه در یک تب دیگر باز است؛ سایر تب‌ها را ببندید و صفحه را تازه‌سازی کنید.',
      quotaExceeded: 'ظرفیت فضای ذخیره‌سازی مرورگر پر شده است. ابتدا فایل پشتیبان JSON تهیه و سپس کش یا داده‌های اضافی را آزاد کنید.',
      transactionAborted: 'تراکنش ذخیره‌سازی متوقف شد. تغییرات اخیر ممکن است ذخیره نشده باشند.',
      writeFailed: 'ذخیره آخرین تغییر در حافظه محلی با خطا روبه‌رو شد.',
      recoveryHint: 'برای اطمینان، در بخش پشتیبان‌گیری یک فایل JSON خروجی بگیرید.',
    },
    pwaUpdate: {
      availableTitle: 'نسخه جدید برنامه آماده است',
      availableDesc: 'نسخه تازه‌تری دانلود شده است؛ بدون از دست رفتن یادداشت‌های فعلی، هر زمان مایل بودید بروزرسانی را اعمال کنید.',
      updateNowBtn: 'بروزرسانی و بارگذاری مجدد',
      firstLoadHint: 'نکته استفاده آفلاین: بارگذاری کامل اولیه به اتصال اینترنت نیاز دارد؛ پس از فعال شدن سرویس آفلاین، تمام مراجع و ابزارها بدون اینترنت در دسترس هستند.',
      offlineVerifiedHint: 'فایل‌های هسته در Cache Storage کش شده‌اند و داده‌های شخصی در IndexedDB ذخیره می‌شوند.',
    },
    aboutLegal: {
      pageTitle: 'درباره، حریم خصوصی و سلب مسئولیت بالینی',
      pageSubtitle: 'معماری Local-First، سیاست نگهداری محلی داده‌ها و حدود استفاده آموزشی/حرفه‌ای از Chairside',
      footerLinkLabel: 'درباره · حریم خصوصی · سلب مسئولیت بالینی · بازخورد',
      about: {
        heading: 'درباره Chairside',
        paragraphs: [
          'Chairside یک مرجع بالینی سریع، دوزبانه (فارسی/انگلیسی) و آفلاین‌محور برای دندانپزشکان، دستیاران و دانشجویان دندانپزشکی است.',
          'تمامی ۱۲ تخصص و ۱۰۷ راهنمای ساختاریافته به همراه چک‌لیست‌های چندبخشی، کتابخانه مواد و ابزارها، کارت‌های مرجع سریع، محاسبه‌گر بی‌حسی و تایمرها به صورت کاملاً محلی در مرورگر اجرا می‌شوند.',
        ],
      },
      privacy: {
        heading: 'سیاست حریم خصوصی و نگهداری داده (Local-First)',
        points: [
          'تمامی یادداشت‌ها، علاقه‌مندی‌ها، چک‌لیست‌های سفارشی و پیشرفت جلسات منحصراً در IndexedDB دستگاه شما ذخیره می‌شوند.',
          'هیچ ردیاب (Analytics)، کوکی تبلیغاتی، فونت خارجی یا ارسال داده به سرور وجود ندارد.',
          'این برنامه برای ثبت پرونده بیمار طراحی نشده است؛ از وارد کردن اطلاعات هویتی بیماران (نام، کد ملی، تلفن یا شرح حال قابل شناسایی) اکیداً خودداری کنید.',
        ],
      },
      disclaimer: {
        heading: 'سلب مسئولیت پزشکی و آموزشی',
        points: [
          'محتوای Chairside صرفاً جنبه مرور سریع آموزشی و کمک‌بصری در کنار یونیت دارد و جایگزین تشخیص بالینی، قضاوت حرفه‌ای پزشک یا پروتکل‌های مصوب دانشگاهی/درمانی نیست.',
          'مقادیر اختلاط، زمان‌بندی مواد و تنظیمات دستگاه‌ها را همواره با دستورالعمل رسمی کارخانه سازنده (IFU) و شرایط خاص هر بیمار تطبیق دهید.',
          'این نرم‌افزار فاقد تاییدیه تجهیزات پزشکی یا رگولاتوری بالینی است و مسئولیت نهایی تصمیم‌گیری درمانی بر عهده دندانپزشک معالج است.',
        ],
      },
      contact: {
        heading: 'تماس، گزارش خطا و خلاصه تشخیصی',
        description:
          'برای گزارش ناهماهنگی‌های علمی یا اشکالات فنی، ابتدا یک خلاصه غیرشخصی از وضعیت سیستم را کپی کرده و همراه شرح مورد برای تیم نگهداری کلینیک یا توسعه‌دهنده ارسال کنید.',
        feedbackNote:
          'در خلاصه تشخیصی فقط وضعیت اتصال، کش آفلاین، نسخه و مصرف فضا قرار می‌گیرد و هیچ یادداشت یا داده شخصی شما کپی نمی‌شود.',
        diagnosticsBtn: 'کپی خلاصه تشخیصی غیرشخصی',
        diagnosticsCopied: 'خلاصه وضعیت سیستم در کلیپ‌بورد کپی شد',
      },
    },
    searchPlaceholder: 'جستجو در راهنماها، مواد، ابزارها یا اصطلاحات انگلیسی...',
    searchInSpecialty: 'جستجو در این تخصص...',
    searchMaterials: 'جستجوی ماده دندانی یا کاربرد...',
    searchInstruments: 'جستجوی ابزار، نوع یا روش استریلیزاسیون...',
    searchNotes: 'جستجو در یادداشت‌های شخصی...',
    welcomeTitle: 'مرجع بالینی سریع کنار یونیت',
    welcomeSubtitle: 'دسترسی آفلاین به پروتکل‌های درمانی، چک‌لیست‌های مرحله‌به‌مرحله، مواد و ابزارهای دندانپزشکی',
    offlineReady: 'آماده استفاده آفلاین',
    offlineMode: 'حالت آفلاین فعال · داده‌های محلی',
    onlineMode: 'متصل · آماده همگام‌سازی محلی',
    offlineStatuses: {
      online: 'آنلاین',
      offline: 'آفلاین',
      installing: 'در حال نصب و کش آفلاین...',
      readyOffline: 'برنامه آماده کار آفلاین است',
    },
    cachedLocally: 'ذخیره‌سازی محلی',
    installApp: 'نصب اپلیکیشن',
    installIOS: 'نصب در آیفون',
    iosInstallTitle: 'نصب Chairside در آیفون و آیپد',
    iosInstallSteps: [
      'در نوار مرورگر Safari دکمه Share را لمس کنید.',
      'به پایین اسکرول کرده و گزینه Add to Home Screen را انتخاب کنید.',
    ],
    specialtiesHeading: 'تخصص‌های دندانپزشکی',
    specialtiesSubheading: 'انتخاب بخش بالینی برای مشاهده زیرشاخه‌ها، راهنماها و پروتکل‌ها',
    subcategoriesHeading: 'زیرشاخه‌های تخصصی',
    allSubcategories: 'همه زیرشاخه‌ها',
    recentGuides: 'راهنماهای اخیراً باز شده',
    favoriteGuides: 'راهنماهای برگزیده',
    recentChecklists: 'چک‌لیست‌های اخیر',
    quickTools: 'ابزارهای سریع کنار یونیت',
    allGuides: 'همه راهنماهای بالینی',
    guidesCount: 'راهنما',
    subcategoriesCount: 'زیرشاخه',
    minutes: 'دقیقه',
    difficulty: {
      basic: 'پایه',
      intermediate: 'متوسط',
      advanced: 'پیشرفته',
    },
    verificationStatus: {
      draft: 'پیش‌نویس',
      'source-required': 'نیازمند تکمیل/تایید منبع',
      'needs-clinical-review': 'آماده بازبینی بالینی',
      'clinically-reviewed': 'بازبینی‌شده توسط پزشک (محلی)',
      published: 'تایید و انتشار نهایی (محلی)',
    },
    guideTypes: {
      procedure: 'پروتکل درمانی',
      material: 'مرجع مواد',
      instrument: 'مرجع ابزارها',
      equipment: 'تجهیزات بالینی',
      'infection-control': 'کنترل عفونت',
      emergency: 'اورژانس پزشکی',
      anatomy: 'آناتومی و تشخیص',
    },
    completenessDomains: {
      overview: 'مرور کلی و خلاصه',
      purpose: 'هدف بالینی',
      indications: 'اندیکاسیون‌ها',
      contraindicationsOrLimitations: 'ممنوعیت‌ها و محدودیت‌ها',
      patientAssessment: 'ارزیابی بیمار',
      requiredInstruments: 'ابزارهای مورد نیاز',
      requiredMaterials: 'مواد مصرفی',
      equipmentPreparation: 'آماده‌سازی تجهیزات',
      procedureOrWorkflow: 'مراحل اجرا و چک‌لیست',
      qualityControl: 'کنترل کیفیت',
      commonErrors: 'خطاهای رایج',
      troubleshooting: 'عیب‌یابی بالینی',
      safetyConsiderations: 'نکات ایمنی و هشدارها',
      documentation: 'مستندسازی پرونده',
      references: 'منابع علمی معتبر',
    },
    completenessStatuses: {
      complete: 'تکمیل‌شده',
      incomplete: 'ناقص',
      'not-applicable': 'غیرمرتبط با الگو',
      'requires-clinical-review': 'نیازمند بازبینی بالینی',
      'requires-source-verification': 'نیازمند تایید منبع / IFU',
    },
    verificationFilterAll: 'همه وضعیت‌های بازبینی',
    reviewStatusSelectLabel: 'وضعیت بازبینی محلی در این دستگاه',
    markAsReviewed: 'ثبت تایید بازبینی در این دستگاه',
    markAsDraft: 'بازگشت به وضعیت پیش‌نویس',
    localReviewNotice: 'وضعیت بازبینی محلی در این دستگاه به‌روزرسانی شد',
    lastReviewedLabel: 'تاریخ آخرین بازبینی',
    recentlyUsed: 'استفاده اخیر',
    addToFavorites: 'افزودن به علاقه‌مندی‌ها',
    removeFromFavorites: 'حذف از علاقه‌مندی‌ها',
    openGuide: 'مشاهده راهنما',
    back: 'بازگشت',
    backToDashboard: 'بازگشت به داشبورد',
    purpose: 'هدف بالینی و آموزشی',
    summaryTitle: 'خلاصه کلیدی بالینی',
    indicationsTitle: 'موارد تجویز و اندیکاسیون‌ها',
    equipmentPrepTitle: 'آماده‌سازی دستگاه و تجهیزات',
    contentSectionsTitle: 'محتوای تخصصی و ساختاریافته',
    qualityControlTitle: 'کنترل کیفیت و ارزیابی نتیجه',
    troubleshootingTitle: 'عیب‌یابی و مدیریت مشکلات حین کار',
    documentationTitle: 'الزامات مستندسازی در پرونده',
    warningsTitle: 'هشدارهای بحرانی',
    lastUpdated: 'آخرین به‌روزرسانی',
    requiredInstruments: 'ابزارهای مورد نیاز',
    materialsNeeded: 'مواد و تجهیزات مصرفی',
    preparationChecklist: 'چک‌لیست آماده‌سازی پیش از درمان',
    procedureChecklist: 'چک‌لیست مراحل اجرا',
    safetyNotes: 'نکات ایمنی و هشدارهای بالینی',
    commonMistakes: 'خطاهای رایج و نکات پیشگیرانه',
    contraindications: 'موارد منع مصرف و احتیاط',
    patientFactors: 'عوامل اختصاصی بیمار',
    references: 'منابع علمی و مراجع',
    noReferencesNotice: 'برای این بخش هنوز منبع تاییدشده اختصاصی ثبت نشده است؛ مراحل زیر به عنوان الگوی سازمانی قابل ویرایش ارائه شده‌اند.',
    editablePlaceholderLabel: 'الگوی قابل ویرایش — نیازمند تکمیل با پروتکل تاییدشده کلینیک',
    tocLabels: {
      overview: 'مرور کلی',
      instruments: 'ابزارها',
      materials: 'مواد',
      preparation: 'آماده‌سازی',
      workflow: 'مراحل اجرا',
      qualityControl: 'کنترل کیفیت',
      safety: 'ایمنی و هشدارها',
      checklists: 'چک‌لیست‌ها',
      completeness: 'ارزیابی تکمیل',
      references: 'منابع',
      notes: 'یادداشت',
    },
    checklistDetails: {
      warning: 'هشدار ایمنی',
      educationalNote: 'نکته آموزشی',
      linkedInstrument: 'ابزار مرتبط',
      linkedMaterial: 'ماده مرتبط',
      source: 'منبع',
      showNote: 'نکته آموزشی',
      hideNote: 'بستن نکته',
    },
    sourceMeta: {
      verified: 'منبع تاییدشده',
      unverified: 'نیازمند بررسی IFU / پروتکل محلی',
      ifuWarning: 'مقادیر دقیق زمان‌بندی، اختلاط و پارامترهای دستگاه باید مطابق بروشور رسمی همان برند یا پروتکل مصوب کلینیک بررسی شود.',
      author: 'نویسنده / سازمان',
      year: 'سال',
      section: 'بخش مرجع',
      type: 'نوع منبع',
    },
    completenessReport: {
      title: 'گزارش تکمیل محتوای ۱۵ حوزه‌ای',
      scoreLabel: 'پوشش محتوایی',
      applicableDomains: 'حوزه‌های مرتبط',
      completeDomains: 'تکمیل‌شده',
      expandReport: 'مشاهده جزئیات حوزه‌ها',
      collapseReport: 'بستن جزئیات حوزه‌ها',
      allComplete: 'تمامی حوزه‌های مرتبط دارای محتوای تخصصی ساختاریافته هستند.',
      issuesFound: 'موارد نیازمند تکمیل یا بررسی منبع',
    },
    contentInventory: {
      buttonLabel: 'گزارش جامع کتابخانه محتوا',
      modalTitle: 'ارزیابی تکمیل محتوا و پوشش تخصص‌ها',
      subtitle: 'گزارش لحظه‌ای کیفیت، پوشش زیرشاخه‌ها و حوزه‌های نیازمند بررسی یا توسعه در کل ۱۲ تخصص',
      totalGuides: 'کل راهنماها',
      avgCompleteness: 'میانگین تکمیل محتوا',
      fullyPopulated: 'راهنمای کامل',
      needsExpansion: 'نیازمند بررسی منبع / تکمیل',
      uncoveredSubcategories: 'زیرشاخه‌های بدون راهنما',
      recommendedTopics: 'موضوعات پیشنهادی برای توسعه بعدی',
      incompleteGuides: 'راهنماهای نیازمند توجه در این تخصص',
      noIssues: 'تمامی زیرشاخه‌ها پوشش داده شده‌اند و حوزه‌های محتوایی کامل است.',
      openGuide: 'باز کردن راهنما',
    },
    editStep: 'ویرایش مرحله',
    saveStep: 'ذخیره متن مرحله',
    resetStep: 'بازگشت به متن پیش‌فرض',
    stepSaved: 'متن مرحله در حافظه محلی ذخیره شد',
    personalNotes: 'یادداشت شخصی پزشک',
    personalNotesPlaceholder: 'نکات بالینی، تنظیمات فایل، برند کامپوزیت یا تجربه شخصی خود را برای این پروتکل یادداشت کنید...',
    saveNote: 'ذخیره یادداشت',
    noteSaved: 'یادداشت با موفقیت ذخیره شد',
    resetChecklist: 'بازنشانی تیک‌ها',
    checklistReset: 'چک‌لیست بازنشانی شد',
    checklistSectionsHeading: 'بخش‌های چک‌لیست بالینی',
    checklistDisclaimer:
      'این چک‌لیست صرفاً ابزار یادآوری و سازمان‌دهی است و جایگزین قضاوت حرفه‌ای، دستورالعمل تأییدشده یا ارزیابی بالینی نمی‌شود.',
    progress: 'پیشرفت',
    completed: 'تکمیل شده',
    remainingSteps: 'باقی‌مانده',
    steps: 'مرحله',
    criticalStep: 'مرحله حیاتی',
    sectionStatusComplete: 'تکمیل شده',
    sectionStatusInProgress: 'در حال انجام',
    sectionStatusPending: 'شروع نشده',
    resetSection: 'بازنشانی بخش',
    resetSectionConfirmTitle: 'بازنشانی این بخش؟',
    resetSectionConfirmDesc: 'تیک‌های ثبت‌شده در این بخش پاک می‌شوند، اما سایر بخش‌ها دست‌نخورده باقی می‌مانند.',
    resetAllConfirmTitle: 'بازنشانی کل چک‌لیست؟',
    resetAllConfirmDesc: 'تمامی موارد تیک‌خورده این چک‌لیست بازنشانی خواهند شد. آیا ادامه می‌دهید؟',
    confirmReset: 'تایید بازنشانی',
    sectionResetToast: 'بخش انتخابی بازنشانی شد',
    compactModeLabel: 'حالت فشرده کنار یونیت',
    sessionModeTitle: 'حالت جلسه بالینی',
    startSession: 'شروع جلسه',
    sessionActiveLabel: 'جلسه فعال',
    sessionStartedAt: 'زمان شروع',
    completedAtLabel: 'زمان اتمام',
    markSessionCompleted: 'ثبت اتمام جلسه',
    resetAndNewSession: 'بازنشانی و شروع جلسه جدید',
    sessionCompletedBadge: 'تکمیل‌شده',
    previousSessions: 'جلسات قبلی',
    noPreviousSessions: 'هنوز جلسه‌ای برای این چک‌لیست ثبت نشده است.',
    sessionStartedToast: 'جلسه جدید آغاز و زمان شروع ثبت شد',
    sessionCompletedToast: 'جلسه به عنوان تکمیل‌شده ثبت گردید',
    sessionResetNewToast: 'چک‌لیست بازنشانی و جلسه جدید آغاز شد',
    resetAndNewSessionConfirmTitle: 'بازنشانی و شروع جلسه جدید؟',
    resetAndNewSessionConfirmDesc: 'تیک‌های فعلی این چک‌لیست پاک شده و یک جلسه جدید با زمان شروع تازه ثبت می‌شود.',
    noResultsTitle: 'موردی یافت نشد',
    noResultsDesc: 'عبارت جستجو یا فیلترهای انتخابی را تغییر دهید تا موارد بیشتری نمایش داده شوند.',
    clearFilters: 'پاک کردن فیلترها',
    emptyFavoritesTitle: 'هنوز راهنمایی به علاقه‌مندی‌ها اضافه نشده است',
    emptyFavoritesDesc: 'با لمس آیکون نشانگر روی هر راهنمای بالینی، آن را برای دسترسی سریع کنار یونیت ذخیره کنید.',
    browseGuides: 'مشاهده راهنماها',
    emptyRecentGuides: 'هنوز راهنمایی باز نشده است. از بخش تخصص‌ها یک پروتکل را انتخاب کنید.',
    emptyRecentChecklists: 'هنوز چک‌لیستی تکمیل نشده است.',
    emptyNotesTitle: 'یادداشتی ثبت نشده است',
    emptyNotesDesc: 'می‌توانید یادداشت‌های بالینی مستقل ایجاد کنید یا در صفحه هر راهنما یادداشت ثبت کنید.',
    newNote: 'یادداشت جدید',
    editNote: 'ویرایش یادداشت',
    deleteNote: 'حذف یادداشت',
    pinNote: 'سنجاق کردن یادداشت',
    unpinNote: 'برداشتن سنجاق',
    pinnedNotesSection: 'یادداشت‌های سنجاق‌شده (مهم)',
    noteTitleLabel: 'عنوان یادداشت',
    noteContentLabel: 'متن یادداشت بالینی',
    noteTargetTypeLabel: 'اتصال یادداشت به',
    noteTargetTypes: {
      general: 'یادداشت عمومی',
      guide: 'راهنمای بالینی',
      specialty: 'تخصص دندانپزشکی',
      material: 'ماده دندانی',
      instrument: 'ابزار دندانپزشکی',
    },
    noteSelectGuide: 'انتخاب راهنمای بالینی',
    noteSelectMaterial: 'انتخاب ماده دندانی',
    noteSelectInstrument: 'انتخاب ابزار دندانپزشکی',
    noteSpecialtyOptional: 'تخصص مرتبط (اختیاری)',
    addNoteForItem: 'افزودن یادداشت',
    generalCategory: 'عمومی',
    guideNotesSection: 'یادداشت‌های متصل به راهنماها',
    standaloneNotesSection: 'یادداشت‌های بالینی و اختصاصی',
    filterAll: 'همه',
    searchUI: {
      suggestionsLabel: 'پیشنهادهای جستجو',
      recentSearchesLabel: 'جستجوهای اخیر',
      clearHistory: 'پاک کردن تاریخچه',
      clearSearch: 'پاک کردن جستجو',
      favoritesOnly: 'فقط علاقه‌مندی‌ها',
      allSpecialties: 'همه تخصص‌ها',
      categoryAll: 'همه نتایج',
      categoryGuides: 'راهنماها',
      categoryChecklists: 'چک‌لیست‌ها',
      categoryMaterials: 'مواد دندانی',
      categoryInstruments: 'ابزارها',
      saveSearch: 'جستجو',
      checklistRefBadge: 'مرجع چک‌لیست',
      showMoreRecentGuides: 'نمایش همه راهنماهای اخیر',
      showLessRecentGuides: 'نمایش خلاصه‌تر',
    },
    favoriteTabs: {
      all: 'همه ذخیره‌شده‌ها',
      guides: 'راهنماها',
      checklists: 'مراجع چک‌لیست',
      materials: 'مواد دندانی',
      instruments: 'ابزارها',
    },
    bookmarkChecklist: 'نشان کردن چک‌لیست',
    removeChecklistBookmark: 'حذف نشان چک‌لیست',
    bookmarkMaterial: 'نشان کردن ماده',
    removeMaterialBookmark: 'حذف نشان ماده',
    bookmarkInstrument: 'نشان کردن ابزار',
    removeInstrumentBookmark: 'حذف نشان ابزار',
    openChecklistSection: 'مشاهده در راهنما',
    materialCategories: {
      all: 'همه مواد',
      restorative: 'ترمیمی',
      endodontic: 'اندو',
      impression: 'قالب‌گیری',
      cement: 'سمان‌ها',
      preventive: 'پیشگیری',
      adhesive: 'چسبنده / باندینگ',
    },
    instrumentCategories: {
      all: 'همه ابزارها',
      diagnostic: 'معاینه',
      endodontic: 'اندودانتیکس',
      surgical: 'جراحی',
      restorative: 'ترمیمی',
      periodontal: 'پریودانتیکس',
      prosthodontic: 'پروتز',
      orthodontic: 'ارتودنسی',
    },
    materialLabels: {
      composition: 'ترکیب اصلی',
      indications: 'موارد کاربرد',
      commonApplications: 'کاربردهای رایج بالینی',
      advantages: 'مزایا',
      limitations: 'محدودیت‌ها و احتیاط‌ها',
      settingTime: 'زمان کار و سخت شدن',
      handlingNotes: 'نکات کاربردی کنار یونیت',
      storageRequirements: 'شرایط نگهداری',
      manufacturerReference: 'ارجاع به دستورالعمل سازنده (IFU)',
      productDocumentation: 'مستندات همراه محصول',
      viewDetails: 'مشاهده جزئیات کامل',
      backToList: 'بازگشت به فهرست مواد',
      genericIfuNotice:
        'اطلاعات زیر جنبه آموزشی و کلی دارد؛ مقادیر دقیق اختلاط و زمان‌بندی را از بروشور رسمی همان برند بررسی کنید.',
    },
    instrumentLabels: {
      primaryUse: 'کاربرد اصلی',
      usageNotes: 'نحوه استفاده و نکات کاربردی',
      sterilization: 'پروتکل استریلیزاسیون',
      clinicalTip: 'نکته بالینی',
      relatedSpecialty: 'تخصص‌های مرتبط',
      associatedMaterials: 'مواد دندانی مرتبط',
      tags: 'برچسب‌ها',
      groupBySpecialty: 'تخصص',
      allSpecialties: 'همه تخصص‌ها',
      viewDetails: 'مشاهده جزئیات ابزار',
      backToList: 'بازگشت به کتابخانه ابزارها',
    },
    tools: {
      anesthesiaTitle: 'محاسبه‌گر حداکثر دوز بی‌حسی',
      anesthesiaDesc: 'محاسبه سریع حداکثر کارپول مجاز بر اساس وزن بیمار',
      weightKg: 'وزن بیمار (کیلوگرم)',
      anestheticAgent: 'نوع ماده بی‌حسی',
      maxDoseResult: 'حداکثر دوز مجاز',
      maxCartridges: 'حداکثر کارپول (۱.۸ میلی‌لیتر)',
      timerTitle: 'زمان‌سنج بالینی',
      timerDesc: 'تایمرهای همزمان، کرونومتر و هشدار صوتی کنار یونیت',
      startTimer: 'شروع',
      pauseTimer: 'توقف',
      resetTimer: 'ریست',
      presetEtch: 'بازه ۱۵ ثانیه',
      presetBond: 'بازه ۲۰ ثانیه',
      presetSodium: 'بازه ۶۰ ثانیه',
      emergencyTitle: 'چک‌لیست اورژانس مطب',
      emergencyDesc: 'دسترسی فوری به اقدامات اولیه سنکوپ و آنافیلاکسی',
      openChecklist: 'باز کردن چک‌لیست',
      quickCardsTitle: 'کارت‌های مرجع سریع',
      quickCardsDesc: 'شماره‌گذاری FDI، سطوح دندانی، آناتومی و مخفف‌ها',
      workspaceTitle: 'میز کار شخصی',
      workspaceDesc: 'راهنماهای سنجاق‌شده، چک‌لیست‌های سفارشی و یادداشت‌ها',
    },
    timersView: {
      title: 'مدیریت زمان و تایمرهای دندانپزشکی',
      subtitle: 'اجرای همزمان چند تایمر شمارش معکوس و کرونومتر برای آموزش و نظم‌دهی جریان کار',
      clinicalDisclaimer:
        'زمان‌های پیش‌فرض صرفاً ابزار کمکی برای مدیریت کار و آموزش هستند و نباید به‌عنوان توصیه بالینی قطعی تلقی شوند؛ همواره بروشور سازنده و شرایط بیمار را ملاک قرار دهید.',
      addCountdown: 'افزودن تایمر معکوس',
      addStopwatch: 'افزودن کرونومتر',
      timerLabelPlaceholder: 'برچسب تایمر (مثلاً: زمان‌بندی شستشو یا مرحله تمرین)',
      minutesLabel: 'دقیقه',
      secondsLabel: 'ثانیه',
      presetsHeading: 'الگوهای آماده جریان کار (غیرتجویزی)',
      activeTimersHeading: 'تایمرهای فعال',
      soundOn: 'صدای اعلان فعال',
      soundOff: 'بی‌صدا',
      testSound: 'تست صدای اعلان',
      deleteTimer: 'حذف تایمر',
      completedBadge: 'پایان زمان',
      runningBadge: 'در حال اجرا',
      pausedBadge: 'متوقف',
      countdownLabel: 'شمارش معکوس',
      stopwatchLabel: 'کرونومتر',
      emptyTimers: 'هنوز تایمری اضافه نشده است. از دکمه‌های بالا یا الگوهای آماده یک تایمر بسازید.',
    },
    quickCards: {
      title: 'کارت‌های مرجع سریع کنار یونیت',
      subtitle: 'دسترسی فوری آفلاین به کدهای FDI، اصطلاحات سطوح، آناتومی دندان و مخفف‌های رایج',
      searchPlaceholder: 'جستجو در کارت‌ها، کدها، نام ابزار یا مخفف‌ها...',
      tabs: {
        fdi: 'شماره‌گذاری FDI',
        surfaces: 'سطوح دندانی',
        anatomy: 'آناتومی دندان',
        instruments: 'نام ابزارهای رایج',
        materials: 'اصطلاحات مواد',
        abbreviations: 'مخفف‌های بالینی',
      },
      fdiPermanent: 'دندان‌های دائمی (۳۲ دندان)',
      fdiPrimary: 'دندان‌های شیری (۲۰ دندان)',
      fdiUpperRight: 'بالا راست (Q1/Q5)',
      fdiUpperLeft: 'بالا چپ (Q2/Q6)',
      fdiLowerLeft: 'پایین چپ (Q3/Q7)',
      fdiLowerRight: 'پایین راست (Q4/Q8)',
      fdiSelectPrompt: 'روی هر شماره دندان کلیک کنید تا نام کامل و نکته آناتومیک آن نمایش داده شود.',
      anatomyClickPrompt: 'روی هر لایه در نمودار یا فهرست کلیک کنید.',
    },
    workspace: {
      title: 'میز کار شخصی پزشک',
      subtitle: 'دسترسی متمرکز به راهنماهای سنجاق‌شده، چک‌لیست‌های سفارشی، مواد پرکاربرد و مراجع اخیر',
      pinnedGuidesTitle: 'راهنماهای سنجاق‌شده',
      pinnedGuidesEmpty: 'هنوز راهنمایی را سنجاق نکرده‌اید. در صفحه هر راهنما دکمه سنجاق را بزنید.',
      pinGuide: 'سنجاق به میز کار',
      unpinGuide: 'حذف سنجاق میز کار',
      customNotesTitle: 'یادداشت‌های شخصی اخیر',
      customNotesEmpty: 'هنوز یادداشتی ثبت نشده است.',
      customChecklistsTitle: 'الگوهای چک‌لیست سفارشی',
      customChecklistsEmpty: 'هنوز چک‌لیست سفارشی نساخته‌اید.',
      frequentMaterialsTitle: 'مواد دندانی پرمراجعه',
      frequentMaterialsEmpty: 'با باز کردن جزئیات مواد دندانی، موارد پرمراجعه شما اینجا ثبت می‌شوند.',
      recentRefsTitle: 'مراجع اخیراً مشاهده‌شده',
      recentRefsEmpty: 'هنوز مرجعی در این نشست باز نشده است.',
      accessCountLabel: 'بار مشاهده',
      openAll: 'مشاهده همه',
      createChecklist: 'ساخت چک‌لیست جدید',
    },
    customChecklistBuilder: {
      builtinSectionTitle: 'چک‌لیست‌های استاندارد داخلی',
      customSectionTitle: 'چک‌لیست‌های سفارشی شما',
      createNew: 'ساخت چک‌لیست سفارشی',
      editChecklist: 'ویرایش چک‌لیست',
      duplicateChecklist: 'تکثیر',
      deleteChecklist: 'حذف',
      deleteConfirmTitle: 'حذف چک‌لیست سفارشی؟',
      deleteConfirmDesc: 'این چک‌لیست سفارشی و ساختار مراحل آن از حافظه محلی حذف می‌شود.',
      confirmDelete: 'تایید حذف',
      titleLabel: 'عنوان چک‌لیست',
      titlePlaceholder: 'مثلاً: چیدمان میز ایمپلنت کلینیک',
      descLabel: 'توضیحات کوتاه',
      descPlaceholder: 'توضیح هدف یا زمان استفاده از این چک‌لیست...',
      specialtyLabel: 'تخصص مرتبط',
      sectionsHeading: 'بخش‌ها و مراحل چک‌لیست',
      addSection: 'افزودن بخش جدید',
      removeSection: 'حذف بخش',
      sectionTitleLabel: 'عنوان بخش',
      sectionTitlePlaceholder: 'مثلاً: آماده‌سازی ست جراحی',
      addItem: 'افزودن مورد جدید',
      removeItem: 'حذف مورد',
      itemTextPlaceholder: 'متن مرحله چک‌لیست...',
      itemDescPlaceholder: 'توضیح تکمیلی یا نکته کنترلی (اختیاری)...',
      criticalToggle: 'مرحله حیاتی',
      moveUp: 'انتقال به بالا',
      moveDown: 'انتقال به پایین',
      saveChecklist: 'ذخیره چک‌لیست',
      savedToast: 'چک‌لیست سفارشی با موفقیت ذخیره شد',
      duplicatedToast: 'کپی چک‌لیست سفارشی ایجاد شد',
      deletedToast: 'چک‌لیست سفارشی حذف شد',
      copySuffix: 'کپی',
      validationMissingTitle: 'لطفاً عنوان چک‌لیست را وارد کنید.',
      validationMissingItems: 'حداقل یک بخش باید دارای یک مورد با متن غیرخالی باشد.',
      emptyCustomTitle: 'چک‌لیست سفارشی خود را بسازید',
      emptyCustomDesc: 'برای پروتکل‌های شخصی مطب، آماده‌سازی اتاق یا وسایل تخصصی چک‌لیست چندبخشی طراحی کنید.',
      customBadge: 'چک‌لیست سفارشی',
    },
    exportTools: {
      exportGuidePdf: 'خروجی PDF خلاصه راهنما',
      exportChecklistPdf: 'خروجی PDF چک‌لیست',
      exportNotesPdf: 'خروجی PDF یادداشت‌ها',
      exportSingleNotePdf: 'خروجی PDF یادداشت',
      exportJsonBackup: 'خروجی پشتیبان JSON',
      previewTitle: 'پیش‌نمایش خروجی و چاپ آفلاین (PDF)',
      printOrSavePdf: 'چاپ / ذخیره به‌عنوان PDF',
      downloadHtmlFallback: 'دانلود فایل آفلاین (HTML)',
      pdfHint: 'در پنجره چاپ مرورگر، گزینه Save as PDF را انتخاب کنید. تمامی فونت‌ها و چیدمان راست‌به‌چپ به‌صورت آفلاین حفظ می‌شوند.',
    },
    settings: {
      title: 'تنظیمات و مدیریت داده‌ها',
      subtitle: 'شخصی‌سازی زبان، ظاهر، دسترسی آفلاین و پشتیبان‌گیری محلی',
      languageSection: 'زبان و جهت نمایش',
      languageLabel: 'زبان رابط کاربری',
      languageDesc: 'تغییر کامل بین فارسی (راست‌به‌چپ) و انگلیسی (چپ‌به‌راست)',
      persian: 'فارسی (RTL)',
      english: 'English (LTR)',
      appearanceSection: 'ظاهر و خوانایی',
      themeLabel: 'حالت نمایش',
      lightMode: 'روشن (روز)',
      darkMode: 'تیره (محافظ چشم)',
      fontSizeLabel: 'اندازه قلم در کنار یونیت',
      fontSmall: 'کوچک',
      fontMedium: 'متوسط',
      fontLarge: 'بزرگ',
      terminologyLabel: 'نمایش معادل انگلیسی اصطلاحات',
      terminologyDesc: 'نمایش عنوان انگلیسی استاندارد در کنار متون فارسی',
      offlineSection: 'وضعیت آفلاین، کش و نصب برنامه',
      offlineStatusLabel: 'وضعیت اتصال و سرویس آفلاین',
      offlineAutoCacheLabel: 'ذخیره‌سازی خودکار منابع در IndexedDB',
      offlineAutoCacheDesc: 'تمامی راهنماها، فونت‌ها، جستجو، یادداشت‌ها و پیشرفت چک‌لیست‌ها به صورت محلی روی دستگاه نگهداری می‌شوند.',
      swStatusActive: 'سرویس آفلاین فعال و آماده',
      swStatusReady: 'آماده کار بدون اینترنت',
      swStatusInstalling: 'در حال نصب و ذخیره‌سازی منابع...',
      swStatusNone: 'در حال آماده‌سازی سرویس آفلاین',
      cachedAppStatusLabel: 'وضعیت کش برنامه',
      cachedAssetsCountLabel: 'فایل‌های کش‌شده محلی',
      storageInfoLabel: 'فضای ذخیره‌سازی مرورگر',
      storageUsedLabel: 'فضای مصرفی',
      storageAvailableLabel: 'فضای در دسترس',
      storageUnsupported: 'گزارش سهمیه حافظه در این مرورگر پشتیبانی نمی‌شود',
      installStatusLabel: 'وضعیت نصب اپلیکیشن (PWA)',
      installStatusInstalled: 'نصب‌شده (حالت مستقل Standalone)',
      installStatusInstallable: 'قابل نصب روی صفحه اصلی',
      installStatusIOS: 'قابل نصب در سافاری iOS (Add to Home Screen)',
      installStatusBrowser: 'در حال اجرا در مرورگر (دسترس‌پذیر به‌صورت آفلاین)',
      refreshCacheStatus: 'بروزرسانی وضعیت کش',
      clearCacheBtn: 'پاک‌سازی کش برنامه',
      clearCacheConfirmTitle: 'پاک‌سازی فایل‌های کش آفلاین؟',
      clearCacheConfirmDesc: 'با پاک‌سازی کش، فایل‌های استاتیک ذخیره‌شده در Cache Storage حذف می‌شوند (داده‌های شخصی شما در IndexedDB حفظ خواهند شد). برای کار آفلاین مجدد هنگام اتصال به اینترنت صفحه را تازه‌سازی کنید.',
      confirmClearCache: 'تایید پاک‌سازی کش',
      cacheClearedToast: 'کش فایل‌های برنامه پاک‌سازی شد',
      backupSection: 'پشتیبان‌گیری و بازیابی داده‌ها',
      exportBackup: 'دریافت فایل پشتیبان (JSON)',
      importBackup: 'بازیابی از فایل پشتیبان',
      resetAllData: 'پاک‌سازی داده‌های شخصی',
      resetConfirmTitle: 'پاک‌سازی تمامی داده‌های شخصی؟',
      resetConfirmDesc: 'تمام علاقه‌مندی‌ها، یادداشت‌های شخصی و پیشرفت چک‌لیست‌ها حذف خواهد شد. محتوای علمی برنامه دست‌نخورده باقی می‌ماند.',
      confirmReset: 'تایید و پاک‌سازی',
      cancel: 'انصراف',
      backupExported: 'فایل پشتیبان با موفقیت آماده و دانلود شد',
      backupImported: 'داده‌های پشتیبان با موفقیت بازیابی شدند',
      backupInvalid: 'فایل انتخابی ساختار معتبر پشتیبان Chairside ندارد',
      backupFileTooLarge: 'حجم فایل پشتیبان بیش از حد مجاز (۵ مگابایت) است.',
      backupReadError: 'خواندن فایل پشتیبان با خطا مواجه شد.',
      migratedNotice: 'نسخه پشتیبان قدیمی‌تر با موفقیت به فرمت نسخه ۴ ارتقا داده شد',
      recoveryInstructionsTitle: 'راهنمای بازیابی اضطراری و حفاظت از داده‌ها',
      recoveryInstructionsSteps: [
        'پیش از پاک‌سازی کش مرورگر یا تغییر دستگاه، حتماً از گزینه «دریافت فایل پشتیبان (JSON)» خروجی بگیرید.',
        'در صورت بازنویسی ناخواسته هنگام Import، از دکمه «بازگردانی آخرین وضعیت پیش از بازیابی» استفاده کنید.',
        'پاک‌سازی کش برنامه فقط فایل‌های آفلاین Cache Storage را حذف می‌کند و یادداشت‌ها و چک‌لیست‌های IndexedDB دست‌نخورده می‌مانند.',
      ],
      importConfirmTitle: 'هشدار بازنویسی داده‌های فعلی',
      importConfirmDesc: 'با بازیابی این فایل پشتیبان، تمامی علاقه‌مندی‌ها، یادداشت‌ها، پیشرفت چک‌لیست‌ها و تاریخچه فعلی روی این دستگاه جایگزین می‌شوند. پیش از جایگزینی یک نسخه بازیابی اضطراری محلی ذخیره می‌شود.',
      importConfirmStats: 'محتوای فایل پشتیبان انتخاب‌شده',
      confirmImportOverwrite: 'تایید جایگزینی و بازیابی',
      recoverSnapshotBtn: 'بازگردانی آخرین وضعیت پیش از بازیابی',
      recoverSnapshotDesc: 'یک تصویر پشتیبان محلی از وضعیت قبل از آخرین Import روی این دستگاه موجود است.',
      recoverSuccess: 'وضعیت قبلی داده‌های شخصی با موفقیت بازگردانی شد',
      dataResetDone: 'داده‌های شخصی با موفقیت بازنشانی شدند',
      aboutSection: 'درباره نرم‌افزار',
      aboutDesc: 'Chairside یک مرجع بالینی سریع و آفلاین‌محور برای دندانپزشکان و دانشجویان دندانپزشکی است که با معماری Local-First برای استفاده بدون وقفه در محیط کلینیک طراحی شده است.',
      architectureNote: 'تمامی داده‌ها و یادداشت‌ها صرفاً در حافظه مرورگر دستگاه شما ذخیره می‌شوند و هیچ اطلاعاتی به سرور ارسال نمی‌شود.',
      legalLinkBtn: 'مشاهده صفحه درباره، حریم خصوصی و سلب مسئولیت',
      versionLabel: 'نسخه ۱.۰',
    },
  },
  en: {
    appName: 'Chairside',
    appSubtitle: 'Dental Clinical Quick Reference',
    nav: {
      home: 'Dashboard',
      guides: 'Clinical Guides',
      checklists: 'Checklists',
      materials: 'Dental Materials',
      instruments: 'Instruments',
      'quick-cards': 'Quick Cards',
      timers: 'Dental Timers',
      workspace: 'Workspace',
      favorites: 'Favorites',
      notes: 'Notes',
      settings: 'Settings',
      info: 'About & Legal',
    },
    more: 'More',
    close: 'Close',
    skipToContent: 'Skip to main content',
    chairsideMode: {
      enter: 'Chairside Reading Mode',
      exit: 'Exit Chairside Mode',
      activeBadge: 'Chairside Mode Active',
      criticalWarningsTitle: 'Immediate Warnings & Safety Alerts',
      noWarningsText: 'No critical warnings flagged for this entry.',
    },
    privacyNotice: {
      notesWarning:
        'Privacy Notice: Do NOT enter identifiable patient names, national IDs, phone numbers, or protected health information (PHI/PII) in notes.',
      backupWarning:
        'JSON backups are unencrypted files stored strictly on your device; keep backups free of identifiable patient records.',
    },
    storageErrors: {
      title: 'Local Storage Notice (IndexedDB)',
      dismiss: 'Dismiss',
      unsupported: 'IndexedDB is unavailable in this browser; session edits will not persist after closing.',
      initFailed: 'Local database initialization failed. Check browser storage permissions.',
      upgradeFailed: 'Local database schema upgrade failed. Export a JSON backup for safety.',
      upgradeBlocked: 'Another tab holds an older database connection. Close other tabs and reload.',
      quotaExceeded: 'Browser storage quota is full. Export a JSON backup and clear old cache or unused data.',
      transactionAborted: 'Local storage write was aborted; recent edits may not be saved.',
      writeFailed: 'Unable to persist your latest edit to local storage.',
      recoveryHint: 'Export a JSON backup in Settings > Data Backup to safeguard your data.',
    },
    pwaUpdate: {
      availableTitle: 'App update ready',
      availableDesc: 'A newer version is cached. Apply it when convenient without losing active work.',
      updateNowBtn: 'Update & Reload',
      firstLoadHint: 'Offline note: Initial loading and asset precaching require an online connection; subsequent launches run offline using the cached bundle.',
      offlineVerifiedHint: 'App shell assets are stored in Cache Storage and personal records reside in IndexedDB.',
    },
    aboutLegal: {
      pageTitle: 'About, Privacy & Clinical Disclaimer',
      pageSubtitle: 'Local-first offline architecture, strict no-PII storage notice, and educational scope of Chairside',
      footerLinkLabel: 'About · Privacy · Disclaimer · Feedback',
      about: {
        heading: 'About Chairside',
        paragraphs: [
          'Chairside is a bilingual (Persian / English), offline-first clinical quick reference built for dentists, dental assistants, and dental students.',
          'All 12 specialties, 107 structured procedure/reference guides, multi-section checklists, materials & instruments libraries, quick reference cards, anesthetic calculator, and timers execute 100% locally in your browser.',
        ],
      },
      privacy: {
        heading: 'Privacy Policy & Local Storage',
        points: [
          'Your notes, favorites, custom checklists, and checklist session histories are saved exclusively inside your browser IndexedDB on this device.',
          'Chairside uses zero external fonts, zero analytics trackers, zero third-party cookies, and sends zero data to external servers.',
          'Do not enter identifiable patient records (PHI/PII) into personal notes or custom checklists.',
        ],
      },
      disclaimer: {
        heading: 'Medical & Educational Disclaimer',
        points: [
          'Chairside provides structured educational chairside summaries only and does NOT replace licensed clinical judgment, diagnosis, or institutional protocols.',
          'Always verify material mixing ratios, curing/irrigation timings, and equipment settings against the specific manufacturer Instructions for Use (IFU) and patient clinical presentation.',
          'No medical device clearance or clinical regulatory approval is claimed.',
        ],
      },
      contact: {
        heading: 'Feedback & System Diagnostics',
        description:
          'When reporting content discrepancies or technical issues, copy the non-identifying system summary below and share it with your clinical reviewer or maintainer.',
        feedbackNote:
          'The diagnostic summary includes only connectivity status, service worker state, cache entry count, and quota metrics—never personal notes or checklist entries.',
        diagnosticsBtn: 'Copy Non-Identifying Diagnostics',
        diagnosticsCopied: 'System diagnostics summary copied to clipboard',
      },
    },
    searchPlaceholder: 'Search guides, materials, instruments, or clinical terms...',
    searchInSpecialty: 'Search within this specialty...',
    searchMaterials: 'Search dental materials or indications...',
    searchInstruments: 'Search instruments, category, or sterilization...',
    searchNotes: 'Search personal clinical notes...',
    welcomeTitle: 'Chairside Clinical Reference',
    welcomeSubtitle: 'Offline-first access to clinical protocols, step-by-step checklists, materials, and dental instruments.',
    offlineReady: 'Application ready offline',
    offlineMode: 'Offline · Local Data Active',
    onlineMode: 'Online · Local Storage Synced',
    offlineStatuses: {
      online: 'Online',
      offline: 'Offline',
      installing: 'Installing offline cache...',
      readyOffline: 'Application ready offline',
    },
    cachedLocally: 'Stored Locally',
    installApp: 'Install App',
    installIOS: 'Install on iOS',
    iosInstallTitle: 'Install Chairside on iPhone / iPad',
    iosInstallSteps: [
      'Tap the Share button in Safari toolbar.',
      'Scroll down and tap Add to Home Screen.',
    ],
    specialtiesHeading: 'Dental Specialties',
    specialtiesSubheading: 'Select a clinical discipline to browse subcategories, guides, and checklists',
    subcategoriesHeading: 'Subcategories',
    allSubcategories: 'All Subcategories',
    recentGuides: 'Recently Opened Guides',
    favoriteGuides: 'Favorite Guides',
    recentChecklists: 'Recently Used Checklists',
    quickTools: 'Chairside Quick Tools',
    allGuides: 'All Clinical Guides',
    guidesCount: 'guides',
    subcategoriesCount: 'subcategories',
    minutes: 'min',
    difficulty: {
      basic: 'Basic',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
    },
    verificationStatus: {
      draft: 'Draft',
      'source-required': 'Source / IFU Required',
      'needs-clinical-review': 'Needs Clinical Review',
      'clinically-reviewed': 'Clinically Reviewed (Local)',
      published: 'Published / Approved (Local)',
    },
    guideTypes: {
      procedure: 'Clinical Procedure',
      material: 'Dental Material',
      instrument: 'Instrument Reference',
      equipment: 'Clinical Equipment',
      'infection-control': 'Infection Control',
      emergency: 'Medical Emergency',
      anatomy: 'Anatomy & Diagnostics',
    },
    completenessDomains: {
      overview: 'Overview & Summary',
      purpose: 'Clinical Purpose',
      indications: 'Indications',
      contraindicationsOrLimitations: 'Contraindications & Limitations',
      patientAssessment: 'Patient Assessment',
      requiredInstruments: 'Required Instruments',
      requiredMaterials: 'Required Materials',
      equipmentPreparation: 'Equipment Preparation',
      procedureOrWorkflow: 'Procedure & Checklists',
      qualityControl: 'Quality Control',
      commonErrors: 'Common Errors',
      troubleshooting: 'Troubleshooting',
      safetyConsiderations: 'Safety Considerations',
      documentation: 'Clinical Documentation',
      references: 'References & Evidence',
    },
    completenessStatuses: {
      complete: 'Complete',
      incomplete: 'Incomplete',
      'not-applicable': 'Not Applicable',
      'requires-clinical-review': 'Requires Clinical Review',
      'requires-source-verification': 'Requires Source / IFU Check',
    },
    verificationFilterAll: 'All Review Statuses',
    reviewStatusSelectLabel: 'Local device review status',
    markAsReviewed: 'Mark Reviewed on This Device',
    markAsDraft: 'Revert to Draft Status',
    localReviewNotice: 'Local review status updated on this device',
    lastReviewedLabel: 'Last reviewed',
    recentlyUsed: 'Recent',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    openGuide: 'Open Guide',
    back: 'Back',
    backToDashboard: 'Back to Dashboard',
    purpose: 'Clinical & Educational Purpose',
    summaryTitle: 'Key Clinical Summary',
    indicationsTitle: 'Indications & Case Selection',
    equipmentPrepTitle: 'Equipment & Unit Preparation',
    contentSectionsTitle: 'Structured Clinical Reference',
    qualityControlTitle: 'Quality Control Checkpoints',
    troubleshootingTitle: 'Intraoperative Troubleshooting',
    documentationTitle: 'Clinical Documentation',
    warningsTitle: 'Critical Warnings',
    lastUpdated: 'Last Updated',
    requiredInstruments: 'Required Instruments',
    materialsNeeded: 'Materials & Consumables',
    preparationChecklist: 'Pre-Procedure Preparation Checklist',
    procedureChecklist: 'Procedure Checklist',
    safetyNotes: 'Important Safety Notes',
    commonMistakes: 'Common Mistakes & Prevention',
    contraindications: 'Contraindications & Precautions',
    patientFactors: 'Patient-Specific Factors',
    references: 'Clinical References & Sources',
    noReferencesNotice: 'No verified clinical reference is attached to this entry yet; steps below are editable organizational placeholders.',
    editablePlaceholderLabel: 'Editable placeholder — replace with clinician-verified protocol steps',
    tocLabels: {
      overview: 'Overview',
      instruments: 'Instruments',
      materials: 'Materials',
      preparation: 'Preparation',
      workflow: 'Workflow',
      qualityControl: 'Quality Control',
      safety: 'Safety',
      checklists: 'Checklists',
      completeness: 'Completeness',
      references: 'References',
      notes: 'Notes',
    },
    checklistDetails: {
      warning: 'Safety Warning',
      educationalNote: 'Educational Note',
      linkedInstrument: 'Instrument',
      linkedMaterial: 'Material',
      source: 'Source',
      showNote: 'Educational Note',
      hideNote: 'Hide Note',
    },
    sourceMeta: {
      verified: 'Verified Source',
      unverified: 'Verify Brand IFU / Local Protocol',
      ifuWarning: 'Verify exact timing, mixing ratios, and equipment parameters in the manufacturer IFU or approved clinic policy.',
      author: 'Author / Organization',
      year: 'Year',
      section: 'Section',
      type: 'Type',
    },
    completenessReport: {
      title: '15-Domain Content Completeness',
      scoreLabel: 'Domain Coverage',
      applicableDomains: 'Applicable Domains',
      completeDomains: 'Complete',
      expandReport: 'Show Domain Breakdown',
      collapseReport: 'Hide Domain Breakdown',
      allComplete: 'All applicable domains contain structured specialty content.',
      issuesFound: 'Items needing source check or review',
    },
    contentInventory: {
      buttonLabel: 'Content Library Audit',
      modalTitle: 'Content Completeness & Specialty Inventory',
      subtitle: 'Live evaluation of domain completeness, subcategory coverage, and expansion priorities across all 12 specialties',
      totalGuides: 'Total Guides',
      avgCompleteness: 'Avg Completeness',
      fullyPopulated: 'Fully Populated',
      needsExpansion: 'Source / Review Attention',
      uncoveredSubcategories: 'Uncovered Subcategories',
      recommendedTopics: 'Recommended Expansion Topics',
      incompleteGuides: 'Guides with Flagged Items',
      noIssues: 'All subcategories covered and applicable domains populated.',
      openGuide: 'Open Guide',
    },
    editStep: 'Edit Step',
    saveStep: 'Save Step',
    resetStep: 'Reset Default',
    stepSaved: 'Step text saved locally',
    personalNotes: 'Personal Clinical Notes',
    personalNotesPlaceholder: 'Record chairside preferences, file sequences, composite shades, or patient tips for this protocol...',
    saveNote: 'Save Note',
    noteSaved: 'Clinical note saved locally',
    resetChecklist: 'Reset Checks',
    checklistReset: 'Checklist progress reset',
    checklistSectionsHeading: 'Clinical Checklist Sections',
    checklistDisclaimer:
      'This checklist is an organizational reminder only and does not replace professional judgment, verified protocols, or clinical evaluation.',
    progress: 'Progress',
    completed: 'Completed',
    remainingSteps: 'Remaining',
    steps: 'steps',
    criticalStep: 'Critical Step',
    sectionStatusComplete: 'Completed',
    sectionStatusInProgress: 'In Progress',
    sectionStatusPending: 'Pending',
    resetSection: 'Reset Section',
    resetSectionConfirmTitle: 'Reset this section?',
    resetSectionConfirmDesc: 'Only checked items in this section will be cleared. Other sections remain unchanged.',
    resetAllConfirmTitle: 'Reset entire checklist?',
    resetAllConfirmDesc: 'All checked items in this checklist will be cleared. Are you sure you want to continue?',
    confirmReset: 'Confirm Reset',
    sectionResetToast: 'Section checks reset',
    compactModeLabel: 'Compact Chairside Mode',
    sessionModeTitle: 'Checklist Session Mode',
    startSession: 'Start Session',
    sessionActiveLabel: 'Active Session',
    sessionStartedAt: 'Started at',
    completedAtLabel: 'Completed at',
    markSessionCompleted: 'Mark Session Completed',
    resetAndNewSession: 'Reset & Start New Session',
    sessionCompletedBadge: 'Completed',
    previousSessions: 'Previous Sessions',
    noPreviousSessions: 'No previous sessions recorded for this checklist yet.',
    sessionStartedToast: 'Session started and timestamp recorded',
    sessionCompletedToast: 'Checklist session marked as completed',
    sessionResetNewToast: 'Checklist reset and new session started',
    resetAndNewSessionConfirmTitle: 'Reset & start new session?',
    resetAndNewSessionConfirmDesc: 'Current checks will be cleared and a fresh session will begin immediately.',
    noResultsTitle: 'No matching records found',
    noResultsDesc: 'Try adjusting your search keywords or clearing active specialty filters.',
    clearFilters: 'Clear Filters',
    emptyFavoritesTitle: 'No favorite guides saved yet',
    emptyFavoritesDesc: 'Tap the bookmark icon on any clinical guide to keep it pinned for instant chairside access.',
    browseGuides: 'Browse Clinical Guides',
    emptyRecentGuides: 'No guides opened yet. Select a specialty below to start reading.',
    emptyRecentChecklists: 'No checklists started yet.',
    emptyNotesTitle: 'No clinical notes recorded',
    emptyNotesDesc: 'Create standalone clinical notes or add protocol-specific notes inside any guide detail view.',
    newNote: 'New Note',
    editNote: 'Edit Note',
    deleteNote: 'Delete Note',
    pinNote: 'Pin Note',
    unpinNote: 'Unpin Note',
    pinnedNotesSection: 'Pinned Important Notes',
    noteTitleLabel: 'Note Title',
    noteContentLabel: 'Clinical Note Content',
    noteTargetTypeLabel: 'Associate Note With',
    noteTargetTypes: {
      general: 'General Note',
      guide: 'Clinical Guide',
      specialty: 'Dental Specialty',
      material: 'Dental Material',
      instrument: 'Dental Instrument',
    },
    noteSelectGuide: 'Select Clinical Guide',
    noteSelectMaterial: 'Select Dental Material',
    noteSelectInstrument: 'Select Dental Instrument',
    noteSpecialtyOptional: 'Related Specialty (Optional)',
    addNoteForItem: 'Add Note',
    generalCategory: 'General',
    guideNotesSection: 'Guide-Linked Notes',
    standaloneNotesSection: 'Personal & Linked Clinical Notes',
    filterAll: 'All',
    searchUI: {
      suggestionsLabel: 'Search Suggestions',
      recentSearchesLabel: 'Recent Searches',
      clearHistory: 'Clear History',
      clearSearch: 'Clear Search',
      favoritesOnly: 'Favorites Only',
      allSpecialties: 'All Specialties',
      categoryAll: 'All Results',
      categoryGuides: 'Guides',
      categoryChecklists: 'Checklists',
      categoryMaterials: 'Materials',
      categoryInstruments: 'Instruments',
      saveSearch: 'Search',
      checklistRefBadge: 'Checklist Reference',
      showMoreRecentGuides: 'Show all recent guides',
      showLessRecentGuides: 'Show fewer',
    },
    favoriteTabs: {
      all: 'All Saved',
      guides: 'Guides',
      checklists: 'Checklist Refs',
      materials: 'Materials',
      instruments: 'Instruments',
    },
    bookmarkChecklist: 'Bookmark checklist',
    removeChecklistBookmark: 'Remove checklist bookmark',
    bookmarkMaterial: 'Bookmark material',
    removeMaterialBookmark: 'Remove material bookmark',
    bookmarkInstrument: 'Bookmark instrument',
    removeInstrumentBookmark: 'Remove instrument bookmark',
    openChecklistSection: 'Open in Guide',
    materialCategories: {
      all: 'All Materials',
      restorative: 'Restorative',
      endodontic: 'Endodontic',
      impression: 'Impression',
      cement: 'Cements',
      preventive: 'Preventive',
      adhesive: 'Adhesives / Bonding',
    },
    instrumentCategories: {
      all: 'All Instruments',
      diagnostic: 'Diagnostic',
      endodontic: 'Endodontic',
      surgical: 'Surgical',
      restorative: 'Restorative',
      periodontal: 'Periodontal',
      prosthodontic: 'Prosthodontic',
      orthodontic: 'Orthodontic',
    },
    materialLabels: {
      composition: 'Composition',
      indications: 'Clinical Indications',
      commonApplications: 'Common Clinical Applications',
      advantages: 'Advantages',
      limitations: 'Limitations & Precautions',
      settingTime: 'Working & Setting Time',
      handlingNotes: 'Chairside Handling Notes',
      storageRequirements: 'Storage Requirements',
      manufacturerReference: 'Manufacturer Reference (IFU)',
      productDocumentation: 'Product Documentation',
      viewDetails: 'View Full Details',
      backToList: 'Back to Materials List',
      genericIfuNotice:
        'General educational reference only; always follow the specific brand Instructions for Use (IFU) for exact curing, mixing, and timing parameters.',
    },
    instrumentLabels: {
      primaryUse: 'Primary Clinical Use',
      usageNotes: 'Usage Notes',
      sterilization: 'Sterilization Protocol',
      clinicalTip: 'Chairside Tip',
      relatedSpecialty: 'Related Specialties',
      associatedMaterials: 'Associated Materials',
      tags: 'Tags',
      groupBySpecialty: 'Specialty',
      allSpecialties: 'All Specialties',
      viewDetails: 'View Instrument Details',
      backToList: 'Back to Instrument Library',
    },
    tools: {
      anesthesiaTitle: 'Max Local Anesthetic Calculator',
      anesthesiaDesc: 'Calculate maximum safe dose & cartridges by patient weight',
      weightKg: 'Patient Weight (kg)',
      anestheticAgent: 'Anesthetic Formulation',
      maxDoseResult: 'Maximum Safe Dose',
      maxCartridges: 'Max 1.8 mL Cartridges',
      timerTitle: 'Chairside Clinical Timer',
      timerDesc: 'Multi-timer countdown, stopwatch & audio alerts',
      startTimer: 'Start',
      pauseTimer: 'Pause',
      resetTimer: 'Reset',
      presetEtch: '15s Interval',
      presetBond: '20s Interval',
      presetSodium: '60s Interval',
      emergencyTitle: 'Medical Emergency Protocol',
      emergencyDesc: 'Immediate chairside checklist for syncope & anaphylaxis',
      openChecklist: 'Open Checklist',
      quickCardsTitle: 'Quick Reference Cards',
      quickCardsDesc: 'FDI tooth numbering, tooth surfaces, anatomy & abbreviations',
      workspaceTitle: 'Personal Workspace',
      workspaceDesc: 'Pinned guides, custom checklists, notes & frequent materials',
    },
    timersView: {
      title: 'Dental Timers & Stopwatch',
      subtitle: 'Run multiple simultaneous countdown timers and stopwatches for workflow & educational pacing',
      clinicalDisclaimer:
        'Preset durations are workflow and educational aids only—not universal clinical treatment recommendations. Always verify timing in the manufacturer IFU and clinical context.',
      addCountdown: 'Add Countdown Timer',
      addStopwatch: 'Add Stopwatch',
      timerLabelPlaceholder: 'Custom timer label (e.g., Workflow interval or Lab step)',
      minutesLabel: 'Min',
      secondsLabel: 'Sec',
      presetsHeading: 'Workflow Presets (Non-Prescriptive)',
      activeTimersHeading: 'Active Timers',
      soundOn: 'Sound Alert On',
      soundOff: 'Muted',
      testSound: 'Test Sound Chime',
      deleteTimer: 'Delete Timer',
      completedBadge: 'Time Up',
      runningBadge: 'Running',
      pausedBadge: 'Paused',
      countdownLabel: 'Countdown',
      stopwatchLabel: 'Stopwatch',
      emptyTimers: 'No active timers yet. Add a custom timer or select a workflow preset above.',
    },
    quickCards: {
      title: 'Quick Reference Cards',
      subtitle: 'Fast offline pocket cards for FDI numbering, tooth surfaces, anatomy, instruments & abbreviations',
      searchPlaceholder: 'Filter cards, FDI codes, terms, or abbreviations...',
      tabs: {
        fdi: 'FDI Tooth Chart',
        surfaces: 'Tooth Surfaces',
        anatomy: 'Tooth Anatomy',
        instruments: 'Common Instruments',
        materials: 'Material Terms',
        abbreviations: 'Abbreviations',
      },
      fdiPermanent: 'Permanent Dentition (32 Teeth)',
      fdiPrimary: 'Primary Dentition (20 Teeth)',
      fdiUpperRight: 'Upper Right (Q1/Q5)',
      fdiUpperLeft: 'Upper Left (Q2/Q6)',
      fdiLowerLeft: 'Lower Left (Q3/Q7)',
      fdiLowerRight: 'Lower Right (Q4/Q8)',
      fdiSelectPrompt: 'Tap any tooth code to inspect its full name and root morphology note.',
      anatomyClickPrompt: 'Tap any layer on the diagram or list to highlight details.',
    },
    workspace: {
      title: 'Personal Clinical Workspace',
      subtitle: 'Unified hub for your pinned guides, custom notes, custom checklists, frequent materials & recent items',
      pinnedGuidesTitle: 'Pinned Clinical Guides',
      pinnedGuidesEmpty: 'No pinned guides yet. Use the Pin button inside any guide detail view.',
      pinGuide: 'Pin to Workspace',
      unpinGuide: 'Unpin from Workspace',
      customNotesTitle: 'Custom & Linked Notes',
      customNotesEmpty: 'No personal notes recorded yet.',
      customChecklistsTitle: 'Custom Checklist Templates',
      customChecklistsEmpty: 'No custom checklists created yet.',
      frequentMaterialsTitle: 'Frequently Accessed Materials',
      frequentMaterialsEmpty: 'Materials you open frequently will appear here automatically.',
      recentRefsTitle: 'Recently Used References',
      recentRefsEmpty: 'No references opened recently.',
      accessCountLabel: 'views',
      openAll: 'View All',
      createChecklist: 'New Custom Checklist',
    },
    customChecklistBuilder: {
      builtinSectionTitle: 'Built-in Clinical Checklists',
      customSectionTitle: 'My Custom Checklists',
      createNew: 'Create Custom Checklist',
      editChecklist: 'Edit Checklist',
      duplicateChecklist: 'Duplicate',
      deleteChecklist: 'Delete',
      deleteConfirmTitle: 'Delete custom checklist?',
      deleteConfirmDesc: 'This custom checklist and its sections will be permanently removed from this device.',
      confirmDelete: 'Confirm Delete',
      titleLabel: 'Checklist Title',
      titlePlaceholder: 'e.g., Operatory Implant Tray Setup',
      descLabel: 'Description',
      descPlaceholder: 'Brief scope or purpose of this custom checklist...',
      specialtyLabel: 'Related Specialty',
      sectionsHeading: 'Sections & Checklist Items',
      addSection: 'Add Section',
      removeSection: 'Remove Section',
      sectionTitleLabel: 'Section Title',
      sectionTitlePlaceholder: 'e.g., Sterile Field Setup',
      addItem: 'Add Item',
      removeItem: 'Remove Item',
      itemTextPlaceholder: 'Checklist step text...',
      itemDescPlaceholder: 'Optional detail or verification note...',
      criticalToggle: 'Critical',
      moveUp: 'Move Up',
      moveDown: 'Move Down',
      saveChecklist: 'Save Checklist',
      savedToast: 'Custom checklist saved locally',
      duplicatedToast: 'Custom checklist duplicated',
      deletedToast: 'Custom checklist deleted',
      copySuffix: 'Copy',
      validationMissingTitle: 'Please enter a checklist title.',
      validationMissingItems: 'At least one section must contain a non-empty checklist item.',
      emptyCustomTitle: 'Build Your Own Custom Checklists',
      emptyCustomDesc: 'Create multi-section clinic routines, tray setups, or room turnover checklists stored offline.',
      customBadge: 'Custom Checklist',
    },
    exportTools: {
      exportGuidePdf: 'Export Guide PDF',
      exportChecklistPdf: 'Export Checklist PDF',
      exportNotesPdf: 'Export Notes PDF',
      exportSingleNotePdf: 'Export Note PDF',
      exportJsonBackup: 'Export JSON Backup',
      previewTitle: 'Offline Print & PDF Export Preview',
      printOrSavePdf: 'Print / Save as PDF',
      downloadHtmlFallback: 'Download Offline HTML',
      pdfHint: 'Choose "Save as PDF" in your browser print dialog. Offline fonts and RTL/LTR formatting are preserved.',
    },
    settings: {
      title: 'Settings & Local Backup',
      subtitle: 'Configure language direction, appearance, offline storage, and JSON data portability',
      languageSection: 'Language & Layout Direction',
      languageLabel: 'Interface Language',
      languageDesc: 'Switch seamlessly between Persian (RTL) and English (LTR)',
      persian: 'فارسی (RTL)',
      english: 'English (LTR)',
      appearanceSection: 'Appearance & Readability',
      themeLabel: 'Color Theme',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      fontSizeLabel: 'Chairside Font Scale',
      fontSmall: 'Small',
      fontMedium: 'Medium',
      fontLarge: 'Large',
      terminologyLabel: 'Show English Terminology',
      terminologyDesc: 'Display standardized English dental terms alongside Persian titles',
      offlineSection: 'Offline Readiness, Cache & Storage',
      offlineStatusLabel: 'Connectivity & Offline Engine',
      offlineAutoCacheLabel: 'IndexedDB Local-First Storage',
      offlineAutoCacheDesc: 'All clinical guides, local fonts, search index, notes, favorites, and checklist progress are stored locally on your device.',
      swStatusActive: 'Service Worker active & controlling',
      swStatusReady: 'Application ready offline',
      swStatusInstalling: 'Installing & precaching assets...',
      swStatusNone: 'Initializing offline worker',
      cachedAppStatusLabel: 'Cached Application Status',
      cachedAssetsCountLabel: 'Cached Local Assets',
      storageInfoLabel: 'Available Browser Storage',
      storageUsedLabel: 'Used',
      storageAvailableLabel: 'Available',
      storageUnsupported: 'Storage quota estimation is not supported in this browser',
      installStatusLabel: 'PWA Installation Status',
      installStatusInstalled: 'Installed (Standalone Mode)',
      installStatusInstallable: 'Ready to install on home screen',
      installStatusIOS: 'Installable via Safari (Add to Home Screen)',
      installStatusBrowser: 'Running in browser tab (offline-capable)',
      refreshCacheStatus: 'Refresh Status',
      clearCacheBtn: 'Clear App Cache',
      clearCacheConfirmTitle: 'Clear cached offline assets?',
      clearCacheConfirmDesc: 'This removes cached shell and asset files from Cache Storage. Your personal notes, favorites, and checklist progress in IndexedDB remain intact.',
      confirmClearCache: 'Confirm Clear Cache',
      cacheClearedToast: 'Application cache cleared',
      backupSection: 'Data Backup & Portability',
      exportBackup: 'Export Backup (JSON)',
      importBackup: 'Import Backup (JSON)',
      resetAllData: 'Clear Personal Data',
      resetConfirmTitle: 'Reset all personal data?',
      resetConfirmDesc: 'This clears your favorites, personal notes, and checklist progress. Core clinical guides remain intact.',
      confirmReset: 'Confirm Reset',
      cancel: 'Cancel',
      backupExported: 'Backup JSON exported successfully',
      backupImported: 'Backup data restored successfully',
      backupInvalid: 'Invalid backup file format for Chairside',
      backupFileTooLarge: 'Selected backup file exceeds the 5 MB safety limit.',
      backupReadError: 'Unable to read the selected backup file.',
      migratedNotice: 'Legacy backup format automatically upgraded to v4 schema',
      recoveryInstructionsTitle: 'Backup & Local Recovery Guide',
      recoveryInstructionsSteps: [
        'Export a JSON backup before clearing browser site data or switching devices.',
        'If an import overwrites needed notes, use "Recover Pre-Import Snapshot" immediately.',
        'Clearing Cache Storage refreshes offline shell files without erasing IndexedDB notes or checklists.',
      ],
      importConfirmTitle: 'Overwrite existing local data?',
      importConfirmDesc: 'Importing this backup will replace your current favorites, notes, checklist progress, and sessions on this device. A local recovery snapshot will be saved automatically before overwriting.',
      importConfirmStats: 'Backup file summary',
      confirmImportOverwrite: 'Confirm Overwrite & Restore',
      recoverSnapshotBtn: 'Recover Pre-Import Snapshot',
      recoverSnapshotDesc: 'A local pre-import recovery snapshot is available on this device.',
      recoverSuccess: 'Previous personal data restored from local recovery snapshot',
      dataResetDone: 'Personal clinical data cleared',
      aboutSection: 'About Chairside',
      aboutDesc: 'Chairside is an offline-first clinical quick reference built for dentists and dental students with local-first architecture for uninterrupted clinical use.',
      architectureNote: 'All notes, favorites, and checklist states remain strictly on your device with zero external transmission.',
      legalLinkBtn: 'Open About, Privacy & Disclaimer',
      versionLabel: 'Version 1.0',
    },
  },
};

export function getText(text: { fa: string; en: string }, lang: Language): string {
  return text[lang];
}
