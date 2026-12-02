import { resolveClinicalReferences } from '../sources';
import { GUIDE_TEMPLATES } from '../templates';
import {
  ChecklistItem,
  ChecklistSection,
  ClinicalGuide,
  ClinicalReference,
  CompletenessDomain,
  DifficultyLevel,
  GuideContentSection,
  GuideTemplateType,
  LocalizedText,
  SpecialtyId,
} from '../../types/clinical';

export type SeedReviewStatus = 'draft' | 'source-required' | 'needs-clinical-review';

export interface GuideSeedInput {
  id: string;
  specialtyId: SpecialtyId;
  subcategoryId: string;
  guideType?: GuideTemplateType;
  title: LocalizedText;
  englishTerminology: string;
  summary?: LocalizedText;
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
  contentSections?: GuideContentSection[];
  preparationChecklist?: ChecklistItem[];
  procedureChecklist?: ChecklistItem[];
  checklistSections?: ChecklistSection[];
  qualityControl?: LocalizedText[];
  troubleshooting?: LocalizedText[];
  documentation?: LocalizedText[];
  warnings?: LocalizedText[];
  safetyNotes: LocalizedText[];
  commonMistakes: LocalizedText[];
  contraindications?: LocalizedText[];
  patientFactors?: LocalizedText[];
  sourceIds?: string[];
  references?: ClinicalReference[];
  lastUpdated?: string;
  lastReviewedDate?: string;
  reviewStatus?: SeedReviewStatus;
  tags: string[];
}

function dedupeLocalized(items: LocalizedText[]): LocalizedText[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = `${item.fa.trim()}||${item.en.trim()}`;
    if (!item.fa.trim() || !item.en.trim() || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildDomainSection(
  id: string,
  domain: CompletenessDomain,
  input: GuideSeedInput,
  guideType: GuideTemplateType,
  sourceIds: string[]
): GuideContentSection | null {
  const template = GUIDE_TEMPLATES[guideType];
  if (template.notApplicableDomains.includes(domain)) {
    return null;
  }

  switch (domain) {
    case 'overview':
      return {
        id: `${id}-sec-overview`,
        domain: 'overview',
        title: { fa: 'مرور کلی و هدف بالینی', en: 'Clinical Overview & Purpose' },
        body: input.summary ?? input.description,
        clinicalNote: input.purpose,
        sourceIds,
      };
    case 'indications':
      if (!input.indications || input.indications.length === 0) return null;
      return {
        id: `${id}-sec-indications`,
        domain: 'indications',
        title: { fa: 'اندیکاسیون‌ها و موارد کاربرد', en: 'Indications & Clinical Applications' },
        body: {
          fa: 'موارد بالینی زیر جهت انتخاب صحیح این راهنما و ارزیابی تناسب آن با شرایط بیمار کاربرد دارند.',
          en: 'Use the following clinical criteria to confirm appropriateness before initiating care.',
        },
        bullets: input.indications,
        sourceIds,
      };
    case 'contraindicationsOrLimitations':
      if (!input.contraindications || input.contraindications.length === 0) return null;
      return {
        id: `${id}-sec-contraindications`,
        domain: 'contraindicationsOrLimitations',
        title: { fa: 'کنتراندیکاسیون‌ها و محدودیت‌ها', en: 'Contraindications & Limitations' },
        body: {
          fa: 'پیش از آغاز اقدام بالینی، محدودیت‌های سیستمیک، موضعی یا فنی زیر را بررسی کنید.',
          en: 'Screen for the following systemic, local, or material limitations prior to proceeding.',
        },
        bullets: input.contraindications,
        sourceIds,
      };
    case 'patientAssessment':
      if (!input.patientFactors || input.patientFactors.length === 0) return null;
      return {
        id: `${id}-sec-patient-assessment`,
        domain: 'patientAssessment',
        title: { fa: 'ارزیابی بیمار و عوامل فردی', en: 'Patient Assessment & Individual Factors' },
        body: {
          fa: 'نکات اختصاصی بیمار که بر ایمنی، بی‌حسی، تحمل درمان یا پیش‌آگهی تاثیر می‌گذارند.',
          en: 'Patient-specific diagnostic, medical, and anatomic considerations guiding care delivery.',
        },
        bullets: input.patientFactors,
        sourceIds,
      };
    case 'equipmentPreparation':
      if (!input.equipmentPreparation || input.equipmentPreparation.length === 0) return null;
      return {
        id: `${id}-sec-equipment-prep`,
        domain: 'equipmentPreparation',
        title: { fa: 'آماده‌سازی تجهیزات و محیط کار', en: 'Equipment & Operatory Preparation' },
        body: {
          fa: 'کنترل سلامت دستگاه‌ها، تنظیمات ایمنی، استریلیزاسیون و آمادگی میز کار پیش از شروع.',
          en: 'Pre-procedural calibration, sterility verification, and chairside operatory setup.',
        },
        bullets: input.equipmentPreparation,
        sourceIds,
      };
    case 'procedureOrWorkflow':
      return {
        id: `${id}-sec-workflow`,
        domain: 'procedureOrWorkflow',
        title: { fa: 'روند اجرا و نکات کلیدی جریان کار', en: 'Procedural Workflow & Key Steps' },
        body: {
          fa: 'مراحل ساختاریافته اجرایی و نکات فنی کلیدی در چک‌لیست تعاملی زیر نیز قابل تیک‌زدن هستند.',
          en: 'Structured clinical sequence with detailed checkpoints also tracked in the interactive checklist below.',
        },
        bullets: (input.procedureChecklist ?? []).map((item) => item.text),
        sourceIds,
      };
    case 'qualityControl':
      if (!input.qualityControl || input.qualityControl.length === 0) return null;
      return {
        id: `${id}-sec-quality-control`,
        domain: 'qualityControl',
        title: { fa: 'کنترل کیفیت و معیارهای ارزیابی', en: 'Quality Control & Acceptance Criteria' },
        body: {
          fa: 'شاخص‌های عینی که پیش از پایان کار باید تایید شوند تا دوام و ایمنی درمان تضمین گردد.',
          en: 'Objective checkpoints to verify accuracy, seal, function, and readiness before completion.',
        },
        bullets: input.qualityControl,
        sourceIds,
      };
    case 'commonErrors':
      if (!input.commonMistakes || input.commonMistakes.length === 0) return null;
      return {
        id: `${id}-sec-common-errors`,
        domain: 'commonErrors',
        title: { fa: 'خطاهای رایج و پیشگیری', en: 'Common Errors & Prevention' },
        body: {
          fa: 'مرور خطاهای متداول بالینی جهت کاهش ریسک آسیب بافتی یا شکست درمان.',
          en: 'Frequent pitfalls during execution and key preventive precautions.',
        },
        bullets: input.commonMistakes,
        sourceIds,
      };
    case 'troubleshooting':
      if (!input.troubleshooting || input.troubleshooting.length === 0) return null;
      return {
        id: `${id}-sec-troubleshooting`,
        domain: 'troubleshooting',
        title: { fa: 'عیب‌یابی و مداخلات اصلاحی', en: 'Troubleshooting & Corrective Actions' },
        body: {
          fa: 'راهکارهای عملی هنگام بروز مشکل فنی، ناهماهنگی حاشیه‌ای یا محدودیت بالینی حین کار.',
          en: 'Targeted corrective steps if technical obstacles or intraoperative deviations arise.',
        },
        bullets: input.troubleshooting,
        sourceIds,
      };
    case 'safetyConsiderations': {
      const combinedSafety = dedupeLocalized([
        ...(input.warnings ?? []),
        ...input.safetyNotes,
      ]);
      if (combinedSafety.length === 0) return null;
      return {
        id: `${id}-sec-safety`,
        domain: 'safetyConsiderations',
        title: { fa: 'ملاحظات ایمنی و هشدارهای بالینی', en: 'Safety Considerations & Clinical Warnings' },
        body: {
          fa: 'رعایت اصول حفاظت از بیمار، تیم درمان و بررسی بروشور رسمی (IFU/SDS) الزامی است.',
          en: 'Essential patient and operator protection rules, including IFU and SDS verification.',
        },
        bullets: combinedSafety,
        sourceIds,
      };
    }
    case 'documentation':
      if (!input.documentation || input.documentation.length === 0) return null;
      return {
        id: `${id}-sec-documentation`,
        domain: 'documentation',
        title: { fa: 'مستندسازی پرونده و توصیه‌های پایانی', en: 'Clinical Documentation & Follow-Up' },
        body: {
          fa: 'اقلام ضروری برای ثبت دقیق در پرونده بیمار، لاگ کنترل عفونت یا تحویل به لابراتوار.',
          en: 'Mandatory records for patient chart, traceability logs, and post-visit care.',
        },
        bullets: input.documentation,
        sourceIds,
      };
    default:
      return null;
  }
}

function buildTemplateChecklistSections(
  input: GuideSeedInput,
  guideType: GuideTemplateType,
  reviewStatus: SeedReviewStatus
): ChecklistSection[] {
  const template = GUIDE_TEMPLATES[guideType];
  const blueprints = template.checklistSectionBlueprints;
  const prepItems = input.preparationChecklist ?? [];
  const equipmentItems: ChecklistItem[] = (input.equipmentPreparation ?? []).map((eq, idx) => ({
    id: `${input.id}-eq-${idx + 1}`,
    text: eq,
    verificationStatus: reviewStatus,
  }));
  const instrumentItems: ChecklistItem[] =
    guideType === 'anatomy'
      ? []
      : input.requiredInstruments.map((inst, idx) => ({
          id: `${input.id}-inst-chk-${idx + 1}`,
          text: inst,
          instrumentRef: input.instrumentRefs?.[idx] ?? input.instrumentRefs?.[0],
          verificationStatus: reviewStatus,
        }));
  const materialItems: ChecklistItem[] =
    guideType === 'anatomy'
      ? []
      : input.materials.map((mat, idx) => ({
          id: `${input.id}-mat-chk-${idx + 1}`,
          text: mat,
          materialRef: input.materialRefs?.[idx] ?? input.materialRefs?.[0],
          verificationStatus: reviewStatus,
        }));
  const qcItems: ChecklistItem[] = (input.qualityControl ?? []).map((qc, idx) => ({
    id: `${input.id}-qc-${idx + 1}`,
    text: qc,
    critical: idx === 0,
    verificationStatus: reviewStatus,
  }));
  const docItems: ChecklistItem[] = (input.documentation ?? []).map((doc, idx) => ({
    id: `${input.id}-doc-${idx + 1}`,
    text: doc,
    critical: idx === 0,
    verificationStatus: reviewStatus,
  }));

  const procItems = (input.procedureChecklist ?? []).map((item) => ({
    ...item,
    verificationStatus: item.verificationStatus ?? reviewStatus,
  }));

  if (blueprints.length === 4) {
    const [b1, b2, b3, b4] = blueprints;
    const sec1Items: ChecklistItem[] = [
      ...prepItems.map((item) => ({
        ...item,
        verificationStatus: item.verificationStatus ?? reviewStatus,
      })),
    ];
    if (sec1Items.length === 0 && input.patientFactors?.length) {
      input.patientFactors.forEach((factor, idx) => {
        sec1Items.push({
          id: `${input.id}-pf-${idx + 1}`,
          text: factor,
          critical: idx === 0,
          verificationStatus: reviewStatus,
        });
      });
    }
    if (sec1Items.length === 0 && input.indications?.length) {
      sec1Items.push({
        id: `${input.id}-ind-1`,
        text: input.indications[0],
        critical: true,
        verificationStatus: reviewStatus,
      });
    }

    const sec2Items: ChecklistItem[] = [
      ...equipmentItems,
      ...instrumentItems,
      ...materialItems,
    ];

    const sec4Items: ChecklistItem[] = [
      ...qcItems,
      ...docItems,
    ];

    const result: ChecklistSection[] = [];
    if (sec1Items.length > 0) {
      result.push({
        id: `${input.id}-sec-${b1.key}`,
        title: b1.title,
        items: sec1Items,
      });
    }
    if (sec2Items.length > 0) {
      result.push({
        id: `${input.id}-sec-${b2.key}`,
        title: b2.title,
        items: sec2Items,
      });
    }
    result.push({
      id: `${input.id}-sec-procedure`,
      title: b3.title,
      items: procItems,
    });
    if (sec4Items.length > 0) {
      result.push({
        id: `${input.id}-sec-${b4.key}`,
        title: b4.title,
        items: sec4Items,
      });
    }
    return result;
  }

  // 3-section templates (instrument, equipment, infection-control, emergency, anatomy)
  const [b1, b2, b3] = blueprints;
  const sec1Items: ChecklistItem[] = [
    ...prepItems.map((item) => ({
      ...item,
      verificationStatus: item.verificationStatus ?? reviewStatus,
    })),
    ...equipmentItems,
    ...instrumentItems,
    ...materialItems,
  ];
  const sec3Items: ChecklistItem[] = [
    ...qcItems,
    ...docItems,
  ];

  const result: ChecklistSection[] = [];
  if (sec1Items.length > 0) {
    result.push({
      id: `${input.id}-sec-${b1.key}`,
      title: b1.title,
      items: sec1Items,
    });
  }
  result.push({
    id: `${input.id}-sec-procedure`,
    title: b2.title,
    items: procItems,
  });
  if (sec3Items.length > 0) {
    result.push({
      id: `${input.id}-sec-${b3.key}`,
      title: b3.title,
      items: sec3Items,
    });
  }
  return result;
}

export function buildGuide(input: GuideSeedInput): ClinicalGuide {
  const guideType: GuideTemplateType = input.guideType ?? 'procedure';
  const sourceIds = input.sourceIds ?? [];
  const resolvedFromIds = resolveClinicalReferences(sourceIds);

  const inlineRefs = (input.references ?? [])
    .filter((ref) => !resolvedFromIds.some((r) => r.title === ref.title))
    .map((ref) => ({
      ...ref,
      verified: ref.verified ?? (ref.sourceType !== 'unverified' && ref.sourceType !== 'manufacturer-ifu'),
    }));

  const references: ClinicalReference[] = [...resolvedFromIds, ...inlineRefs];
  const hasVerifiedRef = references.some((ref) => ref.verified !== false);

  const reviewStatus: SeedReviewStatus =
    input.reviewStatus ?? (hasVerifiedRef ? 'needs-clinical-review' : 'source-required');

  const preparationChecklist: ChecklistItem[] = (input.preparationChecklist ?? []).map((item) => ({
    ...item,
    verificationStatus: item.verificationStatus ?? reviewStatus,
  }));

  const procedureChecklist: ChecklistItem[] = (input.procedureChecklist ?? []).map((item) => ({
    ...item,
    verificationStatus: item.verificationStatus ?? reviewStatus,
  }));

  const warnings = input.warnings && input.warnings.length > 0 ? input.warnings : input.safetyNotes;

  const customSections = input.contentSections ?? [];
  const coveredDomains = new Set(customSections.map((sec) => sec.domain));
  const synthesizedSections: GuideContentSection[] = [...customSections];

  for (const domain of GUIDE_TEMPLATES[guideType].recommendedSectionOrder) {
    if (coveredDomains.has(domain)) continue;
    const built = buildDomainSection(input.id, domain, input, guideType, sourceIds);
    if (built) {
      synthesizedSections.push(built);
      coveredDomains.add(domain);
    }
  }

  const checklistSections =
    input.checklistSections ?? buildTemplateChecklistSections(input, guideType, reviewStatus);

  return {
    id: input.id,
    specialtyId: input.specialtyId,
    subcategoryId: input.subcategoryId,
    guideType,
    title: input.title,
    englishTerminology: input.englishTerminology,
    summary: input.summary ?? input.description,
    description: input.description,
    purpose: input.purpose,
    difficulty: input.difficulty,
    estimatedMinutes: input.estimatedMinutes,
    icon: input.icon,
    indications: input.indications,
    requiredInstruments: input.requiredInstruments,
    materials: input.materials,
    instrumentRefs: input.instrumentRefs,
    materialRefs: input.materialRefs,
    equipmentPreparation: input.equipmentPreparation,
    contentSections: synthesizedSections,
    preparationChecklist,
    procedureChecklist,
    checklistSections,
    qualityControl: input.qualityControl,
    troubleshooting: input.troubleshooting,
    documentation: input.documentation,
    warnings,
    safetyNotes: input.safetyNotes,
    commonMistakes: input.commonMistakes,
    contraindications: input.contraindications,
    patientFactors: input.patientFactors,
    references,
    lastUpdated: input.lastUpdated ?? '2026-11-27',
    lastReviewedDate: input.lastReviewedDate,
    reviewStatus,
    verificationStatus: reviewStatus,
    tags: input.tags,
  };
}
