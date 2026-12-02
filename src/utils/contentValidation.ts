import { ALL_COMPLETENESS_DOMAINS, GUIDE_TEMPLATES } from '../data/templates';
import {
  ChecklistItem,
  ClinicalGuide,
  CompletenessDomain,
  ContentReviewStatus,
  GuideCompletenessItem,
  GuideCompletenessReport,
  GuideContentSection,
  LocalizedText,
  SectionCompletenessStatus,
} from '../types/clinical';

const GENERIC_PATTERNS: RegExp[] = [
  /مرحله قابل ویرایش/i,
  /editable placeholder/i,
  /insert clinician-approved/i,
  /^prepare the patient\.?$/i,
  /^prepare instruments\.?$/i,
  /^perform treatment\.?$/i,
  /^check the result\.?$/i,
  /درج گام‌های اجرایی تاییدشده/i,
  /TODO/i,
];

export function isGenericOrPlaceholderText(text: string | undefined): boolean {
  if (!text) return false;
  const trimmed = text.trim();
  if (!trimmed) return true;
  return GENERIC_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function hasSubstantiveLocalizedText(
  value: LocalizedText | undefined,
  minLength = 20
): boolean {
  if (!value) return false;
  const fa = value.fa?.trim() ?? '';
  const en = value.en?.trim() ?? '';
  if (fa.length < minLength || en.length < minLength) return false;
  if (isGenericOrPlaceholderText(fa) || isGenericOrPlaceholderText(en)) return false;
  return true;
}

export function hasSubstantiveTextList(
  items: LocalizedText[] | undefined,
  minItems = 1,
  minLength = 15
): boolean {
  if (!items || items.length < minItems) return false;
  const meaningful = items.filter((item) => hasSubstantiveLocalizedText(item, minLength));
  return meaningful.length >= minItems;
}

export function hasSubstantiveSection(section: GuideContentSection | undefined): boolean {
  if (!section) return false;
  if (!hasSubstantiveLocalizedText(section.title, 4)) return false;
  const bodyOk = hasSubstantiveLocalizedText(section.body, 30);
  const bulletsOk = hasSubstantiveTextList(section.bullets, 1, 18);
  return bodyOk || bulletsOk;
}

export function isMeaningfulChecklistItem(item: ChecklistItem): boolean {
  if (item.isEditablePlaceholder) return false;
  if (!hasSubstantiveLocalizedText(item.text, 12)) return false;
  return true;
}

export function getGuideProcedureChecklistItems(guide: ClinicalGuide): ChecklistItem[] {
  const sections = guide.checklistSections ?? [];
  if (sections.length === 0) {
    return guide.procedureChecklist;
  }
  const allItems = sections.flatMap((sec) => sec.items);
  return allItems.length > 0 ? allItems : guide.procedureChecklist;
}

export function evaluateDomainCompleteness(
  guide: ClinicalGuide,
  domain: CompletenessDomain
): GuideCompletenessItem {
  const template = GUIDE_TEMPLATES[guide.guideType] ?? GUIDE_TEMPLATES.procedure;
  const isNotApplicable = template.notApplicableDomains.includes(domain);
  const matchingSection = guide.contentSections.find((sec) => sec.domain === domain);
  const issues: string[] = [];

  if (matchingSection?.completenessStatus === 'not-applicable') {
    return {
      domain,
      status: 'not-applicable',
      hasMeaningfulContent: false,
      issues: [],
    };
  }

  let hasMeaningfulContent = false;
  let needsSourceCheck = false;

  switch (domain) {
    case 'overview': {
      const descOk = hasSubstantiveLocalizedText(guide.description, 30);
      const secOk = hasSubstantiveSection(matchingSection);
      hasMeaningfulContent = descOk || secOk;
      if (!hasMeaningfulContent) {
        issues.push('Overview/summary is missing or superficial.');
      }
      break;
    }
    case 'purpose': {
      hasMeaningfulContent =
        hasSubstantiveLocalizedText(guide.purpose, 25) || hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent) {
        issues.push('Clinical or educational purpose lacks meaningful detail.');
      }
      break;
    }
    case 'indications': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.indications, 1, 15) || hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Specific clinical indications are missing.');
      }
      break;
    }
    case 'contraindicationsOrLimitations': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.contraindications, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Contraindications or clinical limitations are missing.');
      }
      break;
    }
    case 'patientAssessment': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.patientFactors, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Patient assessment considerations are missing.');
      }
      break;
    }
    case 'requiredInstruments': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.requiredInstruments, 1, 8) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Required instruments list is missing or empty.');
      }
      break;
    }
    case 'requiredMaterials': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.materials, 1, 8) || hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Required materials/consumables list is missing or empty.');
      }
      break;
    }
    case 'equipmentPreparation': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.equipmentPreparation, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Equipment preparation details are missing.');
      }
      break;
    }
    case 'procedureOrWorkflow': {
      const items = getGuideProcedureChecklistItems(guide);
      const meaningfulItems = items.filter(isMeaningfulChecklistItem);
      const hasPlaceholders = items.some((i) => i.isEditablePlaceholder);
      const secOk = hasSubstantiveSection(matchingSection);
      hasMeaningfulContent = !hasPlaceholders && (meaningfulItems.length >= 4 || secOk);
      if (hasPlaceholders) {
        issues.push('Contains editable placeholder checklist steps.');
      } else if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Procedure/workflow steps are incomplete or too brief.');
      }
      break;
    }
    case 'qualityControl': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.qualityControl, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Quality-control checkpoints are missing.');
      }
      break;
    }
    case 'commonErrors': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.commonMistakes, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Common errors and prevention points are missing.');
      }
      break;
    }
    case 'troubleshooting': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.troubleshooting, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Troubleshooting guidance is missing.');
      }
      break;
    }
    case 'safetyConsiderations': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.safetyNotes, 1, 15) ||
        hasSubstantiveTextList(guide.warnings, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Safety warnings or precautions are missing.');
      }
      break;
    }
    case 'documentation': {
      hasMeaningfulContent =
        hasSubstantiveTextList(guide.documentation, 1, 15) ||
        hasSubstantiveSection(matchingSection);
      if (!hasMeaningfulContent && !isNotApplicable) {
        issues.push('Clinical documentation requirements are missing.');
      }
      break;
    }
    case 'references': {
      const refs = guide.references ?? [];
      const hasAnyRef = refs.length > 0;
      const hasVerifiedRef = refs.some((r) => r.verified !== false);
      hasMeaningfulContent = hasAnyRef && hasVerifiedRef;
      if (!hasAnyRef) {
        needsSourceCheck = true;
        issues.push('No references attached.');
      } else if (!hasVerifiedRef) {
        needsSourceCheck = true;
        issues.push('Attached references are marked unverified or require IFU verification.');
      }
      break;
    }
  }

  if (isNotApplicable && !hasMeaningfulContent) {
    return {
      domain,
      status: 'not-applicable',
      hasMeaningfulContent: false,
      issues: [],
    };
  }

  if (matchingSection?.completenessStatus) {
    const explicit = matchingSection.completenessStatus;
    if (!hasMeaningfulContent && explicit === 'complete') {
      return {
        domain,
        status: 'incomplete',
        hasMeaningfulContent: false,
        issues: issues.length > 0 ? issues : ['Section marked complete but lacks substantive content.'],
      };
    }
    return {
      domain,
      status: explicit,
      hasMeaningfulContent,
      issues,
    };
  }

  let status: SectionCompletenessStatus = 'complete';
  if (needsSourceCheck || guide.reviewStatus === 'source-required') {
    if (domain === 'references' && needsSourceCheck) {
      status = 'requires-source-verification';
    } else if (!hasMeaningfulContent) {
      status = 'incomplete';
    } else if (guide.reviewStatus === 'source-required' && domain === 'procedureOrWorkflow') {
      status = 'requires-source-verification';
    }
  } else if (!hasMeaningfulContent) {
    status = 'incomplete';
  } else if (guide.reviewStatus === 'needs-clinical-review') {
    // Substantive content exists, pending human clinician verification
    status = 'complete';
  }

  return {
    domain,
    status,
    hasMeaningfulContent,
    issues,
  };
}

export function evaluateGuideCompleteness(guide: ClinicalGuide): GuideCompletenessReport {
  const domains = ALL_COMPLETENESS_DOMAINS.map((domain) =>
    evaluateDomainCompleteness(guide, domain)
  );

  const notApplicableCount = domains.filter((d) => d.status === 'not-applicable').length;
  const applicableCount = domains.length - notApplicableCount;
  const completeCount = domains.filter((d) => d.status === 'complete').length;
  const incompleteCount = domains.filter((d) => d.status === 'incomplete').length;
  const requiresClinicalReviewCount = domains.filter(
    (d) => d.status === 'requires-clinical-review'
  ).length;
  const requiresSourceVerificationCount = domains.filter(
    (d) => d.status === 'requires-source-verification'
  ).length;

  const completenessPercentage =
    applicableCount > 0 ? Math.round((completeCount / applicableCount) * 100) : 0;

  const summaryIssues = domains.flatMap((d) => d.issues);

  return {
    guideId: guide.id,
    guideType: guide.guideType,
    domains,
    applicableCount,
    completeCount,
    incompleteCount,
    notApplicableCount,
    requiresClinicalReviewCount,
    requiresSourceVerificationCount,
    completenessPercentage,
    isContentComplete:
      applicableCount > 0 &&
      incompleteCount === 0 &&
      requiresSourceVerificationCount === 0 &&
      requiresClinicalReviewCount === 0,
    summaryIssues,
  };
}

export function isHumanApprovedReviewStatus(status: ContentReviewStatus): boolean {
  return status === 'clinically-reviewed' || status === 'published';
}
