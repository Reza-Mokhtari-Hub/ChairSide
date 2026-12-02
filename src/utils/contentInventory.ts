import {
  ClinicalGuide,
  LocalizedText,
  Specialty,
  SpecialtyId,
  Subcategory,
} from '../types/clinical';
import { evaluateGuideCompleteness, isGenericOrPlaceholderText } from './contentValidation';
import { normalizeSearchText } from './searchEngine';

export interface GuideInventoryIssue {
  guideId: string;
  title: LocalizedText;
  completenessPercentage: number;
  incompleteDomains: number;
  hasPlaceholders: boolean;
  missingInstrumentRefs: boolean;
  missingMaterialRefs: boolean;
  missingSafetyInfo: boolean;
  missingOrUnverifiedRefs: boolean;
}

export interface DuplicateGuideFinding {
  reason: 'same-subcategory' | 'similar-title';
  guideIds: string[];
  label: string;
}

export interface SpecialtyContentInventory {
  specialtyId: SpecialtyId;
  specialtyTitle: LocalizedText;
  totalSubcategories: number;
  totalGuides: number;
  uncoveredSubcategories: Subcategory[];
  recommendedMissingTopics: LocalizedText[];
  incompleteGuides: GuideInventoryIssue[];
  duplicateFindings: DuplicateGuideFinding[];
  genericGuides: string[];
  missingInstrumentRefsGuides: string[];
  missingMaterialRefsGuides: string[];
  missingSafetyGuides: string[];
  missingReferencesGuides: string[];
  averageCompleteness: number;
}

export interface ContentInventoryReport {
  generatedAt: string;
  totalGuides: number;
  totalSpecialties: number;
  totalSubcategories: number;
  overallAverageCompleteness: number;
  fullyPopulatedGuidesCount: number;
  guidesNeedingExpansionCount: number;
  specialties: SpecialtyContentInventory[];
}

const RECOMMENDED_EXPANSION_TOPICS: Partial<Record<SpecialtyId, LocalizedText[]>> = {
  endodontics: [
    {
      fa: 'بازدرمانی غیرجراحی ریشه (Retreatment & GP Removal)',
      en: 'Nonsurgical Endodontic Retreatment',
    },
    {
      fa: 'مدیریت تروماهای دندانی و آوولشن (طبق راهنمای IADT)',
      en: 'Dental Trauma & Avulsion Emergency Management',
    },
  ],
  restorative: [
    {
      fa: 'ملاحظات ترمیم کلاس V و ضایعات سرویکال غیرپوسیدگی (NCCL)',
      en: 'Class V & Non-Carious Cervical Lesion Restoration',
    },
  ],
  prosthodontics: [
    {
      fa: 'پست و کور داخل کانالی (Fiber Post & Core Buildup)',
      en: 'Fiber Post & Core Buildup Preparation',
    },
    {
      fa: 'انتخاب و ثبت رنگ دندان (Shade Matching Protocol)',
      en: 'Clinical Shade Matching Protocol',
    },
  ],
  periodontics: [
    {
      fa: 'تشخیص و پایش بیماری‌های پری‌ایمپلنت (Mucositis & Peri-implantitis)',
      en: 'Peri-Implant Mucositis & Peri-Implantitis Screening',
    },
  ],
  'oral-surgery': [
    {
      fa: 'مدیریت حفره خشک (Alveolar Osteitis) و خونریزی پس از کشیدن',
      en: 'Alveolar Osteitis & Post-Extraction Hemorrhage Management',
    },
  ],
  pediatric: [
    {
      fa: 'نگهدارنده‌های فضا در دندانپزشکی کودکان (Space Maintainers)',
      en: 'Pediatric Space Maintainer Selection & Fit',
    },
  ],
  orthodontics: [
    {
      fa: 'برداشت براکت (Debonding) و پاکسازی ایمن رزین باقیمانده',
      en: 'Bracket Debonding & Enamel Adhesive Cleanup',
    },
  ],
  radiology: [
    {
      fa: 'خطاهای رایج پردازش دیجیتال (PSP Plate & Sensor Care)',
      en: 'Digital Sensor & PSP Plate Handling Errors',
    },
  ],
  anesthesia: [
    {
      fa: 'بلاک‌های فک بالا (PSA, MSA, ASA & Infraorbital)',
      en: 'Maxillary Nerve Blocks (PSA / ASA / Infraorbital)',
    },
  ],
  'infection-control': [
    {
      fa: 'پروتکل مواجهه شغلی با نیدل‌استیک و ترشحات خونی',
      en: 'Occupational Needlestick & Exposure Management',
    },
  ],
  'dental-materials': [
    {
      fa: 'مواد بلیچینگ داخل مطب و خانگی (ایمنی پالپ و مخاط)',
      en: 'Vital Tooth Bleaching Agents & Soft-Tissue Protection',
    },
  ],
  general: [
    {
      fa: 'ارزیابی ضایعات مخاط دهان و غربالگری سرطان دهان',
      en: 'Oral Mucosal Examination & Cancer Screening',
    },
  ],
};

export function generateContentInventoryReport(
  guides: ClinicalGuide[],
  specialties: Specialty[],
  subcategories: Subcategory[]
): ContentInventoryReport {
  const specialtyReports: SpecialtyContentInventory[] = [];
  let sumCompleteness = 0;
  let fullyPopulatedGuidesCount = 0;
  let guidesNeedingExpansionCount = 0;

  for (const specialty of specialties) {
    const specGuides = guides.filter((g) => g.specialtyId === specialty.id);
    const specSubs = subcategories.filter((s) => s.specialtyId === specialty.id);

    const coveredSubIds = new Set(specGuides.map((g) => g.subcategoryId));
    const uncoveredSubcategories = specSubs.filter((sub) => !coveredSubIds.has(sub.id));

    const duplicateFindings: DuplicateGuideFinding[] = [];
    const subGroups = new Map<string, ClinicalGuide[]>();
    const titleGroups = new Map<string, ClinicalGuide[]>();

    for (const guide of specGuides) {
      const subArr = subGroups.get(guide.subcategoryId) ?? [];
      subArr.push(guide);
      subGroups.set(guide.subcategoryId, subArr);

      const normTitle = normalizeSearchText(guide.title.en);
      const titleArr = titleGroups.get(normTitle) ?? [];
      titleArr.push(guide);
      titleGroups.set(normTitle, titleArr);
    }

    for (const [subId, list] of subGroups.entries()) {
      if (list.length > 1) {
        duplicateFindings.push({
          reason: 'same-subcategory',
          guideIds: list.map((g) => g.id),
          label: subId,
        });
      }
    }

    for (const [normTitle, list] of titleGroups.entries()) {
      if (list.length > 1) {
        duplicateFindings.push({
          reason: 'similar-title',
          guideIds: list.map((g) => g.id),
          label: normTitle,
        });
      }
    }

    const incompleteGuides: GuideInventoryIssue[] = [];
    const genericGuides: string[] = [];
    const missingInstrumentRefsGuides: string[] = [];
    const missingMaterialRefsGuides: string[] = [];
    const missingSafetyGuides: string[] = [];
    const missingReferencesGuides: string[] = [];

    let specCompletenessSum = 0;

    for (const guide of specGuides) {
      const report = evaluateGuideCompleteness(guide);
      specCompletenessSum += report.completenessPercentage;
      sumCompleteness += report.completenessPercentage;

      const checklistItems = (guide.checklistSections ?? []).flatMap((s) => s.items);
      const hasPlaceholders =
        checklistItems.some((item) => item.isEditablePlaceholder) ||
        guide.procedureChecklist.some((item) => item.isEditablePlaceholder) ||
        checklistItems.some((item) => isGenericOrPlaceholderText(item.text.en));

      const needsInstruments = guide.guideType !== 'anatomy';
      const missingInstrumentRefs =
        needsInstruments &&
        guide.requiredInstruments.length === 0 &&
        (guide.instrumentRefs?.length ?? 0) === 0;

      const needsMaterials = guide.guideType !== 'anatomy';
      const missingMaterialRefs =
        needsMaterials &&
        guide.materials.length === 0 &&
        (guide.materialRefs?.length ?? 0) === 0;

      const missingSafetyInfo = guide.safetyNotes.length === 0 && guide.warnings.length === 0;
      const missingOrUnverifiedRefs =
        guide.references.length === 0 ||
        guide.references.every((ref) => ref.verified === false);

      if (hasPlaceholders) genericGuides.push(guide.id);
      if (missingInstrumentRefs) missingInstrumentRefsGuides.push(guide.id);
      if (missingMaterialRefs) missingMaterialRefsGuides.push(guide.id);
      if (missingSafetyInfo) missingSafetyGuides.push(guide.id);
      if (missingOrUnverifiedRefs) missingReferencesGuides.push(guide.id);

      const needsExpansion =
        report.incompleteCount > 0 ||
        report.requiresSourceVerificationCount > 0 ||
        hasPlaceholders ||
        missingInstrumentRefs ||
        missingMaterialRefs ||
        missingSafetyInfo ||
        missingOrUnverifiedRefs;

      if (needsExpansion) {
        guidesNeedingExpansionCount += 1;
        incompleteGuides.push({
          guideId: guide.id,
          title: guide.title,
          completenessPercentage: report.completenessPercentage,
          incompleteDomains: report.incompleteCount,
          hasPlaceholders,
          missingInstrumentRefs,
          missingMaterialRefs,
          missingSafetyInfo,
          missingOrUnverifiedRefs,
        });
      } else {
        fullyPopulatedGuidesCount += 1;
      }
    }

    const averageCompleteness =
      specGuides.length > 0 ? Math.round(specCompletenessSum / specGuides.length) : 0;

    specialtyReports.push({
      specialtyId: specialty.id,
      specialtyTitle: specialty.title,
      totalSubcategories: specSubs.length,
      totalGuides: specGuides.length,
      uncoveredSubcategories,
      recommendedMissingTopics: RECOMMENDED_EXPANSION_TOPICS[specialty.id] ?? [],
      incompleteGuides,
      duplicateFindings,
      genericGuides,
      missingInstrumentRefsGuides,
      missingMaterialRefsGuides,
      missingSafetyGuides,
      missingReferencesGuides,
      averageCompleteness,
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    totalGuides: guides.length,
    totalSpecialties: specialties.length,
    totalSubcategories: subcategories.length,
    overallAverageCompleteness:
      guides.length > 0 ? Math.round(sumCompleteness / guides.length) : 0,
    fullyPopulatedGuidesCount,
    guidesNeedingExpansionCount,
    specialties: specialtyReports,
  };
}
