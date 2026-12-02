import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PERIODONTICS_GUIDES_PART2: ClinicalGuide[] = [
  // =========================================================================
  // 3. perio-srp (procedure)
  // =========================================================================
  buildGuide({
    id: 'perio-srp',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-srp',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'جرم‌گیری و تسطیح سطح ریشه (درمان غیرجراحی پریودنتال)',
      en: 'Scaling and Root Planing (Non-Surgical Periodontal Therapy)',
    },
    englishTerminology: 'Stepwise Non-Surgical Subgingival Instrumentation (SRP)',
    summary: {
      fa: 'مرجع آموزشی درمان غیرجراحی پریودنتیت مطابق چارچوب گام‌به‌گام EFP S3 (۲۰۲۰) و راهنمای ADA (۲۰۱۵): تلفیق گام ۱ (بهداشت دهان و کنترل عوامل خطر) و گام ۲ (ابزارگذاری زیرلثه‌ای با کورت‌های دستی منطقه‌ای گریسی و تیپ‌های اولتراسونیک)، کنترل لمسی ریشه با اکسپلورر 11/12، زیست‌شناسی ترمیم با اپیتلیوم اتصالی بلند، پرهیز از آنتی‌بیوتیک سیستمیک روتین، هماهنگی زمانی با درمان‌های ترمیمی و مدیریت عوارض پس از کار.',
      en: 'Educational guide to non-surgical periodontal therapy per EFP S3 (2020) and ADA (2015) guidelines: integrating Step 1 biofilm/risk-factor control with Step 2 subgingival instrumentation (ultrasonic and area-specific Gracey curettes), ODU 11/12 root tactility check, long junctional epithelium healing, antibiotic stewardship, restorative margin timing, and complication management.',
    },
    description: {
      fa: 'حذف بیوفیلم و جرم فوق و زیرلثه‌ای و تسطیح سطح ریشه با ترکیب اولتراسونیک و کورت‌های گریسی در چارچوب درمان غیرجراحی پریودنتال.',
      en: 'Subgingival calculus and biofilm debridement combining ultrasonic instrumentation and Gracey curettes within stepwise non-surgical periodontal therapy.',
    },
    purpose: {
      fa: 'کاهش التهاب و عمق پاکت، کنترل خونریزی حین کاوش، بهبود سطح چسبندگی بالینی و آماده‌سازی بافت لثه پیش از ارزیابی مجدد، ترمیم نهایی یا ارجاع جراحی.',
      en: 'Resolve gingival inflammation, reduce probing depth and BOP, gain clinical attachment, and stabilize tissues prior to re-evaluation, definitive restorative care, or surgical referral.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: 'HeartPulse',
    indications: [
      { fa: 'بیماران مبتلا به پریودنتیت دارای پاکت‌های ۴ میلی‌متر و بیشتر همراه با BOP، جرم زیرلثه‌ای یا تحلیل استخوان، به عنوان گام دوم درمان پس از/همراه با آموزش بهداشت گام اول.', en: 'Periodontitis patients exhibiting ≥4 mm pockets with BOP, subgingival calculus, or attachment loss as Step 2 therapy integrated with Step 1 oral hygiene control.' },
      { fa: 'آماده‌سازی التهابی لثه پیش از قالب‌گیری یا ترمیم‌های نزدیک به مارجین لثه، و فاز I پیش‌نیاز پیش از هرگونه ارزیابی جراحی پریودنتال.', en: 'Gingival tissue stabilization prior to restorative/prosthodontic margin finishing and mandatory Phase I prerequisite before surgical evaluation.' },
    ],
    contraindications: [
      { fa: 'ابزارگذاری تهاجمی زیرلثه‌ای روی شیارهای سالم و کم‌عمق که باعث آسیب بی‌مورد به الیاف اتصالی دست‌نخورده و تحریک تحلیل لثه می‌شود.', en: 'Aggressive subgingival root instrumentation within clinically healthy shallow sulci, risking unnecessary attachment trauma and recession.' },
      { fa: 'اقدام الکتیو بدون پوشش پروفیلاکسی تاییدشده در بیماران با اندیکاسیون قلبی پرخطر AHA 2021، یا در شرایط پزشکی ناپایدار و عفونت حاد منتشر نیازمند تثبیت فوری.', en: 'Elective instrumentation without verified prophylaxis in AHA (2021) highest-risk IE patients, or during unstable systemic/acute spreading infection emergencies.' },
    ],
    patientFactors: [
      { fa: 'ارزیابی وضعیت پزشکی (دیابت، دخانیات، ریسک اندوکاردیت AHA 2021)، مرور داروهای ضدانعقاد/ضدپلاکت (ADA 2022) و محاسبه ایمن سقف بی‌حسی موضعی بر اساس وزن بیمار در پرونده.', en: 'Screen systemic risk (diabetes, tobacco, AHA 2021 IE criteria), review antithrombotics (ADA 2022), and confirm individualized weight-based local anesthetic limits.' },
      { fa: 'بررسی حساسیت پایه طوق دندانی، وجود روکش‌های سرامیکی، ترمیم‌های دارای اورهنگ و ایمپلنت‌ها (نیازمند تیپ‌های غیرمخرب مجزا) پیش از شروع جلسه.', en: 'Assess baseline root sensitivity, ceramic crown margins, plaque-retentive restorative overhangs, and adjacent implants requiring implant-safe tips.' },
    ],
    requiredInstruments: [
      { fa: 'ست معاینه (آینه، پنس)، پروب UNC-15 و اکسپلورر لمسی ODU 11/12 برای تشخیص جرم زیرلثه‌ای باقیمانده', en: 'Exam set, UNC-15 probe & ODU 11/12 calculus explorer for tactile root evaluation' },
      { fa: 'اسکیلر اولتراسونیک با تیپ باریک پریودنتال (و تیپ غیرایمپلنت‌خراش در حضور ایمپلنت)', en: 'Ultrasonic scaler with slim periodontal tip (and implant-safe non-metal tip if implants present)' },
      { fa: 'ست کورت‌های منطقه‌ای گریسی (1/2 یا 5/6 قدامی، 7/8 باکال/لینگوال خلفی، 11/12 مزیال خلفی، 13/14 دیستال خلفی و/یا After Five/Mini Five)', en: 'Gracey curettes (1/2 or 5/6 anterior, 7/8 buccal/lingual, 11/12 mesial, 13/14 distal, plus After Five/Mini Five as needed)' },
    ],
    instrumentRefs: ['inst-gracey-11-12', 'inst-unc15', 'inst-mirror-pliers'],
    materials: [
      { fa: 'مواد بی‌حسی موضعی مطابق ارزیابی بیمار، نرمال سالین استریل برای شستشوی ملایم شیار و گاز استریل', en: 'Clinician-selected local anesthesia, sterile saline for sulcular flushing & sterile gauze' },
      { fa: 'ساکشن پرحجم (HVE) و محافظ چشم بیمار و تیم درمان', en: 'High-volume evacuation (HVE) & protective eyewear' },
    ],
    equipmentPreparation: [
      {
        fa: 'بررسی تیزی و ضخامت ایمن تیغه کورت‌ها پیش از استریل، کالیبراسیون جریان آب و توان اسکیلر اولتراسونیک، فلاشینگ خط آب و نمایش چارت ۶ نقطه‌ای و رادیوگرافی‌های ربع هدف.',
        en: 'Verify curette edge sharpness and blade thickness prior to sterilization, flush ultrasonic lines, tune water mist, and display the 6-point chart and radiographs for the target quadrant.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-srp-p1',
        text: {
          fa: 'تایید تکمیل یا پیشرفت قابل قبول گام ۱ (آموزش بهداشت دهان، مشاوره ترک دخانیات/دیابت، اصلاح عوامل پلاک‌گیر) و مرور چارت ۶ نقطه‌ای و رادیوگرافی تحلیل استخوان و فورکیشن ربع هدف',
          en: 'Confirm Step 1 progress (OHI, smoking/diabetes counseling, overhang control) and review 6-point chart, furcations, and radiographic bone levels for the target quadrant',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-srp-p2',
        text: {
          fa: 'ارزیابی پزشکی (پروفیلاکسی قلبی AHA 2021 در صورت اندیکاسیون و وضعیت ضدانعقاد ADA 2022)، تایید رضایت آگاهانه (شامل احتمال تحلیل و حساسیت ریشه) و بی‌حسی موضعی عمقی زیر نظر درمانگر',
          en: 'Verify medical risk (AHA 2021 IE screening, ADA 2022 antithrombotics), document informed consent (including post-SRP shrinkage/sensitivity), and establish profound quadrant anesthesia',
        },
        sourceRef: 'ada-antithrombotics',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-srp-p3',
        text: {
          fa: 'چیدمان استریل کورت‌های منطقه‌ای گریسی تیز، اکسپلورر ODU 11/12، تیپ اولتراسونیک باریک با تست سایش کارت IFU و ساکشن HVE',
          en: 'Stage sterile sharp Gracey curettes, ODU 11/12 explorer, IFU wear-checked slim ultrasonic tip, and HVE aerosol capture',
        },
        instrumentRef: 'inst-gracey-11-12',
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-srp-s1',
        text: {
          fa: 'اجرای مرحله اول دبریدمان با اسکیلر اولتراسونیک (تیپ باریک، تطبیق پهلوی ۲–۳ میلی‌متر انتهایی و آب خنک‌کننده کافی) جهت شکستن جرم و شستشوی بیوفیلم با حفظ سمنتوم',
          en: 'Debride gross calculus and biofilm using slim ultrasonic tip (2–3 mm lateral adaptation, light touch, adequate water lavage) while protecting root cementum',
        },
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-srp-s2',
        text: {
          fa: 'تطبیق کورت‌های منطقه‌ای گریسی (1/2–5/6 قدامی، 7/8 باکال/لینگوال، 11/12 مزیال و 13/14 دیستال خلفی) با ساق ترمینال موازی محور دندان (زاویه برش حدود ۷۰ درجه) و ضربات همپوشان کوتاه و کنترل‌شده',
          en: 'Instrument surfaces with area-specific Gracey curettes (terminal shank parallel to tooth axis for ~70° cutting edge; 11/12 mesial, 13/14 distal) using short overlapping pull strokes',
        },
        detail: {
          fa: 'با حرکت اکتشافی سبک (Exploratory stroke) پله جرم را یافته، سپس با فشار جانبی کنترل‌شده در ضربه کششی آن را حذف کرده و از خراش تهاجمی بیش‌ازحد سمنتوم بپرهیزید.',
          en: 'Detect ledges with a light exploratory grasp, apply controlled lateral pressure during short working pull strokes, and avoid over-planing sound root structure.',
        },
        instrumentRef: 'inst-gracey-11-12',
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-srp-s3',
        text: {
          fa: 'ارزیابی لمسی تمام سطوح زیرلثه‌ای و فورکیشن‌ها با اکسپلورر ODU 11/12، شستشوی ملایم پاکت با سالین و کنترل هموستاز موضعی با فشار گاز',
          en: 'Verify smooth root tactility across subgingival walls and furcations with ODU 11/12 explorer, flush pockets gently with sterile saline, and verify local hemostasis',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-srp-s4',
        text: {
          fa: 'پرهیز از تجویز روتین آنتی‌بیوتیک سیستمیک (مطابق راهنمای EFP S3 2020)، آموزش مراقبت پس از دبریدمان و برنامه‌ریزی ارزیابی مجدد پس از دوره بلوغ بافتی طبق پروتکل بالینی',
          en: 'Avoid routine systemic antibiotics (per EFP S3 2020 stewardship), deliver post-SRP care/desensitizing guidance, and schedule post-healing re-evaluation per clinical protocol',
        },
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'perio-srp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی علمی و جایگاه SRP در درمان گام‌به‌گام', en: '1. Scientific Rationale & Stepwise EFP S3 / ADA Framework' },
        body: {
          fa: 'جرم‌گیری و تسطیح سطح ریشه (SRP یا ابزارگذاری زیرلثه‌ای) ستون اصلی گام دوم درمان پریودنتیت است. بر اساس راهنمای بالینی انجمن دندانپزشکی آمریکا (ADA 2015)، SRP به‌تنهایی با سطح اطمینان متوسط به طور میانگین حدود ۰.۵ میلی‌متر بهبود سطح چسبندگی بالینی (CAL) ایجاد می‌کند و راهنمای EFP S3 (۲۰۲۰) نیز انجام ابزارگذاری زیرلثه‌ای با ابزارهای دستی یا دستگاه‌های قدرتی (اولتراسونیک/سونیک) به تنهایی یا در ترکیب با یکدیگر را با قدرت توصیه می‌کند.',
          en: 'Scaling and root planing (subgingival instrumentation) is the cornerstone of Step 2 periodontitis care. The ADA (2015) clinical guideline reports moderate-certainty evidence that SRP alone achieves an average ~0.5 mm clinical attachment gain, while the EFP S3 guideline (2020) strongly recommends performing subgingival instrumentation with hand instruments, powered (sonic/ultrasonic) instruments, or both combined.',
        },
        clinicalNote: {
          fa: 'ابزارگذاری زیرلثه‌ای بدون کنترل بیوفیلم روزانه بیمار (گام ۱) و رفع عوامل پلاک‌گیر موضعی، منجر به بازتجمع سریع فلور بیماری‌زا و عود التهاب می‌شود.',
          en: 'Subgingival instrumentation without concurrent Step 1 daily biofilm control and correction of plaque-retentive factors leads to rapid subgingival recolonization.',
        },
        sourceIds: ['efp-s3-perio-2020', 'ada-perio-2015'],
      },
      {
        id: 'perio-srp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و هماهنگی با درمان‌های ترمیمی و پروتزی', en: '2. Indications & Periodontal–Restorative Interface' },
        body: {
          fa: 'SRP برای پاکت‌های ≥۴ میلی‌متر دارای خونریزی حین کاوش، رسوبات زیرلثه‌ای و تحلیل چسبندگی اندیکاسیون دارد. در طرح درمان جامع، حذف جرم و اصلاح اورهنگ‌های ترمیمی باید پیش از ثبت قالب نهایی یا تراش نهایی مارجین‌های نزدیک لثه انجام شود تا پس از فروکش کردن ادم و ثبات موقعیت لثه، تطابق حاشیه‌ای و سلامت چسبندگی سوپراکرستال حفظ گردد.',
          en: 'SRP is indicated for ≥4 mm pockets exhibiting BOP, subgingival calculus, and attachment loss. Within interdisciplinary care, subgingival debridement and overhang elimination precede definitive crown/restorative margin finalization so gingival shrinkage stabilizes before impressions and margins respect the supracrestal tissue attachment.',
        },
        bullets: [
          {
            fa: 'درمان‌های تکمیلی (مانند آنتی‌بیوتیک‌های موضعی یا سیستمیک) جایگزین کیفیت دبریدمان مکانیکی نیستند؛ EFP S3 (۲۰۲۰) مصرف روتین آنتی‌بیوتیک سیستمیک را در پریودنتیت Stage I–III توصیه نمی‌کند.',
            en: 'Adjuncts never substitute for thorough mechanical debridement; EFP S3 (2020) specifically recommends against routine systemic antibiotics alongside SRP.',
          },
        ],
        sourceIds: ['efp-s3-perio-2020', 'jepsen-2018-supracrestal'],
      },
      {
        id: 'perio-srp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها، شیارهای سالم و پرهیز از دبریدمان بیش‌ازحد', en: '3. Contraindications & Limits of Non-Surgical Access' },
        body: {
          fa: 'شیارهای سالم ۱ تا ۳ میلی‌متری بدون التهاب یا تحلیل چسبندگی نباید تحت تسطیح تهاجمی ریشه قرار گیرند زیرا الیاف سالم اپیتلیال و همبند تخریب می‌شوند. همچنین در پاکت‌های بسیار عمیق، آناتومی پیچیده فورکیشن‌های پیشرفته یا تقعرهای عمیق ریشه، دسترسی غیرجراحی محدودیت ذاتی دارد و پس از ارزیابی مجدد ممکن است نیازمند مرحله سوم (جراحی دسترسی یا ارجاع تخصصی) باشد.',
          en: 'Healthy 1–3 mm sulci must not receive aggressive subgingival root planing, which damages intact attachment fibers. Additionally, deep residual pockets, complex molar furcations, and deep root concavities carry anatomical access limits that may warrant Step 3 surgical evaluation upon re-assessment.',
        },
        bullets: [
          {
            fa: 'اصرار بر تراش تهاجمی و مکرر ریشه در یک جلسه به جای احترام به حذف کنترل‌شده جرم و اندوتوکسین سطحی، می‌تواند موجب حساسیت شدید عاج و ضایعات سرویکال غیرپوسیدگی شود.',
            en: 'Over-instrumentation aimed at aggressively stripping cementum rather than gently removing calculus and biofilm risks severe hypersensitivity and root substance loss.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020'],
      },
      {
        id: 'perio-srp-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، بی‌حسی و ریسک‌های سیستمیک', en: '4. Patient Screening, Anesthesia & Medical Modifiers' },
        body: {
          fa: 'پیش از آغاز، وضعیت دیابت، مصرف دخانیات، داروهای ضدانعقاد (ادامه معمول در اقدامات سرپایی با کنترل خونریزی موضعی طبق ADA 2022) و اندیکاسیون دقیق پروفیلاکسی اندوکاردیت (محدود به بیماران پرخطر AHA 2021) بررسی می‌شود. در ربع‌های دارای پاکت عمیق، بی‌حسی موضعی عمقی امکان دسترسی بدون درد به کف پاکت را فراهم می‌آورد و باید سقف دوز بی‌حسی بر حسب وزن و شرایط بیمار محاسبه گردد.',
          en: 'Review glycemic control, smoking, antithrombotic therapy (generally continued with local hemostasis per ADA 2022), and AHA (2021) high-risk IE prophylaxis indications. Profound local anesthesia enables comfortable access to deep pocket bases while observing weight-based maximum anesthetic dose limits.',
        },
        bullets: [
          {
            fa: 'در بیماران سیگاری یا دیابتی کنترل‌نشده، آگاه‌سازی واقع‌بینانه درباره پاسخ التیام کندتر و اهمیت گام ۱ پیش از درمان ضروری است.',
            en: 'Counsel smokers and poorly controlled diabetic patients candidly regarding attenuated healing responses and Step 1 adherence.',
          },
        ],
        sourceIds: ['ada-antithrombotics', 'aha-2021-ie', 'sanz-2018-perio-diabetes'],
      },
      {
        id: 'perio-srp-sec-equipment-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی کورت‌ها، اسکیلر و محیط بالینی', en: '5. Instrument Sharpness, Ultrasonic & Tray Readiness' },
        body: {
          fa: 'کاست استریل شامل تیپ اولتراسونیک باریک (کنترل‌شده با کارت سایش IFU)، ست کورت‌های گریسی تیز، اکسپلورر ODU 11/12، سرنگ سالین استریل و ساکشن HVE آماده می‌شود. تیزی کورت باید پیش از اتوکلاو بررسی شده باشد؛ کار با کورت کند جرم زیرلثه‌ای را صیقلی و صعب‌الحذف (Burnishing) می‌کند.',
          en: 'Prepare a sterile cassette with an IFU wear-checked slim ultrasonic tip, sharp Gracey curettes, ODU 11/12 explorer, sterile saline flush, and HVE. Blade sharpness must be verified before sterilization; dull blades burnish subgingival calculus smooth rather than fracturing it cleanly.',
        },
        bullets: [
          {
            fa: 'همیشه پروب UNC-15 را در سینی داشته باشید تا پیش و حین کار عمق دسترسی و هندسه فورکیشن چک شود.',
            en: 'Keep a UNC-15 probe on the tray to cross-check pocket topography and furcation entrances during instrumentation.',
          },
        ],
        sourceIds: ['carranza-perio', 'cdc-infection'],
      },
      {
        id: 'perio-srp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی فنی SRP و زیست‌شناسی التیام بافتی', en: '6. Instrumentation Sequencing & Periodontal Healing Biology' },
        body: {
          fa: 'معمولاً ابتدا با اسکیلر اولتراسونیک (حرکت جارویی پیوسته با کنار ۲–۳ میلی‌متر انتهایی تیپ و آب خنک‌کننده) جرم درشت و بیوفیلم شکسته و شسته می‌شود. سپس کورت‌های منطقه‌ای گریسی با زاویه کاری ذاتی ۷۰ درجه (ساق ترمینال موازی محور دندان و لبه برنده پایینی رو به ریشه) برای دبریدمان دقیق کف پاکت، زوایای خطی و تقعرهای ریشه به کار می‌روند. التیام بافتی پس از SRP عمدتاً از طریق کاهش ادم، انقباض مارجین لثه و تشکیل «اپیتلیوم اتصالی بلند (Long Junctional Epithelium)» رخ می‌دهد نه بازسازی کامل استخوان و الیاف جدید.',
          en: 'Sequencing typically begins with slim ultrasonic debridement (continuous sweeping lateral tip strokes with adequate coolant) to disrupt biofilm and gross calculus, followed by area-specific Gracey curettes (terminal shank parallel to the tooth surface to engage the self-angulated 70° lower cutting edge) using overlapping vertical, oblique, and horizontal strokes. Post-SRP healing predominantly occurs through gingival shrinkage and formation of a long junctional epithelium rather than true periodontal regeneration.',
        },
        bullets: [
          {
            fa: 'راهنمای شماره‌گذاری گریسی: 1/2، 3/4، 5/6 برای قدامی و پرمولرها؛ 7/8 و 9/10 برای سطوح باکال و لینگوال خلفی؛ 11/12 (و 15/16) برای مزیال خلفی؛ 13/14 (و 17/18) برای دیستال خلفی؛ نسخه‌های After Five (ساق بلندتر) و Mini Five (تیغه کوتاه‌تر) برای پاکت‌های عمیق و فورکیشن.',
            en: 'Gracey selector: 1/2, 3/4, 5/6 anterior/premolar; 7/8, 9/10 posterior facial/lingual; 11/12 (15/16) posterior mesial; 13/14 (17/18) posterior distal; After Five (+3 mm shank) and Mini Five (half-length blade) for deep pockets/furcations.',
          },
          {
            fa: 'ضربه اکتشافی (قلم‌دست سبک برای حس زبری ریشه) پیش از ضربه کاری (فشار جانبی کنترل‌شده در مسیر کشش کرونالی با تکیه‌گاه انگشتی محکم) انجام می‌شود.',
            en: 'Alternate light exploratory strokes (tactile calculus detection) with controlled working strokes using firm intraoral finger rests.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020'],
      },
      {
        id: 'perio-srp-sec-quality-control',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت لمسی و ارزیابی مجدد پس از التیام', en: '7. Tactile Root QC & Post-Healing Re-Evaluation' },
        body: {
          fa: 'کیفیت پایان ربع با عبور دادن آرام اکسپلورر ODU 11/12 در تمام شیارها، زاویه‌های خطی و ورودی فورکیشن جهت تایید نبود پله جرم و نرمی بافت سنجیده می‌شود. ارزیابی مجدد چارت ۶ نقطه‌ای پس از دوره مناسب التیام و بلوغ اپیتلیوم/کلاژن (که در پروتکل‌های بالینی و راهنماها بسته به شدت بیماری و قضاوت درمانگر، پس از چند هفته تا حدود ۶–۸ هفته تعیین می‌شود) وضعیت پاکت‌های باقیمانده، نیاز به تکرار موضعی یا ارجاع گام سوم را مشخص می‌کند.',
          en: 'Verify completion tactilely using an ODU 11/12 explorer across root surfaces, line angles, and furcations to ensure absence of residual calculus ledges alongside intact soft tissue. Schedule clinical re-evaluation once tissue remodeling matures (timing individualized by disease severity and clinician/local protocol) to assess pocket closure and Step 3 referral needs.',
        },
        bullets: [
          {
            fa: 'در معاینه مجدد، هدف اصلی کنترل التهاب (کاهش BOP) و کاهش پاکت‌های عمیق است، نه رسیدن غیرواقع‌بینانه به عدد صفر در دندان‌های با تحلیل استخوان پیشین.',
            en: 'Re-evaluation judges inflammation resolution (reduced BOP) and pocket closure rather than expecting zero attachment loss on reduced bone.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'perio-srp-sec-common-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج بالینی و پیشگیری', en: '8. Common Errors & Prevention' },
        body: {
          fa: 'شایع‌ترین خطاها عبارتند از: باقی گذاشتن جرم زیرلثه‌ای در ناحیه CEJ یا تقعر مزیال پرمولر اول بالا و مولرها، صیقلی کردن جرم با تیغه کند، به کار بردن لبه غیرفعال بالایی گریسی یا سیکل اسکیلر نوک‌تیز زیر لثه، و اتکا به آنتی‌بیوتیک سیستمیک به جای پاکسازی کامل مکانیکی.',
          en: 'Frequent errors include leaving residual calculus at the CEJ or root concavities (e.g., maxillary first premolar mesial concavity), burnishing calculus with dull blades, applying the inactive upper Gracey edge or pointed sickles subgingivally, and substituting systemic antibiotics for mechanical debridement.',
        },
        bullets: [
          {
            fa: 'اگر لبه لثه پس از جرم‌گیری سطحی سفت و جمع شود در حالی که جرم در عمق باقی مانده است، خطر ایجاد «آبسه پریودنتال پس از SRP» افزایش می‌یابد.',
            en: 'Leaving deep subgingival calculus beneath a shrinking gingival collar increases the risk of a post-SRP periodontal abscess.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020'],
      },
      {
        id: 'perio-srp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی حین و پس از SRP', en: '9. Intra-Op & Post-SRP Troubleshooting' },
        body: {
          fa: 'برای حلقه‌های جرم بسیار سخت روی CEJ، ابتدا با ضربات کوتاه عمودی اولتراسونیک یا کورت سخت‌تر لبه جرم را شکسته و سپس سطح ریشه را صاف کنید. در بروز حساسیت عاجی پس از کاهش تورم و عقب‌نشینی لثه، آموزش مسواک نرم، پرهیز از مسواک زدن بلافاصله پس از مواد اسیدی و بررسی عوامل حساسیت‌زدا (مانند وارنیش فلوراید یا خمیردندان ضدحساسیت با نظر درمانگر) کمک‌کننده است.',
          en: 'For tenacious ring-like calculus ledges, fracture segments incrementally with controlled short ultrasonic or rigid Gracey strokes before planing. For post-SRP dentin hypersensitivity following gingival shrinkage, counsel gentle soft-bristle hygiene and clinician-directed desensitizing options.',
        },
        bullets: [
          {
            fa: 'اگر خونریزی موضعی حین کار شدید بود، دید را با ساکشن و گاز مرطوب برقرار کرده و در پایان هموستاز را با فشار مستقیم گاز تایید کنید؛ در صورت ادامه غیرطبیعی یا تورم حاد، بیمار را برای ارزیابی مجدد احضار نمایید.',
            en: 'Control brisk localized sulcular bleeding via suction and direct moist gauze pressure; arrange prompt re-evaluation if bleeding persists or acute abscess develops.',
          },
        ],
        sourceIds: ['carranza-perio', 'ada-antithrombotics'],
      },
      {
        id: 'perio-srp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بیمار، کنترل آئروسل و خطرات بافتی', en: '10. Patient Safety, Aerosol Control & Antibiotic Stewardship' },
        body: {
          fa: 'محافظت بافت نرم با تکیه‌گاه انگشتی محکم، استفاده از ساکشن پرحجم (HVE) و محافظ چشم در برابر آئروسل و ذرات جرم الزامی است. همچنین از تیپ فلزی اولتراسونیک یا کورت فولادی روی سطح ایمپلنت مجاور استفاده نکنید و داروهای مسکن یا آنتی‌بیوتیک را بدون ارزیابی بالینی و اندیکاسیون دقیق تجویز ننمایید.',
          en: 'Protect soft tissues with stable fulcrums, deploy HVE and eyewear against aerosols/calculus fragments, avoid steel curettes/standard metal tips on adjacent titanium implants, and adhere strictly to EFP S3 antimicrobial stewardship.',
        },
        bullets: [
          {
            fa: 'در بیماران دارای دیابت، آگاهی از تغذیه مناسب پیش از ویزیت طولانی زیر بی‌حسی برای پیشگیری از هیپوگلیسمی اهمیت دارد.',
            en: 'Confirm diabetic patients have maintained normal caloric/medication intake before prolonged anesthetized SRP visits to prevent hypoglycemia.',
          },
        ],
        sourceIds: ['cdc-infection', 'efp-s3-perio-2020', 'little-falace'],
      },
      {
        id: 'perio-srp-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده، آموزش بیمار و ارجاع', en: '11. Chart Documentation & Re-Evaluation Planning' },
        body: {
          fa: 'ثبت دقیق ربع یا دندان‌های درمان‌شده، نوع و مقدار بی‌حسی مصرفی، ابزارهای استفاده‌شده، کنترل هموستاز، عوامل پلاک‌گیر ارجاع‌شده برای اصلاح ترمیمی، آموزش بهداشت و زمان ارزیابی مجدد طبق پروتکل کلینیک در پرونده الزامی است.',
          en: 'Document treated quadrants/teeth, anesthetic agent/dose, instrument sequence, confirmed hemostasis, restorative overhangs flagged for correction, tailored OHI, and re-evaluation scheduling per clinic protocol.',
        },
        bullets: [
          {
            fa: 'ثبت هشدارهای لازم به بیمار درباره حساسیت گذرای حرارتی و علائم نیازمند تماس (تب، تورم دردناک یا خونریزی ادامه دار).',
            en: 'Record patient discharge cautions regarding transient thermal sensitivity and red flags warranting clinic contact (increasing swelling, fever, or persistent bleeding).',
          },
        ],
        sourceIds: ['local-clinic-protocol-unverified', 'carranza-perio'],
      },
    ],
    checklistSections: [
      {
        id: 'perio-srp-chk-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار، گام ۱ و ایمنی پیش از بی‌حسی', en: 'Section 1: Patient Risk, Step 1 Verification & Consent' },
        items: [
          {
            id: 'perio-srp-p1',
            text: {
              fa: 'بررسی چارت ۶ نقطه‌ای، درگیری فورکیشن، رادیوگرافی تحلیل استخوان و تایید وضعیت گام ۱ (کنترل پلاک، عوامل خطر، اصلاح اورهنگ‌ها)',
              en: 'Review 6-point chart, furcations, radiographic bone levels, and Step 1 hygiene/risk-factor/overhang status for target quadrant',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-srp-p2',
            text: {
              fa: 'کنترل ریسک قلبی AHA 2021، وضعیت ضدانعقاد ADA 2022، قند خون/مصرف غذا و دریافت رضایت آگاهانه (احتمال تحلیل لثه و حساسیت)',
              en: 'Verify AHA (2021) IE criteria, ADA (2022) antithrombotics, diabetic meal/glycemic status, and informed consent (shrinkage/sensitivity risks)',
            },
            sourceRef: 'ada-antithrombotics',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-srp-p3',
            text: {
              fa: 'محاسبه دوز ایمن بی‌حسی موضعی بر اساس وزن/وضعیت پزشکی و ایجاد بی‌حسی عمقی ربع هدف پیش از ابزارگذاری زیرلثه‌ای',
              en: 'Verify individualized anesthetic dose limits and establish profound local anesthesia in the target quadrant',
            },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-srp-chk-sec-2',
        title: { fa: 'بخش ۲: چیدمان ابزارهای دستی، اولتراسونیک و کنترل آئروسل', en: 'Section 2: Armamentarium, Sharpness & Ultrasonic Setup' },
        items: [
          {
            id: 'perio-srp-arm-1',
            text: {
              fa: 'آماده‌سازی ست استریل کورت‌های منطقه‌ای گریسی تیز (با بررسی قبلی لبه و ضخامت تیغه) و اکسپلورر ODU 11/12',
              en: 'Stage sterile sharp area-specific Gracey curettes (pre-inspected for edge integrity and width) alongside ODU 11/12 explorer',
            },
            instrumentRef: 'inst-gracey-11-12',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-srp-arm-2',
            text: {
              fa: 'فلاش کردن خط آب اسکیلر اولتراسونیک، بررسی تیپ باریک پریودنتال روی کارت سایش IFU و جداسازی تیپ ایمپلنت‌دوست در صورت حضور ایمپلنت',
              en: 'Flush ultrasonic waterline, inspect slim perio tip on IFU wear gauge, and stage non-metal tip if implants are adjacent',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-srp-arm-3',
            text: {
              fa: 'برقراری ساکشن پرحجم (HVE)، عینک محافظ بیمار/تیم درمان و دسترسی به نرمال سالین استریل و گاز استریل',
              en: 'Position HVE for aerosol control, fit protective eyewear for patient/team, and stage sterile saline and gauze',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-srp-chk-sec-3',
        title: { fa: 'بخش ۳: اجرای دبریدمان اولتراسونیک، کورت‌های گریسی و QC لمسی', en: 'Section 3: Ultrasonic + Gracey Debridement & Tactile QC' },
        items: [
          {
            id: 'perio-srp-s1',
            text: {
              fa: 'حذف جرم درشت و بیوفیلم با اولتراسونیک (تماس پهلوی ۲–۳ میلی‌متر انتهایی تیپ، حرکت پیوسته، فشار سبک و آب خنک‌کننده کافی)',
              en: 'Disrupt gross calculus and biofilm via slim ultrasonic tip (2–3 mm lateral adaptation, continuous light sweeping strokes, adequate coolant)',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-srp-s2',
            text: {
              fa: 'تطبیق کورت گریسی مناسب سطح دندان (11/12 مزیال، 13/14 دیستال، 7/8 باکال/لینگوال) با ساق ترمینال موازی ریشه و ضربات کنترل‌شده بدون صیقلی کردن جرم',
              en: 'Adapt surface-matched Gracey curettes (11/12 mesial, 13/14 distal, 7/8 facial/lingual) with terminal shank parallel to root and controlled pull strokes',
            },
            instrumentRef: 'inst-gracey-11-12',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-srp-s3',
            text: {
              fa: 'کنترل لمسی زیرلثه‌ای سطوح ریشه، زوایای خطی و فورکیشن با اکسپلورر 11/12، شستشوی ملایم با سالین و تایید هموستاز موضعی',
              en: 'Verify smooth subgingival root and furcation tactility with ODU 11/12 explorer, flush gently with saline, and confirm local hemostasis',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-srp-chk-sec-4',
        title: { fa: 'بخش ۴: مدیریت پس از کار، پرهیز از آنتی‌بیوتیک روتین و ثبت پرونده', en: 'Section 4: Stewardship, Post-Care & Re-Evaluation Logging' },
        items: [
          {
            id: 'perio-srp-doc-1',
            text: {
              fa: 'پرهیز از تجویز روتین آنتی‌بیوتیک سیستمیک همراه با SRP (EFP S3 2020) و ارجاع موارد نیازمند اصلاح اورهنگ ترمیمی پیش از قالب‌گیری نهایی',
              en: 'Adhere to EFP S3 (2020) antimicrobial stewardship (avoid routine systemic antibiotics) and coordinate restorative overhang correction/maturation timing',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-srp-doc-2',
            text: {
              fa: 'آموزش مراقبت بعد از کار (مسواک نرم، کنترل حساسیت ریشه، پرهیز از جویدن هنگام بی‌حسی و علائم هشدار آبسه یا خونریزی)',
              en: 'Provide post-SRP guidance (soft hygiene, sensitivity care, lip/cheek bite precaution while numb, and swelling/bleeding contact red flags)',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-srp-doc-3',
            text: {
              fa: 'ثبت ربع درمان‌شده، کارپول بی‌حسی، هموستاز و زمان‌بندی ارزیابی مجدد چارت ۶ نقطه‌ای مطابق پروتکل کلینیک و شدت بیماری',
              en: 'Document treated quadrant, anesthetic used, hemostasis, and individualized post-healing re-evaluation appointment per clinic protocol',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'نبود پله جرم زیرلثه‌ای قابل لمس در معاینه با اکسپلورر ODU 11/12، به‌ویژه در تقعرهای مزیال، خط CEJ و دهانه فورکیشن‌ها.', en: 'Absence of detectable subgingival calculus ledges on ODU 11/12 check across CEJ, mesial concavities, and furcation entrances.' },
      { fa: 'حفظ سلامت و یکپارچگی حاشیه لثه بدون پارگی تروماتیک و تایید هموستاز پایدار پیش از ترخیص بیمار.', en: 'Intact atraumatic gingival margins and confirmed local hemostasis before discharge.' },
    ],
    safetyNotes: [
      { fa: 'همواره از تکیه‌گاه محکم انگشتی استفاده کنید و در ربع‌های دارای تحلیل شدید از اعمال فشار افقی کنترل‌نشده بپرهیزید.', en: 'Maintain firm intraoral finger rests and controlled lateral pressure to avoid soft-tissue laceration.' },
      { fa: 'آنتی‌بیوتیک سیستمیک به عنوان جایگزین یا ضمیمه روتین در درمان غیرجراحی توصیه نمی‌شود (EFP S3 2020).', en: 'Do not routinely prescribe systemic antibiotics alongside SRP (EFP S3 2020).' },
    ],
    warnings: [
      { fa: 'رها کردن جرم در کف پاکت هنگام بسته شدن لبه لثه می‌تواند باعث ایجاد آبسه پریودنتال حاد پس از SRP شود.', en: 'Leaving residual subgingival calculus in deep pockets as marginal tissue tightens can trigger an acute post-SRP periodontal abscess.' },
      { fa: 'کار با تیغه کورت کند یا اعمال فشار بیش از حد روی تیپ اولتراسونیک باعث صیقلی شدن جرم، آسیب حرارتی یا شیارافتادگی عمیق در سمنتوم و عاج می‌شود.', en: 'Dull curettes or excessive ultrasonic pressure burnishes calculus and gouges or overheats root dentin.' },
    ],
    commonMistakes: [
      { fa: 'تکیه بر کورت یونیورسال برای نواحی خلفی عمیق بدون توجه به تطبیق زاویه‌دار مزیال (11/12) و دیستال (13/14).', en: 'Omitting area-specific Gracey 11/12 (mesial) and 13/14 (distal) adaptation in deep posterior pockets.' },
      { fa: 'ادامه دادن کار بدون بی‌حسی کافی در پاکت‌های ملتهب و عمیق که مانع رسیدن تیغه به کف پاکت می‌شود.', en: 'Attempting deep subgingival planing without adequate anesthesia, leaving calculus near the pocket base.' },
    ],
    troubleshooting: [
      { fa: 'اگر دسترسی با تیغه استاندارد گریسی در پاکت عمقی تنگ دشوار بود، از گریسی After Five یا Mini Five با ساق بلندتر/تیغه کوچک‌تر استفاده کنید.', en: 'If standard Gracey blades bind in deep narrow pockets or tight furcations, switch to After Five or Mini Five curettes.' },
      { fa: 'در صورت باقی ماندن التهاب موضعی یا پاکت عمقی مقاوم در جلسه ارزیابی مجدد، علت‌یابی (جرم باقیمانده، اورهنگ، ترک ریشه، ضایعه اندو-پریو) و در صورت نیاز ارجاع به جراحی پریودنتال انجام دهید.', en: 'If deep inflamed pockets persist at re-evaluation, re-check for residual calculus, overhangs, vertical fracture, or endo-perio pathology and evaluate Step 3 referral.' },
    ],
    documentation: [
      { fa: 'ثبت ربع‌ها/دندان‌های درمان‌شده، داروی بی‌حسی و دوز، ابزارها، وضعیت هموستاز، مشاوره بهداشت و نوبت ارزیابی مجدد.', en: 'Record quadrants/teeth treated, anesthetic type and dose, instruments used, hemostasis, OHI delivered, and re-evaluation schedule.' },
      { fa: 'درج گزارش دندان‌های نیازمند اصلاح ترمیمی (اورهنگ) یا ارزیابی احتمالی جراحی/اندودانتیکس.', en: 'Note teeth needing restorative overhang correction or future surgical/endodontic reassessment.' },
    ],
    sourceIds: ['efp-s3-perio-2020', 'ada-perio-2015', 'carranza-perio', 'jepsen-2018-supracrestal', 'ada-antithrombotics', 'aha-2021-ie', 'sanz-2018-perio-diabetes', 'cdc-infection', 'little-falace', 'local-clinic-protocol-unverified'],
    tags: ['srp', 'scaling', 'root planing', 'gracey', 'efp s3', 'جرم گیری'],
  }),

  // =========================================================================
  // 4. perio-ultrasonic (equipment)
  // =========================================================================
  buildGuide({
    id: 'perio-ultrasonic',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-ultrasonic',
    guideType: 'equipment',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'اصول علمی، ایمنی و کنترل عفونت اسکیلرهای اولتراسونیک',
      en: 'Ultrasonic Scalers: Mechanics, Clinical Safety & Infection Control',
    },
    englishTerminology: 'Magnetostrictive & Piezoelectric Ultrasonic Instrumentation',
    summary: {
      fa: 'راهنمای تخصصی تجهیزات اولتراسونیک پریودنتال: مقایسه فنی مگنتواستریکتیو (حرکت بیضوی/مدور) و پیزوالکتریک (حرکت خطی)، میکروستریمینگ آکوستیک و لاواژ، تطبیق پهلوی ۲–۳ میلی‌متر انتهایی تیپ، ارزیابی فرسودگی تیپ طبق کارت IFU، کنتراندیکاسیون روی ایمپلنت تیتانیوم و سرامیک‌ها، شواهد به‌روز دستگاه‌های قلبی کاشتنی (Niu 2020)، استاندارد CDC خطوط آب (≤۵۰۰ CFU/mL و فلاشینگ ۲۰–۳۰ ثانیه) و کنترل آئروسل.',
      en: 'Technical equipment guide comparing magnetostrictive (elliptical) vs. piezoelectric (linear) motion, acoustic microstreaming and lavage, 2–3 mm lateral tip adaptation, IFU tip wear-gauge checks, titanium implant and ceramic precautions, CIED/pacemaker systematic review evidence (Niu 2020), CDC DUWL quality (≤500 CFU/mL & 20–30 s flushing), and aerosol control.',
    },
    description: {
      fa: 'تفاوت فناوری پیزوالکتریک و مگنتواستریکتیو، تنظیم توان و آب خنک‌کننده، تست سایش تیپ، نکات دستگاه‌های قلبی و نگهداری خطوط آب یونیت.',
      en: 'Comparing piezoelectric and magnetostrictive transducers, power/water tuning, tip wear inspection, CIED safety evidence, and waterline infection control.',
    },
    purpose: {
      fa: 'بهره‌برداری ایمن و کارآمد از اسکیلرهای اولتراسونیک بدون آسیب حرارتی یا مکانیکی به ریشه، ترمیم‌ها و ایمپلنت‌ها و با رعایت استانداردهای کنترل عفونت و آئروسل.',
      en: 'Operate ultrasonic scalers safely and effectively while protecting cementum, restorations, implants, patients with CIEDs, and clinic waterlines/air quality.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'HeartPulse',
    indications: [
      { fa: 'جرم‌گیری فوق و زیرلثه‌ای، اختلال بیوفیلم باکتریایی و لاواژ داخل پاکت‌های پریودنتال به صورت مستقل یا در ترکیب با ابزارهای دستی (EFP S3 2020).', en: 'Supra- and subgingival calculus disruption, biofilm removal, and pocket lavage either alone or combined with hand curettes (EFP S3 2020).' },
      { fa: 'پاکسازی کنترل‌شده ایمپلنت‌ها منحصراً با تیپ‌های غیرفلزی PEEK، پلیمر یا اختصاصی سازگار با تیتانیوم مطابق بروشور (IFU) و نیاز کلینیکی.', en: 'Controlled peri-implant biofilm care strictly using manufacturer-approved non-metallic (PEEK/polymer) implant-safe tips when indicated.' },
    ],
    contraindications: [
      { fa: 'تماس دادن تیپ فلزی استاندارد با سطوح ایمپلنت تیتانیومی، مارجین‌های نازک پرسلن/سرامیک شکننده، لبه‌های کامپوزیت رزین و مینای دمینرالیزه.', en: 'Applying bare metal ultrasonic tips against titanium implant fixtures/abutments, thin ceramic margins, resin composites, or demineralized enamel.' },
      { fa: 'استفاده از آب متصل به خطوط یونیت (DUWL) در اعمال جراحی باز با اکسپوز استخوان؛ هرگونه ابزارگذاری جراحی نیازمند سرم سالین استریل مستقل از DUWL است (CDC 2003).', en: 'Connecting surgical open-bone ultrasonic tips to standard DUWLs; procedures exposing bone mandate dedicated sterile saline delivery bypassing DUWLs (CDC 2003).' },
    ],
    patientFactors: [
      { fa: 'بیماران دارای دستگاه‌های قلبی کاشتنی (Pacemaker/ICD): مرور نظام‌مند Niu و همکاران (۲۰۲۰) در آزمایش‌های بالینی تداخل معنادار کلینیکی را در فواصل استاندارد نشان نداده، اما تداخل نزدیک در آزمایشگاه گزارش شده است؛ بررسی کارت دستگاه، پیروی از IFU سازنده اسکیلر، مشاوره کاردیولوژیست در مدل‌های قدیمی و حفظ فاصله هندپیس/سیم از ژنراتور قفسه سینه توصیه می‌شود.', en: 'Patients with CIEDs (pacemakers/ICDs): Niu et al. (2020) found no clinically significant interference in clinical studies at normal working distance despite close-proximity in vitro noise; review device ID/IFU, consult cardiology for older/unshielded models, and keep cords/handpiece away from the chest generator.' },
      { fa: 'ارزیابی ریسک آئروسل، سابقه بیماری‌های تنفسی مسری و حساسیت حرارتی دندان‌ها (تنظیم دمای آب ولرم در صورت امکان دستگاه و بهره‌گیری از HVE).', en: 'Screen aerosol risks, respiratory precautions, and thermal tooth sensitivity (deploy HVE and verify warm coolant option if device-supported).' },
    ],
    requiredInstruments: [
      { fa: 'هندپیس اولتراسونیک (مگنتواستریکتیو یا پیزوالکتریک)، اینسرت یا تیپ‌های استریل و آچار گشتاور مخصوص تیپ پیزو', en: 'Ultrasonic handpiece (magnetostrictive or piezoelectric), sterile inserts/tips & manufacturer torque wrench' },
      { fa: 'کارت راهنمای سایش تیپ (Tip Wear Guide) مطابق برند دستگاه و ابزارهای محافظتی پایه', en: 'Brand-specific tip wear gauge card & diagnostic mirror' },
    ],
    instrumentRefs: ['inst-unc15', 'inst-mirror-pliers'],
    materials: [
      { fa: 'تیپ‌های غیرفلزی PEEK/پلیمر در صورت وجود ایمپلنت، ساکشن پرحجم (HVE) و محافظ چشم برای بیمار و تیم', en: 'Implant-safe PEEK/polymer tips when implants present, high-volume evacuation (HVE) & protective eyewear' },
    ],
    equipmentPreparation: [
      {
        fa: 'فلاش کردن خط آب در ابتدای شیفت (۲ دقیقه) و بین هر بیمار (۲۰ تا ۳۰ ثانیه مطابق CDC 2003/2016)، بررسی تست کیفی آب یونیت (استاندارد ≤۵۰۰ CFU/mL)، سفت کردن تیپ پیزو با آچار گشتاور تا صدای کلیک و کنترل هاله مه (Mist) در نوک تیپ.',
        en: 'Purge waterline at morning start and for 20–30 seconds between patients (CDC 2003/2016), confirm DUWL monitoring compliance (≤500 CFU/mL), seat piezo tips with torque wrench, and verify fine mist coolant halo.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-ult-p1',
        text: {
          fa: 'فلاش کردن خط آب قلم به مدت ۲۰ تا ۳۰ ثانیه پیش از نصب تیپ استریل برای کاهش بار میکروبی خط آب (CDC 2003/2016)',
          en: 'Flush ultrasonic waterline for 20–30 seconds prior to seating sterile insert/tip to purge planktonic material (CDC 2003/2016)',
        },
        sourceRef: 'cdc-2003',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ult-p2',
        text: {
          fa: 'اندازه‌گیری تیپ روی کارت Tip Wear Guide سازنده پیش از استفاده و کنار گذاشتن تیپ‌های ساییده‌شده یا خمیده مطابق IFU',
          en: 'Measure working tip against manufacturer Tip Wear Guide and retire worn or bent tips strictly per device IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ult-p3',
        text: {
          fa: 'مرور سابقه دستگاه قلبی کاشتنی (CIED) طبق IFU سازنده و شواهد Niu 2020، شناسایی ایمپلنت/سرامیک‌ها و استقرار ساکشن HVE و محافظ چشم',
          en: 'Screen CIED/pacemaker history per IFU and Niu (2020) guidance, note implants/ceramics, and stage HVE and eye protection',
        },
        sourceRef: 'niu-2020-cied',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-ult-s1',
        text: {
          fa: 'تنظیم کمترین توان موثر متناسب با نوع رسوب (توان پایین با تیپ باریک برای بیوفیلم زیرلثه‌ای؛ توان بالاتر فقط برای جرم سنگین فوق‌لثه‌ای) و تایید جریان خنک‌کننده مه ظریف بدون داغ شدن دسته',
          en: 'Select lowest effective power setting for deposit density (low for slim subgingival biofilm lavage; higher only for heavy supragingival ledges) and confirm fine mist spray without overheating',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ult-s2',
        text: {
          fa: 'تطبیق ۲ تا ۳ میلی‌متر انتهایی پهلوی تیپ موازی محور سطح دندان با فشار پر سبک و حرکت جارویی پیوسته؛ هرگز نوک تیز را عمود بر دندان نگیرید',
          en: 'Adapt only the terminal 2–3 mm lateral aspect parallel to the tooth using feather-light pressure and continuous sweeping strokes—never direct the tip point perpendicularly',
        },
        detail: {
          fa: 'در پیزوالکتریک فقط دو سطح جانبی و در مگنتواستریکتیو هر چهار وجه فعال هستند، اما در هر دو نوع نباید نوک تیز به صورت عمودی روی عاج یا سمنتوم تکیه کند.',
          en: 'Piezoelectric tips vibrate linearly (predominantly lateral faces active) while magnetostrictive tips move elliptically; in both designs, avoid perpendicular point contact.',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ult-s3',
        text: {
          fa: 'نگهداری مداوم دهانه ساکشن پرحجم (HVE) نزدیک میدان کار برای کنترل آئروسل و محافظت از بافت نرم، سرامیک‌ها و ایمپلنت‌ها',
          en: 'Maintain continuous HVE positioning close to the working site for aerosol capture while protecting ceramics, composites, and implant surfaces',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ult-s4',
        text: {
          fa: 'پایان کار: فلاش ۲۰ تا ۳۰ ثانیه‌ای خط آب، باز کردن تیپ پیزو با آچار گشتاور، شستشوی اولتراسونیک/پاکسازی و استریلیزاسیون اتوکلاو طبق IFU سازنده و پروتکل CDC',
          en: 'Post-use: flush line for 20–30 s, unscrew piezo tip with torque wrench, clean, package with chemical indicator, and autoclave per brand IFU and CDC standards',
        },
        sourceRef: 'cdc-2003',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'perio-ultrasonic-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مکانیسم عمل، میکروستریمینگ و مقایسه فناوری‌ها', en: '1. Operating Physics, Cavitation & Piezo vs. Magnetostrictive Design' },
        body: {
          fa: 'اسکیلرهای اولتراسونیک از طریق ارتعاش مکانیکی با بسامد بالا همراه با پدیده کاویتاسیون (تشکیل و فروپاشی میکروحباب‌ها در مایع)، میکروستریمینگ آکوستیک و شستشوی پیوسته پاکت (Lavage)، جرم و بیوفیلم را مختل می‌کنند. دو خانواده اصلی شامل مگنتواستریکتیو (حرکت بیضوی/مدور که همه وجوه تیپ را فعال می‌سازد اما گرمای داخلی بیشتری در دسته تولید می‌کند) و پیزوالکتریک (حرکت خطی رفت‌وبرگشتی که عمدتاً وجوه پهلویی را فعال می‌سازد و با اتلاف گرمای کمتر در دسته همراه است) هستند.',
          en: 'Ultrasonic scalers disrupt calculus and subgingival biofilm via high-frequency tip oscillation paired with cavitational bubble activity, acoustic microstreaming, and fluid lavage. Magnetostrictive inserts move elliptically/orbitally (making all four tip sides active with greater handpiece heat generation), whereas piezoelectric crystals vibrate linearly back-and-forth (predominantly lateral faces active with lower transducer heat).',
        },
        clinicalNote: {
          fa: 'از نظر پیامد بالینی کاهش عمق پاکت و CAL، راهنمای EFP S3 (۲۰۲۰) کارایی دستگاه‌های قدرتی و ابزارهای دستی را مشابه گزارش کرده و انتخاب میان آن‌ها را به دسترسی، آناتومی و مهارت درمانگر وابسته می‌داند.',
          en: 'Regarding clinical attachment and pocket outcomes, EFP S3 (2020) recognizes powered and hand instruments as comparably effective.',
        },
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020'],
      },
      {
        id: 'perio-ultrasonic-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های کاربرد اولتراسونیک', en: '2. Clinical Indications for Ultrasonic Instrumentation' },
        body: {
          fa: 'ابزارهای اولتراسونیک برای حذف جرم فوق‌لثه‌ای و زیرلثه‌ای، دبریدمان سریع و با ارگونومی بهتر در پاکت‌های عمیق و فورکیشن‌ها (با تیپ‌های بسیار باریک)، شستشوی بیوفیلم در مراقبت نگهدارنده و استفاده با تیپ‌های غیرفلزی تاییدشده روی ایمپلنت‌ها به کار می‌روند.',
          en: 'Ultrasonic units are indicated for supra- and subgingival calculus fracture, ergonomic debridement of deep pockets and furcations using slim periodontal tips, supportive periodontal biofilm lavage, and implant maintenance when fitted with IFU-approved non-metallic tips.',
        },
        bullets: [
          {
            fa: 'کاربرد تیپ‌های باریک پریودنتال در پاکت‌های عمیق، نیاز به خم کردن بیش‌ازحد لثه و خستگی انگشتان در مقایسه با دبریدمان صرفاً دستی جرم حجیم را کاهش می‌دهد.',
            en: 'Slim periodontal inserts improve access in narrow deep pockets and reduce operator fatigue during heavy deposit removal.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-perio-2020'],
      },
      {
        id: 'perio-ultrasonic-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و سطوح آسیب‌پذیر', en: '3. Contraindications & Vulnerable Surfaces' },
        body: {
          fa: 'تیپ‌های فلزی استاندارد هرگز نباید مستقیماً با ایمپلنت‌های تیتانیومی (ایجاد خراش و تجمع پلاک بعدی)، مارجین‌های ظریف سرامیک/ونیر (خطر لب‌پریدگی)، سطوح کامپوزیت رزین و مینای دمینرالیزه تماس داده شوند. همچنین استفاده از آب غیر استریل یونیت برای اسکیلر روی استخوان اکسپوزشده جراحی طبق CDC 2003 ممنوع است.',
          en: 'Bare metal ultrasonic tips must never contact titanium dental implants (causing micro-scratches that foster plaque retention), thin porcelain/veneer margins (chipping hazard), resin composites, or demineralized enamel. Connecting standard dental unit waterlines to surgical bone-exposure procedures is prohibited under CDC (2003).',
        },
        bullets: [
          {
            fa: 'پیش از کار روی سرامیک، ارتودنسی یا ایمپلنت، راهنمای سازگاری تیپ در IFU را بررسی کنید.',
            en: 'Always verify tip material compatibility in the manufacturer IFU prior to scaling near ceramic restorations, orthodontic brackets, or implants.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-periimplant-2023', 'cdc-2003'],
      },
      {
        id: 'perio-ultrasonic-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، دستگاه‌های قلبی کاشتنی (CIED) و آئروسل', en: '4. Patient Factors, CIED Evidence & Aerosol Risk' },
        body: {
          fa: 'در بیماران دارای پیس‌میکر یا دفیبریلاتور کاشتنی (ICD)، مرور نظام‌مند Niu و همکاران (۲۰۲۰) نشان داد اگرچه آزمون‌های آزمایشگاهی در فاصله بسیار نزدیک تداخل الکترومغناطیسی نشان داده‌اند، مطالعات بالینی داخل بدن انسان تداخل معنادار کلینیکی در عملکرد دستگاه‌های مدرن شیلددار در فاصله معمول کاری ثبت نکرده‌اند. با این حال بررسی مدل دستگاه بیمار، رعایت IFU اسکیلر، مشاوره قلب در دستگاه‌های قدیمی‌تر و دور نگه داشتن کابل و هندپیس از محل ژنراتور ضروری است.',
          en: 'For patients with cardiovascular implantable electronic devices (CIEDs), the systematic review by Niu et al. (2020) found that while in vitro tests at extreme close range showed noise, clinical human studies demonstrated no clinically significant interference with contemporary shielded pacemakers/ICDs at routine working distances. Still, verify the patient device card, follow scaler IFU constraints, consult cardiology for older/non-standard devices, and keep cords/handpieces clear of the chest generator.',
        },
        bullets: [
          {
            fa: 'در بیماران دارای حساسیت حرارتی یا عاج اکسپوزشده، کاهش توان، جریان آب کافی بدون سرمای بیش‌ازحد و در صورت نیاز بی‌حسی موضعی آسایش کار را تضمین می‌کند.',
            en: 'For thermal root sensitivity, moderate power settings, adequate non-chilled lavage, and clinician-directed local anesthesia preserve patient comfort.',
          },
        ],
        sourceIds: ['niu-2020-cied', 'little-falace'],
      },
      {
        id: 'perio-ultrasonic-sec-equipment-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی دستگاه، استاندارد خطوط آب CDC و تست سایش تیپ', en: '5. DUWL Flushing (CDC), Tip Wear Card & Torque Setup' },
        body: {
          fa: 'بر اساس استاندارد CDC (۲۰۰۳/۲۰۱۶)، آب خروجی خطوط یونیت در اقدامات غیرجراحی باید معیار آب آشامیدنی EPA (حداکثر ۵۰۰ CFU/mL) را برآورده سازد و پیش از هر بیمار خطوط متصل به دهان از جمله اسکیلر اولتراسونیک به مدت ۲۰ تا ۳۰ ثانیه فلاش شوند (و در آغاز شیفت صبحگاهی تخلیه کامل صورت گیرد). سپس تیپ با آچار گشتاور سازنده بسته شده و روی کارت سایش IFU بررسی می‌شود.',
          en: 'Per CDC (2003/2016), nonsurgical dental unit waterlines must meet EPA drinking-water quality (≤500 CFU/mL) and be flushed thoroughly at morning startup plus for 20–30 seconds between patients for every device entering the mouth. Seat piezo tips using the brand torque wrench and verify working tip length on the IFU wear gauge card.',
        },
        bullets: [
          {
            fa: 'منابع درسی پریودنتیکس اشاره می‌کنند که سایش تدریجی نوک تیپ (مثلاً حدود ۱ تا ۲ میلی‌متر کاهش طول) افت شدید کارایی نوسان ایجاد کرده و نیاز به بررسی دقیق در کارت سایش IFU همان برند دارد.',
            en: 'Periodontology textbooks note progressive efficiency loss with tip shortening (often ~1–2 mm on brand wear guides), requiring confirmation against the specific manufacturer wear card.',
          },
        ],
        sourceIds: ['cdc-2003', 'cdc-infection', 'carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-ultrasonic-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. تکنیک تطبیق پهلوی، توان و کنترل گرما', en: '6. Lateral Tip Adaptation, Power Tuning & Thermal Control' },
        body: {
          fa: 'کمترین توان موثر را متناسب با نوع تیپ و رسوب برگزینید؛ تیپ‌های باریک زیرلثه‌ای معمولاً باید در توان پایین تا متوسط طبق IFU کار کنند تا نشکنند. تنها ۲ تا ۳ میلی‌متر انتهایی پهلوی تیپ را با فشار بسیار سبک (پَر مانند) و حرکت جارویی پیوسته روی سطح ریشه تطبیق دهید. توقف در یک نقطه یا فشار زیاد باعث توقف نوسان تیپ، تولید گرمای مضر و ایجاد گودال روی سمنتوم می‌شود.',
          en: 'Select the lowest effective power setting compatible with tip geometry (slim subgingival tips generally require low-to-medium power per IFU to prevent fracture). Adapt only the terminal 2–3 mm lateral surface parallel to the tooth with feather-light touch and continuous sweeping motion. Lingering in one spot or pressing firmly dampens oscillation, raises thermal risk, and gouges root structure.',
        },
        bullets: [
          {
            fa: 'جهت پیشگیری از آسیب شدید حرارتی پالپ و بافت لثه، جریان آب باید همواره مه ظریف و خنک در نوک تیپ تشکیل دهد.',
            en: 'Maintain continuous water coolant producing a fine halo mist at the tip to prevent pulpal and periodontal thermal injury.',
          },
        ],
        sourceIds: ['carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-ultrasonic-sec-quality-control',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت کارکرد و سلامت سطح ریشه', en: '7. Operational Quality Control & Root Integrity' },
        body: {
          fa: 'خروجی پایدار آب بدون داغ شدن دسته یا تیپ، نبود صدای سوت یا لرزش غیرطبیعی، و سطح ریشه عاری از شیارهای خراش مکانیکی معیارهای کنترل کیفیت کار با اولتراسونیک هستند. پس از اتمام دبریدمان اولتراسونیک، سطوح زیرلثه‌ای باید با اکسپلورر لمسی بررسی و در صورت نیاز با کورت دستی تکمیل شوند.',
          en: 'Operational QC confirms steady cool spray without transducer overheating, absence of chatter/whistling from loose inserts, and scratch-free root surfaces checked tactilely with an explorer and refined with hand curettes where needed.',
        },
        bullets: [
          {
            fa: 'ثبت دوره‌ای نتایج پایش باکتریولوژیک خطوط آب یونیت (≤۵۰۰ CFU/mL) بخشی از کنترل کیفیت کلینیک است.',
            en: 'Maintain periodic clinic DUWL microbial test logs (≤500 CFU/mL) as part of institutional quality assurance.',
          },
        ],
        sourceIds: ['cdc-2003', 'carranza-perio'],
      },
      {
        id: 'perio-ultrasonic-sec-common-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج و پیشگیری', en: '8. Common Ultrasonic Errors & Prevention' },
        body: {
          fa: 'شایع‌ترین خطاها شامل قرار دادن نوک تیز تیپ با زاویه عمود روی دندان (ایجاد خراش و درد شدید)، ادامه کار با تیپ فرسوده و کوتاه‌شده، استفاده از توان بالا با تیپ‌های باریک زیرلثه‌ای، کم بودن آب خنک‌کننده، و کار بدون ساکشن پرحجم است.',
          en: 'Common pitfalls include pointing the tip perpendicularly against the tooth, operating worn shortened tips, running slim inserts at excessive power, inadequate water cooling, and omitting HVE aerosol capture.',
        },
        bullets: [
          {
            fa: 'در مگنتواستریکتیو، جا انداختن نادرست اینسرت با واشر O-ring خشک یا ترک‌خورده سبب نشت آب و افت ارتعاش می‌شود.',
            en: 'Seating magnetostrictive inserts with dry or cracked O-rings causes water leakage and erratic tip vibration.',
          },
        ],
        sourceIds: ['carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-ultrasonic-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی فنی حین کار', en: '9. Chairside Device Troubleshooting' },
        body: {
          fa: 'در صورت سوت کشیدن، لرزش نامنظم یا افت قدرت تیپ پیزوالکتریک، دستگاه را متوقف کرده و محکم بودن تیپ را با آچار گشتاور و سلامت رزوه/واشر را بررسی کنید. اگر دسته گرم شد یا آب قطع گردید، فوراً کار را متوقف کرده و فشار ورودی آب، فیلتر و حباب هوای خط آب را پیش از ادامه اصلاح کنید.',
          en: 'If a piezoelectric tip whistles, chatters, or loses amplitude, stop immediately and check tip seating with the torque wrench and inspect threads/O-ring seals. If the handpiece heats up or coolant falters, halt operation and resolve waterline pressure, clogs, or air locks before resuming.',
        },
        bullets: [
          {
            fa: 'هیچ‌گاه تیپ‌های خمیده یا ترک‌خورده اولتراسونیک را با انبردست صاف نکنید؛ احتمال شکست ناگهانی نوک درون پاکت یا بلع/آسپیراسیون وجود دارد.',
            en: 'Never bend bent ultrasonic tips back into shape; metal fatigue creates an acute intraoral tip fracture and aspiration risk.',
          },
        ],
        sourceIds: ['manufacturer-ifu-unverified', 'carranza-perio'],
      },
      {
        id: 'perio-ultrasonic-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی آئروسل، چشم، خطوط آب و استریلیزاسیون', en: '10. Aerosol Safety, Eye Protection & Sterile Reprocessing' },
        body: {
          fa: 'کاربرد اولتراسونیک آئروسل قابل توجهی تولید می‌کند؛ بنابراین استفاده هم‌زمان از HVE، ماسک مناسب، محافظ صورت/چشم و شیلد حفاظتی برای بیمار ضروری است. پس از هر بیمار، خط آب ۲۰ تا ۳۰ ثانیه فلاش شده، تیپ و هندپیس قابل اتوکلاو مطابق IFU دستگاه شستشو، بسته‌بندی با اندیکاتور و اتوکلاو می‌شوند (هرگز به ضدعفونی سطحی بسنده نکنید).',
          en: 'Ultrasonic scaling generates substantial aerosols; pair care with continuous HVE, fluid-resistant masks, face/eye shields, and patient eyewear. After every patient, flush lines for 20–30 seconds and thoroughly clean, pouch with indicators, and heat-sterilize removable tips/handpieces per IFU and CDC standards—never rely on surface wiping alone.',
        },
        bullets: [
          {
            fa: 'تیپ‌های پیزوالکتریک را همواره با محافظ رزوه/کاست و بدون فشار مکانیکی روی نوک ظریف استریل کنید.',
            en: 'Reprocess fine tips inside protective tip guards or surgical cassettes to prevent bending or percutaneous injury.',
          },
        ],
        sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-ultrasonic-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی تجهیزات و کنترل کیفی کلینیک', en: '11. Equipment Logs, Tip Retirement & Waterline Records' },
        body: {
          fa: 'ثبت تاریخ بررسی کارت سایش و تعویض تیپ‌های فرسوده، لاگ روزانه و دوره‌ای نگهداری و تست میکروبی خطوط آب یونیت (≤۵۰۰ CFU/mL)، استریلیزاسیون هندپیس و ثبت نوع تیپ (مانند PEEK روی ایمپلنت) در پرونده بیمار یا دفتر تجهیزات الزامی است.',
          en: 'Log tip wear-gauge inspections and tip retirements, daily/periodic DUWL maintenance and microbial test logs (≤500 CFU/mL), handpiece sterilization loads, and implant-safe tip usage in clinic records.',
        },
        bullets: [
          {
            fa: 'در صورت مشاهده ترک، داغ شدن غیرعادی دسته یا خرابی مکرر تیپ، دستگاه را برچسب خروج از سرویس زده و به بخش فنی ارجاع دهید.',
            en: 'Tag malfunctioning transducers or overheating handpieces out of service immediately and document biomedical servicing.',
          },
        ],
        sourceIds: ['cdc-2003', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'perio-ult-chk-sec-1',
        title: { fa: 'بخش ۱: کنترل آب، تست سایش تیپ و ایمنی بیمار', en: 'Section 1: Waterline Flush, Wear Gauge & Patient Safety' },
        items: [
          {
            id: 'perio-ult-p1',
            text: {
              fa: 'فلاش کردن خط آب قلم به مدت ۲۰ تا ۳۰ ثانیه پیش از نصب تیپ (و تخلیه صبحگاهی در شروع شیفت) مطابق CDC 2003/2016',
              en: 'Flush waterline for 20–30 seconds before seating insert/tip (plus morning startup purge) per CDC 2003/2016',
            },
            sourceRef: 'cdc-2003',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ult-p2',
            text: {
              fa: 'بررسی طول تیپ روی کارت Tip Wear Guide سازنده و تعویض تیپ‌های فرسوده یا خمیده مطابق IFU',
              en: 'Inspect tip length against brand Tip Wear Guide card and discard worn or bent tips per manufacturer IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ult-p3',
            text: {
              fa: 'بررسی وضعیت پیس‌میکر/ICD (کارت دستگاه، IFU و شواهد Niu 2020)، حضور ایمپلنت/سرامیک و نصب عینک محافظ و HVE',
              en: 'Verify CIED status (device ID, scaler IFU, Niu 2020 context), screen for implants/ceramics, and ready HVE + eyewear',
            },
            sourceRef: 'niu-2020-cied',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-ult-chk-sec-2',
        title: { fa: 'بخش ۲: تنظیمات توان، تطبیق پهلوی و ایمنی سطحی', en: 'Section 2: Power Tuning, Lateral Adaptation & Surface Protection' },
        items: [
          {
            id: 'perio-ult-s1',
            text: {
              fa: 'تنظیم کمترین توان موثر متناسب با نوع تیپ و جرم، و تایید خروج مه ظریف آب خنک‌کننده در نوک تیپ',
              en: 'Select lowest effective power setting for tip type and verify fine cool mist halo at working tip',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ult-s2',
            text: {
              fa: 'تطبیق تنها ۲ تا ۳ میلی‌متر انتهایی پهلوی تیپ موازی سطح ریشه با حرکت جارویی مداوم و پرهیز از زاویه عمود نوک تیپ',
              en: 'Adapt only terminal 2–3 mm lateral surface parallel to tooth with light continuous sweeping motion—never point tip perpendicularly',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ult-s3',
            text: {
              fa: 'ممانعت از تماس تیپ فلزی با ایمپلنت تیتانیوم، سرامیک ظریف و کامپوزیت (استفاده از تیپ PEEK/پلیمر در صورت نیاز روی ایمپلنت) و حفظ HVE فعال',
              en: 'Keep bare metal tips off titanium implants, fine ceramics, and composites (switch to IFU-approved non-metal tips for implants) while maintaining HVE',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-ult-chk-sec-3',
        title: { fa: 'بخش ۳: عیب‌یابی، استریلیزاسیون و ثبت نگهداری', en: 'Section 3: Troubleshooting, Autoclaving & Equipment Logs' },
        items: [
          {
            id: 'perio-ult-s4',
            text: {
              fa: 'فلاش ۲۰–۳۰ ثانیه‌ای خط آب پس از بیمار، باز کردن تیپ با آچار گشتاور و پاکسازی/پوچ‌بندی/اتوکلاو طبق IFU و CDC',
              en: 'Flush line 20–30 s post-patient, detach tip with torque wrench, clean, pouch with indicator, and autoclave per IFU and CDC',
            },
            sourceRef: 'cdc-2003',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ult-m2',
            text: {
              fa: 'بازرسی سلامت واشر O-ring، نبود ترک یا داغ‌شدن دسته و حذف فوری تیپ‌های خمیده بدون تلاش برای صاف کردن',
              en: 'Inspect O-ring seals and transducer heat; immediately retire cracked or bent tips without attempting re-bending',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ult-m3',
            text: {
              fa: 'ثبت تعویض تیپ‌های ساییده‌شده و پایش دوره‌ای خطوط آب (≤۵۰۰ CFU/mL) در دفتر نگهداری تجهیزات کلینیک',
              en: 'Document tip retirements and periodic DUWL quality compliance (≤500 CFU/mL) in clinic equipment logs',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'جریان مستمر مه آب خنک بدون افزایش دمای هندپیس و نبود خراش مکانیکی روی ریشه یا مارجین ترمیم‌ها.', en: 'Steady cool mist lavage without handpiece overheating and scratch-free root and restoration surfaces.' },
      { fa: 'انطباق کامل تست سایش تیپ با کارت IFU و رعایت مستند استاندارد خطوط آب ≤۵۰۰ CFU/mL (CDC).', en: 'Verified IFU wear-gauge compliance and documented ≤500 CFU/mL DUWL monitoring per CDC.' },
    ],
    safetyNotes: [
      { fa: 'هرگز نوک تیز تیپ را عمود بر سطح دندان قرار ندهید و فقط با کنار ۲–۳ میلی‌متر انتهایی و فشار سبک کار کنید.', en: 'Never direct the tip point perpendicular to the tooth; adapt only the terminal 2–3 mm lateral surface lightly.' },
      { fa: 'همواره هم‌زمان از ساکشن پرحجم (HVE) و حفاظت چشمی/ماسک برای کنترل آئروسل استفاده کنید.', en: 'Deploy continuous HVE, eye protection, and PPE to mitigate ultrasonic splatter and aerosol.' },
    ],
    warnings: [
      { fa: 'استفاده از تیپ فرسوده (>۲ میلی‌متر سایش در راهنماهای درسی/IFU) راندمان لرزش را شدیداً کاهش داده و باعث فشار دست بیشتر و تولید گرمای مضر می‌شود.', en: 'Worn tips lose oscillation amplitude, prompting excessive force and root overheating; replace per IFU wear card.' },
      { fa: 'هرگز از خطوط آب استاندارد یونیت در جراحی باز استخوانی استفاده نکنید؛ اقدامات جراحی نیازمند سرم سالین استریل مستقل از DUWL هستند (CDC 2003).', en: 'Never feed DUWL water into open-flap bone surgery; surgical procedures require sterile saline independent of DUWLs (CDC 2003).' },
    ],
    commonMistakes: [
      { fa: 'استفاده از توان بالا روی تیپ‌های باریک زیرلثه‌ای که خطر شکستگی تیپ و درد بیمار را بالا می‌برد.', en: 'Operating slim subgingival inserts on high power, increasing tip fracture risk and patient discomfort.' },
      { fa: 'آسیب به سطح ایمپلنت‌های تیتانیومی یا لبه‌های ونیر سرامیکی با تیپ فلزی متعارف.', en: 'Contacting titanium implants or ceramic veneer margins with bare metal ultrasonic tips.' },
    ],
    troubleshooting: [
      { fa: 'اگر تیپ پیزو سوت می‌کشد یا می‌لرزد، توقف کرده و با آچار گشتاور اتصال و واشر O-ring را بررسی کنید.', en: 'If a piezo tip chatters or squeals, stop immediately and verify torque-wrench seating and O-ring integrity.' },
      { fa: 'در صورت افت فشار آب یا گرم شدن هندپیس، مسیر شیر آب و حباب‌های خط آب را پیش از ادامه کار اصلاح نمایید.', en: 'If water mist drops or the handpiece warms up, clear water-line restrictions or air locks before resuming.' },
    ],
    documentation: [
      { fa: 'ثبت تعویض تیپ‌های فرسوده، خرابی احتمالی هندپیس و پایش دوره‌ای کیفیت آب DUWL در لاگ تجهیزات کلینیک.', en: 'Log worn-tip replacements, transducer service alerts, and DUWL quality test records in clinic maintenance logs.' },
      { fa: 'ثبت استفاده از تیپ غیرایمپلنت‌خراش (PEEK/پلیمر) و ملاحظات خاص بیمار (CIED یا حساسیت شدید) در پرونده.', en: 'Record use of implant-safe tips and patient-specific CIED or sensitivity precautions in the clinical chart.' },
    ],
    sourceIds: ['carranza-perio', 'efp-s3-perio-2020', 'efp-s3-periimplant-2023', 'niu-2020-cied', 'cdc-2003', 'cdc-infection', 'little-falace', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ultrasonic', 'piezo', 'magnetostrictive', 'duwl', 'cied', 'اولتراسونیک'],
  }),

  // =========================================================================
  // 5. perio-instruments (instrument — patientAssessment N/A)
  // =========================================================================
  buildGuide({
    id: 'perio-instruments',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ابزارهای دستی پریودانتیکس: هندسه، کاربری و اصول تیز کردن ایمن',
      en: 'Periodontal Hand Instruments: Geometry, Selection & Safe Sharpening',
    },
    englishTerminology: 'Sickle Scalers, Universal & Area-Specific Gracey Curettes, Sharpening & Reprocessing',
    summary: {
      fa: 'مرجع دقیق ابزارشناسی پریودانتیکس بدون وابستگی به ارزیابی بالینی بیمار: ساختار و تمایز هندسی اسکیلر سیکل فوق‌لثه‌ای، کورت یونیورسال (زاویه ۹۰ درجه و دو لبه برنده)، کورت منطقه‌ای گریسی (زاویه ۷۰ درجه، تک‌لبه پایینی، مدل‌های استاندارد/After Five/Mini Five)، فایل و اکسپلورر ODU 11/12، هندسه صحیح سنگ‌زدن (حفظ زاویه داخلی ۷۰–۸۰ درجه و نوک گرد) و الزامات کنترل عفونت CDC برای تیزکردن ایمن و کنار گذاشتن تیغه‌های نازک مستعد شکست.',
      en: 'Comprehensive instrument-domain reference detailing structural geometry of supragingival sickle scalers, universal curettes (90° blade, dual edges), area-specific Gracey curettes (70° offset, single lower edge, After Five/Mini Five), ODU 11/12 explorers, stone sharpening angles (70°–80° internal angle, rounded toe preservation), fatigue-retirement checks, and CDC sterile sharpening/reprocessing rules.',
    },
    description: {
      fa: 'شناخت دقیق تفاوت سیکل اسکیلر، کورت یونیورسال و کورت گریسی، تشخیص لبه فعال، روش تیز کردن اصولی و چرخه استریلیزاسیون.',
      en: 'Structural differentiation of sickle scalers, universal curettes, and Gracey curettes, active edge identification, stone sharpening mechanics, and sterile reprocessing.',
    },
    purpose: {
      fa: 'انتخاب دقیق ابزار دستی متناسب با ناحیه آناتومیک دندان، حفظ لبه برنده کارآمد با زاویه صحیح و پیشگیری از آسیب بافتی، شکست تیغه یا خطرات کنترل عفونت.',
      en: 'Guide accurate hand-instrument selection by dental anatomy, preserve keen cutting geometry through controlled sharpening, and prevent tissue trauma, blade fracture, and cross-contamination.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'HeartPulse',
    indications: [
      { fa: 'انتخاب ابزار دستی مناسب برای معاینه لمسی (ODU 11/12، UNC-15، نایبرز)، جرم‌گیری فوق‌لثه‌ای (سیکل اسکیلر) و دبریدمان زیرلثه‌ای و فورکیشن (کورت‌های یونیورسال و گریسی).', en: 'Selecting appropriate hand instruments for tactile detection (ODU 11/12, UNC-15, Nabers), supragingival scaling (sickles), and subgingival/furcation debridement (universal and Gracey curettes).' },
      { fa: 'بازرسی تیزی پیش از کار و تیز کردن منظم تیغه‌ها در چارچوب کنترل عفونت ایمن کلینیک (پیش از بسته‌بندی اتوکلاو پس از دکنتامیناسیون یا با سنگ استریل).', en: 'Routine edge sharpness inspection and controlled blade maintenance integrated within safe decontamination and sterilization workflows.' },
    ],
    contraindications: [
      { fa: 'ورود اسکیلر سیکل نوک‌تیز و مقطع مثلثی به عمق شیار و پاکت زیرلثه‌ای به دلیل آسیب حتمی به بافت نرم پاکت.', en: 'Inserting pointed triangular sickle scalers deeply subgingivally due to severe risk of soft-tissue laceration.' },
      { fa: 'استفاده بالینی یا تیز کردن مکرر کورت‌هایی که پهنای تیغه آن‌ها در اثر سایش بیش از حد بسیار نازک شده و مستعد شکست داخل‌دهانی هستند.', en: 'Clinical use or continued sharpening of excessively narrowed, metal-fatigued curettes prone to intraoral tip breakage.' },
      { fa: 'تیز کردن ابزار آلوده با سنگ غیراستریل در کنار یونیت حین درمان بیمار به دلیل خطر جراحت پوستی و آلودگی متقاطع (CDC).', en: 'Chairside sharpening of contaminated instruments with unsterile stones, creating percutaneous sharps-injury and cross-contamination hazards.' },
    ],
    requiredInstruments: [
      { fa: 'ست تشخیصی: پروب UNC-15، پروب فورکیشن نایبرز و اکسپلورر ODU 11/12', en: 'Diagnostic set: UNC-15 probe, Nabers furcation probe & ODU 11/12 explorer' },
      { fa: 'اسکیلر سیکل فوق‌لثه‌ای (مانند H6/H7 یا Nevi)، کورت یونیورسال (مانند Barnhart 5/6 یا Columbia 13/14) و ست کورت‌های منطقه‌ای گریسی (1/2، 5/6، 7/8، 11/12، 13/14، After Five/Mini Five)', en: 'Supragingival sickle scalers, universal curettes & area-specific Gracey set (1/2, 5/6, 7/8, 11/12, 13/14, After Five/Mini Five)' },
      { fa: 'سنگ تیزکن ظریف استریل‌شده یا اختصاصی (آرکانزاس طبیعی/سنتتیک/سرامیکی) و میله تست پلاستیکی/اکریلیک', en: 'Clean/sterile sharpening stone (Arkansas/ceramic per stone IFU) & acrylic test stick' },
    ],
    instrumentRefs: ['inst-gracey-11-12', 'inst-unc15'],
    materials: [
      { fa: 'روانکار متناسب با سنگ (آب یا روغن سازگار مطابق IFU سنگ تیزکن) و پاک‌کننده آنزیمی برای شستشوی اولتراسونیک پس از تیزکردن', en: 'Stone-compatible lubricant (water or oil per stone IFU) & enzymatic cleaner for post-sharpening ultrasonic wash' },
      { fa: 'پوچ استریلیزاسیون دارای اندیکاتور شیمیایی و محافظ نوک ابزار', en: 'Autoclave pouches with internal/external chemical indicators & tip guards' },
    ],
    equipmentPreparation: [
      {
        fa: 'چیدمان ایستگاه تیزکردن در بخش پردازش ابزار تمیز (یا استفاده از سنگ اتوکلاوشده) با نور متمرکز رومیزی، سطح غیرلغزنده، روانکار مناسب سنگ و میله تست اکریلیک استریل/تمیز.',
        en: 'Stage sharpening station inside the clean instrument-processing zone (or use autoclaved stones) with focused task lighting, stable non-slip support, stone lubricant, and acrylic test stick.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-inst-p1',
        text: {
          fa: 'تست تیزی تیغه زیر نور متمرکز (نبود خط انعکاس نور براق روی لبه برنده) و گزش سبک با زاویه کاری روی میله تست اکریلیک',
          en: 'Inspect blade edges under direct task light (absence of bright glare line) and test gentle catch on an acrylic test stick',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-inst-p2',
        text: {
          fa: 'ارزیابی ضخامت، تقارن و یکپارچگی تیغه؛ خروج و کنار گذاشتن ابزارهای بسیار نازک‌شده (کاهش شدید عرض اولیه) یا دارای خمیدگی ساق',
          en: 'Inspect blade thickness and shank alignment; immediately retire excessively narrowed or bent blades at risk of intraoral fracture',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-inst-p3',
        text: {
          fa: 'تفکیک ابزارهای فوق‌لثه‌ای (سیکل با نوک تیز) از کورت‌های زیرلثه‌ای (گریسی و یونیورسال با پشت و نوک گرد) روی میز کار یا کاست',
          en: 'Separate pointed supragingival sickle scalers from rounded-toe subgingival curettes inside the cassette layout',
        },
        instrumentRef: 'inst-gracey-11-12',
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-inst-s1',
        text: {
          fa: 'محدود کردن اسکیلر سیکل به جرم فوق‌لثه‌ای و نواحی تنگ تماس بدون ورود عمقی به زیر لثه برای پیشگیری از پارگی بافت نرم',
          en: 'Restrict pointed triangular sickle scalers strictly to supragingival calculus and tight interproximal coronal areas—avoid deep subgingival entry',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-inst-s2',
        text: {
          fa: 'انتخاب لبه فعال کورت گریسی: ساق ترمینال عمود بر کف و بررسی انحنای رو به پایین صورت تیغه برای تشخیص لبه برنده پایینی (Lower cutting edge)؛ یا هر دو لبه در کورت یونیورسال ۹۰ درجه',
          en: 'Identify active Gracey lower cutting edge (terminal shank held upright; face tilts down toward the active edge) vs. dual active edges on 90° universal curettes',
        },
        instrumentRef: 'inst-gracey-11-12',
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-inst-s3',
        text: {
          fa: 'تیز کردن کنترل‌شده ابزار تمیز و دکنتامینه‌شده با زاویه داخلی حدود ۷۰ تا ۸۰ درجه بین صورت تیغه و سطح سنگ (زاویه سنگ به صورت تیغه ۱۰۰ تا ۱۱۰ درجه) همراه با دور زدن ملایم دور نوک (Toe) و حذف براده فلزی (Wire edge)',
          en: 'Sharpen decontaminated instruments maintaining ~70°–80° internal face-to-lateral angle (~100°–110° stone-to-face angle), rounding gently around the toe and finishing downward to remove wire edge',
        },
        detail: {
          fa: 'تیز کردن صورت تیغه (Face) به جای سطح جانبی به سرعت باعث نازک شدن و شکنندگی تیغه می‌شود.',
          en: 'Avoid sharpening across the blade face—sharpen lateral surfaces to preserve blade thickness and strength.',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-inst-s4',
        text: {
          fa: 'پس از تیزکردن: شستشوی اولتراسونیک کامل برای حذف براده‌های فلزی و روغن سنگ، خشک‌کردن، بسته‌بندی با اندیکاتور شیمیایی و اتوکلاو بخار پیش از کاربرد بیمار بعدی (CDC 2003/2016)',
          en: 'Post-sharpening: ultrasonically clean to remove metal grit and stone lubricant, dry, pouch with chemical indicator, and steam autoclave prior to clinical use (CDC 2003/2016)',
        },
        sourceRef: 'cdc-2003',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'perio-instruments-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار کلی و طبقه‌بندی ابزارهای دستی پریودنتیکس', en: '1. Classification & Structural Design of Periodontal Hand Instruments' },
        body: {
          fa: 'ابزارهای دستی پریودنتیکس بر پایه سه بخش دسته (Handle)، ساق (Shank: بخش عملکردی و پایانی Terminal shank) و تیغه کاری (Working-end) طراحی شده‌اند و به گروه‌های تشخیصی (پروب‌ها و اکسپلوررها)، دبریدمان فوق‌لثه‌ای (سیکل اسکیلرها)، دبریدمان زیرلثه‌ای (کورت‌های یونیورسال و منطقه‌ای گریسی) و ابزارهای تخصصی تکمیلی (فایل‌ها، هوها و چیزل‌ها) تقسیم می‌شوند. ارگونومی دسته‌های سبک با قطر مناسب و توازن دوطرفه، خستگی دست و سندرم تونل کارپال را کاهش می‌دهد.',
          en: 'Periodontal hand instruments consist of a handle, shank (functional and terminal shank), and working end, grouped into diagnostic tools (probes/explorers), supragingival scalers (sickles), subgingival debridement instruments (universal and area-specific Gracey curettes), and supplemental calculus-fracturing tools (files, hoes, chisels). Lightweight, wider-diameter balanced handles improve tactile sensitivity and reduce clinician hand fatigue.',
        },
        sourceIds: ['carranza-perio'],
      },
      {
        id: 'perio-instruments-sec-indications',
        domain: 'indications',
        title: { fa: '۲. هندسه تیغه و کاربرد هر خانواده ابزار', en: '2. Blade Geometry & Anatomical Selection Matrix' },
        body: {
          fa: 'انتخاب ابزار دقیق مستلزم شناخت مقطع عرضی، زاویه صورت تیغه و نوک ابزار است: سیکل اسکیلر دارای مقطع مثلثی، دو لبه برنده، پشت نوک‌تیز و نوک برنده تیز بوده و مختص جرم فوق‌لثه‌ای و زیر نقطه تماس‌های تنگ است؛ کورت یونیورسال مقطع نیم‌دایره‌ای، پشت گرد و نوک گرد با زاویه ۹۰ درجه بین صورت و ساق پایینی دارد و هر دو لبه آن فعال هستند؛ کورت گریسی با زاویه ذاتی ۷۰ درجه تراش خورده که تنها لبه پایینی آن فعال است و برای تطبیق دقیق با انحناهای سطوح اختصاصی دندان طراحی شده است.',
          en: 'Tool selection depends on cross-sectional geometry and shank offset: Sickle scalers have a triangular cross-section, pointed back, and sharp tip strictly for supragingival deposits; Universal curettes feature a semicircular cross-section, rounded back/toe, and 90° face-to-shank angle with two active cutting edges; Gracey curettes feature a 70° offset blade with a single active lower edge engineered for surface-specific subgingival adaptation.',
        },
        bullets: [
          {
            fa: 'گریسی‌های اصلاح‌شده: After Five (ساق پایانی ۳ میلی‌متر بلندتر و تیغه باریک‌تر برای پاکت‌های ≥۵ میلی‌متر) و Mini Five (تیغه با نصف طول استاندارد برای فورکیشن‌ها، خط زاویه‌ها و پاکت‌های باریک قدامی).',
            en: 'Modified Gracey variants: After Five (+3 mm terminal shank and thinned blade for ≥5 mm pockets) and Mini Five (half-length blade for furcations and tight deep pockets).',
          },
          {
            fa: 'اکسپلورر ODU 11/12 با انحنای مشابه گریسی 11/12/13/14 بهترین ابزار لمسی برای شناسایی جرم زیرلثه‌ای باقیمانده پیش و پس از دبریدمان است.',
            en: 'The ODU 11/12 explorer mirrors Gracey curvature to provide superior tactile detection of subgingival calculus ledges.',
          },
        ],
        sourceIds: ['carranza-perio'],
      },
      {
        id: 'perio-instruments-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ابزار، شکست تیغه و خطرات بافتی', en: '3. Contraindications, Tissue Trauma & Blade Fracture Limits' },
        body: {
          fa: 'ورود سیکل اسکیلر نوک‌تیز به عمق پاکت زیرلثه‌ای موجب پارگی دیواره نرم پاکت و آسیب لثه می‌شود. کورت‌های فولادی کربنی/ضدزنگ معمولی نباید روی ایمپلنت‌های تیتانیومی به کار روند (برای ایمپلنت از ابزارهای تیتانیومی/پلیمری/PEEK سازگار استفاده شود). همچنین ابزارهایی که در پی سنگ‌زنی‌های مکرر بیش از حد باریک شده‌اند یا ساق ترک‌خورده/خمیده دارند، باید فوراً از رده خارج شوند.',
          en: 'Avoid deep subgingival insertion of pointed sickle scalers (soft-tissue laceration), avoid bare stainless-steel curettes on titanium implants (select implant-safe tools per EFP 2023), and never use over-narrowed or bent-shank blades that risk snapping inside a periodontal pocket.',
        },
        bullets: [
          {
            fa: 'اگر هنگام تیز کردن با نگاه کردن از نمای عرضی، تیغه کمتر از حدود نیمی از عرض اولیه خود را حفظ کرده باشد، جایگزینی کاست ایمن‌تر از ادامه تیز کردن است.',
            en: 'When repeated sharpening narrows blade width below roughly half of original thickness, retire the instrument rather than risking intraoral fracture.',
          },
        ],
        sourceIds: ['carranza-perio', 'efp-s3-periimplant-2023'],
      },
      {
        id: 'perio-instruments-sec-equipment-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۴. آماده‌سازی ایستگاه بازرسی و سنگ تیزکن', en: '4. Edge Inspection & Sharpening Station Readiness' },
        body: {
          fa: 'سنگ تیزکن متناسب با جنس (سنگ‌های روغنی مثل آرکانزاس طبیعی، سنگ‌های آبی/سرامیکی یا کارتیج‌های استریل‌شونده) طبق راهنمای سازنده سنگ روان‌کاری و روی میز پایدار قرار می‌گیرد. وجود منبع نور مستقیم و میله تست پلاستیکی/اکریلیک برای تشخیص خط نور روی لبه کند و آزمون گزش تمیز ضروری است.',
          en: 'Prepare the sharpening stone (Arkansas oil stone, water/ceramic stone, or autoclavable stone per manufacturer instructions) on a stable surface with appropriate lubricant, direct overhead lighting, and a clean plastic/acrylic test stick.',
        },
        bullets: [
          {
            fa: 'تست بازتاب نور: لبه کند سطح صافی دارد که نور مستقیم را به صورت خط سفید براق بازتاب می‌دهد؛ لبه تیز هیچ خط نوری بازتاب نمی‌کند.',
            en: 'Glare test: a dull rounded cutting edge reflects overhead light as a bright white line, whereas a keen sharp junction reflects no line.',
          },
        ],
        sourceIds: ['carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-instruments-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. گام‌های استاندارد تیز کردن با حفظ هندسه تیغه', en: '5. Controlled Stone Sharpening Mechanics' },
        body: {
          fa: 'پس از دکنتامیناسیون و تمیز کردن کامل ابزار (یا با سنگ استریل)، دسته ابزار را طوری بگیرید که صورت تیغه (Face) کاملاً افقی و موازی زمین باشد. سپس سنگ را عمود بر زمین (۹۰ درجه) قرار داده و به اندازه حدود ۱۰ تا ۲۰ درجه به سمت عقب باز کنید تا زاویه میان سنگ و صورت تیغه بین ۱۰۰ تا ۱۱۰ درجه (معادل زاویه برش داخلی ۷۰ تا ۸۰ درجه میان صورت و دیواره جانبی تیغه) برقرار شود. با حرکات ملایم به سمت بالا و پایین (و پایان با حرکت رو به پایین برای جلوگیری از ایجاد لبه سیمی) تیغه را تیز کرده و به صورت قوسی ملایم حول نوک گرد کورت حرکت دهید تا نوک تیز نشود.',
          en: 'Stabilize the decontaminated instrument so the blade face is parallel to the floor. Place the stone at 90° to the face, then tilt ~10°–20° outward to establish a 100°–110° stone-to-face angle (preserving the 70°–80° internal cutting angle). Use light, rhythmic up-and-down strokes—finishing on a downward stroke to minimize wire edges—while sweeping gently around the rounded toe to prevent creating a sharp point.',
        },
        bullets: [
          {
            fa: 'در کورت‌های گریسی چون صورت تیغه به اندازه ۲۰ درجه کج است، با قرار دادن ساق پایینی در زاویه مناسب و تراز کردن صورت تیغه موازی زمین می‌توان هر لبه فعال را بدون تغییر زاویه اصلی تیز کرد.',
            en: 'For offset Gracey blades, orient the blade face horizontally (rather than strictly vertical terminal shank) so the 100°–110° stone angle automatically matches the single lower cutting edge.',
          },
          {
            fa: 'پس از تیزکردن هر تیغه، گزش تمیز بدون لغزش روی میله تست اکریلیک بررسی و براده‌ی فلزی (Wire edge) پیش از شستشو و استریل حذف می‌شود.',
            en: 'Confirm a clean bite on the acrylic test stick without chatter and ensure no loose metal burrs remain before ultrasonic cleaning.',
          },
        ],
        sourceIds: ['carranza-perio'],
      },
      {
        id: 'perio-instruments-sec-quality-control',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت تیغه، انحنای نوک و تعادل ساق', en: '6. Edge Quality Control & Blade Geometry Audit' },
        body: {
          fa: 'ابزار آماده بسته‌بندی باید فاقد خط بازتاب نور روی لبه برنده، دارای گزش یکنواخت از پاشنه تا نوک روی میله تست، دارای نوک گرد ایمن بدون زوایای تیز سه‌گوش در کورت‌ها، و بدون ذرات روغن یا براده فلزی پیش از قرارگیری در پوچ اتوکلاو باشد.',
          en: 'Inspect finished instruments for zero glare-line reflection, crisp uniform catch along the acrylic stick from heel to toe, preserved rounded toe contour (no triangular sharpening corners), and clean grit-free surfaces prior to pouching.',
        },
        bullets: [
          {
            fa: 'هم‌زمان شماره و کد حکاکی‌شده ابزارها در کاست بررسی می‌شود تا ابزارهای اشتباه یا مستهلک به موقع جایگزین گردند.',
            en: 'Audit cassette inventory markings concurrently so mismatched or fatigued instruments are replaced proactively.',
          },
        ],
        sourceIds: ['carranza-perio', 'cdc-infection'],
      },
      {
        id: 'perio-instruments-sec-common-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای رایج در کاربری و تیز کردن ابزارها', en: '7. Common Handling & Sharpening Pitfalls' },
        body: {
          fa: 'شایع‌ترین خطاها شامل کار با لبه غیرفعال بالایی کورت گریسی، سنگ زدن صورت تیغه (Face) که باعث تضعیف فوری تیغه می‌شود، گرد نکردن نوک حین تیز کردن (تبدیل کورت گرد به نوک تیز خطرساز)، ایجاد زاویه بیش از حد باز یا بسته، و استفاده از روغن فراوان بدون شستشوی اولتراسونیک پس از سنگ‌زنی است.',
          en: 'Frequent mistakes include engaging the inactive upper edge of a Gracey curette, sharpening across the blade face (rapidly thinning the blade), creating sharp pointed corners on curette toes, drifting outside the 100°–110° stone angle, and omitting post-sharpening ultrasonic grit removal.',
        },
        bullets: [
          {
            fa: 'اعمال فشار زیاد روی سنگ، گرمای موضعی و شکل‌گیری سریع لبه برنده نامتقارن یا حفره‌دار را تشدید می‌کند.',
            en: 'Heavy stone pressure distorts blade taper asymmetrically and prematurely shortens instrument lifespan.',
          },
        ],
        sourceIds: ['carranza-perio'],
      },
      {
        id: 'perio-instruments-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی سنگ تیزکن و تیغه‌های تغییرشکل‌یافته', en: '8. Troubleshooting Glazed Stones & Damaged Blades' },
        body: {
          fa: 'اگر سنگ تیزکن با براده‌های فلزی سیاه و صیقلی شد (Glazing)، طبق نوع سنگ (شستشو با صابون/آب یا روغن پاک‌کننده مجاز) سطح سنگ را احیا کنید تا اثر سایندگی بازگردد. در صورت مشاهده پله یا ناهمواری شدید روی لبه برنده، به صورت کنترل‌شده سطح جانبی را یکدست کرده یا در صورت کاهش ضخامت بیش از حد، ابزار را کنار بگذارید.',
          en: 'When stones glaze with embedded metal particles, clean them using water/soap or stone-specific oil per IFU to restore abrasive cut. If deep nicks persist on a blade edge without sufficient remaining metal thickness, retire the instrument safely.',
        },
        bullets: [
          {
            fa: 'در سیستم‌های تیزکن غیرنیاز به تیز کردن (Ever-sharp / روکش‌دار کارخانه)، هرگز از سنگ ساینده معمولی استفاده نکنید زیرا پوشش آلیاژی را تخریب می‌کند—طبق IFU همان برند عمل کنید.',
            en: 'Never sharpen factory-coated "sharpen-free" curettes on conventional abrasive stones, which strips the surface coating—follow brand IFU.',
          },
        ],
        sourceIds: ['carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'perio-instruments-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی شغلی، پردازش استریل CDC و پیشگیری از شکست ابزار', en: '9. Sharps Safety, CDC Reprocessing & Fracture Prevention' },
        body: {
          fa: 'تمام ابزارهای پریودنتال نفوذکننده به بافت نرم یا خون (بحرانی و نیمه‌بحرانی) پس از کاربرد باید با دستکش ضخیم مقاوم به سوراخ‌شدگی، پاکسازی خودکار (اولتراسونیک یا واشر-دیزاینفکتور)، بررسی و در صورت نیاز تیزکردن ایمن (فقط روی ابزار شسته و دکنتامینه‌شده و سپس شستشوی مجدد براده‌ها)، بسته‌بندی با اندیکاتور و اتوکلاو بخار بین بیماران پردازش شوند (CDC 2003/2016).',
          en: 'All periodontal instruments contacting mucosa or blood must undergo CDC-compliant reprocessing between patients: puncture-resistant utility gloves, automated ultrasonic/washer-disinfector cleaning, safe inspection/sharpening only on clean decontaminated instruments followed by ultrasonic grit removal, indicator packaging, and steam sterilization (CDC 2003/2016).',
        },
        bullets: [
          {
            fa: 'تیز کردن ابزار خون‌آلود کنار یونیت بدون دکنتامیناسیون، یکی از علل کلاسیک جراحت پوستی با ابزار آلوده است.',
            en: 'Sharpening uncleaned, blood-contaminated instruments chairside poses a severe percutaneous occupational exposure risk.',
          },
        ],
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'perio-instruments-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی کاست‌ها و بازبینی ادواری تجهیزات', en: '10. Cassette Inventory & Instrument Retirement Logging' },
        body: {
          fa: 'ثبت تاریخ بازبینی دوره‌ای کاست‌های پریودنتال، شماره ابزارهای بازنشسته‌شده به دلیل سایش شدید یا ترک، و تطبیق چرخه استریلیزاسیون با اندیکاتورهای شیمیایی/بیولوژیک در دفتر کنترل کیفیت کلینیک توصیه می‌شود.',
          en: 'Maintain logs for periodic periodontal cassette audits, retirement of fatigued/narrowed blades, and routine sterilization indicator verification per clinic QA policies.',
        },
        bullets: [
          {
            fa: 'ثبت برند و کد جایگزینی دقیق کورت‌های پرمصرف (مانند گریسی 11/12 و 13/14) تداوم کاربری کلینیکی را تضمین می‌کند.',
            en: 'Track replacement part codes for high-wear curettes (e.g., Gracey 11/12, 13/14) to keep cassette sets standardized.',
          },
        ],
        sourceIds: ['local-clinic-protocol-unverified', 'cdc-infection'],
      },
    ],
    checklistSections: [
      {
        id: 'perio-inst-chk-sec-1',
        title: { fa: 'بخش ۱: شناسایی هندسه ابزار و بازرسی پیش از کار', en: 'Section 1: Geometry Identification & Pre-Use Inspection' },
        items: [
          {
            id: 'perio-inst-p1',
            text: {
              fa: 'بررسی تیزی تیغه زیر نور مستقیم (نبود خط انعکاس براق) و تست گزش تمیز روی میله پلاستیکی/اکریلیک',
              en: 'Inspect edge under task lighting (no glare line) and test crisp catch on an acrylic test stick',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-p2',
            text: {
              fa: 'بازرسی ضخامت تیغه و یکپارچگی ساق؛ خروج فوری کورت‌های بیش از حد باریک‌شده یا خمیده از رده مصرف',
              en: 'Check blade thickness and shank alignment; retire excessively thinned or bent instruments immediately to prevent fracture',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-p3',
            text: {
              fa: 'تایید تطابق ابزار با آناتومی هدف (سیکل فوق‌لثه‌ای، یونیورسال، گریسی 1/2–5/6–7/8–11/12–13/14 و اکسپلورر ODU 11/12)',
              en: 'Verify exact instrument match for anatomy (supragingival sickle, universal, Gracey 1/2–5/6–7/8–11/12–13/14, ODU 11/12 explorer)',
            },
            instrumentRef: 'inst-gracey-11-12',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-inst-chk-sec-2',
        title: { fa: 'بخش ۲: کاربری بالینی و تیز کردن کنترل‌شده', en: 'Section 2: Clinical Adaptation & Stone Sharpening Geometry' },
        items: [
          {
            id: 'perio-inst-s1',
            text: {
              fa: 'محدود کردن اسکیلر سیکل نوک‌تیز منحصراً به جرم فوق‌لثه‌ای و پرهیز از ورود عمقی به زیر لثه یا تماس با تیتانیوم ایمپلنت',
              en: 'Limit pointed sickle scalers strictly to supragingival calculus and keep steel curettes off titanium implant surfaces',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-s2',
            text: {
              fa: 'تشخیص صحیح لبه فعال پایینی در کورت گریسی (زاویه ۷۰ درجه) با قرارگیری ساق ترمینال موازی سطح ریشه در برابر دو لبه فعال کورت یونیورسال',
              en: 'Confirm active lower edge on 70° offset Gracey curettes with terminal shank parallel to root surface vs. dual edges on 90° universal curettes',
            },
            instrumentRef: 'inst-gracey-11-12',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-s3',
            text: {
              fa: 'تیز کردن ابزار تمیز و دکنتامینه‌شده با زاویه داخلی ۷۰–۸۰ درجه (سنگ به صورت تیغه ۱۰۰–۱۱۰ درجه)، حفظ نوک گرد کورت و پایان با ضربه نزولی',
              en: 'Sharpen clean decontaminated blades at 70°–80° internal angle (100°–110° stone-to-face), rounding around curette toe and finishing downward',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-inst-chk-sec-3',
        title: { fa: 'بخش ۳: شستشو، کنترل عفونت CDC و مستندسازی کاست', en: 'Section 3: CDC Reprocessing, Sterilization & Cassette Logs' },
        items: [
          {
            id: 'perio-inst-s4',
            text: {
              fa: 'پرهیز از تیز کردن ابزار آلوده کنار یونیت؛ شستشوی اولتراسونیک با دستکش مقاوم پس از تیز کردن برای حذف براده فلزی/روغن پیش از اتوکلاو',
              en: 'Never sharpen uncleaned instruments chairside; clean post-sharpening ultrasonically with utility gloves to strip metal grit/oil before autoclaving',
            },
            sourceRef: 'cdc-2003',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-rep-2',
            text: {
              fa: 'بسته‌بندی با محافظ نوک ظریف و اندیکاتورهای شیمیایی، و اجرای چرخه استریلیزاسیون بخار تاییدشده (CDC 2003/2016)',
              en: 'Package inside tip-protected pouches/cassettes with chemical indicators and execute validated steam sterilization (CDC 2003/2016)',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-inst-rep-3',
            text: {
              fa: 'ثبت جایگزینی کورت‌های مستهلک، حفظ پوشش ابزارهای روکش‌دار طبق IFU و تکمیل لاگ استریل کلینیک',
              en: 'Log retired blades, respect non-sharpen coating IFUs where applicable, and archive clinic sterilization load records',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'تیزی یکنواخت بدون خط انعکاس نور روی لبه برنده، حفظ نوک گرد کورت و زدودن کامل براده فلزی پیش از اتوکلاو.', en: 'Glare-free keen edge along entire cutting blade, intact rounded curette toe, and grit-free surface before pouching.' },
      { fa: 'انطباق کامل پردازش و بسته‌بندی ابزارها با دستورالعمل CDC و خروج به موقع ابزارهای نازک و مستعد شکست.', en: 'Full CDC reprocessing compliance and timely retirement of narrowed, fatigued curettes.' },
    ],
    safetyNotes: [
      { fa: 'همواره با دستکش مقاوم به سوراخ‌شدگی ابزارهای آلوده را پیش از تیز کردن در دستگاه اولتراسونیک یا واشر-دیزاینفکتور پاکسازی کنید.', en: 'Always wear puncture-resistant utility gloves and clean contaminated instruments automatically before handling/sharpening.' },
      { fa: 'تیز کردن ابزار روکش‌دار «بدون نیاز به تیز شدن» بر اساس IFU سازنده ممنوع است؛ فقط کورت‌های استاندارد را تیز کنید.', en: 'Verify brand IFU before sharpening coated "sharpen-free" curettes; sharpen only standard uncoated steel alloys.' },
    ],
    warnings: [
      { fa: 'استفاده از کورت بیش از حد نازک یا دارای ساق خمیده خطر شکستن نوک ابزار درون پاکت پریودنتال و آسپیراسیون یا جراحت را به دنبال دارد.', en: 'Over-sharpened thin blades or bent shanks can snap inside deep pockets, creating a retained foreign-body or aspiration hazard.' },
      { fa: 'ورود سیکل اسکیلر نوک‌تیز به زیر لثه باعث پارگی بافت اتصالی و درد شدید پس از کار می‌شود.', en: 'Subgingival insertion of pointed triangular sickle scalers lacerates pocket epithelium.' },
    ],
    commonMistakes: [
      { fa: 'سنگ‌زدن صورت (Face) تیغه به جای سطح جانبی، یا زاویه‌سازی نادرست که لبه برنده کُند و شکننده ایجاد می‌کند.', en: 'Sharpening the blade face rather than lateral flank, or drifting from the 100°–110° stone-to-face angle.' },
      { fa: 'تیز کردن نکردن دور نوک گرد کورت و ایجاد گوشه‌های سه‌گوش تیز برنده بافت.', en: 'Neglecting to sweep smoothly around the toe, producing sharp corners that gouge gingiva and cementum.' },
    ],
    troubleshooting: [
      { fa: 'در صورت چرب و صیقلی شدن سنگ آرکانزاس (Glazing)، طبق دستورالعمل سنگ آن را با پاک‌کننده و روغن/آب تازه احیا کنید.', en: 'Clean glazed sharpening stones per stone manufacturer guidance to restore crisp abrasive action.' },
      { fa: 'اگر تشخیص لبه فعال گریسی دشوار شد، ساق پایینی را عمودی نگه داشته و به انحنای صورت تیغه به سمت پایین نگاه کنید؛ لبه پایین‌تر همواره لبه فعال است.', en: 'When uncertain which Gracey edge is active, hold the terminal shank vertically and look down at the angled face; the lower edge is active.' },
    ],
    documentation: [
      { fa: 'ثبت تاریخ بازرسی کاست‌ها، فهرست ابزارهای خارج‌شده از سرویس و کدهای جایگزینی.', en: 'Log periodic cassette audits, retired instrument counts, and replacement order codes.' },
      { fa: 'مستندسازی پارامترهای استریلیزاسیون و پایش اندیکاتورهای شیمیایی/بیولوژیک مطابق دستورالعمل کلینیک.', en: 'Record steam sterilization cycles and chemical/biological indicator results per clinic infection-control SOP.' },
    ],
    sourceIds: ['carranza-perio', 'cdc-2003', 'cdc-infection', 'efp-s3-periimplant-2023', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['instruments', 'curette', 'gracey', 'sharpening', 'ابزار پریو'],
  }),
];
