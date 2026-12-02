import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const GENERAL_GUIDES_PART2: ClinicalGuide[] = [
  // =========================================================================
  // 5. gen-instruments-guide (instrument) — MUST OMIT patientFactors & patientAssessment!
  // =========================================================================
  buildGuide({
    id: 'gen-instruments-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ابزارهای پایه معاینه و درمان در دندانپزشکی عمومی',
      en: 'General Dental Instruments Reference',
    },
    englishTerminology: 'Basic Diagnostic & Operative Instrument Cassette',
    description: {
      fa: 'مرجع طراحی، عملکرد بالینی، بازرسی سلامت فیزیکی و چرخه استریل‌سازی ابزارهای پایه کست تشخیصی و ترمیمی عمومی شامل آینه سطح قدامی، اکسپلوررهای #۲۳/ODU، پروب پریودنتال مدرج UNC-15، پنس پنبه‌گیر قفل‌دار و اکسکاویتور قاشقی.',
      en: 'Design, chairside ergonomics, mechanical inspection criteria, and CDC sterilization workflow for basic diagnostic cassette instruments: front-surface mirrors, #23/ODU explorers, graduated UNC-15 probes, locking college pliers, and spoon excavators.',
    },
    summary: {
      fa: 'کیفیت نوری آینه سطح اول، خوانایی خطوط میلی‌متری پروب، هم‌ترازی نوک پنس و تیزی متناسب اکسکاویتور پایه دقت تشخیصی و سرعت کار کنار یونیت هستند؛ ابزارهای پایه با مخاط و استخوان تماس یافته و باید پس از هر بیمار با اتوکلاو استریل شوند.',
      en: 'Crisp front-surface reflection, legible probe millimeter bands, flush locking pliers, and sharp excavators directly support diagnostic accuracy; all intraoral exam instruments require validated heat sterilization between patients.',
    },
    purpose: {
      fa: 'استانداردسازی چیدمان ست پایه معاینه، کنترل کیفیت پیش از بسته‌بندی و پیشگیری از آسیب مینایی یا شکست مکانیکی ابزار.',
      en: 'Standardize diagnostic tray staging, pre-packaging tip inspection, and safe tactile handling without enamel damage.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'Stethoscope',
    indications: [
      { fa: 'چیدمان استاندارد کست معاینه پایه برای تمام ویزیت‌های تشخیصی اولیه، پریودنتال، اورژانس، ترمیمی و پیگیری', en: 'Staging the basic examination cassette for all new-patient, periodontal, urgent, operative, and recall encounters' },
    ],
    contraindications: [
      { fa: 'استفاده از آینه دارای خراشیدگی شدید، پروب با خط‌کشی محوشده یا کج، اکسپلورر خم‌شده یا پوچ با اندیکاتور ناموفق ممنوع است', en: 'Do not deploy scratched mirrors, bent or faded millimeter probes, deformed explorers, or cassettes with failed chemical indicators' },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی سطح قدامی (Front-surface mirror) شماره ۴ یا ۵ با دسته رزوه‌دار محکم', en: '#4 or #5 front-surface mouth mirror with securely tightened stem threads' },
      { fa: 'سوند اکسپلورر (#23 Shepherd hook یا #11/12 ODU) و پروب پریودنتال مدرج (UNC-15)', en: '#23/ODU11-12 explorer & millimeter-graduated UNC-15 periodontal probe' },
      { fa: 'پنس پنبه‌گیر قفل‌دار (Locking college pliers) و اکسکاویتور قاشقی دو سر تیز', en: 'Locking college cotton pliers & sharp double-ended spoon excavator' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-unc15'],
    materials: [
      { fa: 'گاز استریل ۲×۲، پنبه‌رول، سرساکشن بزاق‌کش و پوچ/نوار اندیکاتور استریلیزاسیون', en: 'Sterile 2x2 gauze, cotton rolls, saliva ejector & chemical-indicator autoclave pouch' },
    ],
    equipmentPreparation: [
      { fa: 'بررسی تغییر رنگ اندیکاتور شیمیایی پوچ استریل، سلامت فیزیکی بسته‌بندی بدون پارگی یا رطوبت و سفت کردن سر آینه روی دسته پیش از کار', en: 'Verify passed pouch chemical indicator, intact dry packaging, and tight mirror-head threading prior to patient seating' },
    ],
    contentSections: [
      {
        id: 'gen-inst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار و نقش هر ابزار در سینی پایه معاینه', en: '1. Architecture & Roles of Basic Exam Cassette Tools' },
        body: {
          fa: 'سینی پایه معاینه از چهار ابزار محوری تشکیل می‌شود: آینه سطح قدامی (دید غیرمستقیم بدون تصویر دوتایی و کنارزدن بافت)، اکسپلورر (حس لامسه‌ای حاشیه‌های ترمیم و شیارها)، پروب مدرج UNC-15 (پایش پریودنتال) و پنس قفل‌دار (حمل امن پلت و پنبه در دهان).',
          en: 'The core diagnostic cassette pairs four instruments: a front-surface mouth mirror (ghost-free indirect vision and tissue retraction), explorer (restorative margin tactile check), graduated UNC-15 probe (periodontal depth mapping), and locking college pliers (secure intraoral pellet transfer).',
        },
        sourceIds: ['sturdevant-operative', 'carranza-perio'],
      },
      {
        id: 'gen-inst-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای اختصاصی در معاینه، عاج‌پاک‌کنی و اندو/پریو', en: '2. Clinical Applications Across Diagnosis & Operative Care' },
        body: {
          fa: 'علاوه بر معاینه پایه، اکسکاویتور قاشقی برای برداشت کنترل‌شده عاج نرم پوسیده نزدیک پالپ بدون سرعت توربین کاربرد دارد و پروب مدرج برای اندازه‌گیری عمق حفره، طول تاج بالینی و ردیابی ترشح/تحلیل استفاده می‌شود.',
          en: 'Beyond intake examination, double-ended spoon excavators permit controlled hand excavation of soft caries near pulp horns without rotary trauma, while graduated probes also measure cavity preparation depth and clinical crown dimensions.',
        },
        sourceIds: ['sturdevant-operative', 'carranza-perio'],
      },
      {
        id: 'gen-inst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. منع کاربرد پروب شدید روی مینای غیرکاویته و ابزار فرسوده', en: '3. Avoiding Sharp-Probing Damage & Compromised Hardware' },
        body: {
          fa: 'فشار شدید نوک تیز اکسپلورر در شیارهای تغییر رنگ‌یافته یا لکه‌های سفید غیرکاویته (White spot) اکیداً ممنوع است، زیرا سقف مینای قابل ریمینرالیزاسیون را می‌شکند و حفره ایاتروژنیک ایجاد می‌کند. ابزار زنگ‌زده یا کند نیز باید از سرویس خارج گردد.',
          en: 'Never apply firm force with a sharp explorer into non-cavitated white-spot lesions or stained occlusal pits because probing fractures intact remineralizable enamel surfaces. Corroded, bent, or dull tips must be retired immediately.',
        },
        sourceIds: ['sturdevant-operative'],
      },
      {
        id: 'gen-inst-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. معیارهای بازرسی نوری و مکانیکی ابزارهای کست', en: '4. Optical & Mechanical Inspection Criteria' },
        body: {
          fa: 'پیش از بسته‌بندی و پیش از استفاده کنار یونیت، شفافیت بازتاب آینه سطح قدامی (عدم خط و خش از تماس با نوک ابزارهای تیز در اولتراسونیک)، تراز دو فک پنس قفل‌دار هنگام بسته‌شدن و خوانایی دقیق فواصل رنگی/لیزری ۱ تا ۱۵ میلی‌متری پروب کنترل می‌شود.',
          en: 'Before pouching and at chairside, inspect mirror reflection for scratches from loose ultrasonic washing, verify college plier tips meet flush when locked so cotton pellets do not drop, and confirm crisp 1–15 mm UNC-15 probe bands.',
        },
        sourceIds: ['sturdevant-operative', 'carranza-perio'],
      },
      {
        id: 'gen-inst-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. اقلام مصرفی همراه سینی پایه و محافظت بسته‌بندی', en: '5. Disposable Cassette Adjuncts & Packaging Materials' },
        body: {
          fa: 'همراه ابزارهای فلزی قابل اتوکلاو، گاز ۲×۲ بدون پرز، پنبه‌رول و سرساکشن یک‌بارمصرف در کنار یونیت چیده می‌شوند. در کست‌های سوراخ‌دار باید از کاغذ رپ یا پوچ استاندارد دارای اندیکاتور داخلی و خارجی متناسب با اتوکلاو استفاده کرد.',
          en: 'Pair heat-sterilized metal cassettes with sterile low-lint 2x2 gauze, cotton rolls, and single-use suction tips. Wrap perforated cassettes or seal individual instruments in cleared sterilization pouches containing internal/external chemical indicators.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-inst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی کست، تفکیک آینه‌ها و بررسی اندیکاتور', en: '6. Cassette Staging, Mirror Protection & Indicator Check' },
        body: {
          fa: 'چیدمان آینه در گیره مجزا درون کست فلزی مانع برخورد نوک سوند با سطح شیشه‌ای در طول شستشو و استریلیزاسیون می‌شود. پیش از باز کردن پک مقابل بیمار، تاریخ انقضا، خشکی پوچ و تغییر رنگ اندیکاتور شیمیایی بررسی می‌گردد.',
          en: 'Rack mirrors separately from sharp explorers inside cassettes to prevent ultrasonic scratching. Before opening the pack chairside, confirm intact dry barrier integrity and complete chemical indicator color conversion.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-inst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. ترتیب ارگونومیک چیدمان، کاربرد و انتقال به بخش استریل', en: '7. Ergonomic Arrangement, Chairside Use & Post-Use Flow' },
        body: {
          fa: 'ابزارها به ترتیب کاربرد از چپ به راست چیده می‌شوند (آینه، اکسپلورر، پروب، پنس، اکسکاویتور). حین کار از تکیه‌گاه انگشت (Finger rest) پایدار برای کنترل نیرو استفاده شود و پس از اتمام جلسه، ابزارها در کست قفل‌شده با دستکش ضخیم کار به ناحیه آلوده اتاق استریل منتقل گردند.',
          en: 'Arrange instruments sequentially (mirror, explorer, probe, pliers, spoon excavator), maintain firm intraoral finger rests during tactile inspection, and lock used tools into the cassette for transport in puncture-resistant utility gloves to decontamination.',
        },
        sourceIds: ['sturdevant-operative', 'cdc-infection'],
      },
      {
        id: 'gen-inst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل کیفی تیزی اکسکاویتور و سلامت رزوه آینه', en: '8. Excavator Sharpness & Thread-Integrity Quality Control' },
        body: {
          fa: 'اکسکاویتور قاشقی کند باعث سر خوردن و فشار بیش از حد روی دیواره پوسیده می‌شود و باید پس از استریل با سنگ تیزکن استریل یا طبق دستور سازنده تیز یا جایگزین گردد. سر آینه دارای خوردگی حاشیه یا رزوه هرز نیز کنار گذاشته می‌شود.',
          en: 'Dull spoon excavators require excessive force and risk slipping toward the pulp horn; inspect cutting edges after cleaning for sharpening or replacement per manufacturer guidance, and discard mirrors with silvering corrosion or stripped stems.',
        },
        sourceIds: ['sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-inst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در کاربرد و نگهداری ابزار پایه', en: '9. Common Handling & Maintenance Errors' },
        body: {
          fa: 'فشار دادن نوک تیز سوند داخل شیار مینا، استفاده از پنس بدون قفل مطمئن برای برداشت مواد کوچک (خطر افتادن در حلق)، رها کردن سر آینه شل حین معاینه و قرار دادن آینه‌های سطح اول به صورت فله در سبد اولتراسونیک خطاهای پرتکرار هستند.',
          en: 'Forcing sharp explorers into occlusal fissures, carrying pellets with worn non-locking pliers (aspiration risk), operating with a wobbling mirror head, and tossing front-surface mirrors loose into ultrasonic baskets are common avoidable errors.',
        },
        sourceIds: ['sturdevant-operative', 'cdc-infection'],
      },
      {
        id: 'gen-inst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع بخارگرفتگی آینه و باز شدن قفل پنس حین کار', en: '10. Resolving Mirror Fogging & Loose Plier Locks' },
        body: {
          fa: 'برای رفع بخارگرفتگی آینه در دید غیرمستقیم، سر آینه را به آرامی روی مخاط گونه بیمار گرم کرده یا جریان ملایم هوای پوآر یا ساکشن HVE را در مجاورت قرار دهید؛ از مواد غیرسازگار استفاده نشود. در صورت خرابی مکانیسم قفل پنس، فوراً با ست استریل یدک تعویض کنید.',
          en: 'Prevent mirror fogging by warming the mirror head gently against buccal mucosa or directing soft suction/air flow nearby. If locking college pliers fail to grip securely during care, swap immediately to a sterile backup instrument.',
        },
        sourceIds: ['sturdevant-operative'],
      },
      {
        id: 'gen-inst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ایمنی جراحت سرسوزن/سوند و پردازش استریل طبق CDC و IFU', en: '11. Sharps Safety & CDC Heat-Sterilization Compliance' },
        body: {
          fa: 'مطابق CDC (۲۰۱۶)، ابزارهای معاینه (نیمه‌بحرانی) و اکسکاویتورها (بحرانی/نیمه‌بحرانی) که قابل حرارت‌دهی هستند باید پیش از استفاده مجدد پاکسازی، بسته‌بندی و با روش حرارتی معتبر مطابق بروشور دستگاه اتوکلاو (IFU) استریل شوند؛ در زمان شستشوی دستی یا بارگیری ابزارهای تیز استفاده از دستکش کار ضخیم الزامی است.',
          en: 'Per CDC (2016), heat-tolerant semi-critical and critical diagnostic instruments must undergo thorough cleaning, packaging, and validated heat sterilization strictly following sterilizer/instrument IFUs; wear heavy puncture-resistant utility gloves throughout decontamination.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-inst-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی چرخه استریل کست و گزارش ابزار معیوب', en: '12. Cassette Sterilization Traceability & Defect Logs' },
        body: {
          fa: 'ثبت شماره بار اتوکلاو، تاریخ، تاییدیه اندیکاتور شیمیایی/بیولوژیک کست و همچنین ثبت ابزارهای نیازمند تعویض یا تیزکردن (مثل آینه‌های خط‌دار یا پروب‌های محو) در دفتر موجودی اتاق استریل پیوستگی ایمنی کلینیک را تضمین می‌کند.',
          en: 'Record autoclave load cycle ID, date, and chemical/biological indicator verification alongside an equipment defect log flagging scratched mirrors, dull excavators, or faded probes for timely replacement.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-inst-p1',
        text: { fa: 'بررسی تغییر رنگ اندیکاتور شیمیایی پوچ/کست، خشکی بسته‌بندی و سفت بودن سر آینه روی دسته پیش از چیدمان', en: 'Verify passed sterilization indicator, intact dry pouch, and tightened front-surface mirror head' },
        instrumentRef: 'inst-mirror-pliers',
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-inst-p2',
        text: { fa: 'کنترل وضوح سطح آینه، تیز نبودن بیش‌ازحد/خم‌نشدن نوک اکسپلورر، خوانایی خطوط UNC-15 و قفل محکم پنس', en: 'Inspect mirror optics, explorer tip integrity, legible UNC-15 probe bands, and secure college plier locking' },
        instrumentRef: 'inst-unc15',
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-inst-p3',
        text: { fa: 'اطمینان از سلامت تیز بودن اکسکاویتور قاشقی و دسترس‌پذیری گاز ۲×۲ و ساکشن پیش از شروع معاینه', en: 'Verify spoon excavator edge condition and stage sterile 2x2 gauze and suction tips chairside' },
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-inst-s1',
        text: { fa: 'چیدن ابزارها به ترتیب کاربرد روی سینی تمیز و استفاده از تکیه‌گاه انگشت (Finger rest) پایدار حین کار', en: 'Arrange instruments in sequence of use and maintain stable intraoral finger rests during examination' },
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'gen-inst-s2',
        text: { fa: 'پرهیز قطعی از فشار دادن نوک تیز اکسپلورر در لکه‌های سفید غیرکاویته (استفاده از خشک‌کردن و دید نوری به جای سوراخ‌کردن مینا)', en: 'Avoid forceful sharp probing on non-cavitated white-spot enamel; rely on air-drying and visual inspection' },
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-inst-s3',
        text: { fa: 'جمع‌آوری ابزارهای استفاده‌شده در کست قفل‌دار با رعایت ایمنی اجسام تیز و ارسال برای پاکسازی و اتوکلاو طبق IFU', en: 'Secure used instruments in cassette with sharps precautions for decontamination and IFU-compliant heat sterilization' },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-inst-sec-1',
        title: { fa: 'بخش ۱: شناسایی، بازرسی کیفی و چیدمان استریل', en: 'Section 1: Identification, Pre-Use Inspection & Sterile Readiness' },
        items: [
          {
            id: 'gen-inst-p1',
            text: { fa: 'بررسی تغییر رنگ اندیکاتور شیمیایی پوچ/کست، خشکی بسته‌بندی و سفت بودن سر آینه روی دسته پیش از چیدمان', en: 'Verify passed sterilization indicator, intact dry pouch, and tightened front-surface mirror head' },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-inst-p2',
            text: { fa: 'کنترل وضوح سطح آینه، تیز نبودن بیش‌ازحد/خم‌نشدن نوک اکسپلورر، خوانایی خطوط UNC-15 و قفل محکم پنس', en: 'Inspect mirror optics, explorer tip integrity, legible UNC-15 probe bands, and secure college plier locking' },
            instrumentRef: 'inst-unc15',
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-inst-p3',
            text: { fa: 'اطمینان از سلامت تیز بودن اکسکاویتور قاشقی و دسترس‌پذیری گاز ۲×۲ و ساکشن پیش از شروع معاینه', en: 'Verify spoon excavator edge condition and stage sterile 2x2 gauze and suction tips chairside' },
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-inst-sec-2',
        title: { fa: 'بخش ۲: کاربرد ایمن و ارگونومیک کنار یونیت', en: 'Section 2: Safe & Ergonomic Chairside Handling' },
        items: [
          {
            id: 'gen-inst-s1',
            text: { fa: 'چیدن ابزارها به ترتیب کاربرد روی سینی تمیز و استفاده از تکیه‌گاه انگشت (Finger rest) پایدار حین کار', en: 'Arrange instruments in sequence of use and maintain stable intraoral finger rests during examination' },
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-inst-s2',
            text: { fa: 'پرهیز قطعی از فشار دادن نوک تیز اکسپلورر در لکه‌های سفید غیرکاویته (استفاده از خشک‌کردن و دید نوری به جای سوراخ‌کردن مینا)', en: 'Avoid forceful sharp probing on non-cavitated white-spot enamel; rely on air-drying and visual inspection' },
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-inst-c1',
            text: { fa: 'گرم کردن ملایم آینه روی مخاط باکال برای جلوگیری از بخارگرفتگی و قفل کردن مطمئن پنس حین جابجایی پنبه', en: 'Warm mirror gently against buccal mucosa to prevent fogging and engage plier lock securely when transferring pellets' },
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-inst-sec-3',
        title: { fa: 'بخش ۳: پاکسازی، استریلیزاسیون و مستندسازی کست', en: 'Section 3: Reprocessing, Heat Sterilization & Inventory Logs' },
        items: [
          {
            id: 'gen-inst-s3',
            text: { fa: 'جمع‌آوری ابزارهای استفاده‌شده در کست قفل‌دار با رعایت ایمنی اجسام تیز و ارسال برای پاکسازی و اتوکلاو طبق IFU', en: 'Secure used instruments in cassette with sharps precautions for decontamination and IFU-compliant heat sterilization' },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-inst-c2',
            text: { fa: 'جدا کردن آینه‌های خط‌دار، پروب‌های محو یا اکسکاویتورهای کند پس از شستشو برای تیزکردن یا جایگزینی', en: 'Segregate scratched mirrors, faded probes, and dull excavators after decontamination for sharpening or retirement' },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-inst-c3',
            text: { fa: 'ثبت چرخه استریل کست و گزارش ابزارهای آسیب‌دیده در دفتر نگهداری اتاق استریل', en: 'Log sterilization load cycle and defective instrument replacements in clinic sterilization records' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'جدا کردن آینه‌های خط‌دار یا اکسکاویتورهای کند برای تیز کردن/تعویض در انتهای چرخه شستشو', en: 'Set aside scratched mirrors and dull spoon excavators for sharpening or replacement after cleaning' },
    ],
    troubleshooting: [
      { fa: 'بخارگرفتگی مکرر آینه هنگام کار: گرم کردن ملایم سر آینه روی مخاط باکال یا استفاده از ساکشن پرقدرت نزدیک جهت هدایت جریان هوا.', en: 'Mirror fogging during indirect vision: gently warm mirror head against buccal mucosa or position HVE airflow carefully.' },
    ],
    documentation: [
      { fa: 'ثبت گزارش خرابی یا تعویض ابزارهای آسیب‌دیده کاست معاینه و بار اتوکلاو در چک‌لیست اتاق استریل', en: 'Log autoclave cycle traceability and worn diagnostic cassette instruments in sterilization inventory records' },
    ],
    safetyNotes: [
      {
        fa: 'از فشار دادن شدید نوک تیز اکسپلورر در ضایعات اولیه مینایی غیرکاویته خودداری کنید و ابزارهای نیمه‌بحرانی معاینه را با دستکش کار ضخیم پاکسازی و طبق IFU اتوکلاو کنید.',
        en: 'Avoid forceful probing of non-cavitated white-spot enamel, wear utility gloves during decontamination, and heat-sterilize exam instruments per CDC and IFU.',
      },
    ],
    commonMistakes: [
      {
        fa: 'استفاده از آینه دارای خراشیدگی، شل بودن سر آینه روی دسته یا فرو بردن سوند تیز در شیارهای غیرحفره‌دار.',
        en: 'Using scratched mirrors, loose mirror heads, or forcefully probing stained non-cavitated fissures.',
      },
    ],
    sourceIds: ['sturdevant-operative', 'carranza-perio', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['basic instruments', 'mirror', 'explorer', 'unc15', 'sterilization', 'ابزار پایه'],
  }),

  // =========================================================================
  // 6. gen-patient-comm-guide (procedure)
  // =========================================================================
  buildGuide({
    id: 'gen-patient-comm-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-patient-comm',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ارتباط موثر و اخذ رضایت آگاهانه بیمار',
      en: 'Patient Communication & Informed Consent',
    },
    englishTerminology: 'PARQ Informed Consent, Teach-Back & Shared Decision-Making',
    description: {
      fa: 'چارچوب ساختاریافته ارتباط بالینی و اخذ رضایت آگاهانه واقعی (PARQ: روش درمان، گزینه‌های جایگزین، ریسک‌های قابل پیش‌بینی و سوالات) شامل افشای تغییر رنگ درمان‌هایی مانند SDF (ADA 2018)، تبیین ضرورت پیگیری ضایعات مشکوک (ADA 2017)، مدیریت رد درمان و تکنیک Teach-Back.',
      en: 'Structured chairside communication and shared decision-making workflow (PARQ: Procedure, Alternatives, Risks, Questions) incorporating specific risk disclosures such as SDF black staining (ADA 2018) and OPMD biopsy adherence (ADA 2017), teach-back verification, and informed refusal.',
    },
    summary: {
      fa: 'رضایت آگاهانه یک گفتگوی تعاملی به زبان ساده پیش از شروع درمان (و پیش از تزریق بی‌حسی) است که با تایید درک بیمار (Teach-back) کامل می‌شود—نه صرفاً امضای شتاب‌زده برگه چاپی.',
      en: 'Valid informed consent is an interactive plain-language dialogue prior to anesthesia and intervention confirmed via teach-back—never merely obtaining a rushed signature on a generic sheet.',
    },
    purpose: {
      fa: 'تقویت اعتماد بیمار، کاهش اضطراب و اطمینان اخلاقی و قانونی از تصمیم‌گیری کاملاً آگاهانه و مستند.',
      en: 'Strengthen patient trust, lower chairside anxiety, and uphold ethical and medicolegal shared decision-making.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Stethoscope',
    indications: [
      { fa: 'پیش از آغاز هر پروسیجر تهاجمی یا انتخابی، معرفی طرح درمان چندگزینه‌ای، کاربرد مواد دارای تغییر رنگ ظاهری (مثل SDF) و هنگام تغییر طرح درمان حین کار', en: 'Prior to any elective/invasive dental procedure, multi-option treatment planning, interventions with visible effects (e.g., SDF), or intraoperative plan changes' },
    ],
    contraindications: [
      { fa: 'اخذ رضایت از بیمار تحت تاثیر آرام‌بخش، دچار گیجی یا بدون ارائه گزینه‌های جایگزین (شامل عدم درمان) و ریسک‌های واقعی فاقد اعتبار است', en: 'Seeking consent from a sedated or confused patient, or omitting viable alternatives (including no treatment) and material risks, is invalid' },
    ],
    patientFactors: [
      { fa: 'تطبیق توضیح با سطح سواد سلامت، وضعیت اضطراب و زبان مادری بیمار (بهره‌گیری از مترجم معتبر در موانع زبانی) و احترام کامل به حق رد درمان یا تصمیم‌گیری ولی قانونی در کودکان', en: 'Adapt communication to health literacy and anxiety, arrange qualified interpreters for language barriers, and honor surrogate consent for minors or legal informed refusal' },
    ],
    requiredInstruments: [
      { fa: 'مانیتور نمایش رادیوگرافی یا دوربین داخل دهانی برای نمایش بصری پوسیدگی، ترک یا ضایعه به زبان قابل فهم', en: 'Chairside radiograph display monitor or intraoral camera for visual patient walk-through' },
    ],
    materials: [
      { fa: 'فرم رضایت‌نامه آگاهانه اختصاصی درمان، برگه برآورد شفاف هزینه و فرم رد آگاهانه درمان در صورت امتناع', en: 'Procedure-specific informed consent form, itemized financial estimate & informed refusal form' },
    ],
    equipmentPreparation: [
      { fa: 'آماده‌سازی تصاویر و گرافی‌های بیمار روی مانیتور و انجام گفتگو در وضعیت نشسته و آرام پیش از خواباندن کامل صندلی یا برداشتن سرنگ بی‌حسی', en: 'Stage diagnostic images on monitor and hold consent dialogue upright in a calm setting before reclining chair or preparing local anesthesia' },
    ],
    contentSections: [
      {
        id: 'gen-comm-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار چهاررکنی گفتگوی رضایت آگاهانه (PARQ)', en: '1. Four Pillars of Informed Consent (PARQ Model)' },
        body: {
          fa: 'مدل PARQ تضمین می‌کند چهار عنصر ضروری رضایت آگاهانه به زبان ساده پوشش داده شوند: P (روش درمان پیشنهادی و هدف آن)، A (گزینه‌های منطقی جایگزین از جمله عدم درمان)، R (مزایا، عوارض شایع یا مهم قابل پیش‌بینی و هزینه/طول درمان) و Q (دعوت به پرسش و تایید درک بیمار).',
          en: 'The PARQ framework anchors complete informed consent: Procedure (diagnosis, rationale, main steps), Alternatives (viable options including no treatment or observation), Risks/Benefits (expected prognosis, material side effects, cost/timeline), and Questions (open invitation and comprehension check).',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-comm-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مصادیق افشای اختصاصی ریسک (مثل SDF و ارجاع ضایعات دهانی)', en: '2. Concrete Risk-Disclosure Scenarios (SDF Staining & OPMD Referral)' },
        body: {
          fa: 'بر پایه راهنمای ADA (۲۰۱۸) در کاربرد غیرترمیـمی فلوراید دی‌آمین نقره (SDF)، افشای صریح سیاه‌شدن دائمی بافت پوسیده پیش از کاربرد جزء ضروری رضایت است. همچنین طبق راهنمای ADA (۲۰۱۷)، در ضایعات مشکوک مخاطی باید بدون ایجاد وحشت بی‌مورد، اهمیت قطعی پیگیری دوهفته‌ای یا بیوپسی به بیمار تفهیم شود.',
          en: 'Per ADA (2018) nonrestorative caries guidelines, explicit disclosure that 38% silver diamine fluoride permanently stains carious dentin black is mandatory for consent. Similarly, per ADA (2017) OPMD guidance, clinicians must calmly communicate the importance of timely biopsy or 14-day follow-up for persistent mucosal lesions.',
        },
        sourceIds: ['ada-2018-sdf', 'ada-2017-opmd'],
      },
      {
        id: 'gen-comm-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های رضایت صوری، آرام‌بخشی و تغییر طرح حین کار', en: '3. Limits of Blanket Forms, Sedation & Intraoperative Scope Changes' },
        body: {
          fa: 'فرم‌های کلی و مبهم بدون توضیح شفاهی اختصاصی جایگزین رضایت واقعی نیستند. اگر بیمار قبلاً آرام‌بخش خوراکی یا تزریقی دریافت کرده ظرفیت امضای رضایت جدید را ندارد؛ همچنین اگر حین تراش پوسیدگی عمیق نیاز به درمان ریشه یا کشیدن کشف شود، در صورت امکان کار متوقف و رضایت مجدد اخذ می‌شود.',
          en: 'Generic blanket waivers without procedure-specific dialogue do not constitute valid informed consent. Patients under sedatives cannot execute fresh consent; if intraoperative findings suddenly require switching from restoration to root canal or extraction, pause whenever feasible to secure updated consent.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-comm-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی سواد سلامت، اضطراب، مترجم و ولی قانونی', en: '4. Assessing Health Literacy, Language Barriers & Surrogate Consent' },
        body: {
          fa: 'پیش از ارائه جزئیات، سطح نگرانی بیمار و میزان آگاهی او ارزیابی می‌شود. از واژگان پزشکی پیچیده پرهیز کرده، در تفاوت زبان از مترجم مجاز کمک بگیرید و در کودکان یا بیماران فاقد اهلیت، گفتگو و امضای رضایت را با والد یا قیم قانونی انجام دهید.',
          en: 'Gauge patient anxiety and prior understanding before detailing procedures. Replace dense jargon with plain analogies, arrange qualified interpretation when language barriers exist, and direct PARQ discussions and signature capture to legal parents/guardians for minors.',
        },
        sourceIds: ['little-falace'],
      },
      {
        id: 'gen-comm-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. ابزارهای کمک‌آموزشی بصری و شفافیت مالی مکتوب', en: '5. Visual Chairside Aids & Transparent Written Estimates' },
        body: {
          fa: 'نشان دادن پوسیدگی، تحلیل استخوان یا کیست روی مانیتور بزرگ و همراه کردن توضیح شفاهی با بروشور یا طرح درمان مکتوب دارای برآورد تعداد جلسات و هزینه، ابهام بیمار را کاهش داده و پذیرش درمان آگاهانه را ارتقا می‌دهد.',
          en: 'Showing radiographic caries, bone loss, or intraoral photos on a chairside screen alongside an itemized written plan (visits and fees) eliminates financial or procedural surprises and empowers shared choice.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-comm-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان گام‌به‌گام گفتگوی PARQ و تایید با Teach-Back', en: '6. Step-by-Step PARQ Dialogue & Teach-Back Verification' },
        body: {
          fa: '۱) نمایش مشکل روی گرافی یا عکس در وضعیت نشسته؛ ۲) تبیین گزینه‌ها، مزایا، ریسک‌های واقعی (مانند حساسیت، پارستزی، لکه یا شکست احتمالی) و هزینه؛ ۳) درخواست از بیمار برای بازگویی خلاصه تصمیم به زبان خود (Teach-Back) جهت تایید درک واقعی؛ ۴) اخذ امضای تاریخ‌دار پیش از بی‌حسی.',
          en: '1) Review clinical/radiographic findings upright; 2) explain options, benefits, material risks (e.g., pulp exposure, nerve proximity, staining, or longevity limits), and costs; 3) confirm comprehension using non-shaming Teach-Back ("Just so I know I explained clearly, what do you expect today?"); 4) collect dated consent signature prior to anesthesia.',
        },
        sourceIds: ['little-falace', 'ada-2018-sdf'],
      },
      {
        id: 'gen-comm-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت تفهیم، رضایت مجدد و دستورات مکتوب ترخیص', en: '7. Comprehension Verification, Re-Consent & Written Aftercare' },
        body: {
          fa: 'تایید اینکه بیمار بدون فشار زمانی فرصت پرسش داشته و توصیه‌های پس از درمان (مانند رژیم نرم، پرهیز از گاز گرفتن لب بی‌حس در کودکان و علائم هشدار نیازمند تماس) را هم به صورت شفاهی و هم مکتوب دریافت کرده است.',
          en: 'Verify the patient had unhurried opportunity to ask questions and received clear verbal plus written post-operative expectations (e.g., soft diet, avoiding lip-biting under pediatric anesthesia, and red-flag symptoms prompting call-back).',
        },
        sourceIds: ['little-falace'],
      },
      {
        id: 'gen-comm-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول ارتباطی و حقوقی در رضایت‌گیری', en: '8. Common Communication & Consent Errors' },
        body: {
          fa: 'واگذاری کامل توضیح درمان به منشی در پذیرش، گرفتن امضا پس از تزریق بی‌حسی، کوچک‌نمایی احتمال نیاز به عصب‌کشی در ترمیم عمیق، و نادیده گرفتن حق بیمار در امتناع از گزینه پیشنهادی از خطاهای پرمخاطره هستند.',
          en: 'Delegating clinical risk disclosure entirely to front-desk reception, capturing signatures after injection, downplaying root-canal risk in deep caries, and failing to document informed refusal leave patients confused and clinicians exposed.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-comm-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. مدیریت تردید بیمار و ثبت امتناع آگاهانه (Informed Refusal)', en: '9. Handling Patient Hesitation & Documenting Informed Refusal' },
        body: {
          fa: 'اگر بیمار پس از توضیح کامل، درمان پیشنهادی یا تصویربرداری را رد کند (Informed Refusal)، بدون قضاوت پیامدهای احتمالی تاخیر یا عدم درمان (مثل گسترش پوسیدگی به پالپ یا پیشرفت عفونت) به زبان ساده شرح داده شده و امتناع به امضای بیمار و ثبت پرونده می‌رسد.',
          en: 'When a competent patient declines recommended treatment or essential diagnostics, calmly explain specific foreseeable consequences of non-treatment (e.g., caries progression to pulpal necrosis or spreading infection), record the exact discussion, and capture a signed informed-refusal note.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-comm-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. صداقت در بروز عارضه حین کار و حفاظت محرمانگی', en: '10. Transparent Complication Disclosure & Privacy Safeguards' },
        body: {
          fa: 'در صورت وقوع رخداد ناخواسته حین درمان (مثل باز شدن شاخک پالپ، شکست ابزار یا افتادن قطعه ترمیم)، اطلاع‌رسانی شفاف، عینی و دلسوزانه به بیمار، ارائه راهکار اصلاحی یا ارجاع و پرهیز از بحث درباره سوابق بیمار در حضور سایر مراجعین ضروری است.',
          en: 'If an intraoperative complication occurs (e.g., pulp exposure, separated instrument, oroantral communication), provide prompt empathetic, factual disclosure alongside corrective/referral options, and conduct sensitive financial or clinical discussions out of earshot of other patients.',
        },
        sourceIds: ['little-falace'],
      },
      {
        id: 'gen-comm-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت خلاصه PARQ، سوالات پاسخ‌داده‌شده و فرم‌های امضاشده', en: '11. Charting PARQ Summary, Questions & Signed Forms' },
        body: {
          fa: 'فرم رضایت‌نامه یا رد درمان امضا و تاریخ‌گذاری‌شده باید در پرونده نگهداری شود و در یادداشت SOAP همان روز نیز گزینه‌های جایگزین ارائه‌شده، ریسک‌های مشخص بیان‌شده، نام مترجم/ولی و درک بیمار تایید گردد.',
          en: 'File the signed, dated consent or refusal form in the chart and summarize discussed alternatives, material risks (e.g., SDF staining or nerve proximity), interpreter/guardian identity, and teach-back confirmation inside the daily SOAP note.',
        },
        sourceIds: ['little-falace', 'ada-2018-sdf', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-comm-p1',
        text: { fa: 'نمایش گرافی/عکس بالینی بیمار روی مانیتور و آماده کردن طرح درمان شفاف با برآورد هزینه و گزینه‌ها', en: 'Display patient radiographs/photos clearly and prepare itemized treatment options and fee estimates' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'gen-comm-p2',
        text: { fa: 'تایید هوشیاری کامل بیمار (نبود آرام‌بخش)، ارزیابی نیاز به مترجم یا حضور ولی قانونی در کودکان', en: 'Confirm patient decision-making capacity (non-sedated), interpreter need, or legal guardian presence for minors' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-comm-p3',
        text: { fa: 'آماده‌سازی فرم اختصاصی رضایت یا رد آگاهانه درمان برای پروسیجر یا ماده مورد نظر (مثل SDF یا جراحی)', en: 'Stage procedure-specific informed consent or refusal form (including specific disclosures such as SDF staining)' },
        sourceRef: 'ada-2018-sdf',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-comm-s1',
        text: { fa: 'ارائه توضیح شفاف PARQ به زبان ساده پیش از تزریق بی‌حسی (روش کار، گزینه‌های جایگزین/عدم درمان، ریسک‌ها و هزینه)', en: 'Conduct plain-language PARQ discussion prior to anesthesia (procedure, alternatives/no treatment, material risks, fees)' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-comm-s2',
        text: { fa: 'دعوت به پرسش و تایید درک واقعی بیمار با روش Teach-back (از جمله افشای لکه سیاه در SDF یا پیگیری ۱۴ روزه در ضایعات)', en: 'Invite questions and verify comprehension via Teach-Back (including explicit SDF black-stain or OPMD follow-up disclosures)' },
        sourceRef: 'ada-2018-sdf',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-comm-s3',
        text: { fa: 'اخذ امضای تاریخ‌دار بیمار (یا ولی قانونی) روی رضایت‌نامه یا برگه رد درمان و ثبت خلاصه گفتگو در یادداشت SOAP', en: 'Obtain dated consent or informed-refusal signature from patient/guardian and record discussion summary in SOAP note' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-comm-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار و تایید اندیکاسیون', en: 'Section 1: Patient Assessment & Indication' },
        items: [
          {
            id: 'gen-comm-p2',
            text: { fa: 'تایید هوشیاری کامل بیمار (نبود آرام‌بخش)، ارزیابی نیاز به مترجم یا حضور ولی قانونی در کودکان', en: 'Confirm patient decision-making capacity (non-sedated), interpreter need, or legal guardian presence for minors' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-comm-sec-2',
        title: { fa: 'بخش ۲: ابزار، مواد و آماده‌سازی تجهیزات', en: 'Section 2: Armamentarium & Equipment Setup' },
        items: [
          {
            id: 'gen-comm-p1',
            text: { fa: 'نمایش گرافی/عکس بالینی بیمار روی مانیتور و آماده کردن طرح درمان شفاف با برآورد هزینه و گزینه‌ها', en: 'Display patient radiographs/photos clearly and prepare itemized treatment options and fee estimates' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-comm-p3',
            text: { fa: 'آماده‌سازی فرم اختصاصی رضایت یا رد آگاهانه درمان برای پروسیجر یا ماده مورد نظر (مثل SDF یا جراحی)', en: 'Stage procedure-specific informed consent or refusal form (including specific disclosures such as SDF staining)' },
            sourceRef: 'ada-2018-sdf',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-comm-sec-3',
        title: { fa: 'بخش ۳: مراحل اجرایی و کنترل کیفی حین کار', en: 'Section 3: Procedural Workflow & Intra-op QC' },
        items: [
          {
            id: 'gen-comm-s1',
            text: { fa: 'ارائه توضیح شفاف PARQ به زبان ساده پیش از تزریق بی‌حسی (روش کار، گزینه‌های جایگزین/عدم درمان، ریسک‌ها و هزینه)', en: 'Conduct plain-language PARQ discussion prior to anesthesia (procedure, alternatives/no treatment, material risks, fees)' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-comm-s2',
            text: { fa: 'دعوت به پرسش و تایید درک واقعی بیمار با روش Teach-back (از جمله افشای لکه سیاه در SDF یا پیگیری ۱۴ روزه در ضایعات)', en: 'Invite questions and verify comprehension via Teach-Back (including explicit SDF black-stain or OPMD follow-up disclosures)' },
            sourceRef: 'ada-2018-sdf',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-comm-c1',
            text: { fa: 'توقف کار هنگام تغییر طرح درمان حین عمل (در صورت امکان) و اخذ رضایت آگاهانه به‌روزشده', en: 'Pause if intraoperative treatment scope changes unexpectedly (when feasible) to obtain updated consent' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-comm-sec-4',
        title: { fa: 'بخش ۴: کنترل نهایی، ایمنی و مستندسازی', en: 'Section 4: Final Verification, Safety & Documentation' },
        items: [
          {
            id: 'gen-comm-s3',
            text: { fa: 'اخذ امضای تاریخ‌دار بیمار (یا ولی قانونی) روی رضایت‌نامه یا برگه رد درمان و ثبت خلاصه گفتگو در یادداشت SOAP', en: 'Obtain dated consent or informed-refusal signature from patient/guardian and record discussion summary in SOAP note' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-comm-c2',
            text: { fa: 'ارائه توصیه‌های شفاهی و مکتوب پس از درمان شامل علائم هشدار و شماره تماس پیگیری', en: 'Provide verbal and written post-operative instructions including red-flag symptoms and clinic contact info' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-comm-c3',
            text: { fa: 'رعایت محرمانگی گفتگوی بالینی و مالی و بایگانی امن فرم‌های امضاشده در پرونده', en: 'Conduct sensitive clinical/financial discussions privately and archive signed forms securely in chart' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'در صورت تغییر طرح درمان حین کار (مثل کشف نیاز به درمان ریشه یا کشیدن دندان)، توقف کار در صورت امکان و گرفتن رضایت آگاهانه مجدد پیش از ادامه', en: 'If treatment scope changes intraoperatively, pause when feasible and obtain updated informed consent' },
    ],
    troubleshooting: [
      { fa: 'مخالفت بیمار با بهترین گزینه درمانی (Informed Refusal): توضیح آرام عواقب عدم درمان، ثبت دقیق امتناع بیمار در پرونده و اخذ امضای تاییدیه رد درمان.', en: 'Patient declines recommended care (informed refusal): explain consequences clearly, document discussion verbatim, and obtain signed refusal.' },
    ],
    documentation: [
      { fa: 'ضمیمه کردن فرم امضاشده رضایت‌نامه/رد درمان به پرونده و ذکر گزینه‌ها و ریسک‌های شرح‌داده‌شده در یادداشت روز', en: 'File dated consent/refusal form and note specific risks, alternatives, and patient questions addressed in progress note' },
    ],
    safetyNotes: [
      {
        fa: 'رضایت آگاهانه صرفاً امضای یک برگه نیست؛ بیمار باید ماهیت درمان، گزینه‌های جایگزین، خطرات قابل پیش‌بینی و عواقب عدم درمان را پیش از بی‌حسی درک کرده باشد.',
        en: 'Informed consent is an active dialogue covering alternatives, material risks (such as SDF black staining), and consequences of declining care before anesthesia.',
      },
    ],
    commonMistakes: [
      {
        fa: 'استفاده از اصطلاحات تخصصی پیچیده هنگام توضیح به بیمار، گرفتن امضا پس از تزریق بی‌حسی یا ارائه نکردن گزینه جایگزین.',
        en: 'Using dense jargon, capturing signatures after local anesthesia, or failing to discuss viable treatment alternatives.',
      },
    ],
    sourceIds: ['little-falace', 'ada-2018-sdf', 'ada-2017-opmd', 'local-clinic-protocol-unverified'],
    tags: ['informed consent', 'parq', 'teach-back', 'patient communication', 'رضایت آگاهانه'],
  }),

  // =========================================================================
  // 7. gen-room-prep-guide (equipment) — MUST INCLUDE patientFactors & patientAssessment!
  // =========================================================================
  buildGuide({
    id: 'gen-room-prep-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-room-prep',
    guideType: 'equipment',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی اتاق درمان و چک‌لیست روزانه یونیت',
      en: 'Treatment Room & Daily Operatory Setup',
    },
    englishTerminology: 'Morning Startup, Chairside Turnover & End-of-Day Operatory Protocol',
    description: {
      fa: 'پروتکل کامل آغاز روز، آماده‌سازی بین بیماران و جمع‌بندی پایان روز اتاق درمان شامل بازکردن شیرهای اصلی هوا/آب، فلاشینگ خطوط آب یونیت طبق CDC، پایش روزانه شدت نور لایت‌کیور با رادیومتر (Price 2015)، نصب کاورها، شستشوی آنزیمی ساکشن و نگهداری تله ذرات.',
      en: 'Comprehensive morning startup, inter-patient turnover, and end-of-day shutdown covering main utilities, CDC dental unit waterline (DUWL) flushing, daily curing-light radiometer testing (Price 2015), impervious barriers, non-foaming enzymatic suction line cleaning, and vacuum trap PPE servicing.',
    },
    summary: {
      fa: 'چک‌لیست منظم آغاز، بین بیماران و پایان روز اتاق درمان از وقفه وسط کار، پلیمریزاسیون ناقص کامپوزیت به دلیل لنز کثیف لایت‌کیور و انسداد یا آلودگی خطوط ساکشن پیشگیری می‌کند.',
      en: 'Disciplined morning startup, inter-patient turnover, and end-of-day shutdown catch weak or resin-fouled curing lights, empty water reservoirs, and clogged vacuum traps before patient seating.',
    },
    purpose: {
      fa: 'تضمین آمادگی فنی، کالیبراسیون تابش نوری و انطباق بهداشتی یونیت و تجهیزات اتاق درمان در تمام ساعات کار.',
      en: 'Guarantee reliable equipment readiness, verified curing-light irradiance, and CDC-aligned operatory hygiene throughout the clinic day.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Stethoscope',
    indications: [
      { fa: 'راه‌اندازی استاندارد صبحگاهی اتاق درمان، آماده‌سازی بین هر دو بیمار و خاموش‌سازی ایمن پایان روز', en: 'Daily morning operatory startup, inter-patient room turnover, and end-of-day shutdown' },
    ],
    contraindications: [
      { fa: 'پذیرش بیمار در اتاق دارای نشت هوا/آب، لایت‌کیور ضعیف یا لنز آلوده به رزین، تله ساکشن پر، یا سطوح فاقد کاور/ضدعفونی بین بیماران ممنوع است', en: 'Do not seat patients in an operatory with air/water leaks, sub-threshold/fouled LCU tips, clogged suction traps, or uncleaned clinical touch surfaces' },
    ],
    patientFactors: [
      { fa: 'تنظیم دمای اتاق، تهویه بوهای شیمیایی مواد ضدعفونی پیش از ورود بیماران دارای آسم و تنظیم ارگونومیک صندلی برای سالمندان یا محدودیت حرکتی', en: 'Ventilate strong chemical disinfectant odors before seating asthmatic/sensitive patients and adjust chair ergonomics for mobility-limited or geriatric patients' },
      { fa: 'آماده کردن عینک محافظ چشم بیمار و شیلد نارنجی محافظ چشم در زمان استفاده از دستگاه لایت‌کیور (Price 2015)', en: 'Provide patient safety eyewear and ensure orange blue-light protective shields are staged whenever curing lights are operated (Price 2015)' },
    ],
    requiredInstruments: [
      { fa: 'یونیت دندانپزشکی، سیستم ساکشن پرقدرت (HVE) و کم‌فشار، هندپیس‌های استریل‌شده و اسکیلر اولتراسونیک', en: 'Dental chair unit, HVE/saliva ejector lines, sterilized handpieces & ultrasonic scaler' },
      { fa: 'دستگاه لایت‌کیور LED دارای شیلد محافظ نارنجی و رادیومتر کالیبره‌شده سنجش تابش نوری', en: 'LED curing unit with orange protective eye shield & calibrated dental radiometer' },
    ],
    materials: [
      { fa: 'کاورهای یک‌بارمصرف سطوح، کاورهای نازک و صاف لایت‌کیور، پیش‌بند بیمار، لیوان و سرساکشن یک‌بارمصرف', en: 'Impervious surface barriers, smooth tight LCU protective sleeves, patient bib, cup & disposable suction tips' },
      { fa: 'محلول آنزیمی غیرکف‌زای پاک‌کننده خطوط ساکشن پایان روز، تله یک‌بارمصرف ساکشن و دستمال ضدعفونی EPA سازگار با سطوح', en: 'Non-foaming enzymatic evacuation line cleaner, disposable vacuum traps & EPA-registered intermediate-level surface wipes' },
    ],
    equipmentPreparation: [
      { fa: 'روشن کردن کمپرسور، پمپ وکیوم و شیرهای اصلی، پر کردن بطری آب تصفیه‌شده DUWL و اجرای فلاشینگ اول صبح و بین بیماران مطابق CDC و IFU', en: 'Power on compressor, central vacuum, and main valves; fill treated DUWL bottle and run morning and inter-patient line flushes per CDC and unit IFU' },
      { fa: 'بازرسی بصری سر فیبرنوری لایت‌کیور برای پاک‌بودن از رزین پخته‌شده، تست خروجی روی رادیومتر (Price 2015) و نصب کاور بدون چین‌خوردگی روی لنز', en: 'Inspect curing light guide for cured resin buildup, verify irradiance output on radiometer (Price 2015), and fit sleeve smoothly without wrinkling optics' },
    ],
    contentSections: [
      {
        id: 'gen-room-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار سه‌مرحله‌ای آماده‌سازی، بین بیمار و پایان روز', en: '1. Three-Phase Operatory Readiness Architecture' },
        body: {
          fa: 'مدیریت اتاق درمان به سه بازه مجزا تقسیم می‌شود: راه‌اندازی صبحگاهی (تجهیزات مرکزی، DUWL و رادیومتر)، بازگردانی بین بیماران (ضدعفونی/کاور سطوح، فلاش خطوط و چیدمان استریل)، و جمع‌بندی پایان روز (شوینده آنزیمی ساکشن، تله ذرات و ایمن‌سازی کمپرسور).',
          en: 'Operatory readiness divides into three disciplined phases: morning startup (utilities, DUWL purge, radiometer test), inter-patient turnover (barriers/EPA disinfection, line flush, sterile tray staging), and end-of-day shutdown (enzymatic evacuation cleaning, trap service, utility shutoff).',
        },
        sourceIds: ['cdc-infection', 'price-2015-lcu'],
      },
      {
        id: 'gen-room-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد روزانه در تمام اتاق‌های ترمیمی، جراحی و بهداشتی', en: '2. Daily Applicability Across All Clinical Operatories' },
        body: {
          fa: 'این چک‌لیست در تمامی اتاق‌های فعال دندانپزشکی عمومی، ترمیمی، اندودانتیکس و جراحی پیش از پذیرش اولین بیمار، پس از خروج هر بیمار و در پایان آخرین شیفت کاری اجرا می‌شود تا کیفیت درمان و کنترل عفونت پایدار بماند.',
          en: 'Execute this workflow in every active general, restorative, endodontic, and surgical operatory prior to the first patient, between every patient turnover, and at the conclusion of the final shift to sustain clinical reliability and infection control.',
        },
        sourceIds: ['cdc-infection', 'sturdevant-operative'],
      },
      {
        id: 'gen-room-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت پذیرش بیمار پیش از رفع نقص یونیت یا لایت‌کیور', en: '3. Contraindications to Seating Patients in Unprepared Operatories' },
        body: {
          fa: 'شروع درمان با خطوط آب بدون فلاش، توربین دارای نشت روغن یا چاک شل، ساکشن ضعیف با تله پر، یا لایت‌کیور دارای لنز شکسته، کثیف یا افت تابش زیر آستانه بروشور سازنده (Price 2015) ممنوع است و باید پیش از ورود بیمار رفع یا اتاق جایگزین شود.',
          en: 'Never begin patient care with unflushed waterlines, leaking handpiece chucks, obstructed suction traps, or curing units exhibiting cracked lenses, cured-resin contamination, or radiometer output below manufacturer specifications (Price 2015).',
        },
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-room-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ملاحظات محیطی بیمار، آلرژی شیمیایی و ارگونومی صندلی', en: '4. Patient Environmental Comfort, Chemical Sensitivity & Ergonomics' },
        body: {
          fa: 'پیش از ورود بیمار بوی مواد ضدعفونی را تهویه کرده و روی صندلی خشک بدون باقیمانده رطوبت شیمیایی کاور بگذارید. برای بیماران دچار تنگی نفس، سالمندان یا ویلچری، دسترسی بدون مانع شیلنگ‌ها و ارتفاع ایمن صندلی بررسی می‌شود.',
          en: 'Allow EPA wipe contact times to dry completely and ventilate odors before seating asthmatic or chemically sensitive patients, verify unobstructed entry paths around foot pedals/hoses for elderly or wheelchair patients, and keep safety eyewear accessible.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-room-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. بازرسی کمپرسور، DUWL و رادیومتر لایت‌کیور (Price 2015)', en: '5. Utility Startup, DUWL Flushing & Curing Light Radiometry (Price 2015)' },
        body: {
          fa: 'به بیان پرایس و همکاران (۲۰۱۵)، بسیاری از دستگاه‌های لایت‌کیور مطب در اثر باقی ماندن رزین روی لنز یا افت دیود، نور کافی نمی‌تابانند و موجب ترمیم‌های نیمه‌پخت می‌شوند؛ بنابراین تمیزی سر لنز، تست روزانه رادیومتر و تایید سلامت شیلد نارنجی چشم ضروری است.',
          en: 'As emphasized by Price et al. (2015), chairside curing lights frequently lose effective irradiance from cured composite residue on light guides, damaged sleeves, or LED degradation; daily visual tip inspection, radiometer testing, and intact orange eye shields prevent under-cured restorations.',
        },
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-room-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان کار صبح، بین بیماران و جمع‌بندی پایان روز', en: '6. Morning Startup, Inter-Patient Turnover & End-of-Day Shutdown' },
        body: {
          fa: 'صبح: روشن کردن کمپرسور/وکیوم، پر کردن مخزن آب DUWL و فلاش خطوط آب طبق CDC؛ بین بیماران: خروج کاورها با دستکش، ضدعفونی سطوح لمسی بالینی با رعایت زمان تماس IFU، فلاش هندپیس‌ها بین بیماران و نصب کاورهای جدید؛ پایان روز: مکش محلول آنزیمی غیرکف‌زا در خطوط ساکشن، سرویس تله با PPE کامل و بستن شیرهای اصلی.',
          en: 'Morning: engage utilities, refill treated DUWL bottle, and flush lines per CDC/IFU; Turnover: remove soiled barriers, clean and wipe clinical contact surfaces respecting EPA contact times, flush handpiece lines between patients, and apply fresh barriers; Shutdown: aspirate non-foaming enzymatic suction cleaner, clean/swap vacuum traps wearing utility gloves/eye protection, drain compressor moisture if required, and close main valves.',
        },
        sourceIds: ['cdc-infection', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-room-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفی خروجی نور، آب‌رسانی و فشار مکش', en: '7. Irradiance, Waterline Quality & Suction Performance QC' },
        body: {
          fa: 'پیش از تایید اتاق، ثبات عدد رادیومتر لایت‌کیور، تمیزی اسپری پوآر هوا/آب (بدون تغییر رنگ یا بو)، مکش قوی ساکشن HVE، روشنایی بی‌نقص چراغ یونیت و پایش دوره‌ای میکروبی آب یونیت (DUWL testing) طبق پروتکل کلینیک بررسی می‌شوند.',
          en: 'Confirm consistent curing-light radiometer readings, odor-free clear air/water spray, brisk HVE vacuum draw, shadow-free operatory lamp illumination, and periodic DUWL microbial water-quality monitoring per clinic schedule.',
        },
        sourceIds: ['price-2015-lcu', 'cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-room-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در آماده‌سازی یونیت و ساکشن', en: '8. Common Operatory Startup & Shutdown Errors' },
        body: {
          fa: 'استفاده از شوینده‌های کف‌زا (مانند مایع ظرفشویی یا سفیدکننده خانگی) در خطوط ساکشن که به پمپ وکیوم آسیب می‌زند، فراموش کردن تست لنز لایت‌کیور، چروک کردن درز کاور روی پنجره تابش لایت‌کیور (کاهش شدید نور) و نادیده گرفتن فلاش خطوط بین بیماران از خطاهای رایج هستند.',
          en: 'Aspirating foaming detergents or corrosive household bleach into central suction pumps, ignoring composite smudges on curing light tips, placing wrinkled barrier seams across light-guide emission windows, and skipping inter-patient waterline flushing are common errors.',
        },
        sourceIds: ['price-2015-lcu', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'gen-room-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. رفع افت قدرت ساکشن، افت خروجی لایت‌کیور و نشت یونیت', en: '9. Troubleshooting Weak Suction, Low Radiometer Readings & Leaks' },
        body: {
          fa: 'در افت ناگهانی مکش ساکشن، ابتدا پر بودن تله ذرات یا تاخوردگی شیلنگ بررسی و با دستکش ضخیم سرویس شود؛ در افت عدد رادیومتر، نوک فیبرنوری از رزین پاک و بدون کاور چروک‌شده دوباره تست گردد و در صورت تداوم افت یا خرابی شیر آب/هوا، اتاق تا تعمیر فنی خارج از سرویس اعلام شود.',
          en: 'For weak suction, inspect/replace the vacuum trap wearing utility gloves and check tubing kinks; for low radiometer values, clean cured resin gently from the optical tip per IFU and test with a fresh smooth sleeve; take units with persistent leaks or sub-spec output out of clinical service for repair.',
        },
        sourceIds: ['price-2015-lcu', 'cdc-infection'],
      },
      {
        id: 'gen-room-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی پرتو آبی چشم، بیوهزارد تله ساکشن و الکتریسیته', en: '10. Blue-Light Ocular Safety, Vacuum Trap Biohazard & Utility Safety' },
        body: {
          fa: 'هرگز به پرتو مستقیم یا منعکس‌شده لایت‌کیور بدون فیلتر نارنجی نگاه نکنید (Price 2015). هنگام تخلیه تله ساکشن که حاوی خون، ذرات آمالگام و بیوفیلم است استفاده از دستکش کار ضخیم، ماسک و شیلد صورت الزامی است و پسماند آمالگام مطابق سپراتور و قوانین زیست‌محیطی دفع می‌گردد.',
          en: 'Never look directly at curing-light output without orange filtration (Price 2015). Servicing suction traps containing blood, biofilm, and amalgam debris requires heavy utility gloves, mask, and eye/face protection alongside proper amalgam-separator disposal compliance.',
        },
        sourceIds: ['price-2015-lcu', 'cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-room-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت چک‌لیست روزانه رادیومتر، DUWL و تعمیرات تجهیزات', en: '11. Daily Radiometer, DUWL & Maintenance Logs' },
        body: {
          fa: 'ثبت روزانه نتایج رادیومتر لایت‌کیور، تاییدیه فلاش و تیمار خطوط آب یونیت (DUWL)، سرویس خطوط/تله ساکشن و تیکت‌های تعمیر تجهیزات در دفتر کنترل کیفیت اتاق درمان پیوستگی ایمنی کلینیک را مستند می‌سازد.',
          en: 'Maintain daily clinic QA logs recording curing-light radiometer output checks, DUWL flushing/treatment verification, end-of-day evacuation line maintenance, and biomedical repair tickets.',
        },
        sourceIds: ['price-2015-lcu', 'cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-room-p1',
        text: { fa: 'روشن کردن تجهیزات مرکزی (کمپرسور/پمپ وکیوم/شیر اصلی)، پر کردن مخزن DUWL و فلاش خطوط آب اول صبح طبق CDC و IFU', en: 'Power on compressor/vacuum/main valves, refill treated DUWL bottle, and perform morning waterline purge per CDC/IFU' },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-room-p2',
        text: { fa: 'پاک بودن لنز لایت‌کیور از رزین پخته‌شده، تست خروجی روی رادیومتر (Price 2015) و استقرار شیلد نارنجی چشم', en: 'Inspect curing light tip for resin residue, test irradiance on radiometer (Price 2015), and verify orange eye shield' },
        sourceRef: 'price-2015-lcu',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-room-p3',
        text: { fa: 'بررسی تله ساکشن و نصب کاورهای تمیز یک‌بارمصرف روی دستگیره چراغ، شیلنگ‌ها و لایت‌کیور پیش از ورود بیمار', en: 'Verify clean suction trap and apply fresh impervious barriers on light handles, tubing, and curing unit before patient entry' },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-room-s1',
        text: { fa: 'تست سلامت پوآر هوا/آب، مکش ساکشن HVE و نور متمرکز یونیت، و قرار دادن عینک محافظ بیمار پیش از شروع درمان', en: 'Verify air/water syringe spray, HVE suction draw, overhead lamp, and patient safety eyewear prior to initiating treatment' },
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-room-s2',
        text: { fa: 'بین بیماران: ضدعفونی سطوح لمسی بالینی با دستمال EPA (رعایت زمان تماس)، فلاش خطوط و تعویض کاورها پیش از بیمار بعدی', en: 'Between patients: wipe clinical touch surfaces with EPA disinfectant (full contact time), flush lines, and replace barriers' },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-room-s3',
        text: { fa: 'پایان روز: مکش شوینده آنزیمی غیرکف‌زا در ساکشن، سرویس تله ذرات با PPE کامل (دستکش کار/شیلد) و بستن شیرهای اصلی', en: 'End of day: aspirate non-foaming enzymatic suction cleaner, service vacuum trap in full utility PPE, and shut main utilities' },
        sourceRef: 'cdc-infection',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-room-sec-1',
        title: { fa: 'بخش ۱: بازرسی صبحگاهی، DUWL و کالیبراسیون رادیومتر', en: 'Section 1: Morning Startup, DUWL & Radiometer Inspection' },
        items: [
          {
            id: 'gen-room-p1',
            text: { fa: 'روشن کردن تجهیزات مرکزی (کمپرسور/پمپ وکیوم/شیر اصلی)، پر کردن مخزن DUWL و فلاش خطوط آب اول صبح طبق CDC و IFU', en: 'Power on compressor/vacuum/main valves, refill treated DUWL bottle, and perform morning waterline purge per CDC/IFU' },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-room-p2',
            text: { fa: 'پاک بودن لنز لایت‌کیور از رزین پخته‌شده، تست خروجی روی رادیومتر (Price 2015) و استقرار شیلد نارنجی چشم', en: 'Inspect curing light tip for resin residue, test irradiance on radiometer (Price 2015), and verify orange eye shield' },
            sourceRef: 'price-2015-lcu',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-room-p3',
            text: { fa: 'بررسی تله ساکشن و نصب کاورهای تمیز یک‌بارمصرف روی دستگیره چراغ، شیلنگ‌ها و لایت‌کیور پیش از ورود بیمار', en: 'Verify clean suction trap and apply fresh impervious barriers on light handles, tubing, and curing unit before patient entry' },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-room-sec-2',
        title: { fa: 'بخش ۲: بهره‌برداری ایمن و بازگردانی بین بیماران', en: 'Section 2: Chairside Operation & Inter-Patient Turnover' },
        items: [
          {
            id: 'gen-room-s1',
            text: { fa: 'تست سلامت پوآر هوا/آب، مکش ساکشن HVE و نور متمرکز یونیت، و قرار دادن عینک محافظ بیمار پیش از شروع درمان', en: 'Verify air/water syringe spray, HVE suction draw, overhead lamp, and patient safety eyewear prior to initiating treatment' },
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-room-s2',
            text: { fa: 'بین بیماران: ضدعفونی سطوح لمسی بالینی با دستمال EPA (رعایت زمان تماس)، فلاش خطوط و تعویض کاورها پیش از بیمار بعدی', en: 'Between patients: wipe clinical touch surfaces with EPA disinfectant (full contact time), flush lines, and replace barriers' },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-room-c1',
            text: { fa: 'تهویه بوهای شیمیایی و خشک‌بودن سطوح صندلی، و بررسی چروک‌نبودن کاور روی سر فیبرنوری لایت‌کیور', en: 'Ventilate chemical odors until dry and verify curing light sleeve sits smoothly without wrinkling across emission face' },
            sourceRef: 'price-2015-lcu',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-room-sec-3',
        title: { fa: 'بخش ۳: جمع‌بندی پایان روز، ساکشن و ثبت نگهداری', en: 'Section 3: End-of-Day Evacuation Care & Maintenance Logs' },
        items: [
          {
            id: 'gen-room-s3',
            text: { fa: 'پایان روز: مکش شوینده آنزیمی غیرکف‌زا در ساکشن، سرویس تله ذرات با PPE کامل (دستکش کار/شیلد) و بستن شیرهای اصلی', en: 'End of day: aspirate non-foaming enzymatic suction cleaner, service vacuum trap in full utility PPE, and shut main utilities' },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-room-c2',
            text: { fa: 'خروج اتاق از سرویس در صورت افت غیرقابل اصلاح خروجی لایت‌کیور، نشت آب/هوا یا خرابی چاک هندپیس', en: 'Tag operatory or unit out of service if persistent LCU output drop, water/air leaks, or chuck faults occur' },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-room-c3',
            text: { fa: 'ثبت گزارش روزانه رادیومتر، پایش DUWL، شستشوی ساکشن و تیکت تعمیرات در دفتر نگهداری کلینیک', en: 'Log daily radiometer readings, DUWL checks, evacuation line cleaning, and maintenance tickets in clinic QA ledger' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'ثبت گزارش خطای تجهیزاتی (توربین ضعیف، نشت آب یونیت، افت شدت لایت‌کیور) و خوانش روزانه رادیومتر در دفتر نگهداری کلینیک', en: 'Log daily radiometer checks and any equipment faults (weak handpiece chuck, leaks, low irradiance) in clinic maintenance log' },
    ],
    troubleshooting: [
      { fa: 'افت قدرت مکش ساکشن یا افت شدت نور لایت‌کیور: سرویس تله ساکشن با PPE کامل و پاک کردن کامل سر فیبرنوری لایت‌کیور از رزین چسبیده قبل از تعمیر.', en: 'Weak suction or low curing irradiance: service vacuum trap with PPE and inspect light tip for cured resin residue or sleeve clouding.' },
    ],
    documentation: [
      { fa: 'ثبت چک‌لیست روزانه رادیومتر لایت‌کیور، فلاش خطوط آب و ساکشن و تعمیرات فنی در دفتر نگهداری یونیت', en: 'Record daily radiometer checks, waterline/evacuation line maintenance, and repair tickets in operatory log' },
    ],
    safetyNotes: [
      {
        fa: 'تراکم نور دستگاه لایت‌کیور را روزانه با رادیومتر کنترل کنید (Price 2015)، از شیلد نارنجی چشم استفاده نمایید و تله ساکشن را تنها با دستکش کار ضخیم و محافظ چشم سرویس کنید.',
        en: 'Monitor curing-light output with a radiometer (Price 2015), enforce orange blue-light eye shielding, and wear utility gloves and eye protection when servicing vacuum traps.',
      },
    ],
    commonMistakes: [
      {
        fa: 'استفاده از شوینده کف‌زا در خطوط ساکشن، جا انداختن رزین روی لنز لایت‌کیور، یا فراموشی فلاش صبحگاهی خطوط آب یونیت.',
        en: 'Aspirating foaming cleaners into vacuum lines, curing through resin-fouled LCU tips, or skipping morning DUWL flushing.',
      },
    ],
    sourceIds: ['cdc-infection', 'price-2015-lcu', 'sturdevant-operative', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['room prep', 'operatory setup', 'duwl', 'radiometer', 'daily checklist', 'آماده سازی اتاق درمان'],
  }),
];
