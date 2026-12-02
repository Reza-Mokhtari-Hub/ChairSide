export type Language = 'fa' | 'en';
export type ThemeMode = 'light' | 'dark';
export type FontScale = 'sm' | 'md' | 'lg';

export type ContentReviewStatus =
  | 'draft'
  | 'source-required'
  | 'needs-clinical-review'
  | 'clinically-reviewed'
  | 'published';

export type VerificationStatus = ContentReviewStatus;

export type GuideTemplateType =
  | 'procedure'
  | 'material'
  | 'instrument'
  | 'equipment'
  | 'infection-control'
  | 'emergency'
  | 'anatomy';

export type CompletenessDomain =
  | 'overview'
  | 'purpose'
  | 'indications'
  | 'contraindicationsOrLimitations'
  | 'patientAssessment'
  | 'requiredInstruments'
  | 'requiredMaterials'
  | 'equipmentPreparation'
  | 'procedureOrWorkflow'
  | 'qualityControl'
  | 'commonErrors'
  | 'troubleshooting'
  | 'safetyConsiderations'
  | 'documentation'
  | 'references';

export type SectionCompletenessStatus =
  | 'complete'
  | 'incomplete'
  | 'not-applicable'
  | 'requires-clinical-review'
  | 'requires-source-verification';

export type SourceType =
  | 'organization'
  | 'peer-reviewed'
  | 'university'
  | 'manufacturer-ifu'
  | 'textbook'
  | 'unverified';

export interface ClinicalSource {
  id: string;
  title: string;
  authorOrOrganization: string;
  publicationYear: string;
  sourceType: SourceType;
  doiOrUrl?: string;
  relevantSection?: string;
  dateReviewed?: string;
  verified: boolean;
}

export type NavRoute =
  | 'home'
  | 'guides'
  | 'checklists'
  | 'materials'
  | 'instruments'
  | 'quick-cards'
  | 'timers'
  | 'workspace'
  | 'favorites'
  | 'notes'
  | 'settings'
  | 'info';

export type StorageErrorCode =
  | 'unsupported'
  | 'init-failed'
  | 'upgrade-failed'
  | 'upgrade-blocked'
  | 'quota-exceeded'
  | 'transaction-aborted'
  | 'write-failed';

export interface StorageErrorEvent {
  code: StorageErrorCode;
  detail?: string;
  timestamp: string;
}

export type SpecialtyId =
  | 'endodontics'
  | 'restorative'
  | 'prosthodontics'
  | 'periodontics'
  | 'oral-surgery'
  | 'pediatric'
  | 'orthodontics'
  | 'radiology'
  | 'anesthesia'
  | 'infection-control'
  | 'dental-materials'
  | 'general';

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface Specialty {
  id: SpecialtyId;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  accentClass: string;
  badgeTextClass: string;
}

export interface Subcategory {
  id: string;
  specialtyId: SpecialtyId;
  title: LocalizedText;
}

export interface ChecklistItem {
  id: string;
  text: LocalizedText;
  detail?: LocalizedText;
  warning?: LocalizedText;
  instrumentRef?: string;
  materialRef?: string;
  educationalNote?: LocalizedText;
  sourceRef?: string;
  verificationStatus?: ContentReviewStatus;
  critical?: boolean;
  isEditablePlaceholder?: boolean;
}

export interface ChecklistSection {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  items: ChecklistItem[];
}

export interface ClinicalReference {
  sourceId?: string;
  title: string;
  source: string;
  authorOrOrganization?: string;
  year?: string;
  sourceType?: SourceType;
  doiOrUrl?: string;
  relevantSection?: string;
  dateReviewed?: string;
  verified?: boolean;
}

export interface GuideContentSection {
  id: string;
  domain: CompletenessDomain;
  title: LocalizedText;
  body: LocalizedText;
  bullets?: LocalizedText[];
  clinicalNote?: LocalizedText;
  completenessStatus?: SectionCompletenessStatus;
  sourceIds?: string[];
}

export interface GuideCompletenessItem {
  domain: CompletenessDomain;
  status: SectionCompletenessStatus;
  hasMeaningfulContent: boolean;
  issues: string[];
}

export interface GuideCompletenessReport {
  guideId: string;
  guideType: GuideTemplateType;
  domains: GuideCompletenessItem[];
  applicableCount: number;
  completeCount: number;
  incompleteCount: number;
  notApplicableCount: number;
  requiresClinicalReviewCount: number;
  requiresSourceVerificationCount: number;
  completenessPercentage: number;
  isContentComplete: boolean;
  summaryIssues: string[];
}

export interface ClinicalGuide {
  id: string;
  specialtyId: SpecialtyId;
  subcategoryId: string;
  guideType: GuideTemplateType;
  title: LocalizedText;
  englishTerminology: string;
  summary: LocalizedText;
  description: LocalizedText;
  purpose: LocalizedText;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  icon: string;
  indications?: LocalizedText[];
  requiredInstruments: LocalizedText[];
  materials: LocalizedText[];
  instrumentRefs?: string[];
  materialRefs?: string[];
  equipmentPreparation?: LocalizedText[];
  contentSections: GuideContentSection[];
  preparationChecklist: ChecklistItem[];
  procedureChecklist: ChecklistItem[];
  checklistSections?: ChecklistSection[];
  qualityControl?: LocalizedText[];
  troubleshooting?: LocalizedText[];
  documentation?: LocalizedText[];
  warnings: LocalizedText[];
  safetyNotes: LocalizedText[];
  commonMistakes: LocalizedText[];
  contraindications?: LocalizedText[];
  patientFactors?: LocalizedText[];
  references: ClinicalReference[];
  lastUpdated: string;
  lastReviewedDate?: string;
  reviewStatus: ContentReviewStatus;
  verificationStatus: VerificationStatus;
  tags: string[];
}

export interface StandaloneChecklist {
  id: string;
  specialtyId: SpecialtyId;
  title: LocalizedText;
  description: LocalizedText;
  estimatedMinutes: number;
  items: ChecklistItem[];
}

export interface CustomChecklistItem {
  id: string;
  text: string;
  description?: string;
  critical?: boolean;
}

export interface CustomChecklistSection {
  id: string;
  title: string;
  items: CustomChecklistItem[];
}

export interface CustomChecklist {
  id: string;
  title: string;
  description: string;
  specialtyId: SpecialtyId;
  sections: CustomChecklistSection[];
  createdAt: string;
  updatedAt: string;
}

export interface DentalMaterial {
  id: string;
  name: LocalizedText;
  englishName: string;
  category:
    | 'restorative'
    | 'endodontic'
    | 'impression'
    | 'cement'
    | 'preventive'
    | 'adhesive';
  composition: LocalizedText;
  indications: LocalizedText;
  commonApplications: LocalizedText;
  advantages: LocalizedText[];
  limitations: LocalizedText[];
  settingTime: LocalizedText;
  handlingNotes: LocalizedText;
  storageRequirements: LocalizedText;
  manufacturerReference: LocalizedText;
  productDocumentation: LocalizedText;
}

export type InstrumentImageKey =
  | 'dg16'
  | 'curette'
  | 'probe'
  | 'periotome'
  | 'matrix-ring'
  | 'mirror-pliers'
  | 'endo-files'
  | 'rubber-dam-forceps'
  | 'composite-instrument'
  | 'elevator-forceps'
  | 'cord-crown'
  | 'ortho-tweezers';

export interface DentalInstrument {
  id: string;
  name: LocalizedText;
  englishName: string;
  category:
    | 'diagnostic'
    | 'endodontic'
    | 'surgical'
    | 'restorative'
    | 'periodontal'
    | 'prosthodontic'
    | 'orthodontic';
  specialtyId: SpecialtyId;
  relatedSpecialties?: SpecialtyId[];
  primaryUse: LocalizedText;
  usageNotes: LocalizedText;
  sterilization: LocalizedText;
  clinicalTip: LocalizedText;
  associatedMaterials: string[];
  imageKey: InstrumentImageKey;
  tags: string[];
}

export type NoteTargetType = 'general' | 'guide' | 'specialty' | 'material' | 'instrument';

export interface StandaloneNote {
  id: string;
  title: string;
  content: string;
  targetType?: NoteTargetType;
  specialtyId?: SpecialtyId;
  guideId?: string;
  materialId?: string;
  instrumentId?: string;
  pinned?: boolean;
  updatedAt: string;
}

export type ReferenceEntityType =
  | 'guide'
  | 'checklist'
  | 'custom-checklist'
  | 'material'
  | 'instrument'
  | 'quick-card';

export interface RecentReferenceItem {
  type: ReferenceEntityType;
  id: string;
  accessedAt: string;
}

export interface MaterialAccessCountsMap {
  [materialId: string]: number;
}

export type TimerMode = 'countdown' | 'stopwatch';

export interface TimerInstance {
  id: string;
  label: string;
  mode: TimerMode;
  durationMs: number;
  accumulatedMs: number;
  startedAtMs: number | null;
  soundEnabled: boolean;
  notifiedDone: boolean;
}

export interface TimerPreset {
  id: string;
  label: LocalizedText;
  durationSec: number;
  note: LocalizedText;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  fontScale: FontScale;
  offlineAutoCache: boolean;
  showEnglishTerminology: boolean;
  compactChecklistMode?: boolean;
}

export interface ChecklistProgressMap {
  [targetId: string]: string[];
}

export interface ChecklistSession {
  id: string;
  targetId: string;
  targetTitle: LocalizedText;
  startedAt: string;
  completedAt?: string;
  status: 'active' | 'completed';
  completedCount: number;
  totalCount: number;
  percentage: number;
}

export interface ChecklistSessionsMap {
  [targetId: string]: ChecklistSession[];
}

export interface GuideNotesMap {
  [guideId: string]: string;
}

export interface CustomGuideStepsMap {
  [guideId: string]: {
    [itemId: string]: string;
  };
}

export interface GuideReviewStatusMap {
  [guideId: string]: VerificationStatus;
}

export interface BackupPayload {
  version: number;
  exportedAt: string;
  settings: AppSettings;
  favorites: string[];
  favoriteChecklists?: string[];
  favoriteMaterials?: string[];
  favoriteInstruments?: string[];
  pinnedGuides?: string[];
  recentGuides: string[];
  recentChecklists: string[];
  recentReferences?: RecentReferenceItem[];
  materialAccessCounts?: MaterialAccessCountsMap;
  searchHistory?: string[];
  checklistProgress: ChecklistProgressMap;
  checklistSessions?: ChecklistSessionsMap;
  customChecklists?: CustomChecklist[];
  guideNotes: GuideNotesMap;
  pinnedGuideNotes?: string[];
  standaloneNotes: StandaloneNote[];
  customGuideSteps?: CustomGuideStepsMap;
  guideReviewStatuses?: GuideReviewStatusMap;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}
