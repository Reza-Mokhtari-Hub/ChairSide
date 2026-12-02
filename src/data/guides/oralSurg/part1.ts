import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ORAL_SURGERY_GUIDES_PART1: ClinicalGuide[] = [
  // =========================================================================
  // 1. surgery-simple-ext
  // =========================================================================
  buildGuide({
    id: 'surgery-simple-ext',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-simple-extraction',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مبانی آموزشی و آماده‌سازی کشیدن غیرجراحی دندان',
      en: 'Simple Tooth Extraction Setup & Educational Reference',
    },
    englishTerminology: 'Non-Surgical Exodontia Assessment, Anatomy & Readiness',
    summary: {
      fa: 'مرجع آموزشی ساختاریافته برای ارزیابی پزشکی و رادیوگرافیک پیش از کشیدن غیرجراحی دندان، تایم‌اوت بالینی، آگاهی از خطرات آناتومیک (سینوس ماگزیلا و اعصاب آلوئولار/منتیال)، تشخیص موارد نیازمند ارجاع به کشیدن جراحی یا متخصص، و کنترل هموستاز پس از کشیدن.',
      en: 'Educational reference covering pre-extraction medical and radiographic risk assessment, clinical time-out, neurovascular and sinus anatomical hazards, criteria for surgical or specialist escalation, and post-extraction hemostasis verification. Requires formal training, clinical privileges, patient-specific assessment, informed consent, and supervision as applicable.',
    },
    description: {
      fa: 'راهنمای آموزشی غیرتجویزی برای آماده‌سازی بالینی، ارزیابی پیچیدگی ریشه و خطر سیستمیک (ضدانعقادها و داروهای مرتبط با MRONJ)، چیدمان ابزار اگزودنشیا، شناخت عوارض حین کشیدن و معیارهای ارجاع تخصصی.',
      en: 'Educational chairside reference for pre-extraction medical screening (antithrombotics and MRONJ risk), radiographic root complexity review, exodontia armamentarium staging, intraoperative complication recognition, and escalation criteria.',
    },
    purpose: {
      fa: 'تسهیل ارزیابی ایمن پیش از اقدام، آماده‌سازی دقیق ابزار و مستندسازی، پیشگیری از آسیب به دندان‌های مجاور، استخوان آلوئول، سینوس و اعصاب، و تشخیص زودهنگام شرایط نیازمند مراقبت تخصصی.',
      en: 'Support safe preoperative risk screening, instrument staging, anatomical hazard recognition, and timely escalation to transalveolar surgery or specialist care rather than serving as an unsupervised surgical manual.',
    },
    difficulty: 'basic',
    estimatedMinutes: 25,
    icon: 'Scissors',
    indications: [
      {
        fa: 'دندان‌های غیرقابل نگهداری بر اثر پوسیدگی غیرقابل ترمیم، شکستگی تاجی-ریشه‌ای نامناسب یا بیماری پریودنتال پیشرفته، پس از ارزیابی گزینه‌های حفظ دندان و با تایید پزشک/دندانپزشک واجد صلاحیت.',
        en: 'Non-restorable caries, unfavorable crown-root fracture, or advanced hopeless periodontal disease after evaluating tooth-preservation options under qualified clinician assessment.',
      },
      {
        fa: 'کشیدن‌های طرح‌ریزی‌شده ارتودنتیک یا پروتزی با ساختار تاجی کافی، مورفولوژی ریشه مطلوب در رادیوگرافی و بدون شواهد انکیلوز یا ریشه بسیار واگرا.',
        en: 'Planned orthodontic or prosthetic extractions presenting adequate coronal structure and favorable radiographic root form without ankylosis or severe divergence.',
      },
    ],
    contraindications: [
      {
        fa: 'شرایط سیستمیک ناپایدار (از جمله بحران فشار خون، اختلال انعقادی کنترل‌نشده یا دیابت/وضعیت قلبی ناپایدار) و نیز نواحی دارای سابقه پرتودرمانی پرخطر سر و گردن یا مصرف داروهای مرتبط با استئونکروز فک (MRONJ) پیش از ارزیابی و هماهنگی بین‌رشته‌ای.',
        en: 'Unstable systemic status (e.g., hypertensive urgency, uncontrolled coagulopathy, acute medical decompensation) or high-risk irradiated jaws / antiresorptive-antiangiogenic exposure prior to interprofessional risk evaluation.',
      },
      {
        fa: 'ریشه‌های بسیار واگرا، خمیده (Dilacerated)، هایپرسمنتوزیس شدید، تخریب زیرکرستال بدون گیر تاجی، یا نزدیکی پرخطر به تنه عصب آلوئولار تحتانی و کف سینوس ماگزیلا که نیازمند دسترسی جراحی یا ارجاع به جراح دهان، فک و صورت است.',
        en: 'Severely divergent or dilacerated roots, marked hypercementosis, subcrestal destruction lacking purchase, or intimate IAN/sinus proximity indicating transalveolar surgical planning or OMS referral.',
      },
    ],
    patientFactors: [
      {
        fa: 'مرور کامل داروهای ضدانعقاد (وارفارین، DOACها) و ضدپلاکت (آسپرین، کلوپیدوگرل): طبق راهنمای ADA، برای اغلب کشیدن‌های ساده، قطع روتین این داروها توصیه نمی‌شود زیرا خطر حوادث ترومبوآمبولیک از خونریزی قابل کنترل موضعی بیشتر است؛ تصمیم‌گیری درباره جراحی‌های وسیع یا INR خارج از محدوده درمانی نیازمند هماهنگی با پزشک معالج است.',
        en: 'Review anticoagulants (warfarin, DOACs) and antiplatelets (aspirin, clopidogrel): per ADA guidance, routine interruption is generally not recommended before minor extractions because thromboembolic risk exceeds locally controllable bleeding; extensive surgery or abnormal INR requires physician coordination.',
      },
      {
        fa: 'غربالگری داروهای ضدتحلیل استخوان و ضدآنژیوژنز (بیس‌فسفونات‌ها، دنوزوماب و عوامل مرتبط با MRONJ مطابق بیانیه AAOMS 2022)، سابقه پرتودرمانی سر و گردن، بیماری‌های سیستمیک، آلرژی‌ها و علائم حیاتی پایه.',
        en: 'Screen antiresorptive and antiangiogenic medications (MRONJ risk per AAOMS 2022), head-and-neck radiation history, systemic comorbidities, allergies, and baseline vital signs.',
      },
      {
        fa: 'ارزیابی میزان بازشدن دهان، اضطراب بیمار، تغذیه پیش از ویزیت و وجود همراه در صورت نیاز.',
        en: 'Assess maximal interincisal opening, dental anxiety, recent oral intake, and escort need when appropriate.',
      },
    ],
    requiredInstruments: [
      { fa: 'ست معاینه پایه (آینه دهانی Front-surface، پنس و سوند) جهت تایید بی‌حسی و ارزیابی بافت', en: 'Basic exam set (front-surface mirror, cotton pliers & explorer) for anesthesia and tissue verification' },
      { fa: 'پریوتوم یا الواتور پریوستئال ظریف (مانند Molt #9) جهت ارزیابی رهایش الیاف لثه‌ای', en: 'Periotome or fine periosteal elevator (e.g., Molt #9) for gingival cuff assessment' },
      { fa: 'الواتور مستقیم متناسب با عرض ریشه و فورسپس آناتومیک اختصاصی دندان هدف', en: 'Size-matched straight luxating elevator and arch/tooth-specific extraction forceps' },
      { fa: 'کورت جراحی لوکاس (Lucas)، سوهان استخوان و تجهیزات ساکشن جراحی', en: 'Lucas surgical curette, bone file & verified surgical suction' },
    ],
    instrumentRefs: ['inst-periotome', 'inst-elevator-forceps', 'inst-mirror-pliers'],
    materials: [
      { fa: 'گاز استریل تاشده، سرم نرمال سالین استریل و ابزارهای هموستاز موضعی جذبی (اسفنج ژلاتینی/کلاژنی، سلولز اکسیدشده) به همراه نخ بخیه در صورت نیاز', en: 'Sterile folded gauze, sterile normal saline, absorbable local hemostatic agents (gelatin/collagen sponge, oxidized cellulose), and sutures if indicated' },
    ],
    equipmentPreparation: [
      {
        fa: 'چیدمان استریل ابزارها، تایید سلامت اندیکاتور بسته‌های استریل، تنظیم ارتفاع ارگونومیک یونیت، نور متمرکز و ساکشن پرحجم/جراحی پیش از بی‌حسی.',
        en: 'Verify sterile pack indicators, ergonomic patient/chair positioning, focused illumination, and high-volume/surgical suction prior to local anesthesia.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-ext-p1',
        text: {
          fa: 'اخذ شرح حال پزشکی کامل شامل ضدانعقادها، داروهای مرتبط با MRONJ، آلرژی‌ها، ثبت علائم حیاتی پایه و هماهنگی پزشکی در موارد پرخطر',
          en: 'Complete medical screening (antithrombotics, MRONJ-associated meds, allergies), baseline vitals, and medical consultation when indicated',
        },
        sourceRef: 'ada-antithrombotics',
        critical: true,
      },
      {
        id: 'surg-ext-p2',
        text: {
          fa: 'بررسی رادیوگرافی پری‌اپیکال/پانورامیک فعلی جهت ارزیابی شکل ریشه، پوسیدگی زیرکرستال و نزدیکی به کف سینوس ماگزیلا یا کانال IAN/منتیال',
          en: 'Inspect current periapical/panoramic imaging for root morphology, bone density, and maxillary sinus or IAN/mental nerve proximity',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-ext-p3',
        text: {
          fa: 'انجام تایم‌اوت بالینی (تایید هویت بیمار، شماره دندان هدف روی پرونده، رادیوگرافی و دهان) و اخذ رضایت آگاهانه مکتوب شامل خطرات و گزینه‌های جایگزین',
          en: 'Execute clinical time-out (patient identity, exact target tooth on chart/radiograph/arch) and confirm documented informed consent',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-ext-s1',
        text: {
          fa: 'تایید صلاحیت/نظارت بالینی، بی‌حسی موضعی عمقی (با احتیاط دوز مطابق محاسبه وزن/پروتکل) و حفاظت بافت نرم و دندان مجاور',
          en: 'Confirm qualified supervision/privileges, profound local anesthesia, and soft-tissue/adjacent-tooth protection principles',
        },
        instrumentRef: 'inst-periotome',
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-ext-s2',
        text: {
          fa: 'درک اصول بیومکانیکی اگزودنشیا (جداسازی الیاف لثه‌ای، عدم تکیه‌گذاری روی دندان‌های مجاور و پیشگیری از فشار شتاب‌زده) و توقف فوری در صورت مقاومت غیرطبیعی جهت بازبینی جراحی/ارجاع',
          en: 'Verify biomechanical readiness (gingival detachment, avoiding adjacent-tooth fulcrums) and halt immediately upon unexpected resistance for surgical/specialist reassessment',
        },
        instrumentRef: 'inst-elevator-forceps',
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-ext-s3',
        text: {
          fa: 'بررسی کامل بودن ریشه‌های خارج‌شده در تطابق با رادیوگرافی، معاینه دیواره آلوئول و تایید هموستاز پایدار و نبود ارتباط دهانی-سینوسی مشکوک پیش از ترخیص',
          en: 'Inspect extracted root apices against preoperative radiograph, check socket walls, screen for suspected OAC in maxillary molar sites, and confirm stable hemostasis before discharge',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surgery-simple-ext-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی و محدوده صلاحیت بالینی', en: '1. Educational Overview & Scope of Surgical Supervision' },
        body: {
          fa: 'کشیدن غیرجراحی (ساده) دندان زمانی ایمن تلقی می‌شود که تشخیص دقیق، ارزیابی پزشکی، تصویربرداری مناسب، رضایت آگاهانه و آماده‌سازی کامل تجهیزات پیش از مداخله برقرار باشد. انجام هرگونه اقدام تهاجمی جراحی دهان نیازمند آموزش رسمی دندانپزشکی، صلاحیت بالینی، ارزیابی اختصاصی بیمار و نظارت یا مراقبت تخصصی در موارد لازم است و این راهنما جایگزین آموزش عملی تحت نظارت نیست.',
          en: 'Non-surgical exodontia relies on accurate diagnosis, systemic medical screening, current imaging, informed consent, and disciplined chairside readiness. Invasive oral procedures require appropriate dental/surgical education, clinical privileges, patient-specific evaluation, and clinical supervision or specialist referral as indicated; this reference supports learning rather than replacing supervised surgical training.',
        },
        clinicalNote: {
          fa: 'تشخیص بهنگام مواردی که نباید به صورت بسته کشیده شوند (و نیازمند کشیدن جراحی یا ارجاع تخصصی هستند) یکی از مهم‌ترین مهارت‌های ایمنی بیمار در جراحی دهان است.',
          en: 'Recognizing early when a tooth should NOT undergo closed extraction—and instead warrants transalveolar planning or OMS referral—is a core patient-safety competency.',
        },
        sourceIds: ['hupp-oral-surgery', 'little-falace'],
      },
      {
        id: 'surgery-simple-ext-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و ارزیابی عدم امکان نگهداری دندان', en: '2. Clinical Indications & Non-Restorability Criteria' },
        body: {
          fa: 'پیش از برنامه‌ریزی کشیدن دندان، باید قابلیت بازسازی ترمیمی-پروتزی، درمان اندودانتیک و نگهداری پریودنتال بررسی شود. کشیدن زمانی مطرح می‌شود که دندان غیرقابل نگهداری بوده یا به عنوان بخشی از طرح درمان ارتودنتیک، پیش‌پروتزی یا حذف کانون عفونت، با شرایط رادیوگرافیک مساعد تایید شده باشد.',
          en: 'Before scheduling exodontia, restorability, endodontic prognosis, and periodontal support must be weighed. Simple extraction is considered when a tooth is non-restorable, part of an approved orthodontic/prosthetic plan, or a confirmed infection focus with favorable root morphology.',
        },
        bullets: [
          {
            fa: 'تطبیق گزینه‌های درمانی جایگزین و تشریح پیامدهای از دست دادن دندان (جایگزینی احتمالی با پروتز/ایمپلنت یا تحلیل ریج) در جلسه رضایت آگاهانه.',
            en: 'Review preservation alternatives and post-extraction rehabilitation consequences during informed consent.',
          },
        ],
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها، محدودیت‌ها و معیارهای ارجاع', en: '3. Contraindications, Anatomical Limits & Referral Criteria' },
        body: {
          fa: 'محدودیت‌های سیستمیک (اختلالات انعقادی کنترل‌نشده، نقص ایمنی شدید، پرتودرمانی فک یا سابقه مصرف داروهای مرتبط با MRONJ مطابق بیانیه AAOMS 2022) و موانع آناتومیک-رادیوگرافیک (ریشه‌های واگرا، انکیلوز، تحلیل شدید کرونال، مجاورت نزدیک با کانال عصب آلوئولار تحتانی یا سینوس ماگزیلا) می‌توانند کشیدن ساده را نامناسب سازند.',
          en: 'Systemic risks (uncontrolled bleeding disorders, severe immunosuppression, irradiated bone, or MRONJ-associated medication exposure per AAOMS 2022) and local radiographic barriers (ankylosis, hypercementosis, severely curved/divergent roots, intimate IAN/sinus overlap) contraindicate forced closed extraction.',
        },
        bullets: [
          {
            fa: 'وجود عفونت حاد فضاهای فاسیال، تریسموس شدید، تورم کف دهان یا علائم سیستمیک نیازمند ارزیابی فوری اورژانسی یا ارجاع به جراحی فک و صورت است.',
            en: 'Spreading fascial space infection, severe trismus, floor-of-mouth elevation, or systemic toxicity warrants urgent escalation or OMS specialist care.',
          },
        ],
        sourceIds: ['aaoms-mronj-2022', 'little-falace', 'hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی پزشکی، خطر خونریزی، MRONJ و آناتومی رادیوگرافیک', en: '4. Medical Risk, Antithrombotics, MRONJ & Radiographic Anatomy' },
        body: {
          fa: 'ارزیابی پیش از عمل باید توازن میان ریسک ترومبوآمبولی و خونریزی را در بیماران مصرف‌کننده ضدانعقاد/ضدپلاکت بسنجد (ADA)، مصرف داروهای ضدتحلیل استخوان را بر اساس بیانیه AAOMS 2022 غربالگری کند و رابطه اپکس ریشه‌ها را با سینوس ماگزیلا، کانال عصب آلوئولار تحتانی و سوراخ منتال در رادیوگرافی روشن سازد.',
          en: 'Pre-extraction assessment balances thromboembolic vs. bleeding risk in antithrombotic patients (ADA guidance), screens bone-modifying agents for MRONJ risk (AAOMS 2022), and maps root-to-sinus, IAN, and mental foramen relationships on current imaging.',
        },
        bullets: [
          {
            fa: 'رادیوگرافی پریاپیکال باید تمام طول ریشه و ناحیه پری‌اپیکال را نشان دهد؛ محدودیت تصویر دوبعدی در هم‌پوشانی سینوس یا کانال عصبی در صورت ابهام بالینی با پانورامیک یا CBCT ارزیابی می‌شود.',
            en: 'Periapical radiographs must display full root apices; two-dimensional superimposition limits near the sinus or IAN may warrant panoramic or CBCT evaluation.',
          },
        ],
        sourceIds: ['ada-antithrombotics', 'aaoms-mronj-2022', 'white-pharoah-rad', 'ada-rad'],
      },
      {
        id: 'surgery-simple-ext-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تجهیزات، عوامل هموستاتیک و چیدمان ایمنی', en: '5. Armamentarium, Local Hemostatic Adjuncts & Ergonomics' },
        body: {
          fa: 'آماده‌سازی پیش از بی‌حسی شامل بازرسی استریل بودن ابزارها، انتخاب فورسپس متناسب با آناتومی تاج/ریشه هدف، در دسترس بودن ابزارهای هموستاتیک موضعی (گاز، اسفنج ژلاتینی/کلاژنی جذبی، نخ بخیه) برای بیماران دارای ریسک خونریزی و تست ساکشن و نور است.',
          en: 'Pre-anesthesia readiness includes verifying sterile cassette indicators, selecting tooth-matched forceps, staging absorbable hemostatic adjuncts and suture supplies for bleeding-risk patients, and testing surgical suction and illumination.',
        },
        sourceIds: ['hupp-oral-surgery', 'ada-antithrombotics', 'cdc-infection'],
      },
      {
        id: 'surgery-simple-ext-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. مفاهیم کلیدی جریان آماده‌سازی، اصول بیومکانیک و تشخیص پیچیدگی', en: '6. Readiness Workflow, Biomechanical Concepts & Complexity Recognition' },
        body: {
          fa: 'این چارچوب مفهومی بر ترتیب منطقی تایم‌اوت بالینی، تایید بی‌حسی، ارزیابی آزادشدن بافت لثوی اطراف طوق، درک اصول فشار کنترل‌شده متناسب با مقطع ریشه و حمایت صفحات استخوانی با دست غیرعامل تمرکز دارد تا در صورت شکست یا مقاومت غیرمعمول، از آسیب استخوانی یا شکستگی دندان مجاور جلوگیری شود.',
          en: 'Conceptual clinical readiness follows safety time-out, confirmed anesthesia, circumferential gingival detachment principles, opposing-hand cortical plate support, and controlled force awareness—halting promptly if unexpected resistance arises rather than forcing delivery.',
        },
        bullets: [
          {
            fa: 'اعمال نیروهای چرخشی تنها در ریشه‌های تک و مخروطی منطقی است؛ دندان‌های چندریشه‌ای یا پهن در مقطع باکولینگوال نیازمند اتساع کنترل‌شده آلوئول یا تغییر طرح به روش جراحی توسط فرد واجد صلاحیت هستند.',
            en: 'Rotational expansion concepts apply selectively to single conical roots; multi-rooted or broad-rooted teeth face elevated fracture risk under premature rotation.',
          },
        ],
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت پایان کار و معیارهای ترخیص ایمن', en: '7. Post-Extraction Quality Control & Safe Discharge Criteria' },
        body: {
          fa: 'پیش از ترخیص بیمار، باید تطابق کامل تمامیت ریشه‌های خارج‌شده با رادیوگرافی پیش از عمل، نبود لبه‌های تیز استخوانی یا شکستگی صفحه باکال/توبروزیتی، تشکیل لخته پایدار و تحویل برگه مکتوب مراقبت پس از عمل و شماره‌های تماس اورژانسی تایید شود.',
          en: 'Prior to dismissal, inspect extracted root apices against the preoperative radiograph, confirm intact buccal/tuberosity contour, verify stable clot hemostasis, and provide clear written postoperative care and urgent contact guidance.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع و پیشگیری از ترومای یاتروژنیک', en: '8. Common Errors & Iatrogenic Injury Prevention' },
        body: {
          fa: 'تکیه دادن الواتور روی دندان‌های مجاور یا ترمیم‌های آن‌ها، نشاندن نوک فورسپس روی تاج مینایی به جای سمنتوم زیر طوق، و پافشاری بر کشیدن بسته هنگام مشاهده مقاومت شدید یا شکستگی ریشه از خطاهای رایجی هستند که باعث شکستگی تاج مجاور، شکستگی توبروزیتی یا جابه‌جایی ریشه می‌شوند.',
          en: 'Using adjacent retained teeth/restorations as elevator fulcrums, gripping coronal enamel instead of root cementum, and persisting with closed force against ankylosed or divergent roots lead to iatrogenic luxation, tuberosity fracture, or displaced root tips.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. تشخیص موارد پیچیده و معیارهای ارجاع یا مداخله فوری', en: '9. Recognizing Complications & Escalation / Referral Criteria' },
        body: {
          fa: 'شکستگی نوک ریشه، شک به ورود ریشه به سینوس ماگزیلا یا فضای ساب‌مندیبولار، شک به ارتباط دهانی-سینوسی (OAC) در مولرهای فک بالا و خونریزی مقاوم به فشار موضعی مستلزم توقف فشار کور، ارزیابی دقیق با نور و ساکشن، و ارجاع یا مداخله جراحی تحت نظارت تخصصی هستند.',
          en: 'Root-tip fracture, suspected root displacement into the maxillary sinus or submandibular space, suspected oroantral communication, or bleeding refractory to direct pressure requires halting blind instrumentation, direct visualization, and supervised surgical or OMS referral.',
        },
        bullets: [
          {
            fa: 'در صورت باقی ماندن قطعه بسیار کوچک ریشه در نزدیکی عصب یا سینوس، مقایسه ریسک جستجوی تهاجمی در برابر پیگیری تخصصی و اطلاع شفاف به بیمار اهمیت حیاتی دارد.',
            en: 'When a small root fragment lies adjacent to the IAN or sinus, weigh retrieval morbidity carefully, escalate for specialist judgment, and inform the patient transparently.',
          },
        ],
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی بیمار، هشدارهای خونریزی و آسپیراسیون', en: '10. Patient Safety, Hemorrhagic & Airway Precautions' },
        body: {
          fa: 'بیمار نباید خودسرانه داروهای ضدانعقاد یا ضدپلاکت را پیش از ویزیت قطع کند. همچنین حفاظت از حلق هنگام خروج دندان یا قطعات ریشه جهت پیشگیری از بلع یا آسپیراسیون، و شناسایی سنکوپ وازوواگال یا واکنش‌های سیستمیک از اصول پایه ایمنی کلینیکی هستند.',
          en: 'Patients must never discontinue prescribed antithrombotics independently. Guard the oropharynx against tooth/fragment aspiration during delivery and monitor for vasovagal syncope or acute medical changes.',
        },
        sourceIds: ['ada-antithrombotics', 'malamed-emergencies', 'hupp-oral-surgery'],
      },
      {
        id: 'surgery-simple-ext-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده، رضایت آگاهانه و پیگیری', en: '11. Clinical Documentation, Consent & Follow-Up' },
        body: {
          fa: 'ثبت تایم‌اوت بالینی، مرور شرح حال پزشکی و دارویی، نوع بی‌حسی و تعداد کارپول، تمامیت ریشه‌های خارج‌شده، هرگونه عارضه یا باقی‌ماندن قطعه ریشه و اطلاع‌رسانی به بیمار، وضعیت هموستاز هنگام ترخیص و تحویل دستورالعمل مکتوب پس از عمل در پرونده الزامی است.',
          en: 'Record the clinical time-out, medical/medication reconciliation, anesthetic details, root integrity (or any retained tip with patient disclosure), discharge hemostasis status, and provision of written postoperative instructions.',
        },
        sourceIds: ['hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-ext-sec-1',
        title: { fa: 'بخش ۱: غربالگری پزشکی، رادیوگرافی و تایم‌اوت بالینی', en: 'Section 1: Medical Risk, Imaging & Time-Out Verification' },
        items: [
          {
            id: 'surg-ext-c1',
            text: {
              fa: 'بررسی داروهای ضدانعقاد/ضدپلاکت (پرهیز از قطع خودسرانه طبق ADA)، غربالگری داروهای مرتبط با MRONJ (AAOMS 2022) و ثبت علائم حیاتی پایه',
              en: 'Review antithrombotics (avoid routine interruption per ADA), screen MRONJ medications (AAOMS 2022), and record baseline vitals',
            },
            sourceRef: 'ada-antithrombotics',
            critical: true,
          },
          {
            id: 'surg-ext-c2',
            text: {
              fa: 'مرور رادیوگرافی جهت بررسی شکل/واگرایی ریشه‌ها و نزدیکی به کف سینوس ماگزیلا یا کانال IAN و سوراخ منتال',
              en: 'Review radiograph for root morphology/divergence and proximity to maxillary sinus floor, IAN canal, and mental foramen',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-ext-c3',
            text: {
              fa: 'اجرای تایم‌اوت بالینی (تطبیق بیمار، شماره دندان روی پرونده، رادیوگرافی و قوس) و تایید رضایت آگاهانه مکتوب',
              en: 'Perform safety time-out verifying patient, target tooth on chart/radiograph/arch, and signed informed consent',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-ext-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی سینی استریل و ابزار هموستاز', en: 'Section 2: Sterile Setup & Hemostatic Readiness' },
        items: [
          {
            id: 'surg-ext-c4',
            text: {
              fa: 'تایید استریل بودن ابزارهای اگزودنشیا، سلامت نور، عملکرد ساکشن جراحی و چیدمان ارگونومیک یونیت',
              en: 'Confirm sterile instrument indicators, lighting alignment, surgical suction function, and ergonomic chair height',
            },
            instrumentRef: 'inst-elevator-forceps',
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-ext-c5',
            text: {
              fa: 'در دسترس بودن گاز استریل، نرمال سالین استریل و عوامل هموستاتیک موضعی جذبی برای بیماران با ریسک خونریزی',
              en: 'Stage sterile gauze, sterile saline, and absorbable topical hemostatic adjuncts for bleeding-risk patients',
            },
            sourceRef: 'ada-antithrombotics',
          },
          {
            id: 'surg-ext-c6',
            text: {
              fa: 'آماده‌باش طرح ارجاع یا انتقال به کشیدن جراحی در صورت پیش‌بینی انکیلوز، انحنای شدید ریشه یا پوسیدگی زیرکرستال',
              en: 'Confirm surgical-extraction backup or specialist referral pathway when root curvature or subcrestal decay is anticipated',
            },
            instrumentRef: 'inst-periotome',
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-ext-sec-3',
        title: { fa: 'بخش ۳: ارزیابی حین کار و تشخیص معیارهای ارجاع', en: 'Section 3: Intraoperative Safety & Escalation Checkpoints' },
        items: [
          {
            id: 'surg-ext-c7',
            text: {
              fa: 'تایید صلاحیت/نظارت بالینی، بی‌حسی عمقی، حفاظت بافت نرم و عدم استفاده از دندان مجاور به عنوان تکیه‌گاه',
              en: 'Verify qualified supervision, profound anesthesia, soft-tissue guarding, and avoidance of adjacent-tooth fulcrums',
            },
            instrumentRef: 'inst-elevator-forceps',
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-ext-c8',
            text: {
              fa: 'توقف فوری نیروهای بسته در صورت شنیدن صدای شکستگی، مقاومت غیرطبیعی یا کاهش دید و ارزیابی نیاز به جراحی یا ارجاع',
              en: 'Halt closed force immediately upon audible snap, unexpected resistance, or poor visibility to assess surgical/specialist escalation',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-ext-c9',
            text: {
              fa: 'معاینه ریشه‌های خارج‌شده در تطابق با رادیوگرافی و غربالگری شک به ارتباط دهانی-سینوسی (OAC) در مولرهای بالا',
              en: 'Verify intact delivered root apices against radiograph and screen for suspected OAC in posterior maxillary extractions',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-ext-sec-4',
        title: { fa: 'بخش ۴: کنترل هموستاز، آموزش ترخیص و مستندسازی', en: 'Section 4: Hemostasis, Discharge Counseling & Charting' },
        items: [
          {
            id: 'surg-ext-c10',
            text: {
              fa: 'تایید تشکیل لخته پایدار و عدم خونریزی فعال پیش از برخاستن بیمار از یونیت',
              en: 'Confirm stable blood clot formation and absence of active hemorrhage prior to upright dismissal',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-ext-c11',
            text: {
              fa: 'تحویل برگه مکتوب مراقبت‌های پس از کشیدن و توضیح علائم هشدار نیازمند مراجعه فوری (خونریزی مقاوم، تب، تورم پیشرونده)',
              en: 'Provide written post-extraction handout and review urgent red-flag return symptoms (persistent bleeding, fever, spreading swelling)',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-ext-c12',
            text: {
              fa: 'ثبت کامل شماره دندان، داروی بی‌حسی، وضعیت ریشه‌ها، هموستاز و هرگونه عارضه یا ارجاع در پرونده',
              en: 'Document tooth number, anesthetic details, root completeness, hemostasis status, and any complications or referrals',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید تمامیت اپکس‌های ریشه در تطابق با رادیوگرافی و نبود شکستگی کنترل‌نشده صفحه باکال یا توبروزیتی ماگزیلا.',
        en: 'Confirm complete root apices matching preoperative imaging and intact alveolar/tuberosity contours.',
      },
      {
        fa: 'تایید هموستاز پایدار و تحویل راهنمای مکتوب مراقبت پس از کشیدن و علائم هشدار به بیمار یا همراه.',
        en: 'Verify stable hemostasis and documented handoff of written post-extraction and emergency instructions.',
      },
    ],
    troubleshooting: [
      {
        fa: 'شک به شکستگی نوک ریشه یا مقاومت غیرطبیعی: توقف نیروی بسته، شستشوی ملایم با سالین استریل و ساکشن دقیق برای دید مستقیم، و هماهنگی برای اقدام جراحی تحت صلاحیت یا ارجاع تخصصی.',
        en: 'Suspected root fracture or excessive resistance: cease closed elevation, irrigate/suction cleanly for visualization, and escalate to supervised surgical retrieval or OMS referral.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت شماره دندان، مرور شرح حال پزشکی/دارویی، رضایت آگاهانه، بی‌حسی مصرفی، وضعیت ریشه‌ها و هموستاز هنگام ترخیص.',
        en: 'Chart target tooth, medical/medication reconciliation, consent, anesthetic log, root status, and discharge hemostasis.',
      },
    ],
    safetyNotes: [
      {
        fa: 'کشیدن دندان نیازمند آموزش بالینی معتبر، صلاحیت حرفه‌ای و نظارت در موارد لازم است؛ هرگز از دندان مجاور به عنوان تکیه‌گاه اهرمی استفاده نکنید.',
        en: 'Exodontia requires appropriate clinical education, privileges, and supervision as applicable; never fulcrum against adjacent retained teeth.',
      },
      {
        fa: 'در صورت شک به ارتباط دهانی-سینوسی، جابه‌جایی ریشه یا خونریزی کنترل‌نشده، ارجاع یا مداخله تخصصی بدون تاخیر ضروری است.',
        en: 'Escalate promptly to specialist care for suspected oroantral communication, displaced root fragments, or refractory bleeding.',
      },
    ],
    warnings: [
      {
        fa: 'بیماران نباید داروهای ضدانعقاد یا ضدپلاکت تجویزشده را بدون مشورت پزشک معالج قطع کنند؛ همچنین داروهای مرتبط با MRONJ باید پیش از هر کشیدن غربالگری شوند.',
        en: 'Never advise patients to stop prescribed antithrombotics independently; screen MRONJ-associated medications prior to extraction.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اصرار بر کشیدن بسته علی‌رغم انحنای ریشه، انکیلوز یا شکستگی تاج بدون انتقال به طرح جراحی یا ارجاع تخصصی.',
        en: 'Persisting with closed extraction despite severe root curvature, ankylosis, or crown fracture instead of surgical transition/referral.',
      },
      {
        fa: 'ترخیص بیمار بدون بررسی کامل ریشه‌ها، بدون اطمینان از هموستاز یا بدون ارائه هشدارهای مکتوب پس از عمل.',
        en: 'Dismissing patients without verifying root completeness, stable hemostasis, or written emergency return guidance.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'little-falace', 'ada-antithrombotics', 'aaoms-mronj-2022', 'white-pharoah-rad', 'ada-rad', 'cdc-infection', 'malamed-emergencies', 'local-clinic-protocol-unverified'],
    tags: ['extraction', 'exodontia', 'medical screening', 'mronj', 'hemostasis', 'کشیدن دندان'],
  }),

  // =========================================================================
  // 2. surg-surgical-extraction
  // =========================================================================
  buildGuide({
    id: 'surg-surgical-extraction',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-surgical-extraction',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مبانی آموزشی و آماده‌سازی کشیدن جراحی و دندان‌های نهفته',
      en: 'Surgical Extraction & Impacted Tooth Educational Reference',
    },
    englishTerminology: 'Transalveolar Exodontia, Impaction Principles & Aseptic Readiness',
    summary: {
      fa: 'مرجع آموزشی برای شناخت اندیکاسیون‌های کشیدن جراحی و دندان‌های نهفته، اصول طبقه‌بندی نهفتگی و ارزیابی رادیوگرافی/CBCT، حفاظت از اعصاب آلوئولار تحتانی و لینگوال، الزام CDC به سالین استریل و هندپیس جراحی بدون دمیدن هوا (پیشگیری از آمفیزم زیرجلدی) و معیارهای ارجاع تخصصی.',
      en: 'Educational reference covering transalveolar and impacted-tooth principles, panoramic/CBCT risk signs, IAN/lingual nerve/sinus hazards, CDC sterile irrigation mandates, non-air-forward handpiece safety (emphysema prevention), and specialist referral criteria.',
    },
    description: {
      fa: 'راهنمای آموزشی غیرعملکردی برای آماده‌سازی تجهیزات و محیط استریل جراحی دهان، مرور آناتومی پرخطر و مفاهیم دندان‌های نهفته، بدون ارائه دستورالعمل برش یا تراش عملی برای افراد غیرمتخصص.',
      en: 'Conceptual educational and safety-readiness guide for transalveolar/impacted tooth care, sterile room preparation, and complication escalation without providing step-by-step operative cutting instructions.',
    },
    purpose: {
      fa: 'تضمین آمادگی کامل تجهیزات استریل (هندپیس بدون خروج هوا به جلو و شستشوی سالین استریل بای‌پس‌شده از یونیت)، آگاهی از خطرات عصبی و سینوسی دندان‌های نهفته، و تبیین مرزهای صلاحیت و ارجاع تخصصی.',
      en: 'Ensure sterile equipment and CDC-compliant irrigation readiness, deepen understanding of anatomical hazards around retained roots and impacted teeth, and reinforce specialist referral boundaries.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 45,
    icon: 'Scissors',
    indications: [
      {
        fa: 'ریشه‌های باقی‌مانده زیرکرستال، ریشه‌های بسیار واگرا یا خمیده، هایپرسمنتوزیس، یا شکست کشیدن بسته که ادامه فشار در آن موجب شکستگی استخوان باکال یا توبروزیتی می‌شود.',
        en: 'Retained subcrestal roots, markedly divergent/dilacerated roots, hypercementosis, or failed closed extraction where continued force risks cortical fracture.',
      },
      {
        fa: 'ارزیابی و مدیریت دندان‌های نهفته علامت‌دار یا همراه پاتولوژی (پریکورونیت راجعه، پوسیدگی غیرقابل ترمیم دیستال دندان مجاور، تحلیل ریشه مجاور یا تغییرات کیستیک/پری‌کرونال) توسط دندانپزشک واجد صلاحیت یا جراح فک و صورت.',
        en: 'Symptomatic or pathologically involved impacted teeth (recurrent pericoronitis, adjacent distal caries, adjacent root resorption, or cystic changes) managed by credentialed clinicians or OMS specialists.',
      },
    ],
    contraindications: [
      {
        fa: 'استفاده از توربین معمولی با خروج هوای مستقیم به بافت باز جراحی (خطر آمفیزم زیرجلدی و پنومومدیاستینوم) یا شستشو با آب غیر استریل یونیت دندانپزشکی روی استخوان باز.',
        en: 'Using air-driven forward-exhaust restorative turbines inside open surgical flaps (subcutaneous emphysema risk) or irrigating exposed bone with non-sterile dental unit water.',
      },
      {
        fa: 'موارد با ریسک عصبی بالا، نهفتگی عمیق، وضعیت پزشکی پرخطر، یا نبود صلاحیت/تجهیزات جراحی استریل و هندپیس جراحی مناسب که نیازمند ارجاع فوری به متخصص جراحی دهان، فک و صورت هستند.',
        en: 'Deep impactions with high neurovascular risk, complex medical comorbidities, or absence of sterile surgical setup/training—requiring specialist OMS referral.',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی دقیق داروهای رقیق‌کننده خون، داروهای مرتبط با MRONJ (AAOMS 2022)، دیابت و سابقه ترمیم زخم، و محدودیت بازشدن دهان (Trismus).',
        en: 'Evaluate antithrombotics, MRONJ-associated medications (AAOMS 2022), glycemic control/healing factors, and limited mouth opening (trismus).',
      },
      {
        fa: 'ارزیابی اضطراب بیمار، هماهنگی همراه پس از عمل و توضیح شفاف خطرات اختصاصی (تورم، تریسموس، اختلال حسی موقت یا دائمی عصب، و احتمال درگیری سینوس) در رضایت آگاهانه.',
        en: 'Assess patient anxiety, escort availability, and procedure-specific informed consent covering swelling, trismus, temporary/permanent altered sensation, and sinus risk.',
      },
    ],
    requiredInstruments: [
      { fa: 'کست جراحی استریل (بیستوری، الواتور پریوستئال مولت #9، رترکتور مینسوتا/آستین)', en: 'Sterile surgical cassette (scalpel handle, Molt #9 periosteal elevator, Minnesota/Austin retractors)' },
      { fa: 'هندپیس جراحی الکتریکی/بدون خروج هوا به سمت بافت و فرزهای کارباید جراحی استریل', en: 'Non-air-forward electric/rear-exhaust surgical handpiece with sterile surgical burs' },
      { fa: 'ساکشن باریک جراحی فریزر (Frazier)، ریشه‌کش‌های ظریف، کورت لوکاس، سوزن‌گیر، پنس آدسون و قیچی بخیه', en: 'Frazier surgical suction, root-tip picks, Lucas curette, needle holder, Adson forceps & suture scissors' },
    ],
    instrumentRefs: ['inst-elevator-forceps', 'inst-periotome'],
    materials: [
      { fa: 'کیسه یا بطری سالین استریل همراه با ست شستشوی استریل مجزا از خطوط آب یونیت (الزام CDC)', en: 'Sterile normal saline with dedicated sterile delivery tubing bypassing dental unit waterlines (CDC requirement)' },
      { fa: 'نخ بخیه استریل و گازهای استریل شمارش‌شده به همراه عوامل هموستاتیک موضعی', en: 'Sterile suture packs, counted sterile gauze sponges, and topical hemostatic adjuncts' },
    ],
    equipmentPreparation: [
      {
        fa: 'تست عملکرد هندپیس جراحی بدون دمیدن هوا، پرایم کردن خط سرم استریل مجزا از یونیت و تایید اندیکاتورهای استریلیزاسیون پک‌ها.',
        en: 'Test non-air-forward surgical handpiece, prime dedicated sterile saline delivery line bypassing unit waterlines, and verify sterilization indicators.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-sex-p1',
        text: {
          fa: 'بررسی رادیوگرافی پانورامیک/پریاپیکال (و CBCT در صورت اندیکاسیون) برای ارزیابی نهفتگی و رابطه ریشه با کانال IAN، عصب لینگوال و کف سینوس',
          en: 'Review panoramic/periapical radiographs (and CBCT when indicated) for impaction orientation and IAN, lingual nerve, and sinus proximity',
        },
        sourceRef: 'white-pharoah-rad',
        critical: true,
      },
      {
        id: 'surg-sex-p2',
        text: {
          fa: 'تایید صلاحیت بالینی جراح/نظارت متخصص، شرح حال دارویی (MRONJ و ضدانعقادها) و اخذ رضایت آگاهانه شامل خطرات عصبی و سینوسی',
          en: 'Confirm qualified privileges/supervision, medication screening (MRONJ/antithrombotics), and informed consent covering nerve and sinus risks',
        },
        sourceRef: 'aaoms-mronj-2022',
        critical: true,
      },
      {
        id: 'surg-sex-p3',
        text: {
          fa: 'آماده‌سازی اتاق استریل: هندپیس جراحی بدون خروج هوا به بافت، سالین استریل بای‌پس‌شده از یونیت (CDC) و شمارش پایه گاز و ابزار تیز',
          en: 'Stage sterile field: non-air-forward surgical handpiece, dedicated sterile saline bypassing DUWLs (CDC), and baseline sponge/sharps count',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-sex-s1',
        text: {
          fa: 'تایید تایم‌اوت بالینی، پوشش آسپتیک، حفاظت رترکتور روی استخوان سالم و مرزبندی دقیق نواحی پرخطر آناتومیک پیش از مداخله',
          en: 'Verify clinical time-out, aseptic barrier integrity, sound-bone tissue-retraction concepts, and neurovascular hazard mapping before intervention',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sex-s2',
        text: {
          fa: 'تضمین خنک‌سازی پیوسته با سالین استریل و نبود توربین هوای معمولی در میدان جراحی جهت پیشگیری از نکروز حرارتی و آمفیزم زیرجلدی',
          en: 'Ensure continuous sterile saline coolant and strict exclusion of air-driven turbines to prevent thermal osteonecrosis and subcutaneous emphysema',
        },
        sourceRef: 'mckenzie-2009-emphysema',
        critical: true,
      },
      {
        id: 'surg-sex-s3',
        text: {
          fa: 'ارزیابی نهایی خروج کامل ریشه‌ها، سلامت ابزار و فرزها، شستشوی استریل، هموستاز و آماده بودن مسیر ارجاع فوری در صورت عارضه',
          en: 'Confirm complete root delivery, intact bur/instrument inspection, sterile irrigation, hemostasis, and immediate specialist escalation if complications occur',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surg-surgical-extraction-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی و مرزهای نظارت تخصصی', en: '1. Educational Overview & Supervised Practice Boundaries' },
        body: {
          fa: 'کشیدن جراحی (Transalveolar) و مدیریت دندان‌های نهفته شامل اصول دسترسی کنترل‌شده، حفاظت بافت نرم و استخوان و پیشگیری از آسیب عصبی-سینوسی است. این راهنما تنها اصول علمی، ارزیابی خطر، ایمنی تجهیزات و معیارهای ارجاع را آموزش می‌دهد و جایگزین آموزش جراحی تحت نظارت یا صلاحیت متخصص جراحی دهان، فک و صورت نیست و دستورالعمل عملی برش یا تراش ارائه نمی‌کند.',
          en: 'Transalveolar extraction and impacted-tooth care involve controlled anatomical access principles, osseous preservation, and neurovascular protection. This guide outlines educational concepts, imaging risk signs, equipment safety, and referral triggers—never operative cutting/drilling recipes—because invasive surgery requires formal training, clinical privileges, informed consent, and appropriate supervision or OMS care.',
        },
        clinicalNote: {
          fa: 'اقدام به کشیدن جراحی بدون تجهیزات استریل استاندارد، سالین استریل مجزا از خطوط آب یونیت و هندپیس جراحی بدون خروج هوا، خطر عوارض جدی یاتروژنیک را بالا می‌برد.',
          en: 'Attempting surgical extraction without sterile instrumentation, dedicated sterile saline irrigation, and non-air-forward surgical handpieces elevates iatrogenic morbidity.',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-2003'],
      },
      {
        id: 'surg-surgical-extraction-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های علمی کشیدن جراحی و مفاهیم دندان‌های نهفته', en: '2. Surgical Extraction Indications & Impaction Concepts' },
        body: {
          fa: 'انتخاب رویکرد جراحی یا ارجاع به متخصص در مواجهه با تاج‌های تخریب‌شده زیرلثه‌ای، ریشه‌های واگرا یا هایپرسمنتوز، شکست کشیدن بسته و دندان‌های نهفته دارای اندیکاسیون بالینی (مانند عفونت راجعه پریکورونیت، پوسیدگی یا تحلیل ریشه دندان مجاور یا ضایعات کیستیک) مطرح می‌شود. در ارزیابی نهفتگی مولر سوم، مفاهیم زاویه قرارگیری (Winter: عمودی، مزیوانگولار، افقی، دیستوانگولار) و عمق/فضای راموس (Pell & Gregory) برای برآورد دشواری و ارجاع به کار می‌روند.',
          en: 'Transalveolar surgical consideration or specialist referral arises with subcrestal tooth destruction, hypercementosis, divergent roots, failed closed elevation, and pathologically involved impacted teeth. Conceptual impaction frameworks—Winter angulation (vertical, mesioangular, horizontal, distoangular) and Pell & Gregory depth/ramus relationships—help clinicians gauge surgical complexity and referral thresholds.',
        },
        bullets: [
          {
            fa: 'در دندان‌های نهفته بدون علامت و بدون پاتولوژی، تصمیم میان پایش دوره‌ای (Active surveillance) در برابر جراحی نیازمند ارزیابی سود و زیان تخصصی و توافق آگاهانه بیمار است.',
            en: 'For asymptomatic pathology-free impactions, weighing periodic clinical/radiographic surveillance versus surgical removal requires individualized risk-benefit judgment.',
          },
        ],
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-surgical-extraction-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها، نبود تجهیزات مناسب و معیارهای ارجاع به متخصص', en: '3. Contraindications, Equipment Limits & OMS Referral Criteria' },
        body: {
          fa: 'نهفتگی‌های عمیق با هم‌پوشانی پرخطر روی کانال عصب آلوئولار تحتانی، مجاورت با کورتکس نازک لینگوال یا کف سینوس ماگزیلا، محدودیت شدید بازشدن دهان، سن بالا با کاهش انعطاف استخوان و ریسک بالای شکستگی فک، یا فقدان هندپیس جراحی بدون خروج هوا و تجهیزات استریل همگی مستلزم ارجاع به متخصص جراحی دهان، فک و صورت هستند.',
          en: 'Deep impactions closely related to the IAN canal or lingual cortex, severe trismus, atrophic/high-fracture-risk jaws, uncontrolled systemic disease, or lack of sterile non-air-forward surgical equipment mandate OMS specialist referral rather than proceeding in an unequipped setting.',
        },
        sourceIds: ['hupp-oral-surgery', 'little-falace'],
      },
      {
        id: 'surg-surgical-extraction-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی رادیوگرافی (محدودیت ۲بعدی و CBCT) و آناتومی عصب/سینوس', en: '4. Radiographic Risk Signs, CBCT Justification & Nerve/Sinus Anatomy' },
        body: {
          fa: 'رادیوگرافی پانورامیک یا پریاپیکال ابزار غربالگری اولیه است اما تصویربرداری دوبعدی نمی‌تواند موقعیت باکولینگوال کانال عصب آلوئولار تحتانی یا ضخامت دیواره سینوسی را با قطعیت نشان دهد. مشاهده علائم هشدار رادیوگرافیک نزدیک به کانال عصب (مانند تیره شدن ریشه، انحراف یا قطع خطوط کورتیکال کانال و باریک شدن کانال) یکی از اندیکاسیون‌های توجیه علمی تصویربرداری سه‌بعدی CBCT با رعایت اصل ALARA پیش از برنامه‌ریزی جراحی است.',
          en: 'Conventional periapical and panoramic radiographs screen tooth orientation, yet 2D projections cannot confirm buccolingual IAN position or cortical perforations. Classic radiographic proximity signs near the mandibular canal (e.g., root darkening, canal deflection, or interruption of the cortical white lines) help justify ALARA-compliant CBCT evaluation when it changes surgical or referral planning.',
        },
        bullets: [
          {
            fa: 'آناتومی پرخطر شامل عصب آلوئولار تحتانی (حس لب پایین و چانه)، عصب لینگوال در سمت زبانی رترومولر و کورتکس نازک لینگوال (حس و چشایی دو سوم قدامی زبان)، عصب منتال در ناحیه پرمولرها و کف سینوس ماگزیلا در خلف فک بالا است.',
            en: 'Key neurovascular/anatomic hazards include the IAN (lip/chin sensation), lingual nerve along the retromolar lingual plate (anterior two-thirds tongue sensation), mental nerve near premolars, and maxillary sinus floor.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-rad', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-surgical-extraction-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. الزامات استریل، سالین مجزا از یونیت (CDC) و ایمنی هندپیس', en: '5. Sterile Field, CDC Surgical Saline Mandate & Handpiece Safety' },
        body: {
          fa: 'بر اساس دستورالعمل‌های CDC (2003 و 2016)، در تمامی جراحی‌های دهان که بافت استریل و استخوان در معرض دید قرار می‌گیرند، شستشو باید منحصراً با سرم سالین یا آب استریل و از طریق مسیر استریل مجزا از خطوط آب یونیت (DUWL) انجام شود زیرا خطوط آب معمولی یونیت آب استریل تامین نمی‌کنند. همچنین تنها هندپیس جراحی بدون خروج هوای روبه‌جلو برای پیشگیری از آمفیزم زیرجلدی مجاز است.',
          en: 'Per CDC guidelines (2003/2016), surgical procedures exposing bone or sterile tissue spaces require sterile saline or sterile water delivered via dedicated sterile devices bypassing dental unit waterlines (conventional DUWLs cannot reliably deliver sterile water). Additionally, electric/rear-exhaust surgical handpieces must replace air-driven forward-exhaust turbines to prevent subcutaneous emphysema.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection', 'mckenzie-2009-emphysema'],
      },
      {
        id: 'surg-surgical-extraction-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. اصول مفهومی رویکرد جراحی و حفاظت استخوان/عصب', en: '6. Conceptual Transalveolar Principles & Tissue Preservation' },
        body: {
          fa: 'اصول علمی کشیدن جراحی بر حفظ خون‌رسانی فلپ موکوپریوستئال، دید مستقیم بدون آسیب کششی به بافت نرم، تراش محافظه‌کارانه استخوان همراه شستشوی پیوسته سالین استریل برای جلوگیری از گرمای بیش از حد، و تقسیم منطقی تاج/ریشه (به جای برداشت وسیع استخوان) استوار است. جزئیات عملی طراحی فلپ، استئوتومی و سکشن کردن باید صرفاً تحت آموزش بالینی معتبر و نظارت متخصص اجرا شوند.',
          en: 'Broad transalveolar surgical principles center on vascular flap preservation, gentle soft-tissue retraction seated on sound bone, conservative cooled osseous access using sterile saline, and tooth-sectioning logic to minimize bone loss—with operative execution strictly reserved for credentialed, supervised surgical training.',
        },
        sourceIds: ['hupp-oral-surgery', 'eriksson-1983-thermal-bone'],
      },
      {
        id: 'surg-surgical-extraction-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت پایان جراحی، شمارش ابزار و هموستاز', en: '7. Post-Surgical QC, Sharps/Sponge Counts & Hemostasis' },
        body: {
          fa: 'پیش از بستن نهایی زخم، تطابق خروج کامل قطعات ریشه، سالم بودن نوک تمامی فرزهای جراحی و شمارش گازها/تیغ/سوزن‌ها بررسی می‌شود. شستشوی تمیز زیر بافت نرم با سالین استریل و اطمینان از هموستاز پایدار و نبود کشش روی لبه‌های زخم معیارهای پایه کیفیت پایان جراحی هستند.',
          en: 'Before wound closure, confirm retrieval of all intended root segments, intact surgical bur tips, accurate sponge/blade/needle counts, sterile subperiosteal saline rinse, stable hemostasis, and passive tissue approximation.',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-infection'],
      },
      {
        id: 'surg-surgical-extraction-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای پرخطر در آماده‌سازی و جراحی دندان‌های نهفته', en: '8. Critical Safety Errors in Surgical Exodontia' },
        body: {
          fa: 'استفاده از توربین هوای ترمیمی داخل زخم باز (عامل شناخته شده آمفیزم زیرجلدی طبق McKenzie & Rosenberg 2009)، شستشو با آب یونیت دندانپزشکی، برش یا رترکشن بدون توجه به مسیر عصب لینگوال و منتال، و عدم درخواست CBCT یا ارجاع در نهفتگی‌های پرخطر از جدی‌ترین خطاهای بالینی به شمار می‌روند.',
          en: 'Using forward-exhaust air turbines inside open flaps (a documented trigger of subcutaneous emphysema per McKenzie & Rosenberg 2009), irrigating exposed bone with DUWL water, neglecting lingual/mental nerve anatomy, and bypassing CBCT or OMS referral in high-risk impactions represent critical safety errors.',
        },
        sourceIds: ['mckenzie-2009-emphysema', 'cdc-2003', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-surgical-extraction-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. شناخت عوارض حین جراحی و ارجاع اورژانسی', en: '9. Intraoperative Complication Recognition & Urgent Escalation' },
        body: {
          fa: 'تورم ناگهانی صورت و گردن همراه صدای خش‌خش لمسی (Crepitus) حین استفاده از هندپیس نشانه احتمالی آمفیزم زیرجلدی است که توقف فوری اقدام، ارزیابی راه هوایی/بلع و انتقال یا مشاوره فوری بیمارستانی-تخصصی را می‌طلبد. همچنین جابه‌جایی ریشه به فضاهای عمقی، آسیب مشکوک عصب یا پارگی شدید شریان استخوانی نیازمند مداخله یا ارجاع فوری متخصص جراحی فک و صورت است.',
          en: 'Sudden cervicofacial swelling with palpable crepitus signals possible subcutaneous emphysema, requiring immediate cessation, airway/dysphagia triage, and urgent hospital/OMS escalation. Displaced roots into deep spaces, suspected nerve transection, or refractory osseous hemorrhage require immediate specialist management.',
        },
        sourceIds: ['mckenzie-2009-emphysema', 'hupp-oral-surgery', 'malamed-emergencies'],
      },
      {
        id: 'surg-surgical-extraction-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. هشدارهای اورژانسی راه هوایی، آسیب عصبی و آمفیزم', en: '10. Airway, Neurosensory & Infection Red-Flag Precautions' },
        body: {
          fa: 'علائم پس از عمل شامل تنگی نفس، اشکال در بلع، سفتی و تورم پیشرونده کف دهان یا گردن، تب بالا یا بی‌حسی/گزگز پایدار لب، چانه یا زبان نیازمند ارزیابی فوری بالینی و ارجاع به جراح دهان، فک و صورت یا بخش اورژانس است. مصرف داروهای پس از عمل باید منحصراً مطابق ارزیابی و نسخه پزشک/دندانپزشک تجویزکننده باشد.',
          en: 'Postoperative dyspnea, dysphagia, rapidly spreading floor-of-mouth or neck swelling, fever, or persistent lip/chin/tongue paresthesia requires immediate clinical triage and urgent OMS or emergency evaluation. Any postoperative analgesics or antimicrobials must follow patient-specific clinician prescribing rather than generic regimens.',
        },
        sourceIds: ['mckenzie-2009-emphysema', 'hupp-oral-surgery', 'malamed-emergencies'],
      },
      {
        id: 'surg-surgical-extraction-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده جراحی، رضایت و پیگیری تخصصی', en: '11. Surgical Charting, Consent & Follow-Up Logging' },
        body: {
          fa: 'ثبت یافته‌های رادیوگرافی/CBCT، رضایت آگاهانه اختصاصی خطرات عصبی-سینوسی، تایید رعایت آسپسیس و شستشوی سالین استریل مجزا از یونیت، شرح رویدادها یا عوارض حین عمل، شمارش گاز و تیغ، وضعیت هموستاز و زمان پیگیری یا ارجاع تخصصی در پرونده الزامی است.',
          en: 'Document radiographic/CBCT findings, procedure-specific risk consent, sterile dedicated saline compliance, intraoperative events/complications, sponge/blade counts, hemostasis status, and scheduled follow-up or specialist referral.',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-2003', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-sex-sec-1',
        title: { fa: 'بخش ۱: تصویربرداری، آناتومی عصبی و رضایت تخصصی', en: 'Section 1: Imaging, Neurovascular Mapping & Consent' },
        items: [
          {
            id: 'surg-sex-c1',
            text: {
              fa: 'بررسی رادیوگرافی (و CBCT در صورت وجود علائم نزدیکی به کانال عصب آلوئولار تحتانی یا سینوس) برای تعیین پیچیدگی و نیاز به ارجاع OMS',
              en: 'Review radiographs (and CBCT when proximity signs exist) to assess IAN, lingual nerve, sinus anatomy, and OMS referral need',
            },
            sourceRef: 'white-pharoah-rad',
            critical: true,
          },
          {
            id: 'surg-sex-c2',
            text: {
              fa: 'اخذ رضایت آگاهانه مکتوب شامل تورم، تریسموس، ریسک تغییر حسی موقت/دائمی (IAN/لینگوال/منتیال) و درگیری سینوس',
              en: 'Confirm documented informed consent covering swelling, trismus, IAN/lingual/mental nerve risk, and sinus communication',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sex-c3',
            text: {
              fa: 'تایید صلاحیت/نظارت بالینی، غربالگری MRONJ (AAOMS 2022) و تایم‌اوت نهایی دندان هدف',
              en: 'Verify surgical privileges/supervision, MRONJ medication screen (AAOMS 2022), and final tooth-identity time-out',
            },
            sourceRef: 'aaoms-mronj-2022',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-sex-sec-2',
        title: { fa: 'بخش ۲: زنجیره استریل، هندپیس و شستشوی CDC', en: 'Section 2: Sterile Field, Handpiece & CDC Saline Readiness' },
        items: [
          {
            id: 'surg-sex-c4',
            text: {
              fa: 'تایید استفاده از هندپیس جراحی بدون خروج هوا به بافت و حذف کامل توربین هوای معمولی از سینی جراحی (پیشگیری از آمفیزم)',
              en: 'Confirm non-air-forward surgical handpiece and exclude standard air-driven turbines to prevent subcutaneous emphysema',
            },
            sourceRef: 'mckenzie-2009-emphysema',
            critical: true,
          },
          {
            id: 'surg-sex-c5',
            text: {
              fa: 'تجهیز سالین استریل از طریق سیستم شستشوی استریل مجزا از خطوط آب یونیت (الزام CDC برای جراحی استخوان باز)',
              en: 'Prime sterile saline via dedicated sterile tubing bypassing dental unit waterlines per CDC surgical irrigation mandate',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-sex-c6',
            text: {
              fa: 'تایید اندیکاتور استریلیزاسیون کست، شمارش پایه گازها، تیغ و فرزهای کارباید جراحی استریل',
              en: 'Verify cassette sterilization indicators alongside baseline count of gauze sponges, scalpel blades, and sterile carbide burs',
            },
            sourceRef: 'cdc-infection',
          },
        ],
      },
      {
        id: 'surg-sex-sec-3',
        title: { fa: 'بخش ۳: پایش ایمنی بافت نرم، عصب و عوارض حین عمل', en: 'Section 3: Intraoperative Tissue, Nerve & Complication Vigilance' },
        items: [
          {
            id: 'surg-sex-c7',
            text: {
              fa: 'اطمینان از دسترسی دید کافی، حفاظت بافت نرم و مسیرهای عصبی (IAN و لینگوال) و استمرار جریان خنک‌کننده سالین استریل',
              en: 'Maintain unobstructed visualization, soft-tissue/nerve guarding concepts, and uninterrupted sterile saline cooling',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sex-c8',
            text: {
              fa: 'پایش فوری هرگونه تورم ناگهانی همراه کریپیتوس (آمفیزم)، جابه‌جایی ریشه یا خونریزی شدید و ارجاع/مداخله فوری تخصصی',
              en: 'Monitor continuously for acute swelling with crepitus (emphysema), displaced roots, or brisk bleeding for immediate escalation',
            },
            sourceRef: 'mckenzie-2009-emphysema',
            critical: true,
          },
          {
            id: 'surg-sex-c9',
            text: {
              fa: 'تطبیق تمامیت ریشه‌های خارج‌شده، سلامت فرزها و دبری‌زدایی تمیز حفره پیش از بستن زخم',
              en: 'Inspect retrieved root segments, intact bur tips, and clean subperiosteal debridement prior to closure',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-sex-sec-4',
        title: { fa: 'بخش ۴: کنترل نهایی، هشدارهای ترخیص و مستندسازی', en: 'Section 4: Final Counts, Escalation Warnings & Charting' },
        items: [
          {
            id: 'surg-sex-c10',
            text: {
              fa: 'تایید شمارش نهایی گازها، تیغ و سوزن‌ها و اطمینان از هموستاز پایدار پیش از ترخیص',
              en: 'Confirm final sponge, blade, and suture-needle counts alongside stable hemostasis prior to dismissal',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-sex-c11',
            text: {
              fa: 'آموزش مکتوب علائم هشدار اورژانسی (اختلال بلع/تنفس، تب، تورم پیشرونده، خونریزی فعال یا بی‌حسی ماندگار) و شماره تماس فوری',
              en: 'Provide written urgent warning signs (dysphagia, dyspnea, fever, worsening swelling, active bleeding, persistent numbness) and emergency contact',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sex-c12',
            text: {
              fa: 'ثبت کامل یافته‌های رادیوگرافیک، اقدامات انجام‌شده، مصرف سالین استریل مجزا، وضعیت هموستاز و پیگیری یا ارجاع در پرونده',
              en: 'Document radiographic basis, procedural summary, dedicated sterile irrigation use, hemostasis status, and follow-up/referral plan',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید خروج کامل قطعات ریشه هدف، سلامت تمامی ابزارها و فرزها، و تطابق شمارش گاز و اجسام تیز پیش از اتمام کار.',
        en: 'Confirm complete delivery of target root segments, intact bur tips, and reconciled sponge/sharps counts before concluding.',
      },
      {
        fa: 'اطمینان از ثبت هموستاز پایدار و درک کامل بیمار/همراه از علائم هشدار نیازمند مراجعه فوری.',
        en: 'Verify stable hemostasis and confirmed patient/escort understanding of urgent return warning signs.',
      },
    ],
    troubleshooting: [
      {
        fa: 'بروز تورم ناگهانی با کریپیتوس (شک به آمفیزم زیرجلدی) یا افت اکسیژن/اشکال بلع: توقف فوری جراحی، ارزیابی راه هوایی، اطمینان از منبع نبودن هندپیس هوایی و ارجاع فوری اورژانسی/تخصصی.',
        en: 'Sudden swelling with crepitus (suspected emphysema) or dysphagia/airway symptoms: halt immediately, evaluate airway stability, and escalate urgently to OMS/hospital emergency care.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت تصویربرداری مرور‌شده، رضایت آگاهانه خطرات عصبی/سینوسی، تایید سالین استریل و هندپیس جراحی، شمارش گاز/تیغ و برنامه ویزیت پیگیری.',
        en: 'Document reviewed imaging, nerve/sinus consent, sterile irrigation/handpiece compliance, sponge/sharps counts, and follow-up plan.',
      },
    ],
    safetyNotes: [
      {
        fa: 'هرگز از توربین معمولی هوایی در جراحی استخوان باز استفاده نکنید و استخوان جراحی را فقط با سرم سالین استریل مجزا از خطوط آب یونیت شستشو دهید (CDC).',
        en: 'Never use air-driven restorative turbines during open flap bone surgery, and irrigate exposed bone exclusively with sterile saline bypassing DUWLs (CDC).',
      },
      {
        fa: 'مداخلات تهاجمی نیازمند آموزش معتبر، صلاحیت بالینی و ارجاع به متخصص در نهفتگی‌های پیچیده و نواحی پرخطر عصبی هستند.',
        en: 'Invasive surgical procedures require proper training, clinical privileges, and OMS referral for complex impactions or high-risk neurovascular proximity.',
      },
    ],
    warnings: [
      {
        fa: 'علائم درگیری راه هوایی، تورم کف دهان، تب، خونریزی غیرقابل کنترل یا تغییر حسی پایدار عصب نیازمند ارزیابی فوری پزشکی یا تخصصی هستند.',
        en: 'Airway symptoms, floor-of-mouth swelling, fever, uncontrolled bleeding, or persistent neurosensory deficit mandate urgent emergency or specialist assessment.',
      },
    ],
    commonMistakes: [
      {
        fa: 'استفاده از آب غیر استریل یونیت یا توربین هوایی معمولی، و اقدام به کشیدن نهفتگی‌های پیچیده بدون CBCT یا صلاحیت جراحی مناسب.',
        en: 'Using non-sterile DUWL water or air-exhaust turbines, or attempting complex impactions without appropriate CBCT review and surgical privileges.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'cdc-2003', 'cdc-infection', 'mckenzie-2009-emphysema', 'eriksson-1983-thermal-bone', 'white-pharoah-rad', 'ada-rad', 'aaoms-mronj-2022', 'malamed-emergencies', 'local-clinic-protocol-unverified'],
    tags: ['surgical extraction', 'impacted teeth', 'subcutaneous emphysema', 'sterile saline', 'کشیدن جراحی', 'دندان نهفته'],
  }),

  // =========================================================================
  // 3. surg-tray-prep (guideType: 'instrument')
  // =========================================================================
  buildGuide({
    id: 'surg-tray-prep',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-tray-prep',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'چیدمان استاندارد سینی جراحی دهان و کنترل آسپسیس',
      en: 'Surgical Tray Preparation & Sterile Field Control',
    },
    englishTerminology: 'Sterile Oral Surgery Cassette, Neutral Zone & Asepsis',
    summary: {
      fa: 'الگوی استاندارد آماده‌سازی سینی استریل جراحی دهان، رعایت زنجیره آسپسیس و جداسازی منطقه تمیز از آلوده، پایش اندیکاتورهای استریلیزاسیون، ایجاد ناحیه خنثی اجسام تیز (Neutral zone) و مستندسازی شمارش گاز و تیغ.',
      en: 'Standardized sterile surgical drape setup covering aseptic cassette inspection, indicator verification, sequential four-zone instrument layout, neutral sharps zone safety, and sponge/sharps count documentation.',
    },
    description: {
      fa: 'مرجع ابزارشناسی و کنترل عفونت برای چیدمان منطقه‌بندی‌شده سینی جراحی سرپایی دهان و پیشگیری از آلودگی متقاطع و حوادث ناشی از اجسام تیز.',
      en: 'Instrument and infection-prevention reference for organizing outpatient oral surgical trays, preserving sterile field integrity, and preventing cross-contamination or sharps injuries.',
    },
    purpose: {
      fa: 'حفظ یکپارچگی میدان استریل از لحظه باز کردن کست تا پایان عمل، کاهش خطای جابه‌جایی ابزار و ارتقای ایمنی تیم درمان در برابر تیغ و سوزن.',
      en: 'Maintain continuous aseptic field integrity, streamline clean instrument handoffs, and protect the surgical team from blade and needle exposure.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Scissors',
    indications: [
      {
        fa: 'چیدمان پیش از عمل برای تمامی جراحی‌های سرپایی دهان (کشیدن ساده یا جراحی، بیوپسی، فلپ، پیوند و ایمپلنت) که نیازمند محیط استریل کنترل‌شده هستند.',
        en: 'Pre-procedural staging for outpatient oral surgeries requiring controlled sterile instrument presentation and aseptic field discipline.',
      },
    ],
    contraindications: [
      {
        fa: 'باز کردن یا استفاده از کست و پوچ‌های دارای رطوبت داخلی (Wet pack)، پارگی پوشش، مهروموم مخدوش، تاریخ منقضی (مطابق پروتکل) یا اندیکاتور شیمیایی ناموفق.',
        en: 'Opening or using cassettes/pouches exhibiting internal moisture (wet packs), torn wraps, compromised seals, or failed chemical sterilization indicators.',
      },
    ],
    requiredInstruments: [
      { fa: 'کست پایه جراحی استریل (دسته بیستوری، مولت #9، رترکتور، الواتورها، فورسپس هدف)', en: 'Sterile base surgical cassette (scalpel handle, Molt #9, retractors, elevators, target forceps)' },
      { fa: 'ابزار دبریدمان و بستن زخم (کورت لوکاس، سوهان استخوان، رانژور، سوزن‌گیر، پنس بافتی و قیچی بخیه)', en: 'Debridement & closure set (Lucas curette, bone file, rongeur, needle holder, tissue forceps & suture scissors)' },
      { fa: 'سینی یا پد خنثی اجسام تیز (Neutral sharps zone) و ظرف استریل محلول سالین', en: 'Dedicated neutral sharps zone mat/tray and sterile saline basin' },
    ],
    materials: [
      { fa: 'شان استریل نفوذناپذیر میز مایو، تیغ استریل بسته‌بندی‌شده، گازهای استریل شمارش‌شده و سالین استریل', en: 'Fluid-resistant sterile Mayo drape, sterile scalpel blades, counted sterile gauze & sterile saline' },
    ],
    equipmentPreparation: [
      {
        fa: 'ضدعفونی سطح میز جراحی با گندزدای تاییدشده (با رعایت زمان تماس برچسب سازنده) و خشک بودن کامل سطح پیش از پهن کردن شان استریل.',
        en: 'Disinfect Mayo stand using an approved surface disinfectant per manufacturer contact-time IFU and allow complete drying before sterile draping.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-tray-p1',
        text: {
          fa: 'ضدعفونی و خشک کردن میز جراحی و بررسی یکپارچگی پوچ و تغییر رنگ اندیکاتور شیمیایی خارجی/داخلی پیش از باز کردن',
          en: 'Disinfect/dry stand and inspect wrap integrity plus external/internal chemical sterilization indicators prior to opening',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'surg-tray-p2',
        text: {
          fa: 'انجام بهداشت دست جراحی، پوشیدن تجهیزات حفاظت فردی مناسب (PPE) و دستکش استریل برای دست زدن به محتوای شان',
          en: 'Perform surgical hand hygiene and don appropriate PPE/sterile gloves before handling draped sterile instruments',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-tray-s1',
        text: {
          fa: 'پهن کردن شان استریل بدون تماس با بخش غیراستریل و انتقال آسپتیک پک‌های داخلی روی میدان تمیز',
          en: 'Open fluid-resistant sterile drape aseptically without reaching across the sterile field and deliver inner packs cleanly',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'surg-tray-s2',
        text: {
          fa: 'چیدمان چهارناحیه‌ای ابزار و ایجاد ناحیه خنثی اجسام تیز (پرهیز از تحویل مستقیم دست‌به‌دست تیغ و سوزن)',
          en: 'Organize four sequential zones and establish a dedicated neutral sharps zone to avoid direct hand-to-hand blade/needle passing',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-tray-s3',
        text: {
          fa: 'شمارش مکتوب گازهای استریل، تیغ‌ها و سوزن‌های بخیه پیش از شروع و پوشش استریل سینی در صورت تاخیر',
          en: 'Record baseline counts of sterile gauze sponges, blades, and suture needles pre-procedure; cover tray aseptically if delayed',
        },
        sourceRef: 'hupp-oral-surgery',
      },
    ],
    contentSections: [
      {
        id: 'surg-tray-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی و اصول زنجیره استریل', en: '1. Overview & Sterile Field Integrity Principles' },
        body: {
          fa: 'سینی جراحی استاندارد مرز روشن میان بخش استریل و سطوح غیراستریل کلینیک برقرار می‌کند. منطقه‌بندی توالی‌محور ابزارها و پیشگیری از رطوبت یا تماس غیراستریل، احتمال عفونت محل جراحی و خطای تحویل ابزار را به حداقل می‌رساند. (بخش ارزیابی اختصاصی بیمار برای این راهنمای ابزارشناسی موضوعیت ندارد.)',
          en: 'A standardized surgical tray creates an unambiguous barrier between sterile instrumentation and non-sterile operatory surfaces, reducing surgical-site contamination and handling errors. (Individual patient assessment is not applicable to this instrument-staging guide and belongs to procedure-specific records.)',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-tray-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردها و دامنه استفاده از چیدمان سینی', en: '2. Clinical Scope & Indications for Sterile Draping' },
        body: {
          fa: 'در هر مداخله تهاجمی دهانی که مخاط باز شده یا استخوان و بافت‌های استریل اکسپوز می‌شوند، چیدمان استریل روی میز مجزا ضروری است و نباید ابزار جراحی را مستقیماً روی سینی غیراستریل یونیت چید.',
          en: 'Whenever mucosal incisions or osseous/sterile tissue exposures are planned, instruments must be staged on a dedicated sterile drape rather than on routine non-sterile bracket tables.',
        },
        sourceIds: ['cdc-2003', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-tray-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. موارد عدم صلاحیت پک استریل و محدودیت‌ها', en: '3. Sterility Failure Criteria & Limitations' },
        body: {
          fa: 'هرگونه پارگی کاغذ/پلاستیک پوچ، باز شدن سیل حرارتی، خیس بودن بسته (Strike-through moisture)، افتادن پک روی زمین یا تغییر رنگ ناموفق اندیکاتور شیمیایی نشانه نقض استریلیتی است و مصرف ابزار را ممنوع می‌سازد.',
          en: 'Any package puncture, unsealed seam, strike-through moisture, floor contact, or failed internal/external chemical indicator invalidates sterility and prohibits clinical use.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'surg-tray-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. آماده‌سازی میز کار، PPE و محیط کلینیک', en: '4. Operatory Stand Prep, PPE & Environmental Readiness' },
        body: {
          fa: 'سطح میز مایو باید با ضدعفونی‌کننده مجاز (مطابق زمان تماس و دستورالعمل ایمنی سازنده) تمیز و خشک شود. تیم درمان بر اساس دستورالعمل CDC از گان/پوشش محافظ، ماسک، محافظ چشم/شیلد و دستکش مناسب هنگام برپایی میدان استریل بهره می‌برد.',
          en: 'Clean and disinfect the Mayo stand per disinfectant IFU contact times, allow full drying, and stage appropriate PPE (eyewear/face shield, mask, protective attire, and sterile gloves for sterile handling) per CDC infection-prevention standards.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-tray-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. الگوی چهارناحیه‌ای سینی و ناحیه خنثی اجسام تیز', en: '5. Four-Zone Tray Architecture & Neutral Sharps Zone' },
        body: {
          fa: 'تقسیم سینی از چپ به راست به چهار ناحیه توالی کار باعث جلوگیری از تقاطع دست روی ابزارها و تماس تصادفی با اجسام تیز می‌شود:',
          en: 'Arranging instruments left-to-right across four functional zones prevents reaching over open blades/needles and maintains an orderly workflow:',
        },
        bullets: [
          { fa: 'ناحیه ۱ (دسترسی و برش): ابزارهای پایه ارزیابی و دسترسی در سمت امن با محافظ نوک.', en: 'Zone 1 (Access): Diagnostic, retraction, and guarded access instruments.' },
          { fa: 'ناحیه ۲ (ابزارهای اصلی مداخله): الواتورها، فورسپس هدف، ریشه‌کش و ابزارهای خاص عمل.', en: 'Zone 2 (Primary Action): Target forceps, luxating elevators, and procedure-specific tools.' },
          { fa: 'ناحیه ۳ (دبریدمان و شستشو): کورت، سوهان استخوان، رانژور، گاز شمارش‌شده و ظرف سالین استریل.', en: 'Zone 3 (Debridement & Irrigation): Curettes, bone file, rongeur, counted gauze, and sterile saline basin.' },
          { fa: 'ناحیه ۴ (ناحیه خنثی اجسام تیز و بستن زخم): سوزن‌گیر، پنس بافتی، قیچی و پد/محفظه خنثی برای قرار دادن و برداشتن تیغ و سوزن بدون تبادل مستقیم دست‌به‌دست.', en: 'Zone 4 (Closure & Neutral Sharps Zone): Needle holder, tissue forceps, scissors, and designated neutral mat/dish for hands-free sharps transfer.' },
        ],
        sourceIds: ['hupp-oral-surgery', 'cdc-infection'],
      },
      {
        id: 'surg-tray-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت اندیکاتورها، شمارش گاز و کنترل آلودگی', en: '6. Indicator Checks, Sponge Counts & Contamination Control' },
        body: {
          fa: 'اندیکاتور شیمیایی داخلی کست و وضعیت تست‌های بیولوژیک اتوکلاو مطابق پروتکل کلینیک و CDC کنترل می‌شوند. همچنین شمارش اولیه و پایانی گازهای استریل، تیغ‌ها و سوزن‌ها ثبت می‌گردد تا هیچ جسم خارجی یا گازی در حفره دهان باقی نماند.',
          en: 'Verify internal chemical indicators alongside clinic biological-monitoring compliance per CDC protocols, and reconcile pre- and post-procedure counts of gauze sponges, blades, and suture needles.',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-tray-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای رایج در آماده‌سازی سینی استریل', en: '7. Common Sterile Field Staging Errors' },
        body: {
          fa: 'چیدن سینی خیلی زود و رها کردن بدون پوشش در جریان هوای اتاق، قرار دادن ابزار آلوده و ساکشن استفاده‌شده کنار ابزار تمیز، عبور دست غیراستریل از بالای شان بازشده، یا دست‌به‌دست کردن مستقیم تیغ بیستوری از خطاهای متداول نقض ایمنی هستند.',
          en: 'Uncovered prolonged exposure prior to surgery, mixing contaminated suction/gauze back onto clean zones, reaching unsterile arms across draped fields, and hand-to-hand scalpel passing compromise sterility and sharps safety.',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-tray-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. اقدام اصلاحی هنگام نقض استریلیتی یا تماس غیراستریل', en: '8. Corrective Action Upon Field Contamination or Wet Pack' },
        body: {
          fa: 'در صورت مشاهده رطوبت زیر شان، پارگی پوچ، تماس ابزار با دستکش غیراستریل یا افتادن ابزار از لبه میز، کل بخش درگیر باید آلوده تلقی شده، کنار گذاشته شود و ابزار/شان استریل جدید جایگزین گردد.',
          en: 'If strike-through moisture, wrap tears, unsterile contact, or edge drop occurs, treat the compromised item or drape as contaminated, remove it immediately, and re-stage with verified sterile supplies.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'surg-tray-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. حفاظت در برابر نیدل‌استیک و کنترل مواجهه', en: '9. Sharps Injury Prevention & Exposure Readiness' },
        body: {
          fa: 'تمامی اجسام تیز باید در ناحیه خنثی قرار گرفته و جهت دید واضح هم‌تیم جراحی چیده شوند. در صورت وقوع جراحت پوستی با تیغ یا سوزن آلوده، پروتکل فوری شستشو، گزارش‌دهی و ارزیابی پس از مواجهه (PEP) طبق مقررات کلینیک و CDC اجرا می‌شود.',
          en: 'Keep sharps visible inside the neutral zone with tips oriented safely away from team reach. Any percutaneous blade or needlestick event triggers immediate washing, incident reporting, and post-exposure medical evaluation per CDC and local clinic policy.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-tray-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی چرخه اتوکلاو و شمارش پایان عمل', en: '10. Sterilization Batch & End-of-Case Count Logging' },
        body: {
          fa: 'ثبت شماره چرخه/بچ اتوکلاو کست جراحی، نتیجه اندیکاتور داخلی و تایید تطابق شمارش گاز، تیغ و سوزن‌ها در فرم جراحی قابلیت ردیابی کنترل عفونت را تضمین می‌کند.',
          en: 'Log the surgical cassette sterilization cycle/lot identifier, internal chemical indicator pass status, and reconciled pre/post sponge, blade, and needle counts in the clinic surgical record.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-tray-sec-1',
        title: { fa: 'بخش ۱: بازرسی پک استریل و آماده‌سازی سطح میز', en: 'Section 1: Sterile Pack Inspection & Stand Preparation' },
        items: [
          {
            id: 'surg-tray-c1',
            text: {
              fa: 'گندزدایی میز جراحی طبق زمان تماس برچسب محصول و تایید خشک بودن کامل سطح پیش از شان‌پهن‌کردن',
              en: 'Disinfect Mayo stand per disinfectant label contact time and confirm dry surface before sterile draping',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-tray-c2',
            text: {
              fa: 'بررسی خشکی کامل پک (نبود Wet pack)، سلامت مهروموم پوچ و تغییر رنگ اندیکاتور شیمیایی خارجی/داخلی',
              en: 'Verify dry pack integrity (no wet pack), intact heat seals, and passed external/internal chemical indicators',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-tray-c3',
            text: {
              fa: 'تطبیق PPE تیم جراحی، بهداشت دست جراحی و آماده بودن دستکش استریل در زمان چیدمان',
              en: 'Confirm team PPE, surgical hand hygiene, and sterile gloves prior to staging sterile instruments',
            },
            sourceRef: 'cdc-2003',
          },
        ],
      },
      {
        id: 'surg-tray-sec-2',
        title: { fa: 'بخش ۲: چیدمان چهارناحیه‌ای و ایمنی اجسام تیز', en: 'Section 2: Four-Zone Layout & Neutral Sharps Safety' },
        items: [
          {
            id: 'surg-tray-c4',
            text: {
              fa: 'پهن کردن شان نفوذناپذیر و باز کردن پوچ‌ها با تکنیک آسپتیک بدون عبور دست غیراستریل از روی میدان',
              en: 'Place fluid-resistant drape and open sterile packs aseptically without reaching unsterile hands across the field',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-tray-c5',
            text: {
              fa: 'استقرار چهار ناحیه عملیاتی و اختصاص ناحیه خنثی برای تیغ و سوزن جهت پیشگیری از تبادل دست‌به‌دست',
              en: 'Organize four procedural zones and designate a neutral sharps zone to eliminate hand-to-hand blade/needle transfers',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-tray-c6',
            text: {
              fa: 'آماده‌سازی ظرف سالین استریل و جداسازی مسیر ابزارهای تمیز از مواد آلوده مصرف‌شده حین کار',
              en: 'Stage sterile saline basin and maintain strict separation between clean instruments and soiled gauze/suction',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-tray-sec-3',
        title: { fa: 'بخش ۳: شمارش اقلام، واکنش به آلودگی و ثبت اسناد', en: 'Section 3: Counts, Contamination Response & Batch Logging' },
        items: [
          {
            id: 'surg-tray-c7',
            text: {
              fa: 'شمارش اولیه و پایانی گازهای استریل، تیغ بیستوری و سوزن‌های بخیه',
              en: 'Perform and reconcile pre- and post-procedure counts of sterile gauze sponges, scalpel blades, and suture needles',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-tray-c8',
            text: {
              fa: 'کنار گذاشتن فوری هر ابزار یا شان در صورت پارگی، رطوبت یا تماس غیراستریل و جایگزینی با پک سالم',
              en: 'Immediately discard and replace any instrument or drape with wrap tears, moisture, or unsterile contact',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-tray-c9',
            text: {
              fa: 'ثبت شماره چرخه اتوکلاو کست، وضعیت اندیکاتور داخلی و تطابق شمارش در پرونده/لاگ کلینیک',
              en: 'Log cassette sterilization cycle ID, internal indicator status, and reconciled counts in clinic surgical records',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید تغییر رنگ اندیکاتور شیمیایی داخلی کست و خشکی کامل پوشش استریل پیش از استفاده.',
        en: 'Confirm passed internal chemical indicator and completely dry wrap integrity before use.',
      },
      {
        fa: 'تطابق دقیق شمارش اولیه و نهایی گازهای استریل، تیغ و سوزن‌ها در پایان جراحی.',
        en: 'Verify exact reconciliation of pre- and post-procedure sponge, blade, and needle counts.',
      },
    ],
    troubleshooting: [
      {
        fa: 'مشاهده رطوبت داخلی پوچ، پارگی شان یا تماس تصادفی غیراستریل: توقف چیدمان، خروج ابزار آلوده‌شده از میدان و جایگزینی با کست یا پوچ استریل جدید.',
        en: 'Wet pack, torn drape, or accidental unsterile contact: halt staging, remove compromised supplies, and replace with verified sterile packs.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت شماره بچ استریلیزاسیون کست جراحی، وضعیت اندیکاتورها و شمارش نهایی اقلام در فرم جراحی.',
        en: 'Record cassette sterilization batch identifier, indicator verification, and final sponge/sharps counts.',
      },
    ],
    safetyNotes: [
      {
        fa: 'همواره از ناحیه خنثی برای جابه‌جایی تیغ و سوزن استفاده کنید تا خطر جراحت نیدل‌استیک برای تیم جراحی کاهش یابد.',
        en: 'Use a neutral sharps zone for blades and needles to reduce percutaneous injury risk across the surgical team.',
      },
    ],
    commonMistakes: [
      {
        fa: 'باز کردن سینی استریل مدت طولانی پیش از شروع جراحی بدون پوشش، یا برگرداندن ابزار آلوده کنار ابزارهای استریل باقی‌مانده.',
        en: 'Leaving sterile trays uncovered long before surgery or returning soiled instruments onto the clean instrument zone.',
      },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'hupp-oral-surgery', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['surgical tray', 'asepsis', 'neutral zone', 'sterile field', 'سینی جراحی'],
  }),

  // =========================================================================
  // 4. surg-suture-materials (guideType: 'material')
  // =========================================================================
  buildGuide({
    id: 'surg-suture-materials',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-suture-materials',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع آموزشی مواد، ساختار و ایمنی نخ‌های بخیه دندانی',
      en: 'Dental Suture Materials Reference',
    },
    englishTerminology: 'Absorbable vs. Non-Absorbable & Monofilament vs. Braided Sutures',
    summary: {
      fa: 'مرجع آموزشی مقایسه نخ‌های بخیه جذبی و غیرجذبی، ساختار تک‌رشته‌ای در برابر چندرشته‌ای (پدیده فتیله‌ای باکتری)، پروفایل سوزن‌های جراحی دهان، واکنش بافتی، کنترل بسته استریل و وابستگی دقیق زمان حفظ کشش و جذب به بروشور سازنده (IFU).',
      en: 'Educational material reference comparing absorbable vs. non-absorbable sutures, monofilament vs. braided bacterial wicking, oral surgical needle geometry, tissue reactivity, sterile packaging checks, and IFU-specific tensile retention and resorption profiles.',
    },
    description: {
      fa: 'راهنمای علمی-کاربردی شناخت کلاس‌های نخ بخیه در جراحی دهان بدون ارائه آموزش عملی بخیه‌زدن یا جایگزینی قضاوت بالینی جراح.',
      en: 'Evidence-aware dental suture material reference covering composition, wicking behavior, needle design, and IFU/SDS compliance without providing operative suturing recipes.',
    },
    purpose: {
      fa: 'آشنایی با معیارهای انتخاب علمی جنس نخ، ساختار تک‌رشته‌ای یا بافته و مشخصات سوزن متناسب با بافت دهانی و التزام به برگه اطلاعات سازنده (IFU).',
      en: 'Support informed understanding of suture polymer chemistry, filament structure, bacterial wicking, and needle geometry while honoring manufacturer IFUs.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'Scissors',
    indications: [
      {
        fa: 'شناخت ویژگی‌های متریال نخ برای هم‌جواری بافت نرم پس از جراحی‌های دهان، پیوند استخوان، جراحی ایمپلنت و پریودنتال بر اساس تشخیص جراح.',
        en: 'Material selection reference for soft-tissue approximation following oral, bone-graft, implant, and periodontal procedures under qualified clinician judgment.',
      },
    ],
    contraindications: [
      {
        fa: 'مصرف بسته‌های منقضی‌شده، آسیب‌دیده، مرطوب یا دارای حساسیت شناخته‌شده بیمار به مواد طبیعی (مانند پروتئین‌های کلاژنی گات) یا کاربرد نخ چندرشته‌ای در مواردی که تجمع طولانی پلاک غیرقابل قبول است.',
        en: 'Expired or breached sterile foils, documented patient hypersensitivity to biologic gut materials, or prolonged use of braided wicking sutures where bacterial migration must be minimized.',
      },
    ],
    requiredInstruments: [
      { fa: 'سوزن‌گیر استاندارد یا میکروسرجری کالیبره‌شده متناسب با سایز سوزن', en: 'Calibrated standard or microsurgical needle holder matched to needle caliber' },
      { fa: 'قیچی برش نخ و پنس بافتی ظریف (بدون دندانه‌های مخرب)', en: 'Suture scissors & atraumatic tissue forceps' },
    ],
    materials: [
      { fa: 'نخ‌های جذبی مصنوعی و طبیعی (مانند Polyglactin 910، PGA، Poliglecaprone و Chromic Gut)', en: 'Absorbable synthetic/natural sutures (e.g., Polyglactin 910, PGA, Poliglecaprone, Chromic gut)' },
      { fa: 'نخ‌های غیرجذبی (مانند PTFE، نایلون تک‌رشته‌ای و سیلک چندرشته‌ای)', en: 'Non-absorbable sutures (e.g., ePTFE/PTFE, monofilament nylon, braided silk)' },
    ],
    equipmentPreparation: [
      {
        fa: 'بررسی کد محصول، گیج (USP)، نوع سوزن و تاریخ انقضا روی بسته بیرونی و هماهنگی سوزن‌گیر متناسب با قطر سوزن پیش از باز کردن آسپتیک بسته.',
        en: 'Inspect USP gauge, needle code, and expiration date on outer foil and pair with an appropriately sized needle holder prior to aseptic delivery.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-sut-p1',
        text: {
          fa: 'کنترل تاریخ انقضا، یکپارچگی مهروموم بسته دوگانه استریل، نوع نخ (جذبی یا غیرجذبی) و پروفایل سوزن',
          en: 'Inspect expiration date, intact sterile foil seal, absorbable vs. non-absorbable class, and needle profile',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'surg-sut-p2',
        text: {
          fa: 'تایید تطابق گیج نخ و تک‌رشته‌ای/چندرشته‌ای بودن آن با طرح جراحی و مدت زمان مورد انتظار پایداری بافت',
          en: 'Verify USP gauge and monofilament vs. braided selection against surgical site requirements and planned follow-up',
        },
        sourceRef: 'hupp-oral-surgery',
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-sut-s1',
        text: {
          fa: 'تحویل آسپتیک فویل داخلی استریل روی شان جراحی بدون تماس با سطوح غیراستریل',
          en: 'Deliver sterile inner suture packet aseptically onto the surgical drape without non-sterile contact',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sut-s2',
        text: {
          fa: 'تطبیق ویژگی‌های کششی و پتانسیل فتیله‌ای باکتری (تک‌رشته‌ای در برابر بافته) و نگهداری ایمن سوزن در ناحیه خنثی',
          en: 'Account for tensile/wicking behavior (monofilament vs. braided) and maintain strict neutral-zone needle control',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sut-s3',
        text: {
          fa: 'بررسی بروشور رسمی (IFU) برای مدت دقیق حفظ استحکام کششی و پروفایل جذب یا نیاز به ویزیت کشیدن بخیه غیرجذبی',
          en: 'Verify product-specific tensile retention and resorption schedule (or planned non-absorbable removal visit) per manufacturer IFU and clinician direction',
        },
        sourceRef: 'manufacturer-ifu-unverified',
      },
    ],
    contentSections: [
      {
        id: 'surg-suture-materials-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی متریال نخ‌های بخیه در جراحی دهان', en: '1. Overview of Dental Suture Materials' },
        body: {
          fa: 'نخ‌های بخیه بر اساس قابلیت جذب (طبیعی آنزیمی یا مصنوعی هیدرولیتیک)، ساختار رشته (تک‌رشته‌ای در برابر چندرشته‌ای بافته) و جنس (زیستی یا پلیمری) طبقه‌بندی می‌شوند. در محیط پرپلاک و مرطوب دهان، ویژگی‌های سطحی نخ و واکنش التهابی بافت مستقیماً بر ترمیم مخاط اثر می‌گذارد. (ارزیابی اختصاصی بیمار برای این راهنمای متریال موضوعیت ندارد و در طرح جراحی بیمار بررسی می‌شود.)',
          en: 'Dental sutures are classified by resorption behavior (enzymatic natural vs. hydrolytic synthetic), filament geometry (monofilament vs. braided multifilament), and composition. In the plaque-rich moist oral cavity, surface wicking and mucosal tissue reactivity directly shape healing. (Patient-specific assessment is not applicable to this material guide.)',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-suture-materials-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای آموزشی کلاس‌های مختلف نخ و سوزن', en: '2. Material Class Applications & Needle Geometry' },
        body: {
          fa: 'نخ‌های غیرجذبی تک‌رشته‌ای (مانند PTFE و نایلون) به دلیل کاهش جذب باکتری در پیوندهای استخوانی (GBR) و ایمپلنت ترجیح داده می‌شوند، در حالی که پلی‌گلاکتین ۹۱۰ (Vicryl) یا نخ‌های جذبی تک‌رشته‌ای مصنوعی در مواردی که جذب تدریجی مطلوب است کاربرد دارند. سوزن‌های معکوس‌برنده (Reverse cutting) در جراحی دهان لبه برنده را در انحنای بیرونی قرار می‌دهند تا از بریده شدن و پارگی لبه فلپ به سمت خط برش جلوگیری شود.',
          en: 'Monofilament non-absorbable sutures (such as PTFE and nylon) minimize bacterial wicking in GBR and implant sites, whereas synthetic hydrolytic absorbables (e.g., polyglactin 910, poliglecaprone) offer controlled degradation with lower tissue reaction than plain gut. Reverse-cutting needles place the cutting edge on the outer curvature to reduce mucosal tear-through.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-suture-materials-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها، اثر فتیله‌ای و ملاحظات آلرژیک', en: '3. Material Limitations, Bacterial Wicking & Contraindications' },
        body: {
          fa: 'نخ‌های چندرشته‌ای مانند سیلک دارای اثر فتیله‌ای (Wicking) هستند که می‌توانند باکتری‌ها و مایعات دهانی را در طول رشته به عمق بافت هدایت کرده و التهاب اطراف مسیر بخیه را تشدید کنند. نخ‌های طبیعی گات نیز از طریق آنزیم‌های پروتئولیتیک با شدت واکنش التهابی بیشتر و پیش‌بینی‌پذیری کمتر جذب می‌شوند. کاربرد هر نخ منقضی یا مخدوش ممنوع است.',
          en: 'Braided multifilament sutures such as silk exhibit bacterial wicking along interstices into deeper tissues, amplifying suture-track inflammation if retained overly long. Natural gut degrades enzymatically with higher inflammatory reactivity and less predictable retention. Never use expired or breached suture packs.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-suture-materials-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. نگهداری بسته‌ها، سازگاری با سوزن‌گیر و آماده‌سازی', en: '4. Storage, Packaging Checks & Needle-Holder Pairing' },
        body: {
          fa: 'بسته‌های نخ باید در دمای کنترل‌شده، به دور از رطوبت و نور مستقیم طبق دستورالعمل سازنده نگهداری شوند تا هیدرولیز زودرس در نخ‌های جذبی مصنوعی رخ ندهد. پیش از باز کردن، کد سوزن، گیج (USP) و تاریخ انقضا با نیاز بالینی و فک سوزن‌گیر تطبیق داده می‌شوند.',
          en: 'Store suture boxes away from excess heat and humidity per IFU to prevent premature hydrolysis of synthetic absorbables. Confirm USP gauge, needle curvature/code, and expiration date alongside compatible needle-holder jaw dimensions before opening.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-suture-materials-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. اصول تحویل آسپتیک و رفتار مکانیکی نخ‌ها', en: '5. Aseptic Delivery & Mechanical Material Behavior' },
        body: {
          fa: 'هنگام آماده‌سازی، فویل بیرونی بدون تماس با پوچ داخلی استریل باز شده و نخ به صورت آسپتیک روی شان جراحی قرار می‌گیرد. نخ‌های تک‌رشته‌ای لغزنده‌تر مانند نایلون یا PTFE معمولاً نیازمند پرتاب‌های قفل‌کننده بیشتر در گره نسبت به نخ‌های بافته هستند، و انتهای بریده‌شده نایلون می‌تواند تیزتر از PTFE یا سیلک باشد. اجرای عملی بخیه‌زدن مستلزم آموزش و صلاحیت بالینی است.',
          en: 'Deliver the sterile inner packet aseptically onto the draped field. Clinicians should recognize material differences—such as lower knot friction in monofilament nylon/PTFE and stiffer nylon cut tails—while actual surgical suturing requires formal clinical training and privileges.',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-infection'],
      },
      {
        id: 'surg-suture-materials-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت بسته، ردیابی و تطابق زمان‌بندی IFU', en: '6. Packaging QC, Traceability & IFU Schedule Verification' },
        body: {
          fa: 'تمامی بازه‌های دقیق حفظ استحکام کششی (Tensile strength retention) و زمان جذب کامل بین برندهای مختلف و پوشش‌های سریع‌جذب در برابر استاندارد متفاوت است و باید منحصراً از بروشور رسمی (IFU) همان محصول استخراج شود. در پایان عمل، دفع ایمن سوزن و ثبت نوع و تعداد بخیه تایید می‌گردد.',
          en: 'Exact tensile-strength retention curves and complete resorption windows vary substantially across brands and fast-absorbing vs. standard formulations and must be verified strictly in each product IFU rather than generalized. Confirm intact needle disposal and log suture specifics.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-suture-materials-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای شایع در انتخاب و نگهداری نخ بخیه', en: '7. Common Suture Selection & Handling Errors' },
        body: {
          fa: 'باقیماندن طولانی‌مدت نخ سیلک یا چندرشته‌ای بافته، استفاده از نخ‌های جذبی با تخریب حرارتی یا بسته منقضی، انتخاب سوزن برنده معمولی (Conventional cutting) در لبه‌های ظریف مخاط، یا تخمین ذهنی زمان جذب به جای بررسی IFU از خطاهای رایج محسوب می‌شوند.',
          en: 'Retaining braided silk too long in plaque-heavy oral sites, using heat-compromised/expired absorbables, choosing conventional-cutting needles on thin mucosa, and guessing resorption timelines without consulting the IFU are common errors.',
        },
        sourceIds: ['hupp-oral-surgery', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-suture-materials-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. چالش‌های مادی نخ (باز شدن گره، تحریک بافتی، تجمع پلاک)', en: '8. Material Troubleshooting (Memory, Knot Security & Irritation)' },
        body: {
          fa: 'نخ‌های تک‌رشته‌ای دارای حافظه پلیمری (Memory) بالاتر و اصطکاک سطحی کمتر هستند که در صورت گره‌خوری ناکافی ممکن است شل شوند، در حالی که نخ‌های بافته پلاک را سریع‌تر جمع می‌کنند. بازبینی بهداشت دهان بیمار و زمان‌بندی مناسب کشیدن بخیه‌های غیرجذبی توسط پزشک معالج از التهاب جلوگیری می‌کند.',
          en: 'Higher polymer memory and lower surface friction in monofilaments increase knot-slip risk if inadequately secured, whereas braided sutures accumulate plaque rapidly; clinician-scheduled follow-up and gentle hygiene guidance mitigate tissue irritation.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-suture-materials-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی سوزن، حساسیت‌های مادی (SDS) و دفع پسماند تیز', en: '9. Needle Safety, Material Allergies (SDS) & Sharps Disposal' },
        body: {
          fa: 'سوزن بخیه یک جسم تیز بحرانی است و پس از اتمام کار باید بلافاصله شمارش و در ظرف مقاوم به سوراخ‌شدگی (Sharps box) دفع شود. در صورت سابقه حساسیت به مواد حیوانی یا پوشش‌های ضدمیکروبی برخی نخ‌ها، بررسی برگه ایمنی (SDS) و IFU الزامی است.',
          en: 'Suture needles are high-risk sharps requiring immediate counting and puncture-resistant sharps-container disposal. Consult product IFU/SDS regarding animal-derived collagen allergies or antimicrobial suture coatings.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-suture-materials-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی جنس، گیج و زمان پیگیری کشیدن بخیه', en: '10. Documenting Suture Type, Gauge & Follow-Up Plan' },
        body: {
          fa: 'ثبت جنس دقیق نخ، گیج (USP)، جذبی یا غیرجذبی بودن، تعداد بخیه‌ها و زمان برنامه‌ریزی‌شده پیگیری یا کشیدن بخیه (تعیین‌شده توسط دندانپزشک/جراح بر اساس سرعت ترمیم و IFU) در پرونده بیمار الزامی است.',
          en: 'Record exact suture material, USP gauge, absorbable vs. non-absorbable class, suture count, and the clinician-determined follow-up/removal appointment in the patient chart.',
        },
        sourceIds: ['hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-sut-sec-1',
        title: { fa: 'بخش ۱: انتخاب متریال، بازرسی بسته و IFU', en: 'Section 1: Material Selection, Pack Integrity & IFU' },
        items: [
          {
            id: 'surg-sut-c1',
            text: {
              fa: 'تایید تاریخ انقضا، سلامت مهروموم فویل استریل و نبود علائم رطوبت یا آسیب حرارتی روی بسته نخ',
              en: 'Verify expiration date, intact sterile foil seal, and absence of moisture or heat compromise',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'surg-sut-c2',
            text: {
              fa: 'تطبیق کلاس نخ (جذبی در برابر غیرجذبی؛ تک‌رشته‌ای کم‌فتیله در برابر بافته) و گیج USP با تشخیص جراح',
              en: 'Confirm suture class (absorbable vs. non-absorbable; low-wicking monofilament vs. braided) and USP gauge per clinician plan',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sut-c3',
            text: {
              fa: 'بررسی مشخصات سوزن (مانند معکوس‌برنده برای مخاط دهان) و حساسیت احتمالی بیمار به منشأ ماده',
              en: 'Check needle geometry (e.g., reverse-cutting profile for oral mucosa) and screen material-source allergies per SDS/IFU',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-sut-sec-2',
        title: { fa: 'بخش ۲: تحویل آسپتیک و کنترل نگهداری', en: 'Section 2: Aseptic Delivery & Storage Control' },
        items: [
          {
            id: 'surg-sut-c4',
            text: {
              fa: 'تحویل آسپتیک فویل داخلی روی شان جراحی بدون تماس با دست غیراستریل',
              en: 'Deliver sterile inner suture foil aseptically onto draped surgical field without unsterile contact',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sut-c5',
            text: {
              fa: 'تطابق سوزن‌گیر کالیبره‌شده با ضخامت سوزن برای جلوگیری از آسیب یا پیچش سوزن',
              en: 'Match calibrated needle holder jaw size to suture needle caliber to avoid bending or twisting',
            },
            sourceRef: 'hupp-oral-surgery',
          },
          {
            id: 'surg-sut-c6',
            text: {
              fa: 'رعایت شرایط نگهداری خشک و خنک برای انبارش بسته‌های نخ جذبی مصنوعی در کلینیک',
              en: 'Maintain cool, dry clinic storage conditions for unused synthetic absorbable suture inventory per IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'surg-sut-sec-3',
        title: { fa: 'بخش ۳: کاربرد آموزشی و بررسی زمان‌بندی IFU', en: 'Section 3: Clinical Considerations & IFU Retention Check' },
        items: [
          {
            id: 'surg-sut-c7',
            text: {
              fa: 'توجه به خاصیت فتیله‌ای نخ‌های چندرشته‌ای (مانند سیلک) و نیاز به کنترل پلاک و پیگیری بهنگام',
              en: 'Account for braided bacterial wicking (e.g., silk) and ensure plaque-control guidance and timely review',
            },
            sourceRef: 'carranza-perio',
          },
          {
            id: 'surg-sut-c8',
            text: {
              fa: 'توجه به حافظه پلیمری و اصطکاک پایین نخ‌های تک‌رشته‌ای (PTFE/نایلون) در امنیت گره',
              en: 'Account for higher polymer memory and lower friction in monofilaments (PTFE/nylon) affecting knot security',
            },
            sourceRef: 'hupp-oral-surgery',
          },
          {
            id: 'surg-sut-c9',
            text: {
              fa: 'تایید مدت زمان حفظ استحکام کششی و پروفایل جذب منحصراً از روی IFU برند مصرفی',
              en: 'Verify exact tensile-retention and resorption timelines strictly from the specific product IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-sut-sec-4',
        title: { fa: 'بخش ۴: ایمنی دفع سوزن و مستندسازی پرونده', en: 'Section 4: Sharps Disposal Safety & Chart Documentation' },
        items: [
          {
            id: 'surg-sut-c10',
            text: {
              fa: 'شمارش و دفع فوری سوزن بخیه در ظرف ایمن اجسام تیز (Sharps box) بلافاصله پس از پایان بخیه',
              en: 'Account for and dispose of suture needles immediately into a puncture-resistant sharps container',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-sut-c11',
            text: {
              fa: 'ثبت نوع، گیج، تعداد بخیه‌ها و زمان پیگیری یا کشیدن بخیه (طبق نظر جراح) در پرونده بیمار',
              en: 'Document suture material, USP gauge, count, and clinician-scheduled follow-up/removal date in chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
          {
            id: 'surg-sut-c12',
            text: {
              fa: 'ارائه توضیح روشن به بیمار درباره انتظار طبیعی (جذبی در برابر غیرجذبی) و پرهیز از دستکاری نخ',
              en: 'Clarify to the patient whether sutures are absorbable or require removal and advise against disturbing knots',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید بسته سالم و تاریخ انقضای معتبر نخ و ثبت دقیق مشخصات متریال و تعداد در پرونده.',
        en: 'Confirm intact sterile suture pack, valid expiry, and accurate charting of material type, gauge, and count.',
      },
    ],
    troubleshooting: [
      {
        fa: 'شل شدن گره یا تحریک مخاطی ناشی از انتهای تیز نخ تک‌رشته‌ای: پیگیری حضوری توسط دندانپزشک برای ارزیابی ثبات لبه زخم یا تعدیل ایمن انتهای نخ.',
        en: 'Early knot loosening or mucosal irritation from stiff monofilament tails: arrange clinician evaluation to verify wound edge stability or trim irritating ends cleanly.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت جنس نخ، گیج، کد لات در صورت پروتکل کلینیک، تعداد گره‌ها و تاریخ پیگیری در پرونده.',
        en: 'Log suture material, gauge, count, and clinician-determined removal or healing check date.',
      },
    ],
    safetyNotes: [
      {
        fa: 'مدت زمان دقیق جذب و حفظ کشش در نخ‌های مختلف بر اساس بروشور رسمی محصول (IFU) تعیین می‌شود؛ همواره دفع ایمن سوزن در سیفتی‌باکس را در اولویت قرار دهید.',
        en: 'Exact tensile retention and resorption timelines must follow the brand IFU; prioritize immediate sharps-box needle disposal.',
      },
    ],
    warnings: [
      {
        fa: 'در پیوندهای استخوانی و جراحی ایمپلنت، نخ‌های چندرشته‌ای بافته می‌توانند خطر آلودگی فتیله‌ای باکتری را افزایش دهند؛ انتخاب نهایی نخ بر عهده جراح واجد صلاحیت است.',
        en: 'Braided multifilaments increase bacterial wicking risks around bone grafts and implants; final selection rests with the credentialed surgeon.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اتکا به بازه‌های زمانی تعمیم‌یافته برای جذب یا کشیدن بخیه به جای بررسی بروشور محصول و وضعیت التیام بیمار، یا رها کردن سوزن بدون پوشش روی سینی.',
        en: 'Relying on generalized suture timelines instead of product IFU and clinical healing assessment, or leaving needles unguarded on the tray.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'carranza-perio', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['suture', 'monofilament', 'absorbable', 'reverse cutting', 'نخ بخیه'],
  }),
];
