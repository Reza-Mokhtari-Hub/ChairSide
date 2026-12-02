import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RESTORATIVE_GUIDES_PART1: ClinicalGuide[] = [
  // 1. Direct Composite Restoration (Foundations, Curing Physics, C-Factor, Repair vs Replacement)
  buildGuide({
    id: 'rest-direct-composite',
    specialtyId: 'restorative',
    subcategoryId: 'rest-direct-composite',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'اصول کلی ترمیم مستقیم کامپوزیت و تعمیر ترمیم‌های موجود',
      en: 'Direct Composite Restoration & Restoration Repair Principles',
    },
    englishTerminology: 'Direct Resin Composite Workflow, Photopolymerization & Repair',
    summary: {
      fa: 'پروتکل علمی ترمیم مستقیم رزین کامپوزیت شامل ترکیب رزین و فیلر، تطابق طیف نوری و فوتواینیسیتورها، کنترل استرس انقباضی (فاکتور C)، پیشگیری از حساسیت پس از درمان و سلسله‌مراتب تصمیم‌گیری تعمیر در برابر تعویض.',
      en: 'Comprehensive direct resin composite protocol covering resin/filler chemistry, light-curing spectral matching, C-factor shrinkage stress control, postoperative sensitivity triage, and repair-versus-replacement criteria.',
    },
    description: {
      fa: 'مرجع جامع اصول بالینی ترمیم مستقیم کامپوزیت از انتخاب رنگ پیش از دهیدراتاسیون، ایزولاسیون و استراتژی باندینگ تا فیزیک پلیمریزاسیون نوری، لایه‌گذاری کنترل‌شده و تعمیر محافظه‌کارانه نقص‌های موضعی.',
      en: 'Foundational clinical reference for direct resin composite restorations spanning pre-dehydration shade matching, adhesive isolation, photopolymerization physics, stress-reducing layering, and conservative repair of localized defects.',
    },
    purpose: {
      fa: 'دستیابی به مهروموم لبه‌ای پایدار، درجه تبدیل (Degree of Conversion) مطلوب رزین، کاهش استرس انقباضی روی دیواره‌های حفره و حفظ ساختار سالم دندان از طریق پرهیز از تعویض‌های غیرضروری.',
      en: 'Achieve durable marginal sealing, adequate monomer-to-polymer conversion, minimized shrinkage stress on cavity walls, and maximal tooth preservation by avoiding destructive full replacements.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 35,
    icon: 'Layers',
    indications: [
      {
        fa: 'پوسیدگی‌های اولیه یا ثانویه تاجی در سطوح با ساختار دندانی کافی برای حمایت از ترمیم چسبنده و امکان ایزولاسیون.',
        en: 'Primary or secondary coronal carious lesions where remaining tooth structure and moisture isolation support adhesive bonding.',
      },
      {
        fa: 'ترمیم نقص‌های ساختاری غیرپوسیدگی، بستن دیاستم یا اصلاح کانتور با حداقل تراش تهاجمی.',
        en: 'Non-carious structural defects, diastema closure, or conservative contour re-establishment without full-coverage preparation.',
      },
      {
        fa: 'تعمیر موضعی (Repair) یا نوسازی سطحی (Refurbishment) ترمیم‌های کامپوزیتی یا آمالگامی دارای شکستگی کوچک، سایش موضعی یا تغییر رنگ حاشیه‌ای بدون تخریب گسترده.',
        en: 'Localized repair or refurbishment of existing composite or amalgam restorations exhibiting discrete marginal breakdown, chipping, or focal secondary caries.',
      },
    ],
    contraindications: [
      {
        fa: 'ناتوانی در برقراری کنترل رطوبت و ایزولاسیون بدون خونریزی/بزاق (در این شرایط گلاس آینومر یا افزایش طول تاج ارجحیت دارد).',
        en: 'Inability to maintain moisture, saliva, or hemorrhagic control (favoring glass ionomer or preliminary surgical exposure).',
      },
      {
        fa: 'تخریب گسترده بیش از دو سوم پهنای بین‌کاسپی یا تضعیف شدید کاسپ‌های کاری نیازمند پوشش غیرمستقیم کاسپ.',
        en: 'Extensive structural loss (>2/3 intercuspal width) or undermined functional cusps indicating indirect cuspal-coverage restoration.',
      },
      {
        fa: 'شکست فراگیر ترمیم قبلی، پوسیدگی عودکننده گسترده در زیر کل ترمیم یا شکست‌های مکرر تحت بار اکلوزالی مهارنشده (کنتراندیکاسیون تعمیر موضعی؛ نیازمند تعویض یا تغییر طرح).',
        en: 'Generalized restoration fracture, widespread undermining secondary caries, or repeated occlusal overload failures (contraindicating localized repair in favor of replacement/redesign).',
      },
      {
        fa: 'حساسیت تماسی تاییدشده به مونومرهای متاکریلاتی یا رزین‌های پایه.',
        en: 'Documented hypersensitivity to methacrylate monomers or resin constituents.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی ریسک پوسیدگی، رژیم غذایی رنگ‌زا، جریان بزاق و سابقه براکسیزم پیش از انتخاب ویسکوزیته کامپوزیت و الگوی اکلوژن.',
        en: 'Assess caries risk, staining dietary habits, salivary flow, and bruxism/parafunction before selecting composite class and occlusal scheme.',
      },
      {
        fa: 'تست حیات پالپ و ثبت نقاط تماس اکلوزالی اولیه با کاغذ کاربنی پیش از تزریق بی‌حسی و ایزولاسیون.',
        en: 'Verify baseline pulp sensibility and map pre-operative centric occlusal stops prior to anesthesia and rubber dam placement.',
      },
      {
        fa: 'تطبیق رنگ در شرایط هیدراتاسیون طبیعی و نور متعادل روز پیش از نصب رابردم؛ دندان دهیدراته‌شده به طور کاذب روشن‌تر (ارزش بالاتر) دیده می‌شود.',
        en: 'Select shade under hydrated enamel and color-balanced lighting before rubber dam isolation; dehydrated enamel appears falsely higher in value.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ست معاینه (آینه Front-Surface، سوند ظریف، پنس قفل‌دار) و ست ایزولاسیون رابردم',
        en: 'Diagnostic kit (front-surface mirror, sharp explorer, locking pliers) and rubber dam isolation set',
      },
      {
        fa: 'قلم‌های کامپوزیت نچسب (تیتانیوم نیترید)، براش ظریف کانتورینگ و پنس کاغذ کاربنی',
        en: 'Non-stick composite sculpting instruments, fine modeling brush, and articulating paper forceps',
      },
      {
        fa: 'دستگاه لایت کیور LED کالیبره‌شده (ترجیحاً چندطیفی Polywave برای کامپوزیت‌های حاوی TPO) با شیلد محافظ نارنجی',
        en: 'Calibrated LED curing unit (broad-spectrum polywave where TPO/alternative photoinitiators are used) with orange eye shield',
      },
      {
        fa: 'تجهیزات زبرسازی مکانیکی برای تعمیر ترمیم (فرز الماسی ریز یا ایر-ابریژن اکسید آلومینیوم ۳۰–۵۰ میکرومتر طبق پروتکل کلینیک)',
        en: 'Mechanical roughening tools for restoration repair (fine diamond bur or 30–50 µm aluminum oxide air-abrasion unit where indicated)',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-rubber-dam-forceps', 'inst-composite-instrument'],
    materials: [
      {
        fa: 'اسید فسفریک ۳۷٪ و سیستم ادهزیو سازگار (ترجیحاً یونیورسال حاوی 10-MDP یا چندمرحله‌ای مطابق IFU)',
        en: '37% phosphoric acid etchant and compatible dental adhesive system (10-MDP universal or multi-step per IFU)',
      },
      {
        fa: 'کامپوزیت نانوهایبرید، نانوفیل یا بالک‌فیل در شید متناسب (ماتریکس Bis-GMA/UDMA/TEGDMA + فیلر سیلیکا/شیشه)',
        en: 'Nanohybrid, nanofill, or bulk-fill resin composite in matched shade (dimethacrylate matrix + glass/silica fillers)',
      },
      {
        fa: 'عوامل کاندیشنینگ تعمیر: سیلان (Silane) برای کامپوزیت کهنه و پرایمر فلز/آلیاژ (حاوی 10-MDP یا VBATDT) به همراه اپکر رزینی در تعمیر آمالگام',
        en: 'Repair conditioning agents: silane coupling agent for aged composite; sulfur/MDP alloy primer plus resin opaquer when repairing amalgam',
      },
      {
        fa: 'کاغذ کاربنی نازک، نخ دندان و دیسک‌ها/رابرهای پرداخت و پالیش',
        en: 'Thin articulating paper, dental floss, and progressive finishing/polishing discs and silicone polishers',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp', 'mat-universal-adhesive', 'mat-bulkfill-comp'],
    equipmentPreparation: [
      {
        fa: 'بازرسی عدسی سر لایت‌گاید (Light tip) از نظر نبود رزین سفت‌شده، ترک‌خوردگی یا آلودگی، قرار دادن روکش یک‌بارمصرف شفاف بدون چین‌خوردگی و کنترل خروجی با رادیومتر.',
        en: 'Inspect curing-light tip for cured resin debris or cracks, apply an unwrinkled barrier sleeve cleanly, and verify output with a calibrated radiometer.',
      },
      {
        fa: 'تطبیق طول موج لایت کیور با فوتواینیسیتور کامپوزیت: کامفورکینون (CQ) پیک جذب حدود ۴۶۸ نانومتر دارد، اما شیدهای سفید/بلیچ اغلب از TPO یا جایگزین‌های بنفش (~۳۸۰–۴۲۰ نانومتر) استفاده می‌کنند که با LED تک‌طیف آبی ممکن است ناکامل کیور شوند.',
        en: 'Match curing-light emission spectrum to composite photoinitiators: camphorquinone peaks near ~468 nm, whereas translucent/bleach shades using TPO or violet initiators (~380–420 nm) may under-cure under single-peak blue LEDs.',
      },
      {
        fa: 'تست جریان هوای پوآر سرجری روی گاز خشک تمیز برای حصول اطمینان از نبود قطرات آب یا روغن کمپرسور پیش از تبخیر حلال و لایه‌گذاری.',
        en: 'Blow air-water syringe onto clean dry gauze to confirm oil-free, moisture-free air before solvent drying and resin placement.',
      },
    ],
    contentSections: [
      {
        id: 'rest-direct-composite-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ترکیب شیمیایی کامپوزیت و مبنای پلیمریزاسیون', en: '1. Composite Chemistry & Photopolymerization Rationale' },
        body: {
          fa: 'رزین کامپوزیت دندانی از ماتریکس آلی متاکریلاتی (معمولاً Bis-GMA، UDMA، Bis-EMA و رقیق‌کننده‌های TEGDMA)، ذرات فیلر معدنی سیلان‌دار (شیشه باریوم/استرانسیوم، زیرکونیا-سیلیکا در مقیاس نانو/میکرو) و سیستم فوتواینیسیتور تشکیل شده است. نسبت فیلر، اندازه ذرات و نوع فوتواینیسیتور، استحکام سایشی، پولیش‌پذیری و نیاز طیفی دستگاه لایت کیور را تعیین می‌کنند.',
          en: 'Resin-based composites combine an organic dimethacrylate matrix (e.g., Bis-GMA, UDMA, TEGDMA), silane-coupled inorganic fillers (nano/micro-glass and silica), and photoinitiators. Filler loading, particle distribution, and initiator chemistry govern wear resistance, polish retention, shrinkage behavior, and curing-light wavelength requirements.',
        },
        clinicalNote: {
          fa: 'حذف پوسیدگی با حفظ ساختار سالم و ایزولاسیون بی‌نقص در برابر رطوبت، عامل تعیین‌کننده بقای طولانی‌مدت ترمیم مستقیم است؛ هیچ کامپوزیتی ضعف باندینگ در محیط آلوده به بزاق را جبران نمی‌کند.',
          en: 'Strict moisture isolation and sound marginal enamel sealing remain the primary determinants of clinical longevity; resin chemistry cannot compensate for salivary or hemorrhagic contamination.',
        },
        sourceIds: ['sturdevant-operative', 'phillips-materials', 'price-2015-lcu'],
      },
      {
        id: 'rest-direct-composite-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های ترمیم مستقیم و سلسله‌مراتب تعمیر در برابر تعویض', en: '2. Direct Placement & Repair vs. Replacement Decision Hierarchy' },
        body: {
          fa: 'علاوه بر ضایعات پوسیدگی اولیه و ثانویه با قابلیت ایزولاسیون، رویکرد کم‌تهاجمی معاصر از «مارپیچ مرگ» تعویض مکرر ترمیم‌های بزرگ جلوگیری می‌کند. بر اساس چارچوب بالینی هیکل و همکاران، مداخله بر روی ترمیم موجود باید از کم‌تهاجمی‌ترین گزینه آغاز شود.',
          en: 'Beyond primary and secondary carious defects, modern minimally invasive restorative care avoids the destructive replacement "death spiral." Following the decision hierarchy by Hickel et al., defective restorations should be triaged from least to most invasive intervention.',
        },
        bullets: [
          {
            fa: 'پایش بدون مداخله (Monitoring): برای ناهماهنگی‌های بسیار جزئی حاشیه یا تغییر رنگ سطحی بدون پوسیدگی فعال.',
            en: 'Monitoring only: minor superficial staining or non-progressive marginal discrepancies without active caries.',
          },
          {
            fa: 'نوسازی سطحی (Refurbishment / Resealing): پالیش لبه‌های زبر یا بستن شکاف‌های غیرپوسیده سطحی بدون افزودن حجم جدید.',
            en: 'Refurbishment/resealing: recontouring overhangs, smoothing rough surfaces, or sealing minor non-carious marginal crevices.',
          },
          {
            fa: 'تعمیر موضعی (Localized Repair): برداشت تنها بخش شکسته یا پوسیده حاشیه ضمن حفظ بدنه سالم ترمیم، با شرط امکان ایزولاسیون و زبرسازی/کاندیشنینگ شیمیایی سطح کهنه.',
            en: 'Localized repair: excising only the fractured or carious margin while preserving sound bulk restoration, provided isolation and surface conditioning are achievable.',
          },
          {
            fa: 'تعویض کامل (Replacement): محدود به شکستگی‌های فراگیر، پوسیدگی عودکننده وسیع زیرین یا شکست‌های مکرر مرتبط با طراحی نادرست.',
            en: 'Full replacement: reserved for generalized breakdown, extensive undermining secondary caries, or repeated structural failure.',
          },
        ],
        sourceIds: ['hickel-2013-repair', 'ada-restorative-caries-2023', 'sturdevant-operative'],
      },
      {
        id: 'rest-direct-composite-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های بالینی و تعمیر', en: '3. Contraindications & Clinical Limitations' },
        body: {
          fa: 'پیش از انتخاب کامپوزیت مستقیم یا تعمیر موضعی، باید ظرفیت مکانیکی دندان باقیمانده، امکان کنترل رطوبت زیرلثه‌ای و تحمل حرارتی/نوری حین کیورینگ سنجیده شود. کامپوزیت‌ها همچنین دارای انقباض پلیمریزاسیون و آسیب‌پذیری در برابر لایه مهار اکسیژن هستند.',
          en: 'Before selecting direct composite placement or repair, verify remaining cuspal support, subgingival isolation feasibility, and polymerization stress exposure. Resin composites undergo volumetric shrinkage and form a superficial oxygen-inhibited layer requiring proper management.',
        },
        bullets: [
          {
            fa: 'ناتوانی در کنترل خونریزی شیار لثه یا بزاق در لبه‌های عمیق زیرلثه‌ای (نیازمند اصلاح ایزولاسیون، جراحی یا ماده مقاوم‌تر به رطوبت نظیر RMGI/GIC).',
            en: 'Uncontrolled crevicular bleeding or salivary seepage at deep subgingival margins (favoring margin exposure or moisture-tolerant GI/RMGI strategies).',
          },
          {
            fa: 'تضعیف گسترده ساختار تاجی و کاسپ‌های بدون ساپورت که ریسک شکست عمودی یا جداشدگی مارجینال زیر بار جویدن را بالا می‌برد.',
            en: 'Undermined cuspal walls (>2/3 intercuspal width) where indirect cuspal coverage better resists occlusal flexure.',
          },
          {
            fa: 'تعمیر موضعی در صورت وجود پوسیدگی عمیق غیرقابل دسترس، لقی ترمیم اصلی یا عدم امکان ایزولاسیون رطوبت کنتراندیکه است.',
            en: 'Localized repair is contraindicated when the bulk restoration is mobile, recurrent caries extends broadly underneath, or isolation fails.',
          },
        ],
        sourceIds: ['hickel-2013-repair', 'ada-restorative-caries-2023', 'sturdevant-operative'],
      },
      {
        id: 'rest-direct-composite-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، اکلوژن و انتخاب رنگ پیش از دهیدراتاسیون', en: '4. Patient Assessment, Occlusion & Pre-Dehydration Shade Selection' },
        body: {
          fa: 'دقیق‌ترین تطبیق رنگ تنها پیش از بی‌حسی طولانی و نصب رابردم رخ می‌دهد، زیرا ایزولاسیون رطوبت مینا را کاهش داده و ظاهر گچی-سفید کاذب ایجاد می‌کند. هم‌زمان باید الگوی اکلوژن و ریسک پوسیدگی بیمار طرح لایه‌گذاری و پروفیل اکلوزالی را هدایت کند.',
          en: 'Accurate shade selection must precede rubber dam dehydration because moisture loss artificially elevates enamel value. Simultaneously, mapping centric occlusal stops, parafunction, and caries risk guides composite selection and margin placement.',
        },
        bullets: [
          {
            fa: 'ثبت نقاط تماس اکلوزالی با کاغذ کاربنی پیش از تراش تا در طراحی حاشیه حفره حتی‌الامکان از تماس مستقیم روی لبه کاووسورفیس پرهیز شود.',
            en: 'Mark pre-operative occlusal contacts so cavosurface margins avoid heavy centric stops whenever anatomically feasible.',
          },
          {
            fa: 'انتخاب رنگ زیر نور متعادل و مقایسه سریع یک دکمه آزمایشی کیورشده از کامپوزیت روی دندان مرطوب پیش از اچینگ در موارد حساس به زیبایی.',
            en: 'Perform shade matching under color-balanced light; in esthetically critical cases, trial-cure a small unbonded composite button on hydrated tooth structure.',
          },
          {
            fa: 'تایید حیات پالپ و غربالگری آلرژی به لاتکس یا رزین‌های دندانی پیش از ایزولاسیون.',
            en: 'Confirm pulp sensibility status and screen for latex or methacrylate sensitivities before isolation.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-direct-composite-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. فیزیک لایت‌کیور، یکنواختی پرتو و آماده‌سازی ابزار', en: '5. Light-Curing Physics, Beam Uniformity & Equipment Readiness' },
        body: {
          fa: 'پرایس، فراکین و شورتال (۲۰۱۵) تاکید می‌کنند که عدد اعلام‌شده روی دستگاه لایت‌کیور مربوط به «خروجی تابشی سر دستگاه» (Radiant Exitance) است و لزوماً با «شدت تابش واقعی رسیده به رزین» (Irradiance) در کف حفره برابر نیست. پروفیل پرتو در بسیاری از دستگاه‌ها ناهمگن است و افت شدت با افزایش فاصله و زاویه رخ می‌دهد.',
          en: 'As reviewed by Price, Ferracane, and Shortall (2015), output measured at the curing tip represents radiant exitance rather than actual irradiance reaching deep resin increments. Beam inhomogeneity, tip angulation, and distance substantially alter delivered radiant exposure.',
        },
        bullets: [
          {
            fa: 'تطبیق طیف خروجی دستگاه (تک‌طیف آبی در برابر چندطیفی Polywave دارای بنفش + آبی) با سیستم فوتواینیسیتور کامپوزیت طبق IFU.',
            en: 'Match curing-light spectral emission (single-peak blue vs. dual/polywave violet-blue) to the composite photoinitiator system per IFU.',
          },
          {
            fa: 'قرارگیری نوک لایت‌گاید عمود بر سطح و نزدیک‌ترین فاصله ممکن بدون تماس با رزین نرم؛ در حفرات عریض، نواحی مزیال و دیستال را با هم‌پوشانی جداگانه کیور کنید.',
            en: 'Position the curing tip perpendicular and as close as possible without touching uncured resin; overlap exposures on restorations wider than the tip.',
          },
          {
            fa: 'بررسی سلامت عدسی، تمیزی از بقایای رزین کیورشده و کنترل دوره‌ای با رادیومتر؛ زمان کیورینگ دقیق هر ضخامت را فقط از بروشور سازنده (IFU) استخراج کنید.',
            en: 'Keep tip free of cured resin buildup, verify regular radiometer checks, and obtain exact exposure times and depth limits directly from the brand IFU.',
          },
        ],
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-direct-composite-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. فاکتور C، استراتژی لایه‌گذاری و پروتکل تعمیر ترمیم', en: '6. C-Factor Control, Layering Strategy & Repair Conditioning' },
        body: {
          fa: 'فیلتزر، دو جی و دیویدسون (۱۹۸۷) نشان دادند که استرس انقباض پلیمریزاسیون مستقیماً به «ضریب پیکربندی» (C-Factor = نسبت سطح باندشده به سطح آزاد بدون باند) وابسته است. در حفرات جعبه‌ای با C بالا (مانند کلاس I با ۵ دیواره باندشده و ۱ سطح آزاد)، کاهش سطح آزاد مانع جریان جبرانی رزین شده و تنش بالایی به دیواره و باند وارد می‌کند.',
          en: 'Feilzer, de Gee, and Davidson (1987) demonstrated that polymerization contraction stress increases directly with the Cavity Configuration Factor (C-factor: ratio of bonded to unbonded free surface area). High C-factor box preparations restrict stress-relieving flow, risking interfacial debonding and cuspal flexure.',
        },
        bullets: [
          {
            fa: 'لایه‌گذاری اریب (Oblique Incremental Layering): قرار دادن لایه‌های کوچک و مورب با تماس حداکثر با یک یا دو دیواره در هر نوبت، ضریب C لحظه‌ای را کاهش داده و عمق نفوذ نور را طبق سقف IFU حفظ می‌کند.',
            en: 'Oblique incremental placement: adapting small increments contacting limited opposing walls reduces effective C-factor and respects IFU light-penetration depth.',
          },
          {
            fa: 'کامپوزیت بالک‌فیل (Bulk-Fill): در صورت استفاده، سقف عمق کیور ذکرشده در IFU را رعایت کرده و در انواع سیال (Flowable Bulk-Fill)، لایه پوشاننده اکلوزال با کامپوزیت مقاوم به سایش قرار دهید.',
            en: 'Bulk-fill protocols: adhere strictly to IFU depth-of-cure limits and place a conventional wear-resistant occlusal cap over flowable bulk-fill bases when required by IFU.',
          },
          {
            fa: 'پروتکل تعمیر کامپوزیت موجود (Hickel et al.): ایزولاسیون، زبرسازی مکانیکی با فرز الماسی یا ایر-ابریژن Al2O3 (۳۰–۵۰ میکرومتر)، اچ مینای مجاور، اعمال سیلان روی فیلرهای نمایان کامپوزیت و سپس ادهزیو پیش از کامپوزیت تازه.',
            en: 'Repairing aged composite (Hickel et al.): isolate, roughen mechanically with diamond bur or 30–50 µm Al2O3 air-abrasion, etch adjacent enamel, apply silane coupling agent to exposed composite, and apply adhesive before fresh resin.',
          },
          {
            fa: 'پروتکل تعمیر کنار یا روی آمالگام: زبرسازی مکانیکی سطح فلز (فرز الماسی/سندبلاست)، استفاده از پرایمر فلزی حاوی مونومر گوگردی یا 10-MDP (مانند Alloy Primer) و پوشاندن فلز با اپکر رزینی پیش از لایه‌گذاری کامپوزیت.',
            en: 'Repairing adjacent to/on amalgam: clean and mechanically roughen alloy, apply dedicated metal/alloy primer (e.g., sulfur/MDP primer), mask with resin opaquer if esthetic, and bond composite.',
          },
        ],
        sourceIds: ['feilzer-1987-cfactor', 'hickel-2013-repair', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-direct-composite-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت و پذیرش بالینی', en: '7. Quality Control & Acceptance Criteria' },
        body: {
          fa: 'پیش از ترخیص بیمار، یکپارچگی حاشیه‌ای، سختی پلیمریزاسیون سطحی، عبور نخ دندان و تعادل اکلوزالی در حرکات استاتیک و دینامیک باید عینی تایید شوند.',
          en: 'Before dismissing the patient, validate marginal adaptation, complete surface cure, proximal flossing path, and balanced static/dynamic occlusal contacts objectively.',
        },
        bullets: [
          {
            fa: 'عبور روان نوک سوند تیز در امتداد تمام مارجین‌های کاووسورفیس بدون گیر (Catch)، پله، کمبود یا فلاش رزینی.',
            en: 'Sharp explorer glides seamlessly across all cavosurface margins without catch, step, void, or adhesive flash.',
          },
          {
            fa: 'بررسی سطح سخت و براق پس از کیورینگ و عدم وجود حباب یا تغییر شکل سطحی تحت فشار ابزار غیربرنده.',
            en: 'Verify uniformly hard, glossy cured surface free of soft under-cured spots or subsurface air voids.',
          },
          {
            fa: 'هماهنگی تماس‌های مرکزی (MI) با دندان‌های هم‌ردیف بدون نقطه پیش‌تماس در حرکات لترال یا پروتروزیو.',
            en: 'Centric stops match neighboring teeth evenly with zero working, balancing, or protrusive interferences.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-direct-composite-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج بالینی و پیشگیری', en: '8. Common Clinical Errors & Prevention' },
        body: {
          fa: 'بیشتر شکست‌های زودهنگام کامپوزیت (حساسیت بعد از کار، تغییر رنگ حاشیه، پوسیدگی ثانویه) ناشی از خطاهای قابل پیشگیری در ایزولاسیون، تبخیر حلال باندینگ، جهت‌گیری لایه‌ها یا کیورینگ ناکافی است.',
          en: 'Most early composite failures—postoperative sensitivity, marginal staining, and secondary caries—stem from preventable errors in isolation, solvent drying, increment geometry, or incomplete light curing.',
        },
        bullets: [
          {
            fa: 'انتخاب رنگ پس از خشک شدن دندان زیر رابردم که موجب انتخاب شید بیش‌ازحد روشن می‌شود.',
            en: 'Selecting shade after rubber dam dehydration, yielding an overly bright mismatched restoration.',
          },
          {
            fa: 'حذف ناکافی حلال ادهزیو، قرار دادن لایت‌گاید با زاویه یا فاصله زیاد، یا استفاده از LED تک‌طیف برای کامپوزیت‌های نیازمند طول موج بنفش.',
            en: 'Incomplete solvent evaporation, curing from excessive distance/angle, or using a monowave blue LED on violet-activated resin.',
          },
          {
            fa: 'پر کردن یکجای حفره با کامپوزیت کانونشنال و اتصال هم‌زمان دو دیواره مقابل (C-factor بالا) که باعث دپاند شدن کف عاجی و حساسیت به جویدن می‌شود.',
            en: 'Bulk-packing conventional composite across opposing walls (high C-factor), pulling bond away from pulpal dentin and inducing biting sensitivity.',
          },
          {
            fa: 'تعویض تهاجمی کل ترمیم برای یک لب‌پریدگی کوچک حاشیه‌ای در حالی که تعمیر موضعی ساختار سالم را حفظ می‌کرد.',
            en: 'Aggressively replacing an entire sound restoration for a minor marginal chip instead of performing conservative repair.',
          },
        ],
        sourceIds: ['feilzer-1987-cfactor', 'price-2015-lcu', 'hickel-2013-repair'],
      },
      {
        id: 'rest-direct-composite-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی آلودگی، خط سفید حاشیه و حساسیت پس از درمان', en: '9. Troubleshooting Contamination, White Lines & Post-Op Sensitivity' },
        body: {
          fa: 'مدیریت فوری اختلالات حین کار و افتراق علمی علل حساسیت پس از ترمیم، از شکست زودهنگام و مداخلات غیرضروری اندودانتیکس جلوگیری می‌کند.',
          en: 'Prompt intraoperative correction and systematic differential diagnosis of postoperative sensitivity prevent premature bond failure and unnecessary endodontic treatment.',
        },
        bullets: [
          {
            fa: 'آلودگی بزاق/خون پس از کیور باندینگ پیش از کامپوزیت: شستشوی کامل با آب، خشک کردن تمیز، تمیزسازی سطح و تکرار مراحل ادهزیو (در آلودگی عمیق قبل از باند: ری‌اچ کوتاه طبق دستورالعمل محصول).',
            en: 'Saliva/blood contamination after adhesive cure: rinse thoroughly, dry cleanly, and reapply adhesive protocol (if unpolymerized/etched stage contaminated, follow product IFU re-conditioning protocol).',
          },
          {
            fa: 'خط سفید حاشیه‌ای (Marginal White Line): ناشی از شکست منشور مینای بدون ساپورت یا کشش انقباضی رزین؛ اصلاح ملایم حاشیه با فرز ریز، اچ و سیل با رزین فلو/بدون فیلر در صورت نقص ریز.',
            en: 'Marginal white line: caused by fractured unsupported enamel prisms or polymerization pull-away; gently re-finish margin and seal micro-gap with unfilled/flowable resin if indicated.',
          },
          {
            fa: 'افتراق حساسیت پس از ترمیم: درد تیز حین جویدن اغلب نشانه نقطه پیش‌تماس اکلوزال یا دپاند شدن باند کف حفره (حرکت مایع توبولی) است؛ درد به سرما کوتاه‌مدت می‌تواند گذرا باشد، اما درد خودبه‌خودی/شبانه نیازمند ارزیابی پالپ است.',
            en: 'Postoperative sensitivity triage: sharp pain on biting indicates occlusal prematurity or pulpal-floor debonding (hydrodynamic fluid shift); brief cold sensitivity may resolve, whereas lingering/spontaneous pain warrants pulp evaluation.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-direct-composite-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی نوری، حرارتی و شیمیایی (SDS / IFU)', en: '10. Ocular, Thermal & Chemical Safety Considerations' },
        body: {
          fa: 'شدت بالای دستگاه‌های LED مدرن ریسک آسیب شبکیه ناشی از نور آبی (Blue-Light Hazard) و افزایش دمای پالپ را به همراه دارد و مونومرهای کیورنشده نیز حساسیت‌زای تماسی قوی هستند.',
          en: 'High-output LED curing units pose photochemical blue-light retinal risks and pulpal heating hazards, while uncured methacrylate monomers are potent contact sensitizers.',
        },
        bullets: [
          {
            fa: 'استفاده اجباری از عینک یا شیلد فیلتر نور آبی (نارنجی/کهربایی کالیبره) برای دندانپزشک، دستیار و بیمار در تمام طول تابش لایت کیور (Price et al.).',
            en: 'Mandatory wavelength-matched orange/amber eye protection or shields for operator, assistant, and patient during every curing cycle (Price et al.).',
          },
          {
            fa: 'جلوگیری از افزایش حرارت پالپ و لثه حین کیورینگ‌های پی‌درپی با جریان هوای ملایم خنک‌کننده روی دندان در صورت طولانی بودن زمان تابش طبق IFU.',
            en: 'Mitigate pulpal/gingival thermal rise during repeated high-output exposures using gentle air cooling when indicated by IFU.',
          },
          {
            fa: 'پرهیز از لمس رزین یا ادهزیو کیورنشده با دستکش (مونومرهای HEMA/TEGDMA از لاتکس و نیتریل عبور می‌کنند)؛ به جای آن از قلم و پد نچسب استفاده کنید.',
            en: 'Never knead or touch uncured composite or adhesive with gloved fingers (methacrylates rapidly permeate latex/nitrile gloves); use instruments only.',
          },
        ],
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-direct-composite-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده و پایش طولی ترمیم', en: '11. Clinical Documentation & Longitudinal Maintenance' },
        body: {
          fa: 'ثبت مشخصات دقیق مواد و نوع مداخله (ترمیم جدید یا تعمیر موضعی)، ردیابی بالینی، ارزیابی طولی سایش و حاشیه‌ها و تطبیق شید در ویزیت‌های بعدی را ممکن می‌سازد.',
          en: 'Recording material specifications, adhesive mode, and new placement vs. repair status supports longitudinal recall evaluation of wear, marginal integrity, and shade stability.',
        },
        bullets: [
          {
            fa: 'ثبت شماره دندان، سطوح درگیر، وضعیت ایزولاسیون (رابردم)، لاینر/بیس، نوع ادهزیو و استراتژی اچ (Selective/Total/Self-etch).',
            en: 'Chart tooth number, restored surfaces, isolation method (rubber dam), pulp liner/base, adhesive brand, and etching strategy.',
          },
          {
            fa: 'ثبت برند و شید کامپوزیت (و قید «تعمیر موضعی» به همراه روش کاندیشنینگ سطحی در موارد Repair).',
            en: 'Record composite brand/shade and explicitly document surface conditioning details when performing a localized repair.',
          },
          {
            fa: 'برنامه‌ریزی معاینه دوره‌ای جهت پایش سایش سطحی، لب‌پریدگی، تغییر رنگ مارجینال و احتمال پوسیدگی عودکننده.',
            en: 'Schedule periodic recall inspection for occlusal wear, marginal ditching/staining, and recurrent caries surveillance.',
          },
        ],
        sourceIds: ['hickel-2013-repair', 'sturdevant-operative'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-dc-sec-1',
        title: {
          fa: 'بخش ۱: ارزیابی پیش‌ازکار، اکلوژن و انتخاب رنگ',
          en: 'Section 1: Pre-Operative Assessment, Occlusion & Shade Mapping',
        },
        items: [
          {
            id: 'rest-dc-p1',
            text: {
              fa: 'تایید حیات پالپ، بررسی ریسک پوسیدگی و تصمیم‌گیری بین ترمیم کامل، تعمیر موضعی یا نوسازی سطحی',
              en: 'Confirm pulp sensibility, caries risk, and decision between full placement, localized repair, or refurbishment',
            },
            critical: true,
            sourceRef: 'hickel-2013-repair',
          },
          {
            id: 'rest-dc-p2',
            text: {
              fa: 'ثبت نقاط تماس اکلوزالی اولیه با کاغذ کاربنی پیش از تزریق بی‌حسی',
              en: 'Map pre-operative centric occlusal contacts with articulating paper before anesthesia',
            },
            detail: {
              fa: 'در صورت امکان طراحی حفره، از قرار گرفتن لبه کاووسورفیس دقیقاً زیر تماس شدید مرکزی پرهیز کنید.',
              en: 'Helps keep cavosurface margins clear of heavy centric occlusal stops where anatomy permits.',
            },
          },
          {
            id: 'rest-dc-p3',
            text: {
              fa: 'انتخاب شید کامپوزیت در دندان مرطوب زیر نور متعادل پیش از نصب رابردم',
              en: 'Select composite shade on hydrated tooth under neutral light prior to rubber dam placement',
            },
            materialRef: 'mat-nanohybrid-comp',
            critical: true,
            warning: {
              fa: 'دهیدراتاسیون مینا زیر رابردم باعث انتخاب رنگ بیش‌ازحد روشن می‌شود.',
              en: 'Enamel dehydration under rubber dam falsely increases value and leads to over-light shade choice.',
            },
          },
        ],
      },
      {
        id: 'rest-dc-sec-2',
        title: {
          fa: 'بخش ۲: آماده‌سازی لایت کیور، تجهیزات و ایزولاسیون',
          en: 'Section 2: Curing-Light Readiness, Air Check & Isolation',
        },
        items: [
          {
            id: 'rest-dc-eq1',
            text: {
              fa: 'بررسی تمیزی سر لایت‌گاید، کالیبراسیون رادیومتر، عینک محافظ نور آبی و تطبیق طیف LED (پلی‌ویو برای TPO/بلیچ)',
              en: 'Verify clean curing tip, radiometer output, blue-light eyewear, and spectral match (polywave for TPO/bleach shades)',
            },
            critical: true,
            sourceRef: 'price-2015-lcu',
          },
          {
            id: 'rest-dc-eq2',
            text: {
              fa: 'تست هوای پوآر سرجری روی گاز خشک جهت اطمینان از نبود آب یا روغن',
              en: 'Test air syringe onto dry gauze to verify zero oil or moisture droplets',
            },
          },
          {
            id: 'rest-dc-p4',
            text: {
              fa: 'نصب رابردم بدون نشت (یا ایزولاسیون کنترل‌شده عاری از بزاق و خون در صورت مانع آناتومیک)',
              en: 'Establish leak-free rubber dam isolation (or strictly controlled saliva/blood-free field)',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-dc-sec-3',
        title: {
          fa: 'بخش ۳: آماده‌سازی سوبسترا، باندینگ و لایه‌گذاری کنترل‌شده',
          en: 'Section 3: Substrate Conditioning, Bonding & Controlled Placement',
        },
        items: [
          {
            id: 'rest-dc-s1',
            text: {
              fa: 'تایید حاشیه عاجی سخت در DEJ، محافظت نقاط عمیق پالپال و زبرسازی/سیلان‌زنی/پرایمر فلزی در صورت تعمیر ترمیم موجود',
              en: 'Confirm clean DEJ/pulp protection, or roughen + apply silane (composite) / alloy primer (amalgam) if performing repair',
            },
            materialRef: 'mat-rmgi',
            sourceRef: 'hickel-2013-repair',
          },
          {
            id: 'rest-dc-s2',
            text: {
              fa: 'اجرای اچ انتخابی/توتال، مالش فعال ادهزیو، تبخیر کامل حلال و کیورینگ مطابق IFU',
              en: 'Complete selective/total etch, active adhesive scrubbing, thorough solvent air-thinning, and curing per IFU',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
            educationalNote: {
              fa: 'زمان دقیق اچ، تبخیر حلال و تابش بر اساس حلال (استون/اتانول/آب) و برند در IFU درج شده است.',
              en: 'Exact etch, solvent evaporation, and curing times vary by chemistry and brand; verify the product IFU.',
            },
          },
          {
            id: 'rest-dc-s3',
            text: {
              fa: 'لایه‌گذاری مورب با کنترل فاکتور C (یا بالک‌فیل در سقف عمق IFU) و کیور عمود از نزدیک‌ترین فاصله ممکن',
              en: 'Place oblique increments to manage C-factor (or bulk-fill within IFU depth cap) and cure perpendicular at close range',
            },
            instrumentRef: 'inst-composite-instrument',
            materialRef: 'mat-nanohybrid-comp',
            critical: true,
            sourceRef: 'feilzer-1987-cfactor',
          },
        ],
      },
      {
        id: 'rest-dc-sec-4',
        title: {
          fa: 'بخش ۴: کنترل کیفیت نهایی، اکلوژن و مستندسازی',
          en: 'Section 4: Final Quality Control, Occlusion & Documentation',
        },
        items: [
          {
            id: 'rest-dc-s4',
            text: {
              fa: 'بررسی مارجین‌ها با سوند از نظر نبود پله/حباب/فلاش و انجام پرداخت و پالیش چندمرحله‌ای',
              en: 'Verify smooth probe passage across all margins without flash/voids and complete multi-step polishing',
            },
          },
          {
            id: 'rest-dc-s5',
            text: {
              fa: 'تنظیم تماس‌های اکلوزال مرکزی و طرفی با کاغذ کاربنی و راهنمایی بیمار درباره چک مجدد پس از رفع بی‌حسی',
              en: 'Equilibrate centric and excursive occlusal contacts and instruct patient to report high bite post-anesthesia',
            },
            critical: true,
          },
          {
            id: 'rest-dc-doc1',
            text: {
              fa: 'ثبت دندان، سطوح، لاینر، نوع ادهزیو/اچ، برند و شید کامپوزیت (یا جزئیات تعمیر) و برنامه پایش دوره‌ای',
              en: 'Chart tooth, surfaces, liner, adhesive/etch mode, composite brand/shade (or repair protocol), and recall follow-up',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-dc-p1',
        text: {
          fa: 'تایید حیات پالپ، بررسی ریسک پوسیدگی و ثبت نقاط تماس اکلوزالی اولیه با کاغذ کاربنی',
          en: 'Confirm pulp sensibility, caries risk, and map pre-op occlusal contacts with articulating paper',
        },
      },
      {
        id: 'rest-dc-p2',
        text: {
          fa: 'انتخاب رنگ کامپوزیت زیر نور متعادل پیش از نصب رابردم و دهیدراته شدن دندان',
          en: 'Select composite shade under neutral light before rubber dam dehydration',
        },
        materialRef: 'mat-nanohybrid-comp',
        critical: true,
      },
      {
        id: 'rest-dc-p3',
        text: {
          fa: 'برقراری ایزولاسیون رابردم یا ایزولاسیون کنترل‌شده عاری از بزاق و خون',
          en: 'Establish rubber dam or controlled moisture isolation free of saliva and blood',
        },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-dc-s1',
        text: {
          fa: 'تمیزسازی حفره، محافظت پالپ در نواحی عمیق یا کاندیشنینگ سطحی برای تعمیر ترمیم موجود',
          en: 'Clean cavity, place deep pulp protection if needed, or condition existing restoration for repair',
        },
        materialRef: 'mat-rmgi',
      },
      {
        id: 'rest-dc-s2',
        text: {
          fa: 'اجرای اچ انتخابی یا توتال، اعمال فعال ادهزیو، تبخیر حلال و کیورینگ مطابق IFU',
          en: 'Perform selective/total etch, active adhesive scrubbing, solvent evaporation, and light-cure per IFU',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
      {
        id: 'rest-dc-s3',
        text: {
          fa: 'لایه‌گذاری مورب کامپوزیت با کنترل فاکتور C (یا بالک‌فیل در سقف عمق IFU) و کیور عمود',
          en: 'Place oblique increments managing C-factor (or bulk-fill within IFU depth) and cure perpendicular',
        },
        instrumentRef: 'inst-composite-instrument',
        materialRef: 'mat-nanohybrid-comp',
        critical: true,
      },
      {
        id: 'rest-dc-s4',
        text: {
          fa: 'بررسی تطبیق مارجینال، تنظیم اکلوژن در حرکات مرکزی و لترال و پالیش چندمرحله‌ای',
          en: 'Verify marginal seal, adjust centric/excursive occlusion, and complete multi-step polish',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'عدم گیر کردن نوک سوند در امتداد مارجین کاووسورفیس (عدم وجود پله، حباب یا کمبود ماده).',
        en: 'Explorer passes smoothly across cavosurface margins with no catch, flash, or void.',
      },
      {
        fa: 'توزیع متعادل تماس اکلوزالی بدون پیش‌تماس در حرکات مرکزی و طرفی.',
        en: 'Balanced occlusal contacts verified with zero interferences in centric or excursions.',
      },
    ],
    troubleshooting: [
      {
        fa: 'آلودگی اتفاقی سطح عاج با بزاق یا خون پیش از کامپوزیت: شستشو، خشک کردن کنترل‌شده و تکرار مرحله باندینگ مطابق IFU.',
        en: 'Saliva/blood contamination before resin placement: rinse, dry cleanly, and re-apply adhesive protocol per IFU.',
      },
      {
        fa: 'خط سفید حاشیه‌ای (White line) پس از پرداخت: بررسی شکست منشور مینایی یا کیور سریع؛ برش ملایم حاشیه و سیل با رزین بدون فیلر یا فلو.',
        en: 'Marginal white line after polishing: gently refinish unsupported enamel margin and seal with unfilled/flowable resin if indicated.',
      },
      {
        fa: 'حساسیت پس از ترمیم: بررسی اکلوژن (درد حین جویدن) در برابر دپاند شدن باند عاجی یا تحریک پالپ (درد حرارتی پایدار).',
        en: 'Post-op sensitivity: differentiate occlusal prematurity (biting pain) vs. pulpal-floor debonding or irreversible pulpitis.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت شماره دندان، سطوح ترمیم‌شده، لاینر استفاده‌شده، سیستم ادهزیو، برند/شید کامپوزیت و وضعیت ترمیم جدید یا تعمیر موضعی.',
        en: 'Document tooth number, restored surfaces, liner/base, adhesive strategy, composite brand/shade, and new vs. repair status.',
      },
    ],
    warnings: [
      {
        fa: 'محافظت از چشم پزشک، دستیار و بیمار با فیلتر محافظ نور آبی کالیبره حین تمام مراحل لایت کیور الزامی است.',
        en: 'Calibrated blue-light eye protection is mandatory for operator, assistant, and patient during all light-curing cycles.',
      },
    ],
    safetyNotes: [
      {
        fa: 'از تماس رزین یا باندینگ کیورنشده با پوست، مخاط و حتی دستکش خودداری کنید و فقط با قلم استریل کار کنید.',
        en: 'Avoid skin, mucosal, or gloved-finger contact with uncured monomers and adhesives; use instruments only.',
      },
    ],
    commonMistakes: [
      {
        fa: 'انتخاب رنگ پس از خشک شدن و دهیدراته شدن دندان با رابردم.',
        en: 'Selecting composite shade after rubber dam dehydration.',
      },
      {
        fa: 'تبخیر ناکافی حلال باندینگ، فاصله/زاویه نامناسب لایت‌گاید یا ناهماهنگی طیف LED با شیدهای دارای TPO.',
        en: 'Insufficient solvent air-thinning, excessive curing distance/angle, or spectral mismatch on TPO-containing shades.',
      },
    ],
    sourceIds: [
      'sturdevant-operative',
      'summitt-operative',
      'phillips-materials',
      'price-2015-lcu',
      'feilzer-1987-cfactor',
      'hickel-2013-repair',
      'ada-restorative-caries-2023',
      'manufacturer-ifu-unverified',
    ],
    tags: ['composite', 'direct', 'restorative', 'c-factor', 'repair', 'کامپوزیت'],
  }),

  // 2. Posterior Composite Restoration (Class I & II, Deep Margin Considerations, ADA Material Choice)
  buildGuide({
    id: 'rest-class2-composite',
    specialtyId: 'restorative',
    subcategoryId: 'rest-posterior-composite',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ترمیم دندان‌های خلفی (کلاس I و II) و مدیریت باکس عمیق پروگزیمال',
      en: 'Posterior Composite Restoration (Class I & II) & Deep Proximal Boxes',
    },
    englishTerminology: 'Posterior Class I/II Composite, Bulk-Fill & Deep-Margin Management',
    summary: {
      fa: 'پروتکل تخصصی بازسازی دندان‌های خلفی شامل انتخاب ماده بر اساس راهنمای ADA (کامپوزیت، آمالگام یا RMGI در برابر محدودیت GIC معمولی در کلاس II)، تکنیک تبدیل کلاس II به I با ماتریکس سکشنال، کنترل عمق کیور در بالک‌فیل و راهکارهای باکس جینجیوال عمیق.',
      en: 'Posterior Class I/II restorative workflow integrating ADA material guidance (composite/amalgam/RMGI vs. conventional GIC limitations), centripetal sectional matrix wall-building, bulk-fill cure-depth control, and deep proximal margin strategies.',
    },
    description: {
      fa: 'بازسازی آناتومیک دیواره پروگزیمال، ایجاد کانتکت محکم با ماتریکس سکشنال و رینگ تفکیک‌کننده، لایه‌گذاری کاهنده استرس کاسپال و مدیریت لبه‌های عمیق جینجیوال در پرمولرها و مولرها.',
      en: 'Anatomical proximal wall reconstruction with sectional matrices and separation rings, stress-controlled layering, and deep gingival margin sealing in premolars and molars.',
    },
    purpose: {
      fa: 'ایجاد کانتکت پروگزیمال محکم و پروفیل خروج طبیعی، مقاومت در برابر نیروهای جونده اکلوزال، پیشگیری از اورهنگ جینجیوال و کاهش حساسیت پس از درمان.',
      en: 'Establish tight anatomical proximal contacts, occlusal wear resistance, flush gingival margins without overhangs, and minimal postoperative cuspal flexure or sensitivity.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: 'Layers',
    indications: [
      {
        fa: 'پوسیدگی متوسط یا پیشرفته اکلوزال (کلاس I) یا اکلوزوپروگزیمال (کلاس II) در پرمولرها و مولرهای زنده با حمایت کافی دیواره‌های باکال و لینگوال (راهنمای ADA 2023).',
        en: 'Moderate or advanced occlusal (Class I) or occlusoproximal (Class II) caries in vital premolars and molars with adequate buccal/lingual wall support (ADA 2023 guideline).',
      },
      {
        fa: 'جایگزینی یا تعمیر موضعی ترمیم‌های آمالگام یا کامپوزیت خلفی دارای شکستگی مارجینال ریج، کانتکت باز یا پوسیدگی عودکننده در باکس.',
        en: 'Replacement or localized repair of failing posterior restorations presenting marginal ridge fracture, open contact, or focal proximal box caries.',
      },
    ],
    contraindications: [
      {
        fa: 'تخریب گسترده تاج (> ۲/۳ پهنای بین‌کاسپی) یا ترک‌خوردگی پایه کاسپ که نیازمند ترمیم غیرمستقیم محافظ کاسپ (آنله/اینله/روکش) است.',
        en: 'Extensive coronal destruction (>2/3 intercuspal width) or cracked cusp base indicating indirect cuspal coverage (onlay/crown).',
      },
      {
        fa: 'گلاس آینومر کانونشنال (Conventional GIC) به عنوان ترمیم دائمی بلندمدت کلاس II تحت فشار شدید اکلوزالی در دندان‌های دائمی توصیه نمی‌شود (راهنمای ADA 2023).',
        en: 'Conventional GIC is discouraged as a definitive long-term Class II restoration in stress-bearing permanent teeth due to higher fracture/failure rates (ADA 2023).',
      },
      {
        fa: 'باکس جینجیوال عمیق با نقض عرض بیولوژیک یا خونریزی مهارنشدنی که امکان نصب ماتریکس مهروموم‌کننده و ایزولاسیون رزین وجود ندارد (ابتدا افزایش طول تاج یا رویکرد چندمرحله‌ای ارزیابی شود).',
        en: 'Deep subgingival box violating supracrestal tissue attachment or un-isolatable bleeding prohibiting matrix seal (requires crown lengthening or staged management).',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی بایت‌وینگ اولیه برای تخمین عمق پوسیدگی پروگزیمال نسبت به CEJ، شاخ پالپ و فاصله تا استخوان کرستال.',
        en: 'Review pre-op bitewing radiograph to assess proximal box depth relative to the CEJ, pulp horn, and alveolar crest.',
      },
      {
        fa: 'ارزیابی ریسک پوسیدگی، کنترل رطوبت و ترجیح بیمار جهت تصمیم‌گیری بین رزین کامپوزیت، تکنیک ساندویچ با RMGI یا آمالگام در موارد غیرزیبایی با رطوبت چالش‌برانگیز.',
        en: 'Evaluate caries risk, isolation feasibility, and patient priorities when selecting resin composite, an RMGI sandwich base, or amalgam where esthetics are secondary.',
      },
      {
        fa: 'تست اکلوژن پیش از بی‌حسی و هشدار به بیمار درباره چک مجدد تماس‌ها پس از برطرف شدن بی‌حسی موضعی.',
        en: 'Record pre-op occlusal contacts and advise patient to verify bite comfort once local anesthesia wears off.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ست ماتریکس سکشنال آناتومیک، وج‌های چوبی/پلاستیکی/الاستیک و رینگ تفکیک‌کننده (با فورسپس رینگ)',
        en: 'Contoured sectional matrix bands, anatomical wedges, and separation ring with ring forceps',
      },
      {
        fa: 'گینگوال مارجین تریمر یا تیغه ۱۲ برای کنترل منشورهای بدون ساپورت و اورهنگ؛ برنیشر توپی کوچک',
        en: 'Gingival margin trimmer / #12 blade for margin/flash refinement and small ball burnisher',
      },
      {
        fa: 'قلم کامپوزیت نچسب، ابزار کانتورینگ شیار اکلوزالی، ست رابردم و دستگاه لایت کیور کالیبره',
        en: 'Non-stick composite instruments, occlusal carvers, rubber dam kit, and calibrated LED curing light',
      },
    ],
    instrumentRefs: ['inst-sectional-ring', 'inst-rubber-dam-forceps', 'inst-composite-instrument'],
    materials: [
      {
        fa: 'اسید فسفریک ۳۷٪، ادهزیو یونیورسال/چندمرحله‌ای، کامپوزیت نانوهایبرید و در صورت انتخاب، کامپوزیت بالک‌فیل',
        en: '37% phosphoric acid, universal/multi-step adhesive, nanohybrid composite, and optional bulk-fill resin',
      },
      {
        fa: 'گلاس آینومر رزینی (RMGI) جهت بیس/تکنیک ساندویچ در باکس جینجیوال عاجی-سمنتومی عمیق در صورت نیاز به سیل مقاوم‌تر به رطوبت',
        en: 'Resin-modified glass ionomer (RMGI) for open/closed sandwich lining in deep dentin/cementum proximal boxes when indicated',
      },
      {
        fa: 'کاغذ کاربنی نازک، نخ دندان موم‌دار و دیسک‌ها/رابرهای پرداخت خلفی',
        en: 'Thin articulating paper, waxed dental floss, and posterior finishing discs/polishers',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp', 'mat-bulkfill-comp', 'mat-universal-adhesive', 'mat-rmgi'],
    equipmentPreparation: [
      {
        fa: 'بررسی تنش فنری رینگ تفکیک‌کننده و انتخاب نوار سکشنال با ارتفاع متناسب (لبه کرونالی حدود ۰.۵ تا ۱ میلی‌متر بالاتر از مارژینال ریج دندان مجاور، لبه جینجیوالی دارای پیش‌بند عمیق در باکس‌های عمیق).',
        en: 'Inspect separation ring spring tension and select sectional band height (coronal edge ~0.5–1 mm above adjacent marginal ridge; deep-apron band for deep boxes).',
      },
      {
        fa: 'بررسی قطر عدسی لایت کیور نسبت به وسعت حفره مولر (در حفرات MOD، نیاز به کیور مجزا روی باکس مزیال، اکلوزال و باکس دیستال و همچنین کیور تکمیلی باکولینگوال پس از برداشت ماتریکس فلزی).',
        en: 'Check curing-light tip coverage across broad molar MODs; plan overlapping exposures plus supplemental buccal/lingual curing after metal band removal.',
      },
    ],
    contentSections: [
      {
        id: 'rest-class2-composite-sec-overview',
        domain: 'overview',
        title: { fa: '۱. بیومکانیک خلفی و تبدیل حفره کلاس II به کلاس I', en: '1. Posterior Biomechanics & Centripetal Class II-to-I Conversion' },
        body: {
          fa: 'حفره کلاس II یکی از چالش‌برانگیزترین شرایط ترمیم مستقیم است؛ زیرا نبود مارژینال ریج استحکام کاسپی دندان را کاهش داده و دسترسی نور و دید به کف جینجیوال باکس را محدود می‌کند. راهبرد مدرن (تکنیک سنتریپتال) ابتدا با بازسازی دقیق دیواره پروگزیمال روی ماتریکس سکشنال، حفره پیچیده کلاس II را به حفره ساده کلاس I تبدیل کرده و سپس پرکردن اکلوزالی را با کنترل دقیق فاکتور C انجام می‌دهد.',
          en: 'Class II cavities reduce cuspal stiffness by interrupting the marginal ridge while restricting light access and visual control at the gingival floor. The centripetal strategy first constructs the missing proximal wall against a well-adapted sectional matrix—converting Class II into a clean Class I cavity—before layering occlusal dentin and enamel.',
        },
        clinicalNote: {
          fa: 'انتخاب بین رزین کامپوزیت، آمالگام یا RMGI باید متناسب با فشار جویدن، عمق باکس زیرلثه‌ای و توانایی ایزولاسیون رطوبت باشد؛ راهنمای بالینی ADA (۲۰۲۳) کامپوزیت، آمالگام و RMGI را برای کلاس II دندان‌های دائمی بر GIC متعارف ترجیح می‌دهد.',
          en: 'Material selection across resin composite, amalgam, or RMGI must balance occlusal stress, subgingival depth, and isolation quality; the 2023 ADA guideline prioritizes amalgam, resin composite, or RMGI over conventional GIC for Class II permanent lesions.',
        },
        sourceIds: ['ada-restorative-caries-2023', 'sturdevant-operative', 'feilzer-1987-cfactor'],
      },
      {
        id: 'rest-class2-composite-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب بین کامپوزیت، بالک‌فیل و ساندویچ RMGI', en: '2. Clinical Indications & Direct Posterior Material Selection' },
        body: {
          fa: 'انتخاب صحیح تکنیک لایه‌گذاری یا زیرلایه در حفرات خلفی بر پایه وجود مینای سالم در کف باکس جینجیوال، عمق حفره و بار اکلوزالی صورت می‌گیرد.',
          en: 'Selecting incremental nanohybrid composite, bulk-fill composite, or an RMGI sandwich base depends on gingival enamel availability, cavity depth, and occlusal load.',
        },
        bullets: [
          {
            fa: 'تکنیک افزایش اریب (Oblique Incremental): انتخاب استاندارد برای کنترل انقباض و زیبایی اکلوزال با کامپوزیت نانوهایبرید در حفرات متوسط تا عمیق.',
            en: 'Oblique incremental technique: standard approach with nanohybrid composite to control C-factor stress and sculpt natural occlusal anatomy.',
          },
          {
            fa: 'کامپوزیت بالک‌فیل (Flowable/Sculptable): در باکس‌های عمیق با رعایت سقف عمق کیور IFU؛ در نوع سیال (Flowable Bulk-Fill)، قرارگیری لایه پوشاننده اکلوزال با کامپوزیت کانونشنال طبق بروشور الزامی است.',
            en: 'Bulk-fill composite: useful in deep boxes within IFU cure-depth limits; flowable bulk-fill typically requires an occlusal conventional composite capping layer per IFU.',
          },
          {
            fa: 'تکنیک ساندویچ (RMGI در کف باکس عمیق فاقد مینای جینجیوال) یا بالابردن حاشیه عمیق (Deep Margin Elevation) در موارد با مرز سمنتومی با قابلیت ایزولاسیون کامل.',
            en: 'Sandwich or Deep Margin Elevation concepts: consider RMGI lining at deep dentin/cementum margins lacking enamel, or staged elevation when complete isolation is verified.',
          },
        ],
        sourceIds: ['ada-restorative-caries-2023', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-class2-composite-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های ترمیم مستقیم خلفی', en: '3. Contraindications & Structural Limitations' },
        body: {
          fa: 'استفاده از ترمیم مستقیم بدون پوشش کاسپی در دندان‌هایی که دیواره‌های محوری نازک یا ترک پایه کاسپ دارند، ریسک شکستگی فاجعه‌بار عمودی یا ریشه‌ای را افزایش می‌دهد.',
          en: 'Placing direct intracoronal composites in teeth with thin unsupported axial walls or basal cusp cracks elevates risk of vertical cusp or root fracture.',
        },
        bullets: [
          {
            fa: 'از دست رفتن > ۲/۳ فاصله بین کاسپ‌ها یا کاهش ضخامت پایه کاسپ به زیر آستانه ایمنی، که ترمیم غیرمستقیم پوشاننده کاسپ (Onlay/Overlay/Crown) را می‌طلبد.',
            en: 'Loss of >2/3 intercuspal width or thinned cusp bases favoring indirect cuspal coverage (onlay/overlay/crown).',
          },
          {
            fa: 'پرهیز از گلاس آینومر کانونشنال در بازسازی دائمی کلاس II با کانتکت و فشار جویدن بالا (ADA 2023).',
            en: 'Avoid conventional GIC as definitive Class II restoration under heavy permanent occlusal load (ADA 2023).',
          },
          {
            fa: 'ناتوانی در مهروموم کف باکس زیرلثه‌ای توسط ماتریکس و وج بدون خونریزی و نشت شیار لثوی.',
            en: 'Inability to seal a deep subgingival box cleanly with matrix and wedge without crevicular hemorrhage or fluid contamination.',
          },
        ],
        sourceIds: ['ada-restorative-caries-2023', 'sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-class2-composite-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی پیش‌ازکار: بایت‌وینگ، کانتکت مجاور و اکلوژن', en: '4. Pre-Op Assessment: Bitewing Depth, Adjacent Tooth & Occlusion' },
        body: {
          fa: 'پیش از برش، بررسی بایت‌وینگ و رابطه دندانی (نزدیکی ریشه، پوسیدگی مجاور، ارتفاع مارژینال ریج همسایه و سایش اکلوزال) کلید پیش‌بینی دسترسی باکس و تنش رینگ است.',
          en: 'Pre-operative bitewing inspection and intraoral assessment of adjacent marginal ridge height, proximal space, and occlusal wear patterns prevent surprises during box preparation and ring seating.',
        },
        bullets: [
          {
            fa: 'اندازه‌گیری فاصله عمودی کف باکس تا کرست استخوانی در رادیوگرافی بایت‌وینگ در ضایعات عمیق پروگزیمال.',
            en: 'Evaluate bitewing distance from proximal caries to the CEJ and alveolar bone crest in deep lesions.',
          },
          {
            fa: 'کنترل سایش یا پوسیدگی سطح پروگزیمال دندان مجاور و باز بودن شیار بین‌دندانی برای جایگذاری وج.',
            en: 'Inspect adjacent proximal surface for incipient/cavitated caries and verify embrasure path for wedge placement.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'white-pharoah-rad'],
      },
      {
        id: 'rest-class2-composite-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ماتریکس سکشنال، رینگ و پوشش نوری', en: '5. Sectional Matrix, Separation Ring & Curing Coverage Prep' },
        body: {
          fa: 'ساخت کانتکت محکم در کامپوزیت (برخلاف آمالگام که با فشار کندانسور به باند فشرده می‌شود) وابسته به نیروی تفکیک‌کننده رینگ برای جبران ضخامت نوار فلزی است.',
          en: 'Unlike amalgam—which can be condensed forcefully against a band—resin composite requires active separation force from a ring and wedge to compensate for matrix thickness.',
        },
        bullets: [
          {
            fa: 'انتخاب نوار سکشنال خمیدگی‌دار با ارتفاع هماهنگ با مارژینال ریج دندان مجاور (لبه نباید مانع دیده شدن کف باکس یا خیلی بلندتر از کانتکت باشد).',
            en: 'Select anatomical sectional band matching adjacent marginal ridge height (excessive height impairs curing-tip proximity).',
          },
          {
            fa: 'اطمینان از سلامت چنگک‌های V-شکل رینگ (عدم خمیدگی و گشاد شدن) تا پس از نشستن روی وج، باکس جینجیوال و دیواره‌های باکال/لینگوال را کامل بپوشاند.',
            en: 'Check separation ring tines for tight spring tension so they adapt band snugly to buccal/lingual box walls over the wedge.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative', 'price-2015-lcu'],
      },
      {
        id: 'rest-class2-composite-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی اجرای بالینی کلاس II و مدیریت عمق باکس', en: '6. Class II Procedural Sequence & Proximal Wall Reconstruction' },
        body: {
          fa: 'رعایت ترتیب استاندارد (تثبیت باند ← وج ← رینگ ← برنیش ← اچ/باندینگ ← ساخت دیواره پروگزیمال ← حذف ماتریکس برای دید و نور بیشتر در صورت نیاز ← لایه‌گذاری اکلوزال) خطای کانتکت باز و حباب جینجیوال را به حداقل می‌رساند.',
          en: 'Following a strict sequence—band adaptation, wedging, ring placement, gentle burnishing, adhesive conditioning, proximal wall build-up, and incremental occlusal layering—minimizes open contacts and cervical voids.',
        },
        bullets: [
          {
            fa: 'پاکسازی منشورهای مینای سست در کف جینجیوال باکس با گینگوال مارجین تریمر و گرد کردن زاویه آکسیوپالپال.',
            en: 'Plane unsupported gingival cavosurface enamel with a gingival margin trimmer and round the axiopulpal line angle.',
          },
          {
            fa: 'استقرار نوار سکشنال، وج محکم از آمبراژور عریض‌تر (معمولاً لینگوال)، نصب رینگ و برنیش کردن ملایم شکم باند به سطح تماس دندان مجاور.',
            en: 'Seat sectional band, insert wedge firmly from wider embrasure, place separation ring, and burnish contact belly gently against adjacent tooth.',
          },
          {
            fa: 'اچ انتخابی مینا و اعمال فعال ادهزیو، تبخیر کامل حلال، کیور از نزدیک‌ترین فاصله؛ سپس ساخت یک دیواره پروگزیمال نازک (~۱ تا ۱.۵ میلی‌متر) برای تبدیل کلاس II به I (با رعایت پوشش کامل گوشه‌های کف جینجیوال بدون حباب).',
            en: 'Selective enamel etch, scrub and air-thin adhesive cleanly, light-cure thoroughly; build thin proximal wall (~1–1.5 mm) converting Class II to Class I without corner voids.',
          },
          {
            fa: 'تکمیل اکلوزال به صورت لایه‌های اریب تک‌کاسپی (برای محدود کردن فاکتور C در حفره کلاس I) یا بالک‌فیل در سقف عمق IFU، سپس برداشت ماتریکس و کیورینگ تکمیلی از جهت باکال و لینگوال.',
            en: 'Restore occlusal body via oblique single-cusp increments (limiting Class I C-factor stress) or bulk-fill within IFU depth, then remove band and perform buccal/lingual supplementary curing.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'feilzer-1987-cfactor', 'price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-class2-composite-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت کانتکت، مارژینال ریج و کف جینجیوال', en: '7. Contact, Marginal Ridge & Gingival Seat Quality Control' },
        body: {
          fa: 'کانتکت پروگزیمال بیش‌ازحد شل منجر به گیر غذایی و تخریب پاپیلا می‌شود و اورهنگ جینجیوال التهاب مزمن لثه و پوسیدگی عودکننده ایجاد می‌کند.',
          en: 'Loose contacts invite chronic food impaction and papillary inflammation, while gingival overhangs trap plaque biofilm and accelerate recurrent caries.',
        },
        bullets: [
          {
            fa: 'عبور نخ دندان موم‌دار با صدای «تک» (Snap) مشخص در ناحیه تماس بدون ریش‌ریش شدن نخ هنگام خروج از زیر کانتکت در مارجین جینجیوال.',
            en: 'Waxed floss passes with a distinct resistance snap through the contact and slides out cleanly without shredding at the gingival seat.',
          },
          {
            fa: 'هم‌سطح بودن ارتفاع مارژینال ریج با دندان مجاور، وجود آمبراژور اکلوزال طبیعی و نبود پله روی بایت‌وینگ کنترلی (در صورت نیاز).',
            en: 'Marginal ridge matches adjacent tooth height with proper occlusal embrasure and zero ledge/void on explorer or follow-up radiograph.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-class2-composite-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در ترمیم کلاس II', en: '8. Common Class II Errors' },
        body: {
          fa: 'اکثر خطاهای کلاس II قبل از کیور شدن اولین لایه کامپوزیت و در مرحله تطبیق ماتریکس یا زوایای باکس رخ می‌دهند.',
          en: 'Most Class II restorative failures originate before the first composite increment is placed—during matrix, wedge, or ring adaptation.',
        },
        bullets: [
          {
            fa: 'استفاده از باند توفلمیر مسطح برای یک کلاس II دو/سه‌سطحی بدون برنیشینگ یا رینگ که منجر به کانتکت نقطه‌ای ضعیف یا باز می‌شود.',
            en: 'Using a flat circumferential Tofflemire band without separation force, yielding weak or open proximal contacts.',
          },
          {
            fa: 'قرار دادن قطره بزرگ فلو در کف باکس بدون چک کردن سیل وج، که فلاش گسترده زیرلثه‌ای ایجاد می‌کند.',
            en: 'Injecting excessive flowable resin into an unsealed gingival box floor, creating subgingival overhangs.',
          },
          {
            fa: 'ساخت مارژینال ریج بیش‌ازحد بلند و تیز بدون پرداخت لبه آمبراژور که زیر فشار کاسپ مقابل می‌شکند.',
            en: 'Leaving an over-built sharp marginal ridge lacking occlusal embrasure bevel, inviting fracture under opposing cusp load.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-class2-composite-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی کانتکت باز، اورهنگ و حساسیت جویدن', en: '9. Troubleshooting Open Contact, Overhang & Biting Pain' },
        body: {
          fa: 'تشخیص به‌موقع کانتکت باز یا اورهنگ پیش از خروج بیمار، درمان را از نیاز به تعویض کامل در ویزیت بعدی نجات می‌دهد.',
          en: 'Identifying open contacts or overhangs chairside allows targeted correction before dismissal rather than full replacement later.',
        },
        bullets: [
          {
            fa: 'کانتکت باز پس از باز کردن رینگ: تراش محافظه‌کارانه دیواره پروگزیمال به شکل اسلات کم‌عمق، قرارگیری وج و رینگ با تنش بالاتر و بازسازی مجدد دیواره تماس.',
            en: 'Open contact upon ring removal: cut a conservative proximal slot inside the composite, place tighter ring/wedge separation, and rebuild the contact.',
          },
          {
            fa: 'اورهنگ خفیف جینجیوال: تراش با تیغه جراحی شماره ۱۲ یا فرز الماسی ریز شعله‌ای و صاف کردن با نوار ساینده نازک زیر کانتکت بدون آسیب به سمنتوم.',
            en: 'Minor gingival flash/overhang: trim carefully with a #12 scalpel or fine flame finishing bur and narrow interproximal strip without ditching root cementum.',
          },
          {
            fa: 'درد شدید حین جویدن غذا پس از درمان: ابتدا چک دقیق تماس لترال/مرکزی با کاغذ کاربنی نازک، و در صورت تداوم درد موضعی، ارزیابی ترک پایه کاسپ یا دپاند شدن باند کف حفره.',
            en: 'Post-op biting pain: first eliminate excursive occlusal prematurities; if localized sharp pain persists on cusp release, rule out cusp crack or pulpal-floor debonding.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair'],
      },
      {
        id: 'rest-class2-composite-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی، آسیب لثه و عمق کیور بالک‌فیل', en: '10. Safety Considerations, Soft-Tissue Protection & Cure Depth' },
        body: {
          fa: 'لبه‌های تیز ماتریکس فلزی، تیغه ۱۲ و فشار بیش‌ازحد رینگ می‌تواند به پاپیلا و دندان مجاور آسیب بزند و عبور نکردن نور کافی به کف باکس عمیق، مونومر آزاد سمی باقی می‌گذارد.',
          en: 'Sharp metal bands, #12 blades, and deep matrix seating risk lacerating interproximal tissue, while under-cured resin at the deep gingival floor releases unreacted cytotoxic monomers.',
        },
        bullets: [
          {
            fa: 'هرگز از سقف ضخامت لایه ذکرشده در IFU کامپوزیت کانونشنال یا بالک‌فیل فراتر نروید؛ اگر عمق باکس بیش از فاصله بهینه نور است، از لایه‌گذاری مایل یا کیور مضاعف استفاده کنید.',
            en: 'Never exceed IFU increment depth limits; in deep boxes where tip distance reduces irradiance, apply oblique layering or extended/multi-angle curing.',
          },
          {
            fa: 'ماتریکس فلزی را با فشار ملایم طرفی از سمت باکال/لینگوال خارج کنید و از کشیدن مستقیم اکلوزالی بدون ساپورت مارژینال ریج بپرهیزید.',
            en: 'Slide metal matrix bands gently laterally through the embrasure while supporting the fresh marginal ridge rather than yanking occlusally.',
          },
        ],
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified', 'sturdevant-operative'],
      },
      {
        id: 'rest-class2-composite-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده و دستورات پس از درمان', en: '11. Chart Documentation & Post-Op Instructions' },
        body: {
          fa: 'ثبت مشخصات سیستم ماتریکس، عمق باکس، نوع ماده (کامپوزیت/بالک‌فیل/RMGI) و تایید کانتکت و اکلوژن برای پیگیری بیمار ضروری است.',
          en: 'Documenting matrix type, box depth/material choice, contact verification, and occlusal equilibration ensures complete restorative continuity.',
        },
        bullets: [
          {
            fa: 'ثبت سطوح (MO/DO/MOD)، سیستم ماتریکس سکشنال/توفلمیر، زیرلایه RMGI در صورت استفاده، برند کامپوزیت و تایید عبور نخ دندان.',
            en: 'Chart restored surfaces (MO/DO/MOD), matrix system, any RMGI sandwich base, composite/bulk-fill brand, and floss contact verification.',
          },
          {
            fa: 'توصیه به بیمار برای تماس جهت تنظیم جزئی در صورت احساس بلندی بایت پس از برطرف شدن بی‌حسی.',
            en: 'Instruct patient to return promptly for minor adjustment if the restoration feels high once anesthesia resolves.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'ada-restorative-caries-2023'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-c2-sec-1',
        title: {
          fa: 'بخش ۱: ارزیابی بایت‌وینگ، اکلوژن و انتخاب ماده',
          en: 'Section 1: Bitewing Depth, Occlusion & Material Selection',
        },
        items: [
          {
            id: 'rest-c2-p1',
            text: {
              fa: 'بررسی بایت‌وینگ از نظر عمق باکس جینجیوال نسبت به CEJ، میزان تخریب بین‌کاسپی (< ۲/۳) و سلامت دندان مجاور',
              en: 'Review bitewing for gingival box depth vs. CEJ, intercuspal width (<2/3), and adjacent proximal enamel',
            },
            critical: true,
            sourceRef: 'ada-restorative-caries-2023',
          },
          {
            id: 'rest-c2-p2',
            text: {
              fa: 'علامت‌گذاری تماس‌های اکلوزالی اولیه با کاغذ کاربنی و انتخاب رنگ پیش از رابردم',
              en: 'Mark pre-op centric contacts and match shade prior to rubber dam dehydration',
            },
          },
          {
            id: 'rest-c2-p3',
            text: {
              fa: 'نصب رابردم کوادرانتی، تکمیل تراش و برداشت منشورهای بدون ساپورت کف باکس جینجیوال',
              en: 'Place quadrant rubber dam, complete prep, and plane unsupported enamel rods at gingival box floor',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-c2-sec-2',
        title: {
          fa: 'بخش ۲: استقرار ماتریکس سکشنال، وج و رینگ',
          en: 'Section 2: Sectional Matrix, Wedge & Ring Adaptation',
        },
        items: [
          {
            id: 'rest-c2-s1',
            text: {
              fa: 'قرارگیری نوار سکشنال دقیقاً اپیکالی‌تر از کف جینجیوال، بستن کامل کف با وج از سمت عریض‌تر آمبراژور و استقرار رینگ تفکیک‌کننده',
              en: 'Seat contoured band just apical to gingival seat, wedge firmly from wider embrasure, and apply separation ring',
            },
            instrumentRef: 'inst-sectional-ring',
            critical: true,
            warning: {
              fa: 'مهروموم کف باکس را با نوک سوند بررسی کنید تا اورهنگ جینجیوال شکل نگیرد.',
              en: 'Verify tight band-to-margin seal with explorer to prevent gingival composite overhang.',
            },
          },
          {
            id: 'rest-c2-s2',
            text: {
              fa: 'برنیش کردن ملایم شکم نوار ماتریکس به سطح تماس دندان مجاور و تایید بصری تماس بدون له‌شدن نوار',
              en: 'Gently burnish matrix belly against adjacent contact area and visually confirm band contact without creasing',
            },
          },
        ],
      },
      {
        id: 'rest-c2-sec-3',
        title: {
          fa: 'بخش ۳: باندینگ، تبدیل کلاس II به I و لایه‌گذاری کنترل‌شده',
          en: 'Section 3: Bonding, Centripetal Wall Build & Layering',
        },
        items: [
          {
            id: 'rest-c2-s3',
            text: {
              fa: 'اجرای اچ انتخابی مینا، مالش فعال باندینگ، تبخیر کامل حلال و کیور عمود (یا قرارگیری بیس RMGI در باکس فاقد مینا)',
              en: 'Complete selective enamel etch, active adhesive scrub, solvent air-thinning, and cure (or RMGI sandwich base if enamel-free)',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
          },
          {
            id: 'rest-c2-s4',
            text: {
              fa: 'ساخت دیواره نازک پروگزیمال برای تبدیل کلاس II به I، سپس تکمیل لایه‌گذاری اریب تک‌کاسپی یا بالک‌فیل در سقف عمق IFU',
              en: 'Build thin proximal wall converting Class II to Class I, then layer oblique cusp increments or bulk-fill within IFU depth cap',
            },
            materialRef: 'mat-bulkfill-comp',
            critical: true,
            sourceRef: 'feilzer-1987-cfactor',
          },
          {
            id: 'rest-c2-s5',
            text: {
              fa: 'برداشت جانبی نوار ماتریکس و کیورینگ تکمیلی باکال و لینگوال دیواره پروگزیمال',
              en: 'Slide matrix band laterally out and perform supplemental buccal/lingual curing of proximal box',
            },
            sourceRef: 'price-2015-lcu',
          },
        ],
      },
      {
        id: 'rest-c2-sec-4',
        title: {
          fa: 'بخش ۴: کنترل کانتکت، اکلوژن و مستندسازی',
          en: 'Section 4: Contact Verification, Occlusal QC & Documentation',
        },
        items: [
          {
            id: 'rest-c2-qc1',
            text: {
              fa: 'تست کانتکت محکم با نخ دندان (عبور با مقاومت مشخص و خروج بدون ریش‌ریش شدن در لبه لثه)',
              en: 'Verify tight contact with waxed floss (distinct snap without fraying at the gingival margin)',
            },
            critical: true,
          },
          {
            id: 'rest-c2-qc2',
            text: {
              fa: 'هم‌ترازی مارژینال ریج، حذف فلاش/اورهنگ و تنظیم تماس‌های مرکزی و طرفی با کاغذ کاربنی',
              en: 'Refine marginal ridge height, eliminate flash/overhang, and equilibrate centric/excursive occlusion',
            },
          },
          {
            id: 'rest-c2-doc1',
            text: {
              fa: 'ثبت سطوح، سیستم ماتریکس/رینگ، کامپوزیت یا بالک‌فیل/RMGI، تایید کانتکت و توصیه پیگیری بایت',
              en: 'Document surfaces, matrix/ring system, composite/bulk-fill/RMGI details, floss check, and bite follow-up advice',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-c2-p1',
        text: {
          fa: 'بررسی بایت‌وینگ اولیه و ثبت نقاط تماس اکلوزالی با کاغذ کاربنی پیش از تراش',
          en: 'Review pre-op bitewing and mark pre-op occlusal contacts prior to cavity prep',
        },
      },
      {
        id: 'rest-c2-p2',
        text: {
          fa: 'انتخاب رنگ پیش از دهیدراته شدن و نصب رابردم کوادرانتی',
          en: 'Select shade before dehydration and place quadrant rubber dam',
        },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
      },
      {
        id: 'rest-c2-p3',
        text: {
          fa: 'بررسی کف جینجیوال باکس پروگزیمال و حذف منشورهای مینایی بدون ساپورت عاجی',
          en: 'Inspect gingival box margin with explorer and remove unsupported enamel rods',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-c2-s1',
        text: {
          fa: 'قرارگیری دقیق ماتریکس سکشنال، وج محکم، رینگ تفکیک‌کننده و برنیش کردن باند به دندان مجاور',
          en: 'Adapt sectional matrix band, firm wedge, separation ring, and burnish band to adjacent contact',
        },
        instrumentRef: 'inst-sectional-ring',
        critical: true,
      },
      {
        id: 'rest-c2-s2',
        text: {
          fa: 'اچ انتخابی مینا، اعمال فعال باندینگ، تبخیر کامل حلال و کیورینگ مطابق IFU',
          en: 'Selective enamel etch, active adhesive scrubbing, solvent evaporation, and light-cure per IFU',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
      {
        id: 'rest-c2-s3',
        text: {
          fa: 'تبدیل کلاس II به کلاس I با ساخت دیواره پروگزیمال، سپس لایه‌گذاری اریب یا بالک‌فیل مطابق عمق کیور IFU',
          en: 'Build proximal wall converting Class II to Class I, then layer obliquely/bulk-fill within IFU depth-of-cure',
        },
        materialRef: 'mat-bulkfill-comp',
        critical: true,
      },
      {
        id: 'rest-c2-s4',
        text: {
          fa: 'تست محکم بودن کانتکت با نخ دندان، حذف اورهنگ و تنظیم نقاط پیش‌تماس اکلوزال',
          en: 'Confirm tight proximal contact with floss, refine marginal ridge, and equilibrate occlusion',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'عبور نخ دندان با مقاومت مشخص (Snap) از ناحیه کانتکت و بدون ریش‌ریش شدن در لبه جینجیوال.',
        en: 'Dental floss snaps cleanly through proximal contact without shredding at the gingival margin.',
      },
      {
        fa: 'هماهنگی ارتفاع مارژینال ریج با دندان مجاور و فقدان فلاش کامپوزیتی روی دندان همسایه.',
        en: 'Marginal ridge matches adjacent tooth height with zero adhesive/composite flash.',
      },
    ],
    troubleshooting: [
      {
        fa: 'کانتکت باز (Open contact) پس از باز کردن رینگ: تراش اسلات محافظه‌کارانه دیواره و بازسازی با تغییر سایز وج و رینگ.',
        en: 'Open proximal contact upon ring removal: re-prepare proximal slot conservatively with firmer ring separation and rebuild.',
      },
      {
        fa: 'پله یا اورهنگ جینجیوال: تراش ظریف با تیغه ۱۲ یا فرز الماسی ریز شعله‌ای و نوار ساینده پروگزیمال.',
        en: 'Gingival overhang detected by explorer/floss: refine gently with #12 blade or flame finishing bur and interproximal strips.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نوع ماتریکس، سطوح بازسازی‌شده، باندینگ، کامپوزیت/بالک‌فیل یا RMGI و وضعیت کانتکت و اکلوژن.',
        en: 'Record matrix system, restored surfaces, adhesive mode, composite/bulk-fill/RMGI details, contact, and occlusion.',
      },
    ],
    warnings: [
      {
        fa: 'هرگز از حداکثر ضخامت لایه مجاز در بروشور محصول (IFU) فراتر نروید تا پلیمریزاسیون در کف باکس عمیق کامل باشد.',
        en: 'Never exceed manufacturer-specified maximum increment thickness for depth of cure in deep proximal boxes.',
      },
    ],
    safetyNotes: [
      {
        fa: 'بسته بودن کف جینجیوال ماتریکس را با سوند بررسی کنید و مراقب لبه‌های تیز نوار فلزی در بافت لثه باشید.',
        en: 'Inspect gingival matrix seal with an explorer and protect interdental papillae from sharp metal band edges.',
      },
    ],
    commonMistakes: [
      {
        fa: 'برنیش نکردن نوار ماتریکس به دندان مجاور یا حذف رینگ تفکیک‌کننده که منجر به کانتکت باز می‌شود.',
        en: 'Failing to use separation force or burnish matrix against adjacent tooth, resulting in an open contact.',
      },
      {
        fa: 'جایگذاری نامناسب وج و نشت خون/بزاق از پاپیلا به داخل باکس جینجیوال.',
        en: 'Improper wedge adaptation permitting gingival bleeding into the proximal box.',
      },
    ],
    sourceIds: [
      'ada-restorative-caries-2023',
      'sturdevant-operative',
      'summitt-operative',
      'feilzer-1987-cfactor',
      'price-2015-lcu',
      'manufacturer-ifu-unverified',
    ],
    tags: ['posterior', 'class ii', 'composite', 'bulk-fill', 'deep margin', 'خلفی'],
  }),

  // 3. Anterior Composite Restoration (Class III & IV, Optical Stratification, Glycerin Cure)
  buildGuide({
    id: 'rest-anterior-composite',
    specialtyId: 'restorative',
    subcategoryId: 'rest-anterior-composite',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ترمیم زیبایی کامپوزیت دندان‌های قدامی (کلاس III و IV)',
      en: 'Anterior Composite Restoration (Class III & IV)',
    },
    englishTerminology: 'Esthetic Anterior Layering, Silicone Index & Polychromatic Stratification',
    summary: {
      fa: 'پروتکل لایه‌گذاری چندرنگی قدامی با نقشه رنگ پیش از دهیدراتاسیون، بیول نامنظم مینای لبی، اندکس سیلیکونی پالاتال، مدیریت لایه مهار اکسیژن با ژل گلیسیرین و تطبیق طیفی لایت کیور برای شیدهای ترنسلوسنت/بلیچ.',
      en: 'Polychromatic Class III/IV anterior protocol covering pre-dehydration shade mapping, scalloped facial enamel beveling, palatal silicone indexing, glycerin-gel oxygen-inhibition elimination, and spectral curing checks.',
    },
    description: {
      fa: 'تکنیک لایه‌گذاری آناتومیک عاج (اپک/بادی) و مینا با اندکس پالاتال سیلیکونی، ایجاد ماملون‌ها و هاله انسیزال، و پالیش بافت سطحی طبیعی.',
      en: 'Stratified dentin-and-enamel layering with a palatal silicone index, mamelon and incisal halo characterization, primary/secondary surface texture, and high-gloss polishing.',
    },
    purpose: {
      fa: 'بازسازی نامرئی خط اتصال ترمیم، ترنسلوسنسی لبه انسیزال، خطوط زاویه (Line angles) متقارن و گاید غیرآسیب‌رسان قدامی.',
      en: 'Achieve invisible margin transition, natural incisal translucency, symmetric facial line angles, and smooth non-traumatic anterior guidance.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 50,
    icon: 'Layers',
    indications: [
      {
        fa: 'ضایعات پوسیدگی پروگزیمال قدامی (کلاس III)، شکستگی‌های لبه انسیزال (کلاس IV) و بستن دیاستم بدون نیاز به تراش تمام‌تاج.',
        en: 'Anterior interproximal carious lesions (Class III), incisal fractures (Class IV), and conservative diastema closure.',
      },
      {
        fa: 'تعمیر موضعی لب‌پریدگی لبه انسیزال یا تغییر رنگ حاشیه کامپوزیت قدامی در صورت سلامت بدنه اصلی.',
        en: 'Localized repair of incisal chipping or marginal discoloration on existing anterior composites with intact bulk structure.',
      },
    ],
    contraindications: [
      {
        fa: 'تغییر رنگ شدید تیره زیرساخت (مانند دندان تیره بدون امکان پوشانندگی در ضخامت محافظه‌کارانه) یا فقدان شدید ساختار تاجی نیازمند لمینیت/روکش سرامیکی.',
        en: 'Severe dark substructure discoloration beyond conservative masking thickness or extensive coronal loss better served by indirect ceramic veneers/crowns.',
      },
      {
        fa: 'پارافانکشن شدید یا بایت لبه-به-لبه (Edge-to-Edge) مهارنشده بدون اصلاح اکلوزال یا محافظ شبانه.',
        en: 'Uncontrolled heavy edge-to-edge parafunction without occlusal clearance or protective appliance.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی خط لبخند، شفافیت و هاله انسیزال دندان‌های مجاور و ثبت دقیق نقشه رنگ (سرویکال، میانی/بادی و انسیزال) روی دندان مرطوب پیش از نصب رابردم.',
        en: 'Assess smile dynamics, incisal halo/opalescence, and complete cervical/body/incisal shade mapping on hydrated teeth before rubber dam placement.',
      },
      {
        fa: 'بررسی حرکات پروتروزیو و گاید کانینی پیش از تراش، و آگاه‌سازی بیمار از ارزیابی نهایی تطبیق رنگ ۴۸ ساعت پس از بازگشت هیدراتاسیون دندان.',
        en: 'Evaluate baseline protrusive/canine guidance and inform patient that final shade integration is judged 24–48 hours after dental rehydration.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'اندکس پالاتال سیلیکونی سخت برش‌خورده در امتداد خطوط زاویه لبی (برای کلاس IV یا ترمیم‌های وسیع)',
        en: 'Rigid palatal silicone putty index trimmed cleanly at facial incisal edges (for Class IV or extensive defects)',
      },
      {
        fa: 'نوار ماتریکس شفاف مایلار، نوار تفلون (PTFE)، قلم کامپوزیت نچسب و براش ظریف کانتورینگ',
        en: 'Mylar strips, PTFE tape, non-stick composite instruments, and fine modeling brushes',
      },
      {
        fa: 'دیسک‌های انعطاف‌پذیر، نوار پرداخت پروگزیمال، فرزهای پرداخت ریز و دستگاه لایت کیور چندطیفی کالیبره',
        en: 'Flexible finishing discs, interproximal strips, fine finishing burs, and calibrated broad-spectrum LED curing light',
      },
    ],
    instrumentRefs: ['inst-composite-instrument', 'inst-rubber-dam-forceps', 'inst-mirror-pliers'],
    materials: [
      {
        fa: 'کامپوزیت با شفافیت متفاوت: شید عاج/بادی اپک، شید مینا ترنسلوسنت و در صورت نیاز رنگ‌پردازهای افکت/هاله انسیزال',
        en: 'Multi-opacity composites: dentin/body shades, translucent enamel shades, and optional incisal characterization tints',
      },
      {
        fa: 'اسید اچ ۳۷٪، سیستم ادهزیو سازگار (بدون تغییر رنگ زرد نامطلوب) و ژل گلیسیرین محلول در آب جهت کیور نهایی',
        en: '37% phosphoric acid, color-stable adhesive system, and water-soluble glycerin gel for oxygen-inhibited layer curing',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp', 'mat-universal-adhesive'],
    equipmentPreparation: [
      {
        fa: 'ساخت ماک‌آپ مستقیم بدون باندینگ یا ثبت اندکس سیلیکونی از کست وکس‌آپ پیش از ایزولاسیون؛ اندکس را در دهان همراه رابردم امتحان کنید تا بدون فشار بنشیند.',
        en: 'Fabricate palatal silicone index from pre-op mock-up or wax-up prior to anesthesia; test seating cleanly alongside the rubber dam without sheet interference.',
      },
      {
        fa: 'در شیدهای بلیچ و مینای بسیار روشن که ممکن است حاوی فوتواینیسیتور TPO (~۳۸۰–۴۲۰ نانومتر) باشند، مطابقت طیف دستگاه لایت کیور (پلی‌ویو) را بررسی کنید.',
        en: 'When using bleach or highly translucent shades formulated with TPO/violet initiators (~380–420 nm), verify polywave LED spectral compatibility.',
      },
    ],
    contentSections: [
      {
        id: 'rest-anterior-composite-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی اپتیکی و لایه‌گذاری چندرنگی (Stratification)', en: '1. Optical Foundations & Polychromatic Stratification' },
        body: {
          fa: 'بازسازی طبیعی دندان قدامی مستلزم تقلید معماری دوتایی دندان است: هسته عاجی با کروما (Chroma) بالاتر که نور را بازمی‌تاباند و یک پوسته مینایی نازک و نیمه‌شفاف که روشنایی (Value) و جلوه اوپالسنس لبه انسیزال را کنترل می‌کند. استفاده از یک شید واحد اغلب نتیجه‌ای کدر یا خاکستری در کلاس IV ایجاد می‌کند.',
          en: 'Lifelike anterior composites replicate dual dental histology: an inner dentin core providing chroma and opacity, overlaid by a controlled translucent enamel shell governing value and incisal opalescence. Single-shade increments frequently yield dull or grayish Class IV restorations.',
        },
        clinicalNote: {
          fa: 'برخلاف تصور رایج، روشنایی (Value) عامل اصلی ادراک تطابق رنگ است و تغییر ضخامت پوسته مینایی تنها به اندازه ۰.۲ تا ۰.۳ میلی‌متر می‌تواند ظاهر ترمیم را به طور محسوس روشن‌تر یا خاکستری‌تر کند.',
          en: 'Value dominates clinical shade perception; altering translucent enamel thickness by even 0.2–0.3 mm noticeably shifts final brightness toward gray or opaque white.',
        },
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های کلاس III، کلاس IV و اصلاح زیبایی', en: '2. Class III, Class IV & Esthetic Repair Indications' },
        body: {
          fa: 'کامپوزیت قدامی درمان خط اول با حداقل تهاجم برای بازگرداندن کانتور پروگزیمال، شکستگی‌های کرونالی و اصلاح فرم زیبایی بدون تراش کامل دندان است.',
          en: 'Direct anterior composite serves as the minimally invasive treatment of choice for interproximal caries, coronal trauma fractures, and conservative esthetic reshaping.',
        },
        bullets: [
          {
            fa: 'حفرات کلاس III با دسترسی لینگوال/پالاتال (حفظ دیواره مینایی لبی سالم در صورت امکان) یا دسترسی لبی در ضایعات نمایان.',
            en: 'Class III interproximal lesions via lingual/palatal approach (preserving intact facial enamel when feasible) or facial approach when cavitated.',
          },
          {
            fa: 'شکستگی‌های لبه انسیزال (کلاس IV) و بستن دیاستم با ایجاد پروفیل خروج تدریجی از شیار لثوی تا ناحیه کانتکت.',
            en: 'Class IV incisal fractures and diastema closure requiring smooth cervical emergence profiles to avoid black triangles.',
          },
          {
            fa: 'تعمیر موضعی لب‌پریدگی لبه یا حاشیه لکه‌دار در کامپوزیت قدامی موجود پس از زبرسازی مکانیکی و سیلان‌زنی (Hickel et al.).',
            en: 'Localized repair of anterior composite edge chipping or marginal staining using mechanical roughening, silane, and adhesive (Hickel et al.).',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair'],
      },
      {
        id: 'rest-anterior-composite-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها و کنتراندیکاسیون‌های زیبایی و مکانیکی', en: '3. Esthetic & Functional Contraindications' },
        body: {
          fa: 'در برخی سناریوهای تغییر رنگ داخلی شدید یا نیروهای برشی لبه انسیزال، ترمیم مستقیم با چالش ثبات طولانی‌مدت یا پوشش رنگی مواجه است.',
          en: 'Certain severe intrinsic discolorations and high shear occlusal loads limit the predictability of direct composite layering.',
        },
        bullets: [
          {
            fa: 'ایجاد تغییر شکل یا سایش سریع در بیمار دارای براکسیزم فعال یا تماس شدید لبه-به-لبه بدون محافظ.',
            en: 'Rapid edge chipping or wear in patients with unaddressed edge-to-edge bruxism.',
          },
          {
            fa: 'تغییر رنگ شدید ناشی از تتراسایکلین یا فلوروزیس عمیق در صورتی که ضخامت محافظه‌کارانه کامپوزیت قادر به پوشاندن زمینه تیره نباشد.',
            en: 'Deep dark intrinsic staining where conservative composite thickness cannot mask underlying low value without over-bulking.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، نقشه رنگ و بازگشت هیدراتاسیون', en: '4. Patient Assessment, Shade Mapping & Rehydration Timing' },
        body: {
          fa: 'نقشه رنگ باید پیش از دهیدراتاسیون، در آغاز ویزیت و طی چند ثانیه نگاه کوتاه (جلوگیری از خستگی چشمی) در سه ناحیه سرویکال، میانی و انسیزال ثبت شود.',
          en: 'Perform quick multi-zone shade mapping (cervical, body, incisal) in brief glances at the beginning of the appointment while the tooth remains fully hydrated.',
        },
        bullets: [
          {
            fa: 'ثبت شفافیت لبه انسیزال، وجود لکه‌های سفید هیپوکلسیفیه یا هاله کهربایی و بافت سطحی عمودی/افقی دندان مجاور.',
            en: 'Note incisal translucency pattern, white hypocalcified characterizations, incisal halo, and surface perikymata/macro-anatomy of the contralateral tooth.',
          },
          {
            fa: 'توجیه بیمار که دندان‌های مجاور زیر رابردم موقتاً سفیدتر به نظر می‌رسند و قضاوت نهایی رنگ باید ۴۸ ساعت بعد انجام شود.',
            en: 'Reassure patient before dismissal that adjacent dehydrated teeth appear transiently brighter; judge final shade blend at 24–48 hours.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی اندکس سیلیکونی، مایلار و لایت کیور', en: '5. Silicone Putty Index, Mylar & Light-Curing Preparation' },
        body: {
          fa: 'اندکس پالاتال سیلیکونی دقیق، کنترل موقعیت لبه انسیزال و پروفیل پالاتال را پیش از تراش تثبیت می‌کند و نیاز به اصلاح وسیع پالاتال حین تنظیم اکلوژن را به شدت کاهش می‌دهد.',
          en: 'A rigid palatal silicone index locks in incisal edge length and palatal guidance anatomy prior to layering, minimizing subtractive adjustment later.',
        },
        bullets: [
          {
            fa: 'برش لبه لبی اندکس دقیقاً در مرز پالاتال لبه انسیزال تا دید مستقیم به محل نشستن پوسته مینای پالاتال فراهم شود.',
            en: 'Trim facial margin of the putty index cleanly at the incisal edge line so palatal enamel adaptation stays clearly visible.',
          },
          {
            fa: 'استفاده از نوار تفلون (PTFE) یا مایلار برای محافظت مینای مجاور هنگام اسید اچ و ادهزیو تا بین دو دندان به هم نچسبند.',
            en: 'Isolate adjacent teeth with PTFE tape or Mylar matrix strips during etching and bonding to prevent interproximal resin bridging.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'price-2015-lcu'],
      },
      {
        id: 'rest-anterior-composite-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. تراش بیول، لایه‌گذاری عاج/مینا و کیور زیر ژل گلیسیرین', en: '6. Facial Beveling, Stratification & Glycerin Final Cure' },
        body: {
          fa: 'ترکیب بیول نامنظم (Scalloped Bevel) در مینای لبی، اندکس پالاتال، لایه‌گذاری عاج با ماملون‌ها، لایه نازک مینای نهایی و حذف لایه مهار اکسیژن با گلیسیرین، زیبایی و مقاومت لبه‌ای کلاس IV را تضمین می‌کند.',
          en: 'Combining a scalloped facial enamel bevel, palatal silicone shell, mamelon-sculpted dentin core, thin enamel veneer, and glycerin-gel curing delivers seamless optical blending and durable margins.',
        },
        bullets: [
          {
            fa: 'تراش بیول طولانی و نامنظم (معمولاً ۴۵ تا ۷۵ درجه با لبه‌های موج‌دار) روی مینای لبی برای افزایش سطح منشورهای بریده‌شده و محو تدریجی تغییر رنگ؛ حاشیه پالاتال در ناحیه فشار اکلوژن معمولاً به صورت لب‌به‌لب (Butt-joint) حفظ می‌شود.',
            en: 'Prepare a scalloped facial enamel bevel to expose prism ends and optically feather the margin; keep palatal load-bearing margins butt-jointed rather than thin feather-edges.',
          },
          {
            fa: 'اجرای اچ و باندینگ مطابق IFU، سپس قرار دادن لایه بسیار نازک (~۰.۳–۰.۵ میلی‌متر) کامپوزیت مینایی روی اندکس پالاتال، نشاندن در دهان و کیورینگ برای تشکیل دیواره پالاتال.',
            en: 'Complete etch/bonding per IFU, adapt an ultra-thin (~0.3–0.5 mm) translucent enamel shell onto the palatal index, seat intraorally, and cure.',
          },
          {
            fa: 'ساخت دیواره پروگزیمال با تکنیک Pull-through نوار مایلار؛ سپس لایه‌گذاری کامپوزیت بادی/عاجی اپک با شکل‌دهی ۳ ماملون (توقف پیش از رسیدن به لبه انسیزال برای جای هاله و ترنسلوسنسی).',
            en: 'Form proximal contours via Mylar pull-through; sculpt opaque dentin/body mamelons stopping slightly short of the incisal edge to preserve incisal translucency/halo.',
          },
          {
            fa: 'اعمال لایه نهایی مینای لبی و هموارسازی با براش ظریف؛ سپس پوشاندن سطح با ژل گلیسیرین محلول در آب و لایت کیور نهایی جهت پلیمریزه شدن کامل لایه مهارشده با اکسیژن.',
            en: 'Apply final facial enamel layer smoothed with a brush, coat restoration with water-soluble glycerin gel, and perform a final light-cure to eliminate the oxygen-inhibited layer.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-anterior-composite-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت خطوط زاویه، بافت و گاید قدامی', en: '7. Line Angles, Surface Texture & Anterior Guidance QC' },
        body: {
          fa: 'تقارن نوری دو دندان قدامی بیش از آنکه به سایز کلی وابسته باشد، به موقعیت خطوط زاویه انتقالی (Line angles) و بازتاب نور (Primary & secondary anatomy) وابسته است.',
          en: 'Perceived symmetry between anterior teeth relies heavily on matching transitional line angles and light-reflection zones rather than width measurements alone.',
        },
        bullets: [
          {
            fa: 'بررسی تطابق خطوط زاویه مزیوفیشال و دیستوفیشال با دندان قرینه و حفظ آمبراژور انسیزال طبیعی.',
            en: 'Confirm symmetric mesiofacial/distofacial line angles and natural incisal embrasures compared with the contralateral tooth.',
          },
          {
            fa: 'تنظیم ملایم تماس‌های استاتیک و حرکت نرم پروتروزیو/لترال بدون قفل شدن یا فشار تک‌نقطه‌ای روی ترمیم.',
            en: 'Verify smooth protrusive and lateral guidance with zero isolated focal prematurities on the restored incisal edge.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج در ترمیم‌های قدامی', en: '8. Common Anterior Composite Errors' },
        body: {
          fa: 'خطاهای هندسی در بیول، ضخامت بیش‌ازحد لایه مینا و پرداخت با دیسک‌های زبر، علت اصلی مصنوعی دیده شدن ترمیم‌های کلاس IV هستند.',
          en: 'Improper beveling, excessive translucent enamel thickness, and aggressive disc polishing cause the majority of unesthetic Class IV outcomes.',
        },
        bullets: [
          {
            fa: 'ظاهر خاکستری و کم‌نور (Low value) در اثر ضخامت زیاد کامپوزیت مینایی ترنسلوسنت بدون پشتوانه عاجی اپک.',
            en: 'Grayish, low-value incisal restoration caused by an overly thick translucent enamel shell lacking dentin opacity.',
          },
          {
            fa: 'حذف خطوط زاویه و ایجاد سطح صاف تخت در اثر فشار زیاد دیسک‌های ساینده زبر در جهت عمودی.',
            en: 'Flattening labial emergence and erasing natural line angles via aggressive coarse disc polishing.',
          },
          {
            fa: 'برجسته ماندن خط اتصال کامپوزیت به دلیل حذف بیول لبی یا پوشاندن ناقص خط شکست.',
            en: 'Visible composite-enamel demarcation line due to omitting a scalloped facial bevel.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی تغییر ارزش نوری، خط مرزی و لبه شکننده', en: '9. Troubleshooting Low Value, Margin Lines & Edge Chipping' },
        body: {
          fa: 'نقص‌های اپتیکی یا لب‌پریدگی‌های کوچک در دندان‌های قدامی را می‌توان اغلب با لایه‌برداری محافظه‌کارانه لبی (Cut-back) به جای تخریب کل ترمیم اصلاح کرد.',
          en: 'Optical mismatches and minor incisal flaws can usually be corrected via conservative facial cut-back rather than removing the entire palatal/dentin foundation.',
        },
        bullets: [
          {
            fa: 'نمای خاکستری یا عبور نور زیاد از خط شکست: کاهش سطحی حدود ۰.۴ تا ۰.۵ میلی‌متر از نمای لبی، افزودن لایه نازک بادی/دنتین اپک بر خط شکست و بازپوشانی با لایه نازک‌تر مینا.',
            en: 'Grayish translucency or visible fracture line: conservatively cut back facial ~0.4–0.5 mm, place thin opaque dentin/body mask across the junction, and re-veneer thinly with enamel shade.',
          },
          {
            fa: 'عدم تطابق رنگی خفیف بلافاصله پس از کار: پیش از هر تراشی، دندان را تا ۲۴–۴۸ ساعت برای هیدراتاسیون کامل مجدد بررسی کنید.',
            en: 'Mild immediate shade mismatch: allow 24–48 hours for natural tooth rehydration before deciding on any revision.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair'],
      },
      {
        id: 'rest-anterior-composite-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بافت لثه، چشم و دندان مجاور', en: '10. Gingival, Adjacent-Tooth & Ocular Safety' },
        body: {
          fa: 'حین برش بیول، کار با نوارهای مایلار/ساینده در آمبراژور لثه‌ای و کیورینگ از فواصل نزدیک قدامی، حفاظت از پاپیلا و چشم اهمیت بالایی دارد.',
          en: 'Close-range anterior light curing, rotary beveling, and interproximal finishing near delicate anterior papillae require disciplined soft-tissue and ocular protection.',
        },
        bullets: [
          {
            fa: 'پرهیز از ایجاد اورکانتور سرویکال (Over-contouring) یا زبری زیرلثه‌ای نوار مایلار که موجب التهاب مزمن و خونریزی پاپیلا می‌شود.',
            en: 'Avoid cervical resin flash or sharp over-contouring beneath the gingival margin to preserve papillary health and clean flossing.',
          },
          {
            fa: 'استفاده از عینک محافظ نور آبی برای بیمار و تیم (فاصله بسیار کوتاه کیور قدامی شدت تابش بازتابی به چشم را افزایش می‌دهد).',
            en: 'Enforce blue-light eye shields for patient and clinicians, especially given close facial curing angles.',
          },
        ],
        sourceIds: ['price-2015-lcu', 'sturdevant-operative'],
      },
      {
        id: 'rest-anterior-composite-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی نقشه رنگ و توصیه‌های مراقبتی بیمار', en: '11. Shade Recipe Documentation & Patient Maintenance' },
        body: {
          fa: 'ثبت کامل ترکیب لایه‌های رنگی استفاده شده، کار تعمیر و پیگیری آینده را دقیقاً تکرارپذیر می‌کند.',
          en: 'Recording the exact multi-shade recipe ensures predictable future repairs or adjacent esthetic matching.',
        },
        bullets: [
          {
            fa: 'ثبت شیدهای دقیق دنتین/بادی/مینا/افکت، برند کامپوزیت، نوع بیول، استفاده از گلیسیرین و تایید حرکات پروتروزیو.',
            en: 'Chart exact dentin/body/enamel/tint shades, composite brand, bevel design, glycerin cure, and protrusive clearance.',
          },
          {
            fa: 'آموزش بیمار برای پرهیز از عاداتی مانند گاز زدن اجسام سخت (ناخن، خودکار، پوست تخمه) با لبه انسیزال بازسازی‌شده.',
            en: 'Counsel patient against biting hard objects (pens, fingernails, seeds) with restored incisal edges.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-ant-sec-1',
        title: {
          fa: 'بخش ۱: نقشه رنگ، اکلوژن و اندکس پالاتال',
          en: 'Section 1: Shade Mapping, Occlusion & Palatal Index Prep',
        },
        items: [
          {
            id: 'rest-ant-p1',
            text: {
              fa: 'تعیین نقشه رنگ سه‌ناحیه‌ای (سرویکال، بادی، هاله انسیزال) روی دندان مرطوب پیش از رابردم',
              en: 'Perform cervical, body, and incisal shade mapping on hydrated tooth before rubber dam dehydration',
            },
            materialRef: 'mat-nanohybrid-comp',
            critical: true,
          },
          {
            id: 'rest-ant-p2',
            text: {
              fa: 'بررسی گاید پروتروزیو/کانینی و تهیه اندکس سیلیکونی پالاتال (در کلاس IV)',
              en: 'Assess protrusive/canine guidance and fabricate rigid palatal silicone index (for Class IV)',
            },
          },
          {
            id: 'rest-ant-p3',
            text: {
              fa: 'نصب رابردم و امتحان نشست کامل اندکس پالاتال بدون تداخل شیت یا کلمپ',
              en: 'Place rubber dam and confirm passive seating of palatal silicone index without dam interference',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
          },
        ],
      },
      {
        id: 'rest-ant-sec-2',
        title: {
          fa: 'بخش ۲: بیول مینا، حفاظت مجاور و باندینگ',
          en: 'Section 2: Enamel Bevel, Adjacent Shielding & Bonding',
        },
        items: [
          {
            id: 'rest-ant-s1',
            text: {
              fa: 'تراش بیول موج‌دار (Scalloped) روی مینای لبی و حفظ حاشیه پالاتال به صورت لب‌به‌لب',
              en: 'Prepare scalloped facial enamel bevel while keeping load-bearing palatal margin butt-jointed',
            },
          },
          {
            id: 'rest-ant-s2',
            text: {
              fa: 'حفاظت دندان مجاور با تفلون/مایلار و انجام اچ و باندینگ رنگ‌ثابت مطابق IFU',
              en: 'Shield adjacent tooth with PTFE/Mylar and complete etch and adhesive protocol per IFU',
            },
            materialRef: 'mat-universal-adhesive',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-ant-sec-3',
        title: {
          fa: 'بخش ۳: لایه‌گذاری چندرنگی و کیور زیر ژل گلیسیرین',
          en: 'Section 3: Polychromatic Stratification & Glycerin Final Cure',
        },
        items: [
          {
            id: 'rest-ant-s3',
            text: {
              fa: 'تشکیل پوسته نازک مینای پالاتال روی اندکس سیلیکونی و ساخت دیواره پروگزیمال با نوار مایلار',
              en: 'Form thin palatal enamel shell on silicone index and build proximal contours with Mylar pull-through',
            },
            materialRef: 'mat-nanohybrid-comp',
          },
          {
            id: 'rest-ant-s4',
            text: {
              fa: 'لایه‌گذاری هسته عاجی اپک/بادی با ماملون‌ها و پوشاندن با لایه نازک مینای لبی محوشده با براش',
              en: 'Layer opaque dentin/body mamelons, then blend final thin facial enamel layer with modeling brush',
            },
            instrumentRef: 'inst-composite-instrument',
          },
          {
            id: 'rest-ant-s5',
            text: {
              fa: 'اعمال ژل گلیسیرین روی کل سطوح و اجرای کیور نهایی جهت حذف لایه مهار اکسیژن',
              en: 'Coat margins with water-soluble glycerin gel and light-cure to polymerize the oxygen-inhibited layer',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-ant-sec-4',
        title: {
          fa: 'بخش ۴: خطوط زاویه، پالیش و مستندسازی نقشه رنگ',
          en: 'Section 4: Line Angles, Anterior Guidance & Documentation',
        },
        items: [
          {
            id: 'rest-ant-qc1',
            text: {
              fa: 'ایجاد تقارن خطوط زاویه (Line angles)، بافت سطحی و پالیش آینه‌ای بدون محو کانتور لبی',
              en: 'Establish symmetric line angles, surface micro-texture, and high-gloss luster without flattening facial profile',
            },
          },
          {
            id: 'rest-ant-qc2',
            text: {
              fa: 'کنترل حرکت نرم پروتروزیو/لترال، عبور آزاد نخ دندان در پاپیلا و اطلاع‌رسانی بازبینی رنگ ۴۸ ساعته',
              en: 'Confirm smooth protrusive/lateral guidance, clean interproximal flossing, and explain 48-hour rehydration check',
            },
            critical: true,
          },
          {
            id: 'rest-ant-doc1',
            text: {
              fa: 'ثبت نقشه دقیق شیدها (دنتین، بادی، مینا، افکت)، برند کامپوزیت و تنظیم گاید قدامی در پرونده',
              en: 'Record multi-shade recipe (dentin/body/enamel/tints), composite brand, and anterior guidance check',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-ant-p1',
        text: {
          fa: 'تعیین نقشه رنگ نواحی سرویکال، میانی و هاله انسیزال پیش از خشک شدن دندان',
          en: 'Perform cervical, body, and incisal shade mapping before dehydration',
        },
        materialRef: 'mat-nanohybrid-comp',
        critical: true,
      },
      {
        id: 'rest-ant-p2',
        text: {
          fa: 'تراش بیول نامنظم در مینای لبی جهت محو خط اتصال کامپوزیت',
          en: 'Prepare a smooth scalloped facial enamel bevel to blend the restoration margin',
        },
      },
      {
        id: 'rest-ant-p3',
        text: {
          fa: 'امتحان اندکس پالاتال در دهان همراه با ایزولاسیون رابردم',
          en: 'Try in palatal silicone index cleanly after rubber dam placement',
        },
        instrumentRef: 'inst-rubber-dam-forceps',
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-ant-s1',
        text: {
          fa: 'محافظت از دندان مجاور با نوار تفلون/مایلار و انجام اچ، شستشو و باندینگ دقیق',
          en: 'Protect adjacent tooth with PTFE/Mylar strip, then complete etch and adhesive protocol per IFU',
        },
        materialRef: 'mat-universal-adhesive',
        critical: true,
      },
      {
        id: 'rest-ant-s2',
        text: {
          fa: 'شکل‌دهی دیواره نازک پالاتال با کامپوزیت مینایی روی اندکس سیلیکونی و کیورینگ',
          en: 'Form thin palatal enamel shell using enamel composite against the silicone index',
        },
        materialRef: 'mat-nanohybrid-comp',
      },
      {
        id: 'rest-ant-s3',
        text: {
          fa: 'لایه‌گذاری عاج اپک همراه با ماملون‌ها و افزودن لایه نهایی مینا و محو مارجین لبی با براش',
          en: 'Layer opaque dentin mamelons, then apply final facial enamel layer blended with fine brush',
        },
        instrumentRef: 'inst-composite-instrument',
      },
      {
        id: 'rest-ant-s4',
        text: {
          fa: 'تکمیل کیور از زیر ژل گلیسیرین، ایجاد تکسچر و خطوط زاویه (Line angles) و پالیش نهایی',
          en: 'Final cure through glycerin gel, establish primary/secondary anatomy and line angles, and high-gloss polish',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'انتقال بی‌نقص رنگ بدون خط مرزی واضح در نور مستقیم و غیرمستقیم و تقارن انعکاس خط زاویه‌ها.',
        en: 'Seamless color transition without visible demarcation line and symmetric facial line angles.',
      },
      {
        fa: 'فقدان تداخل در حرکات پروتروزیو و گاید قدامی.',
        en: 'Smooth anterior guidance without protrusive or lateral prematurities.',
      },
    ],
    troubleshooting: [
      {
        fa: 'کدر یا خاکستری دیده شدن لبه ترمیم در کلاس IV: لایه مینایی بیش از حد ضخیم بوده؛ کاهش جزئی سطح لبی و بازسازی با کامپوزیت بادی/دنتین.',
        en: 'Low value / grayish incisal appearance: enamel layer too thick; reduce facial veneer slightly and add body/dentin shade.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نقشه رنگ دقیق (شیدهای دنتین، بادی و مینا) برای تطبیق یا ترمیم‌های بعدی بیمار.',
        en: 'Record detailed shade recipe (dentin, body, enamel shades) in patient record.',
      },
    ],
    warnings: [
      {
        fa: 'پلیمریزاسیون ناکامل یا عدم تطابق طیف نور در شیدهای روشن می‌تواند باعث تغییر رنگ زودهنگام و لب‌پریدگی لبه ترمیم شود.',
        en: 'Incomplete curing or spectral mismatch on translucent/bleach shades leads to rapid marginal staining and edge chipping.',
      },
    ],
    safetyNotes: [
      {
        fa: 'از ایجاد بولک بیش‌ازحد در لبه لثه‌ای پرهیز کنید تا سلامت پاپیلا و تمیز کردن نخ دندان حفظ شود.',
        en: 'Avoid cervical over-contouring to preserve gingival health and flossability.',
      },
    ],
    commonMistakes: [
      {
        fa: 'ایجاد خط مرزی مشخص به دلیل عدم تراش بیول (Bevel) در مینای لبی.',
        en: 'Visible composite-tooth demarcation line caused by omitting a long facial enamel bevel.',
      },
      {
        fa: 'تخت شدن پروفیل لبی و از بین رفتن آناتومی خطوط زاویه حین پرداخت با دیسک زبر.',
        en: 'Flattening labial emergence profile and erasing line angles with coarse finishing discs.',
      },
    ],
    sourceIds: [
      'sturdevant-operative',
      'summitt-operative',
      'price-2015-lcu',
      'hickel-2013-repair',
      'manufacturer-ifu-unverified',
    ],
    tags: ['anterior', 'class iii', 'class iv', 'esthetic', 'قدامی'],
  }),

  // 4. Cavity Preparation, Caries Risk, Restorability & Selective Caries Removal
  buildGuide({
    id: 'rest-cavity-prep',
    specialtyId: 'restorative',
    subcategoryId: 'rest-cavity-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تشخیص، ارزیابی ریسک پوسیدگی، قابلیت نگهداری و تراش محافظه‌کارانه حفره',
      en: 'Caries Diagnosis, Restorability & Selective Cavity Preparation',
    },
    englishTerminology: 'Caries Risk, Restorability, Selective Removal & Adhesive Prep',
    summary: {
      fa: 'چارچوب جامع تشخیص فعالیت پوسیدگی، تست حیات پالپ و قابلیت ترمیم دندان، مقایسه طراحی حفره چسبنده در برابر مکانیکی/آمالگام، و اجرای اصول برداشت انتخابی عاج پوسیده (اجماع ICCC 2016 و راهنمای ADA 2023) در برابر معیارهای درمان پالپ زنده AAE 2021.',
      en: 'Diagnostic and operative protocol integrating caries risk and restorability triage, adhesive vs. amalgam cavity geometry, and selective carious tissue removal (ICCC 2016 / ADA 2023) balanced with AAE 2021 vital pulp exposure principles.',
    },
    description: {
      fa: 'آماده‌سازی کم‌تهاجمی حفره با محوریت حذف کامل پوسیدگی محیطی در پیوند مینایی-عاجی (DEJ) برای سیل باکتریایی و برداشت انتخابی بافت پوسیده در عمق نزدیک پالپ برای حفظ حیات پالپ.',
      en: 'Minimally invasive cavity preparation centering on complete peripheral DEJ caries clearance for a bacteria-tight seal and selective pulpal excavation to preserve pulp vitality.',
    },
    purpose: {
      fa: 'تعیین دقیق اندیکاسیون مداخله، جلوگیری از اکسپوز غیرضروری پالپ در ضایعات عمیق زنده، حفظ حداکثری ساختار سالم تاجی و فراهم‌سازی حاشیه قابل سیل چسبنده.',
      en: 'Verify restorative indication, prevent avoidable pulp exposure in deep vital lesions, preserve sound coronal dentin/enamel, and deliver a clean sealable cavity periphery.',
    },
    difficulty: 'basic',
    estimatedMinutes: 25,
    icon: 'Layers',
    indications: [
      {
        fa: 'ضایعات پوسیدگی حفره‌دار فعال یا پیش‌رونده که با روش‌های غیرتهاجمی (فلوراید، سیلانت، کنترل بهداشت) متوقف نمی‌شوند.',
        en: 'Active cavitated or progressing carious lesions that cannot be arrested through non-operative remineralization or sealing alone.',
      },
      {
        fa: 'پوسیدگی متوسط تا عمیق در دندان زنده بدون علائم پالپیت برگشت‌ناپذیر (اندیکاسیون برداشت انتخابی عاج پوسیده طبق ICCC 2016 و ADA 2023).',
        en: 'Moderate-to-deep vital carious lesions without irreversible pulpitis symptoms (indicated for selective caries removal per ICCC 2016 and ADA 2023).',
      },
      {
        fa: 'برداشت ترمیم‌های معیوب یا زیرکشیده‌شده جهت آماده‌سازی بستر جدید یا تعمیر موضعی.',
        en: 'Excavation beneath failing/undermined restorations prior to replacement or localized repair.',
      },
    ],
    contraindications: [
      {
        fa: 'علائم پالپیت برگشت‌ناپذیر علامت‌دار، درد خودبه‌خودی شبانه، سینوس‌تراکت، لقی شدید یا رادیولوسنسی پریاپیکال (نیازمند ارزیابی اندو یا VPT تخصصی پیش از ترمیم).',
        en: 'Spontaneous nocturnal pain, sinus tract, severe mobility, or periapical radiolucency (requiring endodontic or dedicated VPT assessment prior to restoration).',
      },
      {
        fa: 'دندان غیرقابل ترمیم به دلیل پوسیدگی زیرلثه‌ای گسترده فاقد Ferrule قابل بازسازی یا شکستگی عمودی ریشه تاییدشده.',
        en: 'Non-restorable tooth lacking feasible restorative ferrule or presenting confirmed vertical root fracture.',
      },
      {
        fa: 'ضایعات غیرحفره‌دار محدود به مینا یا بخش بیرونی عاج با امکان توقف غیرتهاجمی (تراش تهاجمی ممنوع است).',
        en: 'Non-cavitated incipient enamel/outer-dentin lesions amenable to remineralization or resin/sealant arrest (avoid unnecessary surgical drilling).',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی ریسک پوسیدگی فردی (ضایعات فعال متعدد، خشکی دهان، رژیم قندی، پلاک) و سطح همکاری برای پیگیری‌های دوره‌ای.',
        en: 'Stratify caries risk (active lesions, hyposalivation, fermentable carbohydrate frequency, biofilm index) and recall adherence.',
      },
      {
        fa: 'انجام آزمون‌های پایه حیات پالپ (سرما/EPT، ضربه، لمس پریاپیکال) و بررسی رادیوگرافی بایت‌وینگ پیش از بی‌حسی در تمام ضایعات عمیق.',
        en: 'Document baseline pulp sensibility (cold/EPT, percussion, palpation) and bitewing radiograph before anesthesia in all deep lesions.',
      },
      {
        fa: 'غربالگری سندرم دندان ترک‌خورده (تست بایت تک‌کاسپی با Tooth Slooth و ترانس‌ایلومینیشن نوری) در دندان‌های دارای درد تیز هنگام جویدن.',
        en: 'Screen for cracked tooth syndrome (cuspal bite testing and fiber-optic transillumination) when sharp chewing pain is reported.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ست معاینه (آینه، پروب UNC-15، پنس، سوند غیرفشاری برای لمس بافت بدون سوراخ کردن ضایعات غیرحفره‌دار)',
        en: 'Examination kit (mirror, UNC-15 probe, forceps, explorer for gentle tactile inspection without cavitating incipient lesions)',
      },
      {
        fa: 'توربین با پاشش آب هم‌مرکز و آنگل کم‌سرعت، فرزهای الماسی/کارباید کوچک',
        en: 'High-speed handpiece with centered water spray, slow-speed contra-angle, and small carbide/diamond burs',
      },
      {
        fa: 'اکسکاویتور قاشقی تیز، چاقوی مینایی (Hatchet) و گینگوال مارجین تریمر و ست رابردم',
        en: 'Sharp spoon excavators, enamel hatchet, gingival margin trimmer, and rubber dam kit',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-unc15', 'inst-rubber-dam-forceps'],
    materials: [
      {
        fa: 'نوار فلزی محافظ دندان مجاور، محلول سالین استریل و در صورت اکسپوز پالپ: هیپوکلریت ملایم/مواد بیوسرامیک (MTA/Biodentine) یا RMGI',
        en: 'Adjacent-tooth metal matrix guard, sterile saline, and hemostatic/VPT materials (bioceramic MTA/Biodentine, RMGI) ready if deep',
      },
    ],
    materialRefs: ['mat-rmgi', 'mat-mta', 'mat-naocl'],
    equipmentPreparation: [
      {
        fa: 'تست پاشش آب و هوای توربین در بیرون دهان برای حصول اطمینان از خنک‌کاری کافی پالپ در سرعت بالا.',
        en: 'Check centered high-speed water spray outside the mouth to guarantee adequate pulpal thermal cooling.',
      },
      {
        fa: 'نصب رابردم پیش از ورود به عاج عمیق نزدیک پالپ تا در صورت اکسپوز احتمالی، میدان کار از ابتدا عاری از باکتری‌های بزاق باشد (AAE 2021).',
        en: 'Place rubber dam prior to deep carious excavation so any inadvertent pulp exposure occurs strictly in an aseptic, saliva-free field (AAE 2021).',
      },
    ],
    contentSections: [
      {
        id: 'rest-cavity-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تحول از تراش مکانیکی به حفره‌سازی محافظه‌کارانه چسبنده', en: '1. Minimally Invasive Adhesive Cavity Design vs. Mechanical Retention' },
        body: {
          fa: 'اصول سنتی جی.وی. بلک (گسترش برای پیشگیری، فرم جعبه‌ای با دیواره‌های همگرا و دم‌چلچله‌ای برای گیر مکانیکی آمالگام) جای خود را به طراحی حفره چسبنده محدود به ضایعه داده است. در ترمیم‌های چسبنده، حفظ مینای سالم و عاج میان‌کاسپی مقاومت شکست دندان را حفظ می‌کند و گیر از پیوند میکرو-مکانیکی و شیمیایی ادهزیو به دست می‌آید.',
          en: 'Classical G.V. Black geometric extensions and mechanical undercuts required for amalgam have been replaced by lesion-centered adhesive preparations. Preserving sound marginal ridges and intercuspal dentin sustains fracture resistance, while micromechanical and chemical bonding replaces mechanical dovetails.',
        },
        clinicalNote: {
          fa: 'انتخاب بین طراحی چسبنده محافظه‌کارانه و فرم مکانیکی تنها زمانی به سمت فرم کلاسیک (کف صاف، دیواره همگرا و ضخامت حداقل برای فلز) می‌رود که قرار باشد آمالگام بدون باندینگ قرار داده شود.',
          en: 'Classical geometric retention (convergent walls, flat pulpal floor, sufficient bulk depth) remains necessary only when placing non-bonded amalgam restorations.',
        },
        sourceIds: ['sturdevant-operative', 'iccc-caries-removal-2016', 'ada-restorative-caries-2023'],
      },
      {
        id: 'rest-cavity-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. تشخیص فعالیت ضایعه و معیارهای مداخله تراشی', en: '2. Lesion Activity Diagnosis & Operative Intervention Criteria' },
        body: {
          fa: 'تمامی لکه‌های رنگی مینا یا شیارهای قهوه‌ای نیازمند فرز نیستند. تصمیم‌گیری بین کنترل غیرتهاجمی و تراش بر پایه حفره‌دار شدن سطح، تمیزپذیری ضایعه توسط بیمار و پیشرفت رادیوگرافیک است.',
          en: 'Not every stained pit or demineralized white spot warrants rotary excavation. Operative preparation is reserved for cavitated, non-cleansable, or radiographically progressing dentinal lesions.',
        },
        bullets: [
          {
            fa: 'ضایعه فعال: سطح کدر، گچی-زبر (در مینا) یا عاج نرم و مرطوب؛ اگر حفره‌دار و غیرقابل کنترل با بهداشت/فیشورسیلانت باشد، نیازمند تراش محدود است.',
            en: 'Active caries: chalky/rough enamel or soft wet dentin; operative prep is indicated once cavitated and non-cleansable.',
          },
          {
            fa: 'ضایعه متوقف‌شده (Arrested): سطح تیره، براق و سخت در لمس غیرتهاجمی؛ در غیاب نقص زیبایی یا عملکرد، نیاز به تراش ندارد.',
            en: 'Arrested caries: dark, glossy, hard surface on gentle visual-tactile check; monitor without drilling unless functionally/esthetically compromised.',
          },
        ],
        sourceIds: ['iccc-caries-removal-2016', 'ada-restorative-caries-2023', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و مرز ارزیابی قابلیت ترمیم', en: '3. Contraindications & Restorability Boundaries' },
        body: {
          fa: 'پیش از حذف بافت دندانی بیشتر، دندانپزشک باید بررسی کند آیا دندان باقیمانده ساختار کافی برای تحمل ترمیم یا بازسازی پروتزی دارد و آیا پالپ هنوز در وضعیت قابل برگشت است.',
          en: 'Before sacrificing further tooth structure, confirm both biological pulp reversibility and structural restorability of the remaining crown and root.',
        },
        bullets: [
          {
            fa: 'تغییرات التهابی غیرقابل برگشت پالپ یا نکروز که برداشت انتخابی پوسیدگی به تنهایی درمان قطعی آن نیست.',
            en: 'Irreversible pulpitis or pulpal necrosis, where selective caries excavation alone is insufficient.',
          },
          {
            fa: 'کاهش شدید ارتفاع دیواره محوری تا زیر لثه و استخوان که امکان ایزولاسیون یا ایجاد Ferrule پس از حذف پوسیدگی وجود ندارد.',
            en: 'Subcrestal caries destruction leaving insufficient axial wall height for isolation or prosthetic ferrule.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'aae-vpt-2021'],
      },
      {
        id: 'rest-cavity-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار: ریسک پوسیدگی، ترک و تست پالپ', en: '4. Patient Triage: Caries Risk, Cracks & Pulp Status' },
        body: {
          fa: 'بافت پوسیده در تصویر بایت‌وینگ همواره از عمق واقعی میکروبی و دمینرالیزاسیون کمتر دیده می‌شود؛ بنابراین ثبت وضعیت پالپ پیش از شروع کار و اطلاع‌رسانی احتمال اکسپوز به بیمار ضروری است.',
          en: 'Bitewing radiographs consistently underestimate histological caries depth; baseline pulp testing and pre-op informed discussion of potential pulp proximity are essential.',
        },
        bullets: [
          {
            fa: 'ثبت تست سرما، ضربه و لمس پری‌اپیکال پیش از بی‌حسی در حفرات نزدیک به شاخ پالپ.',
            en: 'Record cold sensibility, percussion, and periapical palpation before local anesthesia in deep lesions.',
          },
          {
            fa: 'استفاده از ترانس‌ایلومینیشن نوری و تست گاز تک‌کاسپی برای کشف خطوط ترک پنهان پیش از برداشت ترمیم قدیمی.',
            en: 'Use fiber-optic transillumination and single-cusp bite testing to identify hairline cracks before removing failing restorations.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'white-pharoah-rad'],
      },
      {
        id: 'rest-cavity-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ابزار چرخشی، دستی و ایزولاسیون پیش از عمق', en: '5. Rotary/Hand Armamentarium & Pre-Excavation Isolation' },
        body: {
          fa: 'کنترل سرعت، خنک‌کاری آبی و تیزی اکسکاویتورهای قاشقی تعیین‌کننده دقت لمسی روی بافت عاج و جلوگیری از اکسپوز مکانیکی پالپ است.',
          en: 'Handpiece coolant integrity, slow-speed tactile control, and sharp spoon excavators govern excavation precision and pulp protection.',
        },
        bullets: [
          {
            fa: 'استفاده از فرزهای کوچک (#330 یا الماسی روند کوچک) برای دسترسی اولیه و حفظ مینای سالم محیطی.',
            en: 'Use miniature high-speed burs for initial entry to avoid unnecessary widening of sound enamel walls.',
          },
          {
            fa: 'حفاظت از دندان مجاور حین باز کردن باکس پروگزیمال با نوار فلزی ضخیم و وج چوبی.',
            en: 'Place a metal protective matrix/wedge guard on the adjacent tooth before dropping an interproximal box.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'aae-vpt-2021'],
      },
      {
        id: 'rest-cavity-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. پروتکل برداشت انتخابی عاج پوسیده (ICCC 2016 / ADA 2023) در برابر اکسپوز پالپ (AAE 2021)', en: '6. Selective Caries Removal (ICCC/ADA) vs. Pulp Exposure Management (AAE)' },
        body: {
          fa: 'اجماع بین‌المللی پوسیدگی (ICCC 2016) و راهنمای بالینی ADA (۲۰۲۳) برداشت غیرانتخابی تا عاج سخت روی دیواره پالپال را در ضایعات عمیق منسوخ می‌دانند و «برداشت انتخابی» را برای حفظ حیات پالپ اولویت می‌دهند. در عین حال، بیانیه AAE (۲۰۲۱) تاکید دارد که اگر پالپ اکسپوز شود یا درمان VPT مد نظر باشد، باید پوسیدگی پیرامون محل اکسپوز تحت رابردم پاک شده و هموستاز مستقیم بافت پالپ ارزیابی گردد.',
          en: 'Both the 2016 ICCC consensus and the 2023 ADA restorative guideline discourage non-selective excavation to hard dentin over deep pulps, prioritizing selective caries removal to prevent pulp exposure. Complementarily, the 2021 AAE Vital Pulp Therapy statement notes that when VPT/exposure management is indicated, peripheral and exposure-site caries must be excavated under rubber dam to inspect pulpal bleeding and hemostasis directly.',
        },
        bullets: [
          {
            fa: 'گام ۱ (پاکسازی کامل محیطی): تمام پوسیدگی در محدوده پیوند مینایی-عاجی (DEJ) و دیواره‌های جانبی تا عاج کاملاً سخت و تمیز با فرز روند کم‌سرعت و اکسکاویتور برداشته می‌شود تا سیل باکتریایی بدون نشت تضمین گردد.',
            en: 'Step 1 (Clean Peripheral DEJ): Excavate completely to hard, sound dentin along the entire peripheral DEJ and lateral walls to guarantee a bacteria-tight adhesive seal.',
          },
          {
            fa: 'گام ۲ (برداشت انتخابی در عمق): در ضایعات متوسط، برداشت تا عاج سفت/چرمی (Firm/Leathery)؛ در ضایعات بسیار عمیق نزدیک پالپ (بدون علائم برگشت‌ناپذیر)، برداشت انتخابی تا عاج نرم/چرمی روی کف پالپال (Selective Removal to Soft Dentin) و پرهیز از اکسپوز؛ روش دو مرحله‌ای (Stepwise با بازگشایی ۶–۱۲ ماه بعد) تنها در موارد منتخب به کار می‌رود و ADA 2023 برداشت انتخابی تک‌جلسه‌ای را اولویت می‌دهد.',
            en: 'Step 2 (Selective Pulpal Removal): Remove to firm dentin in moderate lesions, or leave a localized layer of soft/leathery dentin directly over the pulp horn in deep asymptomatic lesions (ADA 2023 prioritizes single-visit selective removal over stepwise 6–12 month re-entry).',
          },
          {
            fa: 'گام ۳ (اکسپوز پالپ در میدان استریل): در صورت اکسپوز پالپ، رابردم الزامی است؛ بقایای پوسیده اطراف محل اکسپوز را کامل پاک کنید، با سالین یا هیپوکلریت کنترل‌شده هموستاز بگیرید و در صورت توقف خونریزی، از سیمان سیلیکات کلسیم (MTA/Biodentine) و سیل فوری تاجی استفاده کنید (AAE 2021).',
            en: 'Step 3 (If Pulp Exposure Occurs): Under rubber dam, clear residual caries around the exposure, assess hemostasis with saline/controlled NaOCl, and seal controllable exposures with calcium silicate cement and immediate coronal restoration (AAE 2021).',
          },
          {
            fa: 'گام ۴ (پرداخت لبه حفره): حذف منشورهای مینایی بدون ساپورت در باکس جینجیوال و گرد کردن زوایای تیز خطی داخلی برای کاهش تمرکز تنش پلیمریزاسیون.',
            en: 'Step 4 (Margin Refinement): Remove unsupported gingival enamel rods and round sharp internal line angles to minimize shrinkage stress concentration.',
          },
        ],
        sourceIds: ['iccc-caries-removal-2016', 'ada-restorative-caries-2023', 'aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت DEJ، دیواره‌ها و حاشیه‌ها', en: '7. DEJ Clearance & Cavity Wall Quality Control' },
        body: {
          fa: 'معیار موفقیت برداشت انتخابی، «بافت سخت در ۱۰۰٪ حاشیه محیطی DEJ» است؛ باقی‌ماندن عاج نرم در پیرامون حفره شکست قطعی سیل و پیشرفت پوسیدگی را در پی دارد.',
          en: 'Selective caries removal succeeds only when 100% of the peripheral DEJ is hard and caries-free; leaving soft carious dentin at cavity margins guarantees microleakage and lesion progression.',
        },
        bullets: [
          {
            fa: 'لمس تمام پیرامون DEJ با نوک سوند و تایید سفتی و پاکیزگی عاج محیطی.',
            en: 'Verify crisp hard dentin along the full 360-degree DEJ perimeter on tactile inspection.',
          },
          {
            fa: 'تایید دیداری سلامت مینای دندان مجاور و نبود پله یا مینای خردشده در کف باکس جینجیوال.',
            en: 'Inspect adjacent proximal tooth for intact enamel and verify smooth, supported cavosurface margins.',
          },
        ],
        sourceIds: ['iccc-caries-removal-2016', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع تراش و برداشت پوسیدگی', en: '8. Common Cavity Preparation Errors' },
        body: {
          fa: 'تراش بیش‌ازحد در عمق بدون بررسی DEJ و کار خشک بدون کولانت از اصلی‌ترین عوامل اکسپوزهای قابل پیشگیری پالپ هستند.',
          en: 'Aggressive central excavation to "snow-white" hard dentin over deep pulps and inadequate water cooling are leading causes of iatrogenic pulp trauma.',
        },
        bullets: [
          {
            fa: 'ادامه برداشت تهاجمی عاج چرمی تغییررنگ‌یافته روی شاخ پالپ که به اکسپوز غیرضروری پالپ منتهی می‌شود (ICCC 2016).',
            en: 'Excavating discolored firm/leathery dentin over the pulp horn until iatrogenic exposure occurs (ICCC 2016).',
          },
          {
            fa: 'تمیز کردن عمق پیش از محیط، یا رها کردن پوسیدگی نرم در زیر لبه مینای DEJ.',
            en: 'Excavating the deep pulpal floor first or leaving residual soft caries hidden beneath overhanging peripheral enamel.',
          },
          {
            fa: 'تراش ناخواسته سطح پروگزیمال دندان مجاور به دلیل عدم استفاده از گارد فلزی.',
            en: 'Iatrogenic nicking of adjacent proximal enamel by omitting a protective metal matrix guard.',
          },
        ],
        sourceIds: ['iccc-caries-removal-2016', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی اکسپوز پالپ و کشف ترک یا ضعف دیواره حین تراش', en: '9. Troubleshooting Unexpected Pulp Exposure & Intra-Op Cracks' },
        body: {
          fa: 'کشف حین‌عمل اکسپوز پالپ یا خط ترک پایه کاسپ نیازمند تصمیم فوری بر اساس شواهد به جای پنهان‌کاری زیر ترمیم ساده است.',
          en: 'Unexpected intraoperative pulp exposure or basal cusp cracks demand immediate evidence-based redirection rather than routine direct filling.',
        },
        bullets: [
          {
            fa: 'اکسپوز نقطه‌ای در میدان ایزوله با خونریزی قابل کنترل (توقف سریع با فشار پلت مرطوب/NaOCl ملایم): پالپ‌کپ مستقیم با بیوسرامیک (MTA/Biodentine) و سیل فوری تاجی (AAE 2021).',
            en: 'Pinpoint exposure with controllable hemostasis under rubber dam: direct pulp cap with hydraulic calcium silicate cement and immediate coronal seal (AAE 2021).',
          },
          {
            fa: 'خونریزی مقاوم یا پرخونی شدید بافت پالپ: نشانه التهاب پیشرفته؛ ارتقاء به پالپوتومی جزئی/کامل یا درمان ریشه پس از رضایت بیمار.',
            en: 'Uncontrolled hyperemic pulpal bleeding: indicates deeper pulpal inflammation; escalate to partial/full pulpotomy or NSRCT.',
          },
          {
            fa: 'مشاهده خط ترک در کف عاجی پایه کاسپ: کاهش ارتفاع کاسپ تضعیف‌شده و تبدیل طرح درمان به پوشش کاسپ مستقیم یا غیرمستقیم.',
            en: 'Crack line propagating beneath cusp base: re-evaluate restorability and adjust treatment plan toward cuspal coverage.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی حرارتی پالپ، آسپتیک و حفاظت دندان مجاور', en: '10. Thermal Pulp Safety, Asepsis & Adjacent Tooth Protection' },
        body: {
          fa: 'حرارت برشی بدون کولانت آبی، نفوذ باکتری‌های بزاق به داخل عاج عمیق و آسیب مکانیکی به دندان همسایه، خطرات اصلی مرحله تراش هستند.',
          en: 'Dry rotary frictional heat, salivary bacterial ingress during deep excavation, and adjacent-enamel iatrogenic trauma represent the core preparation hazards.',
        },
        bullets: [
          {
            fa: 'تراش خشک بدون پاشش آب با توربین مطلقاً ممنوع است و در چند ثانیه نکروز حرارتی پالپ ایجاد می‌کند.',
            en: 'Never cut dentin dry at high speed without continuous water spray; thermal pulpal necrosis occurs within seconds.',
          },
          {
            fa: 'در تمام حفرات عمیق مشکوک به نزدیکی پالپ، رابردم پیش از برداشت آخرین لایه عاج پوسیده نصب شود.',
            en: 'Ensure rubber dam isolation is in place before excavating deep pulpal-floor caries.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'rest-cavity-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی روش برداشت پوسیدگی و وضعیت پالپ', en: '11. Documenting Caries Excavation Strategy & Pulp Proximity' },
        body: {
          fa: 'ثبت دقیق روش برداشت پوسیدگی (کامل یا انتخابی)، وضعیت خونریزی یا عاج باقیمانده، برای تفسیر رادیوگرافی‌های آینده بسیار حیاتی است؛ زیرا عاج نرم/دمینرالیزه باقیمانده زیر ترمیم در گرافی به صورت نوار رادیولوسنت دیده می‌شود و نباید به اشتباه با پوسیدگی فعال ثانویه تشخیص داده شود.',
          en: 'Explicitly charting selective caries removal is vital for future clinicians: retained soft/demineralized dentin beneath a sealed restoration appears radiolucent on future bitewings and must not be misread as progressing recurrent caries.',
        },
        bullets: [
          {
            fa: 'ثبت ریسک پوسیدگی، نتایج تست حیات پایه، روش برداشت (Selective removal to soft/firm dentin vs. complete) و باقی‌ماندن عاج دمینرالیزه عمدی روی پالپ.',
            en: 'Record caries risk, baseline vitality tests, excavation strategy (selective removal to soft/firm dentin vs. complete), and intentional residual demineralized floor.',
          },
          {
            fa: 'در صورت اکسپوز پالپ: ثبت اندازه اکسپوز، مدت زمان کنترل خونریزی، ماده VPT و برنامه پیگیری تست حیات پالپ.',
            en: 'If pulp exposed: document exposure size, hemostasis time/method, biomaterial placed, and vitality recall schedule.',
          },
        ],
        sourceIds: ['iccc-caries-removal-2016', 'ada-restorative-caries-2023', 'aae-vpt-2021'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-cp-sec-1',
        title: {
          fa: 'بخش ۱: تشخیص، بایت‌وینگ و ارزیابی قابلیت ترمیم',
          en: 'Section 1: Diagnosis, Bitewing Review & Restorability Triage',
        },
        items: [
          {
            id: 'rest-cp-p1',
            text: {
              fa: 'بررسی فعالیت ضایعه، بایت‌وینگ، تست حیات پالپ و نبود علائم پالپیت برگشت‌ناپذیر یا شکستگی ریشه',
              en: 'Assess lesion activity, bitewing depth, baseline pulp vitality, and absence of irreversible pulpitis/VRF',
            },
            critical: true,
            sourceRef: 'iccc-caries-removal-2016',
          },
          {
            id: 'rest-cp-p2',
            text: {
              fa: 'تایید قابلیت ترمیم ساختار باقیمانده، تست ترک کاسپی و تعیین نیاز به طرح چسبنده یا پوشش کاسپی',
              en: 'Verify structural restorability, screen for cusp cracks, and confirm adhesive vs. cuspal-coverage design',
            },
          },
        ],
      },
      {
        id: 'rest-cp-sec-2',
        title: {
          fa: 'بخش ۲: ایزولاسیون، کولانت آبی و دسترسی محافظه‌کارانه',
          en: 'Section 2: Isolation, Water Coolant & Conservative Entry',
        },
        items: [
          {
            id: 'rest-cp-eq1',
            text: {
              fa: 'کنترل پاشش آب توربین پیش از کار، نصب رابردم (به‌ویژه در حفرات عمیق) و قرار دادن گارد فلزی دندان مجاور در کلاس II',
              en: 'Verify high-speed water coolant, place rubber dam for deep caries, and protect adjacent tooth with metal guard',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
            sourceRef: 'aae-vpt-2021',
          },
          {
            id: 'rest-cp-s1',
            text: {
              fa: 'باز کردن محافظه‌کارانه مینا با فرز کوچک همراه آب فراوان برای دید مستقیم به محدوده پوسیدگی',
              en: 'Gain conservative enamel access under copious water cooling to visualize caries extent directly',
            },
          },
        ],
      },
      {
        id: 'rest-cp-sec-3',
        title: {
          fa: 'بخش ۳: پاکسازی محیطی DEJ و برداشت انتخابی عمق',
          en: 'Section 3: Peripheral DEJ Clearance & Selective Deep Excavation',
        },
        items: [
          {
            id: 'rest-cp-s2',
            text: {
              fa: 'حذف ۱۰۰٪ بافت پوسیده در تمام پیرامون DEJ و دیواره‌های جانبی تا عاج سخت و تمیز با کم‌سرعت/اکسکاویتور',
              en: 'Excavate completely to hard sound dentin along the entire 360-degree peripheral DEJ and lateral walls',
            },
            critical: true,
            sourceRef: 'iccc-caries-removal-2016',
          },
          {
            id: 'rest-cp-s3',
            text: {
              fa: 'اجرای برداشت انتخابی (عاج سفت/چرمی در متوسط؛ عاج نرم روی پالپ در عمیق زنده) بدون اکسپوز غیرضروری پالپ',
              en: 'Perform selective removal (to firm dentin in moderate lesions; to soft/leathery dentin over deep vital pulp)',
            },
            critical: true,
            sourceRef: 'ada-restorative-caries-2023',
            educationalNote: {
              fa: 'در صورت بروز اکسپوز پالپ در میدان ایزوله، پوسیدگی اطراف اکسپوز را پاک کرده و هموستاز مستقیم را ارزیابی کنید (AAE 2021).',
              en: 'If pulp exposure occurs under rubber dam, clear peripheral exposure caries and verify hemostasis directly (AAE 2021).',
            },
          },
        ],
      },
      {
        id: 'rest-cp-sec-4',
        title: {
          fa: 'بخش ۴: پرداخت لبه، کنترل کیفیت و مستندسازی عمدی کف',
          en: 'Section 4: Margin Refinement, QC & Selective-Removal Charting',
        },
        items: [
          {
            id: 'rest-cp-s4',
            text: {
              fa: 'حذف منشورهای مینایی بدون ساپورت در کف جینجیوال، گرد کردن زوایای داخلی و کنترل سلامت دندان مجاور',
              en: 'Trim unsupported gingival enamel rods, round internal line angles, and confirm intact adjacent enamel',
            },
          },
          {
            id: 'rest-cp-qc1',
            text: {
              fa: 'تایید سفتی کامل محیط DEJ با سوند و ثبت دقیق «برداشت انتخابی عاج پوسیده» در پرونده برای رادیوگرافی‌های بعدی',
              en: 'Verify hard peripheral DEJ on explorer check and explicitly chart selective caries removal for future radiographic recall',
            },
            critical: true,
            sourceRef: 'iccc-caries-removal-2016',
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-cp-p1',
        text: {
          fa: 'بررسی رادیوگرافی بایت‌وینگ، ریسک پوسیدگی و تست زنده‌بودن پالپ پیش از شروع تراش در ضایعات عمیق',
          en: 'Evaluate bitewing radiograph, caries risk, and pulp vitality tests prior to deep excavation',
        },
        critical: true,
      },
      {
        id: 'rest-cp-p2',
        text: {
          fa: 'نصب رابردم در حفرات عمیق، کنترل پاشش آب توربین و حفاظت دندان مجاور با نوار فلزی',
          en: 'Place rubber dam for deep caries, verify water coolant spray, and protect adjacent enamel',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-cp-s1',
        text: {
          fa: 'باز کردن حفره با توربین و دسترسی دید مستقیم به محدوده پوسیدگی',
          en: 'Gain conservative enamel access under water cooling for direct lesion visualization',
        },
      },
      {
        id: 'rest-cp-s2',
        text: {
          fa: 'حذف کامل پوسیدگی در محدوده پیوند مینایی-عاجی (DEJ) با سرعت پایین و اکسکاویتور',
          en: 'Achieve clean, hard dentin along entire peripheral DEJ using slow-speed round bur and excavator',
        },
        critical: true,
      },
      {
        id: 'rest-cp-s3',
        text: {
          fa: 'اجرای برداشت انتخابی عاج پوسیده در دیواره پالپال عمیق برای پرهیز از اکسپوز پالپ (ICCC / ADA)',
          en: 'Perform selective caries removal over deep pulpal wall to avoid pulp exposure (ICCC / ADA)',
        },
        critical: true,
      },
      {
        id: 'rest-cp-s4',
        text: {
          fa: 'حذف منشورهای مینایی بدون ساپورت عاجی در باکس جینجیوال و گرد کردن زوایای تیز داخلی',
          en: 'Remove unsupported gingival enamel rods and round sharp internal line angles',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'سخت و تمیز بودن تمام حاشیه DEJ برای ایجاد سیل چسبنده قوی و بدون ریزنشت باکتریایی.',
        en: 'Perimeter DEJ feels completely hard on explorer examination for predictable bacteria-tight sealing.',
      },
    ],
    troubleshooting: [
      {
        fa: 'اکسپوز نقطه‌ای تصادفی پالپ در محیط ایزوله: کنترل خونریزی با سالین/هیپوکلریت ملایم و اجرای پوشش مستقیم پالپ (Direct pulp cap) با بیوسرامیک یا کلسیم هیدروکساید طبق معیارهای هموستاز AAE 2021.',
        en: 'Pinpoint mechanical pulp exposure under isolation: achieve hemostasis with saline/controlled NaOCl and perform direct pulp capping with bioceramic cement per AAE 2021.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت عمق حفره، روش حذف پوسیدگی (انتخابی تا عاج نرم/سفت یا کامل) و وضعیت پالپ در صورت نزدیکی یا اکسپوز برای جلوگیری از اشتباه تفسیری در رادیوگرافی‌های آینده.',
        en: 'Document cavity depth, selective vs. complete caries excavation, and any pulp proximity/exposure so retained demineralized dentin is not misread on future bitewings.',
      },
    ],
    warnings: [
      {
        fa: 'تراش خشک بدون آب با توربین می‌تواند در چند ثانیه باعث آسیب غیرقابل برگشت حرارتی به پالپ شود.',
        en: 'Dry high-speed cutting rapidly causes irreversible thermal pulpal necrosis.',
      },
    ],
    safetyNotes: [
      {
        fa: 'در حفرات عمیق نزدیک پالپ، پوسیدگی محیطی DEJ را ۱۰۰٪ بردارید اما روی دیواره پالپال از حذف تهاجمی عاج سفت‌شده یا نرم بپرهیزید.',
        en: 'Clear peripheral DEJ caries 100%, while using selective gentle excavation over deep pulpal floors.',
      },
    ],
    commonMistakes: [
      {
        fa: 'باقی گذاشتن منشورهای مینایی بدون ساپورت عاجی در حاشیه جینجیوال که باعث شکست مارجینال می‌شود.',
        en: 'Leaving unsupported enamel rods at gingival box margins.',
      },
      {
        fa: 'عدم محافظت دندان مجاور حین باز کردن باکس پروگزیمال که باعث تراش ناخواسته سطح همسایه می‌شود.',
        en: 'Iatrogenic nicking of adjacent proximal enamel during interproximal box entry.',
      },
    ],
    sourceIds: [
      'iccc-caries-removal-2016',
      'ada-restorative-caries-2023',
      'aae-vpt-2021',
      'sturdevant-operative',
      'summitt-operative',
      'white-pharoah-rad',
    ],
    tags: ['cavity prep', 'caries removal', 'selective removal', 'restorability', 'تراش حفره'],
  }),
];
