import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PROSTHODONTICS_GUIDES_PART1: ClinicalGuide[] = [
  // 1. Crown Preparation
  buildGuide({
    id: 'prostho-crown-prep',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-crown-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی و تراش روکش کامل (تمام سرامیک / زیرکونیا / PFM)',
      en: 'Full-Coverage Crown Preparation',
    },
    englishTerminology: 'Full-Coverage Crown Preparation, Resistance Form & Ferrule Design',
    summary: {
      fa: 'پروتکل اصولی تراش روکش تمام‌پوشش شامل ارزیابی ارتفاع تاج و فرول (Ferrule)، رعایت همگرایی کلی ۱۰ تا ۲۰ درجه (TOC)، انتخاب خط خاتمه سوپراجینجیوال در حد امکان، محافظت از فضای بیولوژیک (اتصال بافتی سوپراکرستال) و کنترل کاهش با ایندکس سیلیکونی.',
      en: 'Evidence-grounded full-coverage crown preparation covering ferrule and crown-height assessment, 10°–20° total occlusal convergence, supragingival margin preference, supracrestal tissue attachment protection, and silicone reduction-index verification.',
    },
    description: {
      fa: 'راهنمای بالینی تراش روکش تمام‌پوشش شامل طراحی مکانیکی فرم گیر و مقاومت، ملاحظات بیولوژیک پالپ و پریودنشیوم، تناسب خط خاتمه با متریال و انتقال دقیق به لابراتوار.',
      en: 'Clinical reference for full-coverage crown preparation integrating retention/resistance mechanics, pulpal/periodontal preservation, material-matched finish lines, and die/lab requirements.',
    },
    purpose: {
      fa: 'فراهم‌سازی فضای کافی مطابق متریال انتخابی، تامین فرم گیر و مقاومت پایدار بدون آسیب حرارتی پالپ و بدون تجاوز به اتصال بافتی سوپراکرستال.',
      en: 'Achieve uniform restorative clearance matched to the chosen material while maximizing retention/resistance form and protecting pulpal vitality and supracrestal tissues.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 55,
    icon: 'Crown',
    indications: [
      {
        fa: 'دندان‌های دارای تخریب گسترده تاجی که امکان ترمیم مستقیم پایدار ندارند یا نیازمند پوشش کامل کاسپ‌ها پس از درمان ریشه هستند.',
        en: 'Extensive coronal destruction unsuitable for direct adhesive restoration, or endodontically treated posterior teeth needing cuspal protection.',
      },
      {
        fa: 'جایگزینی روکش‌های معیوب با نشت حاشیه‌ای، پوسیدگی ثانویه یا شکست سرامیکی به شرط کفایت ریشه و ارتفاع تاج باقی‌مانده.',
        en: 'Replacement of failing crowns exhibiting marginal leakage, recurrent caries, or porcelain fracture when adequate root/coronal structure remains.',
      },
    ],
    contraindications: [
      {
        fa: 'نبود ارتفاع کافی عاج تاجی سالم (Ferrule) که بدون افزایش طول تاج جراحی یا اکستروژن ارتودنتیک، خطر شکست عمودی ریشه را بالا می‌برد.',
        en: 'Insufficient sound coronal dentin ferrule without surgical crown lengthening or orthodontic extrusion, risking catastrophic root fracture.',
      },
      {
        fa: 'التهاب فعال پریودنتال، پوسیدگی غیرقابل ترمیم زیرکرستال یا شکستگی عمودی ریشه.',
        en: 'Untreated active periodontal inflammation, subcrestal non-restorable caries, or vertical root fracture.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی حیات پالپ، رادیوگرافی پری‌اپیکال، ارتفاع تاج کلینیکی (حداقل ۴ میلی‌متر در مولرها و ۳ میلی‌متر در پرمولرها/قدامی)، براکسیزم و طرح متریال روکش.',
        en: 'Assess pulp sensibility, periapical bone, clinical crown height (minimum ~4 mm molars, ~3 mm premolars/anteriors), bruxism, and planned crown material.',
      },
      {
        fa: 'ثبت شید دندان پیش از ایزولاسیون و دهیدراتاسیون، و بررسی بیوتیپ لثه در صورت نیاز به خط خاتمه هم‌سطح یا اندکی زیرلثه‌ای.',
        en: 'Select shade on clean hydrated enamel before dehydration, and evaluate gingival phenotype before placing any subgingival margin.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'فرزهای شیار عمق (Depth-cutters)، فرز چمفر عمیق انتهاگرد، فرز شولدر گرد (در پرسلن/لیتیوم) و فرز فلیم/فوتبال لینگوال',
        en: 'Depth-orientation diamond burs, round-end tapered chamfer diamond, rounded-shoulder bur, and football lingual reduction bur',
      },
      {
        fa: 'آینه دهانی Front-Surface، پروب پریودنتال UNC-15 (سنجش عمق شیار) و قلم کوردپکر',
        en: 'Front-surface mouth mirror, UNC-15 periodontal probe for sulcus depth check, and gingival cord packer',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers', 'inst-unc15'],
    materials: [
      {
        fa: 'سیلیکون پوتی PVS برای ساخت ایندکس برش‌خورده پیش‌تراش و قالب روکش موقت',
        en: 'PVS putty for sectioned pre-operative reduction index and provisional matrix',
      },
      {
        fa: 'نوار ماتریکس فلزی محافظ دندان مجاور، مواد بیلدآپ هسته (در صورت نیاز) و رزین موقت',
        en: 'Protective metal interproximal strip, core build-up resin (if indicated), and provisional material',
      },
    ],
    materialRefs: ['mat-pvs', 'mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'تهیه ایندکس سیلیکونی پیش از تراش با برش ساژیتال و افقی و کنترل فشار و اسپری آب چندپورت توربین پیش از تماس با دندان.',
        en: 'Fabricate sectioned pre-op putty reduction indices (sagittal/axial planes) and verify generous multi-port handpiece water cooling.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-cp-p1',
        text: {
          fa: 'بررسی رادیوگرافی، حیات پالپ، اکلوژن مقابل، وجود فرول محیطی کافی و ساخت ایندکس پیش‌تراش',
          en: 'Verify radiograph, pulp status, opposing occlusion, circumferential ferrule, and capture pre-op reduction index',
        },
        sourceRef: 'juloski-2012-ferrule',
        critical: true,
      },
      {
        id: 'prostho-cp-p2',
        text: {
          fa: 'تعیین شید نهایی روی دندان تمیز و مرطوب پیش از تزریق بی‌حسی/دهیدراتاسیون و محافظت دندان مجاور با نوار فلزی',
          en: 'Select shade on hydrated tooth before dehydration and guard adjacent enamel with a metal interproximal strip',
        },
        sourceRef: 'rosenstiel-prostho',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-cp-s1',
        text: {
          fa: 'ایجاد شیارهای راهنمای عمق اکلوزالی و باکالی متناسب با ضخامت مورد نیاز متریال انتخابی در IFU سازنده',
          en: 'Cut occlusal and axial depth-orientation grooves matched to material thickness specified by manufacturer/lab IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'prostho-cp-s2',
        text: {
          fa: 'کاهش اکلوزال پیرو آناتومی شیب کاسپ‌ها به علاوه بیول کاسپ حمایتی (Functional cusp bevel) برای جلوگیری از نازک‌شدن متریال',
          en: 'Perform anatomical occlusal reduction plus functional cusp bevel to preserve uniform restorative thickness',
        },
        sourceRef: 'rosenstiel-prostho',
      },
      {
        id: 'prostho-cp-s3',
        text: {
          fa: 'تراش دیواره آگزیال با همگرایی کلی ۱۰ تا ۲۰ درجه (TOC) و حفظ زوایای انتقالی عمودی؛ افزودن شیار/باکس در تاج کوتاه',
          en: 'Prepare axial walls to 10°–20° total occlusal convergence preserving vertical line angles; add grooves/boxes on short crowns',
        },
        sourceRef: 'goodacre-2001-crownprep',
        critical: true,
      },
      {
        id: 'prostho-cp-s4',
        text: {
          fa: 'تعیین خط خاتمه پیوسته ترجیحاً سوپراجینجیوال، گردکردن زوایای تیز (به‌ویژه در سرامیک) و کنترل فضا با ایندکس سیلیکونی در اکلوژن',
          en: 'Refine continuous (preferably supragingival) finish line, round sharp angles for ceramics, and verify clearance with putty index',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'goodacre-2001-crownprep',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-crown-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی و اصول بیومکانیکی تراش روکش', en: '1. Overview & Biomechanical Crown-Prep Principles' },
        body: {
          fa: 'موفقیت بلندمدت روکش تمام‌پوشش بر تعادل میان حفاظت بیولوژیک (پالپ و پریودنشیوم)، استحکام مکانیکی (گیر، مقاومت و ضخامت یکنواخت ماده) و زیبایی استوار است. پژوهش کلاسیک Goodacre و همکاران (۲۰۰۱) نشان داد همگرایی کلی ۱۰ تا ۲۰ درجه، حفظ ارتفاع تاجی و زوایای انتقالی مشخص عامل اصلی ثبات بالینی است.',
          en: 'Long-term full-coverage crown survival balances biological preservation (pulp vitality and supracrestal periodontal health), mechanical integrity (retention, resistance, and uniform material thickness), and esthetics. Goodacre et al. (2001) established 10°–20° total occlusal convergence (TOC), adequate preparation height, and line-angle preservation as core clinical predictors.',
        },
        clinicalNote: {
          fa: 'مفهوم فرول (Ferrule) — یعنی وجود طوق عاج سالم محیطی بالای خط خاتمه — با افزایش چشمگیر مقاومت به شکست ریشه در دندان‌های درمان‌ریشه‌شده همراه است (Juloski 2012؛ Sorensen 1990).',
          en: 'A circumferential coronal dentin ferrule above the finish line significantly increases fracture resistance in endodontically treated teeth (Juloski 2012; Sorensen & Engelman 1990).',
        },
        sourceIds: ['goodacre-2001-crownprep', 'juloski-2012-ferrule', 'sorensen-1990-ferrule', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب طرح متناسب با متریال', en: '2. Clinical Indications & Material-Driven Prep Design' },
        body: {
          fa: 'روکش کامل زمانی تجویز می‌شود که ترمیم‌های محافظه‌کارانه‌تر (انله، اورله یا کامپوزیت مستقیم) توان حفظ دیواره باقی‌مانده یا تامین اکلوژن پایدار را نداشته باشند، و هندسه خط خاتمه باید با نوع سرامیک یا PFM هماهنگ شود.',
          en: 'Full-coverage crowns are indicated when conservative partial coverage or direct bonding cannot protect remaining tooth structure, with preparation finish-line geometry matched to ceramic, monolithic zirconia, or metal-ceramic choice.',
        },
        bullets: [
          {
            fa: 'زیرکونیا مونولیتیک و متال-فول/PFM فلزی: چمفر ملایم تا متوسط با گردکردن تمام زوایای داخلی و ضخامت مطابق IFU برند زیرکونیا.',
            en: 'Monolithic zirconia or PFM/cast metal: smooth light-to-deep chamfer with rounded internal line angles matching material IFU clearance.',
          },
          {
            fa: 'سرامیک شیشه‌ای (لیتیوم دی‌سیلیکات) و تمام‌سرامیک باندشونده: چمفر عمیق یا شولدر گرد با زوایای کاملاً گرد بدون زاویه تیز و با بیول کاسپ حمایتی.',
            en: 'Glass-ceramics (lithium disilicate) / adhesively bonded crowns: deep chamfer or rounded shoulder with strictly rounded internal angles.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-crown-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و ملاحظات فرول/طول تاج', en: '3. Contraindications, Inadequate Ferrule & Biologic Width' },
        body: {
          fa: 'تراش روکش روی دندان فاقد فرول محیطی یا دارای پوسیدگی زیرکرستال بدون جراحی افزایش طول تاج یا اکستروژن ارتودنتیک پیش‌آگهی ضعیفی دارد و تجاوز به اتصال بافتی سوپراکرستال التهاب مزمن لثه ایجاد می‌کند.',
          en: 'Preparing crowns without adequate coronal ferrule or invading supracrestal tissue attachment causes chronic gingival inflammation, attachment loss, and heightened risk of vertical root fracture.',
        },
        bullets: [
          {
            fa: 'کمتر از حداقل ارتفاع تاجی (تاج‌های بسیار کوتاه < ۳–۴ میلی‌متر) نیازمند بیلدآپ هسته، شیار/باکس کمکی، پروتکل باندینگ ادهزیو یا افزایش طول تاج است.',
            en: 'Preparations shorter than ~3 mm (anterior/premolar) or ~4 mm (molar) or with OC/FL ratio < 0.4 require auxiliary grooves, adhesive luting, or crown lengthening.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'juloski-2012-ferrule'],
      },
      {
        id: 'prostho-crown-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی پالپ، پریودنشیوم، اکلوژن و متریال', en: '4. Pulp, Periodontal, Occlusal & Material Assessment' },
        body: {
          fa: 'پیش از برداشتن فرز، باید حیات پالپ، عمق پاکت و سلامت پری‌اپیکال، فضای بین‌اکلوزالی در اکلوژن مرکزی و حرکات جانبی، و شید دندان در حالت مرطوب ارزیابی و ثبت شوند.',
          en: 'Before cutting enamel, assess pulp vitality, probing depths, periapical status, interocclusal space in centric and excursive movements, and hydrated tooth shade.',
        },
        bullets: [
          {
            fa: 'در دندان‌های درمان‌ریشه‌شده، کفایت آبچوریشن و نبود ضایعه پری‌اپیکال و میزان دیواره عاجی باقی‌مانده بالای خط خاتمه را در گرافی و معاینه بررسی کنید.',
            en: 'For endodontically treated teeth, verify obturation seal, periapical healing, and coronal dentin collar height before crowning.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ایندکس کاهش، فرزها و خنک‌کننده توربین', en: '5. Reduction Index, Bur Sequence & Cooling Preparation' },
        body: {
          fa: 'ساخت دو ایندکس سیلیکونی برش‌خورده پیش از تراش (ساژیتال برای اکلوزال/لبه انسیزال و افقی برای باکال/پالاتال) به همراه فرزهای الماسی تیز و اسپری آب پرفشار، از تراش کور یا ناکافی جلوگیری می‌کند.',
          en: 'Preparing sectioned pre-operative silicone indices (sagittal for occlusal/incisal and horizontal for facial/lingual planes) alongside fresh diamonds and verified water spray eliminates blind over- or under-reduction.',
        },
        bullets: [
          {
            fa: 'قالب پیش‌تراش برای روکش موقت نیز همزمان گرفته شده و سلامت اسپری آب توربین روی گاز تست می‌شود.',
            en: 'Capture a separate provisional matrix prior to reduction and confirm uninterrupted coolant spray.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی گام‌به‌گام تراش و کنترل ابعاد (کاهش و همگرایی)', en: '6. Stepwise Reduction, TOC & Finish-Line Workflow' },
        body: {
          fa: 'تراش با شیارهای عمق اکلوزال/انسیزال، پیروی از شیب آناتومیک کاسپ‌ها به همراه بیول کاسپ حمایتی، سپس شیارهای راهنمای باکالی در دو صفحه آناتومیک، باز کردن محافظه‌کارانه کانتکت با نوار فلزی محافظ، همگرایی ۱۰–۲۰ درجه و پالیش خط خاتمه اجرا می‌شود.',
          en: 'Sequence begins with occlusal/incisal depth cuts and anatomical cuspal reduction plus a functional cusp bevel, followed by multi-plane facial depth grooves, protected contact breaking, 10°–20° total occlusal convergence, and smooth continuous margin refinement.',
        },
        bullets: [
          {
            fa: 'فضای اکلوزال را هم در تماس مرکزی (MI) و هم در حرکات جانبی/قدامی با ایندکس سیلیکونی و موم یا فویل سنجش فضا چک کنید.',
            en: 'Verify clearance in both static MI and excursive paths using sectioned silicone indices rather than relying solely on visual estimation.',
          },
          {
            fa: 'تمام مقادیر دقیق ضخامت تراش (مانند حداقل دیواره زیرکونیا یا لیتیوم دی‌سیلیکات) را با دستورالعمل متریال انتخابی (IFU) تطبیق دهید.',
            en: 'Cross-check exact millimeter reduction targets against the selected ceramic or PFM brand IFU.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-crown-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت تراش، دای (Die) و نشست حاشیه‌ای', en: '7. Preparation, Die & Finish-Line Quality Control' },
        body: {
          fa: 'پیش از قالب‌گیری، نبود آندرکات در مسیر نشست، پیوستگی ۳۶۰ درجه خط خاتمه بدون لبه پران (Lip/J-margin)، گردی تمام زوایای داخلی و کفایت فضای اکلوزالی برای ساخت دای دقیق لابراتواری باید تایید شود.',
          en: 'Prior to impression making, verify undercut-free path of draw, unbroken 360° margin definition without unsupported enamel J-lips, smooth rounded line angles for die pouring/milling, and adequate clearance.',
        },
        bullets: [
          {
            fa: 'لبه بی‌حمایت مینایی (Unsupported J-lip) که با فرز شولدر بدون نوک‌تراشی ایجاد می‌شود، باید با چمفر/فرز دستی یا الماس ظریف اصلاح شود.',
            en: 'Remove unsupported enamel J-lips along the finish line so lab dies and CAD margin lines trace cleanly.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع تراش روکش', en: '8. Common Crown Preparation Errors' },
        body: {
          fa: 'همگرایی شدید (> ۲۴–۳۰ درجه)، صاف تراشیدن سطح اکلوزال بدون بیول کاسپ حمایتی، گذاشتن خط خاتمه چاقویی یا لبه‌های تیز در تراش تمام‌سرامیک، و آسیب به دندان مجاور خطاهای تکرارشونده‌اند.',
          en: 'Excessive convergence (>25°–30°), flat occlusal tables lacking functional cusp bevels, sharp internal line angles under ceramics, feather-edge ceramics, and nicking adjacent enamel are recurring errors.',
        },
        bullets: [
          {
            fa: 'عدم بررسی کاهش در ناحیه پالاتال/لینگوال دندان‌های قدامی یا شیار مرکزی خلفی منجر به پرفوراسیون یا سرامیک شکننده می‌شود.',
            en: 'Under-reducing anterior lingual concavities or posterior central grooves results in thin, fracture-prone ceramic.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی ارتفاع کوتاه، اکسپوز عاج عمقی و پوسیدگی باقیمانده', en: '9. Troubleshooting Short Height, Deep Dentin & Subgingival Caries' },
        body: {
          fa: 'در تاج کوتاه می‌توان با شیارهای عمودی روی دیواره‌های مزیال/دیستال یا باکال، افزایش طول تاج یا انتخاب سمان رزینی چسبنده گیر و مقاومت را بازیابی کرد؛ در تراش‌های بسیار نزدیک به پالپ نیز حفاظت فوری عاج مدنظر قرار می‌گیرد.',
          en: 'Rescue short clinical crowns via parallel axial retention grooves, adhesive resin cementation, or surgical crown lengthening; protect freshly exposed deep dentin promptly before contamination.',
        },
        bullets: [
          {
            fa: 'در صورت باقی‌ماندن پوسیدگی زیرسطحی، پوسیدگی را تخلیه و با بیلدآپ کامپوزیتی/گلاس آینومر پر کرده و خط خاتمه نهایی را روی ساختار سالم دندان قرار دهید.',
            en: 'Excavate residual caries completely, restore defect with core build-up, and keep the definitive crown margin on sound tooth structure.',
          },
        ],
        sourceIds: ['goodacre-2001-crownprep', 'magne-2005-ids', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی حرارتی پالپ، حفاظت لثه و دندان مجاور', en: '10. Pulpal Thermal Protection, Soft-Tissue & Neighbor Safety' },
        body: {
          fa: 'تراش بدون آب کافی با فرزهای کند دمای پالپ را به سرعت بالا می‌برد و می‌تواند نکروز تاخیری ایجاد کند؛ هم‌زمان نوار فلزی بین‌دندانی و کنترل دید برای حفظ مینای دندان همسایه و عدم پارگی لثه ضروری‌اند.',
          en: 'Cutting with worn burs or inadequate water coolant induces irreversible pulpal thermal injury; interproximal metal guards and gingival protection prevent adjacent enamel iatrogenic damage and sulcus laceration.',
        },
        bullets: [
          {
            fa: 'تراش زیرلثه‌ای عمیق بدون اندازه‌گیری فاصله تا کرست استخوان می‌تواند باعث نقض فضای بیولوژیک و تحلیل استخوان شود.',
            en: 'Always sound bone or check pocket depth before subgingival extension so supracrestal tissue attachment is respected.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'goodacre-2001-crownprep'],
      },
      {
        id: 'prostho-crown-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده و نسخه لابراتوار', en: '11. Chart Documentation & Laboratory Prescription' },
        body: {
          fa: 'ثبت شماره دندان، نوع ماده روکش، نوع خط خاتمه، رنگ دندان و رنگ پایه (Stump shade)، وضعیت پالپ و هرگونه بیلدآپ یا تراش کمکی، ارتباط بالینی-لابراتواری دقیق را تضمین می‌کند.',
          en: 'Document tooth number, restorative material, margin design, shade and stump shade, pulp vitality/core build-up details, and any axial retention grooves in both chart and lab prescription.',
        },
        bullets: [
          {
            fa: 'تاییدیه سلامت لثه و دستورالعمل طراحی کنتکت و اکلوژن به لابراتوار ارسال شود.',
            en: 'Include occlusal scheme and proximal contact design preferences on the lab Rx.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-cp-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیومکانیکی، شید و ایندکس پیش‌تراش', en: 'Section 1: Biomechanical Assessment, Shade & Pre-Op Index' },
        items: [
          {
            id: 'prostho-cp-c1',
            text: {
              fa: 'بررسی رادیوگرافی پری‌اپیکال، وضعیت حیات پالپ، عمق شیار لثوی و کفایت بافت سالم برای فرول محیطی',
              en: 'Verify periapical radiograph, pulp status, sulcus depth, and adequate sound dentin for a circumferential ferrule',
            },
            sourceRef: 'juloski-2012-ferrule',
            critical: true,
          },
          {
            id: 'prostho-cp-c2',
            text: {
              fa: 'ارزیابی ارتفاع تاج کلینیکی (حداقل ۳ تا ۴ میلی‌متر و نسبت OC/FL >= ۰.۴) و ثبت شید مرطوب پیش از دهیدراتاسیون',
              en: 'Assess clinical crown height (3–4 mm min, OC/FL >= 0.4) and record hydrated tooth shade before dehydration',
            },
            sourceRef: 'goodacre-2001-crownprep',
            critical: true,
          },
          {
            id: 'prostho-cp-c3',
            text: {
              fa: 'تهیه ایندکس سیلیکونی برش‌خورده پیش‌تراش و قالب روکش موقت پیش از شروع کاهش دندان',
              en: 'Fabricate sectioned silicone reduction index and provisional matrix prior to tooth reduction',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cp-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی توربین، فرزها و محافظت مجاور', en: 'Section 2: Handpiece Coolant, Bur Set & Adjacent Guard' },
        items: [
          {
            id: 'prostho-cp-c4',
            text: {
              fa: 'کنترل خروجی اسپری آب فراوان توربین برای پیشگیری از آسیب حرارتی پالپ و تامین دید روشن و بزرگنمایی',
              en: 'Confirm copious turbine water spray to prevent pulpal thermal injury alongside clear illumination/magnification',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-cp-c5',
            text: {
              fa: 'چیدمان فرزهای شیار راهنمای عمق، چمفر/شولدر تیز و فرز پرداخت متناسب با طرح متریال انتخابی در IFU',
              en: 'Stage fresh depth-cut, chamfer/shoulder, and fine finishing burs matched to the ceramic/alloy IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
          {
            id: 'prostho-cp-c6',
            text: {
              fa: 'محافظت از سطوح پروگزیمال دندان‌های مجاور با نوار ماتریکس فلزی/وج پیش از برش کانتکت‌ها',
              en: 'Shield adjacent proximal surfaces with metal matrix strips/wedges prior to breaking interproximal contacts',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
      {
        id: 'prostho-cp-sec-3',
        title: { fa: 'بخش ۳: کاهش آناتومیک، همگرایی و خط خاتمه', en: 'Section 3: Anatomical Reduction, Convergence & Finish Line' },
        items: [
          {
            id: 'prostho-cp-c7',
            text: {
              fa: 'ایجاد شیارهای راهنمای عمق، کاهش آناتومیک اکلوزال و بیول کاسپ حمایتی منطبق با ضخامت متریال در IFU',
              en: 'Cut depth grooves and perform anatomical occlusal reduction plus functional cusp bevel per material IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-cp-c8',
            text: {
              fa: 'برقراری همگرایی آگزیال کنترل‌شده (TOC 10°–20°) بدون آندرکات و افزودن شیار/باکس کمکی در تاج کوتاه',
              en: 'Establish controlled 10°–20° total occlusal convergence without undercuts; add axial grooves if height is short',
            },
            sourceRef: 'goodacre-2001-crownprep',
            critical: true,
          },
          {
            id: 'prostho-cp-c9',
            text: {
              fa: 'تکمیل خط خاتمه ۳۶۰ درجه (ترجیحاً سوپراجینجیوال بدون تعرض به اتصال سوپراکرستال) و حذف کامل J-lip',
              en: 'Refine continuous 360° finish line (supragingival when feasible, respecting supracrestal attachment) and eliminate J-lips',
            },
            sourceRef: 'goodacre-2001-crownprep',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cp-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفی نهایی و مستندسازی لابراتوار', en: 'Section 4: Final Quality Control & Lab Rx Documentation' },
        items: [
          {
            id: 'prostho-cp-c10',
            text: {
              fa: 'تایید فضای اکلوزالی در MI و حرکات جانبی با ایندکس سیلیکونی و حذف تمام زوایای تیز داخلی زیر سرامیک',
              en: 'Verify clearance in MI and excursions via sectioned index and round all internal line angles for ceramic safety',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
          {
            id: 'prostho-cp-c11',
            text: {
              fa: 'پالیش نهایی دیواره‌ها و خط خاتمه با فرز فاین، و ارزیابی سلامت لثه پیش از رترکشن/قالب‌گیری یا IDS',
              en: 'Finish walls/margin with fine bur and assess gingival hemostasis prior to retraction, impression, or IDS',
            },
            instrumentRef: 'inst-cord-crown',
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-cp-c12',
            text: {
              fa: 'ثبت دندان پایه، طرح متریال و ضخامت مورد نظر، موقعیت مارجین و شید نهایی/پایه در پرونده و نسخه لابراتوار',
              en: 'Chart abutment tooth, restorative material plan, margin location, and final/stump shades on lab Rx',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'وضوح خط خاتمه ۳۶۰ درجه بدون آندرکات، زوایای داخلی گرد برای کاهش استرس سرامیک و فضای کافی اکلوزالی در MI و حرکات جانبی.',
        en: 'Crisp undercut-free 360° finish line, rounded internal line angles, and verified occlusal clearance in MI and excursions.',
      },
    ],
    safetyNotes: [
      {
        fa: 'تراش با اسپری آب فراوان جهت پیشگیری از سوختگی پالپ و حفظ فاصله از کرست استخوان جهت احترام به اتصال بافتی سوپراکرستال الزامی است.',
        en: 'Continuous generous water cooling prevents pulpal necrosis; respect supracrestal tissue attachment when placing margins.',
      },
    ],
    warnings: [
      {
        fa: 'همگرایی بیش از حد دیواره یا نبود فرول محیطی، مهم‌ترین عامل شکست مکانیکی و لق‌شدن روکش است.',
        en: 'Excessive axial taper or missing ferrule critically undermines mechanical retention and root fracture resistance.',
      },
    ],
    commonMistakes: [
      {
        fa: 'نادیده‌گرفتن بیول کاسپ حمایتی، تراش صاف اکلوزالی یا باقی گذاشتن لبه‌های تیز زیر سرامیک شکننده.',
        en: 'Omitting the functional cusp bevel, flattening occlusal tables, or leaving sharp internal angles under ceramic.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در صورت ناکافی بودن ارتفاع تاج (< ۳–۴ میلی‌متر)، شیارهای محوری موازی اضافه کرده یا افزایش طول تاج/سمان چسبنده را در نظر بگیرید.',
        en: 'On short crowns (<3–4 mm), add vertical axial retention grooves or consider crown lengthening and adhesive resin luting.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت دندان، طرح متریال روکش، موقعیت مارجین، شید نهایی، شید پایه و وضعیت بیلدآپ در پرونده و فرم لابراتوار.',
        en: 'Chart abutment tooth, crown material, finish-line position, final/stump shade, and core build-up status on lab Rx.',
      },
    ],
    sourceIds: ['goodacre-2001-crownprep', 'juloski-2012-ferrule', 'sorensen-1990-ferrule', 'rosenstiel-prostho', 'shillingburg-prostho', 'manufacturer-ifu-unverified'],
    tags: ['crown prep', 'ferrule', 'toc', 'chamfer', 'تراش روکش'],
  }),

  // 2. Bridge Preparation
  buildGuide({
    id: 'prostho-bridge-prep',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-bridge-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی بریج ثابت (پروتز پارسیل ثابت / FPD)',
      en: 'Fixed Partial Denture (Bridge) Preparation',
    },
    englishTerminology: 'Fixed Partial Denture (FPD) Abutment Parallelism & Connector Design',
    summary: {
      fa: 'پروتکل ارزیابی پایه‌های بریج با نگاه به‌روز به قانون آنته (بررسی سلامت پریودنتال و کنترل التهاب)، طراحی پونتیک و ابعاد کانکتور، بیومکانیک پایه میانی (Pier abutment) و ایجاد مسیر نشست مشترک بدون آندرکات.',
      en: 'FPD abutment planning with contemporary periodontal-support evidence revisiting Ante law, pontic and connector design, pier-abutment biomechanics, and undercut-free common path of insertion.',
    },
    description: {
      fa: 'آماده‌سازی چند پایه بریج ثابت با تاکید بر مسیر نشست واحد، ارزیابی حمایت پریودنتال، خطرات کنتی‌لور و مولرهای کج‌شده، و ساخت بریج موقت بهداشتی.',
      en: 'Multi-abutment FPD preparation emphasizing shared path of draw, periodontal support evaluation, cantilever/pier biomechanics, tilted molars, and cleanable provisional bridges.',
    },
    purpose: {
      fa: 'نشست همزمان و بدون تنش تمام ریتینرهای بریج، تامین استحکام کافی کانکتورها در برابر شکست و امکان رعایت بهداشت کامل زیر پونتیک.',
      en: 'Ensure passive simultaneous seating across abutments, fracture-resistant connector dimensions, and patient-cleanable pontic embrasures.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 70,
    icon: 'Crown',
    indications: [
      {
        fa: 'جایگزینی یک یا دو دندان ازدست‌رفته بین پایه‌های دارای سلامت پریودنتال و پیش‌آگهی پالپی پایدار (یا موارد برگزیده با حمایت استخوانی کاهش‌یافته ولی سالم و تحت کنترل).',
        en: 'Replacing one or two missing teeth bounded by periodontally healthy abutments (or carefully selected reduced yet healthy maintained support).',
      },
    ],
    contraindications: [
      {
        fa: 'دهانه‌های بسیار طویل تحت بار پارافانکشن شدید، التهاب پریودنتال درمان‌نشده با تحرک پیشرونده پایه‌ها یا شیب بسیار شدید مولر بدون اصلاح محور.',
        en: 'Long spans under heavy parafunction, active untreated periodontitis with progressive mobility, or severe molar tipping without uprighting.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی نسبت تاج به ریشه، ثبات پریودنتال و غیاب خونریزی حین پروبینگ، اکلوژن مقابل و مهارت بیمار در عبور سوپرفلاس از زیر پونتیک.',
        en: 'Evaluate crown-to-root ratio, absence of active periodontal inflammation, opposing occlusion, and dexterity with superfloss/interdental brushes.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'فرزهای چمفر/شولدر، آینه بزرگ دهانی برای رویت همزمان دو پایه با یک چشم باز، و پروب UNC-15',
        en: 'Chamfer/shoulder diamond burs, large mouth mirror for single-eye dual-abutment parallelism check, and UNC-15 probe',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-cord-crown', 'inst-unc15'],
    materials: [
      {
        fa: 'سیلیکون PVS برای ایندکس پیش‌تراش و بریج موقت، نخ رترکشن، رزین موقت بیس-اکریل و سمان موقت بدون اوژنول',
        en: 'PVS putty for provisional matrix, retraction cord, bis-acryl provisional resin, and eugenol-free temporary cement',
      },
    ],
    materialRefs: ['mat-pvs'],
    equipmentPreparation: [
      {
        fa: 'تحلیل مدل تشخیصی واکس‌آپ‌شده روی سورویور یا نرم‌افزار دیجیتال برای تعیین بهترین محور نشست مشترک پیش از تراش دهانی.',
        en: 'Analyze diagnostic casts on a dental surveyor or digital CAD viewer to define the optimal shared path of draw prior to cutting.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-br-p1',
        text: {
          fa: 'بررسی سلامت پریودنتال (کنترل التهاب/تحرک)، رادیوگرافی پری‌اپیکال پایه‌ها و طراحی پونتیک/کانکتور روی مدل تشخیصی',
          en: 'Verify controlled periodontal health, periapical bone support, and diagnostic pontic/connector plan',
        },
        sourceRef: 'lulic-2007-antes-law',
        critical: true,
      },
      {
        id: 'prostho-br-p2',
        text: {
          fa: 'تعیین مسیر نشست مشترک (Common path of draw) با بررسی محور کج‌شدگی مولر و ساخت ایندکس پیش‌تراش بریج موقت',
          en: 'Establish shared path of insertion accounting for molar tilt and capture provisional silicone matrix',
        },
        sourceRef: 'shillingburg-prostho',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-br-s1',
        text: {
          fa: 'تراش پایه اصلی مطابق محور انتخابی و سپس هم‌راستاکردن دیواره‌های روبه‌روی فضای بی‌دندانی در پایه دوم',
          en: 'Prepare primary abutment along chosen path, then align facing axial wall of secondary abutment parallel to it',
        },
        sourceRef: 'shillingburg-prostho',
        critical: true,
      },
      {
        id: 'prostho-br-s2',
        text: {
          fa: 'ایجاد کاهش کافی بین‌پروگزیمالی و اکلوزالی برای تامین ارتفاع و پهنای کانکتور مطابق متریال در IFU',
          en: 'Provide sufficient interproximal and occlusal clearance for connector height/width per selected ceramic/alloy IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'prostho-br-s3',
        text: {
          fa: 'ارزیابی همزمان تمام دیواره‌ها و خطوط خاتمه پایه‌ها با یک چشم بسته در آینه بزرگ برای تایید نبود آندرکات',
          en: 'Inspect all abutment axial walls and finish lines simultaneously with one eye closed via large mirror for undercut check',
        },
        sourceRef: 'shillingburg-prostho',
        critical: true,
      },
      {
        id: 'prostho-br-s4',
        text: {
          fa: 'ساخت بریج موقت متصل با ایمبریژورهای جینجیوال باز و بدون فشار روی مخاط ریج، و کنترل اکلوژن متعادل',
          en: 'Deliver splinted provisional FPD with cleanable open gingival embrasures, zero ridge compression, and equilibrated occlusion',
        },
        sourceRef: 'rosenstiel-prostho',
      },
    ],
    contentSections: [
      {
        id: 'prostho-bridge-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی، بازنگری قانون آنته و بیومکانیک FPD', en: '1. Overview, Revisiting Ante Law & FPD Biomechanics' },
        body: {
          fa: 'بریج ثابت نیازمند مسیر نشست مشترک بین تمام پایه‌ها و استحکام کافی کانکتورها برای تحمل نیروهای خمشی دهانه بی‌دندانی است. اگرچه قانون کلاسیک آنته (۱۹۲۶) برابری سطح ریشه پایه‌ها با دندان‌های جایگزین را شرط می‌دانست، مرور سیستماتیک Lulic و همکاران (۲۰۰۷) نشان داد در بافت پریودنتال کاهش‌یافته اما سالم و تحت نگهداری منظم، بقای ۵ و ۱۰ ساله FPD به ترتیب ۹۶.۴٪ و ۹۲.۹٪ است.',
          en: 'Fixed partial dentures require a unified path of insertion across abutments and rigid connector dimensions to resist span flexure. While traditional Ante law compared root surface areas rigidly, Lulic et al. (2007) demonstrated 96.4% 5-year and 92.9% 10-year FPD survival on severely reduced yet healthy, regularly maintained periodontal support.',
        },
        clinicalNote: {
          fa: 'کاهش ریشه بدون التهاب و با اکلوژن متعادل، مانع مطلق FPD نیست؛ اما التهاب فعال، تحرک فزاینده و دهانه‌های طویل بدون حمایت کانکتور پیش‌آگهی را تخریب می‌کنند.',
          en: 'Reduced healthy bone with maintenance is not an absolute contraindication, whereas active periodontitis, escalating mobility, and under-sized ceramic connectors invite failure.',
        },
        sourceIds: ['lulic-2007-antes-law', 'shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها، طراحی پونتیک و کانکتور', en: '2. Indications, Pontic Selection & Connector Design' },
        body: {
          fa: 'بریج ثابت برای فضاهای بی‌دندانی کوتاه تا متوسط (به‌ویژه در صورت نیاز پایه‌ها به روکش همزمان یا محدودیت جراحی ایمپلنت) تجویز می‌شود و پونتیک باید تماس غیرفشاری و بهداشتی با ریج برقرار کند (Modified ridge lap یا Ovate).',
          en: 'Indicated for short-to-moderate bounded edentulous spans—particularly when abutment teeth already require full coverage or implant surgery is contraindicated—paired with hygienic non-compressive pontic designs (modified ridge lap, ovate, or sanitary).',
        },
        bullets: [
          {
            fa: 'در دهانه‌های دارای پایه میانی (Pier abutment)، اثر الاکلنگی بر ریتینر انتهایی باید ارزیابی شود (در طراحی‌های متعارف فلز-سرامیک گاهی از کانکتور غیرصلب استفاده می‌شود؛ در تمام‌سرامیک صلب یکپارچه احتیاط مضاعف لازم است).',
            en: 'Assess fulcrum leverage around intermediate pier abutments and avoid multi-tooth cantilevered spans on weak endodontically treated abutments.',
          },
          {
            fa: 'حداقل سطح مقطع کانکتور سرامیکی (ارتفاع × عرض بر حسب mm²) را دقیقاً از IFU متریال انتخابی کنترل کنید.',
            en: 'Ensure interproximal reduction yields the ceramic connector height and width required by the chosen zirconia/glass-ceramic IFU.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-bridge-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و ریسک کنتی‌لور و مولر کج‌شده', en: '3. Contraindications, Cantilevers & Tilted Molars' },
        body: {
          fa: 'تلاش برای موازی‌کردن مولر به شدت مزیو-تیلت‌شده از طریق تراش تهاجمی دیواره مزیال می‌تواند به اکسپوز پالپ مزیالی منجر شود و نیازمند اصلاح ارتودنتیک، تاج تلسکوپیک یا تغییر طرح به ایمپلنت است.',
          en: 'Aggressive axial cutting on severely mesially tilted molars to force parallelism risks mesial pulp exposure; consider orthodontic uprighting, telescopic copings, or implant replacement.',
        },
        bullets: [
          {
            fa: 'بریج‌های کنتی‌لور خلفی یا دهانه‌های طویل سرامیکی با ارتفاع کوتاه بین‌پروگزیمالی خطر بالای شکست کانکتور یا دِباند شدن دارند.',
            en: 'Posterior cantilevers and long ceramic spans with limited occlusogingival connector height carry elevated fracture/debond risk.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، التهاب پریودنتال و بهداشت زیر پونتیک', en: '4. Periodontal Stability & Pontic Hygiene Assessment' },
        body: {
          fa: 'پیش از تراش بریج، التهاب لثه در سطح پایه‌ها و ناحیه ریج باید کامل درمان شده باشد و بیمار توانایی عبور نخ سوپرفلاس یا مسواک بین‌دندانی را از زیر پونتیک داشته باشد.',
          en: 'Resolve gingival bleeding and pocket inflammation completely prior to preparation, and confirm the patient can thread superfloss or interdental brushes beneath the planned pontic.',
        },
        bullets: [
          {
            fa: 'ارزیابی ارتفاع عمودی موجود در ناحیه بی‌دندانی برای اطمینان از امکان تعبیه کانکتور با ابعاد ایمن.',
            en: 'Measure vertical span space between edentulous crest and opposing cusps to confirm adequate connector room.',
          },
        ],
        sourceIds: ['lulic-2007-antes-law', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سوروی مدل، ایندکس و ابزار ارزیابی توازی', en: '5. Diagnostic Survey, Index & Parallelism Tools' },
        body: {
          fa: 'داشتن مدل تشخیصی سوروی‌شده کنار یونیت و استفاده از آینه بزرگ بدون اعوجاج برای بررسی همزمان تمام پایه‌ها، ریسک جا ماندن آندرکات پنهان را حذف می‌کند.',
          en: 'Keeping the surveyed diagnostic cast chairside alongside a large front-surface mirror prevents subtle divergent path-of-draw conflicts across abutments.',
        },
        bullets: [
          {
            fa: 'آماده‌سازی ایندکس سیلیکونی روی وکس‌آپ تشخیصی جهت ساخت سریع بریج موقت با فرم پونتیک قابل تمیز کردن.',
            en: 'Fabricate silicone matrix over the diagnostic wax-up so provisional bridges match planned pontic emergence contours.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی ایجاد مسیر نشست مشترک و تراش پایه‌ها', en: '6. Stepwise Shared Path-of-Draw & Bridge Prep Workflow' },
        body: {
          fa: 'ابتدا پایه محدودکننده‌تر (معمولاً مولر کج‌شده یا پایه کوتاه‌تر) مطابق محور از پیش تعیین‌شده تراش داده شده و سپس دیواره‌های روبه‌روی فضای بی‌دندانی در پایه دوم با آن هم‌راستا می‌شوند تا تمام خطوط خاتمه همزمان دیده شوند.',
          en: 'Prepare the more constrained abutment first along the surveyed axis, align the opposing proximal wall of the second abutment parallel to it, confirm unobstructed connector space, and verify simultaneous 360° visibility of all margins.',
        },
        bullets: [
          {
            fa: 'کاهش کافی در ناحیه اتصال ریتینر به پونتیک بدون تضعیف دیواره عاجی باقی‌مانده بسیار مهم است.',
            en: 'Ensure balanced reduction at interproximal connector regions without encroaching unnecessarily into pulp horns.',
          },
          {
            fa: 'بلافاصله بریج موقت متصل را با ایمبریژورهای باز برای عبور نخ دندان بسازید و از فشار روی مخاط پونتیک پرهیز کنید.',
            en: 'Deliver a splinted provisional with open hygienic embrasures and passive light contact over the ridge mucosa.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت توازی، آندرکات و فضای کانکتور', en: '7. Parallelism, Undercut & Connector Quality Control' },
        body: {
          fa: 'در نمای اکلوزالی با یک چشم باز از فاصله مناسب، تمام خط خاتمه ۳۶۰ درجه هر پایه باید همزمان رویت شود و اسکن یا قالب سریع کنترل توازی در موارد چندواحدی طویل مفید است.',
          en: 'Through single-eye occlusal mirror view (or intraoral scan undercut map), every 360° finish line on all abutments must remain visible simultaneously without shadowing.',
        },
        bullets: [
          {
            fa: 'همگرایی بین دو پایه نباید از طریق بیش‌تراشی مخروطی شدید به قیمت از دست رفتن گیر فردی هر پایه به دست آید.',
            en: 'Do not achieve apparent draw by grossly over-tapering individual abutments at the expense of retention/resistance.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'goodacre-2001-crownprep'],
      },
      {
        id: 'prostho-bridge-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در تراش بریج ثابت', en: '8. Common Bridge Preparation Errors' },
        body: {
          fa: 'عدم هم‌راستایی محور نشست بین پایه‌ها، تراش ناکافی برای ضخامت کانکتور، پونتیک بیش‌ازحد پهن یا چسبیده با فشار به لثه در بریج موقت، و بستن ایمبریژورها خطاهای رایج‌اند.',
          en: 'Divergent abutment draw paths, insufficient connector reduction, ridge-blanching pontic pressure in provisionals, and closed gingival embrasures routinely cause lab rejections and tissue inflammation.',
        },
        bullets: [
          {
            fa: 'قانون آنته را به عنوان مطلق رد نکنید، اما بدون کنترل التهاب و اکلوژن نیز به پایه‌های ضعیف بار تحمیل نکنید.',
            en: 'Avoid both rigid dogmatism about Ante law and overloading inflamed, mobile abutments.',
          },
        ],
        sourceIds: ['lulic-2007-antes-law', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی آندرکات جزئی بین پایه‌ها و گیر بریج موقت', en: '9. Troubleshooting Subtle Inter-Abutment Draw Conflicts' },
        body: {
          fa: 'اگر در کنترل بصری یا اسکن نوری اختلاف محور بین پایه‌ها دیده شود، ابتدا با اصلاح دیواره متقاطع دارای بیشترین ضخامت عاجی مسیر نشست را باز کرده و از اسکن/آلژینات سریع برای تایید اصلاح استفاده کنید.',
          en: 'When slight path conflicts emerge on mirror check or digital undercut analysis, selectively realign the wall with greater dentin thickness and verify draw with a quick study scan or cast.',
        },
        bullets: [
          {
            fa: 'اگر یک پایه کاملاً کج است و اصلاح آن پالپ را تهدید می‌کند، گزینه ریتینر با کاپینگ تلسکوپیک یا طراحی ترکیبی را با لابراتوار بررسی کنید.',
            en: 'Where severe tilt threatens pulp exposure, evaluate orthodontic uprighting or a coping/two-piece design with the lab.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی پالپ پایه‌های کج‌شده و بهداشت لثه زیر پونتیک', en: '10. Pulp Safety on Tilted Molars & Pontic Tissue Health' },
        body: {
          fa: 'حفاظت از شاخ پالپ مزیال در مولرهای مزیو-تیلت‌شده، پرهیز از فشار ایسکمیک پونتیک روی مخاط ریج، و آموزش استفاده از سوپرفلاس زیر بریج موقت از نکات کلیدی ایمنی بیمار هستند.',
          en: 'Avoid encroaching on mesial pulp horns in tilted molars, prevent ischemic mucosal compression beneath provisional pontics, and instruct patients on superfloss threading.',
        },
        bullets: [
          {
            fa: 'پیش از مرخص کردن بیمار، عبور آزاد سوپرفلاس از زیر پونتیک موقت را امتحان کنید.',
            en: 'Physically verify superfloss clearance beneath the provisional pontic before dismissal.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-bridge-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی طراحی پونتیک، کانکتور و پایه‌ها', en: '11. Documenting Abutments, Pontic Design & Lab Rx' },
        body: {
          fa: 'ثبت شماره دندان‌های پایه و پونتیک، نوع پونتیک (Modified ridge lap / Ovate)، متریال و ابعاد مورد انتظار کانکتور، و شید نهایی/پایه در فرم لابراتوار ضروری است.',
          en: 'Record abutment and pontic teeth, pontic contour design, ceramic/alloy material specification, and final/stump shades cleanly in chart and laboratory prescription.',
        },
        bullets: [
          {
            fa: 'ثبت آموزش بهداشت زیر پونتیک و تحویل بریج موقت با سمان بدون اوژنول.',
            en: 'Document eugenol-free provisional luting and patient oral hygiene instruction.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-br-sec-1',
        title: { fa: 'بخش ۱: ارزیابی پریودنتال و توجیه بیومکانیکی پایه‌ها', en: 'Section 1: Periodontal Check & Abutment Biomechanics' },
        items: [
          {
            id: 'prostho-br-c1',
            text: {
              fa: 'سنجش عمق پاکت، لقی و رادیوگرافی پری‌اپیکال تمام پایه‌ها و اطمینان از کنترل التهاب پریودنتال پیش از تراش',
              en: 'Record probing depths, mobility, and periapical bone on all abutments; stabilize periodontal health pre-prep',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'lulic-2007-antes-law',
            critical: true,
          },
          {
            id: 'prostho-br-c2',
            text: {
              fa: 'ارزیابی طول دهانه بی‌دندانی، موقعیت دندان‌های کج و توجیه بیومکانیکی بریج (پرهیز از تفسیر سفت قانون آنته)',
              en: 'Evaluate edentulous span length, tilted abutments, and FPD biomechanics beyond rigid Ante law rules',
            },
            sourceRef: 'lulic-2007-antes-law',
            critical: true,
          },
          {
            id: 'prostho-br-c3',
            text: {
              fa: 'تحلیل مدل تشخیصی روی سورویور برای تعیین محور نشست مشترک و پیش‌بینی نواحی نیازمند بیلدآپ یا اصلاح',
              en: 'Survey diagnostic cast for shared path of insertion and flag walls needing core buildup or recontouring',
            },
            sourceRef: 'shillingburg-prostho',
          },
        ],
      },
      {
        id: 'prostho-br-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی مسیر نشست و ایندکس پیش‌تراش', en: 'Section 2: Path-of-Draw Setup & Diagnostic Matrices' },
        items: [
          {
            id: 'prostho-br-c4',
            text: {
              fa: 'تایید وجود بیلدآپ/اندو سالم روی پایه‌ها و آماده بودن واکس‌آپ/ایندکس سیلیکونی بریج موقت و کاهش',
              en: 'Confirm sound abutment cores/endodontics and prepare silicone reduction + provisional matrices from wax-up',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-br-c5',
            text: {
              fa: 'تنظیم موقعیت سر بیمار و آینه دهانی بزرگ جهت رویت همزمان هر دو پایه از یک زاویه دید واحد',
              en: 'Position patient head and large mouth mirror for simultaneous single-eye line of sight across all abutments',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'shillingburg-prostho',
          },
          {
            id: 'prostho-br-c6',
            text: {
              fa: 'محافظت از دندان مجاور غیرپایه با ماتریکس فلزی و تست اسپری آب خنک‌کننده توربین پیش از شروع تراش',
              en: 'Shield non-abutment adjacent teeth with metal matrix and confirm copious turbine water spray pre-prep',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
      {
        id: 'prostho-br-sec-3',
        title: { fa: 'بخش ۳: تراش هم‌راستای پایه‌ها و فضای کانکتور', en: 'Section 3: Co-Aligned Abutment Prep & Connector Clearance' },
        items: [
          {
            id: 'prostho-br-c7',
            text: {
              fa: 'تراش پایه نخست مطابق محور انتخابی و سپس هم‌راستاسازی دیواره‌های مقابل پایه دوم بدون تراش تهاجمی مزیال مولر کج',
              en: 'Prep primary abutment first along planned path, then align secondary walls without pulpal threat on tilted molars',
            },
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
          {
            id: 'prostho-br-c8',
            text: {
              fa: 'ایجاد فضای کافی در ناحیه کانکتورهای بین‌دندانی (ارتفاع × پهنا) مطابق دقیق راهنمای IFU سرامیک یا فلز',
              en: 'Provide adequate interproximal connector dimensions (height x width) per chosen ceramic/alloy IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-br-c9',
            text: {
              fa: 'تایید یک‌چشمی همزمان تمام مارجین‌های ۳۶۰ درجه با آینه بزرگ (یا چک دیجیتال آندرکات) و رفع فوری بایند بین‌پایه‌ای',
              en: 'Confirm 360° margin visibility simultaneously via single mirror view (or digital undercut map) and eliminate binds',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-br-sec-4',
        title: { fa: 'بخش ۴: بریج موقت بهداشتی و مستندسازی لابراتوار', en: 'Section 4: Hygienic Provisional & Lab Rx Documentation' },
        items: [
          {
            id: 'prostho-br-c10',
            text: {
              fa: 'ساخت و تطبیق بریج موقت با کانتور پونتیک تمیزپذیر بدون رنگ‌پریدگی مخاط ریج بی‌دندانی',
              en: 'Fabricate and contour hygienic pontic provisional with zero blanching against edentulous ridge mucosa',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-br-c11',
            text: {
              fa: 'آزمایش عبور نخ دندان مخصوص (Superfloss) از ایمبریژورها و زیر پونتیک و آموزش بهداشت روزانه به بیمار',
              en: 'Test superfloss clearance through gingival embrasures and beneath pontic; train patient in daily plaque control',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-br-c12',
            text: {
              fa: 'ثبت دندان‌های پایه/پونتیک، طرح پونتیک (Ovate/Modified Ridge Lap)، متریال و فضای کانکتور در فرم لابراتوار',
              en: 'Document abutments, pontic design, restorative material, and connector plan on lab Rx and patient chart',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'رویت پیوسته ۳۶۰ درجه تمام مارجین‌های پایه‌ها در یک زاویه دید واحد و ایمبریژورهای باز برای عبور نخ دندان زیر بریج موقت.',
        en: 'Simultaneous 360° finish-line visibility across all abutments and verified floss clearance under provisional pontic.',
      },
    ],
    safetyNotes: [
      {
        fa: 'پرهیز از تراش تهاجمی دیواره مزیال مولرهای کج‌شده برای جلوگیری از اکسپوز پالپ و پرهیز از فشار پونتیک روی مخاط.',
        en: 'Prevent mesial pulp exposure on tilted molars and avoid ischemic pontic pressure on edentulous mucosa.',
      },
    ],
    warnings: [
      {
        fa: 'نادیده‌گرفتن التهاب پریودنتال فعال یا کم‌تراشی ناحیه کانکتور در بریج‌های تمام‌سرامیک باعث شکست زودهنگام یا لق‌شدن بریج می‌شود.',
        en: 'Active periodontal inflammation or undersized interproximal ceramic connectors leads to early failure.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تراش هر پایه به طور مستقل بدون مرجع‌دهی محور نشست پایه دیگر.',
        en: 'Preparing each abutment independently without referencing the shared path of draw.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در صورت تردید به آندرکات بین‌پایه‌ای، اسکن دیجیتال تحلیل آندرکات یا کست سریع چک‌پلاس تهیه و پیش از قالب نهایی اصلاح کنید.',
        en: 'Resolve borderline draw conflicts via digital undercut mapping or rapid check-cast before final impression.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت دندان‌های پایه/پونتیک، طرح پونتیک، متریال انتخابی، ابعاد کانکتور و آموزش بهداشت زیر بریج.',
        en: 'Document abutments, pontic type, restorative material, and superfloss hygiene guidance.',
      },
    ],
    sourceIds: ['lulic-2007-antes-law', 'shillingburg-prostho', 'rosenstiel-prostho', 'goodacre-2001-crownprep', 'manufacturer-ifu-unverified'],
    tags: ['bridge', 'fpd', 'ante law', 'parallelism', 'بریج ثابت'],
  }),

  // 3. Conventional Impression
  buildGuide({
    id: 'prostho-conv-impression',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-conv-impression',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'قالب‌گیری متداول (الاستومرهای PVS/پلی‌اتر و آلژینات)',
      en: 'Conventional Impression (PVS, Polyether & Alginate)',
    },
    englishTerminology: 'Elastomeric Impressions, Gingival Retraction & Disinfection',
    summary: {
      fa: 'پروتکل علمی قالب‌گیری متداول شامل تمایز PVS، پلی‌اتر و آلژینات (آب‌گریزی، ثبات ابعادی، سختی در آندرکات‌ها و سینرزیس/ایمبیبیشن)، کنار زدن دولایه لثه و احتیاط قلبی در برابر نخ آغشته به اپی‌نفرین، اجتناب از دستکش لاتکس با PVS و ضدعفونی استاندارد پیش از لابراتوار.',
      en: 'Comprehensive conventional impression protocol contrasting PVS, polyether, and alginate (wettability, dimensional stability, rigidity, syneresis/imbibition), double-cord retraction with epinephrine cardiovascular caution, latex-free PVS handling, and CDC disinfection.',
    },
    description: {
      fa: 'انتخاب و اجرای دقیق قالب‌گیری نهایی الاستومری (تک‌مرحله‌ای یا دومرحله‌ای) و قالب‌گیری تشخیصی آلژینات با کنترل کامل هموستاز، بافت لثه و مهارکننده‌های پلیمریزاسیون.',
      en: 'Selection and execution of precision elastomeric impressions (1-step or 2-step) and alginate impressions with hemostasis, gingival displacement, and polymerization-inhibition control.',
    },
    purpose: {
      fa: 'ثبت دقیق و بدون اعوجاج خط خاتمه، نیم‌میلی‌متر آپیکال ریشه و بافت‌های مجاور جهت ساخت دای دقیق بدون آسیب به شیار لثوی یا آلودگی لابراتوار.',
      en: 'Capture void-free finish lines plus apical emergence anatomy without sulcular trauma, setting distortion, or cross-contamination.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 25,
    icon: 'Crown',
    indications: [
      {
        fa: 'ثبت دقیق دای نهایی روکش/بریج/اینله/پست با PVS یا پلی‌اتر، و ثبت کست‌های تشخیصی یا فک مقابل با آلژینات.',
        en: 'Master die impressions for crowns/FPDs/inlays (PVS or polyether) and opposing/diagnostic study casts (alginate).',
      },
    ],
    contraindications: [
      {
        fa: 'قالب‌گیری الاستومری حین خونریزی فعال شیار لثوی یا وجود بقایای هموستاتیک سولفوردار شسته‌نشده؛ کاربرد پلی‌اتر صلب روی دندان‌های به شدت لقی‌دار یا آندرکات‌های عمیق بدون بلاک‌اوت.',
        en: 'Taking elastomer impressions amid active sulcular bleeding or unwashed ferric/sulfur residue; using rigid polyether on mobile teeth or unblocked deep undercuts.',
      },
    ],
    patientFactors: [
      {
        fa: 'غربالگری قلبی-عروقی پیش از انتخاب عامل هموستاتیک (پرهیز از نخ اپی‌نفرین در بیماران فشار خون/قلبی)، رفلکس تهوع و وضعیت لقی دندان‌ها یا ایمبریژورهای باز.',
        en: 'Screen cardiovascular history before hemostatic choice (avoid epinephrine cords in cardiac/hypertensive patients), gag reflex, tooth mobility, and open embrasures.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'تری صلب سوراخ‌دار فلزی یا کاستوم تری آکریلی دارای استاپ و اسپیسر، قلم کوردپکر دندانه‌دار، تفنگ کارتریج و تیپ تزریق داخل دهانی',
        en: 'Rigid perforated metal stock tray or custom acrylic tray with stops, serrated cord packer, automix dispenser, and intraoral tips',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'نخ‌های رترکشن (مانند #000 و #00)، کلرید آلومینیوم (یا خمیر رترکشن)، PVS یا پلی‌اتر و ادهزیو متناظر، یا آلژینات + دستکش نیتریل/وینیل',
        en: 'Retraction cords (#000/#00), aluminum chloride hemostatic, PVS or polyether + matching tray adhesive, or alginate + nitrile/vinyl gloves',
      },
    ],
    materialRefs: ['mat-pvs', 'mat-alginate'],
    equipmentPreparation: [
      {
        fa: 'اعمال یکنواخت ادهزیو اختصاصی روی تری خشک تا لبه بیرونی و صبر کامل برای تبخیر حلال طبق IFU پیش از بارگذاری ماده.',
        en: 'Coat clean dry tray interior and rims with brand-matched tray adhesive and allow complete solvent evaporation per IFU.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-ci-p1',
        text: {
          fa: 'امتحان تری در دهان (فضای یکنواخت برای ماده و نبود تماس با دیواره تراش)، کنترل بلاک‌اوت ایمبریژورهای باز و پوشیدن دستکش غیرلاتکسی برای PVS',
          en: 'Try in tray for uniform bulk clearance, block out wide embrasures if rigid elastomer is used, and don nitrile/vinyl gloves for PVS',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'donovan-2004-impressions',
        critical: true,
      },
      {
        id: 'prostho-ci-p2',
        text: {
          fa: 'پک آرام نخ رترکشن (تک یا دولایه) با هموستاتیک غیر-اپی‌نفرین در شیار لثوی بدون پاره کردن اپیتلیوم اتصالی',
          en: 'Pack retraction cord(s) gently using non-epinephrine hemostatic without lacerating junctional epithelium',
        },
        instrumentRef: 'inst-cord-crown',
        sourceRef: 'little-falace',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-ci-s1',
        text: {
          fa: 'شستشوی کامل بقایای هموستاتیک از روی تراش و مرطوب‌سازی ملایم پیش از بیرون کشیدن آرام نخ بالایی (در تکنیک دولایه)',
          en: 'Rinse all hemostatic residue thoroughly and dampen top cord gently before atraumatic removal (in double-cord technique)',
        },
        sourceRef: 'rosenstiel-prostho',
      },
      {
        id: 'prostho-ci-s2',
        text: {
          fa: 'تزریق پیوسته لایت‌بادی داخل شیار با نگه‌داشتن سرنگ درون ماده برای جلوگیری از حبس هوا',
          en: 'Syringe light-body wash continuously inside retracted sulcus keeping tip submerged to eliminate air voids',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'donovan-2004-impressions',
        critical: true,
      },
      {
        id: 'prostho-ci-s3',
        text: {
          fa: 'نشاندن آرام تری پرشده از ماده سنگین و نگه‌داشتن کاملاً بی‌حرکت تا پایان کامل زمان ست دهانی ذکرشده در IFU',
          en: 'Seat heavy-body tray passively and hold completely still throughout the full intraoral setting time listed in IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'prostho-ci-s4',
        text: {
          fa: 'خروج یک‌ضرب، شمارش و اطمینان از خروج تمام نخ‌های رترکشن، بررسی ۳۶۰ درجه مارجین و ضدعفونی قالب (و ریختن فوری آلژینات)',
          en: 'Snap-remove tray, confirm zero cord/wash fragments in sulcus, verify 360° margin capture, disinfect per CDC, and pour alginate promptly',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-conv-impression-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی و مقایسه مواد قالب‌گیری متداول', en: '1. Overview & Comparison of Conventional Impression Materials' },
        body: {
          fa: 'انتخاب بین سیلیکون افزایشی (PVS)، پلی‌اتر و آلژینات بر پایه ثبات ابعادی، آب‌دوستی، استحکام پارگی و صلبیت پس از سخت‌شدن انجام می‌شود (Donovan & Chee 2004). PVS ثبات ابعادی و بازیابی الاستیک بسیار بالا و امکان نگهداری چندروزه دارد اما ذاتی آب‌گریز است؛ پلی‌اتر آب‌دوست‌تر بوده ولی سختی بالای آن در آندرکات‌ها ریسک دارد؛ آلژینات نیز به سرعت دچار سینرزیس و ایمبیبیشن می‌شود.',
          en: 'Selecting among polyvinyl siloxane (PVS), polyether, and irreversible hydrocolloid (alginate) balances dimensional stability, hydrophilicity, tear strength, and set rigidity (Donovan & Chee 2004). PVS offers superior elastic recovery and multi-day stability despite lower wettability; polyether is hydrophilic but rigid in undercuts; alginate suffers rapid syneresis and imbibition unless poured promptly.',
        },
        clinicalNote: {
          fa: 'آلژینات باید در اسرع وقت (یا در بازه مجاز انواع Extended-pour در IFU) داخل دستمال مرطوب پوشانده نشده به آب اضافی نگهداری و ریخته شود تا اعوجاج نگیرد.',
          en: 'Pour conventional alginate promptly (or within IFU extended-pour limits) while preventing water pooling or desiccation.',
        },
        sourceIds: ['donovan-2004-impressions', 'phillips-materials'],
      },
      {
        id: 'prostho-conv-impression-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب تکنیک ۱-مرحله‌ای یا ۲-مرحله‌ای', en: '2. Indications & 1-Step vs. 2-Step Impression Technique' },
        body: {
          fa: 'PVS و پلی‌اتر برای قالب نهایی پروتز ثابت، دای‌های چندواحدی و ایمپلنت کاربرد دارند و آلژینات برای کست‌های مطالعه و فک مقابل؛ در تکنیک ۲-مرحله‌ای پوتی-واش وجود اسپیسر یکنواخت برای لایت‌بادی ضروری است تا بازگشت الاستیک پوتی به دای کوچکتر منجر نشود.',
          en: 'Use PVS or polyether for definitive fixed dies and implant transfers, and alginate for opposing/diagnostic models; in 2-step putty-wash impressions, uniformly relieve the primary putty so compressed putty rebound does not shrink die dimensions.',
        },
        bullets: [
          {
            fa: 'کاستوم تری با اسپیسر یکنواخت ضخامت الاستومر را کنترل کرده و مصرف ماده و اعوجاج پلیمریزاسیون را کاهش می‌دهد.',
            en: 'Custom trays with controlled spacer thickness limit polymerization shrinkage distortion.',
          },
        ],
        sourceIds: ['donovan-2004-impressions', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-conv-impression-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها و مهارکننده‌های شیمیایی پلیمریزاسیون', en: '3. Limitations & Chemical Setting Inhibition' },
        body: {
          fa: 'گوگرد موجود در دستکش‌های لاتکس و برخی محلول‌های هموستاتیک یا بقایای رزین اکسیژن-مهارشده کاتالیزور پلاتینیوم PVS را مختل می‌کنند و سطح قالب را چسبناک و غیردقیق می‌سازند.',
          en: 'Sulfur in latex gloves, unwashed ferric/hemostatic residues, and resin oxygen-inhibited layers poison the platinum catalyst in PVS, yielding sticky, distorted marginal surfaces.',
        },
        bullets: [
          {
            fa: 'همیشه پیش از دست زدن به پوتی یا ناحیه قالب‌گیری PVS دستکش نیتریل یا وینیل بپوشید و ایمبریژورهای باز را با موم مسدود کنید در صورت کاربرد پلی‌اتر.',
            en: 'Always wear nitrile or vinyl gloves when handling PVS and block out wide embrasures before using stiff polyether.',
          },
        ],
        sourceIds: ['phillips-materials', 'donovan-2004-impressions'],
      },
      {
        id: 'prostho-conv-impression-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار و احتیاط هموستاتیک‌های سیستمیک', en: '4. Patient Screening & Hemostatic Vasoconstrictor Safety' },
        body: {
          fa: 'بررسی سابقه بیماری قلبی-عروقی و فشار خون پیش از کنار زدن لثه ضروری است، زیرا نخ‌های آغشته به اپی‌نفرین می‌توانند جذب سیستمیک و تاکی‌کاردی/بحران فشار خون ایجاد کنند و با کلرید آلومینیوم جایگزین می‌شوند.',
          en: 'Screen cardiovascular and hypertensive history before gingival retraction: epinephrine-impregnated cords risk systemic absorption and tachycardia/hypertension (Little & Falace 2023) and should be replaced by aluminum chloride.',
        },
        bullets: [
          {
            fa: 'در بیماران با رفلکس تهوع شدید، وضعیت نشسته عمودی، تنفس بینی، تست سایز تری و کنترل زیاده‌ریزی ماده از انتهای تری کمک‌کننده است.',
            en: 'For severe gagging, seat patient upright, guide nasal breathing, and avoid overloading posterior tray borders.',
          },
        ],
        sourceIds: ['little-falace', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-conv-impression-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تری صلب، ادهزیو و هم‌زدن/تزریق', en: '5. Rigid Tray, Adhesive Drying & Dispensing Setup' },
        body: {
          fa: 'تری پلاستیکی نرم زیر فشار نشست پوتی باز شده و هنگام خروج جمع می‌شود و کست را باریک می‌کند؛ لذا تری فلزی صلب یا کاستوم آکریلی با لایه نازک ادهزیو خشک‌شده مطابق زمان IFU الزامی است.',
          en: 'Flexible plastic stock trays flex under heavy putty pressure and rebound on removal, narrowing dies; use rigid metal or custom trays coated evenly with brand-matched adhesive dried fully per IFU.',
        },
        bullets: [
          {
            fa: 'خونریزی ابتدایی کارتریج اتومیکس (Bleed) پیش از نصب تیپ مخلوط‌کن از نسبت غلط پایه/کاتالیزور جلوگیری می‌کند.',
            en: 'Bleed dual-barrel cartridges evenly before attaching mixing tips so base and catalyst ratios start balanced.',
          },
        ],
        sourceIds: ['donovan-2004-impressions', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-conv-impression-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی رترکشن دولایه، تزریق شیاری و ثبت مارجین', en: '6. Double-Cord Retraction, Sulcular Wash & Tray Seating' },
        body: {
          fa: 'در تکنیک دولایه، نخ ظریف (#000) در عمق شیار باقی می‌ماند تا خروج مایع شیاری را مهار کند و نخ دوم (#00) روی آن کنار زدن عرضی می‌دهد؛ پس از شستشو و خشک ملایم، نخ رویی مرطوب بیرون کشیده شده و بلافاصله لایت‌بادی در شیار تزریق و تری نشانده می‌شود.',
          en: 'In double-cord retraction, a thin apical cord (#000) stays in situ to seal crevicular fluid while a thicker coronal cord (#00) displaces tissue laterally; after rinsing hemostatic and wetting the top cord to remove cleanly, immediately syringe light-body and seat the loaded tray.',
        },
        bullets: [
          {
            fa: 'تا اتمام کامل زمان ست داخل دهانی ذکرشده در IFU برند (نه فقط خمیر اضافی روی دست، زیرا گرمای دهان متفاوت است) تری را حرکت ندهید.',
            en: 'Hold tray motionless for the full intraoral setting duration specified in the product IFU—never pull early based solely on bench leftovers.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'donovan-2004-impressions', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-conv-impression-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت قالب نهایی', en: '7. Master Impression Quality Control Criteria' },
        body: {
          fa: 'تحت نور مناسب و بزرگ‌نمایی، کل خط خاتمه ۳۶۰ درجه به علاوه حداقل ۰.۵ میلی‌متر از سطح ریشه زیر مارجین باید بدون حباب، پارگی، کشیدگی (Drag) یا نمایش بدنه تری از میان ماده قابل مشاهده باشد.',
          en: 'Under magnification, inspect for an unbroken 360° finish line plus ≥0.5 mm of apical tooth beyond the margin without voids, thin-edge tears, drag lines, or tray show-through at the preparation.',
        },
        bullets: [
          {
            fa: 'عدم چسبندگی ماده به تری یا جداشدن از دیواره تری به معنای نیاز به تکرار قالب است.',
            en: 'Any detachment of elastomer from the tray walls invalidates the impression due to rebound distortion.',
          },
        ],
        sourceIds: ['donovan-2004-impressions', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-conv-impression-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع قالب‌گیری متداول', en: '8. Common Conventional Impression Errors' },
        body: {
          fa: 'خروج زودهنگام قبل از تکمیل ست الاستومر، خشک‌کردن ناکافی ادهزیو تری، تزریق با نوک سرنگ خارج از ماده (حباب‌سازی)، باقی‌گذاشتن تکه نخ/واش زیر لثه، و تاخیر در ریختن آلژینات یا ضدعفونی ناسازگار با متریال خطاهای اصلی‌اند.',
          en: 'Early tray removal, pooling uncured tray adhesive, lifting syringe tips out of wash paste, failing to retrieve torn wash/cord tags, and delayed alginate pouring or incompatible soaking ruin accuracy.',
        },
        bullets: [
          {
            fa: 'استفاده از سرنگ با باقی‌مانده سولفور یا دستکش لاتکس حتی تماس کوتاه با خمیر پوتی PVS را خراب می‌کند.',
            en: 'Even brief contact with latex gloves compromises PVS setting at surface margins.',
          },
        ],
        sourceIds: ['phillips-materials', 'donovan-2004-impressions'],
      },
      {
        id: 'prostho-conv-impression-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی خونریزی مجدد، حباب و گیر تری در دهان', en: '9. Troubleshooting Re-Bleeding, Voids & Locked Rigid Trays' },
        body: {
          fa: 'در صورت خونریزی پس از خروج نخ رویی، رترکشن ملایم با هموستاتیک کلرید آلومینیوم یا خمیر رترکشن تکرار و کاملاً شسته شود؛ برای حباب روی مارجین هرگز روی قالب ریخته‌نشده لکه نگیرید و قالب را یکپارچه تکرار کنید.',
          en: 'If sulcular bleeding recurs upon cord removal, reapply aluminum chloride or hemostatic retraction paste gently and rinse clean; never patch marginal voids with wash—retake the impression cleanly.',
        },
        bullets: [
          {
            fa: 'برای خروج تری صلب گیرکرده در آندرکات، هوای ملایم یا رهاسازی یک‌طرفه سیل مخاطی بدون اهرم‌زدن روی دندان پایه استفاده کنید.',
            en: 'To release a tight impression, break the peripheral seal gently with finger pressure or air rather than torquing prepared teeth.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'donovan-2004-impressions'],
      },
      {
        id: 'prostho-conv-impression-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی شیار لثوی، کنترل عفونت CDC و آلرژی لاتکس', en: '10. Sulcus Safety, CDC Disinfection & Vasoconstrictor Alerts' },
        body: {
          fa: 'بازرسی شیار لثوی جهت خروج ۱۰۰٪ نخ رترکشن و قطعات واش، پرهیز از نخ اپی‌نفرین در بیماران قلبی و شستشو/ضدعفونی استاندارد قالب پیش از ارسال به لابراتوار مطابق پروتکل CDC و سازگاری شیمیایی ماده الزامی است.',
          en: 'Inspect the gingival sulcus to ensure 100% cord and elastomer retrieval, avoid epinephrine cords in cardiovascular patients, and rinse/disinfect impressions per CDC and material-compatibility IFUs before lab transfer.',
        },
        bullets: [
          {
            fa: 'آلژینات و پلی‌اتر نباید طولانی‌مدت در محلول آبی غوطه‌ور بمانند تا تورم/ایمبیبیشن رخ ندهد؛ زمان و نوع اسپری/غوطه‌وری را از IFU چک کنید.',
            en: 'Avoid prolonged aqueous immersion of hydrocolloids or polyether; follow IFU-approved disinfectant and contact time.',
          },
        ],
        sourceIds: ['cdc-infection', 'little-falace', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-conv-impression-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی قالب، نخ خارج‌شده و ضدعفونی', en: '11. Charting Impression, Cord Retrieval & Disinfection' },
        body: {
          fa: 'ثبت نوع ماده قالب‌گیری، تکنیک و شمارش تاییدشده خروج تمام نخ‌های رترکشن در پرونده، به علاوه برچسب ضدعفونی و دستور زمان ریختن گچ (شامل تاخیر خروج هیدروژن در برخی PVSها مطابق IFU) روی فرم لابراتوار ضروری است.',
          en: 'Document impression material, confirmed removal of every retraction cord piece, disinfection completion, and pour-timing instructions (including IFU outgassing delay if required) on the lab Rx.',
        },
        bullets: [
          {
            fa: 'ثبت نوع عامل هموستاتیک مصرفی برای پیگیری واکنش‌های بافتی در ویزیت بعدی.',
            en: 'Record hemostatic agent used for clinical traceability at delivery.',
          },
        ],
        sourceIds: ['cdc-infection', 'rosenstiel-prostho'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-ci-sec-1',
        title: { fa: 'بخش ۱: غربالگری بیمار، انتخاب ماده و تست تری', en: 'Section 1: Patient Screen, Material Choice & Tray Fit' },
        items: [
          {
            id: 'prostho-ci-c1',
            text: {
              fa: 'غربالگری سوابق قلبی-عروقی و پرهیز از نخ رترکشن اپی‌نفرین‌دار به نفع عوامل هموستاتیک غیرسیستمیک یا محلول',
              en: 'Screen cardiovascular history and avoid epinephrine-impregnated cords in favor of safer hemostatic alternatives',
            },
            sourceRef: 'little-falace',
            critical: true,
          },
          {
            id: 'prostho-ci-c2',
            text: {
              fa: 'تعویض دستکش لاتکس با نیتریل یا وینیل برای PVS جهت پیشگیری از مهار پلیمریزاسیون و شستشوی سولفید دست‌ها',
              en: 'Switch from latex to nitrile/vinyl gloves before handling PVS to prevent sulfur inhibition of set',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'phillips-materials',
            critical: true,
          },
          {
            id: 'prostho-ci-c3',
            text: {
              fa: 'امتحان تری صلب با فضای کافی و اعمال ادهزیو مخصوص تا لبه‌ها و انتظار تا خشک‌شدن کامل مطابق IFU',
              en: 'Check rigid tray fit/clearance, coat interior and rims with matching adhesive, and wait full IFU drying time',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'prostho-ci-sec-2',
        title: { fa: 'بخش ۲: رترکشن لثه و کنترل هموستاز شیار', en: 'Section 2: Gingival Displacement & Sulcular Hemostasis' },
        items: [
          {
            id: 'prostho-ci-c4',
            text: {
              fa: 'جایگذاری آرام نخ رترکشن (دو نخی در شیار عمیق یا تک‌نخی کم‌تهاجمی) بدون فشار آسیب‌زا به اتصال لثوی',
              en: 'Pack retraction cord gently (single or dual-cord in deep sulcus) without tearing epithelial attachment',
            },
            instrumentRef: 'inst-cord-crown',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-ci-c5',
            text: {
              fa: 'شستشوی کامل باقیمانده محلول هموستاتیک سولفات فریک/آلومینیوم کلراید پیش از تزریق برای جلوگیری از مهار ست PVS',
              en: 'Rinse aluminum chloride/ferric sulfate residues thoroughly before syringe injection to protect PVS setting',
            },
            sourceRef: 'donovan-2004-impressions',
            critical: true,
          },
          {
            id: 'prostho-ci-c6',
            text: {
              fa: 'خروج ملایم نخ رویی در حالت مرطوب تا شیار خشک، باز و عاری از خونریزی فعال پیش از تزریق فراهم شود',
              en: 'Remove upper cord while damp to avoid epithelial tearing and verify clean, open, bleed-free sulcus margin',
            },
            instrumentRef: 'inst-cord-crown',
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
      {
        id: 'prostho-ci-sec-3',
        title: { fa: 'بخش ۳: تزریق دقیق، نشست تری و زمان ست دهانی', en: 'Section 3: Syringe Injection, Tray Seating & Intraoral Set' },
        items: [
          {
            id: 'prostho-ci-c7',
            text: {
              fa: 'خارج‌کردن مقدار اولیه نازل مخلوط‌کن (Bleed) پیش از استفاده برای تضمین اختلاط یکنواخت بیس و کاتالیست',
              en: 'Bleed dual-cartridge mixing tip prior to dispensing to guarantee uniform base/catalyst stoichiometry',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'donovan-2004-impressions',
          },
          {
            id: 'prostho-ci-c8',
            text: {
              fa: 'تزریق پیوسته لایت‌بادی دور خط خاتمه با نوک مدفون در ماده و پرکردن همزمان تری با هوی‌بادی/پوتی',
              en: 'Inject light-body continuously with tip immersed around the margin while assistant loads heavy-body tray',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'donovan-2004-impressions',
            critical: true,
          },
          {
            id: 'prostho-ci-c9',
            text: {
              fa: 'نشاندن تری در مسیر بدون تماس دیواره به دندان و نگهداشتن کاملاً بی‌حرکت تا پایان زمان ست داخل دهانی IFU',
              en: 'Seat tray passively avoiding tooth-wall contact and hold strictly motionless for full intraoral IFU set time',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-ci-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفی، پاکسازی شیار و ضدعفونی CDC', en: 'Section 4: Margin QC, Sulcus Check & CDC Disinfection' },
        items: [
          {
            id: 'prostho-ci-c10',
            text: {
              fa: 'بازرسی کامل شیار لثوی برای اطمینان از خروج ۱۰۰٪ نخ‌ها و قطعات باقیمانده لایت‌بادی پس از خروج قالب',
              en: 'Inspect gingival sulcus thoroughly to confirm 100% retrieval of all cords and wash remnants after removal',
            },
            sourceRef: 'donovan-2004-impressions',
            critical: true,
          },
          {
            id: 'prostho-ci-c11',
            text: {
              fa: 'تایید ثبت ۳۶۰ درجه بدون حباب و کشیدگی خط خاتمه + حداقل ۰.۵ میلی‌متر زیر مارجین و چسبندگی کامل به تری',
              en: 'Verify void-free, tear-free 360° finish line plus >=0.5 mm root capture and intact tray adhesive bond',
            },
            sourceRef: 'donovan-2004-impressions',
            critical: true,
          },
          {
            id: 'prostho-ci-c12',
            text: {
              fa: 'ضدعفونی متناسب با متریال (پرهیز از غوطه‌وری طولانی پلی‌اتر) مطابق CDC، ریختن فوری آلژینات و ثبت در فرم لابراتوار',
              en: 'Disinfect per material compatibility/CDC (never soak polyether), pour alginate promptly, and log on lab Rx',
            },
            materialRef: 'mat-alginate',
            sourceRef: 'cdc-infection',
            critical: true,
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'ثبت یکپارچه و بدون حباب خط خاتمه به علاوه حداقل ۰.۵ میلی‌متر سطح ریشه، چسبندگی کامل ماده به تری و خروج ۱۰۰٪ نخ‌های رترکشن.',
        en: 'Void-free 360° finish line plus ≥0.5 mm apical tooth capture, intact tray-adhesive bond, and 100% sulcus retrieval.',
      },
    ],
    safetyNotes: [
      {
        fa: 'دستکش لاتکس را پیش از کار با PVS با دستکش نیتریل/وینیل تعویض کنید و در بیماران قلبی از نخ رترکشن آغشته به اپی‌نفرین استفاده نکنید.',
        en: 'Wear nitrile/vinyl gloves for PVS and avoid epinephrine-impregnated cords in cardiovascular patients.',
      },
    ],
    warnings: [
      {
        fa: 'باقی‌ماندن تکه نخ یا لایت‌بادی داخل شیار لثوی آبسه حاد لثوی ایجاد می‌کند؛ همواره شیار لثوی را زیر نور چک کنید.',
        en: 'Inspect the sulcus closely after tray removal; retained cord or wash fragments trigger acute periodontal abscesses.',
      },
    ],
    commonMistakes: [
      {
        fa: 'خارج‌کردن زودهنگام قالب پیش از پایان ست داخل دهانی یا تاخیر در ریختن قالب آلژینات.',
        en: 'Removing elastomeric trays before full intraoral setting time or delaying alginate pouring.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در صورت مشاهده حباب یا کشیدگی روی خط خاتمه، پس از هموستاز مجدد قالب‌گیری را کامل تکرار کنید و قالب معیوب را نفرستید.',
        en: 'Never repair or submit margin-compromised impressions; re-establish dry retracted hemostasis and retake cleanly.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نوع ماده قالب‌گیری، عامل هموستاتیک، شمارش خروج نخ رترکشن و تاییدیه ضدعفونی قالب.',
        en: 'Document impression elastomer, hemostatic used, verified cord removal count, and CDC disinfection completion.',
      },
    ],
    sourceIds: ['donovan-2004-impressions', 'rosenstiel-prostho', 'phillips-materials', 'little-falace', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['impression', 'pvs', 'polyether', 'alginate', 'retraction cord', 'قالب گیری'],
  }),

  // 4. Digital Impression (Equipment)
  buildGuide({
    id: 'prostho-digital-impression',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-digital-impression',
    guideType: 'equipment',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'قالب‌گیری دیجیتال (اسکنر داخل دهانی / IOS)',
      en: 'Digital Impression & Intraoral Optical Scanning (IOS)',
    },
    englishTerminology: 'Intraoral Optical Scanner Calibration, Trueness/Precision & Scan Workflow',
    summary: {
      fa: 'راهنمای کاربرد تجهیزات اسکنر داخل دهانی شامل تمایز درستی (Trueness) و تکرارپذیری (Precision)، دقت بالای اسکن کوتاه در برابر محدودیت خطای دوخت تجمعی قوس کامل (Mangano 2017)، رترکشن خط دید نوری، اسکن‌بادی پروتز ایمپلنت و استریل تیپ.',
      en: 'Intraoral optical scanner (IOS) guide covering trueness vs. precision, high short-span reliability versus full-arch cumulative stitching limits (Mangano 2017), optical line-of-sight retraction, prosthetic scan-body seating, and CDC tip reprocessing.',
    },
    description: {
      fa: 'کالیبراسیون و راه‌اندازی بهداشتی اسکنر داخل دهانی، الگوی استاندارد اسکن قوس هدف، فک مقابل و بایت دیجیتال، و بررسی مارجین و آندرکات در نرم‌افزار CAD.',
      en: 'IOS calibration, aseptic barrier setup, systematic arch/antagonist/bite scan path, digital margin/clearance verification, and STL/PLY transfer.',
    },
    purpose: {
      fa: 'تولید مدل دیجیتال سه‌بعدی دقیق و بدون اعوجاج دوخت نوری، ضمن رعایت محدودیت‌های قوس کامل و پروتکل‌های کنترل عفونت دستگاه.',
      en: 'Acquire distortion-free 3D STL/PLY datasets with crisp margin definition while respecting full-arch optical limits and infection-control standards.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Crown',
    indications: [
      {
        fa: 'روکش‌های تک‌واحدی، اینله/آنله، ونیرها، بریج‌های کوتاه (Short-span) و پروتز ایمپلنت با اسکن‌بادی کالیبره.',
        en: 'Single crowns, inlays/onlays, veneers, short-span fixed bridges, and implant-supported restorations using calibrated scan bodies.',
      },
      {
        fa: 'مدل‌های دیجیتال تشخیصی، وکس‌آپ، نایت‌گارد و پروتزهای پارسیل/متحرک در محدوده تاییدشده نرم‌افزار.',
        en: 'Diagnostic digital models, occlusal splints, and removable frameworks within validated software workflows.',
      },
    ],
    contraindications: [
      {
        fa: 'مارجین‌های عمیق زیرلثه‌ای با خونریزی غیرقابل کنترل که دوربین نوری فاقد دید مستقیم به خط خاتمه است (قالب متداول PVS ارجح است).',
        en: 'Deep subgingival finish lines with uncontrolled hemorrhage lacking direct optical line of sight (favor conventional elastomer).',
      },
      {
        fa: 'اتکای صرف به اسکن تمام‌قوس در بریج‌های ایمپلنتی وسیع بدون تست فریم‌ورک یا جیگ تایید (Verifying jig)، با توجه به تجمع خطای دوخت در مسافت طولانی.',
        en: 'Relying solely on unverified full-arch IOS scans for cross-arch implant prostheses without verification jigs due to cumulative stitching error.',
      },
    ],
    patientFactors: [
      {
        fa: 'کنترل بزاق و حرکات زبان/گونه، آموزش بستن طبیعی در اکلوژن مرکزی (MI) پیش از اسکن بایت و توقف در صورت رفلکس تهوع یا حرکت غیرارادی.',
        en: 'Control saliva and tongue/cheek interference, rehearse repeatable MI closure before buccal bite scan, and pause if gagging occurs.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'اسکنر داخل دهانی کالیبره‌شده با تیپ استریل/اتوکلاوشده، رترکتور گونه/لب، ساکشن پرقدرت و آینه معاینه',
        en: 'Calibrated intraoral scanner with autoclaved tip, lip/cheek retractor, high-volume suction, and mouth mirror',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'نخ یا خمیر رترکشن هموستاتیک، کاور یک‌بارمصرف هندپیس و اسکن‌بادی پروتزی اختصاصی (در موارد ایمپلنت)',
        en: 'Retraction cord/paste, single-use wand barrier sleeve, and prosthetic implant scan body (for implant crowns)',
      },
    ],
    materialRefs: ['mat-pvs'],
    equipmentPreparation: [
      {
        fa: 'اجرای کالیبراسیون نوری/رنگی طبق زمان‌بندی سازنده، بازرسی آینه/منشور تیپ از نظر خش و نصب کاور محافظ بدنه هندپیس پیش از ورود بیمار.',
        en: 'Run optical/color calibration per manufacturer schedule, inspect tip mirror for scratches, and barrier-sleeve the scanner handpiece.',
      },
      {
        fa: 'روشن‌کردن گرم‌کن ضدبخار داخلی تیپ (Anti-fog heater) پیش از شروع اسکن داخل دهان.',
        en: 'Allow internal anti-fog tip heater to reach operating temperature before intraoral scanning.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-di-p1',
        text: {
          fa: 'تایید کالیبراسیون دستگاه، سلامت لنز/آینه تیپ اتوکلاوشده (در سقف چرخه مجاز IFU) و نصب کاور حفاظتی هندپیس',
          en: 'Verify device calibration, scratch-free optical tip within IFU autoclave-cycle limit, and install wand barrier sleeve',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'prostho-di-p2',
        text: {
          fa: 'تامین دید مستقیم نوری مارجین با رترکشن لثه و خشک‌کردن ملایم حوضچه‌های بزاق/خون (و رادیوگرافی تایید نشست اسکن‌بادی ایمپلنت در صورت کاربرد)',
          en: 'Ensure direct line-of-sight margin access via retraction and dry field (plus verify prosthetic scan-body full seating if implant case)',
        },
        instrumentRef: 'inst-cord-crown',
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-di-s1',
        text: {
          fa: 'اسکن فک مقابل و بایت مقدماتی در صورت نیاز، سپس خروج نخ رویی و اسکن فوری دندان تراش‌خورده طبق مسیر استاندارد IFU',
          en: 'Scan opposing arch first, remove upper cord, and immediately scan prepared tooth following IFU scan path',
        },
        sourceRef: 'manufacturer-ifu-unverified',
      },
      {
        id: 'prostho-di-s2',
        text: {
          fa: 'تایید بزرگ‌نمایی HD خط خاتمه، تکمیل حفره‌های داده (Holes) بدون دوخت کاذب بافت متحرک و پاک‌سازی آرتیفکت‌ها',
          en: 'Inspect zoomed 3D finish line, fill missing data holes cleanly without mobile mucosa artifacts, and trim stray tissue',
        },
        sourceRef: 'mangano-2017-ios',
        critical: true,
      },
      {
        id: 'prostho-di-s3',
        text: {
          fa: 'ثبت بایت باکال دوطرفه در MI واقعی، بررسی نقشه تماس اکلوژن و اجرای ابزار تحلیل فضای اکلوزال و آندرکات',
          en: 'Capture bilateral buccal bite scans in true MI, check occlusal contact map, and run software clearance/undercut analysis',
        },
        sourceRef: 'rosenstiel-prostho',
      },
      {
        id: 'prostho-di-s4',
        text: {
          fa: 'قفل‌کردن و ارسال فایل STL/PLY به لابراتوار همراه شید و دستورالعمل، و پردازش استریل تیپ اسکنر طبق CDC/IFU',
          en: 'Lock and transmit STL/PLY case to lab with shade/Rx, and reprocess scanner tip per CDC and manufacturer IFU',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-digital-impression-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: درستی (Trueness)، تکرارپذیری (Precision) و دقت نوری', en: '1. Overview: Optical Trueness, Precision & IOS Scope' },
        body: {
          fa: 'دقت اسکنر داخل دهانی با دو شاخص درستی (تطابق فایل دیجیتال با مدل مرجع واقعی) و تکرارپذیری (همخوانی اسکن‌های متوالی) سنجیده می‌شود (Mangano و همکاران، ۲۰۱۷). اسکن نوری در تک‌روکش، ونیر و بریج‌های کوتاه دقت بالینی بسیار بالایی دارد، اما در مسافت‌های طولانی تمام‌قوس به دلیل تجمع خطای دوخت تصاویر (Stitching drift) حساس‌تر است.',
          en: 'Intraoral scanner accuracy combines trueness (deviation from physical reference geometry) and precision (repeatability across scans) (Mangano et al., 2017). Optical impressions deliver high clinical reliability for single crowns and short-span restorations, whereas full-arch scans remain susceptible to cumulative image-stitching drift.',
        },
        clinicalNote: {
          fa: 'در ترمیم‌های متکی بر ایمپلنت، نقش اسکنر ثبت موقعیت پروتزی اسکن‌بادی پیچ‌شده است و از مراحل جراحی کاشت ایمپلنت مجزا است؛ نشست کامل اسکن‌بادی روی کانکشن ایمپلنت حیاتی است.',
          en: 'In implant prosthodontics, IOS captures the prosthetic scan-body position (distinct from surgical implant placement); complete seating of the scan body is mandatory.',
        },
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و موارد برتری جریان دیجیتال', en: '2. Clinical Indications for Digital Optical Scanning' },
        body: {
          fa: 'اسکن داخل دهانی در روکش‌های تکی، اینله/آنله، لمینیت، بریج‌های کوتاه، اسکن‌بادی تکی ایمپلنت و مدل‌های مطالعاتی یا اسپلینت، ضمن کاهش رفلکس تهوع بیمار امکان کنترل فوری آندرکات و فضای اکلوزالی را کنار یونیت فراهم می‌کند.',
          en: 'Ideal for single crowns, inlays/onlays, veneers, short-span FPDs, single-implant scan bodies, and study/splint casts—improving patient comfort while enabling instant chairside undercut and clearance audits.',
        },
        bullets: [
          {
            fa: 'امکان بزرگ‌نمایی چندبرابری مارجین و اصلاح فوری ناحیه تراش‌خورده پیش از مرخص کردن بیمار بدون تکرار کل قالب.',
            en: 'Allows magnified finish-line inspection and localized preparation touch-up plus selective rescanning before dismissal.',
          },
        ],
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های نوری و احتیاط در قوس کامل', en: '3. Optical Line-of-Sight & Full-Arch Limitations' },
        body: {
          fa: 'اسکنر فقط سطوحی را ثبت می‌کند که نور مستقیماً به آن‌ها بتابد؛ لذا مارجین زیرلثه‌ای مدفون زیر خون، بزاق مواج یا لثه کنارنرفته قابل بازسازی دقیق نیست. همچنین در قوس کامل ایمپلنتی بدون تایید جیگ خطای کراس-آرچ ممکن است رخ دهد.',
          en: 'Scanners only capture surfaces within direct optical line of sight; blood, pooling saliva, or collapsed sulcular gingiva obscure margins, and full-arch implant spans may accumulate cross-arch stitching drift (Mangano 2017).',
        },
        bullets: [
          {
            fa: 'بازتاب بیش‌ازحد سطوح فلزی براق یا آمالگام ممکن است نیاز به تغییر زاویه اسکن یا پودر مات‌کننده مجاز در مدل‌های قدیمی‌تر داشته باشد.',
            en: 'Specular glare on polished metal crowns may require off-axis wand angulation (check IFU on scanning-aid requirements).',
          },
        ],
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. آماده‌سازی میدان بیمار، بزاق و بایت واقعی', en: '4. Patient Field Control & Habitual Bite Check' },
        body: {
          fa: 'بیمار باید قادر به حفظ دهان نیمه‌باز، کنترل زبان با کمک رترکتور و بستن دقیق در اکلوژن واقعی (MI) باشد تا ثبت بایت باکال بدون جابه‌جایی فک پایین و بدون کج‌شدن کست دیجیتال انجام شود.',
          en: 'Ensure adequate mouth opening, soft-tissue retraction of lips/tongue, and repeatable habitual MI closure so bilateral buccal bite scans register occlusal contacts accurately.',
        },
        bullets: [
          {
            fa: 'پاک‌کردن حوضچه‌های بزاق در شیار لثوی و فوسای اکلوزالی بلافاصله پیش از عبور دوربین از خطاهای پراکندگی نوری جلوگیری می‌کند.',
            en: 'Blot occlusal grooves and sulcular saliva immediately prior to wand passage to prevent optical refraction artifacts.',
          },
        ],
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. کالیبراسیون، محافظت ضدعفونی و بازرسی تیپ', en: '5. Calibration, Barrier Sleeving & Tip Inspection' },
        body: {
          fa: 'کالیبراسیون سه‌بعدی و رنگی طبق فواصل IFU و بازرسی شیشه/آینه تیپ اتوکلاوشده از نظر خط‌افتادگی یا کدورت پس از چرخه‌های اتوکلاو پیش‌شرط درستی تصویر است؛ بدنه هندپیس و مانیتور با کاور محافظ پوشش داده می‌شوند.',
          en: 'Perform 3D/color calibration per manufacturer intervals, inspect sterilized tip optics for clouding or scratches from repeated autoclaving, and cover wand body and touchscreens with disposable barriers.',
        },
        bullets: [
          {
            fa: 'تجاوز از حداکثر تعداد چرخه اتوکلاو مجاز تیپ در IFU باعث افت دقت نوری و از بین رفتن پوشش آینه می‌شود.',
            en: 'Track tip autoclave counts against the IFU ceiling to prevent optical distortion.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-digital-impression-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی اسکن، بررسی HD مارجین و تحلیل نرم‌افزار', en: '6. Systematic Scan Path, Margin Review & Software Audit' },
        body: {
          fa: 'اسکن فک مقابل و پاکسازی بایت پیش از رترکشن، و سپس اسکن فوری قوس هدف بلافاصله بعد از برداشتن نخ رترکشن طبق الگوی حرکت اکلوزال ← لینگوال ← باکال سازنده (با همپوشانی روان) اجرا می‌شود؛ در پایان فضای اکلوزالی و آندرکات در نرم‌افزار بررسی می‌شوند.',
          en: 'Scan the opposing arch first, then remove retraction cord and capture the prepared arch smoothly along the manufacturer scan path (occlusal -> lingual/palatal -> buccal), capture bilateral buccal bite records, and run digital undercut/clearance checks.',
        },
        bullets: [
          {
            fa: 'در اسکن ایمپلنت، ابتدا بافت نرم اطراف ایمپلنت (Emergence profile) بلافاصله پس از بازکردن هیلینگ‌اباتمنت و سپس اسکن‌بادی نصب‌شده اسکن می‌شود.',
            en: 'For implant prosthetics, capture the conditioned emergence profile immediately after healing-abutment removal, then scan the seated prosthetic scan body.',
          },
        ],
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-digital-impression-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت فایل سه‌بعدی و نقشه اکلوژن', en: '7. 3D Mesh, Finish-Line & Bite Alignment Quality Control' },
        body: {
          fa: 'فایل اسکن در نمای سیاه‌وسفید بدون بافت رنگی (Monochrome/Stone mode) جهت دیده شدن واضح خط خاتمه بررسی می‌شود تا پله‌ها، حفره‌های داده، دوخت مضاعف یا برخورد فک‌های کاذب در بایت باکال کشف شوند.',
          en: 'Inspect the 3D mesh in monochrome/stone rendering—free from color masking—to confirm unbroken 360° finish lines, absence of holes/double surfaces, and realistic occlusal contact distribution.',
        },
        bullets: [
          {
            fa: 'نبود نفوذ بیش‌ازحد یا فاصله غیرواقعی دندان‌های طبیعی در نقشه تماس بایت دیجیتال.',
            en: 'Verify natural adjacent teeth show realistic contact rather than software interpenetration or unilateral lift.',
          },
        ],
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع اسکن داخل دهانی', en: '8. Common Intraoral Scanning Errors' },
        body: {
          fa: 'حرکت سریع و پرشی دوربین بدون همپوشانی کافی، اسکن زبان یا مخاط متحرک گونه روی قوس، بخارگرفتگی لنز، سقوط خون به شیار لثه و جابه‌جایی فک بیمار حین اسکن بایت از خطاهای اصلی‌اند.',
          en: 'Rapid wand jumps breaking overlap, scanning mobile cheek/tongue mucosa onto tooth geometry, lens fogging, sulcular blood pooling, and mandibular deviation during bite scan degrade accuracy.',
        },
        bullets: [
          {
            fa: 'اعتماد به نمای رنگی بدون بررسی مش سه‌بعدی ممکن است حفره‌های پنهان مارجین را بپوشاند.',
            en: 'Relying only on color-textured views can disguise surface mesh voids along the margin.',
          },
        ],
        sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-digital-impression-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی بخار، پرش دوخت و بایت ناهماهنگ', en: '9. Troubleshooting Fogging, Stitching Jumps & Bite Errors' },
        body: {
          fa: 'در صورت پرش دوخت یا قفل‌شدن نرم‌افزار در محل غلط، ناحیه معیوب را با ابزار پاک‌کن (Trim/Lock) حذف و از ناحیه خشک قابل اطمینان (مثل پالاتال/اکلوزال مجاور) مجدداً پیوند دهید؛ اگر بایت ناهماهنگ بود، اسکن بایت را پس از خشک‌کردن دوباره بگیرید.',
          en: 'If stitching drifts, crop out the corrupted mesh region and re-acquire continuously from an unambiguous dry reference cusp; if occlusal mapping looks skewed, delete and recapture bilateral buccal bite scans.',
        },
        bullets: [
          {
            fa: 'در خونریزی مقاوم زیرلثه‌ای یا دسترسی نوری ناممکن، بدون اتلاف وقت به قالب متداول PVS تغییر مسیر دهید.',
            en: 'Switch promptly to a conventional PVS impression if deep subgingival bleeding prevents line-of-sight optical capture.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-digital-impression-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل عفونت CDC، ایمنی تیپ و حفاظت چشمی', en: '10. CDC Tip Reprocessing & Wand Infection Control' },
        body: {
          fa: 'تیپ اسکنر جزء ابزارهای نیمه‌بحرانی تماس‌دار با مخاط است و باید بین هر بیمار طبق دستورالعمل سازنده و CDC شستشو، بسته‌بندی و اتوکلاو شود؛ هرگز ضدعفونی‌کننده الکلی خشن را روی آینه نوری یا بدنه لنز نامجاز نپاشید.',
          en: 'Scanner tips contact oral mucosa (semicritical) and require cleaning, pouching, and autoclaving per CDC and manufacturer IFU between patients; never spray unapproved caustic wipes onto optical windows.',
        },
        bullets: [
          {
            fa: 'پیش از تماس با دهان، از ترک نداشتن لبه تیپ یا داغ بیش‌ازحد نبودن آن مطمئن شوید.',
            en: 'Verify tip integrity (no cracked plastic or overheated mirror) prior to intraoral insertion.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-digital-impression-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی فایل دیجیتال، نسخه CAD و لاگ استریل', en: '11. Digital Case Logging, Lab Rx & Sterilization Tracking' },
        body: {
          fa: 'ثبت شناسه سفارش دیجیتال، شید و شید پایه، خط مارجین تاییدشده، نوع اسکن‌بادی ایمپلنت (در صورت وجود) و ثبت چرخه استریل/کالیبراسیون تیپ در پرونده ضروری است.',
          en: 'Record digital case order ID, shade/stump shade, verified margin file, implant scan-body system (if used), and tip sterilization/calibration log.',
        },
        bullets: [
          {
            fa: 'تایید دریافت فایل خوانا توسط لابراتوار پیش از مرخص‌شدن نهایی کیس‌های پیچیده.',
            en: 'Confirm lab portal receipt of readable STL/PLY files and Rx specifications.',
          },
        ],
        sourceIds: ['cdc-infection', 'rosenstiel-prostho'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-di-sec-1',
        title: { fa: 'بخش ۱: کالیبراسیون، بازرسی تیپ و ایمنی دستگاه', en: 'Section 1: Calibration, Tip Inspection & Device Safety' },
        items: [
          {
            id: 'prostho-di-c1',
            text: {
              fa: 'اجرای یا تایید کالیبراسیون دوره‌ای اسکنر سه‌بعدی و انتخاب پروفایل نرم‌افزاری متناسب مطابق IFU',
              en: 'Verify current 3D scanner calibration status and select case scan workflow per device IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-di-c2',
            text: {
              fa: 'بازرسی سلامت آینه/منشور تیپ استریل از نظر خش یا لک، نصب کاور محافظ بدنه و فعال‌سازی هیتر ضدبخار',
              en: 'Inspect autoclaved tip optics for scratches/residue, apply wand barrier sleeve, and pre-warm anti-fog heater',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'prostho-di-c3',
            text: {
              fa: 'ارزیابی دید مستقیم نوری مارجین (یا نیاز به اسکن‌بادی/سوئیچ به قالب متداول در خونریزی شدید زیرلثه‌ای)',
              en: 'Confirm direct optical line of sight to margin (or verify scan-body seating / PVS fallback if bleeding obscures)',
            },
            sourceRef: 'mangano-2017-ios',
          },
        ],
      },
      {
        id: 'prostho-di-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی میدان نوری و اجرای مسیر اسکن', en: 'Section 2: Field Control & Guided Arch Scanning' },
        items: [
          {
            id: 'prostho-di-c4',
            text: {
              fa: 'کنارزدن لثه، هموستاز بدون خونریزی فعال، کنار زدن گونه/زبان و خشک‌کردن ملایم دندان‌های تراش‌خورده',
              en: 'Retract gingiva, achieve hemostasis, isolate cheeks/tongue, and blot-dry prepared teeth to eliminate pooling saliva',
            },
            instrumentRef: 'inst-cord-crown',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-di-c5',
            text: {
              fa: 'اجرای روان مسیر اسکن کارخانه (اکلوزال، باکال، لینگوال) با همپوشانی پیوسته برای جلوگیری از خطای دوخت',
              en: 'Follow manufacturer scan path smoothly with steady overlap across occlusal/buccal/lingual to prevent stitching drift',
            },
            sourceRef: 'mangano-2017-ios',
            critical: true,
          },
          {
            id: 'prostho-di-c6',
            text: {
              fa: 'بررسی قوس کامل در بازسازی ایمپلنتی تمام‌قوس با جیگ تاییدی و اسکن بایت دوطرفه در اکلوژن واقعی (MI)',
              en: 'Add verification jig for cross-arch implant cases and capture bilateral buccal bite scans in true MI',
            },
            sourceRef: 'mangano-2017-ios',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-di-sec-3',
        title: { fa: 'بخش ۳: ممیزی مش سه‌بعدی و تایید کیفیت مارجین', en: 'Section 3: 3D Mesh Audit & Margin Quality Control' },
        items: [
          {
            id: 'prostho-di-c7',
            text: {
              fa: 'تغییر نما به حالت تک‌رنگ (Stone mode) جهت بازرسی وضوح ۳۶۰ درجه خط خاتمه و نبود حفره یا آرتیفکت',
              en: 'Toggle to monochrome stone mode to verify sharp 360° finish-line capture and zero critical voids',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-di-c8',
            text: {
              fa: 'حذف آرتیفکت‌های بافت متحرک (لب/زبان) و اجرای ابزارهای نرم‌افزاری تحلیل فضای اکلوزال، مسیر نشست و آندرکات',
              en: 'Trim soft-tissue artifacts and inspect digital occlusal clearance, path of insertion, and undercut maps',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-di-c9',
            text: {
              fa: 'تایید تقارن و صحت تماس‌های بایت دیجیتال در برابر اکلوژن مشاهده‌شده داخل دهان بیمار پیش از ترخیص',
              en: 'Cross-check digital bite contact map against visual intraoral MI stops before dismissing the patient',
            },
            sourceRef: 'mangano-2017-ios',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-di-sec-4',
        title: { fa: 'بخش ۴: ارسال فایل، استریل تیپ CDC و مستندسازی', en: 'Section 4: Order Dispatch, CDC Tip Reprocessing & Logging' },
        items: [
          {
            id: 'prostho-di-c10',
            text: {
              fa: 'ثبت شید/استامپ‌شید، خط مارجین، مشخصات اسکن‌بادی و ارسال فایل STL/PLY با دستور کامل به لابراتوار',
              en: 'Attach tooth/stump shades, scan-body specs, and margin notes to STL/PLY transmission for the lab',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-di-c11',
            text: {
              fa: 'دفع کاور محافظ، ضدعفونی بدنه دستگاه بدون نفوذ مایع به لنز و شستشو/اتوکلاو تیپ طبق پروتکل CDC و سقف چرخه IFU',
              en: 'Discard barrier, wipe wand body carefully, and clean/autoclave tip per CDC within IFU cycle ceiling',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'prostho-di-c12',
            text: {
              fa: 'شمارش خروج نخ رترکشن در صورت کاربرد، ثبت شماره سفارش دیجیتال و به‌روزرسانی لاگ چرخه استریل تیپ',
              en: 'Confirm cord removal if used, record digital lab order ID, and log scanner tip sterilization cycle',
            },
            sourceRef: 'cdc-infection',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'نمای پیوسته خط خاتمه در مدل تک‌رنگ سه‌بعدی، نبود آرتیفکت بافت متحرک و انطباق دقیق تماس بایت دیجیتال.',
        en: 'Continuous 360° margin definition in monochrome mesh view, zero soft-tissue artifacts, and accurate digital bite contacts.',
      },
    ],
    safetyNotes: [
      {
        fa: 'تیپ اسکنر بین هر بیمار مطابق CDC و سقف چرخه مجاز IFU استریل شود و لنز نوری از خط و خش و محلول‌های خورنده محافظت گردد.',
        en: 'Sterilize scanner tips between patients per CDC and IFU cycle limits; protect optical mirrors from scratches and harsh chemicals.',
      },
    ],
    warnings: [
      {
        fa: 'برای بازسازی‌های ایمپلنتی تمام‌قوس نباید تنها به اسکن نوری بدون تایید جیگ تکیه کرد زیرا خطای دوخت تجمعی باعث عدم نشست غیرفعال (Non-passive fit) می‌شود.',
        en: 'Do not rely solely on unverified full-arch IOS scans for cross-arch implant frameworks due to cumulative stitching error.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اسکن بایت با وجود بزاق فراوان، بخارگرفتگی تیپ یا حرکت زبان روی سطوح اکلوزال.',
        en: 'Scanning buccal bites amid pooling saliva, fogged tips, or encroaching tongue movement.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در صورت پرش دوخت، بخش معیوب مش را پاک کرده و اسکن را از ناحیه سالم مجدداً پیوند دهید؛ در خونریزی غیرقابل کنترل به PVS سوئیچ کنید.',
        en: 'Crop out stitching artifacts and rescan from a dry reference surface; switch to PVS if line-of-sight fails.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت شماره فایل دیجیتال، شید/استامپ‌شید، مشخصات اسکن‌بادی و لاگ استریل تیپ.',
        en: 'Document digital order ID, shades, implant scan-body details, and tip autoclave log.',
      },
    ],
    sourceIds: ['mangano-2017-ios', 'rosenstiel-prostho', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['digital impression', 'ios', 'trueness', 'precision', 'اسکن دیجیتال'],
  }),
];
