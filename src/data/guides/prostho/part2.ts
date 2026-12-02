import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PROSTHODONTICS_GUIDES_PART2: ClinicalGuide[] = [
  // 5. Temporary Crown (Provisional Restoration)
  buildGuide({
    id: 'prostho-temp-crown',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-temp-crown',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ساخت و تطبیق روکش موقت (Provisional Restoration)',
      en: 'Provisional Crown Fabrication & Luting',
    },
    englishTerminology: 'Direct Bis-Acryl vs. PMMA Provisionalization & Marginal Fit',
    summary: {
      fa: 'پروتکل علمی ساخت روکش موقت شامل انتخاب بین رزین بیس-اکریل (انقباض و گرمای کمتر، تعمیر با فلوئبل) و PMMA (استحکام بالاتر برای بریج طویل ولی گرم‌زایی پالپی و خطر آسیب بافتی)، حفاظت از لایه IDS، تطابق دقیق مارجین و ایمبریژور، حذف لایه مهاری اکسیژن و سمان موقت بدون اوژنول.',
      en: 'Provisional restoration protocol contrasting bis-acryl composites (low exotherm/shrinkage) versus PMMA (higher flexural strength for long spans but exothermic risk), IDS separator protection, hygienic margin/embrasure finishing, oxygen-inhibited layer removal, and eugenol-free luting.',
    },
    description: {
      fa: 'ساخت، تطبیق حاشیه‌ای، کانتور بهداشتی و سمان‌گذاری روکش/بریج موقت جهت حفاظت پالپ، ثبات موقعیت دندان و سلامت لثه تا تحویل پروتز قطعی.',
      en: 'Fabrication, marginal refinement, hygienic emergence contouring, and temporary cementation to protect prepared teeth and maintain gingival health until delivery.',
    },
    purpose: {
      fa: 'حفظ حیات پالپ و عاج بریده‌شده، جلوگیری از حرکت/اکستروژن دندان و حفظ شکل طبیعی لثه برای قالب‌گیری و سمان قطعی بدون خونریزی.',
      en: 'Seal freshly cut dentin, prevent tooth drifting/supereruption, and promote healthy non-bleeding gingiva for definitive delivery.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Crown',
    indications: [
      {
        fa: 'تمامی دندان‌های تراش‌خورده برای روکش، انله/اورله، بریج یا ونیر در فاصله زمانی میان تراش تا تحویل لابراتواری.',
        en: 'All prepared fixed prosthodontic abutments between preparation appointment and definitive prosthesis delivery.',
      },
    ],
    contraindications: [
      {
        fa: 'تحویل روکش موقت با لبه بلند، تیز یا ناهموار زیر لثه که التهاب حاد و خونریزی در جلسه تحویل ایجاد می‌کند؛ یا کاربرد مستقیم PMMA داغ بدون خنک‌کردن روی دندان زنده.',
        en: 'Delivering over-extended, rough provisional margins that inflame gingiva, or letting exothermic PMMA cure uncooled on vital teeth.',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی وجود بیلدآپ کامپوزیتی تازه یا لایه باندشده IDS (نیازمند جداکننده آبی)، طول بی‌دندانی در بریج موقت و آموزش تغذیه و بهداشت بدون کندن روکش موقت.',
        en: 'Screen for fresh composite cores or Immediate Dentin Sealing (requires water-soluble separator), provisional span length, and dietary/flossing guidance.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ایندکس سیلیکونی پیش‌تراش، تفنگ اتومیکس بیس-اکریل، فرز کارباید آکریل، دیسک‌ها/رابرهای پرداخت و ابزار حذف اضافات سمان',
        en: 'Pre-op silicone index, bis-acryl automix dispenser, acrylic carbide trimming burs, polishing discs, and scaler/explorer',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'رزین موقت Bis-acryl (یا PMMA برای موقت‌های بلندمدت/طویل)، ژل جداکننده محلول در آب (به‌خصوص روی IDS)، کامپوزیت فلو برای اصلاح لبه، گاز الکلی و سمان موقت بدون اوژنول',
        en: 'Bis-acryl provisional resin (or PMMA), water-soluble separating gel (critical over IDS), flowable composite, alcohol wipe, and eugenol-free temporary cement',
      },
    ],
    materialRefs: ['mat-pvs', 'mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'برش اضافات باکال/پالاتال ایندکس سیلیکونی پیش‌تراش برای خروج راحت رزین اضافی، آماده‌سازی لیوان آب سرد (در PMMA) و پلیت سمان موقت بدون اوژنول.',
        en: 'Trim excess flanges on pre-op silicone matrix for passive escape vents, ready cool water bath (if PMMA), and stage eugenol-free cement pad.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-tc-p1',
        text: {
          fa: 'امتحان نشست بدون تداخل ایندکس سیلیکونی روی دندان‌های مجاور و برش دریچه خروج رزین اضافی',
          en: 'Verify passive seating of silicone matrix on adjacent teeth and relieve internal flash vents',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'rosenstiel-prostho',
      },
      {
        id: 'prostho-tc-p2',
        text: {
          fa: 'اعمال لایه نازک جداکننده محلول در آب روی عاج دارای IDS یا بیلدآپ رزینی تازه و مسدودکردن آندرکات‌های مجاور',
          en: 'Apply thin water-soluble separator over IDS-sealed dentin or fresh composite cores and block out adjacent undercuts',
        },
        sourceRef: 'magne-2005-ids',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-tc-s1',
        text: {
          fa: 'تزریق پیوسته بیس-اکریل از کف اکلوزال ایندکس (نوک داخل ماده) و نشاندن با فشار ملایم یکنواخت بدون حبس حباب',
          en: 'Express bis-acryl continuously from occlusal floor of matrix keeping tip submerged and seat passively without bubbles',
        },
        sourceRef: 'manufacturer-ifu-unverified',
      },
      {
        id: 'prostho-tc-s2',
        text: {
          fa: 'خارج کردن ایندکس و روکش موقت در فاز لاستیکی/الاستیک مطابق IFU؛ در PMMA تکرار خروج و خنک‌کردن خارج از دهان',
          en: 'Remove provisional at IFU elastic phase; if using exothermic PMMA, pump on/off and chill extraorally before heat peak',
        },
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
      {
        id: 'prostho-tc-s3',
        text: {
          fa: 'پاک‌کردن لایه چسبناک مهاری اکسیژن با الکل، نشانه‌گذاری خط خاتمه با مداد، پرداخت فلاش خارج دهانی و باز کردن ایمبریژورها',
          en: 'Wipe oxygen-inhibited layer with alcohol, pencil-mark finish line, trim excess flush extraorally, and open gingival embrasures',
        },
        sourceRef: 'shillingburg-prostho',
        critical: true,
      },
      {
        id: 'prostho-tc-s4',
        text: {
          fa: 'تنظیم اکلوژن، سمان با سمان موقت بدون اوژنول (فقط در حاشیه داخلی) و پاکسازی کامل سمان اضافی از شیار لثوی',
          en: 'Equilibrate occlusion, coat internal walls sparingly with eugenol-free temporary cement, and clear sulcus thoroughly',
        },
        sourceRef: 'phillips-materials',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-temp-crown-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: نقش بیولوژیک موقت و مقایسه بیس-اکریل با PMMA', en: '1. Overview: Biologic Role & Bis-Acryl vs. PMMA Chemistry' },
        body: {
          fa: 'روکش موقت فقط یک پوشش زیبایی نیست، بلکه سد محافظ پالپ در برابر نشت باکتریایی/حرارتی، حافظ فضا در برابر جابه‌جایی دندان و قالب هدایت‌کننده سلامت لثه است. رزین‌های بیس-اکریل گرمازایی و انقباض بسیار کمتری نسبت به متیل‌متاکریلات (PMMA) دارند، اما PMMA برای بریج‌های موقت طویل یا ماندگاری طولانی‌تر استحکام خمشی بالاتر و قابلیت ریلینگ آسان‌تری ارائه می‌دهد.',
          en: 'Provisional restorations act as biologic pulp seals, occlusal/proximal space maintainers, and gingival tissue conditioners. Bis-acryl composites offer lower exotherm and shrinkage than polymethyl methacrylate (PMMA), while PMMA provides superior flexural strength and repairability for long-span or extended provisionals.',
        },
        clinicalNote: {
          fa: 'در دندان‌هایی که قبلاً عاج‌باندینگ فوری (IDS) انجام شده، رزین موقت به راحتی به لایه رزینی باند می‌شود مگر اینکه جداکننده محلول در آب (مانند ژل گلیسیرین) استفاده شود (Magne 2005).',
          en: 'On IDS-treated preparations, provisional resins lock onto the adhesive layer unless an effective water-soluble separating barrier is applied (Magne 2005).',
        },
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho', 'magne-2005-ids'],
      },
      {
        id: 'prostho-temp-crown-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب نوع ماده و سمان موقت', en: '2. Indications & Provisional Material / Cement Selection' },
        body: {
          fa: 'تک‌روکش‌ها و بریج‌های کوتاه کوتاه‌مدت کاندید بیس-اکریل مستقیم هستند؛ بریج‌های طویل یا موارد تغییر بعد عمودی (VDO) معمولاً به PMMA پردازش‌شده یا موقت میل‌شده CAD/CAM نیاز دارند و در تمام ترمیم‌های چسبنده آتی سمان موقت باید فاقد اوژنول باشد.',
          en: 'Single crowns and short spans suit direct bis-acryl composites; long spans or prolonged occlusal-scheme trials favor lab/CAD-milled PMMA, and any tooth slated for definitive resin luting requires eugenol-free temporary cement.',
        },
        bullets: [
          {
            fa: 'سمان موقت حاوی اوژنول (ZOE) با آزادسازی ترکیبات فنولی، پلیمریزاسیون رادیکال آزاد سمان رزینی قطعی را مهار می‌کند (Phillips).',
            en: 'Eugenol residues from ZOE temporary cements scavenge free radicals and impair subsequent adhesive resin cementation (Phillips).',
          },
        ],
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-temp-crown-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و خطرات رزین گرم‌زای PMMA', en: '3. Contraindications & Exothermic / Tissue Risks' },
        body: {
          fa: 'رها کردن PMMA یا رزین‌های متاکریلاتی داغ تا سخت شدن کامل روی دندان زنده می‌تواند آسیب حرارتی برگشت‌ناپذیر پالپ و سوختگی شیمیایی مخاط لثه ایجاد کند؛ همچنین ترک لبه کوتاه یا پله اضافه زیرلثه‌ای باعث التهاب لثه و تحلیل پاپیلا می‌شود.',
          en: 'Leaving polymerizing PMMA intraorally through peak exotherm causes thermal pulp injury and chemical monomer burns; short open margins or bulky subgingival overhangs trigger severe gingival inflammation.',
        },
        bullets: [
          {
            fa: 'از کاربرد موقت‌های متکی بر دیواره ضعیف در دهانه‌های طویل بدون تقویت داخلی یا فایبر پرهیز کنید.',
            en: 'Avoid unreinforced direct bis-acryl on long multi-pontic spans prone to connector fracture.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-temp-crown-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیلدآپ، اکلوژن و رعایت بهداشت موقت', en: '4. Core, Occlusion & Provisional Hygiene Assessment' },
        body: {
          fa: 'پیش از قالب‌گیری موقت، وجود پست/بیلدآپ کامپوزیتی تازه، آندرکات‌های شدید دندان‌های مجاور و عادات بیمار (گاز زدن غذای سفت، براکسیزم) بررسی و دستورالعمل نخ کشیدن با کشیدن جانبی به بیمار آموزش داده می‌شود.',
          en: 'Assess fresh composite core build-ups, deep adjacent embrasure undercuts, and parafunction; instruct the patient to slide floss out laterally rather than snapping upward.',
        },
        bullets: [
          {
            fa: 'در بیماران دارای ایمبریژور باز، حتماً آندرکات مجاور را بلاک‌اوت کنید تا روکش موقت در دهان قفل نشود.',
            en: 'Block out wide adjacent embrasures before seating the provisional matrix so cured resin does not lock interproximally.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'magne-2005-ids'],
      },
      {
        id: 'prostho-temp-crown-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ایندکس، جداکننده و ابزار پرداخت', en: '5. Matrix Relief, Separator & Finishing Bur Prep' },
        body: {
          fa: 'برش دقیق حاشیه‌های باکال/لینگوال ایندکس تا لبه لثه برای دید بهتر و فرار رزین اضافی، و آماده‌داشتن مداد نوک‌تیز، فرز آکریل، دیسک‌ها و کامپوزیت فلو برای پرکردن حباب احتمالی سرعت و کیفیت را بالا می‌برد.',
          en: 'Trim pre-op silicone matrix margins near the gingival crest for clear seating visibility and flash escape; stage sharp pencil, acrylic carbide burs, finishing discs, and flowable composite.',
        },
        bullets: [
          {
            fa: 'پرهیز از فرز الماسی روی بیس-اکریل در سرعت بالا زیرا گردوغبار صمغی ایجاد کرده و مارجین را ذوب می‌کند؛ فرز کارباید فیشور/شعله ارجح است.',
            en: 'Use fluted acrylic carbide burs rather than clogged diamonds to trim clean margins without resin smearing.',
          },
        ],
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'prostho-temp-crown-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی تزریق، خروج در فاز الاستیک، پرداخت و سمان موقت', en: '6. Stepwise Injection, Elastic-Phase Removal, Trim & Luting' },
        body: {
          fa: 'پس از تزریق پیوسته بیس-اکریل و نشاندن ایندکس، در زمان پنجره الاستیک IFU (پیش از سفت شدن کامل در آندرکات‌ها) خارج می‌شود، با الکل لایه چسبنده سطحی پاک شده، با مداد خط خاتمه مشخص و تمام اضافات خارج از خط خاتمه با دقت تا لبه تراشیده و ایمبریژورها برای نخ دندان باز و پالیش می‌شوند.',
          en: 'Inject bis-acryl continuously, remove at the IFU rubbery/elastic window before locking into undercuts, wipe oxygen-inhibited film with alcohol, pencil-trace the internal finish line, trim excess flush extraorally, open embrasures, adjust occlusion, and lute cleanly with eugenol-free cement.',
        },
        bullets: [
          {
            fa: 'سمان موقت را فقط به صورت یک نوار نازک داخلی نزدیک لبه داخلی بمالید تا فشار هیدرولیک مانع نشست کامل نشود و اضافات کمتر وارد شیار شوند.',
            en: 'Line internal provisional walls lightly near the margin rather than overfilling so excess cement does not hydraulically lift occlusion or pack deeply subgingivally.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-temp-crown-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت حاشیه، کانتکت و شیار تمیز', en: '7. Margin Fit, Contact & Cement-Free Sulcus QC' },
        body: {
          fa: 'حاشیه موقت با سوند باید هموار و هم‌تراز با خط خاتمه تراش بدون پله باشد، نخ دندان با مقاومت طبیعی از کانتکت عبور کند، ایمبریژور لثه را فشار ندهد و هیچ ذره سمان موقت زیر لثه نماند.',
          en: 'Margins must feel flush with an explorer around 360°, proximal contacts must snap floss cleanly, gingival papillae must show zero blanching, and the sulcus must be completely free of temporary cement.',
        },
        bullets: [
          {
            fa: 'اگر روکش موقت کوتاه است، پس از خشکی با کامپوزیت فلو روی دای موقت یا مستقیم اصلاح می‌شود و هرگز با مارجین باز تحویل نمی‌شود.',
            en: 'Never cement a short/open-margin provisional; reline deficiencies extraorally before luting.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-temp-crown-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع ساخت و سمان روکش موقت', en: '8. Common Provisional Fabrication & Luting Errors' },
        body: {
          fa: 'جا ماندن روکش موقت در ایندکس بیش از پنجره الاستیک و قفل‌شدن بین دندانی، ناهماهنگی اکلوژن موقت، استفاده از سمان اوژنول‌دار پیش از سمان رزینی و باقی‌گذاشتن سمان موقت زیر لثه خطاهای رایج‌اند.',
          en: 'Missing the elastic removal window so resin locks interproximally, leaving high centric/excursive contacts, applying ZOE before adhesive resin luting, and leaving subgingival cement fragments are frequent errors.',
        },
        bullets: [
          {
            fa: 'حذف بیش‌ازحد دیواره مارجین حین پرداخت با فرز باعث کوتاه شدن لبه، حساسیت دندانی و رشد لثه روی تراش می‌شود.',
            en: 'Over-trimming past the pencil finish line leaves exposed margins, sensitivity, and gingival overgrowth.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'phillips-materials'],
      },
      {
        id: 'prostho-temp-crown-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی حباب مارجین، قفل شدن و لق‌شدن زودهنگام', en: '9. Troubleshooting Marginal Voids, Locking & Early Loosening' },
        body: {
          fa: 'حباب یا کوتاهی لبه در بیس-اکریل با زدودن لایه سطحی با الکل و افزودن کامپوزیت فلو و لایت‌کیور خارج دهان ترمیم می‌شود؛ اگر موقت روی دندان گیر کرد، قبل از زور زدن ایندکس را جدا کرده و از شیار کمکی باکالی برش دهید.',
          en: 'Repair marginal voids in bis-acryl extraorally using alcohol wipe + flowable composite; if a provisional locks interproximally, remove the silicone matrix first and section gently rather than torquing the abutment.',
        },
        bullets: [
          {
            fa: 'در تاج‌های بسیار کوتاه که موقت مکرراً شل می‌شود، از سمان موقت رزینی/پلی‌کربوکسیلات بدون اوژنول یا اسپلینت موقت مجاور با مشورت بالینی استفاده کنید.',
            en: 'For short preparations with frequent provisional dislodgement, use stronger eugenol-free provisional resin cement after optimizing fit.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-temp-crown-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی حرارتی پالپ، محافظت از IDS و هشدار آسپیراسیون', en: '10. Pulpal Thermal Safety, IDS Protection & Airway Caution' },
        body: {
          fa: 'از گرمای پلیمریزاسیون PMMA روی پالپ زنده، باندشدن ناخواسته به IDS بدون جداکننده، و بلع یا آسپیراسیون روکش‌های موقت کوچک بدون نخ یا کنترل کانتکت پیشگیری کنید؛ همچنین از نبود اوژنول در سمان اطمینان یابید.',
          en: 'Guard vital pulps from PMMA polymerization heat, protect IDS surfaces with separator, confirm stable retention/contacts so small provisionals are not aspirated, and verify eugenol-free luting before adhesive workflows.',
        },
        bullets: [
          {
            fa: 'توصیه به بیمار: در صورت شل‌شدن یا افتادن روکش موقت هرگز با چسب‌های خانگی (سوپرگلو) نچسبانند و سریع مراجعه کنند.',
            en: 'Warn patients never to re-glue a loose provisional with household cyanoacrylate glue and to return promptly.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'magne-2005-ids', 'phillips-materials'],
      },
      {
        id: 'prostho-temp-crown-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی سمان موقت، شید و آموزش بیمار', en: '11. Documenting Provisional Shade, Cement & Home Care' },
        body: {
          fa: 'ثبت نوع رزین موقت، شید، تایید کاربرد جداکننده (در IDS)، نوع سمان موقت بدون اوژنول و ثبت ارائه دستورالعمل غذایی و نخ کشیدن جانبی در پرونده بیمار ضروری است.',
          en: 'Chart provisional material, shade, separator use (for IDS), specific eugenol-free cement, and patient instructions regarding diet and lateral floss removal.',
        },
        bullets: [
          {
            fa: 'ثبت تاریخ جلسه تحویل پیش‌بینی‌شده برای جلوگیری از ماندن طولانی‌مدت روکش موقت و پوسیدگی زیر آن.',
            en: 'Schedule timely definitive delivery so prolonged temporary wear does not lead to cement washout and caries.',
          },
        ],
        sourceIds: ['rosenstiel-prostho'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-tc-sec-1',
        title: { fa: 'بخش ۱: ایندکس، جداکننده IDS و بلوک‌آوت', en: 'Section 1: Matrix Fit, IDS Barrier & Undercut Block-Out' },
        items: [
          {
            id: 'prostho-tc-c1',
            text: {
              fa: 'برش اضافات ایندکس سیلیکونی و امتحان نشست دقیق بدون فشار روی پایه تراش‌خورده و دندان‌های مجاور',
              en: 'Trim excess matrix flanges and test passive seating over prepared abutment and adjacent landmarks',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-tc-c2',
            text: {
              fa: 'اعمال جداکننده محلول در آب (ژل گلیسیرین) روی عاج دارای IDS یا بیلدآپ کامپوزیتی تازه برای جلوگیری از اتصال دائمی',
              en: 'Coat IDS dentin or fresh composite cores with water-soluble separator (glycerin) to prevent permanent locking',
            },
            sourceRef: 'magne-2005-ids',
            critical: true,
          },
          {
            id: 'prostho-tc-c3',
            text: {
              fa: 'مسدودکردن آندرکات‌های زیر پونتیک، فضاهای بین‌دندانی وسیع یا ایمبریژورهای باز جهت خروج سالم موقت',
              en: 'Block out wide interproximal undercuts or pontic embrasures so the cured provisional withdraws intact',
            },
            sourceRef: 'shillingburg-prostho',
          },
        ],
      },
      {
        id: 'prostho-tc-sec-2',
        title: { fa: 'بخش ۲: تزریق، خروج به موقع و فرم‌دهی بهداشتی', en: 'Section 2: Injection, Elastic Removal & Margin Trim' },
        items: [
          {
            id: 'prostho-tc-c4',
            text: {
              fa: 'تزریق پیوسته بیس-اکریل از عمق اکلوزال/انسیزال با نوک مدفون و نشاندن یکنواخت ایندکس بدون فشار اضافی',
              en: 'Inject bis-acryl from occlusal/incisal depth keeping tip immersed and seat matrix gently with balanced pressure',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
          {
            id: 'prostho-tc-c5',
            text: {
              fa: 'خارج‌کردن موقت در فاز الاستیک مطابق IFU (و خنک‌کردن مکرر با آب/هوا هنگام کاربرد PMMA برای محافظت پالپ)',
              en: 'Remove in elastic phase per IFU; if using PMMA, cool extraorally and pump with water to prevent pulpal burns',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-tc-c6',
            text: {
              fa: 'حذف لایه مهاری اکسیژن با الکل، نشانه‌گذاری خط مارجین با مداد، تراش هم‌تراز مارجین، بازکردن ایمبریژور و پالیش آینه‌ای',
              en: 'Wipe oxygen-inhibited layer with alcohol, pencil-mark margin, trim flush, open embrasures, and polish glossy',
            },
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-tc-sec-3',
        title: { fa: 'بخش ۳: اکلوژن، سمان بدون اوژنول و پاکسازی شیار', en: 'Section 3: Equilibration, Eugenol-Free Luting & Sulcus Clean' },
        items: [
          {
            id: 'prostho-tc-c7',
            text: {
              fa: 'تنظیم دقیق تماس اکلوژن در MI و حرکات جانبی بدون تداخل بلند و بدون خارج‌کردن کامل از کانتکت مرکزی',
              en: 'Equilibrate centric MI stops and eliminate excursive interferences without taking the provisional out of function',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-tc-c8',
            text: {
              fa: 'سمان‌گذاری منحصراً با سمان موقت بدون اوژنول (به‌ویژه پیش از باند رزینی) با قرارگیری لایه نازک فقط در دیواره داخلی حاشیه',
              en: 'Use strictly eugenol-free temporary cement applied thinly along cervical intaglio walls prior to resin bonding',
            },
            sourceRef: 'phillips-materials',
            critical: true,
          },
          {
            id: 'prostho-tc-c9',
            text: {
              fa: 'برداشتن ۱۰۰٪ سمان اضافی از شیار لثوی و فضاهای بین‌دندانی با سوند و نخ دندان گره‌دار پیش از التهاب لثه',
              en: 'Clear 100% temporary cement from sulcus and interproximal areas using explorer and knotted floss',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-tc-sec-4',
        title: { fa: 'بخش ۴: آموزش بیمار و مستندسازی پرونده', en: 'Section 4: Patient Guidance & Chart Documentation' },
        items: [
          {
            id: 'prostho-tc-c10',
            text: {
              fa: 'آموزش پرهیز از غذاهای سفت/چسبنده و کشیدن جانبی نخ دندان به جای کشیدن عمودی رو به بالا یا پایین',
              en: 'Instruct avoidance of sticky/hard foods and pull dental floss out laterally rather than snapping vertically',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-tc-c11',
            text: {
              fa: 'هشدار اکید درباره پرهیز از چسب خانگی در صورت لق‌شدن موقت و مراجعه فوری برای سمان مجدد',
              en: 'Warn patient never to use household glue if loosened and to return promptly for recementation',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-tc-c12',
            text: {
              fa: 'ثبت نوع رزین موقت، شید، کاربرد جداکننده روی IDS، نوع سمان موقت بدون اوژنول و تاریخ تحویل قطعی در پرونده',
              en: 'Document provisional resin, shade, IDS separator use, eugenol-free cement class, and definitive delivery appointment',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'نشست هموار ۳۶۰ درجه روی خط خاتمه، کانتکت پروگزیمال سالم، ایمبریژور آزاد بدون رنگ‌پریدگی لثه و شیار لثوی کاملاً پاک از سمان.',
        en: 'Flush 360° margins, intact contacts, unblanched embrasures, and zero retained subgingival temporary cement.',
      },
    ],
    safetyNotes: [
      {
        fa: 'در کاربرد PMMA هرگز اجازه رسیدن به اوج گرمای پلیمریزاسیون در دهان داده نشود؛ برای ترمیم‌های رزینی بعدی منحصراً از سمان موقت بدون اوژنول استفاده شود.',
        en: 'Prevent intraoral PMMA polymerization burns by extraoral cooling; use strictly eugenol-free cement before resin bonding.',
      },
    ],
    warnings: [
      {
        fa: 'سمان موقت باقیمانده زیر لثه یا لبه بلند موقت، لثه را ملتهب و خونریزی‌دهنده کرده و جلسه قالب یا سمان نهایی را مختل می‌کند.',
        en: 'Retained subgingival temporary cement or overextended margins provoke gingival bleeding that ruins definitive delivery.',
      },
    ],
    commonMistakes: [
      {
        fa: 'عدم استفاده از جداکننده روی IDS/کامپوزیت تازه، اکلوژن بلند روی موقت و جاگذاشتن سمان بین دندانی.',
        en: 'Omitting separator over IDS/fresh cores, leaving high occlusion, and missing interproximal cement.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در حباب یا کوتاهی لبه بیس-اکریل، پس از پاکسازی با الکل خارج از دهان با کامپوزیت فلو ترمیم و پالیش کنید.',
        en: 'Wipe with alcohol and reline small bis-acryl margin defects extraorally with flowable composite.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت جنس موقت، شید، کاربرد جداکننده، نام سمان موقت بدون اوژنول و زمان پیگیری تحویل قطعی.',
        en: 'Document provisional resin, shade, separator use, eugenol-free cement, and scheduled delivery date.',
      },
    ],
    sourceIds: ['rosenstiel-prostho', 'shillingburg-prostho', 'magne-2005-ids', 'phillips-materials', 'manufacturer-ifu-unverified'],
    tags: ['provisional', 'temporary crown', 'bis-acryl', 'pmma', 'ids', 'روکش موقت'],
  }),

  // 6. Crown Cementation
  buildGuide({
    id: 'prostho-crown-cementation',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-crown-cementation',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'سمان کردن روکش و پروتز ثابت (ترای‌این، آماده‌سازی سرامیک/زیرکونیا و لوتینگ)',
      en: 'Definitive Crown Try-In, Conditioning & Cementation',
    },
    englishTerminology: 'Try-In Sequence, Ceramic/Zirconia Conditioning (APC) & Luting Protocol',
    summary: {
      fa: 'پروتکل کامل جلسه تحویل شامل برداشت موقت و پاکسازی پایه، ارزیابی پلکانی کانتکت/مارجین/اکلوژن، آماده‌سازی اختصاصی سطح داخلی (HF + سایلن برای سرامیک شیشه‌ای در برابر پروتکل APC با ایر-ابریژن، پاکسازی بزاق و 10-MDP برای زیرکونیا)، احتیاط RMGI زیر پرسلن نازک و پیشگیری از پری-ایمپلنتایتیس سمانی.',
      en: 'Comprehensive delivery protocol covering provisional cleanup, sequential contact/margin/fit try-in, substrate-specific intaglio conditioning (HF + silane for glass-ceramics vs. APC alumina abrasion + phosphate-free cleaning + 10-MDP for zirconia), RMGI expansion contraindications, and peri-implant excess cement prevention.',
    },
    description: {
      fa: 'انتخاب علمی سمان (متداول، RMGI، رزینی خودچسب و چسبنده)، آماده‌سازی سطح زیرکونیا/لیتیوم دی‌سیلیکات/PFM و کنترل دقیق حذف اضافات زیرلثه‌ای.',
      en: 'Evidence-based cement selection, internal ceramic/zirconia/alloy conditioning, moisture control, and clean excess-cement verification.',
    },
    purpose: {
      fa: 'ایجاد مهروموم حاشیه‌ای بادوام و باند متناسب با ماده روکش بدون باقی‌ماندن سمان تحریک‌کننده در شیار لثه یا اطراف ایمپلنت.',
      en: 'Achieve durable marginal sealing and optimal retention without leaving irritating subgingival cement residue.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 30,
    icon: 'Crown',
    indications: [
      {
        fa: 'تحویل قطعی روکش‌ها و بریج‌های فلز-سرامیک (PFM)، فلزی کامل، زیرکونیا، لیتیوم دی‌سیلیکات و پروتزهای سمانی متکی بر ایمپلنت پس از تایید لابراتوار.',
        en: 'Definitive luting of PFM, cast alloy, zirconia, lithium disilicate restorations, and cement-retained implant prostheses after lab QC.',
      },
    ],
    contraindications: [
      {
        fa: 'سمان‌کردن روکش با مارجین باز، لق‌شدن (Rocking) یا خطای اکلوژن حل‌نشده؛ استفاده از RMGI برای سرامیک‌های فلدسپاتیک نازک/ونیر به علت خطر ترک انبساط هیدروسکوپیک؛ اعمال اسید فسفریک پس از امتحان روی زیرکونیا بدون پاک‌کننده قلیایی اختصاصی.',
        en: 'Cementing open/rocking crowns; using RMGI beneath thin feldspathic ceramics due to hygroscopic expansion fracture; applying phosphoric acid to saliva-contaminated zirconia.',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی حساسیت پایه، ایزولاسیون کافی در سمان‌های رزینی چسبنده و اخذ تایید زیبایی/رنگ از بیمار در آینه دستی پیش از سمان‌گذاری قطعی.',
        en: 'Assess abutment sensitivity, adhesive isolation feasibility, and document patient esthetic approval in a hand mirror prior to permanent cementation.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'خارج‌کننده موقت، اسکیلر/کیورت پاکسازی سمان، سوند تیز، کاغذ کاربنی، شیم‌استاک، نخ دندان گره‌دار و کیت پالیش سرامیک',
        en: 'Provisional remover, scaler/curette, sharp explorer, articulating paper, shimstock, knotted floss, and ceramic polishers',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'خمیر آشکارساز نشست (Fit checker)، پاک‌کننده فسفات زیرکونیا (Zirclean/Ivoclean)، سایلن/پرایمر 10-MDP، پامیس بدون فلوراید و سمان متناسب (RMGI یا رزینی)',
        en: 'Silicone fit-checker paste, alkaline zirconia decontamination paste, 10-MDP/silane primer, fluoride-free pumice, and RMGI or resin cement',
      },
    ],
    materialRefs: ['mat-rmgi', 'mat-universal-adhesive'],
    equipmentPreparation: [
      {
        fa: 'آماده‌سازی دستگاه لایت‌کیور کالیبره با عینک نارنجی، چیدمان کیت سمان سازگار با پرایمر/باندینگ (بررسی نیاز به اکتیواتور دوال‌کیور در IFU) و خمیر پاک‌کننده زیرکونیا.',
        en: 'Verify light-curing radiometer output, check dual-cure activator compatibility between universal adhesive and resin cement in IFU, and stage zirconia cleaner.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-cem-p1',
        text: {
          fa: 'بازبینی روکش روی دای پیش از ورود بیمار (نبود حباب گچ/تورق)، برداشت روکش موقت و پاکسازی کامل سمان موقت با پامیس فاقد فلوراید',
          en: 'Inspect crown on stone die, remove provisional, and scrub all temporary cement off abutment with fluoride-free pumice',
        },
        instrumentRef: 'inst-cord-crown',
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
      {
        id: 'prostho-cem-p2',
        text: {
          fa: 'ارزیابی ترتیبی در دهان: ۱) تماس پروگزیمال با نخ، ۲) نشست ۳۶۰ درجه مارجین با سوند و نبود لق‌زدن، ۳) رضایت بیمار و زیبایی',
          en: 'Try in sequentially: (1) floss proximal contacts, (2) check 360° explorer margin fit & zero rocking, (3) confirm patient shade sign-off',
        },
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-cem-s1',
        text: {
          fa: 'اصلاح تدریجی نقاط گیر با خمیر آشکارساز و رابر سرامیکی؛ هرگز به بیمار نگویید روی سرامیک شیشه‌ای سمان‌نشده فشار بیاورد',
          en: 'Adjust tight contacts or internal binds via fit-checker and fine ceramic polishers; never bite hard on uncemented glass-ceramics',
        },
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
      {
        id: 'prostho-cem-s2',
        text: {
          fa: 'پاکسازی و آماده‌سازی سطح داخلی متناسب با متریال: سرامیک شیشه‌ای (HF + شستشو + سایلن طبق IFU)؛ زیرکونیا (پاکسازی فسفات بزاق پس از امتحان + پروتکل APC با ایر-ابریژن و 10-MDP)',
          en: 'Decontaminate & condition intaglio by substrate: glass-ceramic (HF + silane per IFU) vs. zirconia (alkaline cleaner post-try-in + APC alumina abrasion + 10-MDP)',
        },
        sourceRef: 'blatz-2018-ceramics',
        critical: true,
      },
      {
        id: 'prostho-cem-s3',
        text: {
          fa: 'کنترل دقیق حجم سمان (به‌ویژه با تکنیک ونتینگ/کپی‌آباتمنت در روکش سمانی ایمپلنت)، نشاندن با فشار یکنواخت و پاکسازی کامل اضافات در پنجره ژل IFU + نخ گره‌دار',
          en: 'Load controlled cement volume (use copy-abutment/venting on implant crowns), seat steadily, clear excess at IFU gel window, and floss contacts',
        },
        materialRef: 'mat-rmgi',
        sourceRef: 'wilson-2009-cement',
        critical: true,
      },
      {
        id: 'prostho-cem-s4',
        text: {
          fa: 'لایت‌کیور نهایی تمام وجوه (در سمان رزینی)، تایید نبود سمان در شیار (و بایت‌وینگ در سمان رادیواپک/ایمپلنت)، تنظیم اکلوژن و پالیش سرامیک',
          en: 'Complete polymerization, verify cement-free sulcus (radiographically where indicated), equilibrate occlusion, and repolish adjusted ceramic',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-crown-cementation-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: منطق انتخاب سمان و تفاوت پروتکل زیرساخت‌ها', en: '1. Overview: Luting Cement Selection & Substrate Protocols' },
        body: {
          fa: 'انتخاب سمان باید هم‌زمان به فرم گیر/مقاومت تراش و ترکیب شیمیایی ترمیم پاسخ دهد: تراش‌های با گیر بالا روی فلز، PFM یا زیرکونیای ۳Y-TZP می‌توانند از RMGI یا سمان رزینی خودچسب بهره ببرند، در حالی که سرامیک‌های شیشه‌ای نازک/کم‌گیر نیازمند باند چسبنده رزینی واقعی هستند. همچنین RMGI به علت انبساط هیدروسکوپیک برای پرسلن فلدسپاتیک و ونیر شکننده ممنوع است (Phillips).',
          en: 'Cement choice depends jointly on preparation retention/resistance form and restorative chemistry: retentive PFM, alloy, or 3Y zirconia crowns perform well with RMGI or self-adhesive resin cements, whereas low-strength glass-ceramics or non-retentive designs require adhesive resin bonding. RMGI is contraindicated under thin feldspathic ceramics due to hygroscopic expansion (Phillips).',
        },
        clinicalNote: {
          fa: 'در روکش‌های سمانی متکی بر ایمپلنت، سمان اضافی زیرلثه‌ای عامل اصلی بیماری پری-ایمپلنت است؛ مطالعه آندوسکوپیک Wilson (۲۰۰۹) نشان داد ۸۱٪ ایمپلنت‌های بیمار دارای سمان باقی‌مانده بودند و پس از حذف آن ۷۴٪ بهبود یافتند.',
          en: 'For cement-retained implant crowns, Wilson (2009) endoscopically linked subgingival excess cement to 81% of diseased implant sites, with 74% resolving after cement removal—use extraoral copy-abutment venting or minimal margin loading.',
        },
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'wilson-2009-cement', 'phillips-materials'],
      },
      {
        id: 'prostho-crown-cementation-sec-indications',
        domain: 'indications',
        title: { fa: '۲. آماده‌سازی اختصاصی سرامیک شیشه‌ای در برابر زیرکونیا (APC)', en: '2. Substrate Conditioning: Glass-Ceramics vs. Zirconia APC' },
        body: {
          fa: 'سرامیک‌های شیشه‌ای (لیتیوم دی‌سیلیکات، فلدسپاتیک) با اچ هیدروفلوئوریک اسید (HF) جهت تخلخل میکرو‌مکانیکی و سایلن جهت پیوند شیمیایی آماده می‌شوند (Blatz 2003). زیرکونیای پلی‌کریستال فاقد فاز شیشه‌ای است و HF روی آن بی‌اثر است؛ بلکه از پروتکل APC (ایر-ابریژن اکسید آلومینیوم، پرایمر فسفاته 10-MDP، سمان رزینی) پیروی می‌کند (Blatz 2018).',
          en: 'Silica-based glass-ceramics require hydrofluoric acid (HF) etching plus silane coupling (Blatz 2003), whereas polycrystalline zirconia lacks a silica phase and follows the APC protocol: airborne-particle alumina abrasion, phosphate monomer (10-MDP) primer, and composite resin cement (Blatz 2018).',
        },
        bullets: [
          {
            fa: 'در صورت امتحان داخل دهانی زیرکونیا، فسفولیپیدهای بزاق به اکسید زیرکونیوم متصل شده و جایگاه‌های 10-MDP را مسدود می‌کنند؛ هرگز روی زیرکونیای آلوده‌شده اسید فسفریک نزنید بلکه از پاک‌کننده قلیایی اختصاصی (یا ایر-ابریژن مجدد کنترل‌شده) استفاده کنید.',
            en: 'After intraoral try-in, salivary phospholipids bind zirconia and block 10-MDP; avoid phosphoric acid on zirconia and decontaminate using alkaline zirconia cleaner or re-air-abrasion.',
          },
        ],
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'prostho-crown-cementation-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌های تحویل و خطرات مواد', en: '3. Delivery Contraindications & Chemical Incompatibilities' },
        body: {
          fa: 'تحویل روکشی که مارجین باز، نقاط تماس قفل‌کننده مانع نشست کامل یا حرکت الاکلنگی دارد ممنوع است؛ همچنین ترکیب باندینگ یونیورسال اسیدی با برخی سمان‌های دوال‌کیور/سلف‌کیور بدون اکتیواتور جداگانه مطابق IFU باعث افت شدید چسبندگی می‌شود.',
          en: 'Never cement a crown with open margins, binding contacts preventing full seating, or axial rocking; check IFUs for dual-cure activator requirements whenever combining acidic universal adhesives with dual-cure resin cements.',
        },
        bullets: [
          {
            fa: 'در صورت سابقه سمان موقت اوژنول‌دار، سمان رزینی قطعی دچار ضعف پلیمریزاسیون سطحی می‌شود مگر با پاکسازی دقیق پامیس و ایر-ابریژن ملایم.',
            en: 'Clean residual temporary cement scrupulously with fluoride-free pumice; avoid eugenol before adhesive resin cements.',
          },
        ],
        sourceIds: ['phillips-materials', 'van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-crown-cementation-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، زیبایی و تاریخچه ایمپلنت', en: '4. Patient Approval, Sensitivity & Implant Margin Check' },
        body: {
          fa: 'پیش از سمان قطعی، بیمار باید فرم و رنگ را در نور طبیعی در آینه تایید کند؛ همچنین عمق مارجین زیرلثه‌ای برای امکان ایزولاسیون و پاکسازی سمان (به‌ویژه در روکش‌های ایمپلنتی عمیق) ارزیابی شود.',
          en: 'Confirm patient esthetic sign-off in natural light before irreversible cementation, assess sulcus bleeding/isolation capability for resin luting, and evaluate subgingival margin depth on implant abutments.',
        },
        bullets: [
          {
            fa: 'در بیماران بدون بی‌حسی با عاج حساس، پیش از خشک‌کردن و اعمال اسید/پامیس می‌توانید بی‌حسی موضعی ملایم تزریق کنید یا با دقت از پاشش هوا روی عاج زنده پرهیز نمایید.',
            en: 'Offer local anesthesia when luting sensitive vital teeth with etch-and-rinse adhesive resin cements.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'wilson-2009-cement'],
      },
      {
        id: 'prostho-crown-cementation-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی وسایل پاکسازی، نوار ایزولاسیون و لایت‌کیور', en: '5. Cleanup Tools, Isolation & Curing-Light Prep' },
        body: {
          fa: 'آماده‌داشتن نخ دندان گره‌دار، اسکیلر استیل/تیتانیوم (تیتانیوم یا پلاستیک در اطراف اباتمنت ایمپلنت تا سطح تیتانیومی خراش نیفتد)، نوار PTFE برای حفاظت دندان مجاور از سمان رزینی و تست خروجی لایت‌کیور قبل از شروع کار ضروری است.',
          en: 'Stage knotted floss, non-scratch implant scalers around titanium abutments, PTFE tape to shield adjacent interproximal enamel from resin cement, and a radiometer-checked curing light.',
        },
        bullets: [
          {
            fa: 'نوار تفلون (PTFE) روی دندان‌های مجاور هنگام سمان رزینی، پاکسازی پل سمانی بین‌دندانی را بسیار آسان می‌کند.',
            en: 'Shielding neighbor teeth with PTFE tape prevents resin cement bridging across interproximal contacts.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'wilson-2009-cement'],
      },
      {
        id: 'prostho-crown-cementation-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی امتحان (Try-In)، آماده‌سازی، سمان و پاکسازی', en: '6. Stepwise Try-In, Conditioning, Seating & Cleanup' },
        body: {
          fa: 'توالی دقیق شامل ۱) پاکسازی کامل دندان از سمان موقت، ۲) امتحان تماس پروگزیمال و نشست مارجینال، ۳) پاکسازی و پرایم کردن سطح داخلی روکش (و باندینگ دندان در سمان چسبنده)، ۴) نشاندن با فشار کنترل‌شده و ۵) پاکسازی کامل اضافات در پنجره ژل IFU به همراه کشیدن نخ دندان گره‌دار و کیور نهایی است.',
          en: 'Follow strict order: (1) scrub temporary cement cleanly, (2) verify proximal contacts then 360° margins (adjusting tight spots via fit-checker), (3) decontaminate/prime crown intaglio and prepare abutment per cement mode, (4) seat with steady finger pressure, and (5) remove excess at IFU gel window + floss before final cure.',
        },
        bullets: [
          {
            fa: 'در روکش سمانی ایمپلنت، یا مقدار سمان را با تکنیک کپی‌آباتمنت بیرون از دهان کاهش دهید یا اباتمنت را با نوار PTFE از درون مهر کرده و بلافاصله اضافات را بردارید.',
            en: 'For cement-retained implant crowns, pre-seat onto an extraoral copy abutment to extrude excess prior to intraoral delivery and clean radiographically if deep.',
          },
        ],
        sourceIds: ['blatz-2018-ceramics', 'wilson-2009-cement', 'rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-crown-cementation-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت مارجین، نبود سمان زیرلثه و اکلوژن', en: '7. Margin Seal, Sulcular Cleanliness & Occlusal QC' },
        body: {
          fa: 'پس از سخت شدن سمان، کل محیط شیار لثوی با سوند و نخ دندان بازرسی شده و در سمان‌های رادیواپک یا روکش‌های ایمپلنتی زیرلثه‌ای، رادیوگرافی بایت‌وینگ بر اساس پروتکل کلینیک تایید عدم وجود سمان اضافی را ثبت می‌کند.',
          en: 'Probe the entire 360° sulcus and floss contacts after final set; verify absence of subgingival excess radiographically on radiopaque resin/implant cementations per local clinic protocol, and finalize equilibrated occlusion + ceramic repolish.',
        },
        bullets: [
          {
            fa: 'پالیش مجدد هر نقطه سایش‌خورده روی زیرکونیا یا پرسلن با کیت سرامیک تا سطح آینه‌ای.',
            en: 'Repolish every occlusally adjusted ceramic/zirconia spot to mirror smoothness.',
          },
        ],
        sourceIds: ['wilson-2009-cement', 'local-clinic-protocol-unverified', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-cementation-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در جلسه تحویل و سمان روکش', en: '8. Common Crown Try-In & Cementation Errors' },
        body: {
          fa: 'از فشار آوردن به بیمار برای گاز زدن روی سرامیک سمان‌نشده (خطر شکست فوری)، پاک‌کردن زودهنگام یا دیرهنگام سمان رزینی خارج از پنجره ژل IFU، زدن اسید فسفریک روی زیرکونیا، و جاگذاشتن سمان زیر لثه پرهیز کنید.',
          en: 'Asking patients to bite hard onto uncemented glass-ceramic (fracture risk), cleaning resin cement outside the IFU gel window, etching zirconia with phosphoric acid, and overlooking interproximal subgingival cement are major errors.',
        },
        bullets: [
          {
            fa: 'بررسی نکردن تماس پروگزیمال قبل از چک مارجین باعث بازماندن کاذب مارجین و تنظیم غلط می‌شود.',
            en: 'Checking margins before clearing overly tight proximal contacts produces false open-margin readings.',
          },
        ],
        sourceIds: ['blatz-2018-ceramics', 'wilson-2009-cement', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-crown-cementation-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی نشست ناقص، سمان سخت‌شده و خونریزی', en: '9. Troubleshooting Incomplete Seating & Hardened Flash' },
        body: {
          fa: 'اگر با وجود آزادشدن کانتکت‌ها روکش کامل ننشست، خمیر آشکارساز سیلیکونی داخل روکش تزریق و نقاط گیر داخلی اصلاح می‌شوند؛ در صورت خونریزی لثه هنگام سمان رزینی، از نخ رترکشن/هموستاتیک شسته‌شده یا سمان RMGI در تراش با گیر کافی بهره بگیرید.',
          en: 'Use silicone fit-checker inside the crown to isolate internal binds when contacts are clear; if sulcular bleeding compromises dry adhesive resin bonding on retentive preps, re-establish hemostasis or select RMGI when indicated.',
        },
        bullets: [
          {
            fa: 'اگر خط سمان رزینی سخت‌شده بین دندانی باقی ماند، از تیغ شماره ۱۲ یا نوار الماسه ظریف بین‌دندانی با محافظت لثه و عاج ریشه برای حذف بدون خراش استفاده کنید.',
            en: 'Carefully shave hardened interproximal resin flash with a #12 blade rather than gouging root cementum or titanium abutments.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'wilson-2009-cement'],
      },
      {
        id: 'prostho-crown-cementation-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی هیدروفلوئوریک اسید (SDS)، سمان ایمپلنت و سایش', en: '10. HF Acid Safety (SDS), Implant Cementitis & Enamel Wear' },
        body: {
          fa: 'هیدروفلوئوریک اسید بسیار سمی و سوزاننده عمیق پوست و چشم است؛ لذا اچ سرامیک ترجیحاً در لابراتوار انجام شده و در صورت کاربرد مطبی با ژل بافرشده، عینک و دستکش مقاوم مطابق SDS کار شود. همچنین تمام اضافات سمان ایمپلنتی حذف شوند.',
          en: 'Hydrofluoric acid causes deep tissue necrosis per SDS—prefer lab-etched ceramics or handle buffered chairside HF gels with strict eye/glove protection; prevent peri-implant cementitis by meticulous subgingival inspection and polish any adjusted ceramic.',
        },
        bullets: [
          {
            fa: 'در صورت سمان‌کردن روکش‌های سرامیکی با شید غیرمتناسب در امتحان اولیه، پیش از سمان قطعی با لابراتوار اصلاح شود زیرا اصلاح رنگ پس از سمان ناممکن است.',
            en: 'Never proceed with cementation hoping a shade mismatch will blend afterward—return for lab stain/glaze prior to luting.',
          },
        ],
        sourceIds: ['wilson-2009-cement', 'manufacturer-ifu-unverified', 'blatz-2003-ceramic'],
      },
      {
        id: 'prostho-crown-cementation-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی تحویل قطعی، نوع سمان و تایید بیمار', en: '11. Documenting Definitive Luting, Material & Patient Sign-Off' },
        body: {
          fa: 'ثبت تاریخ تحویل قطعی، نام تجاری/نوع سمان، پرایمر مصرفی (10-MDP/سایلن)، تایید پاکسازی شیار لثوی (و گرافی کنترلی در صورت اجرا)، تنظیم اکلوژن و رضایت بیمار از زیبایی الزامی است.',
          en: 'Log definitive delivery date, cement brand/class, intaglio primer (10-MDP/silane), verified cement-free sulcus (and check radiograph if taken), occlusal equilibration, and patient esthetic sign-off.',
        },
        bullets: [
          {
            fa: 'توصیه به بیمار برای پرهیز از جویدن غذای خیلی سفت روی سمان تازه تا زمان تکمیل واکنش اسید-باز/سلف‌کیور طبق IFU.',
            en: 'Advise avoiding heavy biting for the cement maturation window stated in product IFU.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'wilson-2009-cement'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-cem-sec-1',
        title: { fa: 'بخش ۱: پاکسازی پایه و توالی امتحان (Try-In)', en: 'Section 1: Abutment Cleanup & Sequential Try-In' },
        items: [
          {
            id: 'prostho-cem-c1',
            text: {
              fa: 'برداشت موقت، زدودن کامل بقایای سمان موقت با پامیس فاقد فلوراید/پوستر و بازبینی یکپارچگی پروتز روی دای',
              en: 'Remove provisional, scrub abutment clean with fluoride-free pumice, and verify prosthesis integrity on lab die',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-cem-c2',
            text: {
              fa: 'امتحان توالی‌مند: اول تنظیم کانتکت پروگزیمال با نخ، سپس تایید نشست غیرفشاری مارجین ۳۶۰ درجه با سوند تیز',
              en: 'Follow sequential try-in: verify/adjust proximal contacts with floss first, then check 360° passive marginal fit',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-cem-c3',
            text: {
              fa: 'اخذ تایید شید و کانتور زیبایی از بیمار پیش از کاندیشنینگ نهایی و پرهیز اکید از تست اکلوزال پیش از سمان در پرسلن نازک',
              en: 'Obtain patient shade sign-off before final conditioning; never load uncemented brittle glass-ceramics',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cem-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی زیرساخت سرامیک شیشه‌ای یا زیرکونیا', en: 'Section 2: Glass-Ceramic or Zirconia (APC) Conditioning' },
        items: [
          {
            id: 'prostho-cem-c4',
            text: {
              fa: 'سرامیک شیشه‌ای (لیتیوم دی‌سیلیکات/فلدسپاتیک): اچ هیدروفلوئوریک با رعایت SDS، شستشوی اولتراسونیک/اسپری و سایلن طبق IFU',
              en: 'Glass-ceramic: HF etch per ceramic IFU & SDS, rinse/clean salts thoroughly, and apply fresh silane coupling agent',
            },
            sourceRef: 'blatz-2003-ceramic',
            critical: true,
          },
          {
            id: 'prostho-cem-c5',
            text: {
              fa: 'زیرکونیا پس از امتحان دهانی: پاکسازی آلودگی فسفات بزاق با ژل قلیایی/ایر-ابریژن (نه اسید فسفریک) و اجرای پروتکل APC (10-MDP)',
              en: 'Post-try-in zirconia: decontaminate salivary phosphates with alkaline cleaner/air-abrasion (NO phosphoric acid) + 10-MDP (APC)',
            },
            sourceRef: 'blatz-2018-ceramics',
            critical: true,
          },
          {
            id: 'prostho-cem-c6',
            text: {
              fa: 'آماده‌سازی سطح دندان (اچ انتخابی مینا در باند رزینی یا تمیزکردن برای سمان RMGI) و چک ایزولاسیون رابردم/نخ رترکشن',
              en: 'Condition tooth surface (selective enamel etch for adhesive resin or clean dry tooth for RMGI) with reliable isolation',
            },
            instrumentRef: 'inst-cord-crown',
            materialRef: 'mat-universal-adhesive',
            sourceRef: 'van-meerbeek-2020-adhesives',
          },
        ],
      },
      {
        id: 'prostho-cem-sec-3',
        title: { fa: 'بخش ۳: لوتینگ، کنترل سمان ایمپلنت و پاکسازی شیار', en: 'Section 3: Luting, Implant Excess Control & Sulcus Cleanup' },
        items: [
          {
            id: 'prostho-cem-c7',
            text: {
              fa: 'انتخاب سمان سازگار (عدم کاربرد RMGI زیر پرسلن نازک، و چک نیاز به اکتیواتور دوال‌کیور در زیرساخت کدر طبق IFU)',
              en: 'Verify cement compatibility (no RMGI under thin porcelain; check IFU dual-cure activator under opaque restorations)',
            },
            materialRef: 'mat-rmgi',
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-cem-c8',
            text: {
              fa: 'در روکش سمانی ایمپلنت: اعمال لایه بسیار نازک فقط در بخش کرونال داخلی یا با کپی آباتمنت + پاکسازی کامل زیرلثه‌ای',
              en: 'For cement-retained implants: vent/wipe excess with copy-abutment or apply thin occlusal band and remove 100% sulcus excess',
            },
            sourceRef: 'wilson-2009-cement',
            critical: true,
          },
          {
            id: 'prostho-cem-c9',
            text: {
              fa: 'فشار نشست ثابت، پاکسازی در پنجره ژل IFU، عبور نخ گره‌دار، پلیمریزاسیون نهایی تمام وجوه و چک رادیوگرافیک ایمپلنت',
              en: 'Hold steady seating force, tack-clean at IFU gel window, floss contacts, final cure all faces, and check radiograph on implants',
            },
            sourceRef: 'wilson-2009-cement',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cem-sec-4',
        title: { fa: 'بخش ۴: اکلوژن، پالیش سرامیک و مستندسازی تحویل', en: 'Section 4: Equilibration, Ceramic Polish & Charting' },
        items: [
          {
            id: 'prostho-cem-c10',
            text: {
              fa: 'تنظیم اکلوژن پس از سخت‌شدن کامل در MI و حرکات جانبی/قدامی با فویل نازک و حفظ تماس شیم‌استاک همسایه',
              en: 'Equilibrate MI and lateral/protrusive excursions once cured, confirming adjacent tooth shimstock balance',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-cem-c11',
            text: {
              fa: 'پالیش آینه‌ای تمام نواحی سایش‌یافته سرامیک/زیرکونیا با کیت مخصوص و آب فراوان برای محافظت از مینای مقابل',
              en: 'Mirror-polish all adjusted ceramic/zirconia zones with dedicated diamond polishers to protect opposing enamel',
            },
            sourceRef: 'phillips-materials',
            critical: true,
          },
          {
            id: 'prostho-cem-c12',
            text: {
              fa: 'ثبت نوع سمان، پروتکل پرایمینگ، تایید پاکسازی شیار/رادیوگرافی و رضایت بیمار از زیبایی و راحتی بایت در پرونده',
              en: 'Document cement brand/class, primer protocol, sulcus/radiograph check, occlusion, and patient sign-off in chart',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'نشست کامل مارجینال بدون لق‌زدن، شیار لثوی کاملاً پاک از سمان (تایید سوندی/رادیوگرافیک)، اکلوژن متعادل و سرامیک کاملاً پالیش‌شده.',
        en: 'Flush marginal seating, 100% cement-free sulcus, balanced occlusion, and mirror-polished ceramic.',
      },
    ],
    safetyNotes: [
      {
        fa: 'اسید هیدروفلوئوریک را با رعایت شدید SDS به کار ببرید، روی سرامیک سمان‌نشده فشار اکلوزالی وارد نکنید و در روکش سمانی ایمپلنت سمان زیرلثه‌ای باقی نگذارید.',
        en: 'Handle HF strictly per SDS, never load uncemented brittle ceramics, and eliminate all subgingival cement around implants.',
      },
    ],
    warnings: [
      {
        fa: 'سمان RMGI زیر پرسلن فلدسپاتیک نازک خطر ترک ایجاد می‌کند و باقی‌ماندن سمان در ایمپلنت عامل مستقیم پری-ایمپلنتایتیس است.',
        en: 'RMGI hygroscopic expansion cracks thin porcelain veneers; retained subgingival implant cement triggers peri-implant disease.',
      },
    ],
    commonMistakes: [
      {
        fa: 'زدن اسید فسفریک روی زیرکونیای آلوده به بزاق، نادیده‌گرفتن اکتیواتور دوال‌کیور یا عدم پالیش پس از سایش سرامیک.',
        en: 'Etching saliva-contaminated zirconia with phosphoric acid, omitting dual-cure activators, or leaving adjusted ceramic rough.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در گیر نشست بدون مشکل کانتکت، از خمیر آشکارساز داخلی استفاده کنید؛ در سخت‌شدن اضافات رزینی از تیغ ۱۲ با دقت بالا بهره بگیرید.',
        en: 'Use silicone fit-checker for internal seating binds; carefully remove hardened resin flash with a #12 scalpel.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نوع سمان، پرایمر، وضعیت پاکسازی شیار لثوی، تنظیم اکلوژن و تایید زیبایی بیمار.',
        en: 'Document cement brand/class, primer used, sulcus verification, occlusal equilibration, and patient esthetic approval.',
      },
    ],
    sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'wilson-2009-cement', 'van-meerbeek-2020-adhesives', 'phillips-materials', 'rosenstiel-prostho', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['cementation', 'zirconia', 'apc', 'implant cement', 'try-in', 'سمان روکش'],
  }),

  // 7. Veneer Preparation
  buildGuide({
    id: 'prostho-veneer-prep',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-veneer-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی لمینیت و ونیر سرامیکی (تراش محافظه‌کارانه درون مینا)',
      en: 'Conservative Ceramic Veneer Preparation',
    },
    englishTerminology: 'Diagnostic Mock-Up Guided Prep, Enamel Preservation & Veneer Luting',
    summary: {
      fa: 'پروتکل علمی آماده‌سازی ونیر سرامیکی با تاکید بر تراش از روی ماکاپ تشخیصی (Mock-up) برای حفظ ساختار درون مینای دندان (به‌ویژه در حاشیه سرویکال)، کاهش سه‌صفحه‌ای لبی، انتخاب طراحی لبه انسیزال (Overlap vs. Butt joint)، عاج‌باندینگ فوری (IDS) در اکسپوز عاج و سمان رزینی صرفاً لایت‌کیور با خمیر امتحان رنگ.',
      en: 'Mock-up-guided ceramic veneer preparation keeping peripheral margins within enamel, multi-plane facial reduction, incisal design choices (palatal overlap vs. butt joint), Immediate Dentin Sealing (IDS) if dentin exposes, and light-cured resin luting with try-in pastes.',
    },
    description: {
      fa: 'طراحی لبخند با ماکاپ، تراش کم‌تهاجمی با فرزهای عمق، ثبت شید پایه (Stump shade)، خط خاتمه چمفر ظریف و پروتکل چسباندن با سمان لایت‌کیور پایدار از نظر رنگ.',
      en: 'Mock-up driven smile design, depth-guided intra-enamel prep, stump-shade documentation, light chamfer margins, and color-stable light-cured resin bonding.',
    },
    purpose: {
      fa: 'دستیابی به حداکثر استحکام باند به مینا، تامین ضخامت یکنواخت سرامیک برای زیبایی و پرهیز از عوارض ریزنشت و دِباند شدن ناشی از تراش عمیق درون عاج.',
      en: 'Maximize enamel-resin bond longevity and provide uniform ceramic thickness while avoiding dentin-margin debonding and microleakage.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 50,
    icon: 'Crown',
    indications: [
      {
        fa: 'اصلاح فرم، طول انسیزال، بستن دیاستم، سایش سطحی و تغییر رنگ‌های مقاوم به بلیچینگ در دندان‌هایی که بخش عمده مینای لبی آن‌ها سالم است.',
        en: 'Esthetic contour modification, incisal lengthening, diastema closure, mild enamel wear, or intrinsic staining with abundant sound facial enamel.',
      },
    ],
    contraindications: [
      {
        fa: 'ازدست‌رفتن گسترده مینای لبی (مخصوصاً در سرویکال)، ترمیم‌های وسیع کلاس III/IV که کلینیکالاً روکش کامل لازم است، براکسیزم شدید مهارنشده یا رابطه‌های لبه به لبه بدون اصلاح اکلوژن.',
        en: 'Extensive loss of facial enamel, massive pre-existing restorations requiring full coverage, unmanaged severe bruxism, or edge-to-edge occlusion without bite stabilization.',
      },
    ],
    patientFactors: [
      {
        fa: 'آنالیز خط لبخند، مسیر راهنمایی قدامی (Anterior guidance)، نازکی طبیعی مینای سرویکال و تایید رضایت بیمار از ماکاپ داخل دهانی.',
        en: 'Analyze smile line, anterior guidance pathways, naturally thin cervical enamel, and patient sign-off on intraoral mock-up.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'فرزهای شیار عمق لبی و انسیزالی، فرز چمفر مخروطی ظریف انتهاگرد، فرز فلیم و ایندکس‌های سیلیکونی برش افقی/عمودی ماکاپ',
        en: 'Facial/incisal depth-cutter diamonds, fine round-end tapered chamfer diamond, and sectioned mock-up silicone guides',
      },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'رزین بیس-اکریل برای ماکاپ، سیلیکون پوتی و واش دقیق، نخ #000، سیستم باندینگ برای IDS (در صورت اکسپوز عاج)، خمیر امتحان رنگ و سمان رزینی لایت‌کیور ونیر',
        en: 'Bis-acryl mock-up resin, PVS putty/wash, #000 cord, IDS adhesive (if dentin exposed), try-in paste, and light-cured veneer resin cement',
      },
    ],
    materialRefs: ['mat-pvs', 'mat-universal-adhesive'],
    equipmentPreparation: [
      {
        fa: 'ساخت وکس‌آپ تشخیصی، کلید انتقال ماکاپ و حداقل دو ایندکس کنترل کاهش سیلیکونی (برش عمودی میانی و افقی در سه‌سوم‌ها) پیش از جلسه تراش.',
        en: 'Stage diagnostic wax-up transfer matrix plus sagittal and horizontal sectioned reduction guides prior to appointment.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-vn-p1',
        text: {
          fa: 'انتقال ماکاپ Bis-Acryl در دهان، ارزیابی تکلم و زیبایی و ثبت رضایت بیمار پیش از شروع تراش',
          en: 'Transfer intraoral bis-acryl mock-up, assess phonetics/smile esthetics, and confirm patient sign-off prior to prep',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
      {
        id: 'prostho-vn-p2',
        text: {
          fa: 'ثبت فتوگرافی رنگ نهایی مطلوب و رنگ پایه عاج (Stump shade) زیر نور متعادل روز پیش از دهیدراتاسیون',
          en: 'Photograph target final shade and underlying stump shade under balanced daylight prior to dehydration',
        },
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-vn-s1',
        text: {
          fa: 'تراش شیارهای عمق لبی و انسیزالی مستقیماً از روی ماکاپ تاییدشده متناسب با ضخامت سرامیک در IFU',
          en: 'Cut facial and incisal depth grooves directly through approved mock-up matching ceramic thickness in IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'prostho-vn-s2',
        text: {
          fa: 'تراش لبی در سه صفحه آناتومیک (سرویکال، میانی، انسیزالی) با حفظ حداکثری مینای محیطی و طراحی چمفر ظریف',
          en: 'Prepare facial surface in 3 anatomical planes preserving peripheral enamel collar and forming a smooth light chamfer',
        },
        sourceRef: 'rosenstiel-prostho',
        critical: true,
      },
      {
        id: 'prostho-vn-s3',
        text: {
          fa: 'شکل‌دهی لبه انسیزالی (Butt joint یا Palatal chamfer بدون قله تیز)، چک با گاید سیلیکونی و اجرای IDS اگر عاج موضعی اکسپوز شد',
          en: 'Refine incisal design (butt joint or rounded palatal chamfer), check via silicone guide, and apply IDS if localized dentin exposes',
        },
        materialRef: 'mat-universal-adhesive',
        sourceRef: 'magne-2005-ids',
        critical: true,
      },
      {
        id: 'prostho-vn-s4',
        text: {
          fa: 'کنارزدن آرام لثه با نخ ظریف #000، قالب‌گیری دقیق/اسکن، و در تحویل: امتحان با خمیر Try-in و سمان‌کردن با سمان لایت‌کیور پایدار از نظر رنگ',
          en: 'Place fine #000 cord, take master impression/scan; at delivery test try-in paste and bond with amine-free light-cured veneer cement',
        },
        sourceRef: 'phillips-materials',
      },
    ],
    contentSections: [
      {
        id: 'prostho-veneer-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: چرا تراش از روی ماکاپ و حفظ مینا حیاتی است؟', en: '1. Overview: Why Mock-Up Guided Intra-Enamel Prep Governs Longevity' },
        body: {
          fa: 'موفقیت بالینی ونیر سرامیکی به شدت وابسته به حفظ پیوند به مینای محیطی در سراسر لبه تراش و به ویژه در ثلث سرویکال است. تراش مستقیم از روی دندان بدون ماکاپ تشخیصی در دندان‌های با مینای نازک یا کانتور تغییرشکل‌یافته منجر به ورود به عاج می‌شود؛ در حالی که تراش عمق از روی ماکاپ حجم نهایی لبخند را مبنا قرار داده و ضخامت یکنواخت سرامیک را با حداقل تراش ممکن می‌سازد.',
          en: 'Ceramic veneer durability relies heavily on maintaining an intact peripheral enamel collar, especially cervically. Preparing blindly on unaltered teeth often penetrates thin cervical enamel into dentin, whereas cutting depth grooves directly through a diagnostic mock-up references final tooth volume and keeps reduction conservative and uniform.',
        },
        clinicalNote: {
          fa: 'هرجا در برجستگی‌های باکالی اکسپوز موضعی عاج اجتناب‌ناپذیر بود، اجرای عاج‌باندینگ فوری (IDS) پیش از قالب‌گیری استحکام باند نهایی را افزایش داده و حساسیت بین‌جلسه‌ای را کاهش می‌دهد (Magne 2005).',
          en: 'Where localized dentin exposure occurs on prominent facial convexities, Immediate Dentin Sealing (IDS) prior to impression improves bond maturation and reduces sensitivity (Magne 2005).',
        },
        sourceIds: ['rosenstiel-prostho', 'magne-2005-ids'],
      },
      {
        id: 'prostho-veneer-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و طراحی‌های لبه انسیزالی و بین‌دندانی', en: '2. Indications, Incisal Wrap & Interproximal Design' },
        body: {
          fa: 'طراحی انسیزال بر پایه نیاز تغییر طول و الگوی راهنمایی قدامی از پنجره‌ای/لبه مسطح (Butt joint) تا همپوشانی پالاتال (Palatal chamfer) متغیر است، و گسترش پروگزیمال نیز در بستن دیاستم یا تغییر رنگ تیره از زیر نقطه تماس عبور داده می‌شود بدون اینکه لزوماً کانتکت سالم در همه موارد باز شود.',
          en: 'Incisal designs range from butt-joint reduction to rounded palatal chamfer based on lengthening needs and anterior guidance, while interproximal prep wraps gently lingual to the contact area when closing diastemas or masking dark discoloration.',
        },
        bullets: [
          {
            fa: 'در هر نوع سرامیک ونیر (فلدسپاتیک در برابر لیتیوم دی‌سیلیکات)، حداقل ضخامت لبی/انسیزالی و فضای مجاز را طبق IFU سازنده با ایندکس بررسی کنید.',
            en: 'Match facial and incisal ceramic reduction depth strictly to the chosen feldspathic or lithium disilicate IFU.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-veneer-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت چسبندگی سرامیک نازک', en: '3. Contraindications & Adhesive Limitations' },
        body: {
          fa: 'اگر بیش از نصف سطح چسبنده عاج باشد (مخصوصاً بدون محیط مینایی)، یا در دندان‌های دارای براکسیزم شدید و نقص‌های عمودی کنترل‌نشده، خطر شکستگی یا دِباندینگ ونیر بالاست؛ همچنین هرگز از سمان RMGI به علت انبساط هیدروسکوپیک یا سمان دوال‌کیور آمین‌دار مستعد تغییر رنگ زیر ونیر نازک استفاده نکنید.',
          en: 'Extensive dentin exposure lacking peripheral enamel margins and uncontrolled severe bruxism elevate debonding/chipping risks; never cement thin ceramic veneers with hygroscopically expanding RMGI or amine-rich dual-cure cements prone to color shift.',
        },
        bullets: [
          {
            fa: 'تغییر رنگ شدید تیره (مانند تتراسایکلین گرید بالا) با ونیر فوق‌نازک شفاف به تنهایی پوشش داده نمی‌شود و نیاز به سرامیک اپکر یا ضخامت مشخص در مشورت لابراتوار دارد.',
            en: 'Deep intrinsic dark stumps cannot be masked solely by ultra-thin translucent porcelain without planned opacity/thickness coordination.',
          },
        ],
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-veneer-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی خط لبخند، راهنمایی قدامی و انتظارات بیمار', en: '4. Smile Line, Guidance & Mock-Up Patient Approval' },
        body: {
          fa: 'بررسی تداخلات قدامی در حرکات پروتروژن و کانین، وضعیت لثه و تقارن زنیت‌ها، ثبت رنگ دندان همسایه و تاکید بر تایید کتبی/شفاهی بیمار پس از دیدن ماکاپ در آینه برای جلوگیری از نارضایتی زیبایی ضروری است.',
          en: 'Evaluate protrusive and canine guidance forces, gingival zenith symmetry, baseline shades, and obtain patient approval of tooth proportions in the intraoral mock-up before cutting.',
        },
        bullets: [
          {
            fa: 'در بیماران دارای لبخند لثه‌ای نامتقارن یا بهداشت ضعیف، ابتدا اصلاح لثه و پایداری پریودنتال انجام می‌شود.',
            en: 'Address gingival inflammation or zenith asymmetry before final veneer preparation and impressions.',
          },
        ],
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'prostho-veneer-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی کلید ماکاپ، ایندکس‌های برش و شید راهنما', en: '5. Mock-Up Matrix, Reduction Guides & Stump Shade Tabs' },
        body: {
          fa: 'قبل از تراش، کلید سیلیکونی وکس‌آپ پر از بیس-اکریل در دهان قرار داده شده و ایندکس‌های افقی/عمودی آماده می‌شوند؛ همچنین ست شید پایه (ND/Stump shade guide) و عکاسی دیجیتال زیر نور استاندارد مهیا می‌گردد.',
          en: 'Prepare the diagnostic wax-up matrix, horizontal/sagittal silicone check guides, digital camera with daylight balance, and stump-shade guide before initiating tooth reduction.',
        },
        bullets: [
          {
            fa: 'ثبت شید پایه (Stump shade) بلافاصله پس از اتمام تراش به سرامیک‌کار امکان تنظیم شفافیت و اپاسیته اینگوت/پرسلن را می‌دهد.',
            en: 'Recording stump shade after prep allows the ceramist to calibrate ingot opacity accurately.',
          },
        ],
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'prostho-veneer-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی تراش سه‌صفحه‌ای، IDS و تحویل با سمان لایت‌کیور', en: '6. Stepwise 3-Plane Prep, IDS & Light-Cured Bonding' },
        body: {
          fa: 'تراش با شیارهای عمق روی ماکاپ آغاز شده و سطح لبی در سه شیب سرویکال، میانی و انسیزالی با حفظ محور قوس کاهش می‌یابد؛ لبه انسیزالی و خط خاتمه چمفر ظریف هموار بدون زاویه تیز پرداخت شده، در صورت اکسپوز عاج IDS اعمال و در تحویل پس از تست Try-in paste و HF+سایلن با سمان رزینی صرفاً لایت‌کیور چسبانده می‌شود.',
          en: 'Cut depth grooves through the mock-up, reduce facial enamel in 3 anatomical planes, round incisal angles cleanly, perform IDS if dentin exposes, and capture impression; at delivery verify esthetics with try-in paste and bond using HF + silane plus amine-free light-cured resin cement.',
        },
        bullets: [
          {
            fa: 'در تمام مراحل لوتینگ ونیر، رابردم یا ایزولاسیون رترکشن بدون خونریزی (نخ #000 + PTFE روی دندان مجاور) مانع خطای مارجین می‌شود.',
            en: 'Maintain blood-free isolation and PTFE shielding on adjacent teeth during veneer bonding to avoid marginal staining or interproximal resin bridging.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'magne-2005-ids', 'blatz-2003-ceramic', 'phillips-materials'],
      },
      {
        id: 'prostho-veneer-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت محیط مینایی و نشست غیرفشاری ونیر', en: '7. Intra-Enamel Perimeter & Passive Try-In QC' },
        body: {
          fa: 'تحت بزرگ‌نمایی، کل حاشیه سرویکال و محیط تراش باید داخل مینا قرار داشته، بدون پله مینایی آویزان و با فضای تاییدشده روی ایندکس باشد؛ هنگام امتحان نیز ونیرهای ظریف بدون فشار محکم و فقط با خمیر امتحان رنگ تست شوند.',
          en: 'Verify a continuous intra-enamel periphery without unsupported enamel edges, confirmed uniform clearance via silicone guides, and passive seating during try-in paste evaluation.',
        },
        bullets: [
          {
            fa: 'پس از سمان‌کردن، اضافات سمان در تماس‌های بین‌دندانی و شیار سرویکال پیش از و بعد از کیور نهایی کامل پاک و با تیغه ۱۲ و استریپ ظریف پرداخت شوند.',
            en: 'Verify completely clean interproximal embrasures and margins after light-cured veneer cementation.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'blatz-2003-ceramic'],
      },
      {
        id: 'prostho-veneer-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در تراش و سمان لمینیت', en: '8. Common Veneer Prep & Luting Errors' },
        body: {
          fa: 'تراش تک‌صفحه‌ای که باعث حذف کامل مینای ثلث سرویکال یا برآمدگی انسیزالی می‌شود، باقی گذاشتن زاویه تیز داخلی (نقطه تمرکز استرس)، سمان‌کردن با دوال‌کیور آمین‌دار و امتحان خشک بدون خمیر Try-in که ظاهر تیره کاذب می‌دهد خطاهای رایج‌اند.',
          en: 'Single-plane facial reduction that strips thin cervical enamel, sharp incisal corners creating ceramic stress risers, dry try-in without try-in paste, and amine-containing dual-cure cements causing yellowing are frequent mistakes.',
        },
        bullets: [
          {
            fa: 'فشار دادن با انگشت یا گزیدن بیمار روی ونیر فلدسپاتیک سمان‌نشده سبب شکستگی فوری می‌شود.',
            en: 'Applying firm seating pressure or biting onto an uncemented thin porcelain veneer fractures it instantly.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'phillips-materials'],
      },
      {
        id: 'prostho-veneer-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی اکسپوز عاج، آلودگی خمیر Try-in و شکست موقت', en: '9. Troubleshooting Dentin Exposure & Try-In Paste Cleanup' },
        body: {
          fa: 'در اکسپوز موضعی عاج حین تراش، فوراً عاج‌باندینگ فوری (IDS) انجام و پیش از قالب لایه مهاری اکسیژن حذف می‌شود؛ در جلسه تحویل نیز پس از امتحان با خمیر Try-in محلول در آب، سطح داخلی سرامیک با شستشو و پاکسازی استاندارد از بقایای خمیر پاک و سایلن تجدید می‌شود.',
          en: 'Perform IDS immediately if localized dentin is exposed before final impression; at delivery, thoroughly rinse water-soluble try-in paste from the intaglio and re-clean/re-silane per ceramic protocol before resin luting.',
        },
        bullets: [
          {
            fa: 'در روکش موقت ونیرهایی که به صورت اسپلینت با اسید اچ نقطه‌ای کوچک نگه‌داشته می‌شوند، هنگام تحویل حتماً رزین اچ‌نقطه‌ای را بدون آسیب به مینای تراش پاک کنید.',
            en: 'When removing spot-etched provisional veneers at delivery, polish residual tack-resin carefully without gouging prepared enamel.',
          },
        ],
        sourceIds: ['magne-2005-ids', 'blatz-2003-ceramic', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-veneer-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی چشم در لایت‌کیور، حفاظت لثه و اکلوژن', en: '10. Blue-Light Eye Safety, Gingival Health & Occlusal Nightguard' },
        body: {
          fa: 'هنگام کیور همزمان چند ونیر قدامی از عینک/شیلد نارنجی فیلتر نور آبی استفاده کنید، مارجین‌ها را بدون ترومای لثه طراحی نمایید، و در بیماران مشکوک به پارافانکشن تحویل نایت‌گارد محافظ را در طرح درمان بگنجانید.',
          en: 'Use orange blue-light protective shields during multi-veneer curing, keep finish lines gentle to gingival health, and prescribe a protective occlusal nightguard when parafunctional habits exist.',
        },
        bullets: [
          {
            fa: 'بقایای سمان رزینی یا اسید اچ در شیار لثوی منجر به التهاب ماندگار و پس‌رفت لثه سرویکال می‌شود.',
            en: 'Meticulously clear etchant and excess resin cement from the gingival sulcus to avoid cervical recession.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'price-2015-lcu'],
      },
      {
        id: 'prostho-veneer-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی ماکاپ، شید پایه و پروتکل لوتینگ ونیر', en: '11. Documenting Mock-Up, Stump Shade & Veneer Luting' },
        body: {
          fa: 'ثبت تاییدیه ماکاپ، عکس‌های شید نهایی و Stump shade، ثبت نواحی دارای IDS، نوع سرامیک و سمان لایت‌کیور مصرفی، و تحویل یا توصیه نایت‌گارد در پرونده و فرم لابراتوار ضروری است.',
          en: 'Document mock-up approval photos, final and stump shades, IDS locations, ceramic/light-cured resin cement lot details, and nightguard prescription.',
        },
        bullets: [
          {
            fa: 'ثبت کنترل حرکات راهنمای قدامی و کانین پس از سمان‌گذاری نهایی.',
            en: 'Log verified protrusive and canine guidance checks post-bonding.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'magne-2005-ids'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-vn-sec-1',
        title: { fa: 'بخش ۱: ماکاپ تشخیصی، تایید بیمار و ثبت شید', en: 'Section 1: Diagnostic Mock-Up, Approval & Shades' },
        items: [
          {
            id: 'prostho-vn-c1',
            text: {
              fa: 'انتقال ماکاپ Bis-Acryl بر اساس واکس‌آپ ادیتیو و اخذ تایید زیبایی/تکلم بیمار پیش از هرگونه تراش',
              en: 'Transfer additive bis-acryl diagnostic mock-up and secure patient esthetic/phonetic sign-off before cutting',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-vn-c2',
            text: {
              fa: 'ثبت عکاسی استاندارد رنگ دندان هدف و رنگ عاج پایه (Stump shade) در حالت مرطوب پیش از دهیدراتاسیون',
              en: 'Capture hydrated final target shade and prepared abutment stump shade photos prior to tooth dehydration',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-vn-c3',
            text: {
              fa: 'آماده‌سازی ایندکس‌های برش‌خورده افقی/انسیزالی و وکیوم/سیلیکون ونیر موقت از روی واکس‌آپ تاییدشده',
              en: 'Prepare sectioned horizontal/incisal reduction guides and provisional veneer matrix from approved wax-up',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'magne-2005-ids',
          },
        ],
      },
      {
        id: 'prostho-vn-sec-2',
        title: { fa: 'بخش ۲: تراش عمقی از روی ماکاپ، کنترل گاید و IDS', en: 'Section 2: Mock-Up Depth Prep, Guide Check & IDS' },
        items: [
          {
            id: 'prostho-vn-c4',
            text: {
              fa: 'ایجاد شیارهای راهنمای عمق از روی ماکاپ و تراش سه‌صفحه‌ای لبی منطبق با حداقل ضخامت متریال در IFU',
              en: 'Cut depth grooves directly through mock-up and execute 3-plane facial prep per ceramic IFU thickness',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'prostho-vn-c5',
            text: {
              fa: 'حفظ حاشیه پیوسته مینای سرویکال و خطوط خاتمه پروگزیمال بدون زاویه تیز انسیزالی و تایید با گایدهای سیلیکونی',
              en: 'Preserve continuous cervical enamel margin, round incisal angles, and verify space via sectioned silicone guides',
            },
            sourceRef: 'magne-2005-ids',
            critical: true,
          },
          {
            id: 'prostho-vn-c6',
            text: {
              fa: 'اجرای فوری سیل‌بندی عاج (IDS) با ادهزیو استاندارد و حذف لایه مهاری اکسیژن در نواحی اکسپوز عاج پیش از قالب‌گیری',
              en: 'Execute Immediate Dentin Sealing (IDS) and glycerin air-block cure on any dentin exposures prior to impression',
            },
            materialRef: 'mat-universal-adhesive',
            sourceRef: 'magne-2005-ids',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-vn-sec-3',
        title: { fa: 'بخش ۳: قالب دقیق و تحویل با سمان لایت‌کیور', en: 'Section 3: Precision Impression & Light-Cured Delivery' },
        items: [
          {
            id: 'prostho-vn-c7',
            text: {
              fa: 'جایگذاری آرام نخ #000، ثبت قالب دقیق/اسکن بدون حباب و حفاظت لایه IDS با جداکننده پیش از ساخت ونیر موقت',
              en: 'Place #000 retraction cord, take PVS/IOS impression, and coat IDS with separator before provisionalizing',
            },
            instrumentRef: 'inst-cord-crown',
            sourceRef: 'donovan-2004-impressions',
          },
          {
            id: 'prostho-vn-c8',
            text: {
              fa: 'در جلسه تحویل: امتحان با خمیر Try-in محلول در آب (پرهیز از فشار خشک)، شستشوی کامل و بازآوری سایلن',
              en: 'At delivery: verify shade/fit with water-soluble try-in paste (no dry biting), rinse clean, and re-apply silane',
            },
            sourceRef: 'blatz-2003-ceramic',
            critical: true,
          },
          {
            id: 'prostho-vn-c9',
            text: {
              fa: 'ایزولاسیون کامل، اچ مینا با فسفریک، و باندینگ با سمان ونیر منحصراً لایت‌کیور فاقد آمین با پرتو کنترل‌شده LCU',
              en: 'Isolate dry field, etch enamel cleanly, and bond with amine-free light-cured veneer cement using tested LCU',
            },
            sourceRef: 'price-2015-lcu',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-vn-sec-4',
        title: { fa: 'بخش ۴: کنترل اکلوژن، پاکسازی و مستندسازی', en: 'Section 4: Guidance Check, Cleanup & Charting' },
        items: [
          {
            id: 'prostho-vn-c10',
            text: {
              fa: 'حذف ۱۰۰٪ رزین اضافی از مارجین‌های سرویکال و بین‌دندانی با نوار الماسی/تیغ ۱۲ بدون خراش دادن لعاب لثوی',
              en: 'Remove 100% interproximal/cervical resin flash cleanly with #12 blade and fine strips without gouging gingiva',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-vn-c11',
            text: {
              fa: 'تنظیم راهنمایی قدامی و حرکت پروتروژیف روان، پالیش حاشیه چسبنده و بررسی نبود تداخل در انقباض/بستن',
              en: 'Refine smooth anterior/canine guidance, polish bonded margins, and clear any protrusive or envelope interferences',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-vn-c12',
            text: {
              fa: 'ثبت تایید ماکاپ، شید نهایی/پایه، نواحی IDS، برند سمان لایت‌کیور و تجویز نایت‌گارد محافظتی در پرونده',
              en: 'Document mock-up approval, final/stump shades, IDS locations, light-cured cement, and nightguard plan',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'قرارگیری پیوسته خط خاتمه در مینا، فضای سرامیکی یکنواخت در سه صفحه روی ایندکس، نشست غیرفشاری در امتحان رنگ و پاکسازی ۱۰۰٪ سمان بین‌دندانی.',
        en: 'Continuous intra-enamel margins, verified 3-plane clearance on index, passive try-in paste verification, and clean interproximal margins.',
      },
    ],
    safetyNotes: [
      {
        fa: 'اجتناب از فشار روی سرامیک شکننده پیش از باندینگ، حفاظت چشمی در لایت‌کیور قدامی، و پرهیز از سمان RMGI یا دوال‌کیور تغییررنگ‌دهنده.',
        en: 'Never load uncemented thin veneers, use orange blue-light shielding, and avoid RMGI or yellowing amine dual-cure cements.',
      },
    ],
    warnings: [
      {
        fa: 'تراش عمیق تا عاج در ناحیه سرویکال مهم‌ترین علت ریزنشت و جداشدن لمینیت در پیگیری‌های بالینی است.',
        en: 'Over-reduction into cervical dentin drastically increases microleakage and veneer debonding.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تراش تک‌صفحه‌ای بدون ماکاپ تشخیصی، امتحان خشک بدون خمیر Try-in یا رها کردن زاویه تیز انسیزالی.',
        en: 'Single-plane cutting without a diagnostic mock-up, dry try-in without paste, or leaving sharp incisal angles.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در اکسپوز موضعی عاج از IDS استفاده کنید و پس از امتحان رنگ حتماً سطح داخلی ونیر را از باقی‌مانده خمیر Try-in شسته و سایلن را تجدید نمایید.',
        en: 'Apply IDS on localized dentin exposures and thoroughly clean/re-silane intaglio after water-soluble try-in paste.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت تایید ماکاپ، شید نهایی/پایه، کاربرد IDS، مشخصات سمان لایت‌کیور و طرح نایت‌گارد.',
        en: 'Document mock-up approval, final/stump shades, IDS sites, light-cured cement used, and nightguard plan.',
      },
    ],
    sourceIds: ['rosenstiel-prostho', 'magne-2005-ids', 'blatz-2003-ceramic', 'phillips-materials', 'price-2015-lcu', 'manufacturer-ifu-unverified'],
    tags: ['veneer', 'laminate', 'mock-up', 'ids', 'light-cure', 'ونیر', 'لمینیت'],
  }),
];
