import test from 'node:test';
import assert from 'node:assert/strict';
import { CLINICAL_GUIDES } from '../data/guides';
import { SPECIALTIES } from '../data/specialties';
import { SUBCATEGORIES } from '../data/subcategories';
import {
  calculateChecklistProgress,
  calculateDetailedChecklistProgress,
  calculateGuideTotalProgress,
  calculateMaxAnestheticDose,
  completeActiveChecklistSession,
  getActiveSession,
  getCompletedSessions,
  getEffectiveStepText,
  getEffectiveVerificationStatus,
  getGuideChecklistSections,
  isValidBackupPayload,
  migrateAndValidateBackupPayload,
  pushRecentId,
  resetAndStartNewChecklistSession,
  resetSectionCheckedIds,
  searchGuides,
  startChecklistSession,
  summarizeBackupPayload,
  syncActiveSessionProgress,
  toggleChecklistItem,
  validateGuideLibraryIntegrity,
} from './clinicalLogic';
import {
  DENTAL_INSTRUMENTS,
  DENTAL_MATERIALS,
  STANDALONE_CHECKLISTS,
} from '../data/materialsAndInstruments';
import {
  executeGlobalSearch,
  getSearchSuggestions,
  makeGuideSectionChecklistRef,
  matchesNormalizedQuery,
  normalizeSearchText,
} from './searchEngine';
import {
  computeTimerElapsedMs,
  computeTimerRemainingMs,
  createTimerInstance,
  formatStopwatchDuration,
  formatTimerDuration,
  hasCountdownFinished,
  resetTimerInstance,
  startOrPauseTimer,
} from './timerLogic';
import {
  createEmptyCustomChecklist,
  customChecklistToChecklistSections,
  duplicateCustomChecklist,
  moveArrayItem,
  sanitizeCustomChecklist,
  validateCustomChecklist,
} from './customChecklistLogic';
import {
  buildChecklistDocument,
  buildGuideSummaryDocument,
  buildNotesDocument,
  buildPrintableHtmlString,
} from './exportService';
import {
  evaluateGuideCompleteness,
  isHumanApprovedReviewStatus,
} from './contentValidation';
import { generateContentInventoryReport } from './contentInventory';
import { GUIDE_TEMPLATES } from '../data/templates';
import { CLINICAL_SOURCES } from '../data/sources';
import {
  ClaimVerificationStatus,
  PROSTHODONTICS_CLAIM_REGISTER,
} from '../data/guides/prosthodontics';
import {
  ORAL_SURGERY_CLAIM_REGISTER,
  OralSurgeryClaimVerificationStatus,
} from '../data/guides/oralSurgery';
import {
  PERIODONTICS_CLAIM_REGISTER,
  PeriodonticsClaimVerificationStatus,
  PeriodonticsEvidenceScope,
} from '../data/guides/periodontics';
import {
  ORAL_RADIOLOGY_CLAIM_REGISTER,
  OralRadiologyClaimVerificationStatus,
  OralRadiologyEvidenceScope,
} from '../data/guides/radiology';
import { ENDODONTICS_CLAIM_REGISTER } from '../data/guides/endodontics';
import { RESTORATIVE_CLAIM_REGISTER } from '../data/guides/restorative';
import { ORTHODONTICS_CLAIM_REGISTER } from '../data/guides/orthodontics';
import { PEDIATRIC_CLAIM_REGISTER } from '../data/guides/pediatric';
import { ANESTHESIA_CLAIM_REGISTER } from '../data/guides/anesthesia';
import { INFECTION_CONTROL_CLAIM_REGISTER } from '../data/guides/infectionControl';
import { DENTAL_MATERIALS_CLAIM_REGISTER } from '../data/guides/dentalMaterials';
import { GENERAL_DENTISTRY_CLAIM_REGISTER } from '../data/guides/generalDentistry';
import { ChecklistItem, ChecklistSession, ClinicalGuide, VerificationStatus } from '../types/clinical';

const sampleItems: ChecklistItem[] = [
  { id: 'c1', text: { fa: 'مرحله ۱', en: 'Step 1' } },
  { id: 'c2', text: { fa: 'مرحله ۲', en: 'Step 2' }, isEditablePlaceholder: true },
  { id: 'c3', text: { fa: 'مرحله ۳', en: 'Step 3' } },
  { id: 'c4', text: { fa: 'مرحله ۴', en: 'Step 4' } },
];

const sampleGuides: ClinicalGuide[] = [
  {
    id: 'endo-rct',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-root-canal-prep',
    guideType: 'procedure',
    title: { fa: 'درمان ریشه دندان مولر', en: 'Molar Root Canal Therapy' },
    englishTerminology: 'Root Canal Treatment',
    summary: { fa: 'خلاصه پروتکل درمان ریشه مولر', en: 'Summary of molar root canal therapy' },
    description: { fa: 'پروتکل کامل اندو', en: 'Full endo protocol' },
    purpose: { fa: 'پاکسازی سیستم کانال', en: 'Debride root canal space' },
    difficulty: 'advanced',
    estimatedMinutes: 60,
    icon: 'Activity',
    requiredInstruments: [{ fa: 'اپکس لوکیتور', en: 'Apex Locator' }],
    materials: [{ fa: 'هیپوکلریت سدیم', en: 'Sodium Hypochlorite' }],
    contentSections: [],
    preparationChecklist: sampleItems.slice(0, 2),
    procedureChecklist: sampleItems.slice(2, 4),
    checklistSections: [
      { id: 'sec-1', title: { fa: 'بخش ۱', en: 'Section 1' }, items: sampleItems.slice(0, 2) },
      { id: 'sec-2', title: { fa: 'بخش ۲', en: 'Section 2' }, items: sampleItems.slice(2, 4) },
    ],
    qualityControl: [{ fa: 'تایید طول کارکرد', en: 'Verify working length' }],
    troubleshooting: [{ fa: 'انسداد کانال', en: 'Canal blockage management' }],
    documentation: [{ fa: 'ثبت طول کارکرد در پرونده', en: 'Record working length in chart' }],
    warnings: [{ fa: 'استفاده از رابردم الزامی است', en: 'Rubber dam is mandatory' }],
    safetyNotes: [{ fa: 'نصب رابردم الزامی است', en: 'Rubber dam mandatory' }],
    commonMistakes: [{ fa: 'جا انداختن کانال MB2', en: 'Missing MB2' }],
    references: [],
    lastUpdated: '2026-11-26',
    reviewStatus: 'draft',
    verificationStatus: 'draft',
    tags: ['rct', 'endodontics', 'molar'],
  },
  {
    id: 'rest-comp',
    specialtyId: 'restorative',
    subcategoryId: 'rest-posterior-composite',
    guideType: 'procedure',
    title: { fa: 'ترمیم کامپوزیت کلاس دو', en: 'Class II Composite Restoration' },
    englishTerminology: 'Class II Composite',
    summary: { fa: 'خلاصه ترمیم کامپوزیت خلفی', en: 'Summary of posterior composite restoration' },
    description: { fa: 'بازسازی دیواره پروگزیمال', en: 'Proximal wall reconstruction' },
    purpose: { fa: 'بازیابی کانتکت پروگزیمال', en: 'Restore proximal contact' },
    difficulty: 'intermediate',
    estimatedMinutes: 40,
    icon: 'Layers',
    requiredInstruments: [{ fa: 'ماتریکس سکشنال', en: 'Sectional Matrix' }],
    materials: [{ fa: 'کامپوزیت نانوهایبرید', en: 'Nanohybrid Composite' }],
    contentSections: [],
    preparationChecklist: [],
    procedureChecklist: [],
    qualityControl: [{ fa: 'بررسی کانتکت پروگزیمال', en: 'Verify proximal contact' }],
    troubleshooting: [{ fa: 'رفع حفره باز مارجینال', en: 'Address open gingival margin' }],
    documentation: [{ fa: 'ثبت شید کامپوزیت', en: 'Record composite shade' }],
    warnings: [{ fa: 'کنترل رطوبت کامل', en: 'Maintain strict moisture isolation' }],
    safetyNotes: [{ fa: 'ضخامت هر لایه زیر ۲ میلی‌متر', en: 'Keep increments <= 2 mm' }],
    commonMistakes: [{ fa: 'اچ ناکافی مینا', en: 'Under-etching enamel' }],
    references: [],
    lastUpdated: '2026-11-26',
    reviewStatus: 'clinically-reviewed',
    verificationStatus: 'clinically-reviewed',
    tags: ['composite', 'class ii'],
  },
];

test('calculateChecklistProgress and calculateDetailedChecklistProgress calculate remaining and completion accurately', () => {
  assert.deepEqual(calculateChecklistProgress(sampleItems, []), {
    completed: 0,
    total: 4,
    percentage: 0,
  });
  assert.deepEqual(calculateDetailedChecklistProgress(sampleItems, ['c1', 'c3']), {
    completed: 2,
    remaining: 2,
    total: 4,
    percentage: 50,
    isComplete: false,
  });
  assert.deepEqual(calculateDetailedChecklistProgress(sampleItems, ['c1', 'c2', 'c3', 'c4']), {
    completed: 4,
    remaining: 0,
    total: 4,
    percentage: 100,
    isComplete: true,
  });
});

test('toggleChecklistItem and resetSectionCheckedIds keep other sections and other guides isolated', () => {
  const afterAdd = toggleChecklistItem(['c1'], 'c2');
  assert.deepEqual(afterAdd, ['c1', 'c2']);
  const withSec2 = toggleChecklistItem(afterAdd, 'c3');
  assert.deepEqual(withSec2, ['c1', 'c2', 'c3']);

  const afterSection1Reset = resetSectionCheckedIds(withSec2, sampleItems.slice(0, 2));
  assert.deepEqual(afterSection1Reset, ['c3']);

  const progressMap = {
    'endo-rct': ['c1', 'c3'],
    'rest-comp': [],
  };
  assert.equal(calculateGuideTotalProgress(sampleGuides[0], progressMap).completed, 2);
  assert.equal(calculateGuideTotalProgress(sampleGuides[0], progressMap).remaining, 2);
  assert.equal(calculateGuideTotalProgress(sampleGuides[1], progressMap).completed, 0);
});

test('checklist session lifecycle supports start, live progress sync, completion, and reset-new', () => {
  const title = { fa: 'آماده‌سازی کانال', en: 'Root Canal Prep' };
  let sessions: ChecklistSession[] = [];

  sessions = startChecklistSession(sessions, 'endo-rct', title, 10, 2, '2026-11-26T10:00:00.000Z');
  assert.equal(sessions.length, 1);
  assert.equal(getActiveSession(sessions)?.startedAt, '2026-11-26T10:00:00.000Z');
  assert.equal(getActiveSession(sessions)?.percentage, 20);

  sessions = syncActiveSessionProgress(sessions, 5, 10);
  assert.equal(getActiveSession(sessions)?.completedCount, 5);
  assert.equal(getActiveSession(sessions)?.percentage, 50);

  sessions = completeActiveChecklistSession(sessions, 10, 10, '2026-11-26T10:25:00.000Z');
  assert.equal(getActiveSession(sessions), undefined);
  assert.equal(getCompletedSessions(sessions).length, 1);
  assert.equal(getCompletedSessions(sessions)[0].completedAt, '2026-11-26T10:25:00.000Z');

  sessions = resetAndStartNewChecklistSession(sessions, 'endo-rct', title, 10, '2026-11-26T11:00:00.000Z');
  assert.equal(sessions.length, 2);
  assert.equal(getActiveSession(sessions)?.startedAt, '2026-11-26T11:00:00.000Z');
  assert.equal(getActiveSession(sessions)?.completedCount, 0);
  assert.equal(getCompletedSessions(sessions).length, 1);
});

test('searchGuides filters by text, specialty, subcategory, difficulty, verificationStatus, and favoritesOnly', () => {
  assert.equal(searchGuides(sampleGuides, 'کامپوزیت').length, 1);
  assert.equal(searchGuides(sampleGuides, 'Apex Locator').length, 1);
  assert.equal(searchGuides(sampleGuides, '', 'endodontics').length, 1);
  assert.equal(searchGuides(sampleGuides, '', 'all', 'intermediate')[0].id, 'rest-comp');
  assert.equal(
    searchGuides(sampleGuides, '', 'all', 'all', { subcategoryId: 'endo-root-canal-prep' }).length,
    1
  );
  assert.equal(
    searchGuides(sampleGuides, '', 'all', 'all', { verificationStatus: 'clinically-reviewed' })[0].id,
    'rest-comp'
  );
  assert.equal(
    searchGuides(sampleGuides, '', 'all', 'all', {
      verificationStatus: 'clinically-reviewed',
      reviewStatuses: { 'endo-rct': 'clinically-reviewed' },
    }).length,
    2
  );
  assert.deepEqual(
    searchGuides(sampleGuides, '', 'all', 'all', {
      favoritesOnly: true,
      favoriteIds: ['rest-comp'],
    }).map((g) => g.id),
    ['rest-comp']
  );
});

test('Persian and Arabic character & spacing normalization matches variants consistently', () => {
  assert.equal(normalizeSearchText('اندودانتيكس ي ك أ ة'), 'اندودانتیکس ی ک ا ه');
  assert.equal(matchesNormalizedQuery('درمان ریشه دندان مولر', 'درمان ريشه'), true);
  assert.equal(matchesNormalizedQuery('درمان ریشه دندان مولر', 'درمانریشه'), true);
  assert.equal(matchesNormalizedQuery('كامپوزيت خلفي', 'کامپوزیت خلفی'), true);
  assert.equal(matchesNormalizedQuery('آماده\u200cسازی کانال', 'آماده سازی'), true);
});

test('executeGlobalSearch searches across guides, checklists, materials, instruments and honors filters', () => {
  const datasets = {
    guides: sampleGuides,
    specialties: SPECIALTIES,
    subcategories: SUBCATEGORIES,
    standaloneChecklists: STANDALONE_CHECKLISTS,
    materials: DENTAL_MATERIALS,
    instruments: DENTAL_INSTRUMENTS,
  };

  // Arabic yeh/kaf query across sample guides & checklist items
  const rctResults = executeGlobalSearch('درمان ريشه', datasets);
  assert.equal(rctResults.guides.some((g) => g.id === 'endo-rct'), true);
  assert.equal(
    rctResults.checklists.some(
      (c) => c.refId === makeGuideSectionChecklistRef('endo-rct', 'sec-1')
    ),
    true
  );

  // Favorites-only filter across all entity types
  const favResults = executeGlobalSearch('', datasets, {
    favoritesOnly: true,
    favoriteGuideIds: ['rest-comp'],
    favoriteChecklistRefs: [makeGuideSectionChecklistRef('endo-rct', 'sec-1')],
    favoriteMaterialIds: [DENTAL_MATERIALS[0].id],
    favoriteInstrumentIds: [DENTAL_INSTRUMENTS[0].id],
  });
  assert.deepEqual(favResults.guides.map((g) => g.id), ['rest-comp']);
  assert.equal(favResults.checklists.length, 1);
  assert.equal(favResults.materials.length, 1);
  assert.equal(favResults.instruments.length, 1);
  assert.equal(favResults.totalCount, 4);

  const suggestions = getSearchSuggestions('کامپوزيت', 'fa', {
    guides: sampleGuides,
    specialties: SPECIALTIES,
    materials: DENTAL_MATERIALS,
    instruments: DENTAL_INSTRUMENTS,
  });
  assert.equal(suggestions.length > 0, true);
});

test('getEffectiveVerificationStatus and getEffectiveStepText resolve local overrides', () => {
  assert.equal(getEffectiveVerificationStatus(sampleGuides[0], {}), 'draft');
  assert.equal(
    getEffectiveVerificationStatus(sampleGuides[0], {
      'endo-rct': 'clinically-reviewed',
    }),
    'clinically-reviewed'
  );
  assert.equal(
    getEffectiveVerificationStatus(sampleGuides[0], {
      'endo-rct': 'reviewed' as VerificationStatus,
    }),
    'clinically-reviewed'
  );

  assert.equal(getEffectiveStepText('endo-rct', sampleItems[1], 'en', {}), 'Step 2');
  assert.equal(
    getEffectiveStepText('endo-rct', sampleItems[1], 'en', {
      'endo-rct': { c2: 'Clinic-verified step text' },
    }),
    'Clinic-verified step text'
  );
});

test('pushRecentId promotes item to front without duplicates and preserves 10+ recent guides', () => {
  const list = pushRecentId(['a', 'b', 'c'], 'b', 3);
  assert.deepEqual(list, ['b', 'a', 'c']);
  const capped = pushRecentId(['a', 'b', 'c'], 'd', 3);
  assert.deepEqual(capped, ['d', 'a', 'b']);

  let recent: string[] = [];
  for (let i = 1; i <= 12; i += 1) {
    recent = pushRecentId(recent, `guide-${i}`, 15);
  }
  assert.equal(recent.length, 12);
  assert.equal(recent[0], 'guide-12');
});

test('calculateMaxAnestheticDose computes safe weight-based caps', () => {
  const lidocaine70 = calculateMaxAnestheticDose(70, 'lidocaine_2_epi');
  assert.equal(lidocaine70.maxMg, 490);
  assert.equal(lidocaine70.maxCartridges, 13.6);

  const lidocaine90 = calculateMaxAnestheticDose(90, 'lidocaine_2_epi');
  assert.equal(lidocaine90.maxMg, 500);
});

test('isValidBackupPayload and summarizeBackupPayload validate v3 backups strictly', () => {
  assert.equal(isValidBackupPayload(null), false);
  assert.equal(isValidBackupPayload({ version: 1 }), false);
  assert.equal(
    isValidBackupPayload({
      version: 3,
      exportedAt: '2026-11-26T00:00:00Z',
      settings: {
        language: 'fa',
        theme: 'light',
        fontScale: 'md',
        offlineAutoCache: true,
        showEnglishTerminology: true,
      },
      favorites: ['g1'],
      favoriteChecklists: ['chk-1'],
      favoriteMaterials: ['mat-1'],
      favoriteInstruments: ['inst-1'],
      recentGuides: [],
      recentChecklists: [],
      searchHistory: ['اندو'],
      checklistProgress: { g1: ['s1'] },
      guideNotes: { g1: 'Note text' },
      pinnedGuideNotes: ['g1'],
      standaloneNotes: [{ id: 'n1', title: 'Bad note' }],
    }),
    false
  );

  const validPayload = {
    version: 3,
    exportedAt: '2026-11-26T00:00:00Z',
    settings: {
      language: 'fa' as const,
      theme: 'light' as const,
      fontScale: 'md' as const,
      offlineAutoCache: true,
      showEnglishTerminology: true,
    },
    favorites: ['g1'],
    favoriteChecklists: ['chk-1'],
    favoriteMaterials: ['mat-1'],
    favoriteInstruments: ['inst-1'],
    recentGuides: [],
    recentChecklists: [],
    searchHistory: ['اندو'],
    checklistProgress: { g1: ['s1'] },
    checklistSessions: {},
    guideNotes: { g1: 'Note text' },
    pinnedGuideNotes: ['g1'],
    standaloneNotes: [
      {
        id: 'n1',
        title: 'Composite shade',
        content: 'Use A2 body',
        targetType: 'material' as const,
        materialId: 'mat-1',
        pinned: true,
        updatedAt: '2026-11-26T00:00:00Z',
      },
    ],
    customGuideSteps: {},
    guideReviewStatuses: {},
  };
  assert.equal(isValidBackupPayload(validPayload), true);
  assert.deepEqual(summarizeBackupPayload(validPayload), {
    exportedAt: '2026-11-26T00:00:00Z',
    favoritesTotal: 4,
    notesTotal: 2,
    checklistsTracked: 1,
    sessionsCount: 0,
    customChecklistsCount: 0,
  });
});

test('CLINICAL_GUIDES covers all 12 specialties, all 107 subcategories, uses unapproved seed review statuses, and avoids placeholders', () => {
  assert.equal(SPECIALTIES.length, 12);
  assert.equal(SUBCATEGORIES.length, 107);
  assert.equal(CLINICAL_GUIDES.length, 107);
  const errors = validateGuideLibraryIntegrity(CLINICAL_GUIDES, SUBCATEGORIES);
  assert.deepEqual(errors, []);
  for (const guide of CLINICAL_GUIDES) {
    assert.equal(isHumanApprovedReviewStatus(guide.reviewStatus), false, `${guide.id} must not ship approved`);
    assert.equal(isHumanApprovedReviewStatus(guide.verificationStatus), false, `${guide.id} must not ship verified`);
    const sections = getGuideChecklistSections(guide);
    const minExpectedSections = GUIDE_TEMPLATES[guide.guideType].checklistSectionBlueprints.length;
    assert.equal(
      sections.length >= minExpectedSections,
      true,
      `${guide.id} should have >= ${minExpectedSections} checklist sections`
    );
    for (const sec of sections) {
      for (const item of sec.items) {
        assert.notEqual(item.isEditablePlaceholder, true, `${guide.id}/${item.id} must not be editable placeholder`);
      }
    }
  }
});

test('timerLogic handles countdown, pause/resume accumulation, stopwatch, completion, and formatting', () => {
  let countdown = createTimerInstance({
    id: 'tmr-1',
    label: 'Interval Check',
    mode: 'countdown',
    durationSec: 30,
  });
  assert.equal(computeTimerRemainingMs(countdown, 1000), 30000);
  assert.equal(hasCountdownFinished(countdown, 1000), false);

  countdown = startOrPauseTimer(countdown, 1000);
  assert.equal(computeTimerRemainingMs(countdown, 11000), 20000);

  countdown = startOrPauseTimer(countdown, 11000);
  assert.equal(countdown.startedAtMs, null);
  assert.equal(countdown.accumulatedMs, 10000);
  assert.equal(computeTimerRemainingMs(countdown, 25000), 20000);

  countdown = startOrPauseTimer(countdown, 20000);
  assert.equal(hasCountdownFinished(countdown, 40000), true);
  assert.equal(computeTimerRemainingMs(countdown, 45000), 0);

  countdown = resetTimerInstance(countdown);
  assert.equal(computeTimerRemainingMs(countdown, 50000), 30000);

  let stopwatch = createTimerInstance({ id: 'sw-1', label: 'Lab Stopwatch', mode: 'stopwatch' });
  stopwatch = startOrPauseTimer(stopwatch, 1000);
  assert.equal(computeTimerElapsedMs(stopwatch, 6400), 5400);
  assert.equal(formatStopwatchDuration(65400), '01:05.4');
  assert.equal(formatTimerDuration(65000), '01:05');
});

test('customChecklistLogic creates, validates, sanitizes, reorders, duplicates, and converts sections', () => {
  const draft = createEmptyCustomChecklist('endodontics', { sectionTitle: 'Setup' });
  assert.deepEqual(validateCustomChecklist(draft), { valid: false, reason: 'missing-title' });

  draft.title = '  Endo Setup  ';
  assert.deepEqual(validateCustomChecklist(draft), { valid: false, reason: 'missing-items' });

  draft.sections[0].items[0].text = '  Verify Apex Locator  ';
  draft.sections[0].items.push({ id: 'empty-item', text: '   ', critical: false });
  assert.deepEqual(validateCustomChecklist(draft), { valid: true });

  const clean = sanitizeCustomChecklist(draft);
  assert.equal(clean.title, 'Endo Setup');
  assert.equal(clean.sections.length, 1);
  assert.equal(clean.sections[0].items.length, 1);

  const reordered = moveArrayItem(['a', 'b', 'c'], 2, 0);
  assert.deepEqual(reordered, ['c', 'a', 'b']);

  const copy = duplicateCustomChecklist(clean, 'Copy');
  assert.notEqual(copy.id, clean.id);
  assert.notEqual(copy.sections[0].id, clean.sections[0].id);
  assert.notEqual(copy.sections[0].items[0].id, clean.sections[0].items[0].id);
  assert.equal(copy.title, 'Endo Setup (Copy)');

  const converted = customChecklistToChecklistSections(clean);
  assert.equal(converted[0].items[0].text.fa, 'Verify Apex Locator');
  assert.equal(converted[0].items[0].text.en, 'Verify Apex Locator');
});

test('exportService builds bilingual printable documents and escapes HTML safely', () => {
  const guideDoc = buildGuideSummaryDocument({
    guide: sampleGuides[0],
    specialtyTitle: 'اندودانتیکس',
    language: 'fa',
    checkedIds: ['c1'],
    personalNote: 'Check <MB2> & canal curvature',
  });
  assert.equal(guideDoc.language, 'fa');
  assert.equal(guideDoc.sections.some((s) => s.heading.includes('یادداشت')), true);

  const html = buildPrintableHtmlString(guideDoc);
  assert.equal(html.includes('dir="rtl"'), true);
  assert.equal(html.includes('&lt;MB2&gt; &amp; canal curvature'), true);

  const checklistDoc = buildChecklistDocument({
    id: 'custom-1',
    title: 'Implant Prep',
    specialtyTitle: 'Oral Surgery',
    sections: [
      {
        id: 's1',
        title: { fa: 'بخش اول', en: 'Phase 1' },
        items: sampleItems.slice(0, 2),
      },
    ],
    checkedIds: ['c1'],
    language: 'en',
  });
  assert.equal(checklistDoc.metadataLine.includes('1/2'), true);

  const notesDoc = buildNotesDocument({
    standaloneNotes: [
      {
        id: 'n1',
        title: 'Bonded Margin',
        content: 'Enamel bevel <1mm',
        updatedAt: '2026-11-26T00:00:00Z',
      },
    ],
    guideNotes: { 'endo-rct': 'Use 17% EDTA final rinse' },
    guideTitleLookup: new Map([['endo-rct', 'Molar RCT']]),
    language: 'en',
  });
  assert.equal(notesDoc.sections.length, 2);
});

test('executeGlobalSearch indexes enriched adhesive materials, instrument tags, and v4 backups validate cleanly', () => {
  const datasets = {
    guides: sampleGuides,
    specialties: SPECIALTIES,
    subcategories: SUBCATEGORIES,
    standaloneChecklists: STANDALONE_CHECKLISTS,
    materials: DENTAL_MATERIALS,
    instruments: DENTAL_INSTRUMENTS,
  };

  const adhesiveResults = executeGlobalSearch('universal adhesive', datasets);
  assert.equal(adhesiveResults.materials.some((m) => m.category === 'adhesive'), true);

  const prosthoInstrumentResults = executeGlobalSearch('retraction cord', datasets);
  assert.equal(
    prosthoInstrumentResults.instruments.some((i) => i.category === 'prosthodontic'),
    true
  );

  const v4Payload = {
    version: 4,
    exportedAt: '2026-11-26T00:00:00Z',
    settings: {
      language: 'fa' as const,
      theme: 'light' as const,
      fontScale: 'md' as const,
      offlineAutoCache: true,
      showEnglishTerminology: true,
    },
    favorites: ['endo-rct'],
    pinnedGuides: ['endo-rct'],
    recentGuides: [],
    recentChecklists: [],
    checklistProgress: {},
    guideNotes: {},
    standaloneNotes: [],
    customChecklists: [
      {
        id: 'custom-1',
        title: 'Custom Prep',
        description: '',
        specialtyId: 'general' as const,
        sections: [{ id: 'sec-1', title: 'S1', items: [{ id: 'i-1', text: 'Check' }] }],
        createdAt: '2026-11-26T00:00:00Z',
        updatedAt: '2026-11-26T00:00:00Z',
      },
    ],
  };
  assert.equal(isValidBackupPayload(v4Payload), true);
  assert.equal(summarizeBackupPayload(v4Payload).customChecklistsCount, 1);
});

test('evaluateGuideCompleteness flags superficial/generic guides and passes enriched built-in library', () => {
  const genericGuide: ClinicalGuide = {
    ...sampleGuides[0],
    id: 'generic-bad',
    description: { fa: 'توضیح کوتاه', en: 'Short desc' },
    purpose: { fa: 'هدف کوتاه', en: 'Short purpose' },
    requiredInstruments: [],
    materials: [],
    qualityControl: [],
    troubleshooting: [],
    documentation: [],
    warnings: [],
    safetyNotes: [],
    commonMistakes: [],
    checklistSections: [
      {
        id: 'bad-sec',
        title: { fa: 'بخش ۱', en: 'Section 1' },
        items: [
          { id: 'bad-1', text: { fa: 'مرحله قابل ویرایش', en: 'Prepare the patient' }, isEditablePlaceholder: true },
        ],
      },
    ],
  };

  const badReport = evaluateGuideCompleteness(genericGuide);
  assert.equal(badReport.isContentComplete, false);
  assert.equal(badReport.completenessPercentage < 50, true);

  const inventory = generateContentInventoryReport(CLINICAL_GUIDES, SPECIALTIES, SUBCATEGORIES);
  assert.equal(inventory.totalSpecialties, 12);
  assert.equal(inventory.totalSubcategories, 107);
  assert.equal(inventory.totalGuides, 107);
  assert.equal(inventory.overallAverageCompleteness >= 95, true);
  for (const spec of inventory.specialties) {
    assert.equal(spec.uncoveredSubcategories.length, 0, `${spec.specialtyId} has uncovered subcategories`);
    assert.equal(spec.genericGuides.length, 0, `${spec.specialtyId} has generic guides`);
  }
});

test('migrateAndValidateBackupPayload upgrades v1-v3 backups to v4, strips unsafe keys, and rejects invalid versions', () => {
  const legacyV2 = JSON.parse(
    '{"version":2,"exportedAt":"2026-01-10T00:00:00Z","settings":{"language":"en","theme":"dark","fontScale":"lg","offlineAutoCache":true,"showEnglishTerminology":false},"favorites":["g1"],"recentGuides":[],"recentChecklists":[],"checklistProgress":{"g1":["s1"]},"guideNotes":{},"standaloneNotes":[],"__proto__":{"polluted":true}}'
  ) as unknown;

  const result = migrateAndValidateBackupPayload(legacyV2);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.migratedFromVersion, 2);
    assert.equal(result.payload.version, 4);
    assert.equal(Object.prototype.hasOwnProperty.call(result.payload, '__proto__'), false);
    assert.deepEqual(result.payload.customChecklists, []);
    assert.deepEqual(result.payload.pinnedGuides, []);
  }

  assert.deepEqual(migrateAndValidateBackupPayload({ version: 0 }), {
    ok: false,
    reason: 'unsupported-version',
  });
  assert.deepEqual(migrateAndValidateBackupPayload({ version: 5 }), {
    ok: false,
    reason: 'unsupported-version',
  });
});

test('buildGuideSummaryDocument includes indications, equipmentPreparation, documentation, contraindications, and patientFactors', () => {
  const richGuide: ClinicalGuide = {
    ...sampleGuides[0],
    indications: [{ fa: 'نکروز پالپ', en: 'Pulpal necrosis' }],
    equipmentPreparation: [{ fa: 'تست اپکس لوکیتور', en: 'Calibrate apex locator' }],
    documentation: [{ fa: 'ثبت طول کارکرد', en: 'Log working length' }],
    contraindications: [{ fa: 'شکستگی عمودی ریشه', en: 'Vertical root fracture' }],
    patientFactors: [{ fa: 'محدودیت باز شدن دهان', en: 'Limited mouth opening' }],
  };

  const doc = buildGuideSummaryDocument({
    guide: richGuide,
    specialtyTitle: 'Endodontics',
    language: 'en',
  });

  const headings = doc.sections.map((s) => s.heading);
  assert.equal(headings.includes('Clinical Indications'), true);
  assert.equal(headings.includes('Equipment & Unit Preparation'), true);
  assert.equal(headings.includes('Clinical Documentation'), true);
  assert.equal(headings.includes('Contraindications & Precautions'), true);
  assert.equal(headings.includes('Patient-Specific Factors'), true);
});

test('Endodontics guides achieve full domain coverage with custom educational prose, valid references, and needs-clinical-review status', () => {
  const endoGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'endodontics');
  assert.equal(endoGuides.length, 12);

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));

  for (const guide of endoGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    for (const sec of guide.contentSections) {
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
    }

    for (const refId of guide.instrumentRefs ?? []) {
      assert.equal(instrumentIds.has(refId), true, `${guide.id} invalid instrumentRef ${refId}`);
    }
    for (const refId of guide.materialRefs ?? []) {
      assert.equal(materialIds.has(refId), true, `${guide.id} invalid materialRef ${refId}`);
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental textbook or organization sources`
    );
  }
});

test('Restorative Dentistry guides achieve full domain coverage, proper N/A patientAssessment on material/instrument guides, valid references, and needs-clinical-review status', () => {
  const restorativeGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'restorative');
  assert.equal(restorativeGuides.length, 11);

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));

  for (const guide of restorativeGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    if (guide.guideType === 'material' || guide.guideType === 'instrument') {
      const patientDomain = report.domains.find((d) => d.domain === 'patientAssessment');
      assert.equal(
        patientDomain?.status,
        'not-applicable',
        `${guide.id} (${guide.guideType}) must mark patientAssessment as not-applicable`
      );
      assert.equal(guide.patientFactors, undefined, `${guide.id} should not force patientFactors`);
    }

    for (const sec of guide.contentSections) {
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
    }

    for (const refId of guide.instrumentRefs ?? []) {
      assert.equal(instrumentIds.has(refId), true, `${guide.id} invalid instrumentRef ${refId}`);
    }
    for (const refId of guide.materialRefs ?? []) {
      assert.equal(materialIds.has(refId), true, `${guide.id} invalid materialRef ${refId}`);
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental textbook or organization sources`
    );
  }
});

test('Prosthodontics guides achieve full domain coverage, procedure/equipment completeness, valid references, and needs-clinical-review status', () => {
  const prosthoGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'prosthodontics');
  assert.equal(prosthoGuides.length, 11);

  const expectedIds = [
    'prostho-crown-prep',
    'prostho-bridge-prep',
    'prostho-conv-impression',
    'prostho-digital-impression',
    'prostho-temp-crown',
    'prostho-crown-cementation',
    'prostho-veneer-prep',
    'prostho-complete-denture',
    'prostho-partial-denture',
    'prostho-bite-registration',
    'prostho-occlusal-adjust',
  ];
  assert.deepEqual(
    prosthoGuides.map((g) => g.id).sort(),
    [...expectedIds].sort()
  );

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));

  for (const guide of prosthoGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    for (const sec of guide.contentSections) {
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
    }

    const checklistSections = guide.checklistSections ?? [];
    assert.equal(checklistSections.length >= 3, true, `${guide.id} should have >= 3 checklist sections`);
    for (const chkSection of checklistSections) {
      assert.equal(chkSection.items.length >= 3, true, `${guide.id}/${chkSection.id} should have >= 3 items`);
      for (const item of chkSection.items) {
        if (item.verificationStatus !== undefined) {
          assert.equal(
            item.verificationStatus,
            'needs-clinical-review',
            `${guide.id}/${item.id} checklist verificationStatus must remain needs-clinical-review`
          );
        }
        if (item.instrumentRef) {
          assert.equal(instrumentIds.has(item.instrumentRef), true, `${guide.id}/${item.id} invalid instrumentRef ${item.instrumentRef}`);
        }
        if (item.materialRef) {
          assert.equal(materialIds.has(item.materialRef), true, `${guide.id}/${item.id} invalid materialRef ${item.materialRef}`);
        }
      }
    }

    for (const refId of guide.instrumentRefs ?? []) {
      assert.equal(instrumentIds.has(refId), true, `${guide.id} invalid instrumentRef ${refId}`);
    }
    for (const refId of guide.materialRefs ?? []) {
      assert.equal(materialIds.has(refId), true, `${guide.id} invalid materialRef ${refId}`);
    }
    for (const ref of guide.references) {
      if (ref.sourceId) {
        assert.equal(sourceIds.has(ref.sourceId), true, `${guide.id} invalid reference sourceId ${ref.sourceId}`);
      }
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental textbook or organization sources`
    );
  }
});

test('Prosthodontics claim-level reference register maintains atomic traceable records, strict verification semantics, and scoped scientific precision', () => {
  const prosthoGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'prosthodontics');
  const prosthoGuideIds = new Set(prosthoGuides.map((g) => g.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const allowedStatuses = new Set<ClaimVerificationStatus>([
    'SOURCE-RECORD-VERIFIED',
    'CLAIM-SUPPORTED',
    'TEXTBOOK-TOPIC-LEVEL',
    'MANUFACTURER-IFU-REQUIRED',
    'LOCAL-PROTOCOL-REQUIRED',
    'SOURCE-REQUIRED',
  ]);

  // All 11 guides must retain unapproved clinical review statuses
  for (const guide of prosthoGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
  }

  assert.equal(PROSTHODONTICS_CLAIM_REGISTER.length, 79, 'Expected 79 atomic claim records after CLM-PROS-28 split');

  const claimById = new Map<string, (typeof PROSTHODONTICS_CLAIM_REGISTER)[number]>();
  const claimsPerGuide = new Map<string, number>();

  for (const record of PROSTHODONTICS_CLAIM_REGISTER) {
    assert.equal(claimById.has(record.claimId), false, `Duplicate claimId ${record.claimId}`);
    claimById.set(record.claimId, record);

    assert.equal(prosthoGuideIds.has(record.guideId), true, `Unknown prostho guideId ${record.guideId}`);
    assert.equal(sourceIds.has(record.sourceId), true, `${record.claimId} unknown sourceId ${record.sourceId}`);
    assert.equal(allowedStatuses.has(record.verificationStatus), true, `${record.claimId} invalid status ${record.verificationStatus}`);
    assert.equal(record.exactClaim.trim().length > 20, true, `${record.claimId} empty exactClaim`);
    assert.equal(record.remainingUncertainty.trim().length > 10, true, `${record.claimId} empty remainingUncertainty`);

    const src = CLINICAL_SOURCES[record.sourceId];
    if (record.verificationStatus === 'CLAIM-SUPPORTED') {
      assert.equal(
        src.verified && (src.sourceType === 'peer-reviewed' || src.sourceType === 'organization'),
        true,
        `${record.claimId} CLAIM-SUPPORTED must cite verified peer-reviewed or organization evidence`
      );
    } else if (record.verificationStatus === 'SOURCE-RECORD-VERIFIED') {
      assert.equal(src.verified, true, `${record.claimId} SOURCE-RECORD-VERIFIED must cite verified bibliographic record`);
    } else if (record.verificationStatus === 'TEXTBOOK-TOPIC-LEVEL') {
      assert.equal(src.sourceType, 'textbook', `${record.claimId} TEXTBOOK-TOPIC-LEVEL must cite a textbook source`);
    } else if (record.verificationStatus === 'MANUFACTURER-IFU-REQUIRED') {
      assert.equal(record.sourceId, 'manufacturer-ifu-unverified', `${record.claimId} must link manufacturer-ifu-unverified`);
    } else if (record.verificationStatus === 'LOCAL-PROTOCOL-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} must link local-clinic-protocol-unverified`);
    }

    claimsPerGuide.set(record.guideId, (claimsPerGuide.get(record.guideId) ?? 0) + 1);
  }

  // Verify every original CLM-PROS-01..55 ID is preserved and split back-references resolve cleanly
  for (let idx = 1; idx <= 55; idx++) {
    const id = `CLM-PROS-${String(idx).padStart(2, '0')}`;
    assert.equal(claimById.has(id), true, `Preserved claim ID ${id} missing`);
  }
  for (const record of PROSTHODONTICS_CLAIM_REGISTER) {
    if (record.splitFromClaimId) {
      assert.equal(claimById.has(record.splitFromClaimId), true, `${record.claimId} invalid splitFromClaimId ${record.splitFromClaimId}`);
    }
  }

  // Verify atomic splits explicitly required
  assert.equal(claimById.get('CLM-PROS-56')?.splitFromClaimId, 'CLM-PROS-02');
  assert.equal(claimById.get('CLM-PROS-69')?.splitFromClaimId, 'CLM-PROS-44');
  assert.equal(claimById.get('CLM-PROS-70')?.splitFromClaimId, 'CLM-PROS-44');
  assert.equal(claimById.get('CLM-PROS-71')?.splitFromClaimId, 'CLM-PROS-46');
  assert.equal(claimById.get('CLM-PROS-77')?.splitFromClaimId, 'CLM-PROS-46');
  assert.equal(claimById.get('CLM-PROS-74')?.splitFromClaimId, 'CLM-PROS-53');
  assert.equal(claimById.get('CLM-PROS-76')?.splitFromClaimId, 'CLM-PROS-55');
  assert.equal(claimById.get('CLM-PROS-65')?.splitFromClaimId, 'CLM-PROS-30');
  assert.equal(claimById.get('CLM-PROS-63')?.splitFromClaimId, 'CLM-PROS-29');
  assert.equal(claimById.get('CLM-PROS-64')?.splitFromClaimId, 'CLM-PROS-29');
  assert.equal(claimById.get('CLM-PROS-68')?.splitFromClaimId, 'CLM-PROS-39');
  assert.equal(claimById.get('CLM-PROS-78')?.splitFromClaimId, 'CLM-PROS-28');
  assert.equal(claimById.get('CLM-PROS-79')?.splitFromClaimId, 'CLM-PROS-28');

  // Goodacre 10-20° TOC applies only to complete crowns, never veneers, and distinguishes per-wall taper
  const tocClaim = claimById.get('CLM-PROS-01');
  assert.ok(tocClaim);
  assert.equal(tocClaim.guideId, 'prostho-crown-prep');
  assert.match(tocClaim.exactClaim, /per individual axial wall/i);
  const veneerClaims = PROSTHODONTICS_CLAIM_REGISTER.filter((c) => c.guideId === 'prostho-veneer-prep');
  for (const vc of veneerClaims) {
    assert.notEqual(vc.sourceId, 'goodacre-2001-crownprep', `Veneer claim ${vc.claimId} must not cite Goodacre 2001 complete-crown TOC`);
  }

  // Strict review-status non-escalation: uninspected full-text/abstract claims remain SOURCE-RECORD-VERIFIED
  for (const id of ['CLM-PROS-25', 'CLM-PROS-27', 'CLM-PROS-28', 'CLM-PROS-29', 'CLM-PROS-34']) {
    assert.equal(
      claimById.get(id)!.verificationStatus,
      'SOURCE-RECORD-VERIFIED',
      `${id} must remain SOURCE-RECORD-VERIFIED without primary passage verification`
    );
  }

  // Zirconia atomicity & IFU separation: HF non-etchability (28) vs APC concept (78) vs product params (79) vs pre/post-MDP (29/63/64)
  assert.match(claimById.get('CLM-PROS-28')!.exactClaim, /hydrofluoric acid/i);
  assert.match(claimById.get('CLM-PROS-78')!.exactClaim, /APC concept/i);
  assert.equal(claimById.get('CLM-PROS-78')!.verificationStatus, 'CLAIM-SUPPORTED');
  assert.equal(claimById.get('CLM-PROS-79')!.verificationStatus, 'MANUFACTURER-IFU-REQUIRED');
  assert.match(claimById.get('CLM-PROS-29')!.exactClaim, /prior to 10-MDP/i);
  assert.match(claimById.get('CLM-PROS-63')!.exactClaim, /after a 10-MDP primer/i);
  assert.equal(claimById.get('CLM-PROS-63')!.verificationStatus, 'MANUFACTURER-IFU-REQUIRED');
  assert.equal(claimById.get('CLM-PROS-64')!.verificationStatus, 'MANUFACTURER-IFU-REQUIRED');

  // Wilson 2009 study cohort framing (81% & 74% explicitly tied to study sample)
  assert.match(claimById.get('CLM-PROS-30')!.exactClaim, /39 consecutive patients/i);
  assert.match(claimById.get('CLM-PROS-30')!.exactClaim, /34 of 42 \(81%\)/);
  assert.match(claimById.get('CLM-PROS-65')!.exactClaim, /25 of 33 \(74%\)/);

  // ACP adhesive precaution specifically concerns zinc-containing adhesives
  const acpAdhesiveClaim = claimById.get('CLM-PROS-68')!;
  assert.match(acpAdhesiveClaim.exactClaim, /zinc-containing/i);
  assert.match(acpAdhesiveClaim.exactClaim, /does not imply that all denture adhesives are unsafe/i);

  // ACP sodium hypochlorite ceiling wording (max 10 min ceiling, not recommended soak / safe duration / IFU substitute)
  const acpBleachClaim = claimById.get('CLM-PROS-77')!;
  assert.equal(acpBleachClaim.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(acpBleachClaim.exactClaim, /exceeding 10 minutes/i);
  assert.match(acpBleachClaim.exactClaim, /not a universally recommended soaking duration/i);
  assert.match(acpBleachClaim.exactClaim, /not a guaranteed safe exposure period/i);
  assert.match(acpBleachClaim.exactClaim, /not a substitute for .*manufacturer IFUs/i);

  for (const guideId of prosthoGuideIds) {
    assert.equal(
      (claimsPerGuide.get(guideId) ?? 0) >= 5,
      true,
      `Expected >= 5 atomic claim records for ${guideId}`
    );
  }
});

test('Oral Surgery guides achieve full domain coverage, proper N/A patientAssessment on material/instrument guides, bilingual integrity, safety boundaries, and needs-clinical-review status', () => {
  const oralSurgGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'oral-surgery');
  assert.equal(oralSurgGuides.length, 10);

  const expectedIds = [
    'surgery-simple-ext',
    'surg-surgical-extraction',
    'surg-tray-prep',
    'surg-suture-materials',
    'surg-suturing-instruments',
    'surg-flap-prep',
    'surg-bone-graft',
    'surg-implant-prep',
    'surg-postop-instructions',
    'surg-instrument-prep',
  ];
  assert.deepEqual(
    oralSurgGuides.map((g) => g.id).sort(),
    [...expectedIds].sort()
  );

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const nonBilingualArtifactRegex = /[\uAC00-\uD7AF\u3040-\u30FF\u4E00-\u9FFF]/;

  for (const guide of oralSurgGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    if (guide.guideType === 'material' || guide.guideType === 'instrument') {
      const patientDomain = report.domains.find((d) => d.domain === 'patientAssessment');
      assert.equal(
        patientDomain?.status,
        'not-applicable',
        `${guide.id} (${guide.guideType}) must mark patientAssessment as not-applicable`
      );
      assert.equal(guide.patientFactors, undefined, `${guide.id} should not force patientFactors`);
    }

    for (const sec of guide.contentSections) {
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
      assert.equal(nonBilingualArtifactRegex.test(sec.body.fa), false, `${guide.id}/${sec.id} fa contains foreign script artifact`);
      assert.equal(nonBilingualArtifactRegex.test(sec.body.en), false, `${guide.id}/${sec.id} en contains foreign script artifact`);
    }

    const serializedGuide = JSON.stringify(guide);
    assert.equal(nonBilingualArtifactRegex.test(serializedGuide), false, `${guide.id} contains non-bilingual script artifact`);

    const checklistSections = guide.checklistSections ?? [];
    assert.equal(checklistSections.length >= 3, true, `${guide.id} should have >= 3 checklist sections`);
    for (const chkSection of checklistSections) {
      assert.equal(chkSection.items.length >= 3, true, `${guide.id}/${chkSection.id} should have >= 3 items`);
      for (const item of chkSection.items) {
        if (item.verificationStatus !== undefined) {
          assert.equal(
            item.verificationStatus,
            'needs-clinical-review',
            `${guide.id}/${item.id} checklist verificationStatus must remain needs-clinical-review`
          );
        }
        if (item.instrumentRef) {
          assert.equal(instrumentIds.has(item.instrumentRef), true, `${guide.id}/${item.id} invalid instrumentRef ${item.instrumentRef}`);
        }
        if (item.materialRef) {
          assert.equal(materialIds.has(item.materialRef), true, `${guide.id}/${item.id} invalid materialRef ${item.materialRef}`);
        }
        if (item.sourceRef) {
          assert.equal(sourceIds.has(item.sourceRef), true, `${guide.id}/${item.id} invalid sourceRef ${item.sourceRef}`);
        }
      }
    }

    for (const refId of guide.instrumentRefs ?? []) {
      assert.equal(instrumentIds.has(refId), true, `${guide.id} invalid instrumentRef ${refId}`);
    }
    for (const refId of guide.materialRefs ?? []) {
      assert.equal(materialIds.has(refId), true, `${guide.id} invalid materialRef ${refId}`);
    }
    for (const ref of guide.references) {
      if (ref.sourceId) {
        assert.equal(sourceIds.has(ref.sourceId), true, `${guide.id} invalid reference sourceId ${ref.sourceId}`);
      }
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental textbook or organization sources`
    );
  }

  // Non-prescriptive safety check on post-op guide and educational supervision framing on flap/implant guides
  const postopGuide = oralSurgGuides.find((g) => g.id === 'surg-postop-instructions')!;
  const postopText = JSON.stringify(postopGuide);
  assert.match(postopText, /does not replace individualized clinician prescriptions/i);
  assert.match(postopText, /airway emergency/i);
  assert.equal(
    postopGuide.references.some((r) => r.sourceId === 'ada-endo-antibiotics-2019'),
    false,
    'surg-postop-instructions should not cite ada-endo-antibiotics-2019 (extractions excluded from ADA 2019 scope)'
  );

  // Bilingual parity and clinical review status lock across all 10 Oral Surgery guides
  for (const guide of oralSurgGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} verificationStatus must remain needs-clinical-review`);
    assert.equal(guide.title.fa.trim().length > 0 && guide.title.en.trim().length > 0, true, `${guide.id} bilingual title`);
    for (const sec of guide.contentSections) {
      assert.equal(sec.title.fa.trim().length > 0 && sec.title.en.trim().length > 0, true, `${guide.id}/${sec.id} bilingual title`);
    }
    for (const chkSec of guide.checklistSections ?? []) {
      for (const item of chkSec.items) {
        assert.equal(item.text.fa.trim().length > 0 && item.text.en.trim().length > 0, true, `${guide.id}/${item.id} bilingual text`);
        if (item.verificationStatus !== undefined) {
          assert.equal(item.verificationStatus, 'needs-clinical-review', `${guide.id}/${item.id} must remain needs-clinical-review`);
        }
      }
    }
  }

  const flapGuide = oralSurgGuides.find((g) => g.id === 'surg-flap-prep')!;
  assert.match(JSON.stringify(flapGuide), /does not serve as a standalone operative cutting manual/i);

  const implantGuide = oralSurgGuides.find((g) => g.id === 'surg-implant-prep')!;
  assert.match(JSON.stringify(implantGuide), /drill-tip offset|drill-tip length/i);
});

test('ORAL_SURGERY_CLAIM_REGISTER maintains atomic traceable records, strict verification semantics, and honest non-escalation', () => {
  const oralSurgGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'oral-surgery');
  const oralSurgGuideIds = new Set(oralSurgGuides.map((g) => g.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const allowedStatuses = new Set<OralSurgeryClaimVerificationStatus>([
    'SOURCE-RECORD-VERIFIED',
    'CLAIM-SUPPORTED',
    'TEXTBOOK-TOPIC-LEVEL',
    'MANUFACTURER-IFU-REQUIRED',
    'LOCAL-PROTOCOL-REQUIRED',
    'SOURCE-REQUIRED',
  ]);

  assert.equal(ORAL_SURGERY_CLAIM_REGISTER.length, 66);

  const claimById = new Map<string, (typeof ORAL_SURGERY_CLAIM_REGISTER)[number]>();
  const claimsPerGuide = new Map<string, number>();

  for (const record of ORAL_SURGERY_CLAIM_REGISTER) {
    assert.equal(claimById.has(record.claimId), false, `Duplicate claimId ${record.claimId}`);
    claimById.set(record.claimId, record);

    assert.equal(oralSurgGuideIds.has(record.guideId), true, `Unknown oral surgery guideId ${record.guideId}`);
    assert.equal(sourceIds.has(record.sourceId), true, `${record.claimId} unknown sourceId ${record.sourceId}`);
    assert.equal(allowedStatuses.has(record.verificationStatus), true, `${record.claimId} invalid status ${record.verificationStatus}`);
    assert.equal(record.exactClaim.trim().length > 20, true, `${record.claimId} empty exactClaim`);
    assert.equal(record.remainingUncertainty.trim().length > 10, true, `${record.claimId} empty remainingUncertainty`);

    const src = CLINICAL_SOURCES[record.sourceId];
    if (record.verificationStatus === 'CLAIM-SUPPORTED') {
      assert.equal(
        src.verified && (src.sourceType === 'peer-reviewed' || src.sourceType === 'organization'),
        true,
        `${record.claimId} CLAIM-SUPPORTED must cite verified peer-reviewed or organization evidence`
      );
    } else if (record.verificationStatus === 'SOURCE-RECORD-VERIFIED') {
      assert.equal(src.verified, true, `${record.claimId} SOURCE-RECORD-VERIFIED must cite verified bibliographic record`);
    } else if (record.verificationStatus === 'TEXTBOOK-TOPIC-LEVEL') {
      assert.equal(src.sourceType, 'textbook', `${record.claimId} TEXTBOOK-TOPIC-LEVEL must cite a textbook source`);
    } else if (record.verificationStatus === 'MANUFACTURER-IFU-REQUIRED') {
      assert.equal(record.sourceId, 'manufacturer-ifu-unverified', `${record.claimId} must link manufacturer-ifu-unverified`);
    } else if (record.verificationStatus === 'LOCAL-PROTOCOL-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} must link local-clinic-protocol-unverified`);
    } else if (record.verificationStatus === 'SOURCE-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} SOURCE-REQUIRED must link unverified placeholder source`);
    }

    claimsPerGuide.set(record.guideId, (claimsPerGuide.get(record.guideId) ?? 0) + 1);
  }

  // Verify all original CLM-SURG-01..62 IDs preserved and splitFromClaimId provenance resolves cleanly
  for (let i = 1; i <= 62; i++) {
    const id = `CLM-SURG-${String(i).padStart(2, '0')}`;
    assert.equal(claimById.has(id), true, `Missing preserved claim ID ${id}`);
  }
  for (const record of ORAL_SURGERY_CLAIM_REGISTER) {
    if (record.splitFromClaimId) {
      assert.equal(claimById.has(record.splitFromClaimId), true, `${record.claimId} invalid splitFromClaimId ${record.splitFromClaimId}`);
    }
  }

  for (const guideId of oralSurgGuideIds) {
    assert.equal(
      (claimsPerGuide.get(guideId) ?? 0) >= 5,
      true,
      `Expected >= 5 atomic claim records for ${guideId}`
    );
  }

  // Honest non-escalation checks for uninspected full texts (AAOMS 2022, McKenzie 2009, Eriksson 1983)
  for (const aaomsId of ['CLM-SURG-02', 'CLM-SURG-35', 'CLM-SURG-47']) {
    assert.equal(claimById.get(aaomsId)?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
    assert.equal(claimById.get(aaomsId)?.sourceId, 'aaoms-mronj-2022');
  }
  assert.equal(claimById.get('CLM-SURG-09')?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
  assert.equal(claimById.get('CLM-SURG-09')?.sourceId, 'mckenzie-2009-emphysema');
  assert.equal(claimById.get('CLM-SURG-45')?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
  assert.equal(claimById.get('CLM-SURG-45')?.sourceId, 'eriksson-1983-thermal-bone');
  assert.match(claimById.get('CLM-SURG-45')!.exactClaim, /rabbit/i);

  // ADA 2019 antibiotic guideline scope boundary & split surgical stewardship claim
  assert.equal(claimById.get('CLM-SURG-11')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(claimById.get('CLM-SURG-11')!.exactClaim, /excluding tooth extractions/i);
  assert.equal(claimById.get('CLM-SURG-63')?.verificationStatus, 'SOURCE-REQUIRED');
  assert.equal(claimById.get('CLM-SURG-63')?.splitFromClaimId, 'CLM-SURG-11');

  // CDC 2003/2016 vs textbook/IFU boundary splits
  assert.equal(claimById.get('CLM-SURG-64')?.verificationStatus, 'TEXTBOOK-TOPIC-LEVEL');
  assert.equal(claimById.get('CLM-SURG-64')?.sourceId, 'hupp-oral-surgery');
  assert.equal(claimById.get('CLM-SURG-64')?.splitFromClaimId, 'CLM-SURG-25');
  assert.equal(claimById.get('CLM-SURG-65')?.verificationStatus, 'TEXTBOOK-TOPIC-LEVEL');
  assert.equal(claimById.get('CLM-SURG-65')?.sourceId, 'hupp-oral-surgery');
  assert.equal(claimById.get('CLM-SURG-65')?.splitFromClaimId, 'CLM-SURG-30');
  assert.equal(claimById.get('CLM-SURG-66')?.verificationStatus, 'MANUFACTURER-IFU-REQUIRED');
  assert.equal(claimById.get('CLM-SURG-66')?.splitFromClaimId, 'CLM-SURG-46');

  // ADA antithrombotics verified official URL and year
  assert.equal(CLINICAL_SOURCES['ada-antithrombotics'].publicationYear, '2022');
  assert.equal(
    CLINICAL_SOURCES['ada-antithrombotics'].doiOrUrl,
    'https://www.ada.org/resources/ada-library/oral-health-topics/oral-anticoagulant-and-antiplatelet-medications-and-dental-procedures'
  );

  // Cochrane 2022 alveolar osteitis dual precision checks
  assert.equal(claimById.get('CLM-SURG-51')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(claimById.get('CLM-SURG-51')!.exactClaim, /0\.12% and 0\.2%/);
  assert.equal(claimById.get('CLM-SURG-52')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(claimById.get('CLM-SURG-52')!.exactClaim, /very low-certainty/i);
});

test('Periodontics guides achieve full domain coverage, proper N/A patientAssessment on instrument guide, bilingual integrity, contemporary terminology, safety boundaries, and needs-clinical-review status', () => {
  const perioGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'periodontics');
  assert.equal(perioGuides.length, 7);

  const expectedIds = [
    'perio-exam',
    'perio-charting',
    'perio-srp',
    'perio-ultrasonic',
    'perio-instruments',
    'perio-maintenance',
    'perio-surgery-prep',
  ];
  assert.deepEqual(
    perioGuides.map((g) => g.id).sort(),
    [...expectedIds].sort()
  );

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const nonBilingualArtifactRegex = /[\uAC00-\uD7AF\u3040-\u30FF\u4E00-\u9FFF]/;

  for (const guide of perioGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    if (guide.guideType === 'instrument') {
      const patientDomain = report.domains.find((d) => d.domain === 'patientAssessment');
      assert.equal(
        patientDomain?.status,
        'not-applicable',
        `${guide.id} (instrument) must mark patientAssessment as not-applicable`
      );
      assert.equal(guide.patientFactors, undefined, `${guide.id} should not force patientFactors`);
    }

    assert.equal(guide.title.fa.trim().length > 0 && guide.title.en.trim().length > 0, true, `${guide.id} bilingual title`);
    for (const sec of guide.contentSections) {
      assert.equal(sec.title.fa.trim().length > 0 && sec.title.en.trim().length > 0, true, `${guide.id}/${sec.id} bilingual title`);
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
    }

    const serializedGuide = JSON.stringify(guide);
    assert.equal(nonBilingualArtifactRegex.test(serializedGuide), false, `${guide.id} contains non-bilingual script artifact`);

    const clinicalProseText = JSON.stringify({
      title: guide.title,
      summary: guide.summary,
      description: guide.description,
      purpose: guide.purpose,
      contentSections: guide.contentSections,
      checklistSections: guide.checklistSections,
    });
    assert.equal(
      /chronic periodontitis|aggressive periodontitis/i.test(clinicalProseText),
      false,
      `${guide.id} must use 2017/2018 AAP/EFP taxonomy instead of legacy chronic/aggressive periodontitis labels`
    );

    const checklistSections = guide.checklistSections ?? [];
    assert.equal(checklistSections.length >= 3, true, `${guide.id} should have >= 3 checklist sections`);
    for (const chkSection of checklistSections) {
      assert.equal(chkSection.items.length >= 3, true, `${guide.id}/${chkSection.id} should have >= 3 items`);
      for (const item of chkSection.items) {
        assert.equal(item.text.fa.trim().length > 0 && item.text.en.trim().length > 0, true, `${guide.id}/${item.id} bilingual text`);
        assert.equal(
          item.verificationStatus,
          'needs-clinical-review',
          `${guide.id}/${item.id} checklist verificationStatus must remain needs-clinical-review`
        );
        if (item.instrumentRef) {
          assert.equal(instrumentIds.has(item.instrumentRef), true, `${guide.id}/${item.id} invalid instrumentRef ${item.instrumentRef}`);
        }
        if (item.materialRef) {
          assert.equal(materialIds.has(item.materialRef), true, `${guide.id}/${item.id} invalid materialRef ${item.materialRef}`);
        }
        if (item.sourceRef) {
          assert.equal(sourceIds.has(item.sourceRef), true, `${guide.id}/${item.id} invalid sourceRef ${item.sourceRef}`);
        }
      }
    }

    for (const refId of guide.instrumentRefs ?? []) {
      assert.equal(instrumentIds.has(refId), true, `${guide.id} invalid instrumentRef ${refId}`);
    }
    for (const refId of guide.materialRefs ?? []) {
      assert.equal(materialIds.has(refId), true, `${guide.id} invalid materialRef ${refId}`);
    }
    for (const ref of guide.references) {
      if (ref.sourceId) {
        assert.equal(sourceIds.has(ref.sourceId), true, `${guide.id} invalid reference sourceId ${ref.sourceId}`);
      }
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental textbook or organization sources`
    );
  }

  const totalPerioChecklistItems = perioGuides.reduce(
    (sum, g) => sum + (g.checklistSections ?? []).reduce((s, sec) => s + sec.items.length, 0),
    0
  );
  assert.equal(totalPerioChecklistItems, 80);

  const examText = JSON.stringify(perioGuides.find((g) => g.id === 'perio-exam')!);
  assert.match(examText, /<10%/);
  assert.match(examText, /complements rather than replaces/i);

  const srpText = JSON.stringify(perioGuides.find((g) => g.id === 'perio-srp')!);
  assert.match(srpText, /routine systemic antibiotics/i);

  const ultrasonicGuide = perioGuides.find((g) => g.id === 'perio-ultrasonic')!;
  const implantTipStep = (ultrasonicGuide.checklistSections ?? [])
    .flatMap((sec) => sec.items)
    .find((item) => item.id === 'perio-ult-s3');
  assert.equal(implantTipStep?.sourceRef, 'manufacturer-ifu-unverified');

  const surgeryPrepText = JSON.stringify(perioGuides.find((g) => g.id === 'perio-surgery-prep')!);
  assert.match(surgeryPrepText, /supracrestal tissue attachment/i);
  assert.match(surgeryPrepText, /does NOT serve as a standalone/i);
  assert.match(surgeryPrepText, /CDC 2003/i);
});

test('PERIODONTICS_CLAIM_REGISTER maintains atomic traceable records, strict verification semantics, and honest non-escalation', () => {
  const perioGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'periodontics');
  const perioGuideIds = new Set(perioGuides.map((g) => g.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const allowedStatuses = new Set<PeriodonticsClaimVerificationStatus>([
    'SOURCE-RECORD-VERIFIED',
    'CLAIM-SUPPORTED',
    'TEXTBOOK-TOPIC-LEVEL',
    'MANUFACTURER-IFU-REQUIRED',
    'LOCAL-PROTOCOL-REQUIRED',
    'SOURCE-REQUIRED',
  ]);
  const allowedScopes = new Set<PeriodonticsEvidenceScope>([
    'abstract',
    'official-guideline',
    'textbook-topic',
    'manufacturer-ifu',
    'local-protocol',
    'source-required',
  ]);

  assert.equal(PERIODONTICS_CLAIM_REGISTER.length, 54);

  const claimById = new Map<string, (typeof PERIODONTICS_CLAIM_REGISTER)[number]>();
  const claimsPerGuide = new Map<string, number>();
  const statusCounts: Record<PeriodonticsClaimVerificationStatus, number> = {
    'CLAIM-SUPPORTED': 0,
    'TEXTBOOK-TOPIC-LEVEL': 0,
    'MANUFACTURER-IFU-REQUIRED': 0,
    'LOCAL-PROTOCOL-REQUIRED': 0,
    'SOURCE-RECORD-VERIFIED': 0,
    'SOURCE-REQUIRED': 0,
  };

  for (const record of PERIODONTICS_CLAIM_REGISTER) {
    assert.equal(claimById.has(record.claimId), false, `Duplicate claimId ${record.claimId}`);
    claimById.set(record.claimId, record);

    assert.equal(perioGuideIds.has(record.guideId), true, `Unknown perio guideId ${record.guideId}`);
    assert.equal(sourceIds.has(record.sourceId), true, `${record.claimId} unknown sourceId ${record.sourceId}`);
    assert.equal(allowedStatuses.has(record.verificationStatus), true, `${record.claimId} invalid status ${record.verificationStatus}`);
    assert.equal(allowedScopes.has(record.evidenceScope), true, `${record.claimId} invalid evidenceScope ${record.evidenceScope}`);
    assert.equal(record.exactClaim.trim().length > 20, true, `${record.claimId} empty exactClaim`);
    assert.equal(record.evidenceSummary.trim().length > 10, true, `${record.claimId} empty evidenceSummary`);
    assert.equal(record.remainingUncertainty.trim().length > 10, true, `${record.claimId} empty remainingUncertainty`);

    const src = CLINICAL_SOURCES[record.sourceId];
    if (record.verificationStatus === 'CLAIM-SUPPORTED') {
      assert.equal(
        src.verified && (src.sourceType === 'peer-reviewed' || src.sourceType === 'organization'),
        true,
        `${record.claimId} CLAIM-SUPPORTED must cite verified peer-reviewed or organization evidence`
      );
    } else if (record.verificationStatus === 'SOURCE-RECORD-VERIFIED') {
      assert.equal(src.verified, true, `${record.claimId} SOURCE-RECORD-VERIFIED must cite verified bibliographic record`);
    } else if (record.verificationStatus === 'TEXTBOOK-TOPIC-LEVEL') {
      assert.equal(src.sourceType, 'textbook', `${record.claimId} TEXTBOOK-TOPIC-LEVEL must cite a textbook source`);
    } else if (record.verificationStatus === 'MANUFACTURER-IFU-REQUIRED') {
      assert.equal(record.sourceId, 'manufacturer-ifu-unverified', `${record.claimId} must link manufacturer-ifu-unverified`);
    } else if (record.verificationStatus === 'LOCAL-PROTOCOL-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} must link local-clinic-protocol-unverified`);
    } else if (record.verificationStatus === 'SOURCE-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} SOURCE-REQUIRED must link unverified placeholder source`);
    }

    statusCounts[record.verificationStatus] += 1;
    claimsPerGuide.set(record.guideId, (claimsPerGuide.get(record.guideId) ?? 0) + 1);
  }

  for (let i = 1; i <= 54; i++) {
    const id = `CLM-PERIO-${String(i).padStart(2, '0')}`;
    assert.equal(claimById.has(id), true, `Missing claim ID ${id}`);
  }

  for (const guideId of perioGuideIds) {
    assert.equal(
      (claimsPerGuide.get(guideId) ?? 0) >= 7,
      true,
      `Expected >= 7 atomic claim records for ${guideId}`
    );
  }

  assert.deepEqual(statusCounts, {
    'CLAIM-SUPPORTED': 26,
    'TEXTBOOK-TOPIC-LEVEL': 11,
    'MANUFACTURER-IFU-REQUIRED': 6,
    'LOCAL-PROTOCOL-REQUIRED': 5,
    'SOURCE-RECORD-VERIFIED': 4,
    'SOURCE-REQUIRED': 2,
  });

  // Bibliographic verification fix for Jepsen et al. 2018 (PMID 29926949 / DOI 10.1111/jcpe.12951)
  assert.equal(CLINICAL_SOURCES['jepsen-2018-supracrestal']?.doiOrUrl, 'https://doi.org/10.1111/jcpe.12951');
  assert.equal(claimById.get('CLM-PERIO-47')?.doiOrUrl, 'https://doi.org/10.1111/jcpe.12951');
  assert.match(claimById.get('CLM-PERIO-47')!.inspectedSectionOrScope, /29926949/);
  assert.doesNotMatch(JSON.stringify(claimById.get('CLM-PERIO-47')), /29926478/);

  // Honest non-escalation checks for audited summary-scope downgrades, uninspected full texts & unresolved gaps
  assert.equal(claimById.get('CLM-PERIO-28')?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
  assert.equal(claimById.get('CLM-PERIO-28')?.sourceId, 'efp-s3-periimplant-2023');
  assert.equal(claimById.get('CLM-PERIO-35')?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
  assert.equal(claimById.get('CLM-PERIO-35')?.sourceId, 'cdc-infection');
  for (const id of ['CLM-PERIO-44', 'CLM-PERIO-52']) {
    assert.equal(claimById.get(id)?.verificationStatus, 'SOURCE-RECORD-VERIFIED');
    assert.equal(claimById.get(id)?.sourceId, 'mckenzie-2009-emphysema');
  }
  for (const id of ['CLM-PERIO-15', 'CLM-PERIO-54']) {
    assert.equal(claimById.get(id)?.verificationStatus, 'SOURCE-REQUIRED');
  }
  assert.equal(claimById.get('CLM-PERIO-43')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(claimById.get('CLM-PERIO-43')!.exactClaim, /39 consecutive patients/i);
  assert.match(claimById.get('CLM-PERIO-43')!.exactClaim, /34 of 42 test implants \(81%\)/);
});

test('Oral Radiology guides preserve IDs, satisfy domain completeness and anatomy N/A schema, keep needs-clinical-review lock, and enforce radiation-safety rules', () => {
  const radGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'radiology');
  assert.equal(radGuides.length, 7);

  const expectedIds = [
    'radio-paralleling-pa',
    'rad-bitewing',
    'rad-panoramic',
    'rad-cbct-prep',
    'rad-positioning',
    'rad-protection',
    'rad-anatomy',
  ];
  assert.deepEqual(radGuides.map((g) => g.id), expectedIds);

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const nonBilingualArtifactRegex = /[\uAC00-\uD7AF\u3040-\u30FF\u4E00-\u9FFF]/;

  for (const guide of radGuides) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

    const report = evaluateGuideCompleteness(guide);
    assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%`);
    assert.deepEqual(report.summaryIssues, []);

    const expectedDomains = GUIDE_TEMPLATES[guide.guideType].recommendedSectionOrder;
    const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
    for (const domain of expectedDomains) {
      assert.equal(coveredDomains.has(domain), true, `${guide.id} missing custom domain ${domain}`);
    }

    if (guide.guideType === 'anatomy') {
      for (const naDomain of ['requiredInstruments', 'requiredMaterials', 'equipmentPreparation'] as const) {
        const domainStatus = report.domains.find((d) => d.domain === naDomain)?.status;
        assert.equal(domainStatus, 'not-applicable', `${guide.id} (anatomy) must keep ${naDomain} not-applicable`);
      }
      assert.equal(guide.requiredInstruments.length, 0);
      assert.equal(guide.materials.length, 0);
      assert.equal(guide.equipmentPreparation, undefined);
    }

    assert.equal(guide.title.fa.trim().length > 0 && guide.title.en.trim().length > 0, true, `${guide.id} bilingual title`);
    for (const sec of guide.contentSections) {
      assert.equal(sec.title.fa.trim().length > 0 && sec.title.en.trim().length > 0, true, `${guide.id}/${sec.id} bilingual title`);
      assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short`);
      assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short`);
    }

    const serializedGuide = JSON.stringify(guide);
    assert.equal(nonBilingualArtifactRegex.test(serializedGuide), false, `${guide.id} contains non-bilingual script artifact`);
    assert.equal(/\b\d+\s*(?:kVp|mAs?|sec(?:onds)?)\b/i.test(serializedGuide), false, `${guide.id} must not invent fixed exposure settings`);
    assert.equal(/50-60%|۵۰-۶۰/i.test(serializedGuide), false, `${guide.id} must not retain unverified 50-60% collimation claim`);

    const checklistSections = guide.checklistSections ?? [];
    assert.equal(checklistSections.length >= 3, true, `${guide.id} should have >= 3 checklist sections`);
    for (const chkSection of checklistSections) {
      assert.equal(chkSection.items.length >= 3, true, `${guide.id}/${chkSection.id} should have >= 3 items`);
      for (const item of chkSection.items) {
        assert.equal(item.text.fa.trim().length > 0 && item.text.en.trim().length > 0, true, `${guide.id}/${item.id} bilingual text`);
        assert.equal(
          item.verificationStatus,
          'needs-clinical-review',
          `${guide.id}/${item.id} checklist verificationStatus must remain needs-clinical-review`
        );
        if (item.instrumentRef) {
          assert.equal(instrumentIds.has(item.instrumentRef), true, `${guide.id}/${item.id} invalid instrumentRef ${item.instrumentRef}`);
        }
        if (item.materialRef) {
          assert.equal(materialIds.has(item.materialRef), true, `${guide.id}/${item.id} invalid materialRef ${item.materialRef}`);
        }
        if (item.sourceRef) {
          assert.equal(sourceIds.has(item.sourceRef), true, `${guide.id}/${item.id} invalid sourceRef ${item.sourceRef}`);
        }
      }
    }

    for (const ref of guide.references) {
      if (ref.sourceId) {
        assert.equal(sourceIds.has(ref.sourceId), true, `${guide.id} invalid reference sourceId ${ref.sourceId}`);
      }
    }
    assert.equal(
      guide.references.some((r) => r.verified === true),
      true,
      `${guide.id} should cite verified dental radiology textbook or organization sources`
    );
  }

  const totalContentSections = radGuides.reduce((sum, g) => sum + g.contentSections.length, 0);
  const totalChecklistSections = radGuides.reduce((sum, g) => sum + (g.checklistSections ?? []).length, 0);
  const totalChecklistItems = radGuides.reduce(
    (sum, g) => sum + (g.checklistSections ?? []).reduce((s, sec) => s + sec.items.length, 0),
    0
  );
  const totalCriticalItems = radGuides.reduce(
    (sum, g) => sum + (g.checklistSections ?? []).reduce((s, sec) => s + sec.items.filter((i) => i.critical).length, 0),
    0
  );
  assert.equal(totalContentSections, 76);
  assert.equal(totalChecklistSections, 25);
  assert.equal(totalChecklistItems, 80);
  assert.equal(totalCriticalItems, 42);

  const cbctText = JSON.stringify(radGuides.find((g) => g.id === 'rad-cbct-prep')!);
  assert.match(cbctText, /NOT automatically preferable to 2D imaging/i);
  assert.match(cbctText, /OMFR/i);

  const protectionText = JSON.stringify(radGuides.find((g) => g.id === 'rad-protection')!);
  assert.match(protectionText, /ADA \(2024\)/i);
  assert.match(protectionText, /AAOMR \(2023\)/i);
  assert.match(protectionText, /1\.8–2 m|6 ft/i);

  const anatomyText = JSON.stringify(radGuides.find((g) => g.id === 'rad-anatomy')!);
  assert.match(anatomyText, /SLOB/);
  assert.match(anatomyText, /screening alerts/i);
});

test('ORAL_RADIOLOGY_CLAIM_REGISTER maintains atomic traceable records, strict verification semantics, and honest non-escalation', () => {
  const radGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === 'radiology');
  const radGuideIds = new Set(radGuides.map((g) => g.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const allowedStatuses = new Set<OralRadiologyClaimVerificationStatus>([
    'SOURCE-RECORD-VERIFIED',
    'CLAIM-SUPPORTED',
    'TEXTBOOK-TOPIC-LEVEL',
    'MANUFACTURER-IFU-REQUIRED',
    'LOCAL-PROTOCOL-REQUIRED',
    'SOURCE-REQUIRED',
  ]);
  const allowedScopes = new Set<OralRadiologyEvidenceScope>([
    'abstract',
    'official-guideline',
    'textbook-topic',
    'manufacturer-ifu',
    'local-protocol',
    'source-required',
  ]);

  assert.equal(ORAL_RADIOLOGY_CLAIM_REGISTER.length, 58);

  const claimById = new Map<string, (typeof ORAL_RADIOLOGY_CLAIM_REGISTER)[number]>();
  const claimsPerGuide = new Map<string, number>();
  const statusCounts: Record<OralRadiologyClaimVerificationStatus, number> = {
    'CLAIM-SUPPORTED': 0,
    'TEXTBOOK-TOPIC-LEVEL': 0,
    'MANUFACTURER-IFU-REQUIRED': 0,
    'LOCAL-PROTOCOL-REQUIRED': 0,
    'SOURCE-RECORD-VERIFIED': 0,
    'SOURCE-REQUIRED': 0,
  };

  for (const record of ORAL_RADIOLOGY_CLAIM_REGISTER) {
    assert.equal(claimById.has(record.claimId), false, `Duplicate claimId ${record.claimId}`);
    claimById.set(record.claimId, record);

    assert.equal(radGuideIds.has(record.guideId), true, `Unknown radiology guideId ${record.guideId}`);
    assert.equal(sourceIds.has(record.sourceId), true, `${record.claimId} unknown sourceId ${record.sourceId}`);
    assert.equal(allowedStatuses.has(record.verificationStatus), true, `${record.claimId} invalid status ${record.verificationStatus}`);
    assert.equal(allowedScopes.has(record.evidenceScope), true, `${record.claimId} invalid evidenceScope ${record.evidenceScope}`);
    assert.equal(record.exactClaim.trim().length > 20, true, `${record.claimId} empty exactClaim`);
    assert.equal(record.evidenceSummary.trim().length > 10, true, `${record.claimId} empty evidenceSummary`);
    assert.equal(record.remainingUncertainty.trim().length > 10, true, `${record.claimId} empty remainingUncertainty`);

    const src = CLINICAL_SOURCES[record.sourceId];
    if (record.verificationStatus === 'CLAIM-SUPPORTED') {
      assert.equal(
        src.verified && (src.sourceType === 'peer-reviewed' || src.sourceType === 'organization'),
        true,
        `${record.claimId} CLAIM-SUPPORTED must cite verified peer-reviewed or organization evidence`
      );
    } else if (record.verificationStatus === 'SOURCE-RECORD-VERIFIED') {
      assert.equal(src.verified, true, `${record.claimId} SOURCE-RECORD-VERIFIED must cite verified bibliographic record`);
    } else if (record.verificationStatus === 'TEXTBOOK-TOPIC-LEVEL') {
      assert.equal(src.sourceType, 'textbook', `${record.claimId} TEXTBOOK-TOPIC-LEVEL must cite a textbook source`);
    } else if (record.verificationStatus === 'MANUFACTURER-IFU-REQUIRED') {
      assert.equal(record.sourceId, 'manufacturer-ifu-unverified', `${record.claimId} must link manufacturer-ifu-unverified`);
    } else if (record.verificationStatus === 'LOCAL-PROTOCOL-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} must link local-clinic-protocol-unverified`);
    } else if (record.verificationStatus === 'SOURCE-REQUIRED') {
      assert.equal(record.sourceId, 'local-clinic-protocol-unverified', `${record.claimId} SOURCE-REQUIRED must link unverified placeholder source`);
    }

    statusCounts[record.verificationStatus] += 1;
    claimsPerGuide.set(record.guideId, (claimsPerGuide.get(record.guideId) ?? 0) + 1);
  }

  for (let i = 1; i <= 58; i++) {
    const id = `CLM-RAD-${String(i).padStart(2, '0')}`;
    assert.equal(claimById.has(id), true, `Missing claim ID ${id}`);
  }

  for (const guideId of radGuideIds) {
    const expectedCount = guideId === 'rad-bitewing' || guideId === 'rad-protection' ? 9 : 8;
    assert.equal(claimsPerGuide.get(guideId), expectedCount, `Expected ${expectedCount} atomic claim records for ${guideId}`);
  }

  assert.deepEqual(statusCounts, {
    'CLAIM-SUPPORTED': 24,
    'TEXTBOOK-TOPIC-LEVEL': 15,
    'MANUFACTURER-IFU-REQUIRED': 6,
    'LOCAL-PROTOCOL-REQUIRED': 3,
    'SOURCE-RECORD-VERIFIED': 8,
    'SOURCE-REQUIRED': 2,
  });

  // Honest non-escalation checks for uninspected full PDFs / secondary summaries
  for (const id of [
    'CLM-RAD-06',
    'CLM-RAD-08',
    'CLM-RAD-29',
    'CLM-RAD-30',
    'CLM-RAD-36',
    'CLM-RAD-37',
    'CLM-RAD-44',
    'CLM-RAD-45',
  ]) {
    assert.equal(
      claimById.get(id)?.verificationStatus,
      'SOURCE-RECORD-VERIFIED',
      `${id} must remain SOURCE-RECORD-VERIFIED without direct primary PDF inspection`
    );
  }
  assert.equal(claimById.get('CLM-RAD-40')?.verificationStatus, 'SOURCE-REQUIRED');
  assert.equal(claimById.get('CLM-RAD-56')?.verificationStatus, 'SOURCE-REQUIRED');

  // ADA/AAOMR 2026 guideline claims check
  assert.equal(claimById.get('CLM-RAD-57')?.sourceId, 'ada-aaomr-2026-selection');
  assert.equal(claimById.get('CLM-RAD-57')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.equal(claimById.get('CLM-RAD-58')?.sourceId, 'ada-aaomr-2026-selection');
  assert.equal(claimById.get('CLM-RAD-58')?.verificationStatus, 'CLAIM-SUPPORTED');

  // Bibliographic & numeric audit checks
  assert.match(CLINICAL_SOURCES['chiu-2008-psp']?.relevantSection ?? '', /18547836/);
  assert.match(claimById.get('CLM-RAD-35')!.inspectedSectionOrScope, /18547836/);
  assert.match(claimById.get('CLM-RAD-36')!.inspectedSectionOrScope, /18547836/);
  assert.doesNotMatch(JSON.stringify(ORAL_RADIOLOGY_CLAIM_REGISTER), /18715802/);

  assert.equal(claimById.get('CLM-RAD-20')?.verificationStatus, 'CLAIM-SUPPORTED');
  assert.match(claimById.get('CLM-RAD-20')!.exactClaim, /90\.6% accuracy, 99\.5% specificity, and 67\.5% sensitivity/);
  assert.match(claimById.get('CLM-RAD-20')!.exactClaim, />60 years/);
  assert.match(claimById.get('CLM-RAD-54')!.exactClaim, />60 years/);
  assert.doesNotMatch(claimById.get('CLM-RAD-20')!.exactClaim, /≥60/);
  assert.doesNotMatch(claimById.get('CLM-RAD-54')!.exactClaim, /≥60/);

  // Modality scope checks
  assert.equal(claimById.get('CLM-RAD-21')?.sourceId, 'ada-rad');
  assert.doesNotMatch(claimById.get('CLM-RAD-31')!.exactClaim, /trauma/i);
  assert.doesNotMatch(claimById.get('CLM-RAD-55')!.exactClaim, /panoramic/i);
  const panoramicGuide = radGuides.find((g) => g.id === 'rad-panoramic')!;
  assert.equal(
    panoramicGuide.references.some((r) => r.sourceId === 'ec-rp172-2012'),
    false,
    'rad-panoramic must not cite CBCT-only ec-rp172-2012'
  );
});

test('All 8 expanded specialties satisfy 100% domain completeness, bilingual content, valid refs, and needs-clinical-review lock', () => {
  const completedSpecialties: Array<{ specialtyId: ClinicalGuide['specialtyId']; expectedCount: number }> = [
    { specialtyId: 'endodontics', expectedCount: 12 },
    { specialtyId: 'restorative', expectedCount: 11 },
    { specialtyId: 'orthodontics', expectedCount: 7 },
    { specialtyId: 'pediatric', expectedCount: 8 },
    { specialtyId: 'anesthesia', expectedCount: 7 },
    { specialtyId: 'infection-control', expectedCount: 9 },
    { specialtyId: 'dental-materials', expectedCount: 11 },
    { specialtyId: 'general', expectedCount: 7 },
  ];

  const instrumentIds = new Set(DENTAL_INSTRUMENTS.map((i) => i.id));
  const materialIds = new Set(DENTAL_MATERIALS.map((m) => m.id));
  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const nonBilingualArtifactRegex = /[\uAC00-\uD7AF\u3040-\u30FF\u4E00-\u9FFF]/;

  for (const { specialtyId, expectedCount } of completedSpecialties) {
    const guides = CLINICAL_GUIDES.filter((g) => g.specialtyId === specialtyId);
    assert.equal(guides.length, expectedCount, `${specialtyId} expected ${expectedCount} guides`);

    for (const guide of guides) {
      assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);
      assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} must remain needs-clinical-review`);

      const report = evaluateGuideCompleteness(guide);
      assert.equal(report.completenessPercentage, 100, `${guide.id} completeness must be 100%: ${report.summaryIssues.join('; ')}`);
      assert.deepEqual(report.summaryIssues, [], `${guide.id} unexpected summaryIssues`);

      const template = GUIDE_TEMPLATES[guide.guideType];
      const coveredDomains = new Set(guide.contentSections.map((s) => s.domain));
      for (const domain of template.recommendedSectionOrder) {
        assert.equal(coveredDomains.has(domain), true, `${guide.id} missing domain ${domain}`);
      }

      if (template.notApplicableDomains.includes('patientAssessment')) {
        const paStatus = report.domains.find((d) => d.domain === 'patientAssessment')?.status;
        assert.equal(paStatus, 'not-applicable', `${guide.id} (${guide.guideType}) must keep patientAssessment not-applicable`);
        assert.equal(guide.patientFactors, undefined, `${guide.id} (${guide.guideType}) must omit patientFactors`);
        const paSec = guide.contentSections.find((s) => s.domain === 'patientAssessment');
        assert.equal(
          !paSec || paSec.completenessStatus === 'not-applicable',
          true,
          `${guide.id} (${guide.guideType}) must omit patientAssessment section or mark it not-applicable`
        );
      }

      assert.equal(guide.title.fa.trim().length > 0 && guide.title.en.trim().length > 0, true, `${guide.id} bilingual title`);
      for (const sec of guide.contentSections) {
        assert.equal(sec.title.fa.trim().length > 0 && sec.title.en.trim().length > 0, true, `${guide.id}/${sec.id} bilingual title`);
        assert.equal(sec.body.fa.trim().length >= 80, true, `${guide.id}/${sec.id} fa body too short (${sec.body.fa.trim().length})`);
        assert.equal(sec.body.en.trim().length >= 80, true, `${guide.id}/${sec.id} en body too short (${sec.body.en.trim().length})`);
      }

      const serialized = JSON.stringify(guide);
      assert.equal(nonBilingualArtifactRegex.test(serialized), false, `${guide.id} contains non-bilingual script artifact`);

      for (const instId of guide.instrumentRefs ?? []) {
        assert.equal(instrumentIds.has(instId), true, `${guide.id} invalid instrumentRef ${instId}`);
      }
      for (const matId of guide.materialRefs ?? []) {
        assert.equal(materialIds.has(matId), true, `${guide.id} invalid materialRef ${matId}`);
      }

      const checklistSections = guide.checklistSections ?? [];
      assert.equal(checklistSections.length >= 3, true, `${guide.id} should have >= 3 checklist sections`);
      for (const chkSec of checklistSections) {
        assert.equal(chkSec.items.length >= 1, true, `${guide.id}/${chkSec.id} empty checklist section`);
        for (const item of chkSec.items) {
          assert.equal(item.text.fa.trim().length > 0 && item.text.en.trim().length > 0, true, `${guide.id}/${item.id} bilingual text`);
          assert.equal(item.verificationStatus ?? guide.verificationStatus, 'needs-clinical-review', `${guide.id}/${item.id} verificationStatus lock`);
          if (item.instrumentRef) {
            assert.equal(instrumentIds.has(item.instrumentRef), true, `${guide.id}/${item.id} invalid instrumentRef ${item.instrumentRef}`);
          }
          if (item.materialRef) {
            assert.equal(materialIds.has(item.materialRef), true, `${guide.id}/${item.id} invalid materialRef ${item.materialRef}`);
          }
          if (item.sourceRef) {
            assert.equal(sourceIds.has(item.sourceRef), true, `${guide.id}/${item.id} invalid sourceRef ${item.sourceRef}`);
          }
        }
      }

      for (const ref of guide.references) {
        if (ref.sourceId) {
          assert.equal(sourceIds.has(ref.sourceId), true, `${guide.id} invalid reference sourceId ${ref.sourceId}`);
        }
      }
    }
  }
});

test('All 8 new specialty claim registers enforce atomic traceability, verified source bindings, and non-escalation (360 new claims; 617 total)', () => {
  const registers = [
    { name: 'ENDODONTICS_CLAIM_REGISTER', specialtyId: 'endodontics' as const, records: ENDODONTICS_CLAIM_REGISTER, expectedCount: 60 },
    { name: 'RESTORATIVE_CLAIM_REGISTER', specialtyId: 'restorative' as const, records: RESTORATIVE_CLAIM_REGISTER, expectedCount: 55 },
    { name: 'ORTHODONTICS_CLAIM_REGISTER', specialtyId: 'orthodontics' as const, records: ORTHODONTICS_CLAIM_REGISTER, expectedCount: 35 },
    { name: 'PEDIATRIC_CLAIM_REGISTER', specialtyId: 'pediatric' as const, records: PEDIATRIC_CLAIM_REGISTER, expectedCount: 40 },
    { name: 'ANESTHESIA_CLAIM_REGISTER', specialtyId: 'anesthesia' as const, records: ANESTHESIA_CLAIM_REGISTER, expectedCount: 35 },
    { name: 'INFECTION_CONTROL_CLAIM_REGISTER', specialtyId: 'infection-control' as const, records: INFECTION_CONTROL_CLAIM_REGISTER, expectedCount: 45 },
    { name: 'DENTAL_MATERIALS_CLAIM_REGISTER', specialtyId: 'dental-materials' as const, records: DENTAL_MATERIALS_CLAIM_REGISTER, expectedCount: 55 },
    { name: 'GENERAL_DENTISTRY_CLAIM_REGISTER', specialtyId: 'general' as const, records: GENERAL_DENTISTRY_CLAIM_REGISTER, expectedCount: 35 },
  ];

  const sourceIds = new Set(Object.keys(CLINICAL_SOURCES));
  const allowedStatuses = new Set([
    'SOURCE-RECORD-VERIFIED',
    'CLAIM-SUPPORTED',
    'TEXTBOOK-TOPIC-LEVEL',
    'MANUFACTURER-IFU-REQUIRED',
    'LOCAL-PROTOCOL-REQUIRED',
    'SOURCE-REQUIRED',
  ]);
  const allowedScopes = new Set([
    'abstract',
    'official-guideline',
    'textbook-topic',
    'manufacturer-ifu',
    'local-protocol',
    'source-required',
  ]);

  let totalNewClaims = 0;

  for (const reg of registers) {
    assert.equal(reg.records.length, reg.expectedCount, `${reg.name} expected ${reg.expectedCount} claims`);
    totalNewClaims += reg.records.length;

    const specialtyGuides = CLINICAL_GUIDES.filter((g) => g.specialtyId === reg.specialtyId);
    const guideIds = new Set(specialtyGuides.map((g) => g.id));
    const seenClaimIds = new Set<string>();
    const perGuide = new Map<string, number>();

    for (const rec of reg.records) {
      assert.equal(seenClaimIds.has(rec.claimId), false, `${reg.name} duplicate claimId ${rec.claimId}`);
      seenClaimIds.add(rec.claimId);

      assert.equal(guideIds.has(rec.guideId), true, `${reg.name}/${rec.claimId} unknown guideId ${rec.guideId}`);
      assert.equal(sourceIds.has(rec.sourceId), true, `${reg.name}/${rec.claimId} unknown sourceId ${rec.sourceId}`);
      assert.equal(allowedStatuses.has(rec.verificationStatus), true, `${reg.name}/${rec.claimId} invalid verificationStatus`);
      assert.equal(allowedScopes.has(rec.evidenceScope), true, `${reg.name}/${rec.claimId} invalid evidenceScope`);
      assert.equal(rec.exactClaim.trim().length > 20, true, `${reg.name}/${rec.claimId} empty exactClaim`);
      assert.equal(rec.evidenceSummary.trim().length > 10, true, `${reg.name}/${rec.claimId} empty evidenceSummary`);
      assert.equal(rec.remainingUncertainty.trim().length > 10, true, `${reg.name}/${rec.claimId} empty remainingUncertainty`);

      const src = CLINICAL_SOURCES[rec.sourceId];
      if (rec.verificationStatus === 'CLAIM-SUPPORTED') {
        assert.equal(
          src.verified && (src.sourceType === 'peer-reviewed' || src.sourceType === 'organization'),
          true,
          `${reg.name}/${rec.claimId} CLAIM-SUPPORTED must cite verified peer-reviewed or organization source`
        );
      } else if (rec.verificationStatus === 'SOURCE-RECORD-VERIFIED') {
        assert.equal(src.verified, true, `${reg.name}/${rec.claimId} SOURCE-RECORD-VERIFIED must cite verified source`);
      } else if (rec.verificationStatus === 'TEXTBOOK-TOPIC-LEVEL') {
        assert.equal(src.sourceType, 'textbook', `${reg.name}/${rec.claimId} TEXTBOOK-TOPIC-LEVEL must cite textbook`);
      } else if (rec.verificationStatus === 'MANUFACTURER-IFU-REQUIRED') {
        assert.equal(rec.sourceId, 'manufacturer-ifu-unverified', `${reg.name}/${rec.claimId} must link manufacturer-ifu-unverified`);
      } else if (rec.verificationStatus === 'LOCAL-PROTOCOL-REQUIRED' || rec.verificationStatus === 'SOURCE-REQUIRED') {
        assert.equal(rec.sourceId, 'local-clinic-protocol-unverified', `${reg.name}/${rec.claimId} must link local-clinic-protocol-unverified`);
      }

      perGuide.set(rec.guideId, (perGuide.get(rec.guideId) ?? 0) + 1);
    }

    for (const guideId of guideIds) {
      assert.equal(perGuide.get(guideId), 5, `${reg.name} expected 5 claim records for ${guideId}`);
    }
  }

  assert.equal(totalNewClaims, 360);
  const grandTotalClaims =
    PROSTHODONTICS_CLAIM_REGISTER.length +
    ORAL_SURGERY_CLAIM_REGISTER.length +
    PERIODONTICS_CLAIM_REGISTER.length +
    ORAL_RADIOLOGY_CLAIM_REGISTER.length +
    totalNewClaims;
  assert.equal(grandTotalClaims, 617);
});

test('Cross-specialty library preserves 12 specialties / 107 guides and enforces global safety & 2026 policy rules', () => {
  assert.equal(SPECIALTIES.length, 12);
  assert.equal(SUBCATEGORIES.length, 107);
  assert.equal(CLINICAL_GUIDES.length, 107);

  for (const guide of CLINICAL_GUIDES) {
    assert.equal(guide.reviewStatus, 'needs-clinical-review', `${guide.id} reviewStatus lock`);
    assert.equal(guide.verificationStatus, 'needs-clinical-review', `${guide.id} verificationStatus lock`);

    const serialized = JSON.stringify(guide);
    assert.equal(/0\.3\s*mg|۰\.۳\s*میلی[‌ ]?گرم/i.test(serialized), false, `${guide.id} must not hardcode 0.3 mg epinephrine`);
    assert.equal(/121\s*°\s*C|134\s*°\s*C|15\s*min\b/i.test(serialized), false, `${guide.id} must not hardcode autoclave cycle temperatures/times`);
    assert.equal(/0\.25[–-]0\.4\s*mL/i.test(serialized), false, `${guide.id} must not include unverified 0.25-0.4 mL varnish volume`);
  }

  const radProtection = CLINICAL_GUIDES.find((g) => g.id === 'rad-protection')!;
  const radBitewing = CLINICAL_GUIDES.find((g) => g.id === 'rad-bitewing')!;
  const genExam = CLINICAL_GUIDES.find((g) => g.id === 'gen-initial-exam-guide')!;

  assert.equal(radProtection.references.some((r) => r.sourceId === 'ada-aaomr-2026-selection'), true);
  assert.equal(radBitewing.references.some((r) => r.sourceId === 'ada-aaomr-2026-selection'), true);
  assert.equal(genExam.references.some((r) => r.sourceId === 'ada-2017-opmd'), true);
  assert.equal(genExam.references.some((r) => r.sourceId === 'ada-aaomr-2026-selection'), true);
});








