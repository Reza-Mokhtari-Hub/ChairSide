import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RADIOLOGY_GUIDES_PART1: ClinicalGuide[] = [
  // =========================================================================
  // 1. radio-paralleling-pa (procedure) — Periapical, Bisecting Comparison & Occlusal Radiography
  // =========================================================================
  buildGuide({
    id: 'radio-paralleling-pa',
    specialtyId: 'radiology',
    subcategoryId: 'rad-periapical',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'رادیوگرافی پریاپیکال (تکنیک پارالل) و مفاهیم اکلوزال',
      en: 'Periapical Radiography (Paralleling Technique) & Occlusal Overview',
    },
    englishTerminology: 'Paralleling Periapical Projection (XCP), Bisecting Comparison & Occlusal Views',
    summary: {
      fa: 'راهنمای آموزشی جامع برای تصویربرداری پریاپیکال با تکنیک پارالل (Right-Angle)، مقایسه محدودیت‌های تکنیک بای‌سکتینگ، کاربردهای مکمل رادیوگرافی اکلوزال، قانون تغییر زاویه SLOB، کنترل عفونت گیرنده‌های دیجیتال و حفاظت پرتوی مبتنی بر شواهد معاصر.',
      en: 'Comprehensive educational reference for paralleling (right-angle) periapical radiography, bisecting-angle comparison, supplemental intraoral occlusal projections, SLOB localization, digital receptor infection control, and contemporary radiation optimization.',
    },
    description: {
      fa: 'اصول هندسی تکنیک پارالل با حلقه راهنمای XCP، اندیکاسیون‌های بالینی پریاپیکال و اکلوزال، ملاحظات کودکان و رفلکس گگ، محدودیت‌های تصویربرداری دوبعدی و کنترل عفونت سنسورهای نیمه‌بحرانی.',
      en: 'Geometric rules of XCP paralleling radiography, periapical and occlusal clinical indications, pediatric and gag-reflex adaptations, 2D superimposition limits, and CDC semi-critical sensor infection control.',
    },
    purpose: {
      fa: 'ثبت دقیق تاج، ریشه، فضای لیگامان پریودنتال (PDL)، لامینا دورا و حداقل ۲ تا ۳ میلی‌متر استخوان اطراف اپکس با کمترین اعوجاج هندسی و اجتناب از پرتودهی تکراری غیرضروری.',
      en: 'Capture the complete crown, root apex, periodontal ligament space, lamina dura, and ≥2–3 mm of periapical bone with minimal geometric distortion and zero avoidable repeat exposure.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Scan',
    indications: [
      {
        fa: 'ارزیابی وضعیت پری‌اپیکال، پاتولوژی پالپ و پریودنتال، ریشه‌درمانی (قبل، حین و پیگیری)، تروما به دندان و استخوان آلوئولار، و بررسی دندان‌های نهفته یا آناتومی ریشه پیش از کشیدن.',
        en: 'Evaluation of periapical status, pulpal/periodontal pathosis, endodontic care, dentoalveolar trauma, and root morphology or impaction prior to extraction.',
      },
      {
        fa: 'رادیوگرافی اکلوزال (مکمل): تعیین موقعیت باکولینگوال یا پالاتال دندان نهفته، سنگ غده بزاقی در کف دهان (سیالولیت)، اجسام خارجی، شکستگی فک یا ارزیابی قوس کودکان با محدودیت باز شدن دهان.',
        en: 'Supplemental occlusal radiography: buccolingual/palatal localization of impacted teeth, floor-of-mouth sialoliths, foreign bodies, jaw fractures, or pediatric arches unable to tolerate XCP holders.',
      },
    ],
    contraindications: [
      {
        fa: 'تهیه رادیوگرافی پریاپیکال یا اکلوزال بدون معاینه بالینی و اندیکاسیون اختصاصی (غربالگری روتین زمان‌بندی‌شده ممنوع است).',
        en: 'Prescribing periapical or occlusal radiographs without prior clinical examination and an individualized diagnostic indication (routine calendar-based screening is unjustified).',
      },
      {
        fa: 'تلاش اجباری برای جاگذاری هولدر صلب داخل دهانی در تریسموس شدید، ترومای حاد غیرقابل تحمل یا رفلکس گگ کنترل‌نشده؛ در این موارد باید روش جایگزین یا ارجاع ارزیابی شود.',
        en: 'Forcing rigid intraoral holders during severe trismus, acute painful trauma, or refractory gagging; consider occlusal, modified extraoral, or deferred assessment instead.',
      },
    ],
    patientFactors: [
      {
        fa: 'بیماران کودکان: انتخاب اندازه کوچک‌تر گیرنده (#۰ یا #۱)، تنظیم مد دوز کودک طبق پروتکل تاییدشده دستگاه، و استفاده از پروجکشن اکلوزال قدامی در کودکان خردسال با عدم تحمل بایت‌بلاک.',
        en: 'Pediatric patients: use smaller receptors (#0 or #1), apply validated pediatric unit presets per clinic protocol, and consider anterior occlusal views when young children cannot tolerate XCP holders.',
      },
      {
        fa: 'بارداری: مطابق راهنمای ADA/FDA (۲۰۱۲) و EC RP 136، دوز جنینی در رادیوگرافی دندانی ناچیز است و بارداری مانع انجام تصویربرداری ضروری یا اورژانسی نیست، اما غربالگری بارداری، توجیه بالینی و بهینه‌سازی ALARA باید پیش از اکسپوز انجام شود.',
        en: 'Pregnancy: per ADA/FDA (2012) and EC RP 136, fetal dose from dental radiography is negligible and pregnancy is not a contraindication to essential diagnostic care; screen pregnancy status, verify clinical urgency, and optimize ALARA.',
      },
      {
        fa: 'کام کوتاه، توروس پالاتینوس/ماندیبولار و رفلکس گگ: قرارگیری سنسور دورتر از دندان به سمت میانه کام یا زیر زبان، استفاده از رول پنبه زیر بایت‌بلاک و تکنیک‌های پرت‌کردن حواس تنفسی.',
        en: 'Shallow palate, tori, and gag reflex: position receptor more medially toward palatal midline or beneath tongue, stabilize bite block with cotton rolls, and apply paced nasal-breathing distraction.',
      },
    ],
    requiredInstruments: [
      { fa: 'سنسور دیجیتال RVG (CMOS/CCD) یا صفحه فسفری (PSP) متناسب با سایز قوس بیمار', en: 'Digital RVG sensor (CMOS/CCD) or PSP storage plate sized to patient arch' },
      { fa: 'ست هولدر استاندارد XCP (آبی قدامی، زرد خلفی، سبز اندو و بایت‌بلاک‌ها)', en: 'Autoclaved XCP beam-alignment system (anterior blue, posterior yellow, endodontic green)' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'کاور سد بهداشتی استاندارد تاییدشده (FDA-cleared barrier) با آب‌بندی کامل و پد فومی نرم لبه سنسور', en: 'FDA-cleared single-use sensor/PSP barrier sheath and soft foam edge cushions' },
      { fa: 'پنبه‌رول برای ثبات بایت‌بلاک در نواحی بی‌دندانی یا کام کوتاه، و دستمال ضدعفونی سطح متوسط سازگار با سنسور', en: 'Cotton rolls for edentulous/shallow-palate stabilization & EPA-registered intermediate-level disinfectant wipes compatible with sensor IFU' },
    ],
    equipmentPreparation: [
      {
        fa: 'نصب کالیماتور مستطیلی متناسب با گیرنده روی سیلندر دستگاه اشعه ایکس، بررسی بازوی تعلیق برای نبود افتادگی (Drift)، و انتخاب تنظیمات دوز ناحیه هدف بر اساس بروشور سازنده (IFU) و جدول تاییدشده کلینیک (بدون تجویز عددی ثابت خارج از پروتکل دستگاه).',
        en: 'Attach rectangular collimator matching receptor size, confirm tubehead suspension stability without drift, and select anatomic exposure preset per manufacturer IFU and validated clinic technique chart.',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-p1',
        text: {
          fa: 'تایید هویت بیمار، معاینه بالینی قبلی و وجود اندیکاسیون مستند برای رادیوگرافی پریاپیکال یا اکلوزال هدفمند',
          en: 'Confirm patient identity, prior clinical exam, and documented clinical justification for targeted periapical or occlusal imaging',
        },
        sourceRef: 'ada-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-p2',
        text: {
          fa: 'غربالگری وضعیت بارداری، خارج کردن عینک، پروتز متحرک و پیرسینگ‌های تداخل‌کننده و بررسی سیاست محلی شیلدینگ مطابق توصیه معاصر ADA 2024 و مقررات ملی',
          en: 'Screen pregnancy status, remove glasses/removable prostheses/piercings, and apply contemporary ADA (2024) shielding policy consistent with governing local regulations',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-p3',
        text: {
          fa: 'پوشاندن سنسور یا پلیت PSP با کاور بهداشتی بدون پارگی (مطابق رده‌بندی وسیله نیمه‌بحرانی CDC) و کنترل هم‌راستایی هولدر XCP از درون حلقه',
          en: 'Enclose digital sensor/PSP plate in an intact FDA-cleared barrier sheath (CDC semi-critical rule) and sight through XCP ring to confirm centered receptor alignment',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-s1',
        text: {
          fa: 'انتخاب پارامترهای دستگاه طبق IFU سازنده و پروتکل تاییدشده کلینیک (متناسب با ناحیه آناتومیک و جثه کودک/بزرگسال) و استفاده از کالیمیشن مستطیلی',
          en: 'Verify machine preset per manufacturer IFU and validated clinic protocol (anatomical region and pediatric/adult build) with rectangular collimation engaged',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-s2',
        text: {
          fa: 'استقرار سنسور موازی محور طولی دندان در عمق کام یا کف دهان (استفاده از رول پنبه در کام کوتاه/بی‌دندانی یا هولدر سبز روی کلمپ رابردم در اندو) و بستن ملایم بیمار روی بایت‌بلاک',
          en: 'Seat receptor parallel to tooth long axis toward palatal midline/floor of mouth (using cotton rolls or green endo holder over rubber-dam clamp when indicated) and close gently on bite block',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'rad-s3',
        text: {
          fa: 'مماس کردن سیلندر (PID) با حلقه راهنمای XCP (یا تنظیم زاویه اکلوزال در صورت پروجکشن اکلوزال)، اطمینان از عدم نگه داشتن سنسور یا تیوب با دست، و خروج اپراتور به پشت حفاظ یا فاصله ≥۲ متر در زاویه ۹۰°–۱۳۵°',
          en: 'Align PID flush with XCP ring (or occlusal plane angle for occlusal view), ensure zero hand-holding of sensor/tubehead, and step behind barrier or ≥2 m at 90°–135° before exposure',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-s4',
        text: {
          fa: 'ارزیابی کیفیت تشخیصی تصویر (دیده شدن اپکس + استخوان پریاپیکال، عدم تکرار صرفاً برای زیبایی تصویر)، سپس خارج‌سازی تمیز کاور و ضدعفونی سنسور/اتوکلاو هولدر و ثبت گزارش در پرونده',
          en: 'Assess diagnostic adequacy (apex + periapical bone visible; never repeat solely for cosmetic perfection), remove barrier aseptically, disinfect sensor/autoclave XCP, and document findings',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'radio-pa-sec-assessment',
        title: { fa: 'بخش ۱: تایید هویت، اندیکاسیون بالینی و ملاحظات بیمار', en: 'Section 1: Patient ID, Clinical Justification & Screening' },
        items: [
          {
            id: 'rad-p1',
            text: {
              fa: 'تایید هویت بیمار، معاینه بالینی قبلی و وجود اندیکاسیون مستند برای رادیوگرافی پریاپیکال یا اکلوزال هدفمند',
              en: 'Confirm patient identity, prior clinical exam, and documented clinical justification for targeted periapical or occlusal imaging',
            },
            sourceRef: 'ada-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-p2',
            text: {
              fa: 'غربالگری وضعیت بارداری، خارج کردن عینک، پروتز متحرک و پیرسینگ‌های تداخل‌کننده و بررسی سیاست محلی شیلدینگ مطابق توصیه معاصر ADA 2024 و مقررات ملی',
              en: 'Screen pregnancy status, remove glasses/removable prostheses/piercings, and apply contemporary ADA (2024) shielding policy consistent with governing local regulations',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pa-c1',
            text: {
              fa: 'بررسی جثه بیمار (کودک/بزرگسال)، وجود توروس یا کام کوتاه و انتخاب سایز سنسور متناسب (#۰، #۱ یا #۲) یا پروجکشن اکلوزال در صورت عدم تحمل هولدر',
              en: 'Evaluate patient size (pediatric/adult), tori or shallow palate, and select appropriate sensor size (#0, #1, #2) or occlusal view if XCP is intolerable',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'radio-pa-sec-armamentarium',
        title: { fa: 'بخش ۲: کنترل عفونت، تجهیزات و کالیمیشن', en: 'Section 2: Infection Control, Collimation & Setup' },
        items: [
          {
            id: 'rad-p3',
            text: {
              fa: 'پوشاندن سنسور یا پلیت PSP با کاور بهداشتی بدون پارگی (مطابق رده‌بندی وسیله نیمه‌بحرانی CDC) و کنترل هم‌راستایی هولدر XCP از درون حلقه',
              en: 'Enclose digital sensor/PSP plate in an intact FDA-cleared barrier sheath (CDC semi-critical rule) and sight through XCP ring to confirm centered receptor alignment',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-s1',
            text: {
              fa: 'انتخاب پارامترهای دستگاه طبق IFU سازنده و پروتکل تاییدشده کلینیک (متناسب با ناحیه آناتومیک و جثه کودک/بزرگسال) و استفاده از کالیمیشن مستطیلی',
              en: 'Verify machine preset per manufacturer IFU and validated clinic protocol (anatomical region and pediatric/adult build) with rectangular collimation engaged',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pa-c2',
            text: {
              fa: 'تایید عدم لقی بازوی دستگاه (Tubehead drift) و سلامت فیزیکی کابل سنسور RVG همراه با نصب پد محافظ فومی لبه سنسور',
              en: 'Verify tubehead arm stability without drift, inspect RVG sensor cable integrity, and apply soft foam edge cushions',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'radio-pa-sec-workflow',
        title: { fa: 'بخش ۳: پوزیشن‌دهی، اجرای پرتودهی و حفاظت پرسنل', en: 'Section 3: Positioning, Safe Exposure & Operator Protection' },
        items: [
          {
            id: 'rad-s2',
            text: {
              fa: 'استقرار سنسور موازی محور طولی دندان در عمق کام یا کف دهان (استفاده از رول پنبه در کام کوتاه/بی‌دندانی یا هولدر سبز روی کلمپ رابردم در اندو) و بستن ملایم بیمار روی بایت‌بلاک',
              en: 'Seat receptor parallel to tooth long axis toward palatal midline/floor of mouth (using cotton rolls or green endo holder over rubber-dam clamp when indicated) and close gently on bite block',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-s3',
            text: {
              fa: 'مماس کردن سیلندر (PID) با حلقه راهنمای XCP (یا تنظیم زاویه اکلوزال در صورت پروجکشن اکلوزال)، اطمینان از عدم نگه داشتن سنسور یا تیوب با دست، و خروج اپراتور به پشت حفاظ یا فاصله ≥۲ متر در زاویه ۹۰°–۱۳۵°',
              en: 'Align PID flush with XCP ring (or occlusal plane angle for occlusal view), ensure zero hand-holding of sensor/tubehead, and step behind barrier or ≥2 m at 90°–135° before exposure',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pa-c3',
            text: {
              fa: 'در صورت نیاز به تفکیک کانال‌های چندریشه‌ای یا تعیین موقعیت باکولینگوال، برنامه‌ریزی گرافی دوم با تغییر زاویه افقی (قانون SLOB) تنها در صورت ضرورت تشخیصی',
              en: 'When separating overlapping canals or localizing buccolingual objects, plan a second horizontally shifted view (SLOB rule) strictly when clinically necessary',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'radio-pa-sec-postop',
        title: { fa: 'بخش ۴: ارزیابی محدودیت‌ها، کنترل عفونت پس از کار و مستندسازی', en: 'Section 4: Quality Review, Reprocessing & Documentation' },
        items: [
          {
            id: 'rad-s4',
            text: {
              fa: 'ارزیابی کیفیت تشخیصی تصویر (دیده شدن اپکس + استخوان پریاپیکال، عدم تکرار صرفاً برای زیبایی تصویر)، سپس خارج‌سازی تمیز کاور و ضدعفونی سنسور/اتوکلاو هولدر و ثبت گزارش در پرونده',
              en: 'Assess diagnostic adequacy (apex + periapical bone visible; never repeat solely for cosmetic perfection), remove barrier aseptically, disinfect sensor/autoclave XCP, and document findings',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-pa-c4',
            text: {
              fa: 'تطبیق یافته‌های رادیوگرافیک با معاینه بالینی و آزمون حیات پالپ (گرافی به تنهایی تشخیص قطعی صادر نمی‌کند) و ثبت یافته‌های اتفاقی یا ارجاع به متخصص رادیولوژی/اندو/جراحی در صورت نیاز',
              en: 'Correlate radiographic findings with clinical exam and pulp vitality testing (radiographs alone are non-definitive) and document incidental findings or specialist referral when indicated',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-pa-c5',
            text: {
              fa: 'ثبت شماره دندان (FDI)، تاریخ، علت اندیکاسیون و در صورت تکرار اجتناب‌ناپذیر، ثبت دلیل فنی تکرار در لاگ کنترل کیفیت کلینیک',
              en: 'Record FDI tooth number, date, clinical indication, and technical justification in the QA log if any retake was required',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-pa-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی هندسی تکنیک پارالل در مقایسه با بای‌سکتینگ', en: '1. Geometric Principles: Paralleling vs. Bisecting-Angle Technique' },
        body: {
          fa: 'تکنیک پارالل (Right-Angle) به عنوان روش استاندارد ارجح برای رادیوگرافی پریاپیکال شناخته می‌شود، زیرا گیرنده به کمک هولدر XCP موازی محور طولی دندان قرار گرفته و پرتو مرکزی بر هر دو عمود می‌گردد. در مقابل، تکنیک بای‌سکتینگ (زاویه نیمساز) اگرچه در کام‌های بسیار کوتاه یا غیاب هولدر کاربرد اضطراری دارد، به دلیل قرارگیری مایل سنسور نسبت به تاج، با بزرگ‌نمایی نامتقارن، همپوشانی قله زیگوماتیک روی اپکس مولرهای بالا و خطر بیشتر کوتاه‌شدگی یا کشیدگی همراه است.',
          en: 'The paralleling (right-angle) technique is the standard method for periapical imaging because the receptor is held parallel to the tooth long axis by an XCP holder while the central ray meets both perpendicularly. By contrast, the bisecting-angle method—though an alternative when severe anatomic constraints prevent XCP seating—angles the receptor against the crown, introducing asymmetric distortion, zygomatic superimposition over maxillary molar apices, and higher foreshortening/elongation risk.',
        },
        bullets: [
          {
            fa: 'افزایش فاصله کانونی-شیء در تکنیک پارالل (با استفاده از سیلندر بلند و XCP) لبه‌های ساختارهای ریشه و استخوان پریاپیکال را تیزتر و نزدیک به اندازه واقعی ثبت می‌کند.',
            en: 'A longer source-to-object distance paired with parallel alignment yields sharper apical contours and truer anatomic proportions.',
          },
          {
            fa: 'اصلاح اندودانتیک (هولدر سبز XCP): برای گرفتن گرافی با کلمپ رابردم و فایل داخل کانال، از بایت‌بلاک شیاردار سبز استفاده می‌شود تا بایت‌بلاک روی کلمپ بنشیند و موازی‌سازی حفظ شود.',
            en: 'Endodontic XCP modification (green holder): a slotted bite block accommodates the rubber-dam clamp and endodontic files while preserving parallel geometry.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-pa-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های پریاپیکال، قانون SLOB و رادیوگرافی اکلوزال', en: '2. Periapical Indications, SLOB Rule & Intraoral Occlusal Radiography' },
        body: {
          fa: 'رادیوگرافی پریاپیکال نمای دوبعدی با وضوح فضایی بالا از تاج تا استخوان اطراف اپکس ارائه می‌دهد. هنگامی که نیاز به تعیین موقعیت عمقی (باکال در برابر لینگوال/پالاتال) یا ارزیابی گسترش وسیع‌تر فکی وجود دارد، قانون تغییر زاویه افقی (SLOB: Same Lingual, Opposite Buccal) یا پروجکشن‌های داخل دهانی اکلوزال جایگزین کم‌دوز پیش از فکر کردن به CBCT هستند.',
          en: 'Periapical radiographs provide high-spatial-resolution 2D visualization from crown through periapical bone. When depth localization (buccal vs. lingual/palatal) or broader arch coverage is required, horizontal angulation shift (SLOB rule: Same Lingual, Opposite Buccal) and intraoral occlusal projections offer low-dose options before considering CBCT.',
        },
        bullets: [
          {
            fa: 'اکلوزال توپوگرافیک قدامی ماگزیلا/مندیبل: برای ارزیابی ترومای قدامی، شکستگی ریشه، ضایعات پاتولوژیک وسیع و کودکان خردسال با عدم امکان تحمل XCP.',
            en: 'Topographical maxillary/mandibular occlusal views: assess anterior dentoalveolar trauma, extensive lesions, and pediatric patients unable to hold XCP blocks.',
          },
          {
            fa: 'اکلوزال مقطعی مندیبل (Cross-sectional 90°): روش کلاسیک کم‌دوز برای کشف سنگ مجرای زیرفکی (سیالولیت)، جابجایی قطعات شکستگی باکولینگوال و گسترش کورتیکال.',
            en: 'Mandibular cross-sectional (90°) occlusal view: low-dose projection for floor-of-mouth sialoliths, buccolingual fracture displacement, and cortical expansion.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-rad'],
      },
      {
        id: 'rad-pa-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ذاتی تصویربرداری دوبعدی و کنتراندیکاسیون‌ها', en: '3. Inherent 2D Imaging Limitations & Contraindications' },
        body: {
          fa: 'تمام رادیوگرافی‌های پریاپیکال و اکلوزال یک ساختار سه‌بعدی را روی صفحه دوبعدی فشرده می‌کنند؛ بنابراین همپوشانی کورتکس متراکم فک (به‌ویژه در مولرهای پایین یا زائده زیگوماتیک) می‌تواند تحلیل‌های محدود استخوان اسفنجی را پنهان کند. همچنین رادیوگرافی به تنهایی وضعیت حیاتی پالپ یا فعال‌بودن عفونت را اثبات نمی‌کند.',
          en: 'Periapical and occlusal projections compress 3D anatomy onto a 2D plane; dense cortical bone or zygomatic superimposition can mask early cancellous bone destruction. Radiographs alone cannot verify pulpal vitality or distinguish active infection from healing fibrous scars.',
        },
        bullets: [
          {
            fa: 'تشخیص قطعی پاتولوژی پریاپیکال نیازمند همبستگی با معاینه بالینی، لمس، دق و تست‌های حیات پالپ (سرما/EPT) است.',
            en: 'Definitive periapical diagnosis requires correlation with clinical symptoms, palpation, percussion, and objective pulp sensibility testing.',
          },
          {
            fa: 'جلوگیری از تصویربرداری روتین بدون اندیکاسیون یا تکرار غیرضروری در صورت قابل تشخیص بودن ناحیه هدف.',
            en: 'Avoid unjustified routine periapical surveys or repeat exposures when the clinical question is already answered.',
          },
        ],
        sourceIds: ['ada-rad', 'white-pharoah-rad', 'aae-aaomr-2015-cbct'],
      },
      {
        id: 'rad-pa-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار: کودکان، بارداری و موانع آناتومیک', en: '4. Patient Assessment: Pediatrics, Pregnancy & Anatomic Constraints' },
        body: {
          fa: 'پیش از آماده‌سازی گیرنده، بررسی سن و جثه بیمار، وضعیت بارداری و آناتومی دهان ضروری است. در کودکان به دلیل حساسیت پرتوی بالاتر و طول عمر باقیمانده بیشتر، کاهش میدان پرتو، اندازه سنسور کوچک و تنظیم دوز متناسب الزامی است. در بیماران باردار، تاخیر انداختن رادیوگرافی ضروری مضرتر از دوز ناچیز پرتودهی است، مشروط بر آنکه معاینه بالینی توجیه آن را تایید کند.',
          en: 'Pre-exposure assessment covers age/body size, pregnancy screening, and oral anatomy. Pediatric patients exhibit greater lifetime radiosensitivity and require smaller receptors, strict justification, and pediatric presets. For pregnant patients, essential diagnostic dental radiography is safe and should not be withheld when clinically justified, while purely elective imaging may be scheduled based on clinical judgment.',
        },
        bullets: [
          {
            fa: 'همواره از بیمار بپرسید آیا اخیراً رادیوگرافی در مرکز دیگری انجام شده تا از تکرار تصویربرداری موجود جلوگیری شود.',
            en: 'Always inquire about recent radiographs from other clinics to prevent duplicate radiation exposure.',
          },
        ],
        sourceIds: ['ada-rad', 'ec-rp136-2004', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-pa-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تجهیزات، کالیمیشن مستطیلی و کنترل عفونت سنسور', en: '5. Equipment Setup, Rectangular Collimation & Sensor Infection Control' },
        body: {
          fa: 'کالیمیشن مستطیلی پرتو را به ابعاد گیرنده محدود می‌کند و دوز جذبی بافت‌های غیرهدف سر و گردن را به‌طور چشمگیری نسبت به مخروط گرد کاهش می‌دهد. دستگاه باید بر اساس جدول تکنیک معتبر کلینیک و بروشور سازنده تنظیم شود و از ارائه یا حدس زدن اعداد ثابت kVp، mA یا زمان اکسپوز خارج از IFU دستگاه پرهیز گردد.',
          en: 'Rectangular collimation restricts the primary beam to receptor dimensions, substantially reducing off-target head and neck tissue exposure compared with circular cones. Exposure presets must follow the manufacturer IFU and validated clinic technique chart—never fabricated or guessed kVp, mA, or exposure time numbers.',
        },
        bullets: [
          {
            fa: 'طبق راهنمای CDC (۲۰۰۳/۲۰۱۶)، سنسورهای دیجیتال RVG و صفحات PSP با غشای مخاطی تماس دارند و «وسایل نیمه‌بحرانی» محسوب می‌شوند؛ از آنجا که قابل اتوکلاو نیستند، باید در کاور سد استاندارد قرار گرفته و پس از خروج کاور با ضدعفونی‌کننده سطح متوسط (ثبت‌شده در EPA و سازگار با IFU) پاکسازی شوند.',
            en: 'Per CDC (2003/2016) guidelines, digital sensors and PSP plates are semi-critical devices contacting mucous membranes; because they cannot be heat-sterilized, they require an FDA-cleared barrier sheath followed by cleaning and EPA-registered intermediate-level disinfection compatible with the manufacturer IFU.',
          },
        ],
        sourceIds: ['ncrp-177-2019', 'cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-pa-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان گام‌به‌گام تکنیک پارالل و اکلوزال', en: '6. Step-by-Step Paralleling & Occlusal Workflow' },
        body: {
          fa: 'برای پریاپیکال قدامی از سنسور عمودی با هولدر آبی و در خلفی از سنسور افقی با هولدر زرد استفاده می‌شود. سنسور را به جای چسباندن به سطح پالاتال/لینگوال تاج، به بخش میانی کام یا زیر زبان منتقل کنید تا عمق کافی برای ثبت اپکس فراهم گردد. سپس بیمار به آرامی روی بایت‌بلاک می‌بندد و سیلندر مستقیماً مماس و هم‌محور با حلقه XCP قرار می‌گیرد.',
          en: 'Use vertical receptor orientation with the blue holder for anteriors and horizontal orientation with the yellow holder for posteriors. Seat the receptor away from the crowns toward the palatal midline or deep floor of mouth to capture full apices, have the patient close gently onto the bite block, and flush-align the PID to the XCP ring.',
        },
        bullets: [
          {
            fa: 'در تصویربرداری اکلوزال، صفحه سنسور بزرگ (#۴ یا پروجکشن استاندارد اکلوزال) بین سطوح اکلوزال قرار می‌گیرد و بیمار با فشار ملایم نگه می‌دارد؛ سیلندر مطابق زاویه عمودی و افقی ناحیه هدف تنظیم می‌شود.',
            en: 'For occlusal radiography, place the occlusal receptor flat between occlusal surfaces held gently by the teeth and aim the PID per the prescribed topographical or 90° cross-sectional geometry.',
          },
          {
            fa: 'اپراتور باید حین فشردن شاسی تا پایان بوق صوتی، پشت دیوار محافظ دارای پنجره دید یا حداقل ۲ متر (۶ فوت) دورتر و در زاویه ۹۰° تا ۱۳۵° نسبت به پرتو اولیه بایستد.',
            en: 'While continuously depressing the exposure switch, the operator must stand behind a shielded barrier with patient sightline or ≥2 m (6 ft) away at 90°–135° to the primary beam.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ncrp-177-2019'],
      },
      {
        id: 'rad-pa-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت تشخیصی بدون وسواس زیبایی‌شناختی', en: '7. Diagnostic Quality Control Without Cosmetic Retakes' },
        body: {
          fa: 'معیار قبولی رادیوگرافی پریاپیکال پاسخگویی به سوال بالینی است (رویت کامل تاج تا اپکس ریشه و حداقل ۲ تا ۳ میلی‌متر استخوان پریاپیکال با کنتراست و وضوح قابل قبول). اگر خطای جزئی حاشیه‌ای یا چرخش خفیف در ناحیه غیرمرتبط با هدف رخ داده اما ناحیه تشخیصی کاملاً خواناست، تکرار گرافی صرفاً برای به دست آوردن تصویر «زیبا» یا بدون هیچ Cone-cut حاشیه‌ای خلاف اصل ALARA است.',
          en: 'Acceptance relies on answering the clinical question (complete target tooth from crown to apex plus ≥2–3 mm periapical bone with readable contrast). Minor cosmetic imperfections or small non-diagnostic peripheral cone-cuts do NOT justify re-exposing the patient solely for an aesthetically flawless film.',
        },
        bullets: [
          {
            fa: 'پیش از آزادی بیمار، برچسب سمت چپ/راست، جهت صحیح تصویر در نرم‌افزار و شماره دندان FDI را بازبینی کنید.',
            en: 'Verify correct digital orientation (no accidental mirror flip) and FDI tooth labeling before closing the study.',
          },
        ],
        sourceIds: ['iaea-rpop-dental', 'ada-radiation-safety-2024', 'white-pharoah-rad'],
      },
      {
        id: 'rad-pa-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج پوزیشن و حفاظت پرتوی', en: '8. Common Positioning & Radiation-Safety Pitfalls' },
        body: {
          fa: 'شایع‌ترین خطاهای بالینی شامل نشاندن کم‌عمق سنسور کنار تاج در کام کوتاه (بریدگی اپکس)، عدم هم‌محوری مخروط مستطیلی با حلقه XCP (ایجاد Cone-cut وسیع)، خم کردن سنسور یا پلیت PSP، و درخواست تکرار بدون اصلاح خطای اولیه است.',
          en: 'The most frequent chairside errors include placing the receptor too close to crowns in shallow vaults (truncating apices), rotational mismatch between a rectangular PID and XCP ring (cone-cut), bending sensors/PSPs, and repeating exposure without diagnosing the initial fault.',
        },
        bullets: [
          {
            fa: 'چسباندن نوارهای کاور پاره‌شده یا غوطه‌ور کردن سنسور RVG در مایع ضدعفونی‌کننده که باعث خرابی الکترونیکی یا انتقال آلودگی می‌شود.',
            en: 'Using torn barrier sheaths or immersing wired RVG sensors in liquid sterilants, risking electronic failure or cross-contamination.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'cdc-infection', 'chiu-2008-psp'],
      },
      {
        id: 'rad-pa-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی فوری پیش از تکرار اجتناب‌ناپذیر', en: '9. Targeted Troubleshooting Before Any Essential Retake' },
        body: {
          fa: 'اگر بخش هدف غیرقابل تفسیر است و تکرار واقعاً ضروری می‌باشد، ابتدا علت هندسی یا سنسوری را شناسایی و اصلاح کنید: برای بریدگی اپکس، بایت‌بلاک را با رول پنبه تثبیت کرده و سنسور را عمیق‌تر در وسط کام یا کف دهان بنشانید؛ برای Cone-cut مستطیلی، هم چرخش و هم مرکز بودن PID روی حلقه XCP را اصلاح نمایید.',
          en: 'Only when the target region is non-diagnostic should a repeat be taken, and only after correcting the exact error: for truncated apices, seat the receptor deeper toward midline palate/floor with cotton-roll stabilization; for rectangular cone-cut, align both rotation and centering flush on the XCP ring.',
        },
        bullets: [
          {
            fa: 'در صورت تحریک شدید گگ حین جایگذاری مولر، پیش از ورود سنسور، بیمار را به تنفس آرام بینی راهنمایی کرده و ابتدا گرافی قدامی یا بایت‌وینگ را بگیرید یا از نمای اکلوزال جایگزین بهره ببرید.',
            en: 'For severe posterior gagging, coach slow nasal breathing, acquire anterior views first, or substitute an occlusal view rather than fighting repeated retakes.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-pa-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. توصیه‌های به‌روز حفاظت پرتوی (ADA 2024 / AAOMR 2023 / ADA-AAOMR 2026) و حدود تفسیر', en: '10. Contemporary Radiation Shielding (ADA 2024 / AAOMR 2023 / ADA-AAOMR 2026) & Referral Boundaries' },
        body: {
          fa: 'بر پایه اجماع سال ۲۰۲۳ AAOMR، توصیه رسمی ADA (۲۰۲۴) و راهنمای بالینی ADA/AAOMR (۲۰۲۶)، استفاده روتین از پیش‌بند سربی شکمی/لگنی و طوق تیروئید در تصویربرداری‌های دندانی مدرن به دلیل دوز بسیار پایین، منشأ درونی پرتوهای پراکنده و خطر تداخل شیلد با پرتو اولیه (که موجب آرتیفکت و تکرار گرافی می‌شود) توصیه نمی‌شود و تمرکز اصلی بر انتخاب فردی‌شده بیمار و کالیمیشن مستطیلی است؛ با این حال، در حوزه‌هایی که قوانین و مقررات محلی/ملی همچنان نصب پیش‌بند یا طوق را الزامی می‌دانند، تبعیت از قانون الزامی جاری اولویت دارد.',
          en: 'Per the AAOMR (2023), ADA (2024), and ADA/AAOMR (2026) clinical practice recommendations, routine patient lead abdominal aprons and thyroid collars are recommended to be discontinued across modern dentomaxillofacial radiography in favor of individualized patient selection and rectangular collimation because primary doses are minimal, scatter arises predominantly internally, and external shields risk beam interference and retakes; however, clinicians must comply with any overriding national, state, or institutional regulations where shielding remains legally mandated.',
        },
        bullets: [
          {
            fa: 'هیچ عضو تیم درمان هرگز نباید سنسور را با دست در دهان بیمار یا تیوب دستگاه را حین پرتودهی نگه دارد.',
            en: 'Dental staff must never hand-hold an intraoral receptor in the mouth or stabilize the X-ray tubehead during exposure.',
          },
          {
            fa: 'هر یافته غیرعادی اتفاقی در پریاپیکال یا اکلوزال (مانند کلسیفیکاسیون مشکوک یا ضایعه استخوانی با حدود نامشخص) به عنوان یافته نیازمند بررسی تکمیلی/ارجاع به متخصص رادیولوژی یا جراحی فک و صورت ثبت می‌شود و تشخیص نهایی بدون ارزیابی جامع صادر نمی‌گردد.',
            en: 'Any unusual incidental radiopacity or ill-defined osseous finding must be documented for specialist OMFR/oral surgery evaluation rather than treated as a definitive chairside diagnosis.',
          },
        ],
        sourceIds: ['ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ada-aaomr-2026-selection', 'ncrp-177-2019'],
      },
      {
        id: 'rad-pa-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی، نگهداری تصویر و لاگ کنترل کیفیت', en: '11. Chart Documentation, Archiving & Retake QA Audit' },
        body: {
          fa: 'هر رادیوگرافی باید همراه با اندیکاسیون بالینی، تاریخ، شماره دندان (FDI) و گزارش تفسیر مکتوب در پرونده ذخیره شود. در کلینیک‌ها، ثبت موارد تکرار گرافی و علل آن (Rejection/Retake log) ابزار اصلی بهبود کیفیت و پایش عملی ALARA است.',
          en: 'Archive each radiograph with clinical justification, date, FDI tooth notation, and a written radiographic interpretation note in the chart. Logging rejected exposures and root causes supports clinic ALARA quality assurance.',
        },
        bullets: [
          {
            fa: 'برچسب‌گذاری کامل یافته‌های طبیعی، تغییرات پریاپیکال، تطابق با آزمون حیات پالپ و نیاز به پیگیری یا ارجاع در گزارش پرونده.',
            en: 'Record normal landmarks, periapical status, correlation with pulp testing, and any follow-up or specialist referral plan.',
          },
        ],
        sourceIds: ['ec-rp172-2012', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'ثبت کامل تاج، اپکس و حداقل ۲ تا ۳ میلی‌متر استخوان پریاپیکال با تداوم قابل ردیابی لامینا دورا و فضای PDL بدون همپوشانی یا اعوجاج مخل تشخیص', en: 'Capture full crown, root apex, and ≥2–3 mm periapical bone with traceable lamina dura and PDL without diagnostically disabling distortion' },
      { fa: 'پرهیز قطعی از تکرار تصویربرداری صرفاً به دلیل نقص جزئی زیبایی حاشیه‌ای در صورت پاسخگویی تصویر فعلی به سوال بالینی', en: 'Never repeat an exposure solely for cosmetic margin perfection when the diagnostic clinical question is already resolved' },
    ],
    troubleshooting: [
      { fa: 'برش اپکس یا Cone-cut: استقرار عمیق‌تر سنسور به سمت میانه کام/کف دهان با تثبیت پنبه‌رول و هم‌راستایی چرخشی و مرکزی سیلندر مستطیلی روی حلقه XCP پیش از تکرار ضروری', en: 'Truncated apex or cone-cut: seat receptor deeper toward midline palate/floor with cotton-roll support and match rectangular PID rotation/centering to XCP ring before any essential retake' },
    ],
    documentation: [
      { fa: 'ذخیره دیجیتال تصویر با شناسه صحیح دندان (FDI)، تاریخ، علت تجویز بالینی و یادداشت تفسیری منطبق با آزمون بالینی', en: 'Archive image with accurate FDI notation, date, clinical justification, and clinical-radiographic interpretation note' },
    ],
    safetyNotes: [
      {
        fa: 'اپراتور حین اکسپوز باید پشت حفاظ سربی دارای پنجره دید یا حداقل ۲ متر (۶ فوت) دورتر با زاویه ۹۰° تا ۱۳۵° نسبت به پرتو اولیه بایستد و هرگز سنسور یا تیوب را با دست نگه ندارد.',
        en: 'Operator must stand behind a protective barrier or ≥2 m (6 ft) away at 90°–135° to the primary beam and never hold the sensor or tubehead.',
      },
      {
        fa: 'مطابق ADA (۲۰۲۴) و AAOMR (۲۰۲۳)، پیش‌بند سربی و طوق تیروئید روتین با تجهیزات مدرن توصیه نمی‌شوند مگر اینکه قوانین محلی/ملی کلینیک آن را الزامی کرده باشند.',
        en: 'Per ADA (2024) and AAOMR (2023), routine lead aprons and thyroid collars are discontinued with modern optimized equipment unless mandated by overriding local regulations.',
      },
    ],
    commonMistakes: [
      {
        fa: 'چسباندن سنسور به سطح پالاتال/لینگوال تاج در کام کوتاه یا تکرار گرافی بدون تشخیص علت خطای قبلی.',
        en: 'Pressing the receptor tightly against palatal/lingual crowns in shallow vaults or repeating an image without diagnosing the geometric error.',
      },
    ],
    sourceIds: ['white-pharoah-rad', 'ada-rad', 'ada-aaomr-2026-selection', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ncrp-177-2019', 'cdc-infection', 'cdc-2003', 'ec-rp136-2004', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['periapical', 'occlusal', 'xcp', 'paralleling', 'slob', 'پریاپیکال', 'اکلوزال'],
  }),

  // =========================================================================
  // 2. rad-bitewing (procedure) — Bitewing Radiography & Caries/Crestal Assessment
  // =========================================================================
  buildGuide({
    id: 'rad-bitewing',
    specialtyId: 'radiology',
    subcategoryId: 'rad-bitewing',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'رادیوگرافی بایت‌وینگ (افقی و عمودی)',
      en: 'Bitewing Radiography (Horizontal & Vertical)',
    },
    englishTerminology: 'Interproximal Caries & Alveolar Crest Bitewing Imaging',
    summary: {
      fa: 'پروتکل بالینی بایت‌وینگ افقی و عمودی شامل معیارهای انتخاب مبتنی بر خطر پوسیدگی و پریودنتال (نه فاصله تقویمی ثابت)، زاویه‌گذاری +۱۰° عمودی و هم‌ترازی افقی کانتکت‌ها، محدودیت‌های تشخیصی در پوسیدگی اولیه و خطاهای سوختگی سرویکال، و کنترل عفونت سنسور.',
      en: 'Clinical bitewing protocol covering risk-based caries/periodontal selection (rejecting automatic calendar intervals), +10° vertical and horizontal contact alignment, diagnostic limits (incipient caries and cervical burnout), and semi-critical sensor infection control.',
    },
    description: {
      fa: 'تصویربرداری بایت‌وینگ جهت کشف پوسیدگی‌های پروگزیمال، ارزیابی تطابق ترمیم‌ها و بررسی کرست استخوان آلوئولار در بایت‌وینگ افقی و عمودی همراه با تفکیک محدودیت‌های تصویر دوبعدی.',
      en: 'Horizontal and vertical bitewing radiography for proximal caries detection, restorative margin assessment, and crestal alveolar bone evaluation with explicit 2D interpretive boundaries.',
    },
    purpose: {
      fa: 'دستیابی به تصویر واضح تاج‌های بالا و پایین و کرست استخوان آلوئولار با کانتکت‌های پروگزیمال باز و بدون نیاز به پرتودهی غیرضروری یا روتین.',
      en: 'Capture crisp maxillary and mandibular crowns and alveolar crests with open interproximal contacts while strictly avoiding unjustified routine intervals.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'Scan',
    indications: [
      {
        fa: 'بررسی سطوح تماس بین‌دندانی بسته از نظر پوسیدگی (بر اساس معاینه بالینی و ارزیابی ریسک پوسیدگی بیمار)، بررسی اورهنگ یا پوسیدگی ثانویه زیر ترمیم‌ها و ارزیابی ارتفاع کرست استخوان آلوئولار.',
        en: 'Evaluating visually inaccessible closed proximal contacts for caries based on clinical risk assessment, checking restorative overhangs/secondary caries, and assessing crestal alveolar bone height.',
      },
      {
        fa: 'بایت‌وینگ عمودی (Vertical bitewing): در بیماران مبتلا به تحلیل استخوان پریودنتال متوسط تا شدید که بایت‌وینگ افقی کرست آلوئولار باقیمانده را ثبت نمی‌کند.',
        en: 'Vertical bitewing: indicated in moderate-to-severe periodontitis when horizontal orientation fails to capture receded alveolar bone crests.',
      },
    ],
    contraindications: [
      {
        fa: 'بایت‌وینگ‌های روتین یا دوره‌ای با بازه تقویمی ثابت (مثلاً هر ۶ یا ۱۲ ماه به‌طور خودکار) بدون معاینه بالینی و ارزیابی فردی خطر پوسیدگی یا بیماری پریودنتال.',
        en: 'Automatic or calendar-driven routine bitewings (e.g., blanket 6- or 12-month intervals) without clinical exam and individualized caries/periodontal risk assessment.',
      },
      {
        fa: 'مواردی که تماس بین‌دندانی کاملاً باز بوده و با دید مستقیم بالینی بررسی می‌شود، یا نیاز به مشاهده اپکس ریشه وجود دارد (اندیکاسیون گرافی پریاپیکال).',
        en: 'Open interproximal spaces directly inspectable clinically, or clinical questions requiring root-apex visualization (periapical radiograph indicated instead).',
      },
    ],
    patientFactors: [
      {
        fa: 'انتخاب سایز گیرنده در کودکان و نوجوانان: سنسور سایز ۰ برای دندان‌های شیری و سایز ۱ در دندانی مختلط جهت جلوگیری از تاخوردگی زبان/کام و کاهش ناراحتی.',
        en: 'Pediatric sizing: select #0 receptor in primary dentition and #1 in mixed dentition to reduce gagging, soft-tissue impingement, and horizontal overlap.',
      },
      {
        fa: 'در صورت سابقه تحلیل پریودنتال، بایت‌وینگ عمودی انتخاب می‌شود؛ در بیماران دچار رفلکس گگ یا توروس لینگوال بزرگ، استقرار سنسور با فاصله از سطح زبانی دندان و قرارگیری در شیار میانی زبان انجام گیرد.',
        en: 'Choose vertical orientation for periodontal bone loss; in strong gag reflex or large lingual tori, position receptor away from lingual surfaces toward the tongue midline.',
      },
    ],
    requiredInstruments: [
      { fa: 'هولدر استاندارد بایت‌وینگ (قرمز) یا تب استریل/یک‌بارمصرف بایت‌وینگ عمودی', en: 'Red bitewing XCP aiming assembly or vertical bitewing holder/tab' },
      { fa: 'سنسور دیجیتال RVG یا پلیت PSP (سایز ۲ بزرگسال؛ سایز ۰ یا ۱ کودک)', en: 'Digital RVG sensor or PSP plate (#2 adult; #0/#1 pediatric)' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'کاور سد بهداشتی استاندارد تاییدشده (FDA-cleared barrier) و پد نرم لبه سنسور', en: 'FDA-cleared single-use barrier sheath & soft foam sensor cushions' },
      { fa: 'دستمال ضدعفونی‌کننده سطح متوسط سازگار با IFU سنسور و پنبه‌رول در نواحی بی‌دندانی آنتاگونیست', en: 'IFU-compatible EPA intermediate-level disinfectant wipes & cotton rolls when opposing teeth are missing' },
    ],
    equipmentPreparation: [
      {
        fa: 'نصب کالیماتور مستطیلی، تنظیم اولیه زاویه عمودی تیوب در حدود +۱۰ درجه و انتخاب مد دوز بایت‌وینگ متناسب با جثه بیمار از روی پنل طبق بروشور سازنده (IFU) و پروتکل تاییدشده کلینیک.',
        en: 'Attach rectangular collimator, verify +10° vertical reference on tubehead scale, and select patient-size bitewing preset per manufacturer IFU and validated clinic protocol.',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-bw-p1',
        text: {
          fa: 'تایید ضرورت بالینی بایت‌وینگ بر اساس معاینه دهان و سطح ریسک پوسیدگی/پریودنتال بیمار (پرهیز از تجویز خودکار تقویمی) و غربالگری بارداری',
          en: 'Confirm bitewing necessity from clinical exam and individual caries/periodontal risk (no automatic calendar intervals) and screen pregnancy status',
        },
        sourceRef: 'ada-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-bw-p2',
        text: {
          fa: 'انتخاب جهت افقی یا عمودی و سایز متناسب سنسور (#۰/#۱/#۲)، پوشاندن با کاور سد بهداشتی بدون نشت، و کنترل مرکزیت حلقه قرمز بایت‌وینگ',
          en: 'Select horizontal vs. vertical orientation and #0/#1/#2 size, apply intact FDA-cleared barrier sheath, and verify red bitewing ring centering',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-bw-s1',
        text: {
          fa: 'انتخاب دوز دستگاه طبق IFU سازنده و پروتکل محلی تاییدشده با کالیمیشن مستطیلی، و تنظیم صفحه اکلوزال بیمار موازی سطح افق',
          en: 'Set machine preset per manufacturer IFU and validated clinic chart with rectangular collimation, and position occlusal plane parallel to the floor',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-bw-s2',
        text: {
          fa: 'قرارگیری سنسور در شیار زبانی با فاصله راحت از زبان و بستن محکم و کامل دندان‌های بیمار روی بایت‌بلاک در حداکثر اکلوژن (استفاده از پنبه‌رول در نواحی بی‌دندانی)',
          en: 'Position receptor comfortable lingual distance from tongue and have patient bite firmly onto bitewing tab in maximum intercuspation (use cotton roll if opposing tooth missing)',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-bw-s3',
        text: {
          fa: 'تنظیم زاویه افقی پرتو دقیقاً موازی با فضاهای تماس بین‌دندانی هدف (تفکیک پرمولر و مولر در صورت تغییر قوس)، زاویه عمودی +۱۰ درجه، مماس کردن PID و خروج اپراتور به پشت حفاظ',
          en: 'Direct horizontal ray parallel through target proximal embrasures (splitting premolar/molar views if arch curves), set +10° vertical, flush PID to ring, and expose from behind barrier',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-bw-s4',
        text: {
          fa: 'ارزیابی باز بودن کانتکت‌های هدف و رویت کرست استخوان دو فک (بدون تکرار صرفاً برای همپوشانی جزئی غیرتشخیصی)، خارج‌سازی کاور و ضدعفونی سنسور و ثبت یافته‌ها',
          en: 'Verify open target contacts and visible bone crests (do not repeat solely for aesthetic perfection if diagnostic question is met), disinfect sensor aseptically, and chart findings',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    checklistSections: [
      {
        id: 'rad-bw-sec-assessment',
        title: { fa: 'بخش ۱: ارزیابی خطر، اندیکاسیون و انتخاب نوع بایت‌وینگ', en: 'Section 1: Risk Assessment, Justification & Orientation Selection' },
        items: [
          {
            id: 'rad-bw-p1',
            text: {
              fa: 'تایید ضرورت بالینی بایت‌وینگ بر اساس معاینه دهان و سطح ریسک پوسیدگی/پریودنتال بیمار (پرهیز از تجویز خودکار تقویمی) و غربالگری بارداری',
              en: 'Confirm bitewing necessity from clinical exam and individual caries/periodontal risk (no automatic calendar intervals) and screen pregnancy status',
            },
            sourceRef: 'ada-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-c1',
            text: {
              fa: 'انتخاب بایت‌وینگ عمودی در بیماران با تحلیل استخوان متوسط تا شدید یا پرمولر/مولر مجزا در صورت خمیدگی شدید قوس',
              en: 'Choose vertical bitewing for moderate-to-severe periodontal bone loss or separate premolar/molar views when arch curvature is marked',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-bw-c2',
            text: {
              fa: 'اطلاع به بیمار از سیاست شیلدینگ معاصر (ADA 2024) در کنار رعایت مقررات الزامی محلی کلینیک و خارج کردن پروتز متحرک پیش از اکسپوز',
              en: 'Follow contemporary ADA (2024) shielding policy consistent with local regulations and remove any removable dental prostheses prior to exposure',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-bw-sec-armamentarium',
        title: { fa: 'بخش ۲: کنترل عفونت، انتخاب سایز و آماده‌سازی دستگاه', en: 'Section 2: Infection Control, Receptor Sizing & Machine Setup' },
        items: [
          {
            id: 'rad-bw-p2',
            text: {
              fa: 'انتخاب جهت افقی یا عمودی و سایز متناسب سنسور (#۰/#۱/#۲)، پوشاندن با کاور سد بهداشتی بدون نشت، و کنترل مرکزیت حلقه قرمز بایت‌وینگ',
              en: 'Select horizontal vs. vertical orientation and #0/#1/#2 size, apply intact FDA-cleared barrier sheath, and verify red bitewing ring centering',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-s1',
            text: {
              fa: 'انتخاب دوز دستگاه طبق IFU سازنده و پروتکل محلی تاییدشده با کالیمیشن مستطیلی، و تنظیم صفحه اکلوزال بیمار موازی سطح افق',
              en: 'Set machine preset per manufacturer IFU and validated clinic chart with rectangular collimation, and position occlusal plane parallel to the floor',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-c3',
            text: {
              fa: 'مسیردهی صحیح سیم سنسور RVG به سمت بیرون گوشه دهان جهت جلوگیری از کشیدگی و کج شدن هولدر حین بستن دندان‌ها',
              en: 'Route RVG sensor cable cleanly out the labial commissure to prevent cable drag from tilting the bitewing holder during closure',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-bw-sec-workflow',
        title: { fa: 'بخش ۳: هم‌ترازی کانتکت‌های پروگزیمال و اکسپوز ایمن', en: 'Section 3: Proximal Contact Alignment & Safe Exposure' },
        items: [
          {
            id: 'rad-bw-s2',
            text: {
              fa: 'قرارگیری سنسور در شیار زبانی با فاصله راحت از زبان و بستن محکم و کامل دندان‌های بیمار روی بایت‌بلاک در حداکثر اکلوژن (استفاده از پنبه‌رول در نواحی بی‌دندانی)',
              en: 'Position receptor comfortable lingual distance from tongue and have patient bite firmly onto bitewing tab in maximum intercuspation (use cotton roll if opposing tooth missing)',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-s3',
            text: {
              fa: 'تنظیم زاویه افقی پرتو دقیقاً موازی با فضاهای تماس بین‌دندانی هدف (تفکیک پرمولر و مولر در صورت تغییر قوس)، زاویه عمودی +۱۰ درجه، مماس کردن PID و خروج اپراتور به پشت حفاظ',
              en: 'Direct horizontal ray parallel through target proximal embrasures (splitting premolar/molar views if arch curves), set +10° vertical, flush PID to ring, and expose from behind barrier',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-c4',
            text: {
              fa: 'تایید قرارگیری لبه قدامی سنسور در سطح دیستال کانین هنگام ثبت سری پرمولر جهت از دست نرفتن سطح مزیال پرمولر اول',
              en: 'Confirm anterior receptor edge reaches the canine distal on premolar views so the mesial surface of the first premolar is captured',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-bw-sec-postop',
        title: { fa: 'بخش ۴: کنترل محدودیت‌های تفسیری، بهداشت و مستندسازی', en: 'Section 4: Interpretive Limits, Disinfection & Documentation' },
        items: [
          {
            id: 'rad-bw-s4',
            text: {
              fa: 'ارزیابی باز بودن کانتکت‌های هدف و رویت کرست استخوان دو فک (بدون تکرار صرفاً برای همپوشانی جزئی غیرتشخیصی)، خارج‌سازی کاور و ضدعفونی سنسور و ثبت یافته‌ها',
              en: 'Verify open target contacts and visible bone crests (do not repeat solely for aesthetic perfection if diagnostic question is met), disinfect sensor aseptically, and chart findings',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-bw-c5',
            text: {
              fa: 'تمایز دادن «سوختگی سرویکال» (Cervical burnout) و خطای نوری Mach band از پوسیدگی ریشه یا زیرترمیم با تطبیق معاینه لمسی/بصری کلینیکی',
              en: 'Differentiate cervical burnout and Mach band optical illusions from true root or recurrent caries through clinical tactile/visual correlation',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-bw-c6',
            text: {
              fa: 'ثبت عمق رادیوگرافیک ضایعات پروگزیمال (محدود به مینا در برابر گسترش به عاج)، وضعیت کرست استخوان، تطابق ترمیم‌ها و هر یافته غیرمعمول در پرونده',
              en: 'Document radiographic caries depth (enamel vs. dentin), crestal bone levels, restorative overhangs/margins, and any incidental findings in the clinical record',
            },
            sourceRef: 'ada-rad',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-bw-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی بایت‌وینگ افقی و عمودی و معیارهای انتخاب بیمار', en: '1. Horizontal/Vertical Bitewing Principles & Risk-Based Selection' },
        body: {
          fa: 'رادیوگرافی بایت‌وینگ دقیق‌ترین تصویربرداری غربالگری تکمیلی برای کشف پوسیدگی‌های بین‌دندانی و ارزیابی ارتفاع کرست استخوان آلوئولار به شمار می‌رود. مطابق راهنمای ADA/FDA (۲۰۱۲)، به‌روزرسانی ایمنی پرتوی ADA (۲۰۲۴) و رهنمود بالینی ADA/AAOMR (۲۰۲۶)، فاصله تکرار بایت‌وینگ هرگز نباید به‌صورت تقویمی و یکسان برای همه بیماران تعیین شود، بلکه مستقیماً از سطح ریسک پوسیدگی، سابقه ترمیمی، سن و وضعیت پریودنتال استخراج می‌گردد.',
          en: 'Bitewing radiography is the primary radiographic adjunct for detecting hidden interproximal caries and assessing crestal bone height. Per ADA/FDA (2012) selection guidelines, the ADA (2024) safety update, and the ADA/AAOMR (2026) diagnostic imaging guideline, recall bitewing intervals must never follow automatic calendar schedules; they must be individualized from clinical exam, caries risk, restorative history, age, and periodontal status.',
        },
        bullets: [
          {
            fa: 'بایت‌وینگ افقی برای اکثر بیماران با سلامت یا تحلیل خفیف استخوان؛ بایت‌وینگ عمودی در بیماران پریودنتال با تحلیل استخوان بیش از ۲ تا ۳ میلی‌متر از CEJ.',
            en: 'Use horizontal bitewings for routine caries/crest checks and vertical bitewings when periodontal bone loss exceeds horizontal receptor height.',
          },
        ],
        sourceIds: ['ada-rad', 'ada-aaomr-2026-selection', 'ada-radiation-safety-2024', 'white-pharoah-rad'],
      },
      {
        id: 'rad-bw-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های بالینی بایت‌وینگ', en: '2. Clinical Indications for Bitewing Imaging' },
        body: {
          fa: 'بایت‌وینگ زمانی تجویز می‌شود که تماس‌های بین‌دندانی خلفی اجازه دید مستقیم نمی‌دهند و احتمال پوسیدگی پروگزیمال یا ثانویه وجود دارد، یا برای پایش تاج‌های ترمیمی و ارتفاع استخوان بین‌دندانی نیاز به ثبت کورتکس کرستال دو فک است.',
          en: 'Bitewings are indicated when closed posterior contacts prevent direct caries inspection, when restoration overhang/margin fit must be evaluated, or when crestal alveolar bone height requires assessment across both arches.',
        },
        bullets: [
          {
            fa: 'در قوس‌های دارای انحنای بارز یا تغییر محور بین پرمولرها و مولرها، ثبت دو بایت‌وینگ جداگانه (پرمولر و مولر) با زاویه افقی اختصاصی از همپوشانی کانتکت‌ها جلوگیری می‌کند.',
            en: 'When premolar and molar contact angles diverge along a curved arch, separate premolar and molar projections prevent horizontal overlap.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-rad'],
      },
      {
        id: 'rad-bw-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های تشخیصی بایت‌وینگ و خطای تکیه صرف بر گرافی', en: '3. Diagnostic Limitations & Avoiding Radiology-Only Diagnosis' },
        body: {
          fa: 'رادیوگرافی بایت‌وینگ عمق واقعی دمینرالیزاسیون پوسیدگی را دست‌کم می‌گیرد؛ ضایعات اولیه مینایی ممکن است تا پیش از اتلاف قابل‌توجه مواد معدنی دیده نشوند و همچنین وجود کاویتاسیون سطحی در برابر ضایعه غیرحفره‌دار را نمی‌توان تنها از روی بایت‌وینگ تعیین کرد. علاوه بر این، پوسیدگی اکلوزال اولیه با همپوشانی کاسپ‌های باکال و لینگوال به خوبی دیده نمی‌شود.',
          en: 'Bitewing radiographs consistently underestimate the true histological depth of demineralization: early enamel lesions may remain invisible until substantial mineral loss occurs, and surface cavitation cannot be distinguished reliably from non-cavitated lesions by radiography alone. Occlusal caries is also masked by buccal/lingual enamel superimposition.',
        },
        bullets: [
          {
            fa: 'سوختگی سرویکال (Cervical burnout): رادیولوسنسی مثلثی در ناحیه گردن دندان بین CEJ و کرست استخوان که می‌تواند پوسیدگی ریشه را تقلید کند و بدون لمس کلینیکی نباید به عنوان پوسیدگی درمان شود.',
            en: 'Cervical burnout: radiolucent wedge-shaped shadow between CEJ and bone crest caused by lower tissue attenuation; verify clinically before restoring.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-rad'],
      },
      {
        id: 'rad-bw-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ملاحظات کودکان، قوس کوچک و شرایط پریودنتال', en: '4. Pediatric, Small-Arch & Periodontal Patient Factors' },
        body: {
          fa: 'انتخاب سنسور بیش‌ازحد بزرگ در کودکان یا بیماران با دهان کوچک باعث فشار دردناک به کف دهان، باز شدن ناخواسته دندان‌ها روی تب و کج شدن سنسور می‌شود. استفاده از سایز ۰ یا ۱ در کودکان با پوشش فومی لبه و تنظیم مد دوز کودک، هم راحتی و هم ارزش تشخیصی را افزایش می‌دهد.',
          en: 'Oversized adult sensors in children or narrow arches trigger painful floor-of-mouth impingement, incomplete biting, and tilted receptors. Choosing #0 or #1 sensors with foam cushions and pediatric machine presets improves both comfort and diagnostic clarity.',
        },
        bullets: [
          {
            fa: 'در بیماران بی‌دندان در یک سمت یا با نبود آنتاگونیست خلفی، قرار دادن پنبه‌رول در فضای بی‌دندانی مانع از کج شدن تب بایت‌وینگ به سمت قوس بی‌دندان می‌شود.',
            en: 'Place a cotton roll in edentulous opposing spaces so the bitewing tab stays horizontal rather than tipping when the patient closes.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ec-rp136-2004'],
      },
      {
        id: 'rad-bw-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سنسور، کالیمیشن و پیشگیری از عفونت', en: '5. Receptor Setup, Collimation & Infection Prevention' },
        body: {
          fa: 'پیش از ورود هولدر به دهان، از سلامت کامل کاور بهداشتی و قفل شدن محکم سنسور در گیره بایت‌وینگ اطمینان حاصل کنید. پرتودهی باید با کالیمیشن مستطیلی هم‌ابعاد با سنسور و بر اساس دوز پیشنهادی سازنده و پروتکل محلی کلینیک انجام شود (بدون تجویز مقادیر ثابت kVp یا میلی‌ثانیه).',
          en: 'Confirm intact FDA-cleared barrier coverage and snug sensor locking inside the bitewing holder before oral insertion. Acquire views using rectangular collimation and clinic-validated manufacturer exposure presets without inventing numeric kVp/mA values.',
        },
        bullets: [
          {
            fa: 'پس از اکسپوز، کاور با احتیاط بدون لمس سطح تمیز سنسور خارج شده و بدنه و کابل سنسور با دستمال ضدعفونی‌کننده سطح متوسط سازگار با IFU پاک می‌شود.',
            en: 'Remove barriers carefully without contaminating the sensor housing, then wipe sensor and cable with an IFU-compatible EPA intermediate-level disinfectant.',
          },
        ],
        sourceIds: ['cdc-infection', 'ncrp-177-2019', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-bw-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. زوایای عمودی (+۱۰°) و افقی در تکنیک بایت‌وینگ', en: '6. Vertical (+10°) and Horizontal Beam Geometry' },
        body: {
          fa: 'صفحه اکلوزال بیمار را موازی با کف اتاق تنظیم کنید. سنسور را دور از سطح زبانی تاج‌ها قرار دهید تا حین بستن دندان‌ها به کام یا لثه فشار نیاورد. زاویه عمودی +۱۰ درجه (به سمت پایین) انحنای کامی دندان‌های بالا را جبران کرده و تاج‌های هر دو فک را به‌طور متوازن در تصویر می‌آورد.',
          en: 'Position the patient occlusal plane parallel to the floor. Seat the receptor slightly medial to the lingual crowns so closure does not impinge on palatal or lingual gingiva. A +10° downward vertical angulation compensates for maxillary palatal crown inclination and balances both arches.',
        },
        bullets: [
          {
            fa: 'هم‌ترازی افقی پرتو مرکزی باید عمود بر انحنای استخوان فک و دقیقاً موازی با سطوح تماس بین‌دندانی باشد تا میناهای مجاور روی هم نیفتند.',
            en: 'Direct the horizontal central ray perpendicular to the buccal curvature and parallel to target interproximal contacts for crisp open embrasures.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-bw-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت تصویر و پرهیز از تکرار زیبایی‌شناختی', en: '7. Diagnostic Quality Control & Retake Restraint' },
        body: {
          fa: 'تصویر بایت‌وینگ قابل قبول باید سطوح تماس مورد نظر را بدون هم‌پوشانی قابل‌توجه عاجی-مینایی نشان دهد و کرست استخوان آلوئولار بالا و پایین در آن مشخص باشد. اگر صرفاً کانتکت انتهایی سومین مولر غیرهدف یا یک حاشیه کوچک غیرتشخیصی همپوشانی دارد اما هدف کلینیکی به وضوح دیده می‌شود، نباید بیمار را برای تصویر بی‌نقص تکراری پرتودهی کرد.',
          en: 'An acceptable bitewing opens the target proximal contacts and includes both maxillary and mandibular alveolar crests. Minor overlap at a non-target third molar or slight cosmetic asymmetry does NOT justify repeating exposure when the clinical question is answered.',
        },
        bullets: [
          {
            fa: 'چک کردن عدم برش دیستال کانین در نمای پرمولر و عدم کم‌بودن کنتراست در ناحیه مینا.',
            en: 'Confirm canine distal coverage on premolar views and adequate contrast across enamel-dentin junctions.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-bw-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول تکنیکی و تفسیری', en: '8. Common Technical & Interpretive Pitfalls' },
        body: {
          fa: 'شایع‌ترین خطا در بایت‌وینگ هم‌پوشانی افقی کانتکت‌ها (Overlap) به دلیل زاویه افقی نادرست است که تشخیص پوسیدگی مینا را ناممکن می‌سازد. همچنین باز ماندن دهان بیمار پیش از اکسپوز، تصویر را کج کرده یا کرست استخوان یک فک را از کادر خارج می‌کند.',
          en: 'Horizontal contact overlap from incorrect mesiodistal angulation is the top technical fault, obscuring interproximal enamel. Failure to maintain firm biting on the tab tilts the plane or drops one arch’s bone crest off the image.',
        },
        bullets: [
          {
            fa: 'تفسیر اشتباه مواد ترمیمی رادیولوسنت قدیمی یا لبه رزین باندینگ ضخیم (radiolucent adhesive pooling) به جای پوسیدگی ثانویه بدون چک پرونده.',
            en: 'Misinterpreting radiolucent restorative liners or thick bonding pools beneath composites as recurrent caries without checking treatment history.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-bw-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. رفع خطاهای بایت‌وینگ پیش از تکرار ضروری', en: '9. Corrective Troubleshooting Prior to Any Required Retake' },
        body: {
          fa: 'در صورت همپوشانی افقی شدید در ناحیه هدف، ابتدا با نگاه کردن مستقیم به لبه باکال دندان‌های پرمولر یا مولر جهت واقعی فضای بین‌دندانی را بررسی کنید و سپس با دو نمای مجزا (پرمولر و مولر) اصلاح زاویه بدهید. اگر سیم سنسور باعث چرخش بایت‌بلاک شده، سیم را از سمت قدامی گیره هدایت کنید.',
          en: 'If severe target overlap disables caries assessment, visually inspect the buccal embrasure line of the specific premolars or molars and use separate premolar and molar projections. If sensor cord drag tilts the tab, reroute the cord smoothly through the holder notch.',
        },
        bullets: [
          {
            fa: 'اگر بیمار دندان‌های خود را روی تب نچسبانده است، پیش از اکسپوز دوم، لب‌ها را آرام باز کرده و قرارگیری محکم فک‌ها در حداکثر اکلوژن را تایید نمایید.',
            en: 'Always retract cheeks visually before leaving the room to verify firm full-cusp closure on the bite tab.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-bw-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی پرتوی و به‌روزرسانی شیلدینگ در بایت‌وینگ', en: '10. Radiation Safety & Updated Shielding Rules' },
        body: {
          fa: 'بهینه‌سازی دوز در بایت‌وینگ بیش از همه بر پایه حذف تصاویر غیرضروری تقویمی، استفاده از کالیمیشن مستطیلی و گیرنده دیجیتال سریع است. طبق اجماع ADA (۲۰۲۴) و AAOMR (۲۰۲۳)، استفاده از پیش‌بند سربی یا طوق تیروئید روتین با تجهیزات مدرن توصیه نمی‌شود؛ تنها در صورت الزام صریح مقررات محلی/ملی اجرا می‌گردد و طوق نباید مسیر پرتو +۱۰ درجه را مسدود کند.',
          en: 'Dose reduction in bitewings relies primarily on individualized selection, rectangular collimation, and fast digital receptors. Under ADA (2024) and AAOMR (2023) guidance, routine aprons/thyroid collars are discontinued unless required by local statute—and if worn locally, collars must never obstruct the +10° primary beam.',
        },
        bullets: [
          {
            fa: 'یافته‌های اتفاقی خارج از تاج دندان (مانند سنگ پالپ، تحلیل داخلی یا کلسیفیکاسیون در حاشیه تصویر) باید ثبت و در صورت نیاز به پریاپیکال یا ارجاع ارزیابی شوند.',
            en: 'Incidental findings beyond crown caries (pulp stones, internal resorption, marginal bone defects) warrant clinical correlation, targeted periapicals if indicated, or referral.',
          },
        ],
        sourceIds: ['ada-radiation-safety-2024', 'aaomr-2023-shielding', 'ada-aaomr-2026-selection', 'ada-rad'],
      },
      {
        id: 'rad-bw-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت تشخیص پوسیدگی، کرست استخوان و بازبینی کیفی', en: '11. Charting Caries Depth, Bone Crests & QA Logs' },
        body: {
          fa: 'تفسیر بایت‌وینگ باید در پرونده بیمار با تفکیک دندان، سطح (مزیال/دیستال)، عمق ضایعه (مینای بیرونی، مینای درونی، یک‌سوم بیرونی یا میانی/عمقی عاج)، وضعیت حاشیه ترمیم و الگوی کرست آلوئولار ثبت گردد و مبنای تعیین ریسک بازه معاینه بعدی قرار گیرد.',
          en: 'Document bitewing findings by tooth and surface (mesial/distal), lesion penetration (outer/inner enamel vs. outer/inner dentin), restorative margin status, and crestal bone height to inform risk-based follow-up.',
        },
        bullets: [
          {
            fa: 'ثبت علت هرگونه تکرار تصویر در سیستم کنترل کیفیت پرتوی کلینیک.',
            en: 'Log any rejected or retaken bitewing exposure with cause in the clinic QA register.',
          },
        ],
        sourceIds: ['ada-rad', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'باز بودن سطوح تماس بین‌دندانی هدف بدون همپوشانی عاجی، ثبت تاج‌های بالا و پایین و رویت کرست استخوان آلوئولار دو فک', en: 'Verify open target interproximal contacts without dentin overlap, capturing both maxillary/mandibular crowns and alveolar bone crests' },
    ],
    troubleshooting: [
      { fa: 'همپوشانی کانتکت‌ها در ناحیه هدف: تنظیم مجدد زاویه افقی هم‌راستا با فضای بین‌دندانی پرمولر یا مولر و تفکیک نماها در قوس‌های منحنی', en: 'Target contact overlap: realign horizontal beam strictly through target embrasures and split premolar/molar projections in curved arches' },
    ],
    documentation: [
      { fa: 'ثبت عمق رادیوگرافیک پوسیدگی‌های بین‌دندانی، وضعیت کرست آلوئولار، اورهنگ ترمیم‌ها و زمان بازبینی مبتنی بر ریسک بیمار', en: 'Record proximal caries radiographic depth, crestal bone status, overhangs, and individualized risk-based follow-up rationale' },
    ],
    safetyNotes: [
      {
        fa: 'بایت‌وینگ نباید بر اساس تقویم خودکار بدون معاینه بالینی تجویز شود؛ بیمار باید کاملاً روی بایت‌بلاک ببندد و اپراتور پشت حفاظ بایستد.',
        en: 'Never order bitewings on automatic calendar schedules without clinical exam; ensure full biting closure and stand behind protective barrier.',
      },
    ],
    commonMistakes: [
      {
        fa: 'هم‌پوشانی کانتکت‌های پروگزیمال به دلیل زاویه افقی نادرست یا اشتباه گرفتن سوختگی سرویکال با پوسیدگی ریشه.',
        en: 'Horizontal contact overlap from poor beam alignment or misdiagnosing cervical burnout as root caries.',
      },
    ],
    sourceIds: ['white-pharoah-rad', 'ada-rad', 'ada-aaomr-2026-selection', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'cdc-infection', 'ec-rp136-2004', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['bitewing', 'caries', 'overlap', 'cervical burnout', 'بایت وینگ'],
  }),

  // =========================================================================
  // 3. rad-panoramic (procedure) — Panoramic (OPG) & Cephalometric Imaging Overview
  // =========================================================================
  buildGuide({
    id: 'rad-panoramic',
    specialtyId: 'radiology',
    subcategoryId: 'rad-panoramic',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'رادیوگرافی پانورامیک (OPG) و اصول سفالومتری',
      en: 'Panoramic (OPG) & Cephalometric Imaging Overview',
    },
    englishTerminology: 'Panoramic Focal Trough Positioning, Cephalometric Principles & Incidental Findings',
    summary: {
      fa: 'پروتکل کامل پوزیشن‌دهی پانورامیک (لایه کانونی، تصاویر واقعی، مضاعف و گوست)، مبانی و محدودیت‌های تصویربرداری سفالومتری جانبی، ملاحظات کودکان، غربالگری یافته‌های اتفاقی خارج‌فکی (کلسیفیکاسیون کاروتید، سنگ لوزه، سینوس) همراه با مرزهای ارجاع پزشکی و کنترل عفونت.',
      en: 'Comprehensive panoramic protocol covering focal trough positioning, real/double/ghost image mechanics, lateral cephalometric principles and 2D overlap limits, pediatric adaptations, incidental extra-alveolar findings (carotid calcification, tonsilloliths, sinus changes) with medical referral boundaries, and unit infection control.',
    },
    description: {
      fa: 'آموزش دقیق پوزیشن‌دهی پانورامیک (OPG)، مفاهیم تصویربرداری سفالومتری در ارتودنسی، شناسایی خطاهای موقعیتی و محدودیت‌های بزرگ‌نمایی پانورامیک در مقایسه با گرافی داخل دهانی و CBCT.',
      en: 'Detailed panoramic (OPG) positioning, orthodontic cephalometric imaging concepts, positioning error diagnosis, and panoramic magnification/resolution limits relative to intraoral and CBCT imaging.',
    },
    purpose: {
      fa: 'تهیه نمای فراگیر تشخیصی از هر دو فک و مفاصل فکی بدون سایه ستون مهره و آرتیفکت گوست، همراه با درک حدود تفسیری و ضرورت ارجاع یافته‌های اتفاقی.',
      en: 'Acquire diagnostically balanced full-jaw panoramic and cephalometric views without spine/ghost artifacts while recognizing interpretive limits and incidental referral triggers.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Scan',
    indications: [
      {
        fa: 'پانورامیک (OPG): ارزیابی مولرهای سوم یا کانین‌های نهفته، تکامل دندانی مختلط و بی‌نظمی‌های رویشی، ضایعات استخوانی وسیع دو فک، ترومای وسیع فکی و غربالگری اولیه کندیل‌ها.',
        en: 'Panoramic (OPG): impacted third molars/canines, mixed-dentition eruption assessment, extensive bilateral jaw pathosis, gross mandibular trauma, and screening of condylar symmetry.',
      },
      {
        fa: 'سفالومتری لترال/پوستریور-آنتریور (Cephalometric): ارزیابی روابط اسکلتی قدامی-خلفی و عمودی فکین، زاویه انسیزورها و پروفایل بافت نرم در طرح درمان ارتودنسی یا جراحی ارتوگناتیک.',
        en: 'Cephalometric imaging (lateral/PA): evaluating sagittal/vertical skeletal relationships, incisor inclination, and soft-tissue profile for orthodontic or orthognathic treatment planning.',
      },
    ],
    contraindications: [
      {
        fa: 'تجویز پانورامیک به‌عنوان غربالگری روتین بیماران جدید بدون معاینه بالینی، یا جایگزینی OPG با بایت‌وینگ و پریاپیکال برای کشف پوسیدگی اولیه یا ارزیابی دقیق کانال ریشه.',
        en: 'Routine blanket OPG screening for new patients without clinical exam, or substituting OPG for bitewings/periapicals when diagnosing incipient caries or fine endodontic detail.',
      },
      {
        fa: 'استفاده از بزرگ‌نمایی خطی غیرهمگن پانورامیک برای اندازه‌گیری دقیق ارتفاع و عرض استخوان ایمپلنت بدون تصویربرداری کالیبره‌شده یا مقطعی.',
        en: 'Relying on non-uniformly magnified panoramic linear measurements as exact surgical dimensions for implant osteotomy without calibrated cross-sectional assessment.',
      },
    ],
    patientFactors: [
      {
        fa: 'کودکان و نوجوانان: با توجه به حساسیت پرتوی بالاتر در سنین رشد (EC RP 136 / ADA-FDA 2012)، استفاده از برنامه کوچک/کودک (کاهش قوس چرخش)، کاهش دوز طبق IFU و تنظیم ارتفاع دستگاه برای ایستادن یا نشستن راحت کودک ضروری است.',
        en: 'Pediatric & adolescent patients: due to higher radiosensitivity (EC RP 136 / ADA-FDA 2012), select pediatric narrow-arc presets per unit IFU and adjust column height to avoid cervical slouching.',
      },
      {
        fa: 'بیماران بی‌دندان یا دارای قوز گردنی: استفاده از ساپورت چانه مخصوص بی‌دندانی، پیش‌بردن ملایم پاها به جلو برای صاف شدن مهره‌های گردنی، و در صورت ناتوانی در ایستادن بی‌حرکت، استفاده از صندلی مخصوص یا مدهای سریع‌تر دستگاه.',
        en: 'Edentulous or kyphotic patients: insert edentulous chin/lip guide, step patient feet slightly forward to straighten the cervical spine, or use wheelchair-accessible seated positioning.',
      },
    ],
    requiredInstruments: [
      { fa: 'دستگاه پانورامیک/سفالومتری دیجیتال کالیبره‌شده با لیزرهای میدساژیتال، فرانکفورت و کانین و سفالوستات گوش‌گیر (Ear rods) در مد سفالو', en: 'Calibrated digital panoramic/cephalometric unit with laser guides and ear-rod cephalostat' },
      { fa: 'بایت‌استیک یک‌بارمصرف یا استریل‌شده و کاورهای بهداشتی ساپورت چانه، دستگیره‌ها و سری‌های گوش‌گیر سفالومتری', en: 'Single-use or sterilizable bite stick and disposable hygienic covers for chin rest, handles, and cephalostat ear rods' },
    ],
    materials: [
      { fa: 'سینی اختصاصی تمیز نگهداری اشیاء فلزی، عینک، سمعک و پروتز متحرک بیمار', en: 'Clean holding tray for eyeglasses, jewelry, hearing aids & removable dentures' },
      { fa: 'پیش‌بند پانورامیک (فقط در کلینیک‌های تابع مقررات الزامی محلی؛ با رعایت عدم پوشاندن پشت گردن در مسیر پرتو چرخشی)', en: 'Apron only where locally mandated by regulation (never extending high over posterior cervical spine)' },
    ],
    equipmentPreparation: [
      {
        fa: 'ضدعفونی و نصب کاورهای بهداشتی روی بایت‌پیس، چانه‌گیر و گوش‌گیرهای سفالوستات؛ انتخاب برنامه پانورامیک/سفالومتری متناسب با جثه و سن بیمار مطابق بروشور سازنده (IFU) و پروتکل تاییدشده کلینیک.',
        en: 'Disinfect and cover bite stick, chin rest, and cephalostat ear rods; select adult/pediatric panoramic or cephalometric preset per unit IFU and validated clinic protocol.',
      },
    ],
    preparationChecklist: [
      {
        id: 'rad-opg-p1',
        text: {
          fa: 'تایید اندیکاسیون بالینی اختصاصی OPG یا سفالومتری (پرهیز از غربالگری روتین کورکورانه) و غربالگری وضعیت بارداری',
          en: 'Verify individualized clinical justification for OPG or cephalogram (no routine blanket screening) and screen pregnancy status',
        },
        sourceRef: 'ada-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-opg-p2',
        text: {
          fa: 'خارج کردن کامل گوشواره، گردنبند، سنجاق سر، عینک، سمعک، پیرسینگ زبان/لب و پروتز متحرک فلزی، و بررسی قوانین محلی شیلدینگ در پرتو توصیه ADA 2024',
          en: 'Remove all earrings, necklaces, hairpins, glasses, hearing aids, oral piercings, and removable dentures; follow ADA (2024) shielding policy consistent with local regulations',
        },
        sourceRef: 'ada-radiation-safety-2024',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-opg-p3',
        text: {
          fa: 'نصب بایت‌استیک یک‌بارمصرف/استریل و کاورهای بهداشتی روی چانه‌گیر، دستگیره و گوش‌گیر سفالو و تنظیم برنامه متناسب با سن/جثه طبق IFU',
          en: 'Fit sterile/disposable bite stick and hygienic covers on chin rest, grips, and cephalostat ear rods; select IFU-verified adult/pediatric preset',
        },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'rad-opg-s1',
        text: {
          fa: 'قرار دادن انسیزورهای بالا و پایین لبه به لبه در شیار بایت‌پیس (یا ساپورت بی‌دندانی) و صاف ایستادن با یک گام جلوتر بودن پاها جهت کشیده شدن ستون مهره‌های گردنی',
          en: 'Seat upper and lower incisors edge-to-edge in bite-stick notch (or edentulous support) with feet stepped slightly forward to straighten cervical spine',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-opg-s2',
        text: {
          fa: 'هم‌ترازی لیزر میدساژیتال، افقی بودن صفحه فرانکفورت و لیزر کانین (یا قرارگیری متقارن گوش‌گیرها و خط فرانکفورت در سفالوستات) و بستن آرام نگه‌دارنده شقیقه',
          en: 'Align midsagittal, horizontal Frankfort, and canine laser lights (or symmetric ear rods and Frankfort alignment in cephalostat) and secure temple guides',
        },
        sourceRef: 'white-pharoah-rad',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'rad-opg-s3',
        text: {
          fa: 'آموزش بیمار به بلعیدن بزاق، چسباندن کامل زبان به سقف کام، بستن لب‌ها و بی‌حرکتی کامل در طول چرخش با رعایت موقعیت ایمن اپراتور پشت حفاظ',
          en: 'Coach patient to swallow, press full tongue flat against palate, close lips, and hold completely still while operator triggers scan from behind protective barrier',
        },
        sourceRef: 'ncrp-177-2019',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'rad-opg-s4',
        text: {
          fa: 'بررسی تقارن کندیل‌ها، لبخند اکلوزالی و وضوح قدام (بدون تکرار صرفاً برای نقص جزئی غیرتشخیصی)، غربالگری یافته‌های اتفاقی خارج‌دندانی، ضدعفونی سطوح تماس و مستندسازی جهت راست/چپ',
          en: 'Review condylar symmetry, occlusal smile line, and incisor clarity (never repeat solely for minor aesthetic flaw), screen extra-alveolar findings, disinfect touch surfaces, and document R/L labels',
        },
        sourceRef: 'most-2023-carotid',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'rad-opg-sec-assessment',
        title: { fa: 'بخش ۱: اندیکاسیون، حذف فلزات و ملاحظات بیمار', en: 'Section 1: Justification, Metal Removal & Patient Factors' },
        items: [
          {
            id: 'rad-opg-p1',
            text: {
              fa: 'تایید اندیکاسیون بالینی اختصاصی OPG یا سفالومتری (پرهیز از غربالگری روتین کورکورانه) و غربالگری وضعیت بارداری',
              en: 'Verify individualized clinical justification for OPG or cephalogram (no routine blanket screening) and screen pregnancy status',
            },
            sourceRef: 'ada-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-opg-p2',
            text: {
              fa: 'خارج کردن کامل گوشواره، گردنبند، سنجاق سر، عینک، سمعک، پیرسینگ زبان/لب و پروتز متحرک فلزی، و بررسی قوانین محلی شیلدینگ در پرتو توصیه ADA 2024',
              en: 'Remove all earrings, necklaces, hairpins, glasses, hearing aids, oral piercings, and removable dentures; follow ADA (2024) shielding policy consistent with local regulations',
            },
            sourceRef: 'ada-radiation-safety-2024',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-opg-c1',
            text: {
              fa: 'انتخاب مد دوز کودک یا بزرگسال طبق IFU دستگاه و ارزیابی نیاز به ساپورت بی‌دندانی یا صندلی تثبیت‌کننده',
              en: 'Select pediatric or adult scan mode per device IFU and assess need for edentulous bite support or seated stabilization',
            },
            sourceRef: 'ec-rp136-2004',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'rad-opg-sec-armamentarium',
        title: { fa: 'بخش ۲: آماده‌سازی دستگاه، سفالوستات و کنترل عفونت', en: 'Section 2: Unit Setup, Cephalostat & Infection Control' },
        items: [
          {
            id: 'rad-opg-p3',
            text: {
              fa: 'نصب بایت‌استیک یک‌بارمصرف/استریل و کاورهای بهداشتی روی چانه‌گیر، دستگیره و گوش‌گیر سفالو و تنظیم برنامه متناسب با سن/جثه طبق IFU',
              en: 'Fit sterile/disposable bite stick and hygienic covers on chin rest, grips, and cephalostat ear rods; select IFU-verified adult/pediatric preset',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-opg-c2',
            text: {
              fa: 'در سفالومتری لترال: تنظیم صحیح فیلتر گوه بافت نرم (در صورت وجود) و کالیبراسیون خط‌کش مرجع دستگاه جهت محاسبه ضریب بزرگ‌نمایی',
              en: 'In lateral cephalometry: verify soft-tissue wedge filter alignment (if fitted) and calibration ruler placement for known magnification tracking',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-opg-c3',
            text: {
              fa: 'تایید خالی بودن مسیر چرخش بازوی C-arm دستگاه از شانه‌های بیمار و اشیاء اتاق پیش از آماده‌سازی نهایی',
              en: 'Verify clear rotation path for panoramic C-arm free of patient shoulders or room obstructions prior to exposure',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'rad-opg-sec-workflow',
        title: { fa: 'بخش ۳: هم‌ترازی لایه کانونی، لیزرها و اسکن ایمن', en: 'Section 3: Focal Trough Alignment, Lasers & Exposure' },
        items: [
          {
            id: 'rad-opg-s1',
            text: {
              fa: 'قرار دادن انسیزورهای بالا و پایین لبه به لبه در شیار بایت‌پیس (یا ساپورت بی‌دندانی) و صاف ایستادن با یک گام جلوتر بودن پاها جهت کشیده شدن ستون مهره‌های گردنی',
              en: 'Seat upper and lower incisors edge-to-edge in bite-stick notch (or edentulous support) with feet stepped slightly forward to straighten cervical spine',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-opg-s2',
            text: {
              fa: 'هم‌ترازی لیزر میدساژیتال، افقی بودن صفحه فرانکفورت و لیزر کانین (یا قرارگیری متقارن گوش‌گیرها و خط فرانکفورت در سفالوستات) و بستن آرام نگه‌دارنده شقیقه',
              en: 'Align midsagittal, horizontal Frankfort, and canine laser lights (or symmetric ear rods and Frankfort alignment in cephalostat) and secure temple guides',
            },
            sourceRef: 'white-pharoah-rad',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'rad-opg-s3',
            text: {
              fa: 'آموزش بیمار به بلعیدن بزاق، چسباندن کامل زبان به سقف کام، بستن لب‌ها و بی‌حرکتی کامل در طول چرخش با رعایت موقعیت ایمن اپراتور پشت حفاظ',
              en: 'Coach patient to swallow, press full tongue flat against palate, close lips, and hold completely still while operator triggers scan from behind protective barrier',
            },
            sourceRef: 'ncrp-177-2019',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'rad-opg-sec-postop',
        title: { fa: 'بخش ۴: بررسی یافته‌های اتفاقی، محدودیت‌ها و مستندسازی', en: 'Section 4: Incidental Screening, QA & Documentation' },
        items: [
          {
            id: 'rad-opg-s4',
            text: {
              fa: 'بررسی تقارن کندیل‌ها، لبخند اکلوزالی و وضوح قدام (بدون تکرار صرفاً برای نقص جزئی غیرتشخیصی)، غربالگری یافته‌های اتفاقی خارج‌دندانی، ضدعفونی سطوح تماس و مستندسازی جهت راست/چپ',
              en: 'Review condylar symmetry, occlusal smile line, and incisor clarity (never repeat solely for minor aesthetic flaw), screen extra-alveolar findings, disinfect touch surfaces, and document R/L labels',
            },
            sourceRef: 'most-2023-carotid',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-opg-c4',
            text: {
              fa: 'پایش ناحیه زیر زاویه فک پایین (سطح مهره‌های C3–C4) از نظر کلسیفیکاسیون مشکوک شریان کاروتید، سنگ لوزه یا تغییرات سینوس ماگزیلاری جهت ارجاع پزشکی/تخصصی بدون تشخیص قطعی در مطب',
              en: 'Inspect cervical region near C3–C4 inferior-posterior to mandibular angle for suspected carotid calcifications, tonsilloliths, or sinus opacity for medical/specialist referral rather than definitive chairside diagnosis',
            },
            sourceRef: 'most-2023-carotid',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'rad-opg-c5',
            text: {
              fa: 'تایید پاکسازی کاورهای یک‌بارمصرف، ضدعفونی چانه‌گیر و دستگیره‌ها با دستمال EPA و ثبت خلاصه تفسیر دو فک و مفاصل در پرونده',
              en: 'Discard single-use covers, wipe chin rest and handles with EPA disinfectant, and record full-arch and incidental findings interpretation in the chart',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    contentSections: [
      {
        id: 'rad-opg-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مکانیک لایه کانونی (Focal Trough) و تصاویر واقعی، مضاعف و گوست', en: '1. Focal Trough Mechanics & Real, Double, and Ghost Images' },
        body: {
          fa: 'پانورامیک یک تکنیک توموگرافی چرخشی است که تنها ساختارهای واقع در لایه منحنی سه‌بعدی «Focal trough» را واضح نمایش می‌دهد. درک تمایز میان «تصویر واقعی»، «تصویر مضاعف» (ساختارهای خط وسط مانند استخوان هیوئید، اپی‌گلوت یا مهره‌های گردنی که دو بار در مسیر چرخش قرار می‌گیرند) و «تصویر گوست (Ghost image)» (اجسام متراکم خارج از لایه کانونی مانند گوشواره یا راموس طرف مقابل که در سمت مخالف، بالاتر و محوتر تصویر می‌شوند) برای پیشگیری از خطای تفسیری حیاتی است.',
          en: 'Panoramic radiography is rotational tomography that sharply renders only structures lying within the curved 3D focal trough. Distinguishing real images, double images (midline structures like hyoid bone, hard palate, or cervical spine intersected twice), and ghost images (dense objects outside the trough such as earrings or opposite ramus projected contralaterally, higher, and blurred) is critical for accurate interpretation.',
        },
        bullets: [
          {
            fa: 'در تصویربرداری سفالومتری لترال (Cephalometric)، تیوب با فاصله زیاد و ثابت از صفحه میانی جمجمه و سنسور قرار می‌گیرد تا بزرگ‌نمایی یکنواخت برای آنالیز ارتودنسی فراهم شود، اما همچنان تصویر دوبعدی با همپوشانی سمت چپ و راست است.',
            en: 'Lateral cephalometry uses fixed long source-to-midsagittal distance via a cephalostat for standardized orthodontic tracing, yet remains a 2D view with left-right bilateral superimposition.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-opg-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های پانورامیک و سفالومتری در کلینیک', en: '2. Clinical Indications for Panoramic & Cephalometric Views' },
        body: {
          fa: 'پانورامیک زمانی ارزشمند است که نمای وسیعی از دو فک، سینوس‌های ماگزیلاری، دندان‌های نهفته، مسیر عصب آلوئولار تحتانی و کندیل‌ها در یک تصویر کم‌دوز لازم باشد. سفالومتری نیز منحصراً با اندیکاسیون ارتودنسی، ارزیابی الگوی رشد اسکلتی یا برنامه‌ریزی جراحی ارتوگناتیک درخواست می‌گردد.',
          en: 'Panoramic imaging is selected when broad visualization of both jaws, maxillary sinuses, impacted teeth, inferior alveolar canals, and condyles is required at low dose. Cephalometric imaging is ordered specifically for orthodontic malocclusion analysis, growth evaluation, or orthognathic planning.',
        },
        bullets: [
          {
            fa: 'طبق بیانیه AAOMR (۲۰۱۳)، استفاده از CBCT در ارتودنسی روتین نیست و هر اسکن سه‌بعدی باید صرفاً بر اساس نیاز بالینی فردی فراتر از تصاویر دوبعدی استاندارد توجیه شود.',
            en: 'Per AAOMR (2013), CBCT is not a routine orthodontic standard and must be justified strictly on an individual clinical basis beyond conventional 2D views.',
          },
        ],
        sourceIds: ['ada-rad', 'aaomr-2013-ortho-cbct', 'white-pharoah-rad'],
      },
      {
        id: 'rad-opg-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های تفسیری پانورامیک و سفالومتری', en: '3. Limitations of Panoramic & Cephalometric 2D Views' },
        body: {
          fa: 'بزرگ‌نمایی عمودی و افقی در پانورامیک در نواحی مختلف یکسان نیست (به‌ویژه در صورت خطای جزئی پوزیشن قدامی-خلفی) و به دلیل همپوشانی ستون فقرات و فضای نازوفارنکس، جزئیات ظریف پوسیدگی پروگزیمال، شکستگی عمودی ریشه یا ابعاد دقیق باکولینگوال استخوان قابل اتکا نیست.',
          en: 'Vertical and horizontal magnification vary non-uniformly across panoramic images, and spinal/airway superimposition limits fine resolution; thus OPGs are unreliable for incipient proximal caries, vertical root fractures, or exact buccolingual bone measurements.',
        },
        bullets: [
          {
            fa: 'در سفالومتری نیز تفاوت بزرگ‌نمایی سمت چپ و راست صورت (لبه نزدیک‌تر به سنسور در برابر دورتر) می‌تواند باعث دوتایی دیده شدن حاشیه تحتانی مندیبل شود.',
            en: 'In lateral cephalograms, differential magnification between left and right mandibular borders produces double contours rather than true asymmetry.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-rad'],
      },
      {
        id: 'rad-opg-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ملاحظات کودکان، بارداری و شرایط حرکتی بیمار', en: '4. Pediatric, Pregnancy & Physical Positioning Assessment' },
        body: {
          fa: 'در کودکان و نوجوانان، انتخاب مد پانورامیک کودک قوس تابش را محدودتر کرده و دوز تیروئید و غدد بزاقی را کاهش می‌دهد. بارداری مانعی برای OPG ضروری/اورژانسی نیست اما انجام پانورامیک یا سفالومتری الکتیو غیرفوری باید با ارزیابی ریسک-منفعت بالینی زمان‌بندی شود. بیمار باید توانایی بی‌حرکت ماندن در طول چرخش کامل بازو را داشته باشد.',
          en: 'In children, selecting pediatric panoramic presets narrows the scan arc and reduces exposure to developing tissues. Pregnancy does not forbid urgent justified imaging, whereas elective orthodontic cephalograms/OPGs may be timed prudently after clinical evaluation. Verify the patient can remain motionless throughout the C-arm sweep.',
        },
        bullets: [
          {
            fa: 'در بیماران دارای ترمور شدید یا عدم همکاری کودک، احتمال تاری حرکتی بالاست و باید پیش از اکسپوز تمرین خشک (Dry run) بدون اشعه انجام شود.',
            en: 'For tremor or anxious pediatric patients, run a zero-radiation practice sweep to assess motion compliance before exposing.',
          },
        ],
        sourceIds: ['ec-rp136-2004', 'ada-rad'],
      },
      {
        id: 'rad-opg-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی پانورامیک/سفالوستات و کنترل عفونت سطوح تماس', en: '5. Panoramic/Cephalostat Prep & Hygiene Protocols' },
        body: {
          fa: 'کلیه اجزای در تماس با مخاط یا پوست بیمار شامل بایت‌استیک، چانه‌گیر، تکیه‌گاه پیشانی، دستگیره‌ها و گوش‌گیرهای سفالوستات باید دارای کاور یک‌بارمصرف یا استریلیزاسیون/ضدعفونی بین بیماران باشند. تنظیمات دوز دستگاه بر اساس سن، جثه و برنامه مورد نظر صرفاً مطابق IFU سازنده و پروتکل محلی کلینیک انتخاب می‌شود.',
          en: 'Bite sticks, chin rests, forehead/temple guides, hand grips, and cephalostat ear rods must receive single-use barriers or heat sterilization/EPA disinfection between patients. Scan exposure presets must follow unit IFU and validated clinic guidelines without inventing kVp/mA parameters.',
        },
        bullets: [
          {
            fa: 'پیش از اسکن، جهت حرکت بازوی چرخشی و نبود برخورد با شانه‌ها یا پوشش بیمار بررسی شود.',
            en: 'Confirm unobstructed C-arm clearance around the patient’s shoulders and clothing before triggering rotation.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rad-opg-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. پوزیشن‌دهی سه‌محوری OPG و وضعیت زبان و ستون فقرات', en: '6. Three-Axis OPG Positioning, Tongue Seal & Cervical Spine' },
        body: {
          fa: 'پنج گام کلیدی برای جلوگیری از آرتیفکت پانورامیک عبارت‌اند از: (۱) حذف تمام فلزات سر و گردن، (۲) صاف ایستادن بیمار و پیش‌بردن پاها برای کشیده شدن مهره‌های گردن، (۳) قرارگیری لبه انسیزورها در شیار بایت‌پیس، (۴) تراز کردن لیزر میدساژیتال در وسط، خط فرانکفورت (تراگوس به لبه تحتانی اربیت) موازی زمین، و لیزر کانین، و (۵) بلع بزاق و چسباندن کامل زبان به سقف کام طی چرخش.',
          en: 'Five positioning essentials prevent major OPG artifacts: (1) remove all head/neck metal, (2) advance feet slightly for an upright cervical spine, (3) seat incisors edge-to-edge in the bite-stick groove, (4) align midsagittal, horizontal Frankfort (porion-to-infraorbital), and canine laser lines, and (5) instruct the patient to swallow and press the full tongue against the palate throughout rotation.',
        },
        bullets: [
          {
            fa: 'در سفالومتری لترال: گوش‌گیرهای سفالوستات با فشار ملایم در مجرای گوش خارجی تنظیم شده و صفحه فرانکفورت موازی زمین نگه داشته می‌شود در حالی که دندان‌ها در حداکثر اکلوژن (MIP) هستند.',
            en: 'For lateral cephalometry: seat cephalostat ear rods gently in external auditory canals with Frankfort plane horizontal and teeth in maximum intercuspation.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-opg-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت OPG و پرهیز از تکرار زیبایی‌شناختی', en: '7. OPG Quality Audit Without Cosmetic Retakes' },
        body: {
          fa: 'در یک OPG مناسب، قوس دندانی لبخند ملایم رو به بالا دارد، انسیزورها شفاف و متناسب‌اند، کندیل‌ها و شاخ‌های صعودی دو سمت متقارن هستند و نوار هوایی سیاه روی اپکس‌های بالا نیفتاده است. عدم تقارن خفیف یا سایه مختصر در ناحیه‌ای که ارتباطی با سوال بالینی ندارد، هرگز نباید به تکرار OPG منجر شود.',
          en: 'A balanced OPG exhibits a gentle upward occlusal smile line, sharp symmetric incisors, symmetric condyles/rami, and no dark palatoglossal air band across maxillary apices. Minor asymmetry outside the region of interest does NOT justify repeating radiation exposure.',
        },
        bullets: [
          {
            fa: 'همواره علامت‌گذاری سمت راست (R) و چپ (L) تصویر دیجیتال را پیش از تایید نهایی چک کنید.',
            en: 'Always confirm accurate Right (R) and Left (L) radiographic orientation markers before finalizing the record.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'iaea-rpop-dental'],
      },
      {
        id: 'rad-opg-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. تفسیر خطاهای پوزیشن و آرتیفکت‌ها روی تصویر پانورامیک', en: '8. Recognizing Positioning Errors & Artifacts on OPG' },
        body: {
          fa: 'شناخت الگوی خطا در تصویر خروجی مانع تکرار اشتباه می‌شود: چانه بیش‌ازحد بالا موجب صاف یا معکوس شدن قوس لبخند و افتادن کام سخت روی ریشه‌های بالا می‌شود؛ چانه بیش‌ازحد پایین لبخند Vشکل شدید و برش/تاری اپکس‌های پایین ایجاد می‌کند؛ جلوتر بودن از لایه کانونی انسیزورها را باریک و تار و عقب‌تر بودن آن‌ها را پهن و تار می‌سازد؛ خمیدگی گردن سایه سفید هرمی ستون مهره‌ها را روی قدام می‌اندازد.',
          en: 'Recognizing error signatures prevents repeat mistakes: chin-too-high flattens/reverses the smile curve with hard palate overlapping maxillary apices; chin-too-low produces an exaggerated V-smile and blurred lower incisors; too far forward narrows/blurs incisors while too far back widens/blurs them; slumped posture casts a dense pyramidal spine shadow over the midline.',
        },
        bullets: [
          {
            fa: 'آرتیفکت گوست گوشواره یا گردنبند فراموش‌شده، و نوار سیاه هوایی کام-زبان به دلیل نچسباندن زبان به سقف کام.',
            en: 'Ghost shadows from forgotten earrings/necklaces, and a radiolucent palatoglossal airspace band when the tongue drops away from the palate.',
          },
        ],
        sourceIds: ['white-pharoah-rad'],
      },
      {
        id: 'rad-opg-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. اصلاح هدفمند در موارد نیاز واقعی به تکرار', en: '9. Corrective Adjustments When Repeat Is Clinically Required' },
        body: {
          fa: 'اگر بخشی که اندیکاسیون اسکن بوده به علت حرکت شدید، گوست فلزی پوشاننده ضایعه، یا خطای شدید Focal trough غیرقابل تفسیر است، دقیقاً علت را برطرف کنید: تنظیم ارتفاع ستون و جلو آوردن پاها برای حذف سایه مهره، تغییر موقعیت چانه برای صفحه فرانکفورت، یا استفاده از گیره مو/درآوردن پیرسینگ پنهان.',
          en: 'Only if the clinically indicated area is non-diagnostic (e.g., severe motion blur, obscuring metal ghost, or extreme focal trough miss), fix the specific cause: adjust column height and step feet forward for spine shadows, level Frankfort plane, or remove hidden hairpins/piercings.',
        },
        bullets: [
          {
            fa: 'در بسیاری از موارد موضعی (مانند تاری فقط یک اپکس قدامی در OPG)، گرفتن یک گرافی پریاپیکال هدفمند با دوز بسیار کمتر، جایگزین هوشمندانه‌تری نسبت به تکرار کل پانورامیک است.',
            en: 'When only a single tooth apex is blurred on an OPG, acquiring one targeted periapical radiograph delivers substantially less dose than repeating a full panoramic scan.',
          },
        ],
        sourceIds: ['white-pharoah-rad', 'ada-radiation-safety-2024'],
      },
      {
        id: 'rad-opg-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. یافته‌های اتفاقی خارج‌دندانی، شیلدینگ و مرزهای ارجاع پزشکی', en: '10. Incidental Findings, Shielding & Medical Referral Boundaries' },
        body: {
          fa: 'پانورامیک بخش‌هایی از سینوس ماگزیلاری، کف بینی، فضای تنفسی، لوزه‌ها، غدد بزاقی و ناحیه شریان کاروتید گردنی (نزدیک مهره‌های C3–C4 زیر زاویه مندیبل) را نمایش می‌دهد. مطابق مطالعه Möst و همکاران (۲۰۲۳)، تشخیص اتفاقی کلسیفیکاسیون شریان کاروتید (CAC) روی پانورامیک نسبت به CBCT دارای ویژگی بالا و حساسیت متوسط است و در بیماران مسن یا دارای ریسک‌فاکتور قلبی-عروقی اهمیت غربالگری دارد؛ با این حال OPG ابزار تشخیص قطعی بیماری عروقی یا پاتولوژی سینوس نیست و نیازمند ارجاع پزشکی یا رادیولوژی فک و صورت است.',
          en: 'Panoramic views capture maxillary sinuses, airway, tonsillar regions, salivary structures, and the cervical carotid bifurcation region (near C3–C4 inferior-posterior to the mandibular angle). Per Möst et al. (2023), panoramic detection of incidental carotid artery calcifications (CAC) shows high specificity and moderate sensitivity compared with CBCT; however, incidental panoramic opacities (CAC, tonsilloliths, sialoliths, or sinus pseudocysts) are screening alerts—not definitive diagnoses—requiring medical/vascular or OMFR specialist referral.',
        },
        bullets: [
          {
            fa: 'مطابق ADA (۲۰۲۴) و AAOMR (۲۰۲۳)، پیش‌بند سربی و طوق تیروئید روتین در پانورامیک و سفالومتری حذف شده‌اند زیرا شیلد پشتی یا گردنی می‌تواند سایه آرتیفکت‌زای شدید ایجاد کرده و منجر به تکرار شود (ضمن احترام به قوانین محلی در صورت الزام قانونی).',
            en: 'Per ADA (2024) and AAOMR (2023), routine lead aprons and thyroid collars are discontinued in panoramic and cephalometric imaging because shields frequently obstruct the rotating beam and trigger retakes (while complying with any overriding local laws).',
          },
        ],
        sourceIds: ['most-2023-carotid', 'ada-radiation-safety-2024', 'aaomr-2023-shielding'],
      },
      {
        id: 'rad-opg-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی کامل OPG/سفالومتری و گزارش ارجاعات', en: '11. Comprehensive OPG/Cephalometric Charting & Referrals' },
        body: {
          fa: 'تفسیر مکتوب پانورامیک باید تمام نواحی قابل مشاهده شامل دندان‌ها، استخوان آلوئولار، سینوس‌ها، مفاصل تمپورومندیبولار و بافت نرم/کلسیفیکاسیون‌های گردنی را پوشش دهد و در صورت مشاهده یافته اتفاقی مشکوک، شرح دقیق جهت بررسی و ارجاع به پزشک معالج یا متخصص رادیولوژی دهان ثبت گردد.',
          en: 'Written panoramic interpretation should systematically cover dentition, alveolar bone, maxillary sinuses, TMJ condyles, and cervical soft tissues, explicitly documenting any suspected incidental finding and referral communicated to the patient and physician/OMFR specialist.',
        },
        bullets: [
          {
            fa: 'ثبت شماره برنامه اسکن کودک/بزرگسال و تیک تایید جهت راست و چپ تصویر.',
            en: 'Log scan program selection (pediatric/adult) and verify R/L side annotations.',
          },
        ],
        sourceIds: ['most-2023-carotid', 'local-clinic-protocol-unverified'],
      },
    ],
    qualityControl: [
      { fa: 'بررسی تقارن کندیل‌ها و راموس، قوس لبخند ملایم رو به بالا، وضوح انسیزورها و نبود سایه ستون فقرات یا نوار هوایی کام-زبان', en: 'Confirm symmetric condyles/rami, gentle upward occlusal smile line, sharp incisors, and absence of spine/airspace shadows' },
      { fa: 'در صورت تاری موضعی یک دندان روی OPG، جایگزینی با یک پریاپیکال هدفمند به جای تکرار کل پانورامیک', en: 'Substitute a targeted low-dose periapical rather than repeating a full panoramic when only one focal tooth area is blurred' },
    ],
    troubleshooting: [
      { fa: 'سایه هرمی میانی یا نوار سیاه قدامی: صاف کردن مهره‌های گردن با پیش‌بردن پاها، چسباندن کامل زبان به سقف کام و بررسی مجدد زیورآلات پنهان پیش از هر تکرار ضروری', en: 'Midline vertebral opacity or dark palatal air band: step feet forward to straighten cervical spine, reinforce tongue-to-palate seal, and recheck hidden jewelry before any justified repeat' },
    ],
    documentation: [
      { fa: 'ثبت گزارش سیستماتیک تمام نواحی پانورامیک/سفالومتری شامل یافته‌های اتفاقی گردنی یا سینوسی و ارجاع تخصصی/پزشکی مرتبط', en: 'Archive systematic interpretation covering dentition, sinuses, TMJs, and any incidental cervical/carotid findings with referral notes' },
    ],
    safetyNotes: [
      {
        fa: 'پانورامیک جایگزین بایت‌وینگ و پریاپیکال در تشخیص پوسیدگی اولیه یا جزئیات اندو نیست و برای اندازه‌گیری دقیق ایمپلنت بدون تصحیح بزرگ‌نمایی مناسب نمی‌باشد.',
        en: 'OPG does not replace bitewings/periapicals for incipient caries or fine endodontic detail and cannot supply uncalibrated linear implant measurements.',
      },
      {
        fa: 'یافته‌های اتفاقی مانند کلسیفیکاسیون شریان کاروتید یا ضایعات سینوسی صرفاً هشدار غربالگری هستند و نیازمند ارجاع پزشکی یا رادیولوژی تخصصی می‌باشند.',
        en: 'Incidental findings such as suspected carotid artery calcifications or sinus opacities are screening alerts requiring medical or OMFR specialist referral, not definitive diagnoses.',
      },
    ],
    commonMistakes: [
      {
        fa: 'نچسباندن زبان به سقف کام حین اسکن، خمیدگی گردن بیمار، یا تجویز پانورامیک روتین بدون اندیکاسیون بالینی.',
        en: 'Failing to press tongue to palate, slumped cervical posture, or ordering routine OPG screening without clinical exam.',
      },
    ],
    sourceIds: ['white-pharoah-rad', 'ada-rad', 'ada-radiation-safety-2024', 'aaomr-2023-shielding', 'most-2023-carotid', 'ec-rp136-2004', 'ncrp-177-2019', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['panoramic', 'opg', 'cephalometric', 'focal trough', 'carotid calcification', 'پانورامیک', 'سفالومتری'],
  }),
];
