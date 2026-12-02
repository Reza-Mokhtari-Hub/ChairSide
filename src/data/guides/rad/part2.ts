import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RADIOLOGY_GUIDES_PART2: ClinicalGuide[] = [
  // =========================================================================
  // 4. rad-cbct-prep (equipment) — CBCT Fundamentals, ALADAIP & Preparation
  // =========================================================================
  buildGuide({
    id: 'rad-cbct-prep',
    specialtyId: 'radiology',
    subcategoryId: 'rad-cbct-prep',
    guideType: 'equipment',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مبانی و آماده‌سازی اسکن سه‌بعدی CBCT',
      en: 'CBCT Fundamentals, Justification & Scan Preparation',
    },
    englishTerminology: 'Cone-Beam Computed Tomography (ALADAIP, Limited FOV & Volume QA)',
    summary: {
      fa: 'مرجع آموزشی توموگرافی کامپیوتری با پرتو مخروطی (CBCT) شامل توجیه بالینی مبتنی بر اصل ALADA/ALADAIP، چرا CBCT به‌طور خودکار بر تصویربرداری دوبعدی ارجح نیست، محدود کردن میدان دید (FOV) به سوال بالینی، محدودیت کنتراست بافت نرم و اعداد HU، ملاحظات کودکان و بارداری، پیشگیری از آرتیفکت و الزام تفسیر کل حجم و ارجاع تخصصی.',
      en: 'Educational CBCT reference covering ALADA/ALADAIP clinical justification, why CBCT is not automatically preferable to 2D imaging, restricting Field of View (FOV) to the clinical question, soft-tissue and HU limitations, pediatric/pregnancy precautions, artifact control, and full-volume interpretation/referral duties.',
    },
    description: {
      fa: 'اصول کارکرد و آماده‌سازی دستگاه CBCT، محدودیت‌های ذاتی واکسل و کنتراست بافت نرم، پیشگیری از آرتیفکت حرکتی و سخت‌شدگی پرتو و چارچوب ارجاع متخصص رادیولوژی دهان و فک و صورت.',
      en: 'CBCT technical fundamentals and chairside setup, voxel/soft-tissue limitations, motion and beam-hardening mitigation, and oral and maxillofacial radiologist (OMFR) referral boundaries.',
    },
    purpose: {
      fa: 'تضمین استفاده توجیه‌پذیر از CBCT با کوچک‌ترین FOV پاسخگوی سوال بالینی و کمترین دوز قابل قبول تشخیصی (ALADAIP) همراه با تفسیر کامل حجم سه‌بعدی.',
      en: 'Ensure CBCT is acquired only when lower-dose 2D imaging cannot answer the clinical question, using the smallest adequate FOV under ALADAIP optimization and complete volume reporting.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'Scan',
    indications: [
      {
        fa: 'اندیکاسیون‌های توجیه‌پذیر پس از نارسایی تصویربرداری دوبعدی: برنامه‌ریزی سه‌بعدی ایمپلنت، مولرهای سوم یا کانین‌های نهفته نزدیک کانال IAN/ریشه‌های مجاور، اندودانتیکس پیچیده (کانال ازدست‌رفته، تحلیل ریشه، شکستگی مشکوک با FOV محدود)، تروما یا پاتولوژی استخوانی فکین مطابق AAOMR و EC RP 172.',
        en: 'Justified indications where 2D imaging is insufficient: implant site cross-sectional planning, nerve-adjacent impacted teeth, complex endodontics (limited-FOV per AAE/AAOMR), complex trauma, or intraosseous jaw pathosis per AAOMR and EC RP 172.',
      },
    ],
    contraindications: [
      {
        fa: 'تجویز روتین یا خودکار CBCT برای کشف پوسیدگی، غربالگری بیماران جدید، یا جایگزینی غیرضروری گرافی پریاپیکال/بایت‌وینگ/پانورامیک زمانی که تصویر دوبعدی سوال بالینی را پاسخ می‌دهد.',
        en: 'Routine screening CBCT, caries detection, or automatically replacing periapical, bitewing, or panoramic views when lower-dose 2D imaging adequately resolves the clinical question.',
      },
      {
        fa: 'تجویز FOV وسیع دو فک یا تمام جمجمه زمانی که یک اسکن محدود (Limited FOV) منطقه مورد نظر را پوشش می‌دهد.',
        en: 'Selecting a medium or large craniofacial FOV when a focused small-volume scan covers the region of interest.',
      },
    ],
    patientFactors: [
      {
        fa: 'کودکان و نوجوانان (AAOMR 2013 / EC RP 136): به دلیل حساسیت پرتوی بالاتر بافت‌های در حال رشد (تیروئید، غدد بزاقی، مغز استخوان)، تنها در اندیکاسیون اختصاصی با کوچک‌ترین FOV و مد کم‌دوز کودک طبق IFU دستگاه انجام شود.',
        en: 'Pediatric & adolescent patients (AAOMR 2013 / EC RP 136): heightened radiosensitivity of developing organs demands strict justification, minimal FOV, and pediatric low-dose device presets per IFU.',
      },
      {
        fa: 'بارداری: اگرچه دوز لگنی ناشی از CBCT فکی محدود است، به دلیل دوز بالاتر نسبت به 2D، غربالگری بارداری الزامی بوده و اسکن‌های الکتیو غیرضروری (مثل ایمپلنت الکتیو) باید تا پس از زایمان به تعویق افتند، در حالی که فوریت‌های بالینی با توجیه مستند ارزیابی می‌شوند.',
        en: 'Pregnancy: screen pregnancy status before every CBCT; postpone purely elective CBCT (e.g., elective implant planning) whereas urgent clinical indications require documented risk-benefit justification and ALARA optimization.',
      },
      {
        fa: 'لرزش، اضطراب یا کلاستروفوبیا: آموزش نحوه تنفس آرام بدون بلع حین چرخش، انجام تست حرکت خشک و تثبیت محکم پیشانی/چانه.',
        en: 'Tremor, anxiety, or claustrophobia: coach calm breathing without swallowing, perform a dry practice alignment, and stabilize chin/forehead firmly.',
      },
    ],
    requiredInstruments: [
      { fa: 'دستگاه CBCT کالیبره‌شده با قابلیت تنظیم FOV محدود و تثبیت‌کننده‌های چانه، شقیقه و پیشانی', en: 'Calibrated CBCT unit with selectable limited-FOV capability and chin/temple/forehead restraints' },
      { fa: 'بایت‌گاید استریل/یک‌بارمصرف یا استنت اسکن رادیوگرافیک غیرفلزی (در صورت تجویز برای ایمپلنت)', en: 'Single-use bite guide or non-metallic dual-scan radiographic implant stent if prescribed' },
    ],
    materials: [
      { fa: 'برگه درخواست مکتوب شامل ناحیه هدف، ابعاد FOV مورد نیاز، سوال بالینی و تایید ناکارآمدی تصویر دوبعدی', en: 'Written CBCT referral/order specifying ROI, smallest adequate FOV, and clinical justification' },
      { fa: 'رول پنبه یا جداکننده غیرفلزی لب/گونه (صرفاً در پروتکل ارزیابی ضخامت لثه یا پالاتال) و دستمال ضدعفونی EPA', en: 'Non-radiopaque cotton-roll lip/cheek retractors (only if mucosal thickness view requested) & EPA disinfectant wipes' },
    ],
    equipmentPreparation: [
      {
        fa: 'بازبینی گزارش کنترل کیفی فانتوم/روزانه دستگاه، انتخاب کوچک‌ترین FOV پوشاننده ناحیه هدف و تنظیم سایز واکسل و مد اسکن مطابق بروشور سازنده (IFU) و پروتکل تاییدشده کلینیک (بدون تجویز عددی ثابت kVp/mA).',
        en: 'Verify routine unit QA calibration, choose the smallest adequate FOV for the ROI, and select voxel/dose preset strictly per manufacturer IFU and validated clinic protocol without inventing kVp/mA values.',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-cbct-p1',
        text: {
          fa: 'تایید اندیکاسیون بالینی (ناتوانی تصویربرداری دوبعدی در پاسخ به سوال بالینی)، غربالگری بارداری و انتخاب کوچک‌ترین FOV محدود به ناحیه هدف مطابق ALADAIP',
          en: 'Verify clinical justification (2D imaging insufficient), screen pregnancy status, and select smallest FOV strictly limited to the clinical question (ALADAIP)',
        },
        sourceRef: 'ec-rp172-2012',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-cbct-p2',
        text: {
          fa: 'خارج کردن تمام زیورآلات، عینک، سمعک، گیره سر و پروتزهای متحرک فلزی، و بررسی سیاست شیلدینگ ADA 2024 منطبق با قوانین محلی کلینیک',
          en: 'Remove all jewelry, glasses, hearing aids, hairpins, and removable metallic prostheses; follow ADA (2024) shielding guidance consistent with local statutory rules',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-cbct-p3',
        text: {
          fa: 'تایید کالیبراسیون روزانه دستگاه، نصب کاورهای بهداشتی روی چانه‌گیر و بایت‌گاید و انتخاب پارامترهای واکسل/دوز متناسب با سن و سوال بالینی طبق IFU دستگاه',
          en: 'Verify routine device QA check, apply hygienic covers on chin rest and bite guide, and set age/task-specific voxel and dose presets per unit IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-cbct-s1',
        text: {
          fa: 'استقرار بیمار با راهنماهای لیزری، فیکس کردن محکم چانه، شقیقه و بند پیشانی و بررسی موقعیت ناحیه هدف با پیش‌اسکن (Scout view) در صورت وجود روی دستگاه',
          en: 'Align head with laser guides, secure chin/temple/forehead straps firmly, and verify ROI placement via scout view when available per unit IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-cbct-s2',
        text: {
          fa: 'آموزش بیمار به نفس کشیدن آرام از بینی، بلع نکردن و بی‌حرکت ماندن کامل طی چرخش؛ اجرای اسکن از پشت دیوار محافظ یا اتاق کنترل دارای پنجره دید',
          en: 'Coach quiet nasal breathing without swallowing or jaw movement, and initiate scan from behind shielded control barrier with direct patient observation',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-cbct-s3',
        text: {
          fa: 'بازبینی برش‌های آگزیال، کرونال و ساژیتال پیش از مرخص کردن بیمار از نظر پوشش کامل ناحیه هدف و نبود تاری حرکتی (کانتور دوتایی)؛ پرهیز از تکرار در صورت کفایت تشخیصی',
          en: 'Inspect reconstructed axial, coronal, and sagittal slices before dismissing patient for complete ROI capture and absence of disabling motion double-contours; never repeat if diagnostically adequate',
        },
        sourceRef: 'ec-rp172-2012',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'rad-cbct-sec-calibration',
        title: { fa: 'بخش ۱: توجیه بالینی، محدودسازی FOV و کالیبراسیون دستگاه', en: 'Section 1: Justification, FOV Restriction & QA Readiness' },
        items: [
          {
            id: 'rad-cbct-p1',
            text: {
              fa: 'تایید اندیکاسیون بالینی (ناتوانی تصویربرداری دوبعدی در پاسخ به سوال بالینی)، غربالگری بارداری و انتخاب کوچک‌ترین FOV محدود به ناحیه هدف مطابق ALADAIP',
              en: 'Verify clinical justification (2D imaging insufficient), screen pregnancy status, and select smallest FOV strictly limited to the clinical question (ALADAIP)',
            },
            sourceRef: 'ec-rp172-2012',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-p2',
            text: {
              fa: 'خارج کردن تمام زیورآلات، عینک، سمعک، گیره سر و پروتزهای متحرک فلزی، و بررسی سیاست شیلدینگ ADA 2024 منطبق با قوانین محلی کلینیک',
              en: 'Remove all jewelry, glasses, hearing aids, hairpins, and removable metallic prostheses; follow ADA (2024) shielding guidance consistent with local statutory rules',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-p3',
            text: {
              fa: 'تایید کالیبراسیون روزانه دستگاه، نصب کاورهای بهداشتی روی چانه‌گیر و بایت‌گاید و انتخاب پارامترهای واکسل/دوز متناسب با سن و سوال بالینی طبق IFU دستگاه',
              en: 'Verify routine device QA check, apply hygienic covers on chin rest and bite guide, and set age/task-specific voxel and dose presets per unit IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-cbct-c1',
            text: {
              fa: 'اطلاع‌رسانی به بیمار یا والدین کودک درباره علت نیاز به CBCT، حدود دوز بیشتر نسبت به گرافی دوبعدی و اهمیت بی‌حرکتی کامل حین اسکن',
              en: 'Inform patient or pediatric guardian of clinical rationale, higher dose relative to 2D films, and necessity of strict stillness during rotation',
            },
            sourceRef: 'aaomr-2013-ortho-cbct',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-cbct-sec-operation',
        title: { fa: 'بخش ۲: تثبیت بیمار، پیش‌اسکن و اجرای ایمن حجم سه‌بعدی', en: 'Section 2: Immobilization, Scout Check & Safe Acquisition' },
        items: [
          {
            id: 'rad-cbct-s1',
            text: {
              fa: 'استقرار بیمار با راهنماهای لیزری، فیکس کردن محکم چانه، شقیقه و بند پیشانی و بررسی موقعیت ناحیه هدف با پیش‌اسکن (Scout view) در صورت وجود روی دستگاه',
              en: 'Align head with laser guides, secure chin/temple/forehead straps firmly, and verify ROI placement via scout view when available per unit IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-s2',
            text: {
              fa: 'آموزش بیمار به نفس کشیدن آرام از بینی، بلع نکردن و بی‌حرکت ماندن کامل طی چرخش؛ اجرای اسکن از پشت دیوار محافظ یا اتاق کنترل دارای پنجره دید',
              en: 'Coach quiet nasal breathing without swallowing or jaw movement, and initiate scan from behind shielded control barrier with direct patient observation',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-c2',
            text: {
              fa: 'قرار دادن استنت رادیوگرافیک غیرفلزی (یا رول پنبه در صورت دستور اسکن بافت نرم وستیبولار) دقیقاً منطبق با اکلوژن بیمار پیش از چرخش بازو',
              en: 'Verify passive seating of non-metallic radiographic scan stent (or cotton retractors if requested) without shifting during closure',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-cbct-sec-maintenance',
        title: { fa: 'بخش ۳: بازبینی کل حجم، کنترل عفونت و ارجاع تخصصی (OMFR)', en: 'Section 3: Full-Volume Review, Disinfection & OMFR Referral' },
        items: [
          {
            id: 'rad-cbct-s3',
            text: {
              fa: 'بازبینی برش‌های آگزیال، کرونال و ساژیتال پیش از مرخص کردن بیمار از نظر پوشش کامل ناحیه هدف و نبود تاری حرکتی (کانتور دوتایی)؛ پرهیز از تکرار در صورت کفایت تشخیصی',
              en: 'Inspect reconstructed axial, coronal, and sagittal slices before dismissing patient for complete ROI capture and absence of disabling motion double-contours; never repeat if diagnostically adequate',
            },
            sourceRef: 'ec-rp172-2012',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-c3',
            text: {
              fa: 'تفسیر کامل تمام حجم تصویربرداری‌شده (نه فقط دندان هدف) شامل سینوس‌ها، راه هوایی و مهره‌های گردنی قابل رویت، و ارجاع تخصصی به متخصص رادیولوژی دهان و فک (OMFR) در اسکن‌های FOV متوسط/وسیع یا یافته‌های غیرمعمول',
              en: 'Ensure interpretation of the entire acquired volume (not only the target tooth) including sinuses, airway, and visible spine, referring medium/large FOVs or unusual incidental findings to an OMFR specialist',
            },
            sourceRef: 'ec-rp172-2012',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-cbct-c4',
            text: {
              fa: 'دفع کاورهای یک‌بارمصرف، ضدعفونی سطوح تماس دستگاه با دستمال EPA، ذخیره DICOM و ثبت ابعاد FOV، اندیکاسیون و گزارش حجم در پرونده',
              en: 'Remove barriers, disinfect touch surfaces with EPA wipes, archive DICOM dataset, and record clinical indication, FOV dimensions, and volume report in chart',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-cbct-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی CBCT، اصل ALADAIP و چرا CBCT بر 2D ارجحیت خودکار ندارد', en: '1. CBCT Fundamentals, ALADAIP & Why CBCT Is Not Automatically Superior to 2D' },
        body: {
          fa: 'دستگاه CBCT با چرخش یک پرتو مخروطی و آشکارساز صفحه‌ای، صدها نمای پایه را ثبت کرده و حجمی متشکل از واکسل‌های هم‌ابعاد (ایزوتروپیک) برای بازسازی چندصفحه‌ای (آگزیال، کرونال و ساژیتال) می‌سازد. با این حال، CBCT به‌طور خودکار بر رادیوگرافی دوبعدی ارجح نیست: دوز تابشی مؤثر آن بالاتر از گرافی‌های پریاپیکال، بایت‌وینگ و پانورامیک است؛ وضوح فضایی جزئیات ظریف آن اغلب پایین‌تر از سنسور دیجیتال پریاپیکال برای کشف پوسیدگی اولیه یا ترک بسیار ریز است؛ و در حضور ترمیم‌های فلزی یا پست، آرتیفکت‌های سخت‌شدگی پرتو تصویر را مختل می‌کنند.',
          en: 'CBCT acquires multiple basis projections using a cone-shaped X-ray beam and flat-panel detector to reconstruct isotropic voxels across axial, coronal, and sagittal planes. However, CBCT is NOT automatically preferable to 2D imaging: effective radiation dose is significantly higher than intraoral/panoramic films, spatial detail for incipient caries or fine hairline fractures can be inferior to high-resolution periapicals, and metallic restorations/posts generate severe scatter and beam-hardening streaks.',
        },
        bullets: [
          {
            fa: 'اصل ALADAIP (As Low As Diagnostically Acceptable being Indication- and Patient-specific): انتخاب مد اسکن، اندازه واکسل و ابعاد FOV باید اختصاصاً بر مبنای سوال بالینی و جثه بیمار تنظیم شود.',
            en: 'ALADAIP (As Low As Diagnostically Acceptable being Indication- and Patient-specific): FOV size, voxel resolution, and dose mode must match the exact clinical task and patient size.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'aae-aaomr-2015-cbct', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-cbct-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های توجیه‌پذیر و الزام محدودسازی FOV به سوال بالینی', en: '2. Justified CBCT Indications & Strict FOV Restriction' },
        body: {
          fa: 'تجزیه و تحلیل سه‌بعدی تنها زمانی توجیه‌پذیر است که نتیجه تصویربرداری عمقی باکولینگوال یا مسیر آناتومیک پیچیده می‌تواند طرح درمان را تغییر دهد. مطابق راهنماهای AAOMR (۲۰۱۲ ایمپلنت، ۲۰۱۳ ارتودنسی)، AAE/AAOMR (۲۰۱۵ اندودانتیکس) و EC RP 172 (۲۰۱۲)، میدان دید (FOV) باید دقیقاً به کوچک‌ترین حجم پوشاننده ناحیه مورد نظر محدود شود؛ برای مثال ارزیابی کانال ریشه ازدست‌رفته یا یک ایمپلنت منفرد نیازمند FOV کوچک است نه اسکن دو فک.',
          en: '3D CBCT is justified only when buccolingual depth or complex anatomical relationships will directly alter clinical management. Per AAOMR (2012 implant, 2013 ortho), AAE/AAOMR (2015 endo), and EC RP 172 (2012), Field of View (FOV) must be restricted strictly to the smallest volume encompassing the clinical question—such as limited FOV for single-tooth endodontics or focal implant sites.',
        },
        bullets: [
          {
            fa: 'تجویز CBCT تنها برای نمایش «جذاب» به بیمار یا استفاده روتین در شروع درمان ارتودنسی یا کشیدن روتین دندان غیرپیچیده غیرمجاز است.',
            en: 'Ordering CBCT for patient marketing visuals, routine orthodontic baseline without complex risk, or uncomplicated routine extractions violates justification.',
          },
        ],
        sourceIds: ['aaomr-2012-cbct', 'aae-aaomr-2015-cbct', 'aaomr-2013-ortho-cbct', 'ec-rp172-2012'],
      },
      {
        id: 'rad-cbct-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های کنتراست بافت نرم، اعداد HU و آرتیفکت فلزی', en: '3. Soft-Tissue Contrast, Hounsfield Unit & Metal Limitations' },
        body: {
          fa: 'برخلاف سی‌تی‌اسکن پزشکی (MDCT)، دستگاه‌های CBCT دندانپزشکی دارای کنتراست بافت نرم بسیار محدود هستند و مقادیر خاکستری آن‌ها کالیبراسیون استاندارد واقعی واحد هونسفیلد (Hounsfield Units) برای افتراق قطعی چگالی استخوانی یا تومورهای بافت نرم ندارند. در موارد مشکوک به گسترش بافت نرم بدخیمی، التهاب فضاهای عمقی گردن یا آسیب دیسک مفصل فکی، تصویربرداری پزشکی MDCT یا MRI ارجح است.',
          en: 'Unlike medical multidetector CT (MDCT), dental CBCT suffers poor low-contrast soft-tissue resolution and lacks calibrated, true Hounsfield Unit (HU) accuracy for tissue characterization or bone density grading. Suspected soft-tissue malignancies, deep fascial infections, or TMJ disc derangement require medical CT or MRI referral.',
        },
        bullets: [
          {
            fa: 'در اطراف پین‌های فلزی، آمالگام، روکش‌های تمام‌فلزی و گوتاپرکای متراکم، رگه‌های تاریک ناشی از کمبود فوتون (Photon starvation) ممکن است شکستگی عمودی ریشه را تقلید کنند.',
            en: 'Dark photon-starvation bands next to metal posts, root fillings, or crowns can mimic vertical root fractures on CBCT slices.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ec-rp172-2012'],
      },
      {
        id: 'rad-cbct-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار: کودکان، بارداری و ارزیابی سابقه پرتودهی', en: '4. Patient Assessment: Pediatric Vulnerability & Pregnancy' },
        body: {
          fa: 'چون بیماران ارتودنسی و تروما اغلب کودکان و نوجوانان هستند، نرخ تقسیم سلولی و امید به زندگی طولانی‌تر، خطر تجمعی پرتو را در آن‌ها افزایش می‌دهد؛ بنابراین هر درخواست CBCT کودک نیازمند توجیه مستند دقیق‌تر و کوچک‌ترین FOV ممکن است. در بیماران باردار، معاینه بالینی و 2D اولویت داشته و CBCT غیرفوری به تعویق می‌افتد.',
          en: 'Because many CBCT candidates in orthodontics and dental trauma are children/adolescents with heightened lifetime radiosensitivity, pediatric CBCT requires strict individualized justification and smallest-volume low-dose modes. In pregnancy, elective CBCT should be deferred in favor of postponed scheduling or lower-dose 2D views when clinically viable.',
        },
        bullets: [
          {
            fa: 'پیش از اسکن، وجود اسکن CBCT قبلی بیمار در آرشیو یا مراکز دیگر استعلام شود.',
            en: 'Inquire whether a recent CBCT dataset already exists to prevent redundant 3D exposure.',
          },
        ],
        sourceIds: ['aaomr-2013-ortho-cbct', 'ec-rp136-2004', 'ada-rad'],
      },
      {
        id: 'rad-cbct-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی دستگاه CBCT، تنظیمات IFU و کالیبراسیون QA', en: '5. CBCT Unit Preparation, IFU Presets & Physics QA' },
        body: {
          fa: 'تنظیمات دستگاه CBCT (اندازه واکسل، زاویه چرخش، ولتاژ و جریان، و پالس‌دهی) میان سازندگان مختلف بسیار متفاوت است؛ لذا اپراتور باید منحصراً بر اساس بروشور رسمی دستگاه (IFU) و پروتکل‌های تاییدشده فیزیک پزشکی کلینیک، مد متناسب با سوال بالینی و جثه بیمار را برگزیند. استفاده از واکسل فوق‌ریز برای اسکن‌های غیراندودانتیک دوز بیمار را بی‌دلیل بالا می‌برد.',
          en: 'CBCT parameters (voxel size, arc rotation, mA/kVp presets) vary considerably across manufacturers and must be chosen strictly from the device IFU and clinic-validated QA protocols—never from generic guessed exposure numbers. Ultra-high-resolution small voxels should be reserved for fine tasks (e.g., endodontics) rather than routine implant planning.',
        },
        bullets: [
          {
            fa: 'حذف کلیه اشیاء فلزی متحرک (سمعک، عینک، گوشواره، پروتز پارسیل، پیرسینگ) پیش از ورود بیمار به گانتری دستگاه.',
            en: 'Remove all removable metallic items (hearing aids, glasses, earrings, partial dentures, piercings) before positioning inside the gantry.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'iaea-rpop-dental', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-cbct-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. تثبیت حرکتی، Scout View و اجرای اسکن', en: '6. Cranial Immobilization, Scout Confirmation & Acquisition' },
        body: {
          fa: 'بزرگ‌ترین دشمن کیفیت در CBCT، حرکت جزئی سر بیمار در طول چند ثانیه چرخش است که وضوح کورتکس استخوانی نازک یا خطوط ریشه را از بین می‌برد. بیمار را با چانه‌گیر، تکیه‌گاه شقیقه و بند پیشانی ثابت کرده، در صورت وجود قابلیت Scout View روی دستگاه مرکزیت ناحیه هدف را بررسی کنید و به بیمار بیاموزید حین اسکن آب دهان خود را قورت ندهد و چشم/فک را حرکت ندهد.',
          en: 'Patient motion during multi-second rotation is the leading destroyer of CBCT spatial fidelity. Secure the chin rest, temple supports, and forehead band firmly, confirm ROI boundaries on a low-dose scout view when supported by the unit, and coach the patient to refrain from swallowing or moving jaw/eyes during acquisition.',
        },
        bullets: [
          {
            fa: 'در اسکن بایت باز (جداکردن قوس بالا و پایین با پنبه‌رول یا بایت‌گاید غیرفلزی)، سطوح اکلوزال در بازسازی بهتر تفکیک شده و تداخل رگه‌های فلزی دو فک کاهش می‌یابد.',
            en: 'Using an open-bite non-metallic separator/cotton roll helps isolate occlusal anatomy and limits opposing-arch metal streak overlap.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-cbct-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. بازبینی فوری برش‌های بازسازی‌شده و پرهیز از تکرار زیبایی‌شناختی', en: '7. Immediate Slice Verification & Avoiding Unnecessary Repeats' },
        body: {
          fa: 'پیش از خروج بیمار از مرکز، اسلایس‌های آگزیال، کرونال و ساژیتال را بررسی کنید تا مطمئن شوید ناحیه مورد نظر به‌طور کامل ثبت شده و کانتور دوتایی ناشی از حرکت مانع اندازه‌گیری نیست. اگر لبه محیطی غیرمرتبط با سوال بالینی دچار خطای جزئی یا بریدگی شده اما ناحیه هدف کاملاً خواناست، تکرار CBCT مطلقاً ممنوع است.',
          en: 'Prior to dismissing the patient, scroll axial, coronal, and sagittal slices to confirm complete ROI coverage and absence of diagnostic-grade motion blur. Never repeat a CBCT scan for peripheral artifacts outside the clinical region of interest if the diagnostic question is answered.',
        },
        bullets: [
          {
            fa: 'تایید تطابق جهت چپ/راست و ذخیره فایل خام DICOM همراه با برچسب کامل بیمار.',
            en: 'Verify orientation markers and archive intact raw DICOM datasets under verified patient identifiers.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-cbct-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج آماده‌سازی و تفسیر حجم سه‌بعدی', en: '8. Common CBCT Setup & Interpretive Errors' },
        body: {
          fa: 'خطاهای شایع شامل انتخاب FOV بیش‌ازحد بزرگ، جاگذاری نادرست مرکز FOV و بریده شدن بخش هدف، فراموش کردن خروج پروتز پارسیل یا گیره فلزی، و تنها نگاه کردن به ناحیه ایمپلنت/دندان هدف و نادیده گرفتن یافته‌های اتفاقی در سینوس‌ها، راه هوایی یا استخوان اسفنؤید/مهره است.',
          en: 'Common pitfalls include choosing oversized FOVs, off-center ROI clipping, leaving removable metal clasps in place, and "tunnel vision" interpretation—focusing exclusively on the implant/tooth site while overlooking incidental pathology in sinuses, airway, or skull base/cervical spine.',
        },
        bullets: [
          {
            fa: 'خواندن اشتباه نمای بازسازی‌شده پانورامیک ضخیم از CBCT به عنوان مدرک کافی بدون مرور اسلایس‌های مقطعی.',
            en: 'Relying solely on a thick curved panoramic reformation rather than scrolling true thin cross-sectional slices.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'white-pharoah-rad'],
      },
      {
        id: 'rad-cbct-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی آرتیفکت حرکتی و اصلاح محدود پیش از تکرار اجباری', en: '9. Motion & Artifact Troubleshooting' },
        body: {
          fa: 'در صورت مشاهده حرکت خفیف، ابتدا بررسی کنید آیا برش‌های کلیدی هنوز برای پاسخ بالینی قابل اعتماد هستند؛ بسیاری از حرکت‌های انتهایی با بازسازی مجدد یا حذف بخش حرکت‌دار قابل استفاده‌اند. اگر اسکن کاملاً غیرقابل تشخیص بود، پیش از هر اسکن مجدد، بند پیشانی را محکم‌تر کرده، حالت اسکن سریع‌تر دستگاه را انتخاب نمایید و دلیل خطا را در لاگ QA ثبت کنید.',
          en: 'If mild motion appears, evaluate whether diagnostic measurements in the ROI remain reliable before considering any repeat. Only if non-diagnostic, re-secure cranial straps, select a faster scan protocol per unit IFU, coach breath-hold/no-swallow, and log the retake cause.',
        },
        bullets: [
          {
            fa: 'برای کاهش سایه فلزات در ایمپلنت‌های متعدد، اگر نرم‌افزار الگوریتم کاهش آرتیفکت فلزی (MAR) دارد با احتیاط از آن بهره ببرید (با آگاهی از امکان محو جزئی لبه‌های استخوان مجاور ایمپلنت).',
            en: 'Apply Metal Artifact Reduction (MAR) software selectively where available, recognizing MAR can soften subtle adjacent bone-implant interface details.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-cbct-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. مسئولیت تفسیر کل حجم، ارجاع متخصص OMFR و شیلدینگ', en: '10. Full-Volume Reporting Duty, OMFR Referral & Shielding Rules' },
        body: {
          fa: 'مطابق راهنمای اروپایی EC RP 172 (۲۰۱۲) و استانداردهای AAOMR، دندانپزشک درخواست‌کننده یا اجراکننده CBCT مسئول تفسیر رادیوگرافیک تمام حجم تصویربرداری‌شده است و نمی‌تواند تنها بخشی از حجم را گزارش کند. در FOVهای متوسط یا وسیع (شامل سینوس‌ها، قاعده جمجمه، راه هوایی یا مهره‌های گردنی) و در تمام یافته‌های اتفاقی غیرمعمول، ارجاع به متخصص رادیولوژی دهان و فک و صورت (OMFR) یا پزشک مرتبط ضروری است.',
          en: 'Per EC RP 172 (2012) and AAOMR principles, the entire acquired CBCT volume must be interpreted—clinicians cannot selectively read only the tooth of interest. Medium/large FOV scans or unexpected extra-alveolar findings (sinus masses, carotid/intracranial calcifications, airway narrowing, cervical spine lesions) require formal OMFR specialist or medical referral rather than definitive chairside diagnosis.',
        },
        bullets: [
          {
            fa: 'طبق ADA (۲۰۲۴)، AAOMR (۲۰۲۳) و رهنمود بالینی ADA/AAOMR (۲۰۲۶)، طوق تیروئید و پیش‌بند سربی روتین در CBCT توصیه نمی‌شوند زیرا طوق می‌تواند داخل میدان پرتو قرار گرفته و آرتیفکت شدید و کنترل دوز اتوماتیک افزاینده ایجاد کند (مگر در موارد الزام قانونی محلی).',
            en: 'Per ADA (2024), AAOMR (2023), and ADA/AAOMR (2026), routine aprons/thyroid collars are discontinued in CBCT because thyroid shields can enter the cone beam, trigger automatic dose escalation, and ruin volumes (unless required by local law).',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'rad-cbct-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت پارامترهای حجم، گزارش مکتوب و بایگانی DICOM', en: '11. Volume Metadata Logging, Written Report & DICOM Archiving' },
        body: {
          fa: 'در پرونده بیمار باید اندیکاسیون دقیق CBCT، ناتوانی گرافی دوبعدی، ابعاد FOV، سایز واکسل، یافته کلینیکی نواحی هدف، بررسی ساختارهای خارج‌هدف قابل رویت و نسخه گزارش متخصص OMFR (در صورت ارجاع) ثبت و بایگانی شود.',
          en: 'Document the specific CBCT indication, inadequacy of 2D views, FOV dimensions, voxel size, primary ROI interpretation, review of adjacent structures, and any external OMFR specialist report in the patient record.',
        },
        bullets: [
          {
            fa: 'گزارش سطوح دوز دستگاه (مانند DAP / CTDI در صورت ثبت خودکار دستگاه) و لاگ تکرارها مطابق مقررات کلینیک.',
            en: 'Archive unit-reported dose metrics (e.g., DAP) and retake QA justifications per local clinic regulatory logs.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'بازبینی اسلایس‌های آگزیال، کرونال و ساژیتال از نظر پوشش کامل ناحیه هدف و نبود تاری حرکتی کانتور دوتایی پیش از ترخیص بیمار', en: 'Verify full ROI capture and absence of motion double-contours across axial, coronal, and sagittal views before dismissing patient' },
      { fa: 'تفسیر تمام ساختارهای موجود در حجم FOV انتخاب‌شده و ارجاع تخصصی OMFR برای حجم‌های وسیع یا یافته‌های اتفاقی خارج‌فکی', en: 'Ensure complete interpretation of all structures within the selected FOV, with OMFR specialist referral for medium/large volumes or extra-alveolar findings' },
    ],
    troubleshooting: [
      { fa: 'تاری حرکتی مخل تشخیص: ارزیابی کفایت ناحیه کلیدی پیش از هر تصمیم تکرار؛ در صورت تکرار ضروری، سفت کردن بند پیشانی، انتخاب اسکن سریع‌تر طبق IFU و ثبت علت در لاگ QA', en: 'Diagnostic-impairing motion blur: check ROI usability first; if a repeat is truly required, tighten cranial strap, select faster IFU preset, and record reason in QA log' },
    ],
    documentation: [
      { fa: 'ثبت توجیه بالینی (چرا 2D کافی نبود)، ابعاد FOV، واکسل، فایل DICOM و گزارش مکتوب تمام حجم شامل یافته‌های اتفاقی و ارجاعات', en: 'Record clinical justification (why 2D was insufficient), FOV/voxel metadata, DICOM archive, and full-volume written report including incidental findings/referrals' },
    ],
    safetyNotes: [
      {
        fa: 'CBCT به‌طور خودکار بر رادیوگرافی 2D ارجح نیست و هرگز نباید برای غربالگری روتین یا با FOV بزرگ‌تر از نیاز بالینی تجویز شود.',
        en: 'CBCT is not automatically preferable to 2D imaging and must never be used for routine screening or with a larger FOV than clinically required.',
      },
      {
        fa: 'CBCT فاقد کنتراست کافی بافت نرم و دقت کالیبره‌شده HU است؛ یافته‌های اتفاقی خارج از استخوان آلوئولار نیازمند بررسی و ارجاع پزشکی یا متخصص رادیولوژی دهان و فک می‌باشند.',
        en: 'CBCT lacks calibrated HU accuracy and soft-tissue contrast; incidental extra-alveolar findings require OMFR or medical specialist evaluation rather than chairside diagnosis.',
      },
    ],
    commonMistakes: [
      {
        fa: 'سفارش FOV تمام جمجمه برای یک درمان ریشه منفرد، یا بررسی تنها یک برش و نادیده گرفتن سینوس‌ها و راه هوایی در حجم اسکن.',
        en: 'Ordering a full-skull FOV for a single endodontic tooth, or viewing only one ROI slice while ignoring sinuses and airway in the volume.',
      },
    ],
    sourceIds: ['ec-rp172-2012', 'aaomr-2012-cbct', 'aae-aaomr-2015-cbct', 'aaomr-2013-ortho-cbct', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ada-aaomr-2026-selection', 'ec-rp136-2004', 'ncrp-177-2019', 'iaea-rpop-dental', 'white-pharoah-rad', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['cbct', 'fov', 'alada', 'aladaip', 'omfr', 'اسکن سه بعدی'],
  }),

  // =========================================================================
  // 5. rad-positioning (procedure) — Positioning, Digital Sensors/PSPs, Processing & Artifacts
  // =========================================================================
  buildGuide({
    id: 'rad-positioning',
    specialtyId: 'radiology',
    subcategoryId: 'rad-positioning',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پوزیشن‌دهی، سنسورهای دیجیتال و PSP و رفع آرتیفکت‌ها',
      en: 'Positioning, Digital Sensors/PSP Plates & Artifact Troubleshooting',
    },
    englishTerminology: 'Intraoral Positioning, CMOS/PSP Artifacts & Diagnostic Troubleshooting',
    summary: {
      fa: 'راهنمای جامع کنار یونیت برای اصول پوزیشن‌دهی داخل دهانی، تفاوت سنسورهای دیجیتال صلب (CMOS/CCD) و صفحات فسفری (PSP)، پردازش تصویر و خطاهای اسکنر/جابجایی پلیت (خم‌شدگی، خش، نور محیطی، غلتک اسکنر)، جدول اصلاح خطاهای هندسی و پیشگیری از تکرارهای زیبایی‌شناختی.',
      en: 'Comprehensive chairside reference covering intraoral positioning rules, rigid CMOS/CCD sensors vs. photostimulable phosphor (PSP) plates, processing & handling artifacts (scratches, bend creases, ambient light fading, scanner rollers), geometric error correction, and retake restraint.',
    },
    description: {
      fa: 'اصول تراز هندسی XCP، مراقبت و پردازش صحیح سنسورهای دیجیتال و صفحات فسفری PSP، تشخیص و رفع خطاهای پوزیشن و آرتیفکت‌های دیجیتال و کنترل عفونت گیرنده‌های نیمه‌بحرانی.',
      en: 'XCP alignment mechanics, CMOS/CCD and PSP plate handling and processing workflows, geometric and digital artifact resolution, and semi-critical receptor infection control.',
    },
    purpose: {
      fa: 'به حداقل رساندن نرخ تکرار رادیوگرافی از طریق اصلاح دقیق خطاهای هندسی و پردازشی و محافظت از سنسورهای دیجیتال و صفحات PSP.',
      en: 'Minimize repeat radiation exposures via exact geometric and digital artifact troubleshooting while protecting fragile RVG sensors and PSP plates.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'Scan',
    indications: [
      {
        fa: 'انتخاب گیرنده مناسب (RVG یا PSP)، پوزیشن‌دهی استاندارد داخل دهانی، عیب‌یابی آرتیفکت‌های پردازش دیجیتال و اصلاح خطاهای هندسی پیش از هر تکرار ضروری.',
        en: 'Selecting appropriate intraoral receptors (RVG vs. PSP), standardizing holder placement, diagnosing digital processing artifacts, and troubleshooting geometric faults before any essential repeat.',
      },
    ],
    contraindications: [
      {
        fa: 'خم کردن سنسورهای دیجیتال صلب (CMOS/CCD) یا تا زدن پلیت‌های PSP برای جا دادن در کام کوتاه، یا تکرار تصویربرداری بدون تشخیص دقیق خطای قبلی.',
        en: 'Forcing/bending rigid CMOS/CCD sensors or creasing PSP plates in shallow arches, or repeating radiographs without identifying the exact prior technical error.',
      },
      {
        fa: 'تکرار گرافی تنها به دلیل نقص زیبایی حاشیه‌ای در حالی که ساختار هدف به طور کامل و واضح قابل تشخیص است.',
        en: 'Repeating a diagnostic radiograph solely for cosmetic perfection when the target clinical structures are clearly visible.',
      },
    ],
    patientFactors: [
      {
        fa: 'در کودکان، بیماران با دهان کوچک یا رفلکس گگ شدید: صفحات PSP به دلیل ضخامت کمتر و انعطاف محدود بدون کابل ممکن است راحت‌تر از سنسورهای ضخیم RVG تحمل شوند (مشروط به عدم خم کردن شدید پلیت) و پد فومی لبه برای سنسور سفت استفاده شود.',
        en: 'In children, small arches, or strong gagging: thinner wireless PSP plates may be tolerated more comfortably than bulkier cabled CMOS sensors (provided plates are never creased), while foam cushions soften rigid RVG edges.',
      },
    ],
    requiredInstruments: [
      { fa: 'ست هولدرهای رنگ‌بندی‌شده XCP (آبی قدامی، زرد خلفی، قرمز بایت‌وینگ، سبز اندو) یا هولدر بدون گیره برای اکلوزال', en: 'Color-coded XCP aiming rings (blue anterior, yellow posterior, red bitewing, green endo)' },
      { fa: 'سنسور دیجیتال RVG دارای پد فومی یا ست پلیت‌های PSP بدون خش همراه اسکنر کالیبره‌شده و جعبه پاک‌کننده نوری', en: 'Digital RVG sensor with foam cushions or scratch-free PSP plates with calibrated laser scanner & eraser' },
    ],
    materials: [
      { fa: 'کاور سد استاندارد سنسور RVG یا پاکت مهروموم‌شونده ضدنور PSP (FDA-cleared barrier envelope)', en: 'FDA-cleared RVG sheath or light-tight sealed PSP barrier envelope' },
      { fa: 'دستمال ضدعفونی سطح متوسط سازگار با IFU برای بدنه سنسور و سطوح لمسی اسکنر PSP', en: 'IFU-compatible EPA intermediate-level disinfectant wipes for sensor housing and PSP scanner touchpoints' },
    ],
    equipmentPreparation: [
      {
        fa: 'بازرسی فیزیکی سطح پلیت PSP از نظر خش، لایه‌لایه شدن یا اثر فشار ناخن پیش از پاکت‌گذاری؛ بررسی عدم پارگی کابل RVG و نگاه کردن مستقیم از درون حلقه XCP برای تایید مرکزیت گیرنده.',
        en: 'Inspect PSP plates under bright light for scratches, peeling, or crimp marks before bagging; inspect RVG cables and sight through the XCP ring to confirm centered receptor alignment.',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-pos-p1',
        text: {
          fa: 'انتخاب گیرنده مناسب (RVG یا PSP سایز ۰/۱/۲)، بررسی سلامت فیزیکی سطح پلیت PSP یا کابل سنسور RVG و بستن کاور سد بدون پارگی یا نشت نور',
          en: 'Select receptor type/size (RVG vs. PSP #0/#1/#2), inspect PSP surface/RVG cable for defects, and seal tear-free light-tight barrier envelope',
        },
        sourceRef: 'chiu-2008-psp',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-pos-p2',
        text: {
          fa: 'نصب پد نرم لبه روی کاور سنسور و نگاه کردن از میان حلقه XCP برای تایید تراز مرکزی سنسور و عدم چرخش بایت‌بلاک',
          en: 'Place soft foam edge cushion on sheathed sensor and sight directly through XCP ring to verify centered alignment without rod twist',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-pos-s1',
        text: {
          fa: 'قرارگیری صحیح گیرنده (سمت فعال رو به پرتو ایکس، بدون خم‌شدگی) و هدایت سیم RVG به سمت گوشه دهان بدون کشش؛ مماس کردن کالیماتور با حلقه XCP',
          en: 'Seat receptor active-side toward tube without bending, route RVG cable passively out commissure, and align collimator flush against XCP ring',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-pos-s2',
        text: {
          fa: 'در سیستم PSP: پس از اکسپوز، ضدعفونی سطح بیرونی پاکت پیش از باز کردن یا تخلیه تمیز بدون دستکش آلوده روی پلیت، و اسکن فوری در نور کم جهت جلوگیری از محوشدگی تصویر',
          en: 'For PSP systems: disinfect or cleanly peel barrier without touching plate with contaminated gloves, and scan promptly under dimmed ambient light to prevent latent image fading',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-pos-s3',
        text: {
          fa: 'اطمینان از پاکسازی کامل نوری (Erase cycle) پلیت PSP پس از اسکن جهت جلوگیری از تصویر مضاعف (Double exposure)، و در صورت خطای تصویر، تشخیص دقیق علت هندسی یا پردازشی پیش از هر تکرار ضروری',
          en: 'Verify complete optical erasure of PSP plates post-scan to prevent double exposure; if an image is non-diagnostic, pinpoint the exact geometric or processing fault before any essential repeat',
        },
        sourceRef: 'chiu-2008-psp',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'rad-pos-sec-assessment',
        title: { fa: 'بخش ۱: انتخاب گیرنده، کنترل سلامت PSP/RVG و ملاحظات بیمار', en: 'Section 1: Receptor Selection, Plate/Cable Inspection & Patient Fit' },
        items: [
          {
            id: 'rad-pos-p1',
            text: {
              fa: 'انتخاب گیرنده مناسب (RVG یا PSP سایز ۰/۱/۲)، بررسی سلامت فیزیکی سطح پلیت PSP یا کابل سنسور RVG و بستن کاور سد بدون پارگی یا نشت نور',
              en: 'Select receptor type/size (RVG vs. PSP #0/#1/#2), inspect PSP surface/RVG cable for defects, and seal tear-free light-tight barrier envelope',
            },
            sourceRef: 'chiu-2008-psp',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pos-c1',
            text: {
              fa: 'تعیین جهت صحیح سمت فعال پلیت PSP (بدون برعکس گذاشتن داخل پاکت) و بررسی نبود رطوبت یا چروک روی پاکت محافظ',
              en: 'Confirm correct active-side orientation of PSP plate inside barrier pouch (preventing backward insertion) and check seal integrity',
            },
            sourceRef: 'chiu-2008-psp',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-pos-c2',
            text: {
              fa: 'به‌کارگیری راهکارهای کنترل رفلکس گگ (تنفس آرام بینی، شروع با نواحی قدامی) پیش از اجبار به فشار روی کام/کف دهان',
              en: 'Apply gag-management coaching (paced nasal breathing, anterior views first) rather than forcing receptors against sensitive mucosa',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-pos-sec-armamentarium',
        title: { fa: 'بخش ۲: مونتاژ XCP، حفاظت از سنسور و آماده‌سازی اسکنر PSP', en: 'Section 2: XCP Assembly, Sensor Care & PSP Scanner Readiness' },
        items: [
          {
            id: 'rad-pos-p2',
            text: {
              fa: 'نصب پد نرم لبه روی کاور سنسور و نگاه کردن از میان حلقه XCP برای تایید تراز مرکزی سنسور و عدم چرخش بایت‌بلاک',
              en: 'Place soft foam edge cushion on sheathed sensor and sight directly through XCP ring to verify centered alignment without rod twist',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-pos-c3',
            text: {
              fa: 'انتخاب پارامتر دوز دستگاه مطابق IFU سازنده و تفاوت حساسیت سنسور RVG با پلیت PSP طبق جدول تاییدشده کلینیک',
              en: 'Select exposure preset per unit IFU and clinic technique chart accounting for RVG vs. PSP receptor speed',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pos-c4',
            text: {
              fa: 'تایید تمیزی مسیر نوری/غلتک اسکنر PSP و انجام پاکسازی دوره‌ای طبق دفترچه سازنده جهت جلوگیری از خطوط سفید عمودی روی تصاویر',
              en: 'Verify clean PSP scanner rollers/optical path per manufacturer maintenance schedule to avoid linear dropout artifacts',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-pos-sec-workflow',
        title: { fa: 'بخش ۳: پوزیشن‌دهی، پردازش دیجیتال و پیشگیری از آرتیفکت‌ها', en: 'Section 3: Positioning, Digital Processing & Artifact Prevention' },
        items: [
          {
            id: 'rad-pos-s1',
            text: {
              fa: 'قرارگیری صحیح گیرنده (سمت فعال رو به پرتو ایکس، بدون خم‌شدگی) و هدایت سیم RVG به سمت گوشه دهان بدون کشش؛ مماس کردن کالیماتور با حلقه XCP',
              en: 'Seat receptor active-side toward tube without bending, route RVG cable passively out commissure, and align collimator flush against XCP ring',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pos-s2',
            text: {
              fa: 'در سیستم PSP: پس از اکسپوز، ضدعفونی سطح بیرونی پاکت پیش از باز کردن یا تخلیه تمیز بدون دستکش آلوده روی پلیت، و اسکن فوری در نور کم جهت جلوگیری از محوشدگی تصویر',
              en: 'For PSP systems: disinfect or cleanly peel barrier without touching plate with contaminated gloves, and scan promptly under dimmed ambient light to prevent latent image fading',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pos-s3',
            text: {
              fa: 'اطمینان از پاکسازی کامل نوری (Erase cycle) پلیت PSP پس از اسکن جهت جلوگیری از تصویر مضاعف (Double exposure)، و در صورت خطای تصویر، تشخیص دقیق علت هندسی یا پردازشی پیش از هر تکرار ضروری',
              en: 'Verify complete optical erasure of PSP plates post-scan to prevent double exposure; if an image is non-diagnostic, pinpoint the exact geometric or processing fault before any essential repeat',
            },
            sourceRef: 'chiu-2008-psp',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'rad-pos-sec-postop',
        title: { fa: 'بخش ۴: عیب‌یابی هدفمند، کفایت تشخیصی و مستندسازی QA', en: 'Section 4: Troubleshooting, Diagnostic Adequacy & QA Logging' },
        items: [
          {
            id: 'rad-pos-c5',
            text: {
              fa: 'اجتناب از دستکاری بیش از حد کنتراست/تیزکنندگی (Sharpening) نرم‌افزاری که می‌تواند خطوط تیره مصنوعی شبیه پوسیدگی یا شکستگی ایجاد کند (آرتیفکت پردازش دیجیتال)',
              en: 'Avoid excessive digital sharpening/contrast filtering that can generate artificial Mach/halo radiolucencies mimicking caries or root fractures',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-pos-c6',
            text: {
              fa: 'بازنشستگی فوری پلیت‌های PSP دارای خش عمیق یا لایه‌لایه شدن حاشیه که بر ناحیه تشخیصی سایه می‌اندازند، و ثبت علت هر تکرار در لاگ QA کلینیک',
              en: 'Retire PSP plates with deep emulsion scratches or peeling edges interfering with diagnosis, and log every retake cause in the clinic QA register',
            },
            sourceRef: 'chiu-2008-psp',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-pos-c7',
            text: {
              fa: 'تایید چپ/راست و جهت درست تصویر در نرم‌افزار (عدم آینه‌ای‌شدن اشتباه) پیش از بستن پرونده تصویربرداری بیمار',
              en: 'Confirm accurate anatomic orientation (no accidental horizontal/vertical software flip) before saving the study',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-pos-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مقایسه سنسورهای دیجیتال مستقیم (CMOS/CCD) و صفحات فسفری (PSP)', en: '1. Direct Digital Sensors (CMOS/CCD) vs. Photostimulable Phosphor (PSP) Plates' },
        body: {
          fa: 'هر دو سیستم دیجیتال داخل دهانی دوز تابشی را نسبت به فیلم‌های قدیمی کاهش می‌دهند، اما ویژگی‌های فیزیکی و خطاهای متفاوتی دارند. سنسورهای CMOS/CCD تصویر فوری ارائه می‌دهند ولی ضخیم‌تر، صلب و دارای کابل هستند (محدودیت فضا در کام کوتاه و آسیب‌پذیری در برابر خم‌شدن). صفحات PSP نازک و بدون سیم شبیه فیلم هستند اما نیازمند پاکت ضدنور، جابجایی ظریف بدون خش و اسکن لیزری و پاکسازی نوری پس از هر بار استفاده می‌باشند.',
          en: 'Both intraoral digital modalities lower dose compared with legacy film, yet carry distinct handling risks. Rigid CMOS/CCD sensors deliver instant images but have thicker housings and fragile cables vulnerable to biting or bending. Wireless PSP plates offer flexible arch placement but require light-tight barrier envelopes, scratch-free handling, timely laser scanning, and complete optical erasure between patients.',
        },
        bullets: [
          {
            fa: 'در هر دو سیستم، محدوده پویا (Dynamic range) دیجیتال وسیع است؛ اما بیش‌اکسپوزی شدید همچنان در CMOS باعث اشباع سیاهی (Blooming/Burnout) و در PSP باعث افزایش دوز پنهان بیمار (Dose creep) می‌شود.',
            en: 'Because digital systems automatically rescale brightness, mild overexposure may look acceptable while silently increasing patient dose ("dose creep"), whereas severe overexposure saturates CMOS sensors (burnout).',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'chiu-2008-psp', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-pos-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اصول پوزیشن‌دهی استاندارد و کاربرد جدول عیب‌یابی', en: '2. Core Positioning Principles & Pre-Retake Audit' },
        body: {
          fa: 'پوزیشن‌دهی صحیح بر تراز هم‌زمان سه محور استوار است: (۱) موازی بودن صفحه گیرنده با محور طولی دندان، (۲) قرارگیری صفحه اکلوزال موازی سطح افق یا عمودی مناسب هولدر، و (۳) مرکزیت و چرخش هم‌شکل سیلندر مستطیلی با حلقه راهنمای XCP.',
          en: 'Predictable intraoral positioning aligns three axes concurrently: (1) receptor parallel to the tooth long axis, (2) occlusal plane oriented consistently with the XCP bite block, and (3) rectangular collimator aligned both centrally and rotationally flush with the XCP ring.',
        },
        bullets: [
          {
            fa: 'پیش از خروج از دهان یا فشار شاسی، خط میانی بایت‌بلاک و حلقه XCP را از بیرون دهان نگاه کنید تا چرخش پنهان هولدر در گونه/زبان مشخص شود.',
            en: 'Visually check the external XCP rod and ring from the front and side after the patient closes to spot hidden intraoral holder rotation.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-pos-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های فیزیکی گیرنده و ممنوعیت تکرار زیبایی‌شناختی', en: '3. Receptor Physical Limits & Prohibition of Cosmetic Retakes' },
        body: {
          fa: 'سنسورهای RVG نباید با فشار انگشت یا بستن اجباری فک خم شوند؛ همچنین پلیت‌های PSP پس از ترک لایه فسفری دیگر نباید استفاده شوند. هر تصویر پس از ثبت باید صرفاً بر پایه «کفایت تشخیصی برای سوال بالینی» قضاوت شود و نه معیارهای زیبایی‌شناختی کادر کامل، تا نرخ تکرار و دوز بیمار مطابق ALARA پایین بماند.',
          en: 'Rigid CMOS sensors must never be bent under biting pressure, and cracked or delaminating PSP plates must be removed from service. Post-acquisition review must judge clinical diagnostic adequacy—never repeating an exposure merely to make margins look prettier when the clinical question is already resolved.',
        },
        bullets: [
          {
            fa: 'اگر خطای جزئی نرم‌افزاری مانند کجی خفیف افق تصویر رخ داده، چرخش دیجیتال در نرم‌افزار بدون هیچ پرتودهی مجدد مسئله را حل می‌کند.',
            en: 'Purely rotational orientation flaws in a complete diagnostic image can be corrected digitally in software without re-exposing the patient.',
          },
        ],
        sourceIds: ['ada-radiation-safety-2024', 'chiu-2008-psp'],
      },
      {
        id: 'rad-pos-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. تطبیق پوزیشن با محدودیت‌های آناتومیک بیمار', en: '4. Adapting Receptor Placement to Patient Anatomy' },
        body: {
          fa: 'توروس ماندیبولار، کف دهان کم‌عمق، کام گنبدی کوتاه، زبان بزرگ و رفلکس گگ عوامل اصلی کج شدن گیرنده هستند. جایگذاری گیرنده به سمت مرکز زبان یا میانه کام (دورتر از ریشه‌های دندان) فضا را آزاد کرده و راحتی بیمار را بهبود می‌بخشد.',
          en: 'Mandibular tori, shallow floor of mouth, shallow palates, large tongue musculature, and strong gag reflexes drive receptor tipping. Seating the receptor medially beneath the tongue or toward the palatal midline relieves gingival impingement and preserves parallel alignment.',
        },
        bullets: [
          {
            fa: 'استفاده از پدهای فومی نرم در لبه پایینی سنسور در ناحیه پرمولر و مولر پایین به‌طور محسوسی تحمل بیمار را افزایش می‌دهد.',
            en: 'Attaching soft adhesive foam cushions along the gingival sensor border substantially improves comfort in mandibular molar regions.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-pos-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. مراقبت از پلیت PSP، پاکت‌های ضدنور و کنترل عفونت', en: '5. PSP Plate Care, Light-Tight Pouches & Infection Prevention' },
        body: {
          fa: 'مطالعه Chiu و همکاران (۲۰۰۸) آرتیفکت‌های پلیت‌های PSP (۶۴۳ مورد در ۱۵٬۹۱۲ اسکن) را به سه دسته خطاهای اپراتور (شایع‌ترین، ۵۵۴ مورد)، نقص‌های پلیت (۶۰ مورد) و خطاهای اسکنر (۲۹ مورد) دسته‌بندی کرد و نشان داد تکنیک اصلاح‌شده پوشش با دو نوار چسب دوطرفه در اطراف کاور پلیت، فرسودگی فیزیکی پلیت‌ها را حدود ۲۰٪ کاهش می‌دهد.',
          en: 'Chiu et al. (2008) classified 643 PSP artifacts across 15,912 scans into operator errors (most frequent, n = 554), plate defects (n = 60), and scanning errors (n = 29), reporting that a modified covering technique using two double-sided tape strips around the plate cover reduced physical wear-and-tear artifacts by roughly 20%.',
        },
        bullets: [
          {
            fa: 'طبق راهنمای CDC، هنگام خارج کردن پلیت PSP از پاکت آلوده، نباید دستکش آلوده با پلیت خام تماس یابد؛ پلیت پس از خروج مستقیم وارد اسکنر تمیز شده و پس از اتمام پاکسازی نوری در پاکت جدید قرار می‌گیرد.',
            en: 'Per CDC workflow, disinfect or peel the barrier envelope without allowing contaminated gloves to touch the bare PSP plate before laser scanning and subsequent re-pouching.',
          },
        ],
        sourceIds: ['chiu-2008-psp', 'cdc-infection'],
      },
      {
        id: 'rad-pos-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. پردازش صحیح تصویر دیجیتال و پیشگیری از آرتیفکت‌ها', en: '6. Digital Image Processing & Artifact Prevention' },
        body: {
          fa: 'در سیستم‌های PSP، تاخیر در اسکن پلیت پس از اکسپوز یا قرار گرفتن در معرض نور روشن اتاق پیش از اسکن باعث محوشدگی (Fading) تصویر نهفته و کاهش کنتراست می‌شود. در سمت نرم‌افزاری نیز اعمال بیش از حد فیلترهای تیزکننده (Sharpening) می‌تواند هاله‌های رادیولوسنت مصنوعی کنار پرکردگی‌های فلزی ایجاد کند که با پوسیدگی ثانویه اشتباه گرفته می‌شوند (خطای Mach band / نرم‌افزاری).',
          en: 'In PSP workflows, delayed readout or bright ambient room light exposure prior to scanning fades the latent phosphor signal and degrades contrast. On digital monitors, excessive edge-enhancement filters can create artificial radiolucent halos adjacent to metallic restorations that mimic recurrent caries.',
        },
        bullets: [
          {
            fa: 'همواره از پاکسازی کامل پلیت پس از اسکن اطمینان یابید؛ در غیر این صورت دو تصویر روی یک پلیت می‌افتند (Double exposure).',
            en: 'Confirm the optical erase cycle finishes completely after scanning; incomplete erasure causes superimposed double-exposure images.',
          },
        ],
        sourceIds: ['chiu-2008-psp', 'white-pharoah-rad'],
      },
      {
        id: 'rad-pos-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. بازبینی کیفیت تصویر، جهت‌یابی صحیح و تحلیل نرخ تکرار', en: '7. Image QA Verification, Orientation & Retake Auditing' },
        body: {
          fa: 'به‌محض نمایش تصویر، وضوح کورتکس‌ها، کنتراست عاج-مینا، نبود خطوط خش/غلتک اسکنر روی ناحیه هدف، و صحت جهت‌یابی دندان‌ها (راست در برابر چپ، بالا در برابر پایین) را کنترل کنید. در موارد اکسپوز معکوس پلیت PSP، علامت هلالی/نشانگر فلزی یا الگوی حاشیه پاکت با کاهنده شدید دوز (تصویر کم‌کنتراست و معکوس) آشکار می‌شود.',
          en: 'Immediately inspect displayed radiographs for sharp osseous trabeculae, enamel-dentin contrast, absence of scanner streak/scratch overlays in the ROI, and accurate left/right orientation. Backward PSP insertion produces characteristic faint underexposed images with foil/tab markings.',
        },
        bullets: [
          {
            fa: 'بررسی دوره‌ای پلیت‌های PSP با اسکن یکدست در نور کم جهت شناسایی و کنار گذاشتن پلیت‌های خش‌دار.',
            en: 'Periodically screen PSP plates for scratches, bite marks, and delamination to retire compromised plates early.',
          },
        ],
        sourceIds: ['chiu-2008-psp', 'white-pharoah-rad'],
      },
      {
        id: 'rad-pos-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. آرتیفکت‌های اختصاصی پلیت‌های PSP و سنسورهای دیجیتال', en: '8. Specific PSP Plate & Digital Sensor Artifacts' },
        body: {
          fa: 'برخی آرتیفکت‌های رایج مستقیماً ناشی از جابجایی نادرست گیرنده هستند: خط هلالی تیره ناشی از فشار ناخن یا خم شدن پلیت PSP؛ لکه‌های سفید نقطه‌ای ناشی از گردوغبار یا باقی‌مانده ضدعفونی‌کننده روی پلیت یا آینه اسکنر؛ خطوط خطی سفید/سیاه به دلیل خراش پوشش فسفر یا کثیفی غلتک؛ و تصویر بسیار رنگ‌پریده از نشت نور پاکت پیش از اسکن.',
          en: 'Handling mistakes create recognizable artifact signatures: crescent-shaped black lines from fingernail pressure or plate bending; bright white dots from dust or dried disinfectant on plate/scanner optics; linear tracks from emulsion scratches or dirty transport rollers; and washed-out fading from premature light exposure.',
        },
        bullets: [
          {
            fa: 'در سنسورهای RVG، شکستگی کابل داخلی یا آسیب کریستال سنسور در اثر گاز گرفتن باعث ایجاد نوارهای سیاه/سفید عمودی یا قطعی کل تصویر می‌شود.',
            en: 'In wired CMOS/CCD sensors, internal cable kinking or crystal fracture from biting produces band dropouts or complete signal failure.',
          },
        ],
        sourceIds: ['chiu-2008-psp', 'white-pharoah-rad'],
      },
      {
        id: 'rad-pos-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. ماتریس عیب‌یابی فوری خطاهای هندسی و دیجیتالی', en: '9. Chairside Geometric & Digital Error Troubleshooting Matrix' },
        body: {
          fa: 'پیش از هر تصمیم به تکرار، علت دقیق خطا را با یکی از اصلاحات زیر منطبق کنید: کوتاه‌شدگی (زاویه عمودی زیاد یا خم‌شدگی -> کاهش زاویه/هولدر پارالل)؛ کشیدگی (زاویه عمودی کم -> افزایش زاویه عمودی و موازی‌سازی)؛ Cone-cut (انحراف یا چرخش مخروط از حلقه -> مرکز کردن کامل PID با حلقه XCP)؛ همپوشانی کانتکت (زاویه افقی غلط -> هدایت موازی پرتو میان تماس‌ها)؛ برش اپکس (قرارگیری کم‌عمق سنسور -> جابجایی سنسور به میانه کام/کف دهان و بستن محکم بایت‌بلاک).',
          en: 'Before any repeat, map the visible fault to one exact fix: Foreshortening (excess vertical angle or bent receptor -> reduce vertical angle / use rigid paralleling); Elongation (insufficient vertical angle -> increase vertical angle / align parallel); Cone-cut (PID off-center or rotated -> align PID flush with XCP ring); Horizontal overlap (bad horizontal angle -> aim parallel through contacts); Truncated apex (shallow sensor -> seat toward palatal/lingual midline and bite firmly).',
        },
        bullets: [
          {
            fa: 'اگر نوار سفید افقی/عمودی ثابت روی همه تصاویر PSP ظاهر می‌شود، اسکنر PSP را پیش از گرفتن گرافی مجدد تمیز و تست کنید تا بیمار بی‌جهت دوباره پرتودهی نشود.',
            en: 'If an identical linear artifact recurs across multiple PSP images, clean and test the PSP laser scanner before re-exposing the patient.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'chiu-2008-psp'],
      },
      {
        id: 'rad-pos-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. حفاظت از سنسور، کنترل عفونت و ایمنی پرتوی در تکرارها', en: '10. Sensor Integrity, Infection Control & Retake Radiation Safety' },
        body: {
          fa: 'پایش مداوم نرخ و علل تکرار رادیوگرافی (Retake audit) از دوز تجمعی غیرضروری بیماران می‌کاهد. هرگز برای «نوسازی» تصویر با خطای جزئی حاشیه‌ای اکسپوز مجدد انجام ندهید. همچنین هرگونه ضدعفونی پلیت PSP یا سنسور RVG باید منحصراً با مواد مجاز در بروشور سازنده انجام گیرد تا لایه فسفر یا درز عایق الکترونیکی آسیب نبیند.',
          en: 'Continuous monitoring of retake rates and root causes cuts unnecessary patient exposure. Never repeat exposure merely to polish peripheral aesthetics when diagnostic information is intact. Only use EPA disinfectants approved in the receptor/plate manufacturer IFU to prevent phosphor layer erosion or electronic housing leaks.',
        },
        bullets: [
          {
            fa: 'در تمام مراحل اکسپوز اصلاحی، رعایت فاصله ≥۲ متر و زاویه ۹۰°–۱۳۵° یا ایستادن اپراتور پشت دیوار سربی الزامی است.',
            en: 'Maintain ≥2 m distance at 90°–135° or shielded barrier positioning on every exposure including necessary repeats.',
          },
        ],
        sourceIds: ['cdc-infection', 'ada-radiation-safety-2024', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-pos-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت لاگ تکرار، سلامت تجهیزات و چرخه نگهداری PSP', en: '11. Retake QA Logging, Equipment Status & Plate Lifecycle Tracking' },
        body: {
          fa: 'هر مورد رادیوگرافی غیرقابل تشخیص و تکرارشده باید با ذکر علت (خطای پوزیشن، حرکت بیمار، آرتیفکت پلیت/اسکنر یا برش ناحیه هدف) در لاگ تضمین کیفیت کلینیک ثبت گردد تا الگوهای نیازمند آموزش یا تعمیر اسکنر شناسایی شوند.',
          en: 'Record every rejected exposure and its root cause (positioning fault, patient motion, plate scratch, or scanner glitch) in the clinic QA log to guide operator training and equipment servicing.',
        },
        bullets: [
          {
            fa: 'ثبت تاریخ بازرسی سنسورها، تعویض پاکت‌های معیوب و کالیبراسیون اسکنر PSP در پرونده فنی کلینیک.',
            en: 'Maintain inspection dates for sensor cables, PSP plate retirements, and scanner maintenance logs.',
          },
        ],
        sourceIds: ['iaea-rpop-dental', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'تصویر واضح بدون آرتیفکت مخدوش‌کننده PSP (خش، تاریکی لبه، نورخوردگی یا خط اسکنر) و با جهت‌یابی صحیح راست/چپ', en: 'Verify clear image free of disabling PSP artifacts (scratches, bending creases, light fog, scanner tracks) and accurate R/L orientation' },
      { fa: 'عدم تکرار گرافی بدون تشخیص علت خطای قبلی و اجتناب از تکرار صرفاً برای زیبایی حاشیه‌ای', en: 'Never repeat an exposure without diagnosing the exact prior error, and never repeat solely for cosmetic perfection' },
    ],
    troubleshooting: [
      { fa: 'جدول اقدام فوری: کوتاه‌شدگی -> کاهش زاویه عمودی/پارالل؛ کشیدگی -> افزایش زاویه عمودی؛ Cone-cut -> مرکز کردن PID با حلقه XCP؛ افتادگی اپکس -> استقرار عمیق‌تر در میانه کام/کف دهان؛ کدرشدن PSP -> اسکن فوری و پاکسازی نوری کامل', en: 'Quick-fix matrix: Foreshortening -> decrease vertical angle/paralleling; Elongation -> increase vertical angle; Cone-cut -> flush-center PID on XCP ring; Cut apex -> seat deeper toward palatal/lingual midline; Faded/double PSP -> prompt dim-light scan & full erase cycle' },
    ],
    documentation: [
      { fa: 'ثبت علت هرگونه تکرار تصویر (Retake QA log) و پیگیری سلامت فیزیکی پلیت‌های PSP و سنسورهای RVG در دفتر نگهداری کلینیک', en: 'Log exact reason for any rejected/retaken exposure in the clinic QA audit and track PSP/RVG physical inspection status' },
    ],
    safetyNotes: [
      {
        fa: 'سنسور صلب RVG و پلیت PSP هرگز نباید خم شوند؛ هرگونه تماس با غشای مخاطی نیازمند کاور سد یک‌بارمصرف و ضدعفونی سطح متوسط مطابق IFU است.',
        en: 'Never bend rigid RVG sensors or crease PSP plates; intraoral use requires single-use barriers and IFU-compatible intermediate-level disinfection.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تکرار گرافی با همان تنظیمات قبلی بدون تشخیص خطا، برعکس گذاشتن پلیت PSP داخل پاکت، یا رها کردن پلیت در نور روشن پیش از اسکن.',
        en: 'Retaking radiographs without modifying the faulty parameter, loading PSP plates backward, or exposing un-scanned plates to bright room light.',
      },
    ],
    sourceIds: ['white-pharoah-rad', 'chiu-2008-psp', 'cdc-infection', 'ada-radiation-safety-2024', 'iaea-rpop-dental', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['positioning', 'psp', 'rvg', 'artifacts', 'foreshortening', 'cone-cut', 'پوزیشن دهی', 'آرتیفکت'],
  }),
];
