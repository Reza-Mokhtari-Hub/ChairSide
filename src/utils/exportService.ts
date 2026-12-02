import {
  ChecklistSection,
  ClinicalGuide,
  CustomGuideStepsMap,
  GuideNotesMap,
  Language,
  StandaloneNote,
} from '../types/clinical';
import { getEffectiveStepText, getGuideChecklistSections } from './clinicalLogic';

export interface PrintableDocumentBlock {
  type: 'paragraph' | 'list' | 'checklist';
  items?: Array<{
    text: string;
    detail?: string;
    checked?: boolean;
    critical?: boolean;
  }>;
  text?: string;
}

export interface PrintableSection {
  heading: string;
  blocks: PrintableDocumentBlock[];
}

export interface PrintableDocument {
  id: string;
  title: string;
  subtitle?: string;
  language: Language;
  metadataLine: string;
  disclaimer?: string;
  sections: PrintableSection[];
  suggestedFilename: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildGuideSummaryDocument(params: {
  guide: ClinicalGuide;
  specialtyTitle: string;
  subcategoryTitle?: string;
  language: Language;
  checkedIds?: string[];
  customSteps?: CustomGuideStepsMap;
  personalNote?: string;
}): PrintableDocument {
  const { guide, specialtyTitle, subcategoryTitle, language, checkedIds = [], customSteps = {}, personalNote } =
    params;
  const checkedSet = new Set(checkedIds);
  const isFa = language === 'fa';
  const sections = getGuideChecklistSections(guide);

  const printableSections: PrintableSection[] = [
    {
      heading: isFa ? 'هدف بالینی و توضیحات' : 'Clinical Purpose & Overview',
      blocks: [
        { type: 'paragraph', text: guide.purpose[language] },
        { type: 'paragraph', text: guide.description[language] },
      ],
    },
    ...(guide.indications && guide.indications.length > 0
      ? [
          {
            heading: isFa ? 'موارد تجویز و اندیکاسیون‌ها' : 'Clinical Indications',
            blocks: [
              {
                type: 'list' as const,
                items: guide.indications.map((ind) => ({ text: ind[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.contentSections ?? []).map((cs) => ({
      heading: cs.title[language],
      blocks: [
        { type: 'paragraph' as const, text: cs.body[language] },
        ...(cs.bullets && cs.bullets.length > 0
          ? [
              {
                type: 'list' as const,
                items: cs.bullets.map((b) => ({ text: b[language] })),
              },
            ]
          : []),
      ],
    })),
    ...(guide.equipmentPreparation && guide.equipmentPreparation.length > 0
      ? [
          {
            heading: isFa ? 'آماده‌سازی دستگاه و تجهیزات' : 'Equipment & Unit Preparation',
            blocks: [
              {
                type: 'list' as const,
                items: guide.equipmentPreparation.map((prep) => ({ text: prep[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.requiredInstruments.length > 0
      ? [
          {
            heading: isFa ? 'ابزارهای مورد نیاز' : 'Required Instruments',
            blocks: [
              {
                type: 'list' as const,
                items: guide.requiredInstruments.map((inst) => ({ text: inst[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.materials.length > 0
      ? [
          {
            heading: isFa ? 'مواد دندانی مورد نیاز' : 'Required Materials',
            blocks: [
              {
                type: 'list' as const,
                items: guide.materials.map((mat) => ({ text: mat[language] })),
              },
            ],
          },
        ]
      : []),
    ...sections.map((sec) => ({
      heading: sec.title[language],
      blocks: [
        {
          type: 'checklist' as const,
          items: sec.items.map((item) => ({
            text: getEffectiveStepText(guide.id, item, language, customSteps),
            detail:
              [
                item.detail?.[language],
                item.warning?.[language] ? `⚠ ${item.warning[language]}` : undefined,
              ]
                .filter(Boolean)
                .join('\n') || undefined,
            checked: checkedSet.has(item.id),
            critical: item.critical,
          })),
        },
      ],
    })),
    {
      heading: isFa ? 'نکات ایمنی، خطاهای رایج و کنترل کیفیت' : 'Safety, Common Errors & Quality Control',
      blocks: [
        {
          type: 'list',
          items: [
            ...guide.warnings.map((w) => ({ text: w[language], critical: true })),
            ...guide.safetyNotes.map((s) => ({ text: s[language], critical: true })),
            ...(guide.qualityControl ?? []).map((q) => ({ text: q[language] })),
            ...(guide.troubleshooting ?? []).map((tr) => ({ text: tr[language] })),
            ...guide.commonMistakes.map((m) => ({ text: m[language] })),
          ],
        },
      ],
    },
    ...(guide.contraindications && guide.contraindications.length > 0
      ? [
          {
            heading: isFa ? 'موارد منع مصرف و احتیاط' : 'Contraindications & Precautions',
            blocks: [
              {
                type: 'list' as const,
                items: guide.contraindications.map((c) => ({ text: c[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.patientFactors && guide.patientFactors.length > 0
      ? [
          {
            heading: isFa ? 'عوامل اختصاصی بیمار' : 'Patient-Specific Factors',
            blocks: [
              {
                type: 'list' as const,
                items: guide.patientFactors.map((pf) => ({ text: pf[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.documentation && guide.documentation.length > 0
      ? [
          {
            heading: isFa ? 'الزامات مستندسازی در پرونده' : 'Clinical Documentation',
            blocks: [
              {
                type: 'list' as const,
                items: guide.documentation.map((doc) => ({ text: doc[language] })),
              },
            ],
          },
        ]
      : []),
    ...(guide.references.length > 0
      ? [
          {
            heading: isFa ? 'منابع و مستندات' : 'References & Sources',
            blocks: [
              {
                type: 'list' as const,
                items: guide.references.map((r) => ({
                  text: `${r.title} — ${r.authorOrOrganization ?? r.source}${r.year ? ` (${r.year})` : ''}`,
                  detail: [
                    r.relevantSection,
                    r.verified === false
                      ? isFa
                        ? 'وضعیت: نیازمند تایید منبع / بررسی IFU'
                        : 'Status: Unverified / Verify product IFU'
                      : isFa
                        ? 'وضعیت: منبع معتبر ثبت‌شده'
                        : 'Status: Verified source entry',
                  ]
                    .filter(Boolean)
                    .join(' · '),
                })),
              },
            ],
          },
        ]
      : []),
  ];

  if (personalNote && personalNote.trim().length > 0) {
    printableSections.push({
      heading: isFa ? 'یادداشت شخصی پزشک' : 'Personal Clinical Notes',
      blocks: [{ type: 'paragraph', text: personalNote.trim() }],
    });
  }

  return {
    id: `print-guide-${guide.id}`,
    title: guide.title[language],
    subtitle: guide.englishTerminology,
    language,
    metadataLine: [
      specialtyTitle,
      subcategoryTitle,
      `${guide.estimatedMinutes} ${isFa ? 'دقیقه' : 'min'}`,
      new Date().toLocaleDateString(isFa ? 'fa-IR' : 'en-US'),
    ]
      .filter(Boolean)
      .join(' · '),
    disclaimer: isFa
      ? 'این خلاصه آموزشی برای یادآوری کنار یونیت تهیه شده و جایگزین قضاوت بالینی و دستورالعمل رسمی سازنده نیست.'
      : 'Educational chairside summary only; does not replace clinical judgment or manufacturer IFU.',
    sections: printableSections,
    suggestedFilename: `chairside-guide-${guide.id}.html`,
  };
}

export function buildChecklistDocument(params: {
  id: string;
  title: string;
  description?: string;
  specialtyTitle: string;
  sections: ChecklistSection[];
  checkedIds: string[];
  language: Language;
}): PrintableDocument {
  const { id, title, description, specialtyTitle, sections, checkedIds, language } = params;
  const checkedSet = new Set(checkedIds);
  const isFa = language === 'fa';
  const total = sections.reduce((sum, s) => sum + s.items.length, 0);
  const done = sections.reduce(
    (sum, s) => sum + s.items.filter((i) => checkedSet.has(i.id)).length,
    0
  );

  const docSections: PrintableSection[] = [];
  if (description && description.trim()) {
    docSections.push({
      heading: isFa ? 'توضیحات چک‌لیست' : 'Checklist Description',
      blocks: [{ type: 'paragraph', text: description.trim() }],
    });
  }

  for (const sec of sections) {
    docSections.push({
      heading: sec.title[language],
      blocks: [
        {
          type: 'checklist',
          items: sec.items.map((item) => ({
            text: item.text[language],
            detail: item.detail?.[language],
            checked: checkedSet.has(item.id),
            critical: item.critical,
          })),
        },
      ],
    });
  }

  return {
    id: `print-chk-${id}`,
    title,
    language,
    metadataLine: [
      specialtyTitle,
      isFa ? `پیشرفت: ${done} از ${total}` : `Progress: ${done}/${total}`,
      new Date().toLocaleDateString(isFa ? 'fa-IR' : 'en-US'),
    ]
      .filter(Boolean)
      .join(' · '),
    disclaimer: isFa
      ? 'این چک‌لیست صرفاً ابزار یادآوری و سازمان‌دهی است و جایگزین قضاوت حرفه‌ای نیست.'
      : 'This checklist is an organizational reminder only and does not replace professional judgment.',
    sections: docSections,
    suggestedFilename: `chairside-checklist-${id}.html`,
  };
}

export function buildNotesDocument(params: {
  standaloneNotes: StandaloneNote[];
  guideNotes: GuideNotesMap;
  guideTitleLookup: Map<string, string>;
  language: Language;
  singleNote?: StandaloneNote;
}): PrintableDocument {
  const { standaloneNotes, guideNotes, guideTitleLookup, language, singleNote } = params;
  const isFa = language === 'fa';

  if (singleNote) {
    return {
      id: `print-note-${singleNote.id}`,
      title: singleNote.title,
      language,
      metadataLine: new Date(singleNote.updatedAt).toLocaleString(isFa ? 'fa-IR' : 'en-US'),
      sections: [
        {
          heading: isFa ? 'متن یادداشت' : 'Note Content',
          blocks: [{ type: 'paragraph', text: singleNote.content }],
        },
      ],
      suggestedFilename: `chairside-note-${singleNote.id}.html`,
    };
  }

  const sections: PrintableSection[] = [];
  if (standaloneNotes.length > 0) {
    sections.push({
      heading: isFa ? 'یادداشت‌های شخصی و مرتبط' : 'Personal & Linked Notes',
      blocks: [
        {
          type: 'list',
          items: standaloneNotes.map((n) => ({
            text: `${n.pinned ? '★ ' : ''}${n.title}`,
            detail: n.content,
          })),
        },
      ],
    });
  }

  const filledGuideNotes = Object.entries(guideNotes).filter(
    ([, content]) => content.trim().length > 0
  );
  if (filledGuideNotes.length > 0) {
    sections.push({
      heading: isFa ? 'یادداشت‌های متصل به راهنماها' : 'Guide-Linked Notes',
      blocks: [
        {
          type: 'list',
          items: filledGuideNotes.map(([gid, content]) => ({
            text: guideTitleLookup.get(gid) ?? gid,
            detail: content.trim(),
          })),
        },
      ],
    });
  }

  if (sections.length === 0) {
    sections.push({
      heading: isFa ? 'یادداشت‌ها' : 'Notes',
      blocks: [
        {
          type: 'paragraph',
          text: isFa ? 'یادداشتی برای خروجی وجود ندارد.' : 'No notes recorded.',
        },
      ],
    });
  }

  return {
    id: 'print-all-notes',
    title: isFa ? 'مجموعه یادداشت‌های بالینی Chairside' : 'Chairside Clinical Notes Export',
    language,
    metadataLine: [
      isFa
        ? `${standaloneNotes.length + filledGuideNotes.length} یادداشت`
        : `${standaloneNotes.length + filledGuideNotes.length} notes`,
      new Date().toLocaleDateString(isFa ? 'fa-IR' : 'en-US'),
    ].join(' · '),
    sections,
    suggestedFilename: `chairside-notes-${new Date().toISOString().slice(0, 10)}.html`,
  };
}

export function buildPrintableHtmlString(doc: PrintableDocument): string {
  const dir = doc.language === 'fa' ? 'rtl' : 'ltr';
  const sectionsHtml = doc.sections
    .map((sec) => {
      const blocksHtml = sec.blocks
        .map((blk) => {
          if (blk.type === 'paragraph' && blk.text) {
            return `<p class="para">${escapeHtml(blk.text)}</p>`;
          }
          if (blk.type === 'list' && blk.items) {
            return `<ul class="list">${blk.items
              .map(
                (item) =>
                  `<li><strong>${escapeHtml(item.text)}</strong>${
                    item.detail ? `<div class="detail">${escapeHtml(item.detail)}</div>` : ''
                  }</li>`
              )
              .join('')}</ul>`;
          }
          if (blk.type === 'checklist' && blk.items) {
            return `<ul class="checklist">${blk.items
              .map(
                (item) =>
                  `<li class="${item.checked ? 'done' : ''}"><span class="box">${
                    item.checked ? '☑' : '☐'
                  }</span><div><span>${escapeHtml(item.text)}</span>${
                    item.detail ? `<div class="detail">${escapeHtml(item.detail)}</div>` : ''
                  }</div></li>`
              )
              .join('')}</ul>`;
          }
          return '';
        })
        .join('');

      return `<section class="sec"><h2>${escapeHtml(sec.heading)}</h2>${blocksHtml}</section>`;
    })
    .join('');

  return `<!doctype html>
<html lang="${doc.language}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(doc.title)}</title>
  <style>
    body { font-family: Tahoma, Arial, sans-serif; color: #0f172a; margin: 28px; line-height: 1.65; }
    h1 { font-size: 20px; margin: 0 0 4px; color: #0F2942; }
    .sub { font-size: 13px; color: #475569; margin: 0 0 6px; }
    .meta { font-size: 12px; color: #0f766e; border-bottom: 1px solid #cbd5e1; padding-bottom: 10px; margin-bottom: 16px; }
    .disclaimer { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 10px 12px; font-size: 12px; margin-bottom: 16px; }
    .sec { margin-bottom: 18px; page-break-inside: avoid; }
    h2 { font-size: 15px; color: #0F2942; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin: 0 0 8px; }
    .para { font-size: 13px; margin: 6px 0; white-space: pre-wrap; }
    .list, .checklist { list-style: none; padding: 0; margin: 0; }
    .list li, .checklist li { font-size: 13px; padding: 5px 0; border-bottom: 1px dashed #f1f5f9; }
    .checklist li { display: flex; gap: 8px; align-items: flex-start; }
    .checklist li.done { color: #0f766e; }
    .box { font-size: 15px; line-height: 1.3; }
    .detail { font-size: 12px; color: #475569; margin-top: 2px; white-space: pre-wrap; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(doc.title)}</h1>
  ${doc.subtitle ? `<p class="sub" dir="ltr">${escapeHtml(doc.subtitle)}</p>` : ''}
  <div class="meta">${escapeHtml(doc.metadataLine)}</div>
  ${doc.disclaimer ? `<div class="disclaimer">${escapeHtml(doc.disclaimer)}</div>` : ''}
  ${sectionsHtml}
</body>
</html>`;
}

export function downloadPrintableHtmlDocument(doc: PrintableDocument): void {
  const html = buildPrintableHtmlString(doc);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = doc.suggestedFilename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
