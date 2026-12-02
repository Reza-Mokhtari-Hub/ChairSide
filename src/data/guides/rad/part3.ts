import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RADIOLOGY_GUIDES_PART3: ClinicalGuide[] = [
  // =========================================================================
  // 6. rad-protection (equipment) — Radiation Protection, ALARA/ALADA & Contemporary Shielding
  // =========================================================================
  buildGuide({
    id: 'rad-protection',
    specialtyId: 'radiology',
    subcategoryId: 'rad-protection',
    guideType: 'equipment',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'حفاظت پرتوی، اصول ALARA/ALADA و شیلدینگ معاصر',
      en: 'Radiation Protection, ALARA/ALADA & Contemporary Shielding Policy',
    },
    englishTerminology: 'ICRP Justification/Optimization, Rectangular Collimation, Operator Safety & ADA 2024 Shielding',
    summary: {
      fa: 'چارچوب جامع حفاظت در برابر پرتوهای یونیزان در دندانپزشکی شامل سه رکن ICRP 103 (توجیه، بهینه‌سازی ALARA/ALADA و حدود دوز شغلی)، معیارهای انتخاب بالینی ADA/FDA و رد غربالگری تقویمی، توصیه معاصر ADA (2024) و AAOMR (2023) درباره کنار گذاشتن پیش‌بند و طوق تیروئید روتین، کالیمیشن مستطیلی، قانون فاصله و زاویه اپراتور (NCRP 177)، ملاحظات کودکان و بارداری و تضمین کیفیت/سطوح مرجع تشخیصی (DRLs).',
      en: 'Comprehensive dental radiation safety framework covering ICRP 103 pillars (Justification, ALARA/ALADA Optimization, Occupational/Public Dose Limits), ADA/FDA clinical selection criteria rejecting calendar-based routine intervals, contemporary ADA (2024) and AAOMR (2023) discontinuation of routine patient aprons and thyroid collars, rectangular collimation, NCRP 177 operator distance/barrier rules, pediatric/pregnancy safeguards, and IAEA DRL/QA governance.',
    },
    description: {
      fa: 'اصول پایه فیزیک حفاظت پرتوی برای بیمار و تیم درمان، به‌روزرسانی علمی شیلدینگ بیمار، کنترل کیفیت دستگاه‌های پرتودهی و مستندسازی دوزیمتری.',
      en: 'Clinical and occupational ionizing radiation protection principles, updated patient-shielding evidence, X-ray equipment QA governance, and dosimetry documentation.',
    },
    purpose: {
      fa: 'رساندن دوز تجمعی پرتو به بیمار و پرسنل به پایین‌ترین حد قابل دستیابی با حفظ کیفیت تشخیصی لازم، و پیشگیری کامل از اکسپوزهای بی‌مورد و نگهداری غیرعلمی شیلدینگ.',
      en: 'Keep cumulative patient and staff ionizing radiation exposure as low as diagnostically acceptable while preventing unjustified screening exams and counterproductive shielding practices.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Scan',
    indications: [
      {
        fa: 'اجرا در تمام مراحل تجویز، آماده‌سازی، اکسپوز و کنترل کیفی تصویربرداری داخل دهانی، پانورامیک، سفالومتری و CBCT در کلینیک.',
        en: 'Mandatory governance across every stage of ordering, staging, exposing, and auditing intraoral, panoramic, cephalometric, and CBCT imaging.',
      },
    ],
    contraindications: [
      {
        fa: 'تجویز روتین و دوره‌ای رادیوگرافی بر اساس تقویم زمانی ثابت برای همه بیماران بدون معاینه بالینی و شرح‌حال اختصاصی.',
        en: 'Routine calendar-based radiographic screening schedules applied uniformly without patient history, clinical exam, and caries/periodontal risk assessment.',
      },
      {
        fa: 'نگه داشتن گیرنده تصویر (سنسور یا پلیت PSP) در دهان بیمار یا نگه داشتن هد دستگاه اشعه ایکس با دست توسط پرسنل یا دندانپزشک حین اکسپوز.',
        en: 'Hand-stabilization of intraoral sensors/PSP plates or the X-ray tubehead by dental healthcare personnel during exposure.',
      },
    ],
    patientFactors: [
      {
        fa: 'کودکان و نوجوانان (EC RP 136 / AAOMR 2013): به دلیل حساسیت پرتوی بالاتر بافت‌های در حال تقسیم و سال‌های بیشتر پیش‌رو برای بروز اثرات تصادفی، سخت‌گیری بیشتر در توجیه بالینی، کوچک‌ترین FOV/سایز گیرنده و انتخاب مد کودک مطابق IFU دستگاه الزامی است.',
        en: 'Children & adolescents (EC RP 136 / AAOMR 2013): higher mitotic radiosensitivity and longer remaining lifespan elevate stochastic risk, requiring strict clinical justification, minimal FOV/receptor size, and IFU-validated pediatric presets.',
      },
      {
        fa: 'بیماران باردار: مطابق راهنمای EC RP 136 و ADA، دوز جنینی ناشی از رادیوگرافی ضروری دندانپزشکی ناچیز است و بارداری مانع انجام گرافی‌های تشخیصی ضروری و اورژانسی نمی‌شود؛ در عین حال غربالگری بارداری، توجیه بالینی و بهینه‌سازی ALARA همواره انجام شده و اقدامات الکتیو غیرضروری به تعویق می‌افتند.',
        en: 'Pregnant patients: per EC RP 136 and ADA, fetal radiation dose from justified dental radiography is negligible and pregnancy is never a contraindication to essential or urgent imaging; verify pregnancy status, document urgency, apply ALARA optimization, and defer elective exposures.',
      },
      {
        fa: 'پرسنل باردار کلینیک (EC RP 136 / NCRP): پس از اعلام بارداری به مسئول ایمنی کلینیک، شرایط کار باید به‌گونه‌ای تنظیم شود که دوز تجمعی جنین از حد مجاز عموم (۱ میلی‌سیورت در دوره بارداری) فراتر نرود و پایش دوزیمتر فردی به‌طور مستمر بررسی شود.',
        en: 'Pregnant dental staff (EC RP 136 / NCRP): upon voluntary occupational declaration, work duties and barrier compliance must ensure fetal dose does not exceed the 1 mSv public threshold across gestation with ongoing dosimetry monitoring.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'کالیماتور مستطیلی متناسب با گیرنده تصویر روی سیلندر دستگاه اشعه ایکس داخل‌دهانی و هولدر XCP بدون دخالت دست پرسنل',
        en: 'Rectangular beam collimator matched to receptor size on intraoral PID and rigid XCP aiming holders eliminating hand-holding',
      },
      {
        fa: 'دوزیمتر شخصی کالیبره‌شده (TLD یا OSL) برای پرسنل در معرض پرتو و سپر پس‌تابش یکپارچه (Backscatter shield) در صورت استفاده از واحدهای پرتابل دستی مجاز',
        en: 'Calibrated personal radiation dosimeters (TLD/OSL) for occupationally exposed personnel and integral backscatter shield on approved handheld portable units',
      },
    ],
    materials: [
      {
        fa: 'دیوار/پارتیشن حفاظتی دارای پنجره دید بیمار (یا مسیر تخلیه ≥۱.۸–۲ متر در زاویه ۹۰°–۱۳۵°) و تابلوهای هشدار ایمنی پرتو مطابق مقررات محلی',
        en: 'Shielded operator barrier with direct patient sightline (or ≥1.8–2 m / 6 ft standoff zone at 90°–135°) and regulatory radiation signage',
      },
      {
        fa: 'شیلدهای سربی یا معادل غیرسربی صرفاً در صورت الزام قانونی محلی (نگهداری به‌صورت آویزان صاف روی چوب‌لباسی مخصوص بدون تاخوردگی)؛ مطابق ADA 2024 در نبود الزام قانونی، شیلدینگ روتین بیمار کنار گذاشته شده است.',
        en: 'Lead or lead-equivalent aprons/collars stored flat on dedicated hangers solely where local statutes still mandate them; per ADA (2024), routine patient shielding is discontinued unless overridden by local law.',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'اطمینان از نصب کالیماتور مستطیلی، تایید بازبینی فیزیک پزشکی و سطوح مرجع تشخیصی (DRLs) دستگاه، نبود افتادگی بازوی تیوب (Drift)، و انتخاب تنظیمات دوز منحصراً از جدول تاییدشده بروشور سازنده (IFU) و پروتکل کلینیک (بدون تجویز عددی kVp/mA/ثانیه دلخواه).',
        en: 'Confirm rectangular collimator attachment, active physics QA/DRL compliance, stable tubehead arm without drift, and exposure settings selected strictly from manufacturer IFU and clinic-validated technique charts (never invented kVp/mA/time values).',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-prot-p1',
        text: {
          fa: 'تایید رکن توجیه ICRP 103: انجام معاینه بالینی و شرح‌حال پیش از درخواست گرافی و اجتناب کامل از فواصل روتین تقویمی بی‌اساس',
          en: 'Verify ICRP 103 Justification: complete clinical exam and history before ordering imaging and reject blanket calendar-based routine radiographs',
        },
        sourceRef: 'icrp-103-2007',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-p2',
        text: {
          fa: 'غربالگری وضعیت بارداری بیمار و ارزیابی ملاحظات مضاعف سنی در کودکان و نوجوانان پیش از انتخاب مد اسکن یا نوع گرافی',
          en: 'Screen patient pregnancy status and apply heightened pediatric radiosensitivity justification prior to selecting modality or preset',
        },
        sourceRef: 'ec-rp136-2004',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-p3',
        text: {
          fa: 'اعمال سیاست معاصر شیلدینگ ADA (۲۰۲۴) و AAOMR (۲۰۲۳): عدم استفاده روتین از پیش‌بند سربی و طوق تیروئید در تصویربرداری داخل دهانی، پانورامیک، سفالومتری و CBCT (با رعایت هر قانون محلی لازم‌الاجرا)',
          en: 'Apply contemporary ADA (2024) & AAOMR (2023) shielding policy: discontinue routine lead aprons and thyroid collars across intraoral, panoramic, cephalometric, and CBCT imaging unless local regulations mandate otherwise',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-p4',
        text: {
          fa: 'بررسی سلامت مکانیکی بازوی تیوب (نبود لقی/Drift)، نصب کالیماتور مستطیلی و تنظیم دوز مطابق جدول تاییدشده IFU دستگاه و پروتکل کلینیک',
          en: 'Check mechanical arm stability (no drift), confirm rectangular collimator alignment, and verify IFU/clinic-validated preset prior to patient entry',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-prot-s1',
        text: {
          fa: 'استفاده از گیرنده دیجیتال سریع و کالیمیشن مستطیلی دقیق با هولدر XCP؛ پرهیز مطلق از نگه داشتن سنسور یا تیوب با دست پرسنل',
          en: 'Use digital receptors with rectangular collimation and rigid XCP aiming holders; strictly forbid hand-holding receptors or tubeheads by staff',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-s2',
        text: {
          fa: 'تخلیه اتاق از افراد غیرضروری و استقرار اپراتور پشت دیوار حفاظتی یا حداقل ۱.۸–۲ متر (۶ فوت) دورتر در زاویه ۹۰°–۱۳۵° نسبت به محور پرتو اولیه حین فشردن مستمر شاسی اکسپوز',
          en: 'Clear non-essential persons from room and position operator behind shielded barrier or ≥1.8–2 m (6 ft) away at 90°–135° to primary beam while holding dead-man switch continuously',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-s3',
        text: {
          fa: 'در دستگاه‌های پرتابل دستی مجاز: بررسی سلامت سپر پس‌تابش یکپارچه و استقرار اپراتور مستقیماً پشت مخروط سپر مطابق IFU سازنده و مجوز کلینیک',
          en: 'When using approved handheld portable units, verify intact backscatter shield and position operator strictly within the shielded zone per manufacturer IFU and local license',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-prot-s4',
        text: {
          fa: 'اعمال مهار تکرار (Retake restraint): اگر تصویر دیجیتال پاسخ بالینی را می‌دهد، تکرار گرافی صرفاً برای زیبایی یا کامل‌سازی لبه‌های غیرهدف ممنوع است.',
          en: 'Enforce retake restraint: never repeat an exposure solely for cosmetic border alignment when the target diagnostic question is clearly resolved',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    checklistSections: [
      {
        id: 'rad-prot-sec-calibration',
        title: { fa: 'بخش ۱: توجیه بالینی، معیارهای انتخاب بیمار و آماده‌سازی حفاظتی دستگاه', en: 'Section 1: Clinical Justification, Selection Criteria & Equipment Readiness' },
        items: [
          {
            id: 'rad-prot-p1',
            text: {
              fa: 'تایید رکن توجیه ICRP 103: انجام معاینه بالینی و شرح‌حال پیش از درخواست گرافی و اجتناب کامل از فواصل روتین تقویمی بی‌اساس',
              en: 'Verify ICRP 103 Justification: complete clinical exam and history before ordering imaging and reject blanket calendar-based routine radiographs',
            },
            sourceRef: 'icrp-103-2007',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-p2',
            text: {
              fa: 'غربالگری وضعیت بارداری بیمار و ارزیابی ملاحظات مضاعف سنی در کودکان و نوجوانان پیش از انتخاب مد اسکن یا نوع گرافی',
              en: 'Screen patient pregnancy status and apply heightened pediatric radiosensitivity justification prior to selecting modality or preset',
            },
            sourceRef: 'ec-rp136-2004',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-p3',
            text: {
              fa: 'اعمال سیاست معاصر شیلدینگ ADA (۲۰۲۴) و AAOMR (۲۰۲۳): عدم استفاده روتین از پیش‌بند سربی و طوق تیروئید در تصویربرداری داخل دهانی، پانورامیک، سفالومتری و CBCT (با رعایت هر قانون محلی لازم‌الاجرا)',
              en: 'Apply contemporary ADA (2024) & AAOMR (2023) shielding policy: discontinue routine lead aprons and thyroid collars across intraoral, panoramic, cephalometric, and CBCT imaging unless local regulations mandate otherwise',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-p4',
            text: {
              fa: 'بررسی سلامت مکانیکی بازوی تیوب (نبود لقی/Drift)، نصب کالیماتور مستطیلی و تنظیم دوز مطابق جدول تاییدشده IFU دستگاه و پروتکل کلینیک',
              en: 'Check mechanical arm stability (no drift), confirm rectangular collimator alignment, and verify IFU/clinic-validated preset prior to patient entry',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-prot-sec-operation',
        title: { fa: 'بخش ۲: بهینه‌سازی ALARA/ALADA، حفاظت اپراتور و کنترل تکرار', en: 'Section 2: ALARA/ALADA Optimization, Operator Safety & Retake Restraint' },
        items: [
          {
            id: 'rad-prot-s1',
            text: {
              fa: 'استفاده از گیرنده دیجیتال سریع و کالیمیشن مستطیلی دقیق با هولدر XCP؛ پرهیز مطلق از نگه داشتن سنسور یا تیوب با دست پرسنل',
              en: 'Use digital receptors with rectangular collimation and rigid XCP aiming holders; strictly forbid hand-holding receptors or tubeheads by staff',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-s2',
            text: {
              fa: 'تخلیه اتاق از افراد غیرضروری و استقرار اپراتور پشت دیوار حفاظتی یا حداقل ۱.۸–۲ متر (۶ فوت) دورتر در زاویه ۹۰°–۱۳۵° نسبت به محور پرتو اولیه حین فشردن مستمر شاسی اکسپوز',
              en: 'Clear non-essential persons from room and position operator behind shielded barrier or ≥1.8–2 m (6 ft) away at 90°–135° to primary beam while holding dead-man switch continuously',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-s3',
            text: {
              fa: 'در دستگاه‌های پرتابل دستی مجاز: بررسی سلامت سپر پس‌تابش یکپارچه و استقرار اپراتور مستقیماً پشت مخروط سپر مطابق IFU سازنده و مجوز کلینیک',
              en: 'When using approved handheld portable units, verify intact backscatter shield and position operator strictly within the shielded zone per manufacturer IFU and local license',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-prot-s4',
            text: {
              fa: 'اعمال مهار تکرار (Retake restraint): اگر تصویر دیجیتال پاسخ بالینی را می‌دهد، تکرار گرافی صرفاً برای زیبایی یا کامل‌سازی لبه‌های غیرهدف ممنوع است.',
              en: 'Enforce retake restraint: never repeat an exposure solely for cosmetic border alignment when the target diagnostic question is clearly resolved',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-prot-sec-maintenance',
        title: { fa: 'بخش ۳: دوزیمتری پرسنل، کنترل کیفی (DRL/QA) و مستندسازی قانونی', en: 'Section 3: Occupational Dosimetry, QA/DRL Audits & Regulatory Logs' },
        items: [
          {
            id: 'rad-prot-m1',
            text: {
              fa: 'بستن صحیح دوزیمتر فردی (روی یقه در سمت خارج لباس) توسط پرسنل مشمول و بازبینی فصلی گزارش‌های دوز شغلی و محدودیت کارمند باردار اعلام‌شده',
              en: 'Verify proper collar placement of personal TLD/OSL badges for monitored staff and review periodic occupational dose reports including declared pregnancy protections',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-prot-m2',
            text: {
              fa: 'پایش مداوم نرخ و علل تکرار تصویر (Retake QA audit) و مقایسه دوزهای دستگاه با سطوح مرجع تشخیصی (DRLs) در بازرسی‌های دوره‌ای فیزیک پرتویی',
              en: 'Maintain ongoing retake QA audit logs and verify equipment dose outputs against Diagnostic Reference Levels (DRLs) during scheduled physics inspections',
            },
            sourceRef: 'iaea-rpop-dental',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-prot-m3',
            text: {
              fa: 'نگهداری صاف و بدون تاخوردگی هر شیلد سربی باقیمانده (در صورت نگهداری برای قوانین محلی) و ثبت اندیکاسیون و خلاصه حفاظتی هر گرافی در پرونده بیمار',
              en: 'Hang any locally retained lead shielding flat without folding and log radiographic justification and compliance notes in the patient record',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-prot-sec-overview',
        domain: 'overview',
        title: { fa: '۱. سه رکن حفاظت پرتوی ICRP 103 و گذار به ALADA/ALADAIP', en: '1. ICRP 103 Three Pillars & Evolution from ALARA to ALADA/ALADAIP' },
        body: {
          fa: 'حفاظت در برابر پرتوهای یونیزان بر سه اصل بنیادی کمیسیون بین‌المللی حفاظت در برابر پرتو (ICRP 103, 2007) استوار است: (۱) توجیه (Justification): منفعت تشخیصی مورد انتظار باید بر ضرر احتمالی پرتو غلبه کند؛ (۲) بهینه‌سازی (Optimization / ALARA و ALADA): دوز باید تا پایین‌ترین حد معقول و قابل دستیابی از نظر تشخیصی نگه داشته شود نه آن‌قدر پایین که تصویر غیرقابل تشخیص شود؛ و (۳) اعمال حدود دوز (Application of Dose Limits): سقف‌های قانونی سالانه برای دوز شغلی پرسنل و عموم مردم اعمال می‌شود، اما برای مواجهه پزشکی بیماران حد عددی ثابت تعیین نمی‌شود زیرا توجیه بالینی فردی جایگزین سقف عددی است.',
          en: 'Radiation protection rests on three ICRP Publication 103 (2007) pillars: (1) Justification—expected diagnostic benefit must outweigh potential radiation detriment; (2) Optimization (ALARA / ALADA)—keeping doses As Low As Diagnostically Acceptable rather than degrading image quality below diagnostic threshold; and (3) Application of Dose Limits—statutory annual limits apply strictly to occupational personnel and the general public, NOT to justified patient medical exposures.',
        },
        bullets: [
          {
            fa: 'اصطلاح ALADA (As Low As Diagnostically Acceptable) و نسخه تکامل‌یافته آن در CBCT یعنی ALADAIP تاکید دارند که کاهش دوز نباید منجر به تکرار گرافی به علت تصویر بی‌کیفیت شود.',
            en: 'ALADA (As Low As Diagnostically Acceptable) and ALADAIP stress that dose reduction must never undermine diagnostic clarity and cause repeat exposures.',
          },
        ],
        sourceIds: ['icrp-103-2007', 'iaea-rpop-dental'],
      },
      {
        id: 'rad-prot-sec-indications',
        domain: 'indications',
        title: { fa: '۲. معیارهای انتخاب بالینی (ADA/AAOMR 2026 / ADA/FDA) و رد تصویربرداری تقویمی', en: '2. ADA/AAOMR (2026) & ADA/FDA Individualized Selection Criteria vs. Blanket Intervals' },
        body: {
          fa: 'مطابق راهنمای بالینی ADA/AAOMR (۲۰۲۶) در کنار ADA/FDA، IAEA و EC RP 136، تجویز رادیوگرافی باید منحصراً پس از بررسی شرح‌حال، معاینه بالینی دهان و دندان و ارزیابی خطر فردی پوسیدگی، بیماری پریودنتال و رشد تکاملی انجام شود. برنامه‌ریزی خودکار بایت‌وینگ شش‌ماهه یا سالانه برای همه بیماران، یا گرفتن پانورامیک و سری کامل پریاپیکال روتین برای بیماران جدید بدون اندیکاسیون معاینه بالینی غیرعلمی و فاقد توجیه است.',
          en: 'Per the 2026 ADA/AAOMR clinical practice guideline alongside ADA/FDA, IAEA RPOP, and EC RP 136, radiographic selection must strictly follow history taking, clinical examination, and individualized caries, periodontal, or developmental risk assessment. Fixed six-month or annual blanket bitewings for every patient or routine baseline panoramic/FMX screening in asymptomatic patients without clinical indication is scientifically unjustified.',
        },
        bullets: [
          {
            fa: 'پرسش درباره وجود گرافی‌های اخیر در مراکز دیگر پیش از درخواست تصویر جدید می‌تواند از دوز مضاعف جلوگیری کند.',
            en: 'Obtaining recent prior diagnostic radiographs from previous providers eliminates unnecessary duplicate exposure.',
          },
        ],
        sourceIds: ['ada-aaomr-2026-selection', 'ada-rad', 'iaea-rpop-dental', 'ec-rp136-2004'],
      },
      {
        id: 'rad-prot-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. به‌روزرسانی علمی شیلدینگ بیمار (ADA 2024 / AAOMR 2023 / ADA-AAOMR 2026)', en: '3. Contemporary Patient Shielding Update (ADA 2024 / AAOMR 2023 / ADA-AAOMR 2026)' },
        body: {
          fa: 'بر اساس بیانیه اجماعی ADA (۲۰۲۴)، توصیه‌های AAOMR (۲۰۲۳) و رهنمود بالینی ADA/AAOMR (۲۰۲۶)، استفاده روتین از پیش‌بندهای سربی شکمی-لگنی و طوق‌های تیروئید در حین رادیوگرافی داخل دهانی، پانورامیک، سفالومتری و CBCT دیگر توصیه نمی‌شود—از جمله در کودکان و بیماران باردار. شواهد دوزیمتری مدرن نشان می‌دهد پرتو پراکنده‌شده داخلی بدن با پیش‌بند خارجی کاهش قابل توجهی نمی‌یابد، در حالی که شیلدها می‌توانند وارد پرتو اولیه شوند، باعث ایجاد آرتیفکت و تکرار اسکن گردند، یا در دستگاه‌های دارای کنترل اتوماتیک دوز (AEC) موجب افزایش ناخواسته دوز تیوب شوند. رعایت قوانین محلی یا ایالتی لازم‌الاجرا در هر منطقه بر این توصیه مقدم است.',
          en: 'Per the ADA (2024) expert panel, AAOMR (2023) recommendations, and the ADA/AAOMR (2026) guideline, routine lead abdominal/gonadal aprons and thyroid collars are no longer recommended during intraoral, panoramic, cephalometric, or CBCT imaging—including pediatric and pregnant patients. Modern dosimetry shows internal body scatter is virtually unaffected by external aprons, while shields frequently enter the primary beam, generate retakes, or trigger unwanted tube current increases in Automatic Exposure Control (AEC) units. Overriding local or national regulations must still be respected where legally mandated.',
        },
        bullets: [
          {
            fa: 'در دستیاران و مراقبین همراه بیمار که ناگزیر در اتاق می‌مانند (مثلاً والد کودک ناتوان)، پوشش پیش‌بند محافظ برای فرد همراه همچنان کاربرد ایمنی شغلی/عمومی دارد.',
            en: 'Caregivers or parents legally required to stay in the room to assist an unable patient should still wear a protective apron for non-patient shielding.',
          },
        ],
        sourceIds: ['ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'rad-prot-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ملاحظات ویژه: کودکان، بیماران باردار و پرسنل باردار', en: '4. Special Populations: Pediatrics, Pregnant Patients & Pregnant Staff' },
        body: {
          fa: 'کودکان و نوجوانان به علت تکثیر سلولی بالا و طول عمر باقیمانده بیشتر نسبت به دوز مشابه در بزرگسالان آسیب‌پذیری بالاتری در برابر اثرات تصادفی پرتو دارند (EC RP 136؛ AAOMR 2013). در مقابل، در رادیوگرافی ضروری دندانپزشکی، پرتو پراکنده به ناحیه لگن در بارداری ناچیز است؛ بنابراین بارداری مانع تشخیص یا درمان اورژانسی دندانی نمی‌شود، مشروط بر آنکه توجیه بالینی، عدم انجام اسکن‌های الکتیو غیرفوری و بهینه‌سازی ALARA رعایت گردد. کارمندان باردار نیز پس از اعلام رسمی مشمول محدودیت سخت‌گیرانه دوز جنینی هستند.',
          en: 'Children and adolescents exhibit substantially higher lifetime stochastic susceptibility per unit radiation dose than older adults (EC RP 136; AAOMR 2013), warranting strict indication discipline and pediatric low-dose modes. Conversely, scattered fetal dose from essential dental radiography is negligible; pregnancy never contraindicates necessary diagnostic imaging when urgently indicated, though purely elective scans are postponed. Declared pregnant workers remain protected under strict occupational fetal dose limits (1 mSv public threshold).',
        },
        bullets: [
          {
            fa: 'ممانعت از تصویربرداری ضروری در آبسه حاد یا ترومای دندانی خانم باردار می‌تواند پیامدهای عفونی خطرناک‌تری برای مادر و جنین ایجاد کند.',
            en: 'Withholding essential dental radiographs during acute odontogenic infection or trauma in pregnancy poses greater systemic clinical risk than minimal diagnostic scatter.',
          },
        ],
        sourceIds: ['ec-rp136-2004', 'aaomr-2013-ortho-cbct', 'ada-rad'],
      },
      {
        id: 'rad-prot-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. کالیمیشن مستطیلی، گیرنده‌های دیجیتال و پرهیز از اعداد دستوری ثابت', en: '5. Rectangular Collimation, Digital Speed & IFU-Based Exposure Presets' },
        body: {
          fa: 'طبق گزارش NCRP 177 و توصیه ADA 2024، جایگزینی کالیماتور گرد با کالیماتور مستطیلی متناسب با ابعاد گیرنده و بهره‌گیری از گیرنده‌های دیجیتال (CMOS/CCD/PSP) به‌طور چشمگیری حجم بافت تابش‌دیده و دوز مؤثر بیمار را کاهش می‌دهد. تنظیمات دقیق ولتاژ، جریان و زمان اکسپوز به مشخصات هر دستگاه (نوع ژنراتور DC/AC، طول مخروط، حساسیت سنسور و سن بیمار) وابسته است و این راهنما هرگز مقادیر عددی ثابت kVp/mA/ثانیه تجویز نمی‌کند؛ اپراتور باید منحصراً از بروشور سازنده (IFU) و چارت تاییدشده کلینیک استفاده نماید.',
          en: 'Per NCRP Report No. 177 and ADA (2024), replacing circular cones with receptor-matched rectangular collimation alongside digital receptors substantially shrinks irradiated tissue volume and effective patient dose. Because optimal voltage, tube current, and exposure duration depend strictly on generator technology, PID geometry, sensor sensitivity, and patient size, this reference avoids invented universal kVp/mA/seconds values and requires reliance on device IFUs and validated local technique charts.',
        },
        bullets: [
          {
            fa: 'تست پذیرش دستگاه جدید، بازرسی سالانه فیزیک پزشکی و پایش منظم بازوی تعلیق برای جلوگیری از لرزش یا افتادگی تیوب ضروری است.',
            en: 'Acceptance testing upon installation, scheduled medical physics QA, and mechanical arm checks prevent tubehead drift and unintended repeats.',
          },
        ],
        sourceIds: ['ncrp-177-2019', 'ada-radiation-safety-2024', 'iaea-rpop-dental', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-prot-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. حفاظت فیزیکی اپراتور: مانع حفاظتی، فاصله، زاویه و دستگاه‌های دستی', en: '6. Operator Safety: Shielded Barriers, Distance/Angle & Handheld Units' },
        body: {
          fa: 'در تمام اکسپوزها، هیچ فرد غیرضروری نباید داخل اتاق حضور داشته باشد و پرسنل هرگز نباید سنسور یا هد دستگاه را در دست بگیرند. طبق استاندارد NCRP 177، اپراتور باید پشت دیوار یا پارتیشن حفاظتی دارای پنجره دید بیمار بایستد؛ در صورت نبود مانع ثابت برای دستگاه دیواری داخل‌دهانی، اپراتور باید حداقل ۱.۸ تا ۲ متر (۶ فوت) از بیمار فاصله گرفته و در زاویه ۹۰ تا ۱۳۵ درجه نسبت به مسیر پرتو اولیه (خارج از مسیر پرتو و عقب‌تر از محور پرتو) قرار گیرد. در دستگاه‌های اشعه ایکس پرتابل دستی مجاز، وجود سپر پس‌تابش یکپارچه (Integral backscatter shield) و قرارگیری دقیق اپراتور در مخروط ایمن الزامی است.',
          en: 'Clear non-essential persons before every exposure and never stabilize receptors or tubeheads by hand. Per NCRP Report No. 177, operators should stand behind a structural protective barrier allowing continuous visual observation of the patient; where an interior barrier is absent for wall-mounted intraoral units, maintain at least 1.8–2 m (6 ft) distance at 90°–135° to the primary beam. When approved handheld portable units are operated, confirm an intact integral backscatter shield and follow manufacturer positioning rules.',
        },
        bullets: [
          {
            fa: 'نگه داشتن پیوسته شاسی اکسپوز (Dead-man switch) تا پایان بوق صوتی و چراغ نشانگر جهت جلوگیری از تصویر کم‌نور و نیاز به تکرار.',
            en: 'Depress the exposure button continuously until audible and visual termination cues stop so incomplete exposures do not force a retake.',
          },
        ],
        sourceIds: ['ncrp-177-2019', 'white-pharoah-rad'],
      },
      {
        id: 'rad-prot-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفی (QA)، سطوح مرجع تشخیصی (DRLs) و ممیزی تکرارها', en: '7. Quality Assurance (QA), Diagnostic Reference Levels & Retake Audits' },
        body: {
          fa: 'برنامه تضمین کیفیت (QA) مطابق رهنمود IAEA RPOP شامل پایش خطی دوز دستگاه در مقایسه با سطوح مرجع تشخیصی ملی/منطقه‌ای (DRLs)، بررسی کیفیت نمایشگر تشخیصی در نور محیطی کنترل‌شده، تست فانتوم، و ثبت نظام‌مند تمام گرافی‌های ردشده و تکرارشده (Retake analysis) برای ریشه‌یابی خطای اپراتور یا نقص تجهیزات است.',
          en: 'Under IAEA RPOP governance, a robust radiation QA program benchmarks unit outputs against national/regional Diagnostic Reference Levels (DRLs), verifies monitor calibration in subdued ambient lighting, runs phantom checks, and systematically audits rejected/retaken images to identify operator training needs or scanner/unit faults.',
        },
        bullets: [
          {
            fa: 'در نبود الزام قانونی محلی برای پیش‌بند سربی، هر شیلد باقیمانده در کلینیک باید صاف آویزان شود و از تا کردن آن که موجب شکستگی لایه محافظ و کاهش کارایی می‌شود پرهیز گردد.',
            en: 'If lead aprons remain in stock for local legal reasons or caregiver assistance, hang them flat without creasing and periodically inspect shielding integrity.',
          },
        ],
        sourceIds: ['iaea-rpop-dental', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'rad-prot-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج حفاظتی و باورهای نادرست قدیمی', en: '8. Common Radiation Safety Errors & Outdated Practices' },
        body: {
          fa: 'خطاهای پرتکرار کلینیکی شامل تجویز روتین سری کامل یا پانورامیک سالانه بدون معاینه، استفاده از پیش‌بند یا طوق تیروئید به‌گونه‌ای که داخل میدان پرتو بیفتد و تکرار CBCT/پانورامیک را تحمیل کند، ایستادن اپراتور در مسیر مستقیم پرتو اولیه یا نگه داشتن سنسور در دهان کودک/بیمار ناتوان، و تکرار گرافی‌های تشخیصی فقط برای زیباتر شدن کادر تصویر است.',
          en: 'Frequent safety pitfalls include routine annual radiographs without clinical exam, misplacing thyroid collars/aprons into the primary beam (triggering AEC dose spikes and retakes), standing in the primary beam path, hand-holding intraoral sensors, and repeating diagnostically valid exposures solely for aesthetic framing.',
        },
        bullets: [
          {
            fa: 'تغییر شدت کنتراست/روشنایی نرم‌افزاری پیش از تصمیم به تکرار: بسیاری از تصاویر کمی تیره یا روشن با تنظیم پنجره دیجیتال (Window/Level) کاملاً قابل تشخیص می‌شوند.',
            en: 'Adjust digital brightness/contrast/gamma tools before assuming an exposure failed—many minor exposure variations are fully diagnostic post-processing.',
          },
        ],
        sourceIds: ['ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ncrp-177-2019'],
      },
      {
        id: 'rad-prot-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. رفع اشکال تجهیزات حفاظتی، Drift بازو و تعارض با قوانین محلی', en: '9. Troubleshooting Tubehead Drift, Exposure Faults & Local Policy Alignment' },
        body: {
          fa: 'در صورت مشاهده حرکت خودبه‌خودی بازوی دستگاه (Tubehead drift)، باید فوراً دستگاه از مدار کار خارج شده و توسط مهندس پزشکی تنظیم شود تا از Cone-cut و برخورد با بیمار جلوگیری گردد. در خصوص شیلدینگ بیمار، اگر قوانین ایالتی یا وزارتی محلی هنوز الزام مکتوبی برای پیش‌بند سربی در موارد خاص دارند، کلینیک باید طبق دستورالعمل مکتوب قانونی خود عمل کرده و تنها پس از هم‌سویی مقرراتی، پروتکل ADA 2024 را در SOP داخلی به‌روزرسانی کند.',
          en: 'Take any unit showing tubehead suspension drift out of service immediately for biomedical tension adjustment to stop cone-cuts and mechanical hazards. Regarding shielding policy, where regional health statutes have not yet updated to match ADA (2024) / AAOMR (2023), clinics must follow governing local laws while updating internal SOPs through regulatory compliance channels.',
        },
        bullets: [
          {
            fa: 'در صورت دریافت گزارش دوز غیرعادی در دوزیمتر فردی، بررسی فوری نحوه قرارگیری بج، محل نگهداری آن در اتاق و پایش عملکرد دستگاه توسط فیزیسیست.',
            en: 'Investigate any unexpected occupational dosimetry badge reading immediately for badge storage contamination, barrier misuse, or equipment leakage.',
          },
        ],
        sourceIds: ['ncrp-177-2019', 'ada-radiation-safety-2024', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'rad-prot-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. هشدارهای ایمنی قطعی برای بیمار و تیم درمانی', en: '10. Critical Patient & Occupational Radiation Safety Mandates' },
        body: {
          fa: 'پرتوگیری تشخیصی فاقد آستانه مطلق بی‌خطر برای اثرات تصادفی فرض می‌شود (مدل احتیاطی خطی بدون آستانه LNT در حفاظت پرتوی)؛ لذا هر اکسپوز باید سود بالینی روشن داشته باشد. ایستادن در اتاق بدون مانع با فاصله کمتر از ۱.۸ متر یا در امتداد مخروط پرتو، و حذف فیزیکی نشانگرهای هشدار یا تغییر خودسرانه دوز دستگاه ایمنی بیمار و تیم را به خطر می‌اندازد.',
          en: 'Because diagnostic stochastic risk models treat no radiation dose as strictly zero-risk, every exposure demands clear diagnostic benefit. Never remain unshielded inside the operatory within 1.8 m or inline with the primary beam, never disable dead-man exposure controls, and never override IFU-validated dose charts.',
        },
        bullets: [
          {
            fa: 'رعایت موازی کنترل عفونت بر روی دکمه اکسپوز، دستگیره تیوب و سطوح لمسی اتاق پرتودهی طبق CDC (۲۰۱۶).',
            en: 'Apply CDC (2016) barrier/disinfection hygiene to exposure switches, PID cones, and X-ray control panels between every patient.',
          },
        ],
        sourceIds: ['icrp-103-2007', 'ncrp-177-2019', 'cdc-infection'],
      },
      {
        id: 'rad-prot-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی توجیه، لاگ تکرارها، دوزیمتری و انطباق قانونی', en: '11. Charting Justification, Retake Logs, Dosimetry & Regulatory Records' },
        body: {
          fa: 'در پرونده بالینی هر بیمار باید نوع گرافی، تاریخ، ناحیه، توجیه بالینی اختصاصی، تایید غربالگری بارداری در افراد در سن باروری و گزارش تفسیر ثبت گردد. در سطح مدیریت کلینیک، بایگانی نتایج فصلی دوزیمتر پرسنل (TLD/OSL)، گواهی‌های سالانه فیزیک پزشکی، کالیبراسیون DRL و دفتر ثبت علل تکرار تصویر ضروری است.',
          en: 'Patient records must capture the modality, date, region, individualized diagnostic indication, pregnancy-screening check, and full interpretation. At clinic level, maintain occupational TLD/OSL reports, annual physics QA/DRL inspection certificates, and retake audit logs per institutional policy.',
        },
        bullets: [
          {
            fa: 'ثبت شماره نسخه IFU دستگاه‌های اشعه ایکس و سیاست شیلدینگ مصوب کلینیک جهت بازرسی‌های قانونی.',
            en: 'Maintain accessible X-ray device IFUs and the clinic’s signed shielding SOP matching local health regulations.',
          },
        ],
        sourceIds: ['iaea-rpop-dental', 'ada-radiation-safety-2024', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'پایش مستمر شاخص تکرار تصاویر (Retake QA log) و انطباق خروجی دستگاه‌ها با سطوح مرجع تشخیصی (DRLs) طبق IAEA', en: 'Maintain continuous retake QA audit logs and compare equipment output against Diagnostic Reference Levels (DRLs) per IAEA' },
      { fa: 'بازبینی گزارش‌های فصلی دوزیمتری پرسنل (TLD/OSL) و تایید استفاده صحیح از کالیمیشن مستطیلی و مانع حفاظتی اپراتور', en: 'Audit periodic staff TLD/OSL dosimetry reports and verify consistent rectangular collimation and barrier positioning' },
    ],
    troubleshooting: [
      { fa: 'افتادگی یا لقی بازوی دستگاه (Tubehead drift): توقف فوری کار تا کالیبراسیون مکانیکی توسط مهندس پزشکی جهت پیشگیری از Cone-cut و خطر برخورد', en: 'Tubehead suspension drift: remove unit from clinical service until biomedical tension calibration prevents cone-cuts or injury' },
      { fa: 'تضاد سیاست شیلدینگ بیمار با مقررات منطقه‌ای: پیروی از قانون لازم‌الاجرای محلی ضمن مستندسازی و هماهنگی برای به‌روزرسانی SOP با ADA (2024)', en: 'Local statutory variance on lead aprons: adhere to governing local regulations while updating clinic compliance SOPs toward ADA (2024) evidence' },
    ],
    documentation: [
      { fa: 'ثبت توجیه بالینی فردی هر تصویربرداری در پرونده بیمار به همراه بایگانی گواهی‌های فیزیک پزشکی، DRL، دوزیمتری پرسنل و لاگ تکرارها', en: 'Record individualized radiographic justification in patient chart alongside institutional physics QA, DRL, staff dosimetry, and retake audit logs' },
    ],
    safetyNotes: [
      {
        fa: 'طبق ADA (۲۰۲۴) و AAOMR (۲۰۲۳)، استفاده روتین از پیش‌بند سربی و طوق تیروئید برای بیماران (شامل کودکان و بارداران) در نبود قانون محلی متضاد متوقف شده است؛ تمرکز اصلی ایمنی بر توجیه بالینی، کالیمیشن مستطیلی و بهینه‌سازی ALADA است.',
        en: 'Per ADA (2024) and AAOMR (2023), routine patient lead aprons and thyroid collars are discontinued (including pediatrics/pregnancy unless mandated by local law); primary dose savings come from clinical justification, rectangular collimation, and ALADA optimization.',
      },
      {
        fa: 'پرسنل هرگز نباید سنسور یا تیوب را با دست نگه دارند؛ اپراتور باید پشت مانع حفاظتی یا ≥۱.۸–۲ متر دورتر در زاویه ۹۰°–۱۳۵° قرار گیرد.',
        en: 'Never hand-hold receptors or tubeheads; operator must stand behind shielded barrier or ≥1.8–2 m (6 ft) away at 90°–135° to the primary beam.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تجویز روتین رادیوگرافی بر اساس تقویم زمانی بدون معاینه، قرار دادن طوق تیروئید داخل پرتو CBCT/پانورامیک، یا تکرار تصویر باکیفیت تشخیصی به خاطر زیبایی حاشیه.',
        en: 'Calendar-based routine screening without exam, placing thyroid shields inside CBCT/OPG beams, or repeating diagnostic images for cosmetic borders.',
      },
    ],
    sourceIds: ['icrp-103-2007', 'ada-rad', 'ada-aaomr-2026-selection', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ncrp-177-2019', 'ec-rp136-2004', 'aaomr-2013-ortho-cbct', 'iaea-rpop-dental', 'white-pharoah-rad', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['radiation protection', 'alara', 'alada', 'ada 2024', 'icrp 103', 'ncrp 177', 'حفاظت اشعه', 'شیلدینگ'],
  }),

  // =========================================================================
  // 7. rad-anatomy (anatomy) — Radiographic Anatomy, Normal Variants, Optical Illusions & Incidental Alerts
  // =========================================================================
  buildGuide({
    id: 'rad-anatomy',
    specialtyId: 'radiology',
    subcategoryId: 'rad-anatomy',
    guideType: 'anatomy',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آناتومی رادیوگرافیک طبیعی، واریانت‌ها و خطاهای تفسیری',
      en: 'Normal Radiographic Anatomy, Variants & Interpretation Pitfalls',
    },
    englishTerminology: 'Maxillary/Mandibular/OPG Landmarks, SLOB Localization, Pseudopathologies & Incidental Alerts',
    summary: {
      fa: 'مرجع سیستماتیک تفسیر آناتومی رادیوگرافیک دندان و فکین (مینا، عاج، پالپ، لامینا دورا، فضای PDL، کرست آلوئولار)، لندمارک‌های ماگزیلا و مندیبل در گرافی پریاپیکال و پانورامیک، تمایز واریانت‌های طبیعی و پدیده‌های نوری (سوراخ منتال، فورامن اینسایزیو، نقص استافنه، استئوسکلروز ایدیوپاتیک، دیسپلازی سمنتال اولیه، تحلیل گردنی Cervical Burnout و نوار ماخ) از پاتولوژی واقعی با ترکیب پیوستگی لامینا دورا، تست حیات پالپ و قانون SLOB، به همراه اصول برخورد با یافته‌های اتفاقی و ارجاع OMFR.',
      en: 'Systematic atlas of dental and jaw radiographic anatomy (enamel, dentin, pulp, lamina dura, PDL space, alveolar crest), maxillary/mandibular intraoral and panoramic landmarks, differentiation of normal variants and optical illusions (mental/incisive foramina, Stafne bone defect, idiopathic osteosclerosis, early PCOD, cervical burnout, Mach bands) using lamina dura continuity, pulp sensibility testing, and SLOB shifts, plus incidental-finding referral duties.',
    },
    description: {
      fa: 'شناسایی دقیق ساختارهای رادیولوسنت و رادیواپک طبیعی در فک بالا، فک پایین و پانورامیک و پرهیز از تشخیص اشتباه و درمان ریشه یا مداخله غیرضروری.',
      en: 'Identification of normal radiolucent and radiopaque maxillary, mandibular, and panoramic landmarks to avoid false-positive radiographic pathosis diagnoses and unnecessary root canal or surgical interventions.',
    },
    purpose: {
      fa: 'تثبیت اصول تفسیر نظام‌مند رادیوگرافیک و اجتناب قطعی از تشخیص قطعی پاتولوژی یا بیماری سیستمیک صرفاً بر پایه یک نمای دوبعدی بدون همبستگی بالینی و تست حیات.',
      en: 'Establish systematic radiographic interpretation principles and prevent diagnosing apical or systemic pathosis solely from an isolated 2D shadow without clinical correlation and pulp vitality testing.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Scan',
    indications: [
      {
        fa: 'تفسیر نظام‌مند کلیه رادیوگرافی‌های پریاپیکال، بایت‌وینگ، اکلوزال و پانورامیک به‌منظور تفکیک ساختارهای طبیعی، واریانت‌های خوش‌خیم و پدیده‌های نوری از پاتولوژی واقعی.',
        en: 'Systematic interpretation of periapical, bitewing, occlusal, and panoramic radiographs to distinguish normal landmarks, benign anatomic variants, and optical illusions from true pathosis.',
      },
    ],
    contraindications: [
      {
        fa: 'تشخیص قطعی ضایعه پریاپیکال یا شروع درمان ریشه صرفاً بر پایه یک ناحیه رادیولوسنت مجاور اپکس بدون بررسی پیوستگی لامینا دورا، انجام تست حیات پالپ و تغییر زاویه افقی (قانون SLOB).',
        en: 'Diagnosing periapical disease or initiating endodontic therapy solely from an apical radiolucency without tracing lamina dura continuity, testing pulp vitality, and checking horizontal shift (SLOB rule).',
      },
      {
        fa: 'تکیه بر رادیوگرافی به‌تنهایی برای تشخیص قطعی بیماری سیستمیک، عروقی (مثل تنگی کاروتید) یا بدخیمی بافت نرم به‌جای ارجاع به متخصص رادیولوژی دهان (OMFR) یا پزشک معالج.',
        en: 'Using dental radiographs alone as definitive proof of vascular stenosis, systemic disease, or soft-tissue malignancy instead of referring to an OMFR specialist or physician.',
      },
    ],
    patientFactors: [
      {
        fa: 'سوابق سنی، نژادی و جنسیتی بیمار: در زنان میانسال (به‌ویژه با تبار آفریقایی)، مرحله اولیه رادیولوسنت دیسپلازی سمنتال-استخوانی پریاپیکال (PCOD) در قدام مندیبل با دندان‌های کاملاً زنده دیده می‌شود و هرگز نباید با گرانولوم پریاپیکال اشتباه گرفته شده و درمان ریشه شود.',
        en: 'Demographic correlation: early radiolucent periapical cemento-osseous dysplasia (PCOD) typically affects middle-aged females (particularly of African descent) around vital mandibular anterior teeth and must NOT be mistreated as endodontic apical pathosis.',
      },
      {
        fa: 'مقایسه با گرافی‌های قبلی بیمار و ارزیابی نشانه‌ها: توروس پالاتینوس/ماندیبولار، اگزوستوزها و سینوس‌های پنوماتیزه بزرگ به‌سادگی با معاینه بالینی مستقیم دهان تطبیق داده می‌شوند.',
        en: 'Correlate with prior baseline films and direct clinical exam: palatal/mandibular tori, exostoses, and pneumatized maxillary sinuses correlate immediately with intraoral palpation and history.',
      },
    ],
    requiredInstruments: [],
    materials: [],
    preparationChecklist: [
      {
        id: 'rad-anat-p1',
        text: {
          fa: 'تنظیم مانیتور تشخیصی کالیبره‌شده در نور ملایم محیطی بدون بازتاب صفحه و آماده‌سازی گرافی‌های قبلی بیمار برای مقایسه طولی',
          en: 'Inspect radiograph on a calibrated diagnostic monitor under dimmed non-glare lighting and retrieve prior radiographs for longitudinal comparison',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'rad-anat-p2',
        text: {
          fa: 'ارزیابی همزمان کیفیت فنی تصویر (تراز هندسی، کنتراست، نبود کشیدگی یا Cone-cut) پیش از آغاز تفسیر ساختارهای آناتومیک',
          en: 'Verify technical image quality (geometric fidelity, contrast, absence of obscuring elongation or cone-cut) prior to anatomical landmark interpretation',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'rad-anat-p3',
        text: {
          fa: 'آماده‌سازی ابزارهای تست بالینی حیات پالپ (اسپری سرما و EPT) برای تطبیق فوری یافته‌های پریاپیکال با وضعیت زنده بودن دندان',
          en: 'Have objective pulp sensibility tools (cold spray and EPT) ready to correlate any periapical radiolucency directly with clinical pulpal status',
        },
        sourceRef: 'cohen-endo',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-anat-p4',
        text: {
          fa: 'کنترل صحت برچسب جهت چپ/راست (R/L) و هویت بیمار روی نمای پریاپیکال یا پانورامیک پیش از تفسیر ساختارهای طرفین',
          en: 'Verify accurate Right/Left orientation markers and patient identifiers before documenting lateralized anatomical structures',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-anat-s1',
        text: {
          fa: 'مرور سیستماتیک بافت‌های دندانی و حمایتی: پیوستگی مینا، عاج، اتاق و کانال پالپ، کرست استخوان آلوئولار، فضای PDL و پیوستگی کامل لامینا دورا در طول تمام ریشه',
          en: 'Systematically trace dental and supporting tissues: enamel, dentin, pulp chamber/canals, alveolar crest, uniform PDL space, and uninterrupted lamina dura around every apex',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-anat-s2',
        text: {
          fa: 'تمایز لندمارک‌های طبیعی همپوشان (فورامن اینسایزیو، کف و سپتای سینوس ماگزیلاری، زائده زیگوماتیک/کورونوئید، سوراخ منتال و کانال IAN) با ردیابی کورتکس حاشیه‌ای و استفاده از قانون SLOB در گرافی با تغییر زاویه افقی',
          en: 'Differentiate superimposed landmarks (incisive foramen, maxillary sinus floor/septa, zygomatic/coronoid processes, mental foramen, IAN canal) by tracing corticated borders and applying the SLOB horizontal shift rule',
        },
        sourceRef: 'cohen-endo',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-anat-s3',
        text: {
          fa: 'شناسایی واریانت‌ها و خطاهای بصری (نقص استافنه زیر کانال IAN، استئوسکلروز ایدیوپاتیک بدون هاله لوسنت، دیسپلازی سمنتال اولیه، تحلیل گردنی Cervical Burnout و نوار ماخ) پیش از طرح درمان تهاجمی',
          en: 'Rule out benign variants and optical illusions (Stafne defect below IAN canal, dense bone island without lucent rim, early PCOD, cervical burnout, Mach bands) before planning invasive intervention',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-anat-s4',
        text: {
          fa: 'بررسی تمام نواحی خارج‌دندانی روی پانورامیک/CBCT (سینوس‌ها، کندیل‌ها، راه هوایی، لوزه‌ها و ناحیه کاروتید C3–C4) جهت کشف یافته‌های اتفاقی و عدم اتکا به تشخیص قطعی صرفاً رادیوگرافیک',
          en: 'Inspect all extra-alveolar areas on panoramic/CBCT images (sinuses, condyles, airway, tonsillar region, C3–C4 carotid region) for incidental alerts without overclaiming definitive radiographic diagnosis',
        },
        sourceRef: 'most-2023-carotid',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'rad-anat-sec-landmarks',
        title: { fa: 'بخش ۱: ارزیابی سیستماتیک بافت‌های دندانی و لندمارک‌های طبیعی فکین', en: 'Section 1: Systematic Dental Tissues & Maxillary/Mandibular Landmarks' },
        items: [
          {
            id: 'rad-anat-p1',
            text: {
              fa: 'تنظیم مانیتور تشخیصی کالیبره‌شده در نور ملایم محیطی بدون بازتاب صفحه و آماده‌سازی گرافی‌های قبلی بیمار برای مقایسه طولی',
              en: 'Inspect radiograph on a calibrated diagnostic monitor under dimmed non-glare lighting and retrieve prior radiographs for longitudinal comparison',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-anat-p4',
            text: {
              fa: 'کنترل صحت برچسب جهت چپ/راست (R/L) و هویت بیمار روی نمای پریاپیکال یا پانورامیک پیش از تفسیر ساختارهای طرفین',
              en: 'Verify accurate Right/Left orientation markers and patient identifiers before documenting lateralized anatomical structures',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-anat-s1',
            text: {
              fa: 'مرور سیستماتیک بافت‌های دندانی و حمایتی: پیوستگی مینا، عاج، اتاق و کانال پالپ، کرست استخوان آلوئولار، فضای PDL و پیوستگی کامل لامینا دورا در طول تمام ریشه',
              en: 'Systematically trace dental and supporting tissues: enamel, dentin, pulp chamber/canals, alveolar crest, uniform PDL space, and uninterrupted lamina dura around every apex',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-l1',
            text: {
              fa: 'بازخوانی ساختارهای پانورامیک (زایده استیلوئید، استخوان لامی، سپتای بینی، دیواره خلفی-طرفی سینوس، فوسای ساب‌مندیبولار و مجرای هوایی) برای تمایز از شکستگی یا سنگ',
              en: 'Identify panoramic landmarks (styloid process, hyoid bone, nasal septum, sinus walls, submandibular fossa, pharyngeal airway) so superimposed shadows are not misread as fractures or calculi',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-anat-sec-variants',
        title: { fa: 'بخش ۲: افتراق واریانت‌های طبیعی، خطاهای بصری و قانون SLOB با تست حیات', en: 'Section 2: Normal Variants, Optical Illusions & SLOB/Vitality Correlation' },
        items: [
          {
            id: 'rad-anat-p3',
            text: {
              fa: 'آماده‌سازی ابزارهای تست بالینی حیات پالپ (اسپری سرما و EPT) برای تطبیق فوری یافته‌های پریاپیکال با وضعیت زنده بودن دندان',
              en: 'Have objective pulp sensibility tools (cold spray and EPT) ready to correlate any periapical radiolucency directly with clinical pulpal status',
            },
            sourceRef: 'cohen-endo',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-s2',
            text: {
              fa: 'تمایز لندمارک‌های طبیعی همپوشان (فورامن اینسایزیو، کف و سپتای سینوس ماگزیلاری، زائده زیگوماتیک/کورونوئید، سوراخ منتال و کانال IAN) با ردیابی کورتکس حاشیه‌ای و استفاده از قانون SLOB در گرافی با تغییر زاویه افقی',
              en: 'Differentiate superimposed landmarks (incisive foramen, maxillary sinus floor/septa, zygomatic/coronoid processes, mental foramen, IAN canal) by tracing corticated borders and applying the SLOB horizontal shift rule',
            },
            sourceRef: 'cohen-endo',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-s3',
            text: {
              fa: 'شناسایی واریانت‌ها و خطاهای بصری (نقص استافنه زیر کانال IAN، استئوسکلروز ایدیوپاتیک بدون هاله لوسنت، دیسپلازی سمنتال اولیه، تحلیل گردنی Cervical Burnout و نوار ماخ) پیش از طرح درمان تهاجمی',
              en: 'Rule out benign variants and optical illusions (Stafne defect below IAN canal, dense bone island without lucent rim, early PCOD, cervical burnout, Mach bands) before planning invasive intervention',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-v1',
            text: {
              fa: 'افتراق پوسیدگی عاجی یا ریشه‌ای از Cervical Burnout (مثلث لوسنت زیر CEJ در نمای بایت‌وینگ با کورتکس دست‌نخورده و معاینه سوندی سالم) و Mach Band پیش از تراش دندان',
              en: 'Distinguish root/proximal caries from cervical burnout (wedge radiolucency between CEJ and bone crest with intact root outline on tactile exam) and Mach bands before cavity preparation',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-anat-sec-reporting',
        title: { fa: 'بخش ۳: یافته‌های اتفاقی، حدود تشخیصی و مستندسازی/ارجاع OMFR', en: 'Section 3: Incidental Alerts, Diagnostic Limits & Reporting/OMFR Referral' },
        items: [
          {
            id: 'rad-anat-s4',
            text: {
              fa: 'بررسی تمام نواحی خارج‌دندانی روی پانورامیک/CBCT (سینوس‌ها، کندیل‌ها، راه هوایی، لوزه‌ها و ناحیه کاروتید C3–C4) جهت کشف یافته‌های اتفاقی و عدم اتکا به تشخیص قطعی صرفاً رادیوگرافیک',
              en: 'Inspect all extra-alveolar areas on panoramic/CBCT images (sinuses, condyles, airway, tonsillar region, C3–C4 carotid region) for incidental alerts without overclaiming definitive radiographic diagnosis',
            },
            sourceRef: 'most-2023-carotid',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-r1',
            text: {
              fa: 'اطلاع‌رسانی و ارجاع ساختاریافته به متخصص رادیولوژی دهان و فک (OMFR) یا پزشک معالج در موارد کلسیفیکاسیون شریان کاروتید مشکوک، ضایعات استخوانی وسیع یا کدورت سینوس/گردن',
              en: 'Communicate and initiate structured referral to an OMFR specialist or physician when suspected carotid calcifications, extensive jaw lesions, or unexplained sinus/neck opacities appear',
            },
            sourceRef: 'ec-rp172-2012',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-anat-r2',
            text: {
              fa: 'ثبت گزارش مکتوب کامل شامل تمام ساختارهای طبیعی تفکیک‌شده، نتیجه تست‌های حیات پالپ، واریانت‌های بی‌خطر پایش‌شده و پیگیری ارجاعات در پرونده بیمار',
              en: 'Document a complete radiographic report detailing differentiated normal landmarks, correlated pulp test findings, monitored benign variants, and referral follow-up in the patient chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-anat-sec-overview',
        domain: 'overview',
        title: { fa: '۱. رادیودانسیته بافت‌های دندانی و لندمارک‌های ماگزیلا و مندیبل', en: '1. Radiodensity of Dental Tissues & Core Maxillary/Mandibular Landmarks' },
        body: {
          fa: 'تفسیر دقیق با شناخت تراکم طبیعی آغاز می‌شود: مینا پرچگال‌ترین و رادیواپک‌ترین بافت بدن است، عاج رادیواپسیته یکنواخت متوسط دارد و سمنتوم به‌طور معمول هم‌دانسیته عاج است؛ اتاق و کانال پالپ به‌صورت فضای رادیولوسنت مرکزی دیده می‌شوند. دور ریشه، فضای لیگامان پریودنتال (PDL) به شکل خط باریک و یکنواخت رادیولوسنت و بلافاصله بیرون آن لامینا دورا به‌صورت خط کورتیکال باریک، سفید و پیوسته تا کرست استخوان آلوئولار امتداد می‌یابد. در فک بالا ساختارهایی مانند فورامن اینسایزیو، سوچور میانی کام، حفره بینی، خار قدامی بینی (ANS)، شاخک‌های تحتانی بینی، سینوس ماگزیلاری و سپتوم‌ها، زائده زیگوماتیک (ساختار U یا J شکل سفید)، توبروزیتی، زائده هامولار و زائده کورونوئید مندیبل و در فک پایین کانال آلوئولار تحتانی (IAN)، سوراخ منتال، تکمه‌های جنیال و فورامن لینگوال، ریج منتال، خط اوبلیک خارجی، خط میلوهیوئید و فوسای ساب‌مندیبولار به‌صورت منظم مشاهده می‌شوند.',
          en: 'Accurate interpretation begins with baseline tissue radiodensity: enamel is the most radiopaque structure, dentin shows uniform intermediate opacity, cementum is typically indistinguishable from dentin, and pulp chambers/canals appear centrally radiolucent. Around healthy roots, a thin uniform radiolucent PDL space is bordered by an intact white corticated lamina dura extending to the alveolar crest. Key maxillary landmarks include the incisive foramen, median palatal suture, nasal fossa, anterior nasal spine, inferior nasal conchae, maxillary sinus floor/septa/neurovascular canals, zygomatic process (U/J-shaped opacity) and arch, tuberosity, hamular process, and superimposed mandibular coronoid process; key mandibular landmarks include the IAN canal, mental foramen, lingual foramen and genial tubercles, mental ridge, external oblique ridge, mylohyoid ridge, and submandibular gland fossa.',
        },
        bullets: [
          {
            fa: 'در نمای پانورامیک، ساختارهای گردنی شامل استخوان لامی (Hyoid)، زائده استیلوئید، دیواره خلفی نازوفارنکس، کام نرم و سایه شاخه‌های صعودی و کندیل نیز جزء آناتومی طبیعی قابل بررسی هستند.',
            en: 'On panoramic views, hyoid bone, styloid processes, soft palate/uvula, pharyngeal airway, mandibular rami, and condyles constitute expected baseline anatomy.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-anat-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد تفکیک آناتومیک در جلوگیری از تشخیص کاذب و درمان غیرضروری', en: '2. Clinical Purpose: Preventing False-Positive Pathosis & Overtreatment' },
        body: {
          fa: 'یکی از خطرناک‌ترین اشتباهات بالینی، تفسیر اشتباه سوراخ منتال روی ریشه پرمولر دوم پایین، فورامن اینسایزیو بالای سانترال بالا، یا حفره مدولاری فوسای ساب‌مندیبولار به عنوان گرانولوم یا کیست پریاپیکال است که به عصب‌کشی غیرضروری دندان کاملاً زنده منجر می‌شود. شناخت حدود کورتیکال و الگوی طبیعی این ساختارها در پریاپیکال، بایت‌وینگ و پانورامیک پایه پیشگیری از درمان نابجاست.',
          en: 'Misreading the mental foramen near mandibular premolar apices, the incisive foramen over maxillary central incisors, or a deep submandibular fossa as periapical pathosis frequently triggers unnecessary endodontic treatment on vital teeth. Tracing corticated anatomy prevents false-positive pathosis diagnoses.',
        },
        bullets: [
          {
            fa: 'در نمای بایت‌وینگ، مثلث تحلیل گردنی (Cervical burnout) در ناحیه بین CEJ و کرست استخوان نباید با پوسیدگی عاجی ریشه اشتباه گرفته شود.',
            en: 'On bitewings, radiolucent cervical burnout bands between the CEJ and alveolar crest must be carefully separated from true root caries.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'cohen-endo'],
      },
      {
        id: 'rad-anat-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های تصویربرداری دوبعدی و ممنوعیت تشخیص منفرد رادیوگرافیک', en: '3. Limitations of 2D Radiography & Ban on Standalone Film Diagnosis' },
        body: {
          fa: 'رادیوگرافی داخل دهانی و پانورامیک تنها سایه‌ای دوبعدی از یک حجم سه‌بعدی هستند؛ از این‌رو ساختارهای باکالی، زبانی و کامی روی یکدیگر هم‌پوشانی (Superimposition) پیدا می‌کنند، تخریب اولیه استخوان کنسلوس ممکن است تا درگیری لایه کورتیکال دیده نشود، و ضخامت واقعی کانال یا آسیب بافت نرم قابل ارزیابی نیست. بنابراین، یک رادیوگرافی به‌تنهایی هرگز تمام تشخیص‌ها را ثابت نمی‌کند و باید همیشه با معاینه بالینی، لمس، دق، پاکت‌سنجی و تست حیات پالپ تفسیر شود.',
          en: 'Intraoral and panoramic images compress 3D anatomy into 2D shadows: buccal, lingual, and palatal structures superimpose, early cancellous bone loss can remain invisible until cortical erosion occurs, and soft tissues are poorly delineated. Consequently, radiographs alone never establish every diagnosis and must always integrate clinical exam, palpation, probing, and pulp vitality testing.',
        },
        bullets: [
          {
            fa: 'نبود تغییر رادیوگرافیک در مراحل بسیار حاد پالپیت یا شکستگی اولیه ریشه دلیل بر سلامت بافت نیست.',
            en: 'Absence of radiographic radiolucency in acute symptomatic pulpitis or hairline root fracture does not exclude disease.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'cohen-endo'],
      },
      {
        id: 'rad-anat-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. تطبیق یافته‌ها با سن، دموگرافی بیمار و تست‌های حیات پالپ', en: '4. Correlating Findings with Demographics & Objective Pulp Vitality' },
        body: {
          fa: 'پاسخ زنده به تست سرما و تست الکتریکی پالپ (EPT) همراه با پیوستگی کامل لامینا دورا، کلید اصلی افتراق بین پاتولوژی منشأ پالپی و ساختارهای طبیعی یا ضایعات غیراندودانتیک خوش‌خیم است. در بیماران دارای توروس بزرگ، برجستگی استخوانی داخل دهان با لمس تایید می‌شود و در زنان میانسال با نواحی لوسنت یا مختلط متعدد در قدام فک پایین روی ریشه‌های زنده، دیسپلازی سمنتال-استخوانی پریاپیکال (PCOD) باید در صدر تشخیص افتراقی قرار گیرد.',
          en: 'Vital responses to cold and EPT testing paired with an intact lamina dura distinguish non-endodontic anatomy or benign fibro-osseous variants from apical periodontitis. Intraoral palpation confirms palatal/mandibular tori, while multifocal apical radiolucencies around vital mandibular incisors in middle-aged women warrant considering early PCOD.',
        },
        bullets: [
          {
            fa: 'در مقایسه گرافی‌های جدید با آرشیو قدیمی بیمار، ثبات اندازه استئوسکلروز ایدیوپاتیک یا نقص استافنه اطمینان از ماهیت غیرتهاجمی را تقویت می‌کند.',
            en: 'Comparing current images with older archival radiographs confirms long-term stability of static variants such as Stafne defects or dense bone islands.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'cohen-endo'],
      },
      {
        id: 'rad-anat-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. گردش کار نظام‌مند تفسیر و بکارگیری قانون SLOB', en: '5. Systematic Interpretation Sequence & SLOB Localization Rule' },
        body: {
          fa: 'برای پرهیز از «دید تونلی»، گرافی را به ترتیب منظم از پیرامون به مرکز بخوانید: (۱) حاشیه فک، سینوس یا ساختارهای خارج‌دندانی؛ (۲) ارتفاع و کورتکس کرست استخوان آلوئولار؛ (۳) لامینا دورا و فضای PDL هر دندان؛ (۴) تاج، مارجین ترمیم‌ها و کانال‌های ریشه. هر زمان ساختار رادیولوسنت یا رادیواپک روی اپکس یا کانال افتاد، یک گرافی دوم با تغییر زاویه افقی (مزیال یا دیستال) تهیه کرده و قانون SLOB (Same Lingual, Opposite Buccal) را اعمال کنید: ساختاری که هم‌جهت با حرکت سر تیوب (Tubehead) جابجا شود در سمت لینگوال/پالاتال و ساختاری که در جهت مخالف حرکت کند در سمت باکال قرار دارد؛ اگر همراه تغییر زاویه از اپکس دندان جدا شد، متعلق به خود اپکس نیست.',
          en: 'Prevent diagnostic tunnel vision with an outside-in reading order: (1) peripheral jaw borders, sinuses, and extra-alveolar zones; (2) alveolar crest height and cortical integrity; (3) continuous lamina dura and PDL space around every root; (4) crowns, restorative margins, and root canals. Whenever a shadow superimposes over a root apex or canal, take a second horizontally shifted PA and apply the SLOB rule (Same Lingual, Opposite Buccal): objects shifting in the same direction as the tubehead lie lingual/palatal; objects shifting away from the apex confirm an anatomical superimposition rather than true apical pathosis.',
        },
        bullets: [
          {
            fa: 'در نمای اکلوزال متقاطع مندیبل نیز می‌توان موقعیت باکولینگوال استخوان‌سازی یا سنگ مجرای وارتون (سیالولیت) در کف دهان را مستقیماً مشاهده کرد.',
            en: 'A mandibular cross-sectional occlusal view directly confirms buccolingual cortical expansion or floor-of-mouth submandibular sialoliths.',
          },
        ],
        sourceIds: ['cohen-endo', 'white-pharoah-rad'],
      },
      {
        id: 'rad-anat-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. شرایط بهینه بازبینی تشخیصی تصویر و مقایسه طولی', en: '6. Diagnostic Viewing Conditions & Longitudinal Verification' },
        body: {
          fa: 'دقت تفسیر رادیوگرافیک به محیط مشاهده نیز وابسته است: کاهش نور بازتابی اتاق، استفاده از مانیتور تمیز و باکنتراست کالیبره‌شده مطابق پروتکل کلینیک، بزرگ‌نمایی مرحله‌ای ناحیه مورد نظر، و تطبیق تصویر کنونی با گرافی‌های قبلی بیمار جهت ارزیابی پویایی ضایعه یا ثبات آناتومیک.',
          en: 'Diagnostic reliability depends on standardized viewing: minimize ambient screen glare, inspect on a clean calibrated clinical monitor per institutional QA protocol, zoom systematically without over-sharpening artifacts, and compare against archival radiographs to verify dimensional stability.',
        },
        bullets: [
          {
            fa: 'اجتناب از فیلترهای تیزکننده افراطی (Excessive edge enhancement) در نرم‌افزار که می‌توانند خط شکستگی مصنوعی یا خط کاذب زیر ترمیم ایجاد کنند.',
            en: 'Avoid excessive digital sharpening filters that accentuate Mach bands or fabricate pseudo-fracture lines beneath radiopaque restorations.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'rad-anat-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای رایج تفسیری: واریانت‌های طبیعی و خطاهای بصری (Pseudopathologies)', en: '7. Normal Variants, Optical Illusions & Misinterpretation Traps' },
        body: {
          fa: 'علاوه بر فورامن منتال و اینسایزیو، موارد زیر بیشترین اشتباهات تشخیصی را رقم می‌زنند: (الف) نقص استافنه (Stafne bone defect): رادیولوسنسی کورتیکال‌دار خوش‌تعریف در ناحیه زاویه مندیبل، همیشه پایین‌تر از کانال آلوئولار تحتانی (دلیل بر فرورفتگی غده بزاقی ساب‌مندیبولار، نه کیست استخوانی)؛ (ب) استئوسکلروز ایدیوپاتیک (Dense bone island): توده سفید خوش‌تعریف مجاور ریشه بدون هاله رادیولوسنت اطراف (برخلاف استئومیلیت اسکلروزان یا سمنتوبلاستوما)؛ (ج) کانال‌های تغذیه‌ای (Nutrient canals) در قدام مندیبل؛ (د) Cervical Burnout: ناحیه لوسنت در طوق دندان میان مینای متراکم و کرست آلوئولار به‌دلیل کاهش جذب پرتو در آن ناحیه؛ (هـ) نوار ماخ (Mach band): توهم نوری خط تیره مجاور لبه سفید مینا یا آمالگام که نباید پوسیدگی عاجی تلقی شود.',
          en: 'Key radiographic mimics include: (a) Stafne static bone defect—well-corticated radiolucency near mandibular angle positioned strictly INFERIOR to the IAN canal (salivary gland depression, non-odontogenic); (b) Idiopathic osteosclerosis (dense bone island)—well-defined radiopacity around vital roots with NO radiolucent rim; (c) Anterior mandibular nutrient canals; (d) Cervical burnout—wedge radiolucency between dense crown enamel and alveolar bone crest due to lower object thickness, mimicking root caries; and (e) Mach bands—visual edge-contrast illusion creating an apparent dark line at the DEJ or restoration interface.',
        },
        bullets: [
          {
            fa: 'زائده کورونوئید فک پایین در نمای پریاپیکال مولر بالا اغلب به‌صورت سایه مثلثی سفید دیده شده و با ریشه باقی‌مانده یا دندان نهفته اشتباه می‌شود.',
            en: 'The mandibular coronoid process frequently projects onto maxillary molar periapicals as a triangular radiopacity mimicking an impacted tooth or root tip.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-anat-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. پروتکل اقدام در موارد مشکوک و غیرقطعی (SLOB، تست حیات و پایش)', en: '8. Troubleshooting Equivocal Findings (SLOB Shift, Vitality & Referral)' },
        body: {
          fa: 'هرگاه درباره ارتباط یک رادیولوسنسی با اپکس ریشه، یا طبیعی بودن یک کلسیفیکاسیون مشکوک هستید: (۱) دندان و دندان‌های مجاور را با تست سرما و EPT ارزیابی کنید؛ (۲) یک پریاپیکال دوم با تغییر زاویه افقی (قانون SLOB) بگیرید تا جابجایی ساختار نسبت به اپکس مشخص شود؛ (۳) اگر ابهام در پانورامیک یا پریاپیکال در ناحیه حساس (نزدیک کانال IAN یا دیواره سینوس) با یافته بالینی همخوان نبود، بر اساس اندیکاسیون مستند، CBCT با FOV محدود یا مشاوره با متخصص رادیولوژی دهان و فک (OMFR) درخواست کنید.',
          en: 'When an apical lucency or radiopacity remains equivocal: (1) perform cold and EPT vitality testing on the tooth and adjacent teeth; (2) acquire a horizontally shifted PA using the SLOB rule to separate anatomical superimposition from true root pathology; and (3) if clinical symptoms conflict with 2D findings near critical structures, consider a limited-FOV CBCT (when justified) or formal OMFR specialist consultation.',
        },
        bullets: [
          {
            fa: 'در مورد کلسیفیکاسیون‌های مجاور مهره‌های C3–C4 در OPG، بررسی همپوشانی با شاخ بزرگ استخوان لامی، غضروف تریتیشئوس و سنگ لوزه (Tonsillolith) با موقعیت آناتومیک آن‌ها انجام می‌شود و موارد مشکوک کاروتید برای داپلر عروقی به پزشک ارجاع می‌گردند.',
            en: 'Around C3–C4 on panoramic images, differentiate hyoid greater cornua, triticeous cartilage, and tonsilloliths from lateral carotid artery calcifications, referring suspected carotid cases for physician vascular Doppler evaluation.',
          },
        ],
        sourceIds: ['cohen-endo', 'white-pharoah-rad', 'most-2023-carotid'],
      },
      {
        id: 'rad-anat-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. یافته‌های اتفاقی، هشدارهای کلسیفیکاسیون کاروتید و مرزهای ارجاع پزشکی', en: '9. Incidental Findings, Carotid Alerts & OMFR/Medical Referral Boundaries' },
        body: {
          fa: 'گرافی‌های پانورامیک و CBCT ممکن است یافته‌های اتفاقی خارج از استخوان آلوئولار مانند کلسیفیکاسیون شریان کاروتید (CAC)، سنگ لوزه، سیالولیت، استئوفیت کندیل، یا کدورت/پسودوسیست سینوس ماگزیلاری را آشکار سازند. در مطالعه Möst و همکاران (۲۰۲۳) روی ۶۰۷ بیمار بالای ۶۰ سال (>۶۰ سال)، رادیوگرافی پانورامیک در تشخیص CAC نسبت به CBCT دارای صحت ۹۰.۶٪، ویژگی ۹۹.۵٪ و حساسیت ۶۷.۵٪ بود (با میزان تشخیص کلی ۲۷.۸٪). با این حال، پانورامیک و CBCT صرفاً ابزار کشف هشدار اولیه هستند—نه ابزار تشخیص قطعی بیماری کاروتید یا بدخیمی—و هر یافته اتفاقی خارج‌دندانی یا غیرعادی نیازمند اطلاع به بیمار و ارجاع رسمی به پزشک معالج یا متخصص رادیولوژی دهان و فک و صورت (OMFR) است.',
          en: 'Panoramic and CBCT images can uncover incidental extra-alveolar findings such as carotid artery calcifications (CAC), tonsilloliths, sialoliths, condylar osteophytes, or maxillary sinus opacities/pseudocysts. In Möst et al. (2023) evaluating 607 patients older than 60 years (>60 years), panoramic detection of CAC compared with CBCT showed 90.6% accuracy, 99.5% specificity, and 67.5% sensitivity (with 27.8% overall detection rate). Crucially, dental radiographs function solely as screening alerts—never as definitive proof of vascular stenosis or systemic pathology—requiring patient disclosure and timely physician or OMFR specialist referral.',
        },
        bullets: [
          {
            fa: 'درمان ریشه دندان سالم به علت ندیدن لامینا دورا در زاویه غلط یا اشتباه گرفتن فورامن منتال، یکی از خطاهای ایمنی قابل پیشگیری با SLOB و تست حیات است.',
            en: 'Performing endodontic therapy on a vital tooth due to mental foramen overlap or oblique angle distortion is a preventable safety error resolved by SLOB and pulp testing.',
          },
        ],
        sourceIds: ['most-2023-carotid', 'ec-rp172-2012', 'cohen-endo'],
      },
      {
        id: 'rad-anat-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۰. استاندارد مستندسازی تفسیری و پیگیری ارجاعات تخصصی', en: '10. Structured Interpretation Reporting & Referral Follow-Up Documentation' },
        body: {
          fa: 'گزارش رادیوگرافیک مکتوب در پرونده باید شامل تاریخ و نوع گرافی، تایید پیوستگی لامینا دورا یا حدود هر یافته، نتیجه تست‌های بالینی همبسته (سرما/EPT/دق)، شناسایی دقیق واریانت‌های طبیعی بی‌خطر (مثل استئوسکلروز یا نقص استافنه جهت جلوگیری از بررسی تکراری در آینده) و جزئیات ارجاع کتبی به متخصص OMFR یا پزشک در صورت وجود یافته‌های اتفاقی باشد.',
          en: 'Written chart interpretation should document the image date and modality, lamina dura/PDL status, correlated clinical pulp test results, explicit notation of confirmed benign variants (e.g., Stafne defect or idiopathic osteosclerosis to prevent future unnecessary biopsies/retakes), and copies of any OMFR or medical referral letters.',
        },
        bullets: [
          {
            fa: 'ثبت تاریخ اطلاع‌رسانی یافته اتفاقی به بیمار و زمان‌بندی پیگیری ارجاع در سامانه پرونده کلینیک.',
            en: 'Record patient communication dates and referral tracking status for all incidental extra-alveolar findings.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'most-2023-carotid', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'ردیابی کامل پیوستگی لامینا دورا و فضای PDL و تطبیق هر رادیولوسنسی مشکوک با تست حیات پالپ و قانون تغییر زاویه SLOB', en: 'Verify continuous lamina dura and PDL tracking, correlating any equivocal radiolucency with objective pulp testing and SLOB horizontal shift' },
      { fa: 'بازبینی تمام نواحی خارج‌دندانی قابل مشاهده روی پانورامیک/CBCT و تفکیک واریانت‌های خوش‌خیم پیش از هر تصمیم مداخله‌ای', en: 'Inspect all visible extra-alveolar structures on OPG/CBCT and exclude benign anatomic variants/optical illusions prior to intervention' },
    ],
    troubleshooting: [
      { fa: 'تردید بین فورامن منتال/سینوس و ضایعه پریاپیکال: گرفتن گرافی دوم با شیفت افقی (SLOB)، تست سرما/EPT روی دندان‌های مجاور و مقایسه با آرشیو قبلی پیش از شروع درمان', en: 'Ambiguity between mental foramen/sinus and apical lesion: take a horizontally shifted PA (SLOB), run cold/EPT tests, and check baseline radiographs before intervening' },
    ],
    documentation: [
      { fa: 'ثبت گزارش سیستماتیک تمام لندمارک‌ها، واریانت‌های خوش‌خیم پایش‌شده، تست‌های حیات و جزئیات ارجاع OMFR/پزشکی برای یافته‌های اتفاقی در پرونده بیمار', en: 'Document systematic anatomical review, monitored benign variants, pulp test correlations, and formal OMFR/medical referrals for incidental findings' },
    ],
    safetyNotes: [
      {
        fa: 'یک رادیوگرافی به‌تنهایی تمام تشخیص‌ها را ثابت نمی‌کند؛ هر رادیولوسنسی مجاور اپکس نیازمند تطبیق با پیوستگی لامینا دورا، تست حیات پالپ و قانون SLOB است.',
        en: 'Radiographs alone never establish every diagnosis; every apical radiolucency must be correlated with lamina dura continuity, pulp vitality tests, and SLOB angulation shifts.',
      },
      {
        fa: 'یافته‌های اتفاقی خارج‌دندانی مانند کلسیفیکاسیون مشکوک شریان کاروتید یا کدورت سینوسی صرفاً هشدار اولیه غربالگری هستند و مستلزم ارجاع پزشکی یا متخصص رادیولوژی دهان (OMFR) می‌باشند.',
        en: 'Incidental findings such as suspected carotid artery calcifications or sinus opacities are screening alerts requiring physician or OMFR specialist referral, never standalone chairside diagnoses.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اشتباه گرفتن سوراخ منتال، فورامن اینسایزیو یا دیسپلازی سمنتال اولیه (PCOD) با ضایعه اندو و عصب‌کشی دندان زنده، یا تشخیص پوسیدگی کاذب روی Cervical Burnout و نوار ماخ.',
        en: 'Treating vital teeth for mental/incisive foramen or early PCOD overlap, or mistaking cervical burnout and Mach bands for root caries.',
      },
    ],
    sourceIds: ['white-pharoah-rad', 'cohen-endo', 'most-2023-carotid', 'ec-rp172-2012', 'local-clinic-protocol-unverified'],
    tags: ['radiographic anatomy', 'slob', 'mental foramen', 'cervical burnout', 'stafne', 'carotid calcification', 'آناتومی رادیوگرافی'],
  }),
];
