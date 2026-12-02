import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RESTORATIVE_GUIDES_PART2: ClinicalGuide[] = [
  // 5. Matrix Systems, Wedges & Separation Rings (Instrument Guide)
  buildGuide({
    id: 'rest-matrix-systems',
    specialtyId: 'restorative',
    subcategoryId: 'rest-matrix-systems',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'سیستم‌های ماتریکس، وج و رینگ‌های تفکیک‌کننده',
      en: 'Matrix Systems, Wedges & Separation Rings',
    },
    englishTerminology: 'Sectional, Circumferential Tofflemire & Mylar Matrices',
    summary: {
      fa: 'راهنمای ابزارشناسی ماتریکس‌های سکشنال، توفلمیر و مایلار شامل بیومکانیک وج‌گذاری، کنترل رینگ تفکیک‌کننده، آب‌بندی باکس عمیق جینجیوال و پروتکل استریلیزاسیون.',
      en: 'Instrument guide covering sectional matrices and separation rings vs. circumferential Tofflemire and Mylar strips, wedging biomechanics, deep proximal box sealing, and sterilization.',
    },
    description: {
      fa: 'انتخاب ساختاری و کاربری سیستم‌های ماتریکس سکشنال آناتومیک، رینگ‌های تفکیک‌کننده، رتینر توفلمیر، نوار مایلار و وج‌های بین‌دندانی برای بازسازی کانتکت و پروفیل خروج بدون اورهنگ.',
      en: 'Design selection, clinical adaptation, wedging, and reprocessing of anatomical sectional bands, separation rings, Tofflemire retainers, Mylar strips, PTFE tape, and interdental wedges.',
    },
    purpose: {
      fa: 'انتخاب ابزار ماتریکس متناسب با پهنا و عمق باکس پروگزیمال جهت دستیابی به مهروموم جینجیوال بدون پله، کانتور طبیعی و کانتکت محکم، همراه با نگهداری و استریل ایمن رینگ‌ها و رتینرها.',
      en: 'Select and stabilize the optimal matrix and wedge assembly to achieve a flush cervical seal, natural emergence profile, and tight proximal contact while ensuring safe inspection and sterilization.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Layers',
    indications: [
      {
        fa: 'ماتریکس سکشنال و رینگ تفکیک‌کننده: انتخاب اول در کامپوزیت کلاس II خلفی با دیواره‌های باکال/لینگوال کافی جهت ایجاد جداسازی فعال و کانتکت نقطه‌ای.',
        en: 'Sectional bands & separation rings: first-choice system for Class II direct composites with adequate buccal/lingual walls requiring active tooth separation.',
      },
      {
        fa: 'توفلمیر یا اتوماتریکس محیطی: حفرات وسیع فاقد دیواره‌های جانبی، ترمیم آمالگام یا بیلدآپ‌های پیش‌روکش/پیش‌اندو.',
        en: 'Circumferential Tofflemire/Automatrix: wide preparations missing buccal/lingual box walls, amalgam condensation, or pre-endodontic buildups.',
      },
      {
        fa: 'نوار شفاف مایلار و نوار تفلون (PTFE): کانتورینگ قدامی کلاس III/IV و محافظت از دندان مجاور حین اچ و باندینگ.',
        en: 'Clear Mylar strips & PTFE tape: anterior Class III/IV contouring and adjacent enamel shielding during etching and bonding.',
      },
    ],
    contraindications: [
      {
        fa: 'نوارهای محیطی مسطح (توفلمیر استاندارد) بدون رینگ یا کانتورینگ در کامپوزیت کلاس II به تنهایی کانتکت باز یا پهن ایجاد می‌کنند.',
        en: 'Flat circumferential bands alone without active separation typically yield open or overly broad contacts in Class II composites.',
      },
      {
        fa: 'رینگ‌های با فنر مستهلک یا چنگک کج نباید مصرف شوند زیرا نوار را به داخل باکس جمع می‌کنند؛ نوارهای فلزی تاخورده نیز یک‌بارمصرف‌اند و نباید صاف شوند.',
        en: 'Deformed rings with fatigued recoil must be retired, and creased single-use metal bands should be discarded rather than re-flattened.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'فورسپس رینگ تفکیک‌کننده با نوک قفل‌شونده، رتینر توفلمیر و پنس قفل‌دار',
        en: 'Dedicated separation ring forceps, Tofflemire retainer, and locking cotton pliers',
      },
      {
        fa: 'برنیشر توپی کوچک برای کانتورینگ تماس و تیغه ۱۲/گینگوال مارجین تریمر',
        en: 'Small ball burnisher for contact adaptation and #12 blade / gingival margin trimmer',
      },
    ],
    instrumentRefs: ['inst-sectional-ring', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'نوارهای سکشنال آناتومیک (استاندارد و پیش‌بنددار عمیق)، نوار توفلمیر، نوار مایلار و نوار PTFE',
        en: 'Pre-contoured sectional bands (standard and deep-apron), Tofflemire bands, Mylar strips, and PTFE tape',
      },
      {
        fa: 'وج‌های آناتومیک چوبی، وج پلاستیکی منعطف V-شکل و وج‌های الاستیک',
        en: 'Anatomical wooden wedges, flexible contoured plastic wedges, and elastic wedges',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'بازرسی تنش فنری رینگ، هم‌ترازی چنگک‌ها و عاری بودن از بقایای رزین/باندینگ سفت‌شده پیش از چیدمان سینی.',
        en: 'Inspect separation ring spring recoil, tine alignment, and absence of cured resin/adhesive debris prior to setup.',
      },
      {
        fa: 'اطمینان از روان بودن دوک رتینر توفلمیر و بسته‌بندی استریل اتوکلاو ابزارهای چندبارمصرف؛ باندها، وج‌ها و مایلار یک‌بارمصرف‌اند.',
        en: 'Check smooth Tofflemire spindle function and sterile autoclave packaging for reusable rings/retainers; bands, wedges, and Mylar are strictly single-use.',
      },
    ],
    contentSections: [
      {
        id: 'rest-matrix-systems-sec-overview',
        domain: 'overview',
        title: { fa: '۱. طراحی ابزار و بیومکانیک ایجاد کانتکت پروگزیمال', en: '1. Instrument Design & Proximal Contact Biomechanics' },
        body: {
          fa: 'برخلاف آمالگام که با فشار کندانسور باند را به دندان همسایه می‌فشارد، کامپوزیت رزین خمیری‌شکل برای جبران ضخامت نوار فلزی به دو عامل متکی است: (۱) نوار پیش‌خمیده‌شده (Pre-contoured) که انحنای باکو-لینگوال و جینجیوو-اکلوزال طبیعی بسازد و (۲) نیروی جداسازی فعال از سوی وج و رینگ که پیش از کیورینگ فاصله بین‌دندانی را به اندازه ضخامت باند باز کند.',
          en: 'Unlike condensed amalgam, paste resin composite cannot push a band toward the adjacent tooth. Tight anatomical contact requires both a pre-contoured band recreating natural buccal-lingual and occluso-gingival curvature and active interdental separation from a wedge and separation ring exceeding band thickness.',
        },
        clinicalNote: {
          fa: 'نوارهای سکشنال آناتومیک نسبت به نوارهای مسطح، کانتکت نقطه‌ای‌تر و پروفیل خروج طبیعی‌تر ایجاد کرده و نیاز به تراش اصلاحی مارژینال ریج را کم می‌کنند.',
          en: 'Pre-contoured sectional bands create tighter physiological contacts and require less marginal-ridge sculpting than flat bands.',
        },
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-matrix-systems-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب بین سکشنال، توفلمیر، مایلار و انواع وج', en: '2. Selection: Sectional vs. Tofflemire vs. Mylar & Wedge Types' },
        body: {
          fa: 'انتخاب سیستم ماتریکس و نوع وج بر اساس وسعت باکو-لینگوال باکس، عمق جینجیوال، وجود تقعر ریشه و مورفولوژی آمبراژور تعیین می‌شود.',
          en: 'Matrix and wedge choice depends on buccolingual box extension, gingival depth, root concavities, and embrasure morphology.',
        },
        bullets: [
          {
            fa: 'سکشنال + رینگ: استاندارد کلاس II کامپوزیت؛ از نوارهای پیش‌بنددار عمیق (Deep-extension) در باکس‌های زیرلثه‌ای بهره ببرید.',
            en: 'Sectional + ring: gold standard for Class II composite; choose deep-apron bands for subgingival proximal boxes.',
          },
          {
            fa: 'توفلمیر / اتوماتریکس محیطی: زمانی که دیواره‌های باکال/لینگوال از دست رفته‌اند، برای آمالگام یا دندان انتهایی فاقد مجاور دیستال.',
            en: 'Circumferential (Tofflemire/Automatrix): indicated when buccal/lingual box walls are absent, for amalgam, or terminal distal molars.',
          },
          {
            fa: 'وج چوبی با جذب رطوبت کمی متورم و محکم می‌شود؛ وج پلاستیکی V-شکل راحت‌تر با تقعر ریشه سازگار است؛ روش دووجهی (Dual wedging) یا تفلون برای باکس عریض به کار می‌رود.',
            en: 'Wooden wedges provide rigid separation; contoured plastic wedges follow root concavities cleanly; dual wedging/PTFE seals wide embrasures.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-matrix-systems-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ابزار و کنتراندیکاسیون‌ها', en: '3. Instrument Limitations & Contraindications' },
        body: {
          fa: 'تقعر عمیق ریشه (مانند مزیال پرمولر اول بالا) یا نبود تکیه‌گاه باکولینگوال برای چنگک رینگ می‌تواند موجب نشت یا جمع‌شدن باند به داخل باکس شود.',
          en: 'Pronounced root concavities (e.g., mesial of maxillary first premolars) or missing buccal/lingual walls prevent standard ring-only adaptation.',
        },
        bullets: [
          {
            fa: 'در تقعر عمیق ریشه، وج مستقیم به تنهایی مرکز باکس را نمی‌بندد و نیازمند بسته‌بندی تکمیلی با نوار تفلون (PTFE) یا وج مضاعف است.',
            en: 'Straight wedges leave a central gap across root concavities unless supplemented with PTFE tape or custom wedging.',
          },
          {
            fa: 'توفلمیر دوک‌دار ممکن است با کلمپ رابردم خلفی تداخل کند؛ در این حالت اتوماتریکس بی‌رتینر یا باند سکشنال ارجح است.',
            en: 'Tofflemire spindles often collide with molar rubber dam clamps; use retainerless circumferential or sectional systems instead.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-matrix-systems-sec-patient',
        domain: 'patientAssessment',
        completenessStatus: 'not-applicable',
        title: { fa: '۴. ارزیابی بیمار (غیرقابل اعمال برای ابزار — ارجاع به راهنمای پروسیجر)', en: '4. Patient Assessment (Not Applicable to Standalone Instrument — See Procedure Guides)' },
        body: {
          fa: 'ارزیابی وضعیت سیستمیک، حیات پالپ، بایت‌وینگ و اکلوژن در راهنماهای پروسیجر مادر (خلفی کلاس I/II و قدامی کلاس III/IV) انجام می‌شود. این راهنما منحصراً بر طراحی، سایزبندی، کاربری و استریلیزاسیون ابزارهای ماتریکس تمرکز دارد.',
          en: 'Patient systemic, pulpal, bitewing, and occlusal assessments belong in the parent procedural guides (Posterior Class I/II and Anterior Class III/IV Composite). This instrument guide covers design, sizing, handling, and sterilization only.',
        },
      },
      {
        id: 'rest-matrix-systems-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. بازرسی پیش‌ازکار، سایزبندی و قفل فورسپس', en: '5. Pre-Use Inspection, Sizing & Forceps Lock' },
        body: {
          fa: 'پیش از ورود به دهان، هم‌ترازی نوار با ارتفاع مارژینال ریج مجاور و قفل ایمن رینگ در فورسپس باید بررسی شوند.',
          en: 'Verify band height relative to the adjacent marginal ridge and secure ring-to-forceps engagement before intraoral placement.',
        },
        bullets: [
          {
            fa: 'لبه اکلوزالی نوار تنها حدود ۰.۵ تا ۱ میلی‌متر بالاتر از مارژینال ریج مجاور قرار گیرد تا دید و دسترسی سر لایت‌گاید مسدود نشود.',
            en: 'Choose band height ~0.5–1 mm above the adjacent marginal ridge so it guides height without blocking light-curing access.',
          },
          {
            fa: 'چک کردن شیارهای فورسپس رینگ جهت اطمینان از نلغزیدن و پرتاب نشدن رینگ حین باز شدن.',
            en: 'Verify forceps beaks engage ring notches cleanly so the compressed ring cannot slip or spring loose.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-matrix-systems-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. ترتیب استاندارد استقرار، برنیش و خارج‌سازی افقی', en: '6. Stepwise Seating, Burnishing & Lateral Removal' },
        body: {
          fa: 'ترتیب دقیق نوار ← وج ← رینگ ← برنیش ← خروج افقی نوار پس از کیورینگ، هم مهروموم جینجیوال و هم یکپارچگی مارژینال ریج تازه را حفظ می‌کند.',
          en: 'Sequencing band, wedge, ring, gentle burnishing, and post-cure lateral band withdrawal protects both gingival seal and fresh ridge integrity.',
        },
        bullets: [
          {
            fa: 'قرارگیری نوار کمی اپیکالی‌تر از مارجین جینجیوال و وارد کردن وج از آمبراژور عریض‌تر (معمولاً لینگوال) بدون له کردن شیت رابردم.',
            en: 'Seat band just apical to the gingival floor and insert wedge from the wider embrasure (typically lingual) without trapping dam rubber.',
          },
          {
            fa: 'نشاندن چنگک‌های رینگ دقیقاً روی وج بر دیواره‌های سالم دندان و برنیش ملایم شکم نوار به دندان مجاور با برنیشر توپی.',
            en: 'Seat ring tines directly over the wedge against sound tooth walls and gently burnish band convexity against the adjacent contact.',
          },
          {
            fa: 'پس از کیور: برداشت رینگ ← وج ← کشیدن افقی (باکولینگوال) نوار؛ دور انداختن نوار/وج در سطل تیز و برنده و ارسال رینگ و فورسپس به استریل.',
            en: 'Post-cure: remove ring, then wedge, slide band laterally out; discard single-use band/wedge in sharps and reprocess rings/forceps.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative', 'cdc-infection'],
      },
      {
        id: 'rest-matrix-systems-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت پیش از باند و پس از اتوکلاو', en: '7. Pre-Bonding & Sterilization Quality Control' },
        body: {
          fa: 'آزمون لمسی کف باکس پیش از اچ/باند و بازرسی رینگ پس از استریل، دو سد کنترلی اصلی این ابزارها هستند.',
          en: 'Tactile gingival floor verification before etching and post-autoclave spring inspection serve as core quality checks.',
        },
        bullets: [
          {
            fa: 'عدم نفوذ نوک سوند بین باند و کف جینجیوال باکس و مشاهده تماس نقطه‌ای شکم نوار با دندان مجاور پیش از اچینگ.',
            en: 'Zero explorer gap between band and gingival seat plus visible band convexity touching adjacent tooth before etching.',
          },
          {
            fa: 'بررسی سلامت چنگک‌های سیلیکونی/فلزی رینگ پس از اتوکلاو (عاری از سوختگی حرارتی، خوردگی یا رزین باقی‌مانده) مطابق IFU.',
            en: 'Inspect autoclaved rings for intact silicone/metal tines, zero corrosion, and zero resin residue per IFU.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-matrix-systems-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع ابزارگذاری و نگهداری', en: '8. Common Handling & Maintenance Errors' },
        body: {
          fa: 'بسیاری از کانتورهای معیوب پروگزیمال ناشی از فشار بیش‌ازحد وج یا نشستن چنگک رینگ روی حفره بدون دیواره است.',
          en: 'Most defective proximal contours arise from over-wedging or seating ring tines inside unsupported wide boxes.',
        },
        bullets: [
          {
            fa: 'فرو بردن وج خیلی بزرگ که نوار را مقعر کرده و کمر باریک در طوق ترمیم می‌سازد.',
            en: 'Over-wedging, pushing the cervical matrix concave into the box.',
          },
          {
            fa: 'اتوکلاو کردن رینگ‌ها پیش از پاکسازی کامل بقایای ادهزیو یا کامپوزیت که شیارها را مسدود می‌کند.',
            en: 'Autoclaving rings before ultrasonically removing adhesive/composite residue.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'cdc-infection'],
      },
      {
        id: 'rest-matrix-systems-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی لغزش رینگ، تقعر ریشه و گیر کردن باند', en: '9. Troubleshooting Ring Slippage, Concavities & Stuck Bands' },
        body: {
          fa: 'دندان‌های مخروطی کوتاه، تقعر ریشه و قفل شدن فلاش رزین دور باند نیاز به مداخله اصلاحی هدفمند دارند.',
          en: 'Short conical crowns, root depressions, and cured resin flash locking the band require targeted chairside solutions.',
        },
        bullets: [
          {
            fa: 'لغزش رینگ روی تاج کوتاه: انتخاب رینگ چنگک‌عمیق، وج دوگانه یا تثبیت بیرونی با لایه کم‌عمق سد مایع لثه‌ای (Liquid dam) در سطح باکال/لینگوال.',
            en: 'Ring slippage on short teeth: switch to deep-tine rings, dual wedging, or stabilize externally with light-cured liquid dam.',
          },
          {
            fa: 'گیر نوار پس از کیور: پاک کردن فلاش‌های باکال/لینگوال با اسکیلر یا فرز ریز پیش از کشیدن افقی نوار با هموستات.',
            en: 'Band stuck post-cure: remove wrapping buccal/lingual resin flash first, then slide band laterally with a hemostat while supporting the ridge.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-matrix-systems-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی، لبه‌های برنده و کنترل عفونت (CDC)', en: '10. Airway Safety, Sharp Bands & CDC Sterilization' },
        body: {
          fa: 'لبه‌های تیز نوار فلزی می‌توانند پاپیلا را ببرند و قطعات کوچک در غیاب رابردم خطر بلع/آسپیراسیون دارند.',
          en: 'Razor-sharp thin bands can lacerate gingiva, and small wedges/rings pose aspiration risks without rubber dam.',
        },
        bullets: [
          {
            fa: 'در نبود رابردم، بستن نخ ایمنی به رینگ الزامی است؛ وج و نوارهای فلزی به دلیل تیز بودن یک‌بارمصرف بوده و در ظرف تیز و برنده دفع می‌شوند (CDC).',
            en: 'Tie safety floss to rings if dam is absent; discard single-use sharp bands and wedges in sharps/clinical waste (CDC).',
          },
          {
            fa: 'تمیزکاری اولتراسونیک و استریل بسته‌بندی‌شده کلاس B برای رینگ‌ها و رتینرها دقیقاً طبق سقف دمایی IFU.',
            en: 'Ultrasonically clean and steam-sterilize reusable rings and retainers wrapped in pouches strictly within manufacturer IFU cycle limits.',
          },
        ],
        sourceIds: ['cdc-infection', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-matrix-systems-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت نوع ماتریکس، عبور نخ و ردیابی استریل', en: '11. Documenting Matrix Configuration, Floss Check & Sterilization' },
        body: {
          fa: 'ثبت نوع ماتریکس و وضعیت تماس پس از ترمیم، کیفیت بازسازی و ردیابی چرخه استریل ابزارها را مستند می‌سازد.',
          en: 'Charting matrix type, floss contact verification, and pack sterilization logs ensures clinical traceability.',
        },
        bullets: [
          {
            fa: 'ثبت سیستم ماتریکس (سکشنال/توفلمیر/مایلار)، تکنیک وج و عبور نخ دندان با مقاومت طبیعی بدون پله در پرونده.',
            en: 'Document matrix configuration, wedging technique, and smooth post-op floss snap without gingival snagging.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-mx-sec-1',
        title: { fa: 'بخش ۱: شناسایی، سایزبندی و بازرسی پیش از کار', en: 'Section 1: Identification, Sizing & Pre-Use Inspection' },
        items: [
          {
            id: 'rest-mx-p1',
            text: {
              fa: 'انتخاب سیستم متناسب (سکشنال + رینگ برای کلاس II؛ توفلمیر برای تخریب وسیع دیواره‌ها؛ مایلار برای قدامی)',
              en: 'Select matrix by cavity (sectional + ring for Class II; circumferential for missing walls; Mylar for anterior)',
            },
            instrumentRef: 'inst-sectional-ring',
            critical: true,
          },
          {
            id: 'rest-mx-p2',
            text: {
              fa: 'چک سلامت فنر رینگ، نبود ترک/رزین سفت‌شده روی چنگک‌ها و قفل ایمن فورسپس رینگ',
              en: 'Inspect ring recoil, clean tines free of cured resin, uncreased bands, and secure ring-forceps lock',
            },
          },
        ],
      },
      {
        id: 'rest-mx-sec-2',
        title: { fa: 'بخش ۲: کاربری بالینی، وج‌گذاری و ارگونومی', en: 'Section 2: Clinical Handling, Wedging & Ergonomics' },
        items: [
          {
            id: 'rest-mx-s1',
            text: {
              fa: 'نشاندن نوار دقیقاً اپیکالی‌تر از کف جینجیوال (~۰.۵ تا ۱ میلی‌متر بالاتر از مارژینال ریج مجاور)',
              en: 'Seat band just apical to gingival seat (~0.5–1 mm above adjacent marginal ridge)',
            },
            critical: true,
          },
          {
            id: 'rest-mx-s2',
            text: {
              fa: 'ورود وج از آمبراژور عریض‌تر بدون گیر انداختن رابردم و نشاندن رینگ دقیقاً روی شانه وج',
              en: 'Insert wedge from wider embrasure without trapping dam and seat ring tines over wedge',
            },
            critical: true,
          },
          {
            id: 'rest-mx-s3',
            text: {
              fa: 'تایید مهروموم کف باکس با سوند و برنیش ملایم ناحیه تماس به دندان همسایه پیش از اچ و باند',
              en: 'Confirm zero gingival gap with explorer and burnish contact belly to adjacent tooth before bonding',
            },
            instrumentRef: 'inst-sectional-ring',
          },
        ],
      },
      {
        id: 'rest-mx-sec-3',
        title: { fa: 'بخش ۳: خروج افقی، استریلیزاسیون و نگهداری (CDC)', en: 'Section 3: Removal, Sterilization & Maintenance (CDC)' },
        items: [
          {
            id: 'rest-mx-s4',
            text: {
              fa: 'خروج رینگ و وج، کشیدن افقی نوار بدون آسیب به مارژینال ریج، دفع یک‌بارمصرف باند/وج و استریل کلاس B رینگ/رتینر',
              en: 'Remove ring/wedge, slide band laterally, discard single-use band/wedge in sharps, and steam-sterilize rings/retainers per CDC/IFU',
            },
            sourceRef: 'cdc-infection',
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-mx-p1',
        text: {
          fa: 'انتخاب سیستم ماتریکس (سکشنال، توفلمیر یا مایلار) و کنترل کشش رینگ و سلامت چنگک‌ها',
          en: 'Select matrix type (sectional, Tofflemire, Mylar) and inspect ring tension/forceps lock',
        },
        instrumentRef: 'inst-sectional-ring',
      },
      {
        id: 'rest-mx-p2',
        text: {
          fa: 'بررسی مسیر عبور وج بدون له شدن رابردم یا آسیب به پاپیلای بین‌دندانی',
          en: 'Assess interproximal wedge path without trapping rubber dam sheet or lacerating papilla',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-mx-s1',
        text: {
          fa: 'قرار دادن نوار ماتریکس با لبه اپیکالی دقیقاً زیر لبه جینجیوال باکس',
          en: 'Seat matrix band just apical to gingival cavosurface margin without sulcular trauma',
        },
        critical: true,
      },
      {
        id: 'rest-mx-s2',
        text: {
          fa: 'گذاشتن وج از سمت عریض‌تر آمبراژور برای مهروموم کامل دیواره جینجیوال',
          en: 'Insert wedge from wider embrasure (typically lingual) to seal gingival margin tightly',
        },
        critical: true,
      },
      {
        id: 'rest-mx-s3',
        text: {
          fa: 'قرار دادن رینگ تفکیک‌کننده روی وج و برنیش کردن ملایم ناحیه تماس به دندان مجاور',
          en: 'Seat separation ring over wedge and burnish band smoothly against adjacent contact area',
        },
        instrumentRef: 'inst-sectional-ring',
      },
      {
        id: 'rest-mx-s4',
        text: {
          fa: 'خارج‌سازی افقی نوار، دفع یک‌بارمصرف باند/وج و پاکسازی/استریل رینگ و رتینر',
          en: 'Withdraw band laterally, dispose single-use components in sharps, and sterilize reusable rings/retainers',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'عدم عبور نوک سوند بین باند ماتریکس و کف باکس جینجیوال و تایید تماس چشمی با دندان مجاور.',
        en: 'Zero gap between matrix band and gingival margin on explorer inspection, with visible adjacent contact.',
      },
    ],
    troubleshooting: [
      {
        fa: 'لغزش رینگ در تاج کوتاه: استفاده از رینگ چنگک‌عمیق، وج مضاعف با نوار تفلون یا تثبیت بیرونی با سد مایع لثه‌ای.',
        en: 'Ring slippage on short crowns: switch to deep-tine ring, dual wedging with PTFE, or external liquid dam stabilization.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت استفاده از سیستم ماتریکس، نوع وج و عبور نخ دندان پس از ترمیم در پرونده.',
        en: 'Document matrix configuration, wedge type, and post-treatment floss contact check in notes.',
      },
    ],
    warnings: [
      {
        fa: 'از کشش عمودی نوار فلزی پس از کیور خودداری کنید؛ نوار را با حمایت ریج به صورت طرفی خارج نمایید.',
        en: 'Slide matrix band laterally out through embrasure rather than pulling aggressively straight occlusally.',
      },
    ],
    safetyNotes: [
      {
        fa: 'نوارهای فلزی و وج‌ها یک‌بارمصرف هستند؛ رینگ و رتینر پیش از اتوکلاو باید عاری از رزین و خون شوند (CDC).',
        en: 'Treat bands/wedges as single-use sharps; clean reusable rings/retainers ultrasonically prior to wrapped sterilization (CDC).',
      },
    ],
    commonMistakes: [
      {
        fa: 'فشار بیش‌ازحد وج که باعث مقعر شدن نوار یا افتادن چنگک رینگ به داخل باکس عریض می‌شود.',
        en: 'Over-wedging causing cervical concavity or ring tines collapsing into wide proximal boxes.',
      },
    ],
    sourceIds: ['sturdevant-operative', 'summitt-operative', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['matrix', 'wedge', 'sectional', 'tofflemire', 'ماتریکس'],
  }),

  // 6. Rubber Dam Isolation (Procedure Guide)
  buildGuide({
    id: 'rest-rubber-dam',
    specialtyId: 'restorative',
    subcategoryId: 'rest-rubber-dam',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ایزولاسیون رابردم در دندانپزشکی ترمیمی (کوادرانت، سرویکال و اسپلیت‌دم)',
      en: 'Restorative Rubber Dam Isolation (Quadrant, Cervical & Split-Dam)',
    },
    englishTerminology: 'Quadrant Restorative Dam, Cervical Clamps & Split-Dam',
    summary: {
      fa: 'پروتکل نصب رابردم ترمیمی شامل الگوی سوراخ‌گذاری کوادرانت، انتخاب کلمپ لنگر و سرویکال (Brinker / #212)، بستن نخ ایمنی کلمپ، اینورژن طوق، آب‌بندی با PTFE/سد مایع، اسپلیت‌دم و غربالگری لاتکس.',
      en: 'Restorative rubber dam protocol covering quadrant arch spacing, anchor and cervical clamps (Brinker/#212), mandatory bow floss tie, sulcus inversion, PTFE/liquid dam sealing, split-dam modification, and latex allergy screening.',
    },
    description: {
      fa: 'نصب استاندارد رابردم چنددندانی، سرویکال یا اصلاح‌شده برای حذف کامل بزاق، خونریزی شیار لثه و بخار تنفسی در ترمیم‌های چسبنده همراه با حفاظت راه هوایی.',
      en: 'Multi-tooth quadrant, cervical Class V, and modified split-dam isolation eliminating saliva, hemorrhage, and breath humidity during adhesive dentistry while safeguarding the airway.',
    },
    purpose: {
      fa: 'بهینه‌سازی دوام باند رزین عاج و مینا، فراهم کردن دسترسی آزاد برای وج و رینگ ماتریکس و جلوگیری از آسپیراسیون کلمپ یا قطعات ترمیمی.',
      en: 'Maximize resin bond durability, provide unobstructed quadrant matrix access, and eliminate foreign-body aspiration risks.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Layers',
    indications: [
      {
        fa: 'تمامی ترمیم‌های چسبنده مستقیم کامپوزیت (کلاس I تا V)، تعمیرات موضعی، حفرات عمیق/VPT و سمان‌گذاری رزینی.',
        en: 'All direct adhesive composite restorations (Class I–V), repairs, deep caries/VPT procedures, and resin cementation.',
      },
      {
        fa: 'ضایعات سرویکال کلاس V/NCCL مجاور لثه نیازمند رتراکسیون با کلمپ‌های Brinker B4 یا #212 تثبیت‌شده با کامپاند.',
        en: 'Cervical Class V/NCCL defects requiring gingival retraction with Brinker B4 or compound-stabilized #212 clamps.',
      },
    ],
    contraindications: [
      {
        fa: 'حساسیت تاییدشده به لاتکس (استفاده اجباری از شیت نیتریل/بدون لاتکس؛ شیت لاتکس ممنوع است).',
        en: 'Confirmed natural rubber latex allergy (strictly substitute nitrile/non-latex sheets; latex is contraindicated).',
      },
      {
        fa: 'انسداد شدید مجرای بینی با ناتوانی تنفس از بینی یا نشاندن مستقیم فک کلمپ فلزی بر روی لبه سرامیکی شکننده یا اباتمنت ایمپلنت.',
        en: 'Complete nasal obstruction prohibiting safe sealing, or direct metal clamp seating onto thin porcelain margins or implant abutments.',
      },
    ],
    patientFactors: [
      {
        fa: 'غربالگری آلرژی لاتکس، ارزیابی تنفس بینی، رفلکس تهوع و بی‌حسی لثه لینگوال/پالاتال دندان لنگر پیش از نشاندن کلمپ.',
        en: 'Screen latex allergy, assess nasal breathing and gag reflex, and anesthetize palatal/lingual gingiva around the anchor tooth.',
      },
      {
        fa: 'تست عبور نخ دندان از تمام فواصل کوادرانت برای اطمینان از نبود کلکولوس یا لبه تیز پاره کننده شیت.',
        en: 'Pre-floss quadrant contacts to detect sharp overhangs or calculus that could tear interdental septa.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'پانچ تیز آینزورث، شابلون قوس، فریم یانگ و فورسپس کلمپ رابردم',
        en: 'Sharp Ainsworth punch, arch stamp/template, Young frame, and clamp forceps',
      },
      {
        fa: 'کلمپ‌های لنگر بال‌دار/بی‌بال، کلمپ سرویکال (Brinker/#212) و ابزار کند اینورژن طوق',
        en: 'Winged/wingless anchor clamps, cervical retractors (Brinker/#212), and blunt plastic inversion instrument',
      },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'شیت رابردم مدیوم/هوی (نیتریل فاقد لاتکس یا لاتکس)، نخ دندان موم‌دار و تثبیت‌کننده Wedjet',
        en: 'Medium/heavy non-latex (nitrile) or latex dam sheet, waxed floss, and elastic stabilizing cord (Wedjet)',
      },
      {
        fa: 'نوار تفلون PTFE، سد مایع لثه‌ای (Liquid dam)، لوبریکنت محلول در آب و کامپاند ترموپلاستیک',
        en: 'PTFE tape, light-cured liquid dam, water-soluble lubricant, and modeling compound for #212 clamps',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'تست تیزی پانچ روی گوشه شیت برای اطمینان از سوراخ گرد بدون پلیسه و بررسی قفل روان فورسپس کلمپ.',
        en: 'Test punch on scrap sheet edge for clean circular cuts without nicks, and verify smooth clamp-forceps release.',
      },
    ],
    contentSections: [
      {
        id: 'rest-rubber-dam-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق ایزولاسیون کوادرانت در دندانپزشکی ترمیمی', en: '1. Quadrant Restorative Isolation Rationale' },
        body: {
          fa: 'در ترمیم‌های چسبنده، ایزولاسیون چنددندانی کوادرانتی (از یک دندان خلفی‌تر از دندان هدف تا کانین یا پرمولر مقابل) دسترسی مستقیم برای وج‌گذاری، رینگ ماتریکس و تطبیق ارتفاع مارژینال ریج با دندان‌های همسایه را فراهم کرده و هم‌زمان بزاق، خونریزی شیار لثه و آئروسل را حذف می‌کند.',
          en: 'Multi-tooth quadrant isolation (one tooth distal to the operative site extending anteriorly to the contralateral incisor/canine) exposes essential landmarks for marginal ridge alignment and unobstructed matrix/ring placement while eliminating saliva, crevicular fluid, and aerosols.',
        },
        clinicalNote: {
          fa: 'شیت با ضخامت متوسط یا ضخیم (Medium/Heavy) جمع‌کنندگی بافتی بهتر، مقاومت بالاتر حین وج‌گذاری و اینورژن قابل اعتمادتر ایجاد می‌کند.',
          en: 'Medium- or heavy-gauge sheets provide superior tissue retraction, wedge tear resistance, and reliable cervical inversion.',
        },
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای بالینی: کوادرانت، کلمپ‌های سرویکال و اسپلیت‌دم', en: '2. Clinical Modes: Quadrant, Cervical Class V & Split-Dam' },
        body: {
          fa: 'تنوع شرایط کلینیکی از کلاس II تا ضایعات طوقی یا بریج‌های متصل، انتخاب تکنیک متناسب را می‌طلبد.',
          en: 'Case anatomy determines whether standard quadrant isolation, cervical retraction clamps, or split-dam adaptation is indicated.',
        },
        bullets: [
          {
            fa: 'کوادرانت خلفی استاندارد: نشاندن کلمپ روی یک دندان دیستال‌تر از دندان تحت درمان تا کمان با رینگ ماتریکس تداخل نکند و تثبیت قدامی با Wedjet.',
            en: 'Posterior quadrant: clamp one tooth distal to the operative site so the clamp bow stays clear of sectional rings, securing anteriorly with a Wedjet.',
          },
          {
            fa: 'ایزولاسیون کلاس V / طوقی: استفاده از کلمپ Brinker (مثل B4) یا کلمپ ۲۱۲ با تثبیت دو پایه کمان توسط کامپاند سبز روی سطوح اکلوزال مجاور برای لثه‌بندی ملایم اپیکالی‌تر از ضایعه.',
            en: 'Cervical Class V / NCCL: seat Brinker (e.g., B4) or #212 clamp stabilized on adjacent teeth with thermoplastic compound to retract free gingiva ~0.5–1 mm apical to the margin.',
          },
          {
            fa: 'تکنیک اسپلیت‌دم (Split-Dam): برای بریج‌های متصل یا روکش‌های سرامیکی مجاور، پانچ سوراخ‌های متصل و آب‌بندی اطراف با سد مایع/PTFE بدون فشار فلزی روی پرسلن.',
            en: 'Split-dam: connect adjacent punch holes across splinted bridges or fragile ceramic margins and seal peripherally with liquid dam or PTFE tape.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌ها', en: '3. Contraindications & Anatomic Limitations' },
        body: {
          fa: 'حساسیت به لاتکس، انسداد مجرای تنفس بینی و تاج‌های فاقد آندرکات مشخص، اصلی‌ترین محدودیت‌های نصب معمول رابردم هستند.',
          en: 'Latex allergy, severe nasal airway obstruction, and unretentive conical crowns define the principal limitations of conventional dam seating.',
        },
        bullets: [
          {
            fa: 'آلرژی لاتکس: استفاده صرف از شیت‌های نیتریل یا ایزوپرن غیرلاتکس و دستکش فاقد لاتکس.',
            en: 'Latex hypersensitivity: use non-latex nitrile or polyisoprene sheets and latex-free gloves exclusively.',
          },
          {
            fa: 'تاج کوتاه بدون آندرکات یا ضایعه زیرلثه‌ای خیلی عمیق: جایگزینی با کلمپ مایل زیرلثه‌ای (Subgingival clamp) یا تعدیل ایزولاسیون/افزایش طول تاج.',
            en: 'Short conical crowns or deep subgingival defects: use subgingival-reaching clamps or evaluate surgical margin exposure/cord control.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'little-falace'],
      },
      {
        id: 'rest-rubber-dam-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، بی‌حسی و آماده‌سازی تماس‌ها', en: '4. Patient Triage, Palatal Anesthesia & Pre-Flossing' },
        body: {
          fa: 'اطمینان از بی‌حسی پاپیلای لینگوال/پالاتال دندان لنگر و آزمون عبور نخ پیش از پانچ، مانع درد فشاری و پارگی شیت می‌شود.',
          en: 'Confirming palatal/lingual soft-tissue anesthesia on the anchor tooth and pre-flossing contacts prevent discomfort and septum tearing.',
        },
        bullets: [
          {
            fa: 'تایید غربالگری لاتکس، بررسی راه تنفس بینی و تعیین علامت دست بیمار برای توقف در صورت نیاز.',
            en: 'Verify latex screening, nasal airway patency, and agree on a hand-raise pause signal before placement.',
          },
          {
            fa: 'عبور نخ دندان موم‌دار از کانتکت‌های کوادرانت جهت شناسایی لبه‌های تیز ترمیم‌های قدیمی.',
            en: 'Pass waxed floss through quadrant contacts first to detect sharp restorations that could tear the dam.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'little-falace'],
      },
      {
        id: 'rest-rubber-dam-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. بستن نخ ایمنی کلمپ، پانچ و لوبریکنت', en: '5. Floss Safety Ligation, Punching & Water-Soluble Lubrication' },
        body: {
          fa: 'بستن نخ دندان بلند به کمان کلمپ پیش از هرگونه ورود به دهان، اقدام الزامی پیشگیری از آسپیراسیون است؛ همچنین هرگز از وازلین استفاده نکنید.',
          en: 'Securing a long floss safety tie through the clamp bow prevents aspiration; water-soluble lubricants must replace petroleum jelly.',
        },
        bullets: [
          {
            fa: 'بستن گره نخ دندان موم‌دار به کمان کلمپ پیش از امتحان در دهان؛ پانچ سوراخ‌ها مطابق شابلون قوس (سوراخ بزرگ‌تر برای دندان کلمپ‌شده).',
            en: 'Tie waxed floss through the clamp bow before any intraoral trial; punch holes along an arch stamp with the largest aperture for the molar anchor.',
          },
          {
            fa: 'آغشته‌سازی پشت شیت تنها با لوبریکنت محلول در آب (پرهیز از وازلین نفتی که لاتکس را تخریب و باندینگ را آلوده می‌کند).',
            en: 'Lubricate sheet underside lightly with water-soluble gel only (never petrolatum, which degrades latex and ruins bonding).',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی نصب کوادرانت، اینورژن طوق و آب‌بندی', en: '6. Quadrant Seating, Cervical Inversion & Sealing Sequence' },
        body: {
          fa: 'نصب صحیح، عبور کامل سپتوم‌ها به زیر کانتکت با نخ دندان و اینورژن لبه طوقی به داخل شیار لثه را می‌طلبد.',
          en: 'Proper placement passes every septum cleanly beneath contacts with floss and tucks the dam collar into the gingival sulcus.',
        },
        bullets: [
          {
            fa: 'نشاندن کلمپ روی چهار نقطه طوقی دندان لنگر (روی مینا، نه روی لثه) با فورسپس و تایید ثبات با فشار ملایم به کمان.',
            en: 'Seat clamp beneath height of contour with four-point enamel contact (never on gingiva) and check rock-solid stability.',
          },
          {
            fa: 'کشیدن شیت روی باله‌ها/کمان کلمپ، عبور هر سپتوم با نخ دندان (با خروج افقی یک سر نخ)، نصب فریم یانگ و تثبیت قدامی با Wedjet.',
            en: 'Stretch sheet over clamp, floss interproximal septa cleanly past contacts, attach frame, and lock anterior end with Wedjet.',
          },
          {
            fa: 'اینورژن لبه طوقی به داخل شیار لثه با ابزار کند و هوای ملایم و آب‌بندی درزهای عمیق با نوار PTFE یا سد مایع لثه‌ای (Liquid dam).',
            en: 'Invert cervical dam edges into sulcus using blunt instrument and gentle air; seal deep crevices with PTFE tape or liquid dam.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت ایزولاسیون', en: '7. Isolation Quality Control Checkpoints' },
        body: {
          fa: 'مهروموم خشک اطراف تمام طوق‌های داخل کوادرانت و سلامت سپتوم‌ها پیش از اچینگ باید تایید شود.',
          en: 'Verify complete cervical dryness across all isolated teeth and intact interproximal septa before etching.',
        },
        bullets: [
          {
            fa: 'خشک ماندن طوق دندان‌ها پس از جریان هوا بدون نشت بزاق یا خون و دسترسی آزاد برای وج و رینگ.',
            en: 'Cervical margins remain dry under gentle air without crevicular seepage, with clear access for matrix and wedge seating.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع پانچ و کلمپ‌گذاری', en: '8. Common Punching & Clamping Errors' },
        body: {
          fa: 'فاصله نادرست سوراخ‌ها روی الگو، استفاده از پانچ کند یا قرارگیری فک کلمپ روی بافت لثه عامل بیشتر نشت‌ها، پارگی شیت و درد حین کار بیمار هستند.',
          en: 'Misspaced punch holes, dull punch dies, and gingival clamp impingement account for most rubber dam leaks, sheet tears, and intraoral patient discomfort.',
        },
        bullets: [
          {
            fa: 'سوراخ‌های بیش‌ازحد نزدیک (کشیدگی و نشت طوق) یا خیلی دور (جمع‌شدن چین اضافی بین دندان‌ها) و استفاده از وازلین به عنوان لوبریکنت.',
            en: 'Holes too close (cervical leakage) or too far apart (bunching folds), and using petroleum lubricants that contaminate dentin.',
          },
          {
            fa: 'جا گذاشتن تکه پاره‌شده شیت در شیار لثه هنگام خروج عجولانه بدون بررسی تعداد سپتوم‌ها.',
            en: 'Leaving torn rubber fragments inside the gingival sulcus by cutting septa carelessly without inspecting the removed sheet.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی نشت جینجیوال، پارگی شیت و تداخل کمان', en: '9. Troubleshooting Leakage, Tears & Bow Interference' },
        body: {
          fa: 'نشت محدود جینجیوال یا تداخل کمان کلمپ با رینگ سکشنال معمولاً نیازی به تعویض کامل شیت ندارد و با اقدامات اصلاحی موضعی قابل رفع است.',
          en: 'Focal cervical seepage or clamp-bow collision with sectional matrix rings rarely requires replacing the entire dam and can be resolved quickly chairside.',
        },
        bullets: [
          {
            fa: 'نشت بزاق در باکس عمیق: بسته‌بندی نوار PTFE در طوق، بستن گره نخ دندان یا آب‌بندی بیرونی با سد مایع نورکیور.',
            en: 'Deep cervical seepage: pack PTFE tape, ligate with floss, or seal exterior gap with light-cured liquid dam.',
          },
          {
            fa: 'تداخل کمان کلمپ با رینگ سکشنال: انتقال کلمپ یک دندان خلفی‌تر یا جایگزینی کلمپ با Wedjet یا کلمپ بی‌بال کم‌ارتفاع.',
            en: 'Bow collision with sectional ring: shift clamp one tooth distally, switch to low-profile wingless clamp, or retain with Wedjet.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-rubber-dam-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی و شمارش سپتوم‌ها در پایان کار', en: '10. Airway Protection & Post-Removal Septum Inspection' },
        body: {
          fa: 'بستن نخ ایمنی به کمان کلمپ و بازبینی شیت بریده‌شده هنگام خروج، از حوادث آسپیراسیون و آبسه لثه ناشی از جسم خارجی پیشگیری می‌کند.',
          en: 'Ligating the clamp bow and inspecting the removed dam sheet eliminate clamp aspiration and retained-rubber periodontal abscesses.',
        },
        bullets: [
          {
            fa: 'هرگز کلمپ بدون نخ ایمنی را وارد دهان نکنید؛ دستمال کاغذی زیر شیت برای حفاظت پوست و قرارگیری سوپاپ بزاق زیر شیت را رعایت کنید.',
            en: 'Always tie safety floss to the clamp bow; place an absorbent napkin beneath the sheet and route saliva ejection cleanly.',
          },
          {
            fa: 'در پایان کار پس از بریدن سپتوم‌ها، شیت را روی سطح صاف پهن کرده و تایید کنید هیچ تکه‌ای بین دندان‌ها جا نمانده است.',
            en: 'Spread removed dam sheet flat after cutting septa to confirm zero rubber fragments remain interproximally.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'little-falace'],
      },
      {
        id: 'rest-rubber-dam-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی ایزولاسیون و نوع غیرلاتکس', en: '11. Documenting Isolation Span & Non-Latex Status' },
        body: {
          fa: 'ثبت ایزولاسیون کوادرانت، شماره کلمپ و کاربرد شیت فاقد لاتکس نشانگر پایبندی به استاندارد کنترل رطوبت و آلرژی است.',
          en: 'Charting isolated teeth span, clamp ID, and latex-free status confirms adherence to moisture control and allergy protocols.',
        },
        bullets: [
          {
            fa: 'ثبت محدوده کوادرانت، شماره کلمپ/تکنیک اسپلیت‌دم، وضعیت نیتریل بدون لاتکس و سلامت کامل شیت هنگام خروج.',
            en: 'Record isolated span, clamp/split-dam details, nitrile non-latex selection, and intact septum inspection upon removal.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'little-falace'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-rd-sec-1',
        title: { fa: 'بخش ۱: غربالگری آلرژی، بی‌حسی و آزمون نخ', en: 'Section 1: Allergy Screening, Anesthesia & Floss Check' },
        items: [
          {
            id: 'rest-rd-p1',
            text: {
              fa: 'بررسی آلرژی لاتکس (انتخاب نیتریل در صورت شک)، تنفس بینی و بی‌حسی لینگوال/پالاتال دندان لنگر',
              en: 'Screen latex allergy (select nitrile if suspected), check nasal patency, and anesthetize anchor lingual/palatal gingiva',
            },
            critical: true,
          },
          {
            id: 'rest-rd-p2',
            text: {
              fa: 'بستن نخ دندان ایمنی به کمان کلمپ پیش از ورود به دهان و عبور نخ دندان از تماس‌های کوادرانت',
              en: 'Tie safety floss firmly to clamp bow before intraoral trial and pre-floss quadrant contacts',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-rd-sec-2',
        title: { fa: 'بخش ۲: پانچ شیت، لوبریکنت غیرنفتی و تجهیزات', en: 'Section 2: Clean Punching & Operatory Setup' },
        items: [
          {
            id: 'rest-rd-eq1',
            text: {
              fa: 'پانچ سوراخ‌های گرد مطابق شابلون قوس، آماده کردن دستمال محافظ صورت و لوبریکنت محلول در آب (بدون وازلین)',
              en: 'Punch crisp holes per arch template, stage absorbent facial napkin, and use water-soluble lubricant only (never petrolatum)',
            },
          },
        ],
      },
      {
        id: 'rest-rd-sec-3',
        title: { fa: 'بخش ۳: استقرار کلمپ، عبور سپتوم و اینورژن طوق', en: 'Section 3: Clamp Seating, Septum Flossing & Inversion' },
        items: [
          {
            id: 'rest-rd-s1',
            text: {
              fa: 'نشاندن پایدار کلمپ روی مینای دندان لنگر، عبور سپتوم‌ها با نخ دندان و نصب فریم/Wedjet',
              en: 'Seat clamp stably on enamel (off gingiva), floss septa past contacts, and attach frame/Wedjet',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
          },
          {
            id: 'rest-rd-s2',
            text: {
              fa: 'اینورژن طوق به داخل شیار لثه با ابزار کند/هوا و آب‌بندی درز عمیق با PTFE یا سد مایع',
              en: 'Invert dam collar into sulcus with blunt tool/air and seal deep gaps with PTFE tape or liquid dam',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-rd-sec-4',
        title: { fa: 'بخش ۴: خروج کامل، شمارش سپتوم‌ها و مستندسازی', en: 'Section 4: Intact Sheet Check & Documentation' },
        items: [
          {
            id: 'rest-rd-s3',
            text: {
              fa: 'برش و خروج شیت با بررسی کامل نبود تکه جا مانده در شیار و ثبت جزئیات ایزولاسیون در پرونده',
              en: 'Cut septa, inspect removed dam for zero retained fragments in sulcus, and chart isolation details',
            },
            critical: true,
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-rd-p1',
        text: {
          fa: 'بررسی حساسیت بیمار به لاتکس و انتخاب شیت نیتریل فاقد لاتکس در صورت تردید',
          en: 'Screen patient for latex allergy and select nitrile/non-latex dam when needed',
        },
        critical: true,
      },
      {
        id: 'rest-rd-p2',
        text: {
          fa: 'بستن نخ دندان به کمان کلمپ پیش از امتحان داخل دهان برای پیشگیری از آسپیراسیون',
          en: 'Tie dental floss securely around clamp bow before intraoral trial to prevent aspiration',
        },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
      },
      {
        id: 'rest-rd-p3',
        text: {
          fa: 'عبور نخ دندان از کانتکت‌های کوادرانت جهت اطمینان از نبود لبه تیز پاره کننده شیت',
          en: 'Floss quadrant contacts first to ensure smooth passage without snagging sheet',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-rd-s1',
        text: {
          fa: 'پانچ کردن دندان‌های کوادرانت با فاصله مناسب قوس',
          en: 'Punch quadrant teeth with proper arch spacing',
        },
      },
      {
        id: 'rest-rd-s2',
        text: {
          fa: 'نشاندن کلمپ لنگر روی دندان خلفی و عبور سپتوم بین‌دندانی با نخ دندان',
          en: 'Seat anchor clamp, stretch sheet, and floss interdental septa through proximal contacts',
        },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
      },
      {
        id: 'rest-rd-s3',
        text: {
          fa: 'اینورت کردن لبه شیت به داخل شیار لثه با ابزار کند و بستن فریم/آب‌بندی با PTFE',
          en: 'Invert sheet margins into sulcus with blunt tool/air and secure frame / seal deep crevices',
        },
      },
      {
        id: 'rest-rd-s4',
        text: {
          fa: 'برش سپتوم‌ها و بررسی سلامت شیت خارج‌شده جهت نبود قطعه جا مانده در شیار لثه',
          en: 'Remove dam and verify zero rubber fragments remain inside the gingival sulcus',
        },
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'مهروموم خشک سرویکال تمام دندان‌های کوادرانت و وجود دسترسی باز برای وج و ماتریکس.',
        en: 'Dry cervical seal around all isolated teeth with unobstructed matrix/wedge access.',
      },
    ],
    troubleshooting: [
      {
        fa: 'نشت بزاق در باکس جینجیوال عمیق: آب‌بندی با سد مایع لثه‌ای (Liquid dam) یا نوار PTFE.',
        en: 'Salivary seepage around deep box margin: seal gaps with light-cured liquid dam or PTFE tape.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت محدوده ایزولاسیون، شماره کلمپ و نوع بدون لاتکس در پرونده.',
        en: 'Record rubber dam isolation span, clamp ID, and non-latex status in chart.',
      },
    ],
    warnings: [
      {
        fa: 'هرگز کلمپ بدون نخ دندان ایمنی را وارد دهان بیمار نکنید و پس از خروج تعداد سپتوم‌ها را بررسی نمایید.',
        en: 'Never insert a clamp without floss safety ligation, and check for zero retained rubber fragments on removal.',
      },
    ],
    safetyNotes: [
      {
        fa: 'از قرار دادن فک کلمپ روی بافت لثه، پرسلن سرامیکی یا ایمپلنت پرهیز کنید.',
        en: 'Ensure clamp jaws rest on tooth enamel rather than gingiva, porcelain, or implants.',
      },
    ],
    commonMistakes: [
      {
        fa: 'فاصله غلط سوراخ‌های پانچ یا استفاده از وازلین به جای لوبریکنت محلول در آب.',
        en: 'Misspaced punch holes or applying petrolatum lubricants that contaminate resin bonding.',
      },
    ],
    sourceIds: ['sturdevant-operative', 'summitt-operative', 'little-falace'],
    tags: ['rubber dam', 'quadrant', 'brinker', 'split dam', 'رابردم ترمیمی'],
  }),

  // 7. Dental Bonding & Adhesive Systems (Material Guide)
  buildGuide({
    id: 'rest-bonding-systems',
    specialtyId: 'restorative',
    subcategoryId: 'rest-bonding-systems',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'سیستم‌های باندینگ دندانی و ادهزیوها (شیمی، 10-MDP و سازگاری)',
      en: 'Dental Bonding & Adhesive Systems (Chemistry, 10-MDP & Compatibility)',
    },
    englishTerminology: 'Etch-and-Rinse, Self-Etch & 10-MDP Universal Adhesives',
    summary: {
      fa: 'مرجع علمی مواد چسبنده دندانی شامل بیولوژی مینا و عاج، لایه هیبرید ناکابایاشی، طبقه‌بندی بالینی نسل‌ها (۳-مرحله‌ای ER تا یونیورسال)، مکانیسم نانولایه‌گذاری 10-MDP و اچ انتخابی مینا (وان میربیک ۲۰۲۰)، نقش حلال‌ها و ناسازگاری با سمان‌های دوال‌کیور و اوژنول.',
      en: 'Evidence-based adhesive guide covering enamel vs. dentin biology, Nakabayashi hybrid layer, clinical generations from 3-step ER to universal adhesives, 10-MDP nano-layering and selective enamel etching (Van Meerbeek 2020), solvent drying, and dual-cure/eugenol incompatibilities.',
    },
    description: {
      fa: 'مقایسه ساختار سوبستراهای مینا و عاج، استراتژی‌های کاربردی اچ‌اند‌رینز/سلف‌اچ/یونیورسال، نحوه تبخیر حلال‌های استون/اتانول/آب، نگهداری و سازگاری شیمیایی.',
      en: 'Comprehensive reference on adhesive composition, substrate biology, etching mode selection, solvent evaporation, shelf stability, and chemical compatibility.',
    },
    purpose: {
      fa: 'انتخاب مد ادهزیو بهینه (از جمله اچ انتخابی مینا با سیستم یونیورسال حاوی 10-MDP یا سلف‌اچ ملایم)، تبخیر کامل حلال بدون حوضچه و پیشگیری از مهار پلیمریزاسیون.',
      en: 'Select the optimal adhesive strategy (including selective enamel etching with 10-MDP universal or mild self-etch systems), optimize solvent drying, and avoid chemical incompatibility.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 18,
    icon: 'Layers',
    indications: [
      {
        fa: 'باندینگ ترمیم‌های مستقیم رزین کامپوزیت و تعمیر موضعی ترمیم‌های موجود (Repair).',
        en: 'Bonding direct resin composite restorations and localized restoration repairs.',
      },
      {
        fa: 'باندینگ ترمیم‌های غیرمستقیم رزینی (با رعایت اکتیویتور دوال‌کیور در IFU) و سیل کردن/حساسیت‌زدایی عاج نمایان.',
        en: 'Adhesive cementation of indirect restorations (with IFU dual-cure compatibility check) and desensitizing sealing of exposed dentin.',
      },
    ],
    contraindications: [
      {
        fa: 'تماس با سمان‌ها، لاینرها یا پانسمان‌های موقت حاوی اوژنول (ZOE)، که پلیمریزاسیون رادیکال آزاد رزین را مهار می‌کنند.',
        en: 'Direct contact with eugenol-containing temporary cements or bases (ZOE), which inhibit free-radical resin polymerization.',
      },
      {
        fa: 'کاربرد ادهزیو تک‌بطری اسیدی همراه سمان‌های دوال‌کیور/خودسخت‌شونده پایه آمین-پراکسید بدون اکتیویتور دوال‌کیور مجاز IFU.',
        en: 'Pairing acidic single-bottle adhesives with self-/dual-cure resin cements/cores without a manufacturer-specified dual-cure activator.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'میکروبراش‌های تمیز، چاهک مقاوم به نور، پوآر هوای تمیز و دستگاه لایت کیور LED کالیبره',
        en: 'Clean microbrushes, light-shielded mixing well, oil-free air syringe, and calibrated LED curing unit',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'سیستم باندینگ دندانی (۳-مرحله‌ای ER، ۲-مرحله‌ای SE یا یونیورسال حاوی 10-MDP) و اکتیویتور دوال‌کیور در صورت نیاز IFU',
        en: 'Dental adhesive system (3-step ER, 2-step SE, or 10-MDP universal adhesive) and dual-cure activator if required by IFU',
      },
      {
        fa: 'ژل اسید فسفریک ۳۷٪ برای اچ انتخابی مینا یا توتال‌اچ',
        en: '37% phosphoric acid gel for selective enamel etching or total-etch mode',
      },
    ],
    materialRefs: ['mat-universal-adhesive', 'mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'تست پوآر هوا روی گاز خشک جهت نبود قطرات آب یا روغن و بررسی تاریخ انقضا و نگهداری سرد بطری طبق IFU.',
        en: 'Test air syringe onto dry gauze for oil/water-free air and verify bottle expiration and cold storage requirements per IFU.',
      },
      {
        fa: 'شیک کردن بطری در صورت توصیه بروشور و بستن فوری درپوش برای پیشگیری از فرار حلال (به‌خصوص استون).',
        en: 'Shake bottle if directed by IFU and recap immediately after dispensing to prevent volatile solvent loss.',
      },
    ],
    contentSections: [
      {
        id: 'rest-bonding-systems-sec-overview',
        domain: 'overview',
        title: { fa: '۱. بیولوژی مینا و عاج، اسمیرلیر و لایه هیبرید', en: '1. Enamel vs. Dentin Biology & Hybrid Layer Formation' },
        body: {
          fa: 'مینا تقریباً تماماً معدنی (~۹۶٪ وزنی هیدروکسی‌آپاتیت) است و پس از اچ فسفریک الگوی گیر میکرو-مکانیکی بسیار پایداری ایجاد می‌کند (بوناکور ۱۹۵۵). اما عاج بافتی زنده و مرطوب با کلاژن نوع I و توبول‌هایی است که قطر و تراکم آن‌ها به سمت پالپ افزایش می‌یابد و پس از تراش با اسمیرلیر پوشیده می‌شود. ناکابایاشی و همکاران (۱۹۸۲) نشان دادند باندینگ عاج بر نفوذ رزین به شبکه کلاژن دمینرالیزه و تشکیل «لایه هیبرید» استوار است.',
          en: 'Enamel is ~96 wt% mineral and delivers highly reliable micromechanical bonding after phosphoric acid etching (Buonocore 1955). Conversely, dentin is vital, hydrated, and regionally heterogeneous—tubule diameter and wetness increase toward the pulp, and cutting creates a smear layer. Nakabayashi et al. (1982) established that dentin adhesion depends on resin monomer infiltration into exposed collagen to form a resin-dentin hybrid layer.',
        },
        clinicalNote: {
          fa: 'در عاج اسکلروتیک یا پیری، کاهش تراکم توبول‌های باز باعث می‌شود خراش سطحی ملایم و مالش فعال باندینگ برای نفوذ بهتر ضروری باشد.',
          en: 'In hypermineralized sclerotic dentin, gentle bur roughening and active adhesive agitation improve hybrid layer formation.',
        },
        sourceIds: ['buonocore-1955-etch', 'nakabayashi-1982-hybrid', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'rest-bonding-systems-sec-indications',
        domain: 'indications',
        title: { fa: '۲. طبقه‌بندی نسل‌ها، 10-MDP و اچ انتخابی مینا (Van Meerbeek 2020)', en: '2. Adhesive Classification, 10-MDP & Selective Enamel Etching' },
        body: {
          fa: 'وان میربیک و همکاران (۲۰۲۰) ادهزیوها را به دو مسیر اصلی اچ-اند-رینز (۳-مرحله‌ای نسل ۴ و ۲-مرحله‌ای نسل ۵) و سلف-اچ/یونیورسال (۲-مرحله‌ای نسل ۶، ۱-مرحله‌ای نسل ۷ و یونیورسال نسل ۸) دسته‌بندی می‌کنند. سیستم‌های ۳-مرحله‌ای ER، ۲-مرحله‌ای SE ملایم و ادهزیوهای یونیورسال حاوی 10-MDP در مد اچ انتخابی مینا بالاترین ثبات بالینی را نشان داده‌اند.',
          en: 'Van Meerbeek et al. (2020) group dental adhesives into Etch-and-Rinse (3-step/4th gen and 2-step/5th gen) and Self-Etch/Universal (2-step/6th gen, 1-step/7th gen, and universal/8th gen) protocols, highlighting 3-step ER, 2-step mild SE, and 10-MDP universal adhesives with selective enamel etching as clinical benchmarks.',
        },
        bullets: [
          {
            fa: 'شیمی 10-MDP: مونومر 10-MDP با کلسیم هیدروکسی‌آپاتیت باقیمانده پیوند یونی نامحلول به شکل نانولایه‌های مقاوم به هیدرولیز (Ca-MDP Nano-layering) می‌سازد.',
            en: '10-MDP chemistry: forms hydrolytically stable calcium-MDP ionic salts arranged in protective nano-layers on residual hydroxyapatite.',
          },
          {
            fa: 'اچ انتخابی مینا در ادهزیو یونیورسال ملایم (pH ≥ ۲): اچ فسفریک ۳۷٪ روی مینا برای قفل میکرو-مکانیکی حداکثری، و کاربرد سلف-اچ روی عاج برای حفظ کلسیم 10-MDP و پیشگیری از حساسیت.',
            en: 'Selective enamel etching with mild universal adhesives (pH >= 2): phosphoric acid etch strictly on enamel for durable seal, paired with self-etch on dentin to preserve calcium for 10-MDP.',
          },
          {
            fa: 'حلال‌ها: استون بسیار فرار و حساس به خشکی عاج و بازماندن درپوش بطری است؛ اتانول و آب پایدارترند اما به تبخیر دقیق‌تر با جریان هوا طبق IFU نیاز دارند.',
            en: 'Solvents: acetone evaporates rapidly and tolerates little desiccation or uncapped air exposure; ethanol/water formulations demand thorough air-thinning per IFU.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'rest-bonding-systems-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. مهار اوژنول، ناسازگاری دوال‌کیور و تخریب MMPs', en: '3. Contraindications: Eugenol, Acid-Amine Reaction & MMPs' },
        body: {
          fa: 'ترکیبات فنولی اوژنول، اسیدیته ادهزیوهای تک‌بطری روی سمان دوال‌کیور و آب باقیمانده (فعال‌کننده MMPs) سه تهدید اصلی شیمیایی علیه بقای باند هستند.',
          en: 'Phenolic eugenol, acid-amine quenching under dual-cure cements, and residual water triggering MMP collagenolysis represent key chemical failure pathways.',
        },
        bullets: [
          {
            fa: 'پرهیز از ZOE: بقایای اوژنول رادیکال‌های آزاد را مهار و فصل مشترک رزین را نرم می‌کند؛ از پانسمان‌های فاقد اوژنول استفاده کنید.',
            en: 'Avoid eugenol (ZOE): scavenges free radicals and inhibits resin cure; use eugenol-free provisionals before adhesive procedures.',
          },
          {
            fa: 'ناسازگاری دوال‌کیور: در باندینگ‌های اسیدی تک‌بطری همراه سمان‌های دوال‌کیور/خودسخت‌شونده، اکتیویتور دوال‌کیور همان برند را طبق IFU اضافه کنید یا از سیستم ۳-مرحله‌ای/۲-مرحله‌ای غیراسیدی استفاده نمایید.',
            en: 'Dual-cure incompatibility: acidic single-bottle adhesives neutralize tertiary amine initiators in self-/dual-cure resins unless paired with a brand dual-cure activator per IFU or a 3-step/2-step hydrophobic bond.',
          },
          {
            fa: 'تخریب آنزیمی (MMPs) و غشای نیمه‌تراوا در ادهزیوهای تک‌مرحله‌ای آب‌دوست: سیل محیطی مینای سالم و پوشش هیدروفوب/کامپوزیتی دوام باند عاجی را محافظت می‌کند.',
            en: 'MMP activation & water sorption in hydrophilic 1-step adhesives: sound peripheral enamel sealing and timely hydrophobic composite curing protect hybrid layer longevity.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-bonding-systems-sec-patient',
        domain: 'patientAssessment',
        completenessStatus: 'not-applicable',
        title: { fa: '۴. ارزیابی بیمار (غیرقابل اعمال برای ماده — ارجاع به پروسیجر)', en: '4. Patient Assessment (Not Applicable to Standalone Material — See Procedure Guides)' },
        body: {
          fa: 'ارزیابی ریسک پوسیدگی، وضعیت حیات پالپ و آلرژی بیمار در راهنماهای پروسیجر ترمیم مستقیم، خلفی، قدامی و تراش حفره انجام می‌شود. این راهنما بر شیمی سوبسترا، طبقه‌بندی ادهزیو، تبخیر حلال و سازگاری شیمیایی تمرکز دارد.',
          en: 'Patient caries risk, pulp status, and allergy screening belong in the parent procedural guides (Direct, Posterior, Anterior Composite & Cavity Prep). This material guide focuses on substrate chemistry, adhesive modes, solvent management, and compatibility.',
        },
      },
      {
        id: 'rest-bonding-systems-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. نگهداری بطری، شیلد نور و خلوص هوای پوآر', en: '5. Bottle Care, Light Shielding & Air-Line Purity' },
        body: {
          fa: 'چکاندن دیرهنگام ادهزیو در چاهک مقاوم به نور و هوای عاری از رطوبت/روغن کمپرسور از خطاهای پیش‌ازکار جلوگیری می‌کنند.',
          en: 'Delayed dispensing into a light-shielded well and oil-/water-free compressed air prevent premature polymerization or contamination.',
        },
        bullets: [
          {
            fa: 'قطره ادهزیو را دقیقاً لحظه مصرف بریزید و درپوش بطری را بلافاصله ببندید تا استون/اتانول تبخیر نشود.',
            en: 'Dispense adhesive immediately before use in a light-shielded well and recap promptly to avoid solvent loss.',
          },
          {
            fa: 'تست پوآر هوا روی گاز خشک و کنترل رادیومتر لایت کیور پیش از کاربرد.',
            en: 'Verify dry, oil-free air stream on clean gauze and radiometer-checked light output before placement.',
          },
        ],
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-bonding-systems-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی کاربرد، مالش فعال و تبخیر کامل حلال', en: '6. Application Workflow: Active Scrubbing & Solvent Evaporation' },
        body: {
          fa: 'مالش مکانیکی (Active scrubbing) و تبخیر کامل حلال تا توقف موج‌زدن لایه براق، کلید نفوذ مونومر و تبدیل پلیمری بالا است.',
          en: 'Active agitation and thorough air-thinning until liquid movement ceases ensure deep monomer infiltration and complete conversion.',
        },
        bullets: [
          {
            fa: 'اچ انتخابی مینا (در باند یونیورسال/SE) یا پروتکل ER، سپس مالش فعال با میکروبراش روی تمام دیواره‌ها به مدت دقیق IFU.',
            en: 'Perform selective enamel etch (universal/SE) or ER conditioning, then actively scrub adhesive across dentin and enamel for full IFU duration.',
          },
          {
            fa: 'هواگیری ملایم سپس متوسط تا تبدیل به فیلم براق یکنواخت بدون موج و بدون حوضچه در زوایای داخلی، سپس لایت کیور طبق IFU.',
            en: 'Air-thin gently then steadily until rippling stops and zero puddles sit in line angles, then light-cure per IFU.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-bonding-systems-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت فیلم کیورشده پیش از کامپوزیت', en: '7. Cured Adhesive Film Quality Control' },
        body: {
          fa: 'چک بصری جلای یکنواخت پیش از گذاشتن کامپوزیت، نواحی خشک نپوشیده یا حوضچه‌های ضخیم را فاش می‌کند.',
          en: 'Inspecting for uniform gloss prior to composite placement immediately reveals dry unsealed spots or thick resin pooling.',
        },
        bullets: [
          {
            fa: 'سطح عاج و مینا باید کاملاً براق و یکنواخت باشد (لکه مات کدر نیازمند لایه دوم نازک بدون حوضچه و کیور مجدد است).',
            en: 'Cured film appears uniformly glossy without dull matte dry areas or radiolucent corner puddles.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'rest-bonding-systems-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع تکنیک ادهزیو', en: '8. Common Adhesive Application Errors' },
        body: {
          fa: 'دمیدن شدید هوای ناگهانی، تجمع حوضچه در گوشه‌ها و تعمیم زمان‌بندی یک برند به برند دیگر عامل بیشتر شکست‌های باندینگ هستند.',
          en: 'Sudden high-pressure air blasts, corner pooling, and assuming uniform timing across different solvent brands cause most adhesive failures.',
        },
        bullets: [
          {
            fa: 'دمیدن هوای پرفشار بلافاصله پس از مالش که لایه ادهزیو را از روی عاج پاک می‌کند یا باقی گذاشتن حلال در کف حفره.',
            en: 'Blasting full-pressure air onto wet adhesive or leaving unevaporated solvent trapped beneath composite.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-bonding-systems-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی آلودگی بزاق، عاج اسکلروتیک و دسنسیتایزینگ', en: '9. Troubleshooting Contamination & Sclerotic Dentin' },
        body: {
          fa: 'آلودگی بزاقی قبل یا بعد از کیور ادهزیو و عاج شیشه‌ای اسکلروتیک راهکارهای جبرانی مشخصی دارند.',
          en: 'Salivary contamination and hypermineralized sclerotic dentin require stage-appropriate conditioning.',
        },
        bullets: [
          {
            fa: 'آلودگی پیش از کیور: شستشوی کامل، خشک کردن و تکرار کل پروتکل ادهزیو؛ آلودگی پس از کیور: شستشو، تمیزسازی طبق IFU و اعمال مجدد لایه نازک باند.',
            en: 'Uncured contamination: rinse thoroughly, dry, and restart bonding; cured contamination: clean per IFU and reapply a thin adhesive layer.',
          },
          {
            fa: 'عاج اسکلروتیک کلاس V: خراش سطحی ملایم با فرز الماسی ریز پیش از اچ انتخابی مینا و مالش طولانی‌تر ادهزیو.',
            en: 'Sclerotic dentin: lightly freshen glassy surface with fine diamond bur prior to selective enamel etch and prolonged active scrubbing.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'rest-bonding-systems-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی شیمیایی (SDS) و حفاظت در برابر متاکریلات', en: '10. Chemical Safety (SDS) & Methacrylate Precautions' },
        body: {
          fa: 'مونومرهای HEMA/TEGDMA سریعاً از دستکش لاتکس و نیتریل عبور کرده و خطر درماتیت تماسی آلرژیک دارند.',
          en: 'Low-molecular-weight monomers (HEMA/TEGDMA) penetrate latex and nitrile gloves rapidly and sensitize skin/mucosa.',
        },
        bullets: [
          {
            fa: 'اجرای دقیق تکنیک عدم لمس (No-touch)، استفاده از ساکشن نزدیک برای بخار حلال و شستشوی فوری با آب طبق SDS در تماس اتفاقی پوست/مخاط.',
            en: 'Follow strict no-touch technique, position HVE near volatile vapors, and irrigate exposed skin/mucosa promptly per SDS.',
          },
        ],
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-bonding-systems-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی سیستم باندینگ و مد اچ', en: '11. Documenting Adhesive System & Etch Mode' },
        body: {
          fa: 'ثبت برند باندینگ و مد اچینگ برای بررسی حساسیت احتمالی و تصمیم‌گیری تعمیر آینده کاربردی است.',
          en: 'Recording adhesive brand and etching mode guides future sensitivity management and repair compatibility.',
        },
        bullets: [
          {
            fa: 'ثبت برند/نسل ادهزیو، مد کاربردی (Selective/Total/Self-etch) و مصرف اکتیویتور دوال‌کیور در پرونده.',
            en: 'Chart adhesive brand/generation, etching mode (selective/total/self-etch), and any dual-cure activator used.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-bd-sec-1',
        title: { fa: 'بخش ۱: انتخاب ماده، سازگاری و کنترل نگهداری', en: 'Section 1: Material Selection, Storage & Compatibility' },
        items: [
          {
            id: 'rest-bd-p1',
            text: {
              fa: 'بررسی IFU از نظر مد اچ، نوع حلال، تاریخ انقضا، شرایط نگهداری و نیاز به اکتیویتور دوال‌کیور',
              en: 'Verify product IFU for etch mode, solvent chemistry, expiration/storage, and dual-cure activator requirement',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
          },
          {
            id: 'rest-bd-p2',
            text: {
              fa: 'تایید نبود بقایای پانسمان/لاینر اوژنول‌دار (ZOE) در حفره و آماده کردن چاهک مقاوم به نور',
              en: 'Confirm absence of eugenol (ZOE) residues in cavity and stage light-shielded well',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-bd-sec-2',
        title: { fa: 'بخش ۲: توزیع به‌موقع، تست هوا و نگهداری', en: 'Section 2: Dispensing, Handling & Air Purity' },
        items: [
          {
            id: 'rest-bd-eq1',
            text: {
              fa: 'تست پوآر هوا روی گاز خشک، کنترل رادیومتر لایت کیور، چکاندن قطره لحظه مصرف و بستن فوری درپوش بطری',
              en: 'Verify dry oil-free air on gauze, radiometer output, late dispensing, and immediate bottle recapping',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-bd-sec-3',
        title: { fa: 'بخش ۳: کاربرد کنار یونیت و کنترل کیفیت', en: 'Section 3: Chairside Application & Quality Control' },
        items: [
          {
            id: 'rest-bd-s1',
            text: {
              fa: 'اجرای اچ انتخابی مینا (یونیورسال/SE)، مالش فعال باندینگ روی عاج و مینا به مدت دقیق IFU',
              en: 'Perform selective enamel etch (universal/SE) and actively scrub adhesive across dentin/enamel per IFU duration',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
            sourceRef: 'van-meerbeek-2020-adhesives',
          },
          {
            id: 'rest-bd-s2',
            text: {
              fa: 'تبخیر تدریجی حلال با هوا تا توقف موج‌زدن و نبود حوضچه، لایت کیور طبق IFU و تایید سطح یکنواخت براق',
              en: 'Air-thin until rippling stops with zero corner pooling, light-cure per IFU, and verify uniform glossy film',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-bd-sec-4',
        title: { fa: 'بخش ۴: ایمنی شیمیایی (SDS) و مستندسازی بروشور', en: 'Section 4: Chemical Safety (SDS) & Documentation' },
        items: [
          {
            id: 'rest-bd-saf1',
            text: {
              fa: 'تکنیک عدم لمس (پیشگیری از نفوذ مونومر به دستکش)، شستشو طبق SDS در تماس و ثبت برند/مد در پرونده',
              en: 'Maintain no-touch hygiene, follow SDS flush if exposed, and document adhesive brand and etch mode in chart',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-bd-p1',
        text: {
          fa: 'بررسی بروشور محصول (IFU) جهت تطبیق با نوع کامپوزیت و نیاز به اکتیویتور دوال‌کیور و تاریخ انقضا',
          en: 'Check product IFU for dual-cure compatibility, activator requirement, and expiration date',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
      {
        id: 'rest-bd-p2',
        text: {
          fa: 'تست پوآر هوا روی گاز خشک و تایید نبود بقایای اوژنول (ZOE) در حفره',
          en: 'Test air syringe onto dry gauze and verify zero eugenol (ZOE) residue in cavity',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-bd-s1',
        text: {
          fa: 'اجرای اچ انتخابی مینا در باندینگ یونیورسال حاوی 10-MDP یا سلف‌اچ',
          en: 'Apply selective enamel etching when using 10-MDP universal or self-etch adhesives',
        },
        critical: true,
      },
      {
        id: 'rest-bd-s2',
        text: {
          fa: 'مالش فعال (Active scrubbing) باندینگ روی دیواره عاج و مینا به مدت درج‌شده در IFU',
          en: 'Actively scrub adhesive onto dentin and enamel for the duration stated in product IFU',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
      {
        id: 'rest-bd-s3',
        text: {
          fa: 'تبخیر ملایم تا متوسط حلال با جریان هوا تا ایجاد لایه براق بدون موج‌زدن و بدون حوضچه',
          en: 'Air-thin gently then steadily until glossy film stops rippling with zero corner pooling',
        },
        critical: true,
      },
      {
        id: 'rest-bd-s4',
        text: {
          fa: 'لایت کیور مستقیم مطابق زمان IFU و بررسی جلای یکنواخت سطح',
          en: 'Light-cure directly per manufacturer IFU and confirm uniform glossy film',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'سطح عاج و مینا پس از کیور کاملاً براق و یکنواخت بدون حوضچه ضخیم یا لکه خشک کدر است.',
        en: 'Cured adhesive exhibits a uniform glossy film without pooled puddles or dry dull patches.',
      },
    ],
    troubleshooting: [
      {
        fa: 'ادهزیو اسیدی تک‌بطری زیر سمان دوال‌کیور: استفاده از اکتیویتور دوال‌کیور همان برند طبق IFU یا سیستم ۳-مرحله‌ای غیراسیدی.',
        en: 'Acidic single-bottle adhesive with dual-/self-cure resin: use brand dual-cure activator per IFU or compatible 3-step adhesive.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت برند باندینگ، استراتژی اچ (Selective/Total/Self-etch) و مصرف اکتیویتور در پرونده.',
        en: 'Record adhesive brand/generation, etching mode, and dual-cure activator use in chart.',
      },
    ],
    warnings: [
      {
        fa: 'زمان مالش، تبخیر حلال و کیور بر حسب حلال (استون/اتانول/آب) متفاوت است؛ دقیقاً طبق IFU عمل کنید.',
        en: 'Scrubbing, solvent air-drying, and curing times vary by solvent chemistry; follow product IFU.',
      },
    ],
    safetyNotes: [
      {
        fa: 'مونومرهای HEMA/TEGDMA از دستکش عبور می‌کنند؛ از لمس مستقیم پرهیز کرده و پوآر را تست کنید.',
        en: 'Methacrylates penetrate gloves; enforce no-touch handling and test air syringe onto gauze.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تجمع حوضچه باندینگ، دمیدن هوای شدید آنی، یا باز ماندن درپوش بطری.',
        en: 'Adhesive pooling, sudden full-pressure air blast, or leaving bottle uncapped.',
      },
    ],
    sourceIds: [
      'van-meerbeek-2020-adhesives',
      'nakabayashi-1982-hybrid',
      'buonocore-1955-etch',
      'sturdevant-operative',
      'phillips-materials',
      'manufacturer-ifu-unverified',
    ],
    tags: ['bonding', 'adhesive', '10-mdp', 'selective etch', 'باندینگ', 'ادهزیو'],
  }),

  // 8. Acid Etching Procedures (Procedure Guide)
  buildGuide({
    id: 'rest-etching',
    specialtyId: 'restorative',
    subcategoryId: 'rest-etching',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مراحل اسید اچ و کاندیشنینگ سوبسترا (Selective، Total و پلی‌اکریلیک)',
      en: 'Acid Etching & Substrate Conditioning Procedures',
    },
    englishTerminology: 'Phosphoric Acid Selective/Total Etch & Polyacrylic Conditioning',
    summary: {
      fa: 'پروتکل کنترل‌شده اسید فسفریک ۳۷٪ برای مینا و عاج شامل مکانیسم میکروتخلخل بوناکور، تمایز اچ انتخابی مینا، توتال‌اچ و کاندیشنر پلی‌اکریلیک GIC، حفاظت دندان مجاور با PTFE، پیشگیری از کلاپس کلاژن عاج (Wet Bonding) و ایمنی چشم/مخاط.',
      en: 'Controlled conditioning protocol covering Buonocore microporosity, selective enamel vs. total-etch vs. polyacrylic GIC conditioning, PTFE adjacent protection, wet-bonding prevention of dentin collagen collapse, and caustic splash safety.',
    },
    description: {
      fa: 'اصول علمی و مراحل اجرای ژل اسید فسفریک ۳۷٪ بر مینا و عاج، شستشوی کامل با ساکشن HVE و تنظیم رطوبت مطلوب پیش از باندینگ.',
      en: 'Clinical protocol for 37% phosphoric acid placement on enamel and dentin, high-volume rinsing, adjacent tooth shielding, and controlled moisture blotting prior to adhesive application.',
    },
    purpose: {
      fa: 'ایجاد الگوی میکروتخلخل یکنواخت در مینای حاشیه (نمای گچی-سفید) برای سیل محیطی و حذف اسمیرلیر در توتال‌اچ بدون خشک‌شدن و کلاپس شبکه کلاژن عاج.',
      en: 'Create uniform enamel microporosities (frosty-white margins) for durable sealing while avoiding dentin collagen collapse during etch-and-rinse.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Layers',
    indications: [
      {
        fa: 'آماده‌سازی مینا با اسید فسفریک ۳۷٪ در تمام ترمیم‌های کامپوزیت و فیشورسیلانت‌ها و آماده‌سازی عاج در پروتکل توتال‌اچ.',
        en: 'Phosphoric acid conditioning of enamel for composites/sealants and dentin conditioning in etch-and-rinse protocols.',
      },
      {
        fa: 'کاندیشنینگ حفره با اسید پلی‌اکریلیک ۱۰–۲۰٪ پیش از ترمیم‌های گلاس آینومر کانونشنال و RMGI.',
        en: '10%–20% polyacrylic acid cavity conditioning prior to conventional GIC and RMGI restorations.',
      },
    ],
    contraindications: [
      {
        fa: 'استفاده از اسید فسفریک ۳۷٪ پیش از ترمیم یا سمان گلاس آینومر کانونشنال ممنوع است (کلسیم لازم برای باند یونی را می‌شوید).',
        en: 'Never apply 37% phosphoric acid prior to conventional glass ionomer restorations (strips calcium required for ionic bonding).',
      },
      {
        fa: 'اچ کردن عاج نزدیک پالپ در ادهزیوهای سلف‌اچ یا یونیورسال؛ به اچ انتخابی مینا بسنده شود.',
        en: 'Avoid etching deep dentin with self-etch/universal adhesives; restrict phosphoric acid strictly to enamel margins.',
      },
    ],
    patientFactors: [
      {
        fa: 'در دندان‌های حساس بدون بی‌حسی موضعی، مد اچ انتخابی مینا + ادهزیو سلف‌اچ/یونیورسال درد اسموتیک کمتری دارد.',
        en: 'In sensitive dentin treated without local anesthesia, favor selective enamel etching paired with self-etch/universal priming.',
      },
      {
        fa: 'تایید استفاده از عینک محافظ بیمار و تیم و محافظت دندان مجاور با نوار تفلون PTFE پیش از باز کردن سرنگ اسید.',
        en: 'Verify patient/team protective eyewear and shield adjacent proximal enamel with PTFE tape before uncapping etchant.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ست رابردم، نوار محافظ دندان مجاور (PTFE یا ماتریکس فلزی)، ساکشن پرقدرت HVE و پوآر آب/هوا',
        en: 'Rubber dam set, adjacent protective PTFE/metal matrix, high-volume suction (HVE), and clean air/water syringe',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-rubber-dam-forceps'],
    materials: [
      {
        fa: 'ژل اسید فسفریک ۳۷٪ تیکسوتروپیک رنگی با سرسوزن قفل‌دار Luer-lock و پلت پنبه/اسفنج جاذب رطوبت',
        en: '37% phosphoric acid tinted thixotropic gel with Luer-lock applicator tip and cotton pellets/sponges for moisture blotting',
      },
    ],
    materialRefs: ['mat-universal-adhesive', 'mat-rmgi'],
    equipmentPreparation: [
      {
        fa: 'تست جریان سرسوزن اسید روی گاز استریل بیرون از دهان بیمار تا گرفتگی خشک‌شده باعث پاشش ناگهانی به صورت یا چشم نشود.',
        en: 'Bleed a small drop of etchant onto gauze outside the mouth to clear dried tip plugs and prevent spatter.',
      },
    ],
    contentSections: [
      {
        id: 'rest-etching-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مکانیسم بوناکور و تفاوت مینا در برابر عاج', en: '1. Buonocore Acid-Etch Mechanism & Enamel vs. Dentin Contrast' },
        body: {
          fa: 'بوناکور (۱۹۵۵) نشان داد اچ اسید فسفریک مینا با انحلال انتخابی منشورها انرژی سطحی را بالا برده و میکروتخلخل‌هایی برای گیر مکانیکی رزین ایجاد می‌کند. در عاج اما، اسید قوی اسمیرلیر را پاک کرده و الیاف کلاژن بدون حمایت معدنی را عریان می‌کند که در صورت خشک‌شدن شدید فرو ریخته و مانع نفوذ ادهزیو می‌شود.',
          en: 'Buonocore (1955) proved phosphoric acid dissolves enamel prism structure selectively, raising surface energy for deep micromechanical resin tag retention. In dentin, strong acid strips the smear layer and exposes mineral-free collagen fibrils that collapse if over-dried, blocking resin infiltration.',
        },
        clinicalNote: {
          fa: 'مینای دست‌نخورده (اپریسماتیک) نسبت به مینای تراش‌خورده مقاوم‌تر به اسید است و طبق IFU نیاز به تماس کامل‌تر دارد.',
          en: 'Unprepared aprismatic enamel resists demineralization more than bur-cut enamel and requires the full IFU enamel etch duration.',
        },
        sourceIds: ['buonocore-1955-etch', 'nakabayashi-1982-hybrid', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'rest-etching-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب مد اچ: انتخابی مینا، توتال‌اچ یا اسید پلی‌اکریلیک', en: '2. Selective Enamel Etch vs. Total-Etch vs. Polyacrylic Acid' },
        body: {
          fa: 'انتخاب سطح هدف و نوع اسید (فسفریک ۳۷٪ در برابر پلی‌اکریلیک ۱۰–۲۰٪) مستقیماً تابع استراتژی باندینگ ادهزیو یا مکانیسم شیمیایی گلاس آینومر است.',
          en: 'Selecting the conditioned substrate and acid chemistry (37% phosphoric acid vs. 10%–20% polyacrylic acid) strictly follows the adhesive mode or GIC system used.',
        },
        bullets: [
          {
            fa: 'اچ انتخابی مینا (Selective Enamel Etch): اعمال اسید فسفریک ۳۷٪ صرفاً روی لبه مینایی در سیستم‌های یونیورسال یا ۲-مرحله‌ای سلف‌اچ (Van Meerbeek 2020).',
            en: 'Selective enamel etch: apply 37% phosphoric acid solely to enamel margins with mild universal or 2-step self-etch adhesives (Van Meerbeek 2020).',
          },
          {
            fa: 'توتال‌اچ (ER): شروع از مینا و گسترش ژل به عاج فقط در بخش کوتاه پایانی زمان مطابق IFU.',
            en: 'Total-etch (ER): etch enamel first, then advance onto dentin for the shorter dentin window specified in product IFU.',
          },
          {
            fa: 'اسید پلی‌اکریلیک ۱۰–۲۰٪: تنها کاندیشنر مجاز برای GIC/RMGI جهت حفظ پلاگ‌های کلسیمی.',
            en: '10%–20% polyacrylic acid: sole conditioner indicated for GIC/RMGI to clean surface while preserving calcium.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'ada-restorative-caries-2023', 'phillips-materials'],
      },
      {
        id: 'rest-etching-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و خطر کلاپس کلاژن عاج', en: '3. Contraindications & Collagen Collapse Risk' },
        body: {
          fa: 'اچ بیش‌ازحد عاج و خشک کردن شدید با هوا، شبکه کلاژن را فرو می‌خواباند و لایه دمینرالیزه نفوذناپذیر (نانولیکج و حساسیت) بر جای می‌گذارد.',
          en: 'Over-etching dentin or vigorously air-blasting etched dentin collapses collagen fibrils, creating a porous uninfiltrated base.',
        },
        bullets: [
          {
            fa: 'پرهیز کامل از اسید فسفریک پیش از گلاس آینومر کانونشنال، و پرهیز از تماس اسید فسفریک با سطوح زیرکونیا یا فلز پیش از پرایمر فسفاتی.',
            en: 'Avoid phosphoric acid before conventional GIC and avoid contaminating zirconia/metal before phosphate-primer application.',
          },
        ],
        sourceIds: ['nakabayashi-1982-hybrid', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'rest-etching-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی حساسیت بیمار و محافظت دندان مجاور', en: '4. Patient Sensitivity Triage & Adjacent Tooth Protection' },
        body: {
          fa: 'ارزیابی حساسیت دندانی پیش از کار و محافظت از دندان مجاور با نوار PTFE یا ماتریکس فلزی، از اچ ناخواسته مینای همسایه و درد حین شستشو جلوگیری می‌کند.',
          en: 'Pre-operative sensitivity triage and shielding adjacent teeth with PTFE tape or metal strips prevent accidental interproximal etching, composite bridging, and air-blast pain.',
        },
        bullets: [
          {
            fa: 'نصب نوار تفلون پیش از ژل اسید در حفره‌های کلاس II/III/IV و پرهیز از اچ عاج باز در بیمار بدون بی‌حسی.',
            en: 'Place PTFE barrier in proximal cavities and prefer enamel-only etching on sensitive teeth without anesthesia.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'rest-etching-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سرنگ، عینک محافظ و ساکشن HVE', en: '5. Syringe Bleed Check, Eyewear & HVE Setup' },
        body: {
          fa: 'ساکشن پرقدرت نزدیک حفره و تست اولیه سرسوزن روی گاز بیرون از دهان، پاشش تصادفی و پخش اسید در دهان را حذف می‌کند.',
          en: 'Bleeding the needle outside the mouth and positioning HVE prior to rinsing prevent accidental spatter and intraoral gel pooling.',
        },
        bullets: [
          {
            fa: 'چک قفل Luer-lock سرسوزن، تست قطره روی گاز بیرون دهان و عینک محافظ برای بیمار و تیم.',
            en: 'Verify Luer-lock tip security, bleed onto gauze away from face, and confirm protective eyewear.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-etching-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی اچینگ، ساکشن، شستشو و مدیریت رطوبت', en: '6. Stepwise Etch, Bulk Suction, Rinse & Moisture Control' },
        body: {
          fa: 'ابتدا ژل با ساکشن مکش شده، سپس با آب فراوان شسته می‌شود تا ذرات ژل سیلیکادار کامل پاک شوند و عاج در روش توتال‌اچ کمی مرطوب بماند.',
          en: 'Bulk gel is vacuumed first, then rinsed copiously to clear silica thickeners, leaving total-etched dentin gently moist (Wet Bonding).',
        },
        bullets: [
          {
            fa: 'توزیع ژل تیکسوتروپیک روی مینای حفره (و در توتال‌اچ روی عاج فقط در بخش پایانی زمان طبق IFU).',
            en: 'Apply gel onto enamel margins first (and dentin only for the shorter IFU window in total-etch).',
          },
          {
            fa: 'مکش ژل با HVE ← شستشوی کامل با آب حداقل برابر زمان اچ طبق IFU ← خشک کردن ملایم با پلت پنبه/اسفنج (مینا سفید گچی؛ عاج توتال‌اچ مرطوب و درخشنده بدون حوضچه).',
            en: 'Vacuum bulk gel with HVE -> rinse thoroughly with water spray -> blot dry gently (frosty-white enamel; glistening moist dentin without pooling in total-etch).',
          },
        ],
        sourceIds: ['buonocore-1955-etch', 'nakabayashi-1982-hybrid', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-etching-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت مینای سفید گچی', en: '7. Frosty-White Enamel Quality Control' },
        body: {
          fa: 'نمای یکنواخت سفید گچی مات در تمام محیط مینا پس از خشک‌کردن ملایم، شاخص مستقیم اچ میکرومکانیکی کافی و پاک‌شدن کامل بقایای ژل اسید است.',
          en: 'A uniform matte chalky-white appearance along the entire prepared enamel perimeter verifies effective micromechanical etching and complete silica thickener removal.',
        },
        bullets: [
          {
            fa: 'مینای حاشیه یکنواخت سفید گچی باشد، رنگ ژل کاملاً پاک شده باشد و دندان مجاور اچ نشده باشد.',
            en: 'Chalky-white enamel perimeter, zero dye/gel residue in box corners, and intact adjacent tooth.',
          },
        ],
        sourceIds: ['buonocore-1955-etch', 'sturdevant-operative'],
      },
      {
        id: 'rest-etching-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع اچ و شستشو', en: '8. Common Etching & Rinsing Errors' },
        body: {
          fa: 'خشک‌کردن شدید عاج اچ‌شده با هوای پرفشار، شستشوی ناقص ژل سیلیکادار در باکس عمیق و نشت بزاق پیش از ادهزیو از خطاهای تکرارشونده هستند.',
          en: 'Blasting etched dentin dry with compressed air, rushed rinsing of silica-thickened gel inside deep boxes, and salivary contamination remain frequent clinical errors.',
        },
        bullets: [
          {
            fa: 'خشک‌کردن شدید عاج توتال‌اچ (کلاپس کلاژن)، شستشوی کوتاه‌مدت یا آلودگی بزاقی پیش از ادهزیو.',
            en: 'Desiccating total-etched dentin (collagen collapse), under-rinsing silica gel, or saliva contamination before bonding.',
          },
        ],
        sourceIds: ['nakabayashi-1982-hybrid', 'sturdevant-operative'],
      },
      {
        id: 'rest-etching-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی خشکی عاج، آلودگی بزاق و اچ ناکافی', en: '9. Troubleshooting Desiccation, Saliva & Under-Etched Enamel' },
        body: {
          fa: 'اکثر انحرافات حین اچینگ شامل خشکی بیش‌ازحد عاج، آلودگی بزاقی یا ظاهر ناکافی مینا پیش از اعمال ادهزیو با اقدامات اصلاحی مرحله‌ای برطرف می‌شوند.',
          en: 'Most conditioning deviations—including over-dried dentin, salivary contamination, or glossy under-etched enamel—can be rescued predictably before adhesive placement.',
        },
        bullets: [
          {
            fa: 'خشک‌شدن عاج توتال‌اچ: مرطوب‌سازی کوتاه با پلت آغشته به آب تمیز یا پرایمر آبی طبق IFU؛ آلودگی بزاق: شستشو، خشک کردن و ری‌اچ کوتاه ~۵ ثانیه‌ای.',
            en: 'Over-dried dentin: re-wet briefly with damp pellet/aqueous primer per IFU; saliva contamination: rinse, dry, and perform brief ~5-second re-etch.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'rest-etching-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی چشم، مخاط و فوریت شستشو (SDS)', en: '10. Ocular, Mucosal & Caustic Splash Safety (SDS)' },
        body: {
          fa: 'اسید فسفریک ۳۷٪ عامل سوزاننده است و تماس با چشم نیازمند شستشوی فوری >= ۱۵ دقیقه و ارجاع چشم‌پزشکی است.',
          en: '37% phosphoric acid is corrosive; ocular contact mandates immediate >=15-minute continuous irrigation and ophthalmology referral per SDS.',
        },
        bullets: [
          {
            fa: 'عینک محافظ اجباری بیمار/تیم، عدم عبور سرنگ اسید از بالای صورت، و شستشوی مداوم >= ۱۵ دقیقه (Eyewash) در تماس چشمی.',
            en: 'Mandatory protective eyewear, never pass syringes over eyes, and continuous >=15-min eyewash irrigation on ocular exposure.',
          },
        ],
        sourceIds: ['manufacturer-ifu-unverified', 'sturdevant-operative'],
      },
      {
        id: 'rest-etching-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پروتکل کاندیشنینگ', en: '11. Documenting Substrate Conditioning' },
        body: {
          fa: 'ثبت دقیق استراتژی اچ انتخاب‌شده و هرگونه ری‌اچ اصلاحی در پرونده، تطابق شیمیایی با سیستم ادهزیو یا سمان مورد استفاده را مستندسازی می‌کند.',
          en: 'Recording the selected conditioning protocol and any corrective re-etching in the chart establishes chemical compatibility with the adhesive or cement placed.',
        },
        bullets: [
          {
            fa: 'ثبت Selective Enamel Etch در برابر Total-Etch یا پلی‌اکریلیک ۱۰–۲۰٪ و ثبت هرگونه ری‌اچ اصلاحی.',
            en: 'Chart selective enamel vs. total-etch vs. polyacrylic acid conditioning and any re-etching performed.',
          },
        ],
        sourceIds: ['van-meerbeek-2020-adhesives', 'ada-restorative-caries-2023'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-et-sec-1',
        title: { fa: 'بخش ۱: انتخاب مد اچ، عینک محافظ و محافظت مجاور', en: 'Section 1: Etch Mode, Eyewear & Adjacent Shielding' },
        items: [
          {
            id: 'rest-et-p1',
            text: {
              fa: 'تعیین پروتکل (اچ انتخابی مینا، توتال‌اچ یا پلی‌اکریلیک GIC)، عینک محافظ بیمار/تیم و نوار PTFE روی دندان مجاور',
              en: 'Confirm mode (selective enamel, total-etch, or polyacrylic), protective eyewear, and PTFE shield on adjacent tooth',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-et-sec-2',
        title: { fa: 'بخش ۲: تست سرنگ، HVE و آماده‌سازی آب‌پاشی', en: 'Section 2: Syringe Bleed Check, HVE & Water Spray' },
        items: [
          {
            id: 'rest-et-eq1',
            text: {
              fa: 'چک قفل Luer-lock، تست قطره ژل روی گاز بیرون از دهان و آماده‌سازی ساکشن پرقدرت HVE',
              en: 'Verify Luer-lock tip, bleed drop onto gauze away from face, and position HVE close to cavity',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-et-sec-3',
        title: { fa: 'بخش ۳: اچ کنترل‌شده، شستشو و مدیریت رطوبت', en: 'Section 3: Controlled Etch, Rinsing & Moisture Blotting' },
        items: [
          {
            id: 'rest-et-s1',
            text: {
              fa: 'اجرای ژل ابتدا روی مینا (و در توتال‌اچ سپس عاج در زمان کوتاه‌تر IFU)، مکش توده با HVE و شستشوی کامل با آب',
              en: 'Dispense on enamel first (advancing onto dentin per shorter IFU window in total-etch), vacuum gel, and rinse copiously',
            },
            critical: true,
            sourceRef: 'buonocore-1955-etch',
          },
          {
            id: 'rest-et-s2',
            text: {
              fa: 'حفظ مینا گچی-سفید و عاج کمی مرطوب بدون حوضچه در توتال‌اچ برای جلوگیری از کلاپس کلاژن',
              en: 'Blot moisture gently leaving frosty-white enamel and glistening moist dentin (total-etch) without collagen collapse',
            },
            critical: true,
            sourceRef: 'nakabayashi-1982-hybrid',
          },
        ],
      },
      {
        id: 'rest-et-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفیت نهایی، ایمنی SDS و مستندسازی', en: 'Section 4: Frosty-Enamel QC, SDS Safety & Documentation' },
        items: [
          {
            id: 'rest-et-qc1',
            text: {
              fa: 'تایید نمای سفید گچی یکنواخت، عاری بودن باکس از ژل و ثبت مد کاندیشنینگ در پرونده (آماده فوریت شستشوی چشم >= ۱۵ دقیقه)',
              en: 'Confirm uniform chalky-white margins, zero residual gel, chart conditioning mode, and uphold SDS >=15-min eyewash readiness',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-et-p1',
        text: {
          fa: 'حفاظت از دندان مجاور با نوار تفلون PTFE یا ماتریکس فلزی و اطمینان از عینک محافظ',
          en: 'Shield adjacent proximal enamel with PTFE tape or matrix and confirm protective eyewear',
        },
      },
      {
        id: 'rest-et-p2',
        text: {
          fa: 'تست سرنگ اسید روی گاز بیرون از دهان و تایید مد اچ انتخابی یا توتال مطابق IFU سیستم باندینگ',
          en: 'Bleed syringe onto gauze away from face and confirm selective vs. total-etch mode per adhesive IFU',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-et-s1',
        text: {
          fa: 'قرار دادن ژل اسید فسفریک ۳۷٪ ابتدا روی مینا و در پروتکل توتال سپس روی عاج مطابق IFU',
          en: 'Dispense 37% phosphoric acid onto enamel first, then onto dentin (if total-etch) per IFU',
        },
        critical: true,
      },
      {
        id: 'rest-et-s2',
        text: {
          fa: 'مکش توده ژل با HVE و شستشوی کامل با آب فراوان',
          en: 'Suction bulk gel with HVE first, then rinse thoroughly with copious water',
        },
        critical: true,
      },
      {
        id: 'rest-et-s3',
        text: {
          fa: 'خشک کردن ملایم تا ظاهر گچی-سفید مینا و مرطوب بودن کنترل‌شده عاج در توتال‌اچ',
          en: 'Blot excess water gently leaving frosty enamel and glistening moist dentin (total-etch)',
        },
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'ظاهر سفید گچی یکنواخت در حاشیه مینا و عاری بودن سطح از باقی‌مانده ژل رنگی اسید.',
        en: 'Enamel exhibits uniform frosty-white appearance with zero residual acid gel dye.',
      },
    ],
    troubleshooting: [
      {
        fa: 'خشک شدن بیش‌ازحد عاج توتال‌اچ: مرطوب‌سازی مجدد کوتاه با پلت آب تمیز؛ آلودگی بزاق: شستشو و ری‌اچ کوتاه ۵ ثانیه‌ای.',
        en: 'Over-dried total-etch dentin: re-wet gently with damp cotton pellet; saliva contamination: rinse and perform brief 5-s re-etch.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت روش آماده‌سازی مینا/عاج (Selective Enamel، Total Etch یا پلی‌اکریلیک GIC) در پرونده.',
        en: 'Document conditioning protocol (selective enamel, total-etch, or polyacrylic acid) in chart.',
      },
    ],
    warnings: [
      {
        fa: 'در تماس تصادفی اسید با چشم بلافاصله شستشوی >= ۱۵ دقیقه (Eyewash) و ارجاع فوری؛ عینک محافظ الزامی است.',
        en: 'In ocular contact, irrigate >=15 minutes immediately and refer urgently; protective eyewear is mandatory.',
      },
    ],
    safetyNotes: [
      {
        fa: 'زمان دقیق اچ را طبق IFU کنترل کنید تا عاج دچار دمینرالیزاسیون بیش‌ازحد و کلاپس کلاژن نشود.',
        en: 'Adhere strictly to IFU etch times to avoid dentin over-demineralization and collagen collapse.',
      },
    ],
    commonMistakes: [
      {
        fa: 'خشک کردن شدید عاج اچ‌شده با هوا (کلاپس کلاژن) یا شستشوی ناقص ژل در باکس پروگزیمال.',
        en: 'Desiccating etched dentin or incomplete rinsing leaving gel inside proximal boxes.',
      },
    ],
    sourceIds: [
      'buonocore-1955-etch',
      'nakabayashi-1982-hybrid',
      'van-meerbeek-2020-adhesives',
      'sturdevant-operative',
      'phillips-materials',
      'manufacturer-ifu-unverified',
    ],
    tags: ['etching', 'phosphoric acid', 'selective etch', 'wet bonding', 'اسید اچ'],
  }),
];
