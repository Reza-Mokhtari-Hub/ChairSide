import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ANESTHESIA_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'anesth-instruments-ref',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ابزارهای بی‌حسی موضعی و چیدمان ایمن',
      en: 'Local Anesthesia Instruments & Tray Setup',
    },
    englishTerminology: 'Local Anesthesia Armamentarium',
    description: {
      fa: 'معرفی اجزای سینی تزریق بی‌حسی موضعی شامل سرنگ آسپیره، کارپول، سرسوزن استریل، ژل بی‌حسی موضعی، هولدر درپوش یک‌دستی (Scoop) و اصول بازرسی ایمنی پیش از تزریق.',
      en: 'Armamentarium overview covering aspirating syringe, glass cartridge inspection, sterile needles, topical benzocaine cautions, and one-handed recapping scoop safety.',
    },
    summary: {
      fa: 'چیدمان صحیح سینی تزریق شامل بررسی تیزی هارپون سرنگ، سلامت کارپول شیشه‌ای و استقرار حفره درپوش یک‌دستی برای حذف خطرات آسپیراسیون نادرست و نیدل‌استیک است.',
      en: 'Safe injection staging verifies a sharp harpoon, intact glass cartridge, coaxial needle seal, and one-handed recapping scoop prior to patient care.',
    },
    purpose: {
      fa: 'آماده‌سازی کامل و استاندارد ست تزریق پیش از ورود پزشک به منظور جلوگیری از خطای آسپیراسیون، نشت محلول و جراحت نیدل‌استیک.',
      en: 'Ensure complete, sterile injection setup with reliable aspiration mechanics and sharps-injury prevention.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'Syringe',
    indications: [
      { fa: 'آماده‌سازی استاندارد سینی تزریق برای کلیه بی‌حسی‌های ارتشاحی و بلاک‌های عصبی دندانی', en: 'Standard injection tray staging prior to any dental infiltration or regional nerve block' },
      { fa: 'بازرسی بصری کارپول، سرنگ و آموزش ایمنی پرهیز از نیدل‌استیک کنار یونیت', en: 'Pre-injection visual cartridge/syringe safety verification and sharps-safe tray ergonomics' },
    ],
    contraindications: [
      { fa: 'استفاده از سرنگ با هارپون کند، خم‌شده یا رزوه آسیب‌دیده که امکان آسپیراسیون قابل اطمینان را سلب می‌کند', en: 'Deploying syringes with dull, bent harpoons or stripped hub threads that impair aspiration or cause leakage' },
      { fa: 'کاربرد کارپول دارای ترک شیشه‌ای، حباب هوای بزرگ یا پیستون بیرون‌زده (نشانه یخ‌زدگی قبلی) یا رسوب کدر', en: 'Using cartridges with cracked glass, large freeze bubbles, extruded stoppers, or cloudy precipitates' },
    ],
    requiredInstruments: [
      { fa: 'سرنگ آسپیره فلزی با هارپون سالم و تیز و پیستون روان', en: 'Metallic aspirating syringe with intact, sharp harpoon and smooth thumb ring' },
      { fa: 'هولدر درپوش یک‌دستی (One-handed recapping block / scoop) و سیفتی باکس مقاوم در دسترس', en: 'One-handed needle recapping device / scoop & puncture-resistant sharps container' },
      { fa: 'آینه دهانی و گاز استریل ۲×۲ برای خشک کردن و کنار زدن مخاط', en: 'Mouth mirror & sterile 2x2 gauze for mucosal drying and retraction' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'ژل بی‌حسی موضعی (با رعایت محدودیت سنی و مقدار مصرف طبق هشدار FDA در کودکان خردسال)', en: 'Topical anesthetic gel with cotton applicator (respecting FDA <2y OTC benzocaine ban & minimal dosing)' },
      { fa: 'کارپول بی‌حسی ۱.۸ میلی‌لیتری با تاریخ انقضا، برچسب خوانا و شفافیت تاییدشده', en: 'Inspected 1.8 mL local anesthetic cartridge (unexpired, clear solution, readable label)' },
      { fa: 'سرسوزن استریل تک‌بارمصرف با پلمپ سالم و گیج/طول متناسب با تکنیک', en: 'Sterile single-use dental needle with intact seal matched to injection technique' },
    ],
    equipmentPreparation: [
      { fa: 'استقرار هولدر درپوش یک‌دستی (Scoop) و سیفتی باکس در فاصله دسترس ایمن، و پوشاندن سرنگ آماده با دستمال تمیز پیش از دید بیمار', en: 'Stage one-handed recapping block and sharps container within safe reach and keep loaded syringe covered out of direct sight' },
    ],
    contentSections: [
      {
        id: 'anesth-inst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار استاندارد سینی بی‌حسی موضعی', en: '1. Standardized Local Anesthesia Tray Architecture' },
        body: {
          fa: 'سینی تزریق بی‌حسی موضعی سه جزء بحرانی دارد: سرنگ آسپیره استریل، کارپول شیشه‌ای ۱.۸ میلی‌لیتری و سرسوزن استریل یک‌بارمصرف؛ به همراه گاز خشک‌کننده مخاط، اپلیکاتور ژل موضعی و سیستم ایمنی درپوش‌گذاری تک‌دستی.',
          en: 'A safe dental injection tray pairs three core elements—an autoclaved aspirating syringe, an inspected 1.8 mL cartridge, and a sterile single-use needle—with drying gauze, minimal topical anesthetic, and a one-handed recapping block.',
        },
        sourceIds: ['malamed-anesthesia', 'cdc-infection'],
      },
      {
        id: 'anesth-inst-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد در تزریق‌های سطحی، ارتشاحی و بلاک‌های عصبی', en: '2. Clinical Deployment Across Infiltrations & Blocks' },
        body: {
          fa: 'این پروتکل چیدمان برای هر ویزیت نیازمند بی‌حسی موضعی از درمان‌های ترمیمی و اندودانتیکس تا کشیدن دندان و جراحی پریودنتال ضروری است و مانع تعویض عجولانه ابزار در میانه کار می‌شود.',
          en: 'Standardized pre-staging supports restorative, endodontic, surgical, and periodontal visits while eliminating rushed mid-procedure assembly or unsafe hand-to-hand needle transfers.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-inst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. موارد منع کاربرد کارپول و ابزار معیوب', en: '3. Reject Criteria for Compromised Cartridges & Hardware' },
        body: {
          fa: 'کارپول‌های غوطه‌ور شده در الکل، کارپول‌های با پیستون برجسته (نشانه یخ‌زدگی یا نشت)، و سرنگ‌های دارای هارپون کند هرگز نباید وارد چرخه تزریق شوند؛ همچنین مصرف بنزوکائین OTC در کودکان زیر ۲ سال طبق هشدار FDA ممنوع است.',
          en: 'Reject cartridges immersed in alcohol, exhibiting extruded plungers or freeze bubbles, and syringes with dull harpoons; never use OTC benzocaine products in children under 2 years per FDA warning.',
        },
        sourceIds: ['malamed-anesthesia', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-inst-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. بازرسی سه‌گانه سرنگ، هارپون و سرسوزن', en: '4. Three-Point Inspection of Syringe, Harpoon & Needle' },
        body: {
          fa: 'هارپون باید تیز و هم‌محور باشد تا با فشار ملایم در پیستون لاستیکی قفل شود. سرسوزن باید کاملاً هم‌راستا با محور سرنگ پیچانده شود تا از کج شدن هاب و نشت محلول هنگام تزریق جلوگیری گردد.',
          en: 'Verify a sharp coaxial harpoon before engaging the rubber stopper, then thread the sterile needle straight onto the adapter hub to prevent cross-threading and diaphragm leaks.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-inst-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. کنترل بصری کارپول و مصرف محدود ژل موضعی', en: '5. Cartridge Visual Integrity & Controlled Topical Application' },
        body: {
          fa: 'پیش از بارگذاری کارپول، شفافیت محلول، تاریخ انقضا، برچسب غلظت دارو و سلامت دیافراگم آلومینیومی کنترل می‌شود. ژل بی‌حسی موضعی (مثل بنزوکائین ۲۰٪) تنها در مقدار بسیار کم روی مخاط خشک‌شدۀ ناحیه محدود قرار می‌گیرد.',
          en: 'Verify expiration, clear colorless solution, exact drug label, and intact aluminum cap/diaphragm before loading; dispense topical anesthetic gel sparingly onto dry localized mucosa.',
        },
        sourceIds: ['malamed-anesthesia', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-inst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. چیدمان ارگونومیک سینی، اسکوپ و سیفتی باکس', en: '6. Ergonomic Tray Layout, Scoop Block & Sharps Placement' },
        body: {
          fa: 'هولدر درپوش یک‌دستی روی سطح پایدار کنار یونیت قرار داده می‌شود و سرنگ بارگذاری‌شده تا لحظه استفاده زیر دستمال استریل پوشانده می‌شود تا اضطراب بیمار کاهش یابد.',
          en: 'Anchor the one-handed recapping block on a stable surface beside the clinician/assistant and shield the loaded syringe under a sterile drape until delivery.',
        },
        sourceIds: ['cdc-infection', 'malamed-anesthesia'],
      },
      {
        id: 'anesth-inst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی بارگذاری ایمن و تست یک قطره', en: '7. Safe Syringe Loading & Test-Drop Workflow' },
        body: {
          fa: '۱) قرار دادن کارپول در محفظه سرنگ، ۲) وارد کردن آرام هارپون در پیستون، ۳) پیچاندن سرسوزن، ۴) تست خروج یک قطره جهت باز بودن مسیر بدون پاشش، ۵) درپوش‌گذاری منحصراً با تکنیک تک‌دستی پس از هر تزریق.',
          en: '1) Seat cartridge in barrel, 2) engage harpoon with gentle thumb pressure, 3) thread sterile needle straight, 4) expel 1–2 drops to confirm patency, 5) use one-handed scoop recapping immediately post-injection.',
        },
        sourceIds: ['malamed-anesthesia', 'cdc-infection'],
      },
      {
        id: 'anesth-inst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل کیفی عملکرد پیستون و بازکردن پس از مصرف', en: '8. Pre-Use Mechanical Check & Post-Use Disassembly QC' },
        body: {
          fa: 'حرکت روان پیستون بدون گیر، نبود نشت از دیافراگم هنگام تست قطره و باز کردن ایمن سرسوزن مصرف‌شده به داخل سیفتی باکس پیش از شستشوی اولتراسونیک سرنگ کنترل می‌شود.',
          en: 'Confirm smooth plunger travel and leak-free diaphragm seal before delivery, and unscrew used needles directly into the sharps container using tongs/scoop before reprocessing.',
        },
        sourceIds: ['malamed-anesthesia', 'cdc-infection'],
      },
      {
        id: 'anesth-inst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول چیدمان و کار با سرسوزن', en: '9. Common Loading & Recapping Errors' },
        body: {
          fa: 'درپوش‌گذاری دودستی، خم کردن سرسوزن پیش از تزریق، ضربه شدید به پیستون (خطر ترک یا شکستن شیشه کارپول) و گذاشتن سرنگ بدون پوشش در مسیر دستیار از شایع‌ترین عوامل حادثه هستند.',
          en: 'Two-handed needle recapping, pre-bending needles, slamming the plunger (shattering glass), and leaving uncapped needles loose on trays are leading causes of sharps injuries.',
        },
        sourceIds: ['cdc-infection', 'malamed-anesthesia'],
      },
      {
        id: 'anesth-inst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. عیب‌یابی نشت کارپول و گیر کردن هارپون', en: '10. Troubleshooting Cartridge Leaks & Harpoon Slip' },
        body: {
          fa: 'نشت از دیافراگم معمولاً نشانه کج پیچانده شدن سرسوزن است (سرسوزن تعویض شود)؛ آزاد شدن هارپون هنگام عقب کشیدن شست نشانه کندی هارپون یا نخوردن صحیح آن است و سرنگ باید تعویض گردد.',
          en: 'Diaphragm leakage indicates a cross-threaded hub—replace the needle; harpoon disengagement during aspiration requires swapping to a syringe with a sharp, intact harpoon.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-inst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. حفاظت از جراحت نیدل‌استیک و کنترل عفونت ابزار', en: '11. Sharps Safety, Single-Patient Use & Sterilization' },
        body: {
          fa: 'کارپول و سرسوزن مطلقاً تک‌بیماری هستند و هرگز برای بیمار دوم یا حتی با تعویض سوزن نباید بازمصرف شوند. سرنگ فلزی پس از هر بیمار باید مطابق پروتکل اتوکلاو استریل شود.',
          en: 'Cartridges and needles are strictly single-patient items—never reuse on another patient even with a new needle; autoclave metallic syringes after every patient per clinic/IFU rules.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'anesth-inst-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت خرابی تجهیزات و پروتکل گزارش نیدل‌استیک', en: '12. Defective Hardware Logging & Exposure Protocol' },
        body: {
          fa: 'ثبت گزارش خرابی سرنگ جهت تعمیر و گزارش فوری هرگونه جراحت با سرسوزن آلوده به مسئول کنترل عفونت مطابق پروتکل شغلی مرکز الزامی است.',
          en: 'Tag defective syringes out of service for repair and immediately report any percutaneous sharps exposure per institutional post-exposure protocol.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'anesth-inst-p1',
        text: { fa: 'بازرسی کارپول (تاریخ انقضا، شفافیت، نبود ترک یا حباب بزرگ) و پرهیز از غوطه‌وری کارپول در الکل', en: 'Inspect cartridge (expiration, clear solution, intact glass/stopper) without alcohol immersion' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-inst-p2',
        text: { fa: 'استقرار هولدر درپوش یک‌دستی و سیفتی باکس در دسترس، و پوشاندن سرنگ بارگذاری‌شده دور از دید بیمار', en: 'Stage one-handed scoop and sharps box nearby; shield loaded syringe from patient sight' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'anesth-inst-s1',
        text: { fa: 'بارگذاری کارپول در سرنگ، درگیر کردن هارپون با فشار ملایم و پیچاندن مستقیم سرسوزن استریل روی هاب', en: 'Load cartridge, engage harpoon gently, and thread sterile needle coaxially onto hub' },
        sourceRef: 'malamed-anesthesia',
      },
      {
        id: 'anesth-inst-s2',
        text: { fa: 'تست خروج یک قطره برای اطمینان از باز بودن سوزن و نبود نشت از دیافراگم پیش از تحویل به پزشک', en: 'Expel tiny drop to confirm patency and leak-free diaphragm seal prior to delivery' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-inst-s3',
        text: { fa: 'استفاده انحصاری از تکنیک درپوش‌گذاری تک‌دستی (Scoop) میان مراحل تزریق و باز کردن ایمن سوزن پس از پایان کار', en: 'Enforce strict one-handed scoop recapping between passes and safe needle disposal post-care' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'تایید عملکرد روان پیستون، عدم نشت از دیافراگم و دفع فوری سرسوزن و کارپول در سیفتی باکس پس از اتمام جلسه', en: 'Verify smooth plunger travel, leak-free seal, and immediate sharps-box disposal post-visit' },
    ],
    troubleshooting: [
      { fa: 'نشت محلول از دیافراگم کارپول: سرسوزن کج پیچانده شده است؛ با سرسوزن استریل جدید هم‌محور تعویض کنید. در صورت آزاد شدن هارپون، سرنگ را تعویض نمایید.', en: 'Diaphragm leak indicates cross-threaded hub (replace needle coaxially); slipping harpoon requires switching to a spare sharp-harpoon syringe.' },
    ],
    documentation: [
      { fa: 'گزارش سرنگ‌های معیوب (هارپون کند/رزوه خراب) و ثبت فوری هر مواجهه شغلی نیدل‌استیک مطابق پروتکل کلینیک', en: 'Log defective syringes for maintenance and file immediate reports for any occupational sharps exposure per local policy' },
    ],
    safetyNotes: [
      { fa: 'هرگز از دو دست برای گذاشتن درپوش سرسوزن استفاده نکنید؛ فقط تکنیک تک‌دستی (Scoop) یا سیستم ایمنی مکانیکی مجاز است.', en: 'Never recap needles using two hands; exclusively use a one-handed scoop technique or recapping block.' },
      { fa: 'هر کارپول و سرسوزن فقط برای یک بیمار است؛ بازمصرف برای بیمار دوم حتی با تعویض سوزن خطر انتقال پاتوژن‌های خونی را به همراه دارد.', en: 'Both needle and cartridge are strictly single-patient items; never reuse a cartridge on a second patient.' },
    ],
    commonMistakes: [
      { fa: 'ضربه زدن شدید به حلقه پیستون که باعث شکستن کارپول شیشه‌ای می‌شود، یا خم کردن سرسوزن پیش از تزریق.', en: 'Slamming the harpoon thumb ring (cracking cartridge glass) or pre-bending dental needles.' },
    ],
    sourceIds: ['malamed-anesthesia', 'cdc-infection', 'fda-benzocaine-2018', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['anesthesia', 'armamentarium', 'syringe', 'scoop', 'ابزار بی حسی'],
  }),

  buildGuide({
    id: 'anesth-cartridge-types',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-cartridges',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'انواع کارپول بی‌حسی و انتخاب وازوکانستریکتور',
      en: 'Anesthetic Cartridge Types & Vasoconstrictor Selection',
    },
    englishTerminology: 'Local Anesthetic Formulations & Cartridges',
    description: {
      fa: 'مرجع فارماکولوژی بالینی کارپول‌های ۱.۸ میلی‌لیتری: لیدوکائین ۲٪، آرتیکائین ۴٪، مپیواکائین ۳٪ ساده، پریلوکائین ۴٪ و بوپیواکائین ۰.۵٪ همراه ملاحظات سولفیت، متهموگلوبینمی و تداخلات دارویی و قلبی.',
      en: 'Clinical selection reference for 1.8 mL cartridges (Lidocaine 2%, Articaine 4%, Mepivacaine 3%, Prilocaine 4%, Bupivacaine 0.5%) covering bisulfite preservative, methemoglobinemia, cardiac limits, and drug interactions.',
    },
    summary: {
      fa: 'انتخاب داروی بی‌حسی و نسبت منقبض‌کننده عروق بر اساس مدت درمان مورد نیاز، عمق نفوذ استخوانی، حساسیت سولفیتی، بارداری و تداخلات قلبی-عروقی انجام می‌شود.',
      en: 'Selecting anesthetic formulations and vasoconstrictor ratios balances required pulpal/soft-tissue duration against drug interactions, sulfite allergy, methemoglobinemia risk, and cardiac limits.',
    },
    purpose: {
      fa: 'انتخاب دقیق کارپول بی‌حسی و غلظت وازوکانستریکتور متناسب با نوع مداخله بالینی و منع مصرف‌های دارویی.',
      en: 'Match local anesthetic chemistry and vasoconstrictor concentration to procedural duration and systemic safety limits.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    icon: 'Syringe',
    indications: [
      { fa: 'انتخاب داروی بی‌حسی و نسبت اپی‌نفرین پیش از درمان‌های ترمیمی، اندودانتیکس، جراحی یا پریودنتال', en: 'Selecting anesthetic agent and vasoconstrictor ratio prior to operative, endodontic, surgical, or periodontal care' },
      { fa: 'انتخاب جایگزین بدون وازوکانستریکتور (مپیواکائین ۳٪ ساده) در درمان‌های کوتاه یا منع مصرف اپی‌نفرین و سولفیت', en: 'Selecting plain formulations (3% mepivacaine) for short procedures or true vasoconstrictor/bisulfite contraindications' },
    ],
    contraindications: [
      { fa: 'اپی‌نفرین در پرکاری تیروئید کنترل‌نشده، آریتمی مقاوم، آنژین ناپایدار یا ظرف ۶ ماه پس از سکته قلبی/مغزی اخیر بدون تاییدیه پزشک ممنوع است؛ در مصرف‌کنندگان بتابلاکرهای غیرانتخابی (مانند پروپرانولول) و TCA خطر بحران فشاری وجود دارد', en: 'Avoid epinephrine in uncontrolled hyperthyroidism, unstable angina, refractory arrhythmias, or <6-month recent MI/CVA without clearance; limit/avoid with non-selective beta-blockers or TCAs' },
      { fa: 'پریلوکائین و بنزوکائین در مبتلایان به متهموگلوبینمی مادرزادی/ایدیوپاتیک و آنمی شدید منع مصرف دارند؛ آرتیکائین ۴٪ در کودکان زیر ۴ سال طبق برچسب FDA توصیه نمی‌شود', en: 'Prilocaine/benzocaine are contraindicated in congenital/idiopathic methemoglobinemia; 4% articaine is not recommended under age 4 per FDA labeling' },
    ],
    requiredInstruments: [
      { fa: 'سرنگ آسپیره دندانی استاندارد ۱.۸ میلی‌لیتری', en: 'Standard 1.8 mL dental aspirating syringe' },
    ],
    materials: [
      { fa: 'لیدوکائین ۲٪ با اپی‌نفرین ۱:۱۰۰,۰۰۰ (۳۶ میلی‌گرم در کارپول ۱.۸ میلی‌لیتری)؛ انتخاب خط اول در بارداری با حداقل دوز موثر', en: '2% Lidocaine w/ 1:100,000 epi (36 mg/1.8 mL; preferred first-line agent in pregnancy at lowest effective dose)' },
      { fa: 'آرتیکائین ۴٪ با اپی‌نفرین ۱:۱۰۰,۰۰۰ یا ۱:۲۰۰,۰۰۰ (۷۲ میلی‌گرم در کارپول ۱.۸ میلی‌لیتری)', en: '4% Articaine w/ 1:100,000 or 1:200,000 epi (72 mg/1.8 mL cartridge)' },
      { fa: 'مپیواکائین ۳٪ بدون وازوکانستریکتور (۵۴ میلی‌گرم/کارپول) فاقد آنتی‌اکسیدان سولفیت', en: '3% Mepivacaine plain (54 mg/1.8 mL cartridge; bisulfite-free)' },
      { fa: 'پریلوکائین ۴٪ ساده یا با اپی‌نفرین ۱:۲۰۰,۰۰۰ (۷۲ میلی‌گرم) و بوپیواکائین ۰.۵٪ طولانی‌اثر (۹ میلی‌گرم)', en: '4% Prilocaine (72 mg) & long-acting 0.5% Bupivacaine w/ 1:200k epi (9 mg)' },
    ],
    equipmentPreparation: [
      { fa: 'نگهداری جعبه‌های کارپول در کابینت تاریک و دمای اتاق؛ تفکیک قفسه‌های کارپول‌های ۴٪ از ۲٪ برای پیشگیری از خطای دوز', en: 'Store cartridge packs at room temperature away from light/heat; separate 4% from 2% cartridges to prevent dosing errors' },
    ],
    contentSections: [
      {
        id: 'anesth-cart-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار دارویی کارپول دندانی و نقش وازوکانستریکتور', en: '1. Dental Cartridge Pharmacology & Vasoconstrictor Role' },
        body: {
          fa: 'کارپول استاندارد ۱.۸ میلی‌لیتری شامل نمک بی‌حس‌کننده آمید، آب مقطر، تنظیم‌کننده pH و (در حضور وازوکانستریکتور) آنتی‌اکسیدان سدیم بیسولفیت است. افزودن اپی‌نفرین جذب سیستمیک را کند کرده، مدت و عمق بی‌حسی پالپی را افزایش داده و هموستاز موضعی ایجاد می‌کند.',
          en: 'Standard 1.8 mL dental cartridges combine an amide anesthetic salt with water and, when vasoconstrictor-containing, sodium bisulfite antioxidant. Vasoconstrictors slow systemic absorption, prolong pulpal anesthesia, and enhance surgical hemostasis.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-cart-sec-indications',
        domain: 'indications',
        title: { fa: '۲. ماتریس کاربرد بالینی کارپول‌های متداول', en: '2. Clinical Indications Matrix by Agent' },
        body: {
          fa: 'لیدوکائین ۲٪ + اپی‌نفرین ۱:۱۰۰,۰۰۰ مرجع استاندارد درمان‌های عمومی و بارداری است؛ آرتیکائین ۴٪ برای انفیلتراسیون باکال نفوذ استخوانی بالایی دارد؛ مپیواکائین ۳٪ ساده برای درمان‌های کوتاه و منع مصرف سولفیت/اپی‌نفرین کاربرد دارد؛ بوپیواکائین ۰.۵٪ برای کنترل درد طولانی پس از جراحی بزرگسالان استفاده می‌شود.',
          en: '2% Lidocaine w/ 1:100k epi serves as the general standard (and pregnancy first-line); 4% Articaine excels in buccal infiltration; 3% Mepivacaine plain fits short care or bisulfite/epinephrine avoidance; 0.5% Bupivacaine provides long-acting adult post-surgical analgesia.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace'],
      },
      {
        id: 'anesth-cart-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌های دارویی، سولفیت، بارداری و تداخلات قلبی', en: '3. Systemic Contraindications, Sulfite Sensitivity & Drug Interactions' },
        body: {
          fa: 'در مصرف‌کنندگان بتابلاکرهای غیرانتخابی (پروپرانولول) یا ضدافسردگی‌های سه‌حلقه‌ای، اپی‌نفرین می‌تواند افزایش شدید فشار خون ایجاد کند (سقف قلبی ۰.۰۴ میلی‌گرم اپی‌نفرین یا داروی ساده رعایت شود). پریلوکائین در متهموگلوبینمی و آرتیکائین زیر ۴ سال منع مصرف دارد؛ بوپیواکائین در کودکان زیر ۱۲ سال به دلیل خطر گاز گرفتن بافت نرم توصیه نمی‌شود.',
          en: 'Non-selective beta-blockers and TCAs potentiate epinephrine pressor responses (enforce 0.04 mg cardiac cap or switch to plain mepivacaine). Avoid prilocaine in methemoglobinemia, articaine under age 4, and bupivacaine in young children due to lip-biting risk.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-cart-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. تطابق سرنگ آسپیره و خوانایی برچسب کارپول', en: '4. Syringe Compatibility & Direct Label Verification' },
        body: {
          fa: 'پیش از بارگذاری کارپول ۱.۸ میلی‌لیتری (یا ۱.۷ میلی‌لیتری در برخی برندها) در سرنگ فلزی، برچسب شیشه‌ای باید مستقیماً از نظر نام دارو و غلظت خوانده شود تا اتکا به رنگ‌بندی غیراستاندارد رخ ندهد.',
          en: 'Confirm cartridge fit (1.8 mL vs. 1.7 mL on select brands) and always read printed glass labels directly rather than relying solely on color bands.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-cart-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. پروفیل میلی‌گرم در هر کارپول (Mg per Cartridge)', en: '5. Milligram Content Reference per 1.8 mL Cartridge' },
        body: {
          fa: 'دانستن محتوای دقیق هر کارپول خطای مسمومیت را حذف می‌کند: لیدوکائین ۲٪ = ۳۶ میلی‌گرم، مپیواکائین ۳٪ = ۵۴ میلی‌گرم، آرتیکائین ۴٪ و پریلوکائین ۴٪ = ۷۲ میلی‌گرم، و بوپیواکائین ۰.۵٪ = ۹ میلی‌گرم؛ هر کارپول ۱:۱۰۰,۰۰۰ حاوی ۰.۰۱۸ میلی‌گرم اپی‌نفرین است.',
          en: 'Exact drug loads per 1.8 mL cartridge: 2% Lidocaine = 36 mg, 3% Mepivacaine = 54 mg, 4% Articaine/Prilocaine = 72 mg, 0.5% Bupivacaine = 9 mg; 1:100,000 epi provides 0.018 mg epinephrine/cartridge.',
        },
        sourceIds: ['malamed-anesthesia', 'haas-2002-la'],
      },
      {
        id: 'anesth-cart-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. شرایط نگهداری و ممنوعیت غوطه‌وری در الکل', en: '6. Controlled Storage & Prohibition of Alcohol Soaking' },
        body: {
          fa: 'کارپول‌ها در محیط تاریک و خنک (دمای اتاق) نگهداری می‌شوند. غوطه‌وری در الکل یا ضدعفونی‌کننده‌های سرد ممنوع است زیرا از دیافراگم لاستیکی نیمه‌تراوا به داخل محلول نفوذ کرده و باعث نوروپاتی و سوزش بافتی می‌شود.',
          en: 'Keep cartridges in light-shielded room-temperature storage; never soak in alcohol or cold sterilants because chemicals diffuse across the semipermeable rubber diaphragm.',
        },
        sourceIds: ['malamed-anesthesia', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'anesth-cart-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی انتخاب و کنترل پیش‌مصرف کارپول', en: '7. Chairside Cartridge Verification Sequence' },
        body: {
          fa: 'تطبیق نام دارو و غلظت با وضعیت سیستمیک و وزن بیمار، بررسی سقف اپی‌نفرین (۰.۰۴ میلی‌گرم در بیمار قلبی پرخطر)، خواندن مستقیم برچسب با صدای بلند هنگام بارگذاری و دفع فوری کارپول نیمه‌مصرف‌شده در پایان ویزیت.',
          en: 'Match agent and ratio to weight and medical history, enforce cardiac epinephrine limits (0.04 mg), read glass label aloud on loading, and discard partially used cartridges after the visit.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace'],
      },
      {
        id: 'anesth-cart-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل کیفیت چرخش موجودی و مصرف تک‌بیماری', en: '8. FIFO Inventory & Single-Patient Cartridge QC' },
        body: {
          fa: 'رعایت چرخش موجودی بر پایه تاریخ انقضا، دور انداختن فوری کارپول‌های قهوه‌ای‌شده یا دارای پیستون بیرون‌زده، و ممنوعیت اکید بازمصرف کارپول باقی‌مانده برای بیمار بعدی.',
          en: 'Rotate stock by expiration (FIFO), discard discolored/oxidized epinephrine cartridges immediately, and enforce strict single-patient cartridge disposal.',
        },
        sourceIds: ['cdc-infection', 'malamed-anesthesia'],
      },
      {
        id: 'anesth-cart-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای رایج فارماکولوژیک و نگهداری کارپول', en: '9. Common Cartridge Selection & Storage Mistakes' },
        body: {
          fa: 'داغ کردن بیش‌ازحد کارپول در گرم‌کن (تخریب اپی‌نفرین و کاهش pH)، یکسان پنداشتن کارپول ۴٪ آرتیکائین (۷۲mg) با ۲٪ لیدوکائین (۳۶mg) و تجویز بی‌ملاحظه وازوکانستریکتور در بیمار قلبی ناپایدار.',
          en: 'Overheating cartridges in warmers (degrading epinephrine), equating 72 mg 4% articaine cartridges with 36 mg 2% lidocaine, and exceeding cardiac epinephrine caps.',
        },
        sourceIds: ['malamed-anesthesia', 'haas-2002-la'],
      },
      {
        id: 'anesth-cart-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. عیب‌یابی کوتاهی مدت بی‌حسی یا سوزش شدید', en: '10. Troubleshooting Short Duration or Burning on Injection' },
        body: {
          fa: 'سوزش شدید هنگام تزریق یا کوتاه بودن مدت اثر اغلب ناشی از تخریب حرارتی/تاریخ‌گذشته اپی‌نفرین، آلودگی الکلی کارپول یا pH اسیدی بافت التهابی است؛ کارپول با دسته جدید جایگزین و سرعت تزریق آهسته شود.',
          en: 'Severe burning or short duration points to degraded/expired vasoconstrictor, disinfectant contamination, or local tissue acidosis; swap to a fresh unexpired lot and inject slowly.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-cart-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ملاحظات ایمنی حساسیت سولفیت، متهموگلوبینمی و پارستزی', en: '11. Sulfite Allergy, Methemoglobinemia & Block Paresthesia Safety' },
        body: {
          fa: 'تمام محلول‌های دارای وازوکانستریکتور حاوی بیسولفیت هستند (در حساسیت واقعی به سولفیت فقط کارپول ساده انتخاب شود). برای بلاک IANB بسیاری منابع لیدوکائین ۲٪ را به غلظت ۴٪ جهت کاهش خطر احتمالی پارستزی ترجیح می‌دهند.',
          en: 'All vasoconstrictor solutions contain bisulfite preservative (use plain 3% mepivacaine for true sulfite allergy). Many guidelines prefer 2% lidocaine over 4% solutions for deep IANB nerve blocks.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace'],
      },
      {
        id: 'anesth-cart-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی نام ژنریک، غلظت و وازوکانستریکتور', en: '12. Charting Agent, Percentage & Total Milligrams' },
        body: {
          fa: 'ثبت دقیق نام ژنریک دارو، درصد، نسبت وازوکانستریکتور، مجموع میلی‌گرم تزریق‌شده و محدودیت لحاظ‌شده در پرونده بیمار.',
          en: 'Record exact generic drug, % concentration, vasoconstrictor ratio, total mg administered, and any cardiac/medical limit applied.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'anesth-cart-p1',
        text: { fa: 'تطبیق نام دارو، درصد غلظت و نسبت وازوکانستریکتور روی شیشه کارپول با طرح درمان و تداخلات سیستمیک', en: 'Read cartridge glass label directly (agent, %, vasoconstrictor ratio) against treatment plan and drug interactions' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'anesth-cart-s1',
        text: { fa: 'نگهداری کارپول‌ها در دمای اتاق دور از نور و خودداری کامل از غوطه‌ور کردن در الکل یا محلول استریل سرد', en: 'Store cartridges at room temperature away from light; never soak in alcohol or cold sterilants' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-cart-s2',
        text: { fa: 'رعایت سقف اپی‌نفرین در بیماران قلبی/تداخل دارویی (۰.۰۴ میلی‌گرم) یا انتخاب کارپول ۳٪ مپیواکائین ساده در منع مصرف', en: 'Enforce cardiac/interaction epinephrine cap (0.04 mg) or switch to 3% plain mepivacaine when contraindicated' },
        sourceRef: 'little-falace',
        critical: true,
      },
      {
        id: 'anesth-cart-s3',
        text: { fa: 'تاییدیه شفاهی غلظت و حجم دارو پیش از بارگذاری و دور انداختن کارپول باقی‌مانده بلافاصله پس از اتمام ویزیت', en: 'Confirm concentration aloud prior to loading and discard remaining cartridge strictly single-patient use' },
        sourceRef: 'cdc-infection',
      },
    ],
    qualityControl: [
      { fa: 'دفع ایمن کارپول باقی‌مانده تک‌بیماری و تطبیق موجودی قفسه بر اساس تاریخ انقضا بدون تغییر رنگ محلول', en: 'Strict single-patient disposal of partial cartridges and routine shelf inspection for clear unexpired lots' },
    ],
    troubleshooting: [
      { fa: 'کوتاهی غیرمنتظره مدت بی‌حسی: بررسی تاریخ انقضا، نحوه نگهداری (تخریب گرمایی اپی‌نفرین) و التهاب موضعی بافت هدف.', en: 'Short anesthetic duration: inspect storage/expiration for heat-degraded epinephrine and assess local tissue acidity.' },
    ],
    documentation: [
      { fa: 'ثبت دقیق نام ژنریک، درصد غلظت، نسبت وازوکانستریکتور و مجموع میلی‌گرم تزریق‌شده در پرونده بیمار', en: 'Record generic agent, % concentration, vasoconstrictor ratio, and total mg delivered in patient chart' },
    ],
    safetyNotes: [
      { fa: 'محلول‌های حاوی اپی‌نفرین دارای سدیم بیسولفیت هستند؛ در حساسیت شدید سولفیتی از کارپول ساده فاقد وازوکانستریکتور استفاده کنید.', en: 'Vasoconstrictor cartridges contain sodium bisulfite; use plain formulations in true sulfite hypersensitivity.' },
      { fa: 'کارپول‌ها را در الکل غوطه‌ور نکنید؛ نفوذ الکل از دیافراگم لاستیکی می‌تواند آسیب شدید بافتی و عصبی ایجاد کند.', en: 'Never immerse cartridges in alcohol; diffusion across the diaphragm risks severe tissue/nerve irritation.' },
    ],
    commonMistakes: [
      { fa: 'ذخیره کارپول در گرم‌کن با دمای بالا که باعث تخریب اپی‌نفرین و افت pH می‌شود، یا اشتباه گرفتن دوز کارپول ۴٪ با ۲٪.', en: 'Overheating cartridges in warmers or failing to double mg accounting for 4% (72 mg) vs. 2% (36 mg) cartridges.' },
    ],
    sourceIds: ['malamed-anesthesia', 'little-falace', 'haas-2002-la', 'fda-benzocaine-2018', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['cartridge', 'lidocaine', 'articaine', 'mepivacaine', 'prilocaine', 'کارپول'],
  }),

  buildGuide({
    id: 'anesth-syringe-types',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-syringes',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'انواع سرنگ‌های دندانی و کنترل آسپیراسیون',
      en: 'Dental Syringe Types & Aspiration Check',
    },
    englishTerminology: 'Breech-Loading & Self-Aspirating Syringes',
    description: {
      fa: 'مقایسه کاربردی سرنگ‌های آسپیره فلزی هارپون‌دار (Breech-loading)، سرنگ‌های خودآسپیره دیافراگمی، و سرنگ‌های فشار بالای داخل لیگامانی (PDL) به همراه تکنیک استاندارد آسپیراسیون دو صفحه‌ای.',
      en: 'Functional comparison of breech-loading harpoon syringes, self-aspirating syringes, and high-pressure shielded PDL devices with two-plane aspiration verification.',
    },
    summary: {
      fa: 'هدف اصلی از انتخاب و بازرسی سرنگ، تضمین امکان آسپیراسیون منفی و مطمئن پیش از تزریق محلول در بلاک‌های تنه عصبی برای پیشگیری از تزریق داخل عروقی است.',
      en: 'Reliable aspiration mechanics prevent inadvertent intravascular delivery during nerve blocks; always test aspiration in two planes before depositing anesthetic.',
    },
    purpose: {
      fa: 'انتخاب و بازرسی عملکردی سرنگ برای دستیابی به آسپیراسیون مطمئن پیش از هر تزریق و پیشگیری از شکستگی کارپول.',
      en: 'Select and inspect dental syringes to guarantee reliable aspiration and glass-cartridge containment before injection.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'Syringe',
    indications: [
      { fa: 'تمامی تزریق‌های بلاک عصبی و انفیلتراسیون که نیازمند تایید آسپیراسیون منفی پیش از تخلیه محلول هستند', en: 'All intraoral nerve blocks and infiltrations requiring verified negative aspiration prior to solution deposition' },
      { fa: 'انتخاب سرنگ PDL دارای غلاف محافظ کارپول هنگام نیاز به بی‌حسی تکمیلی داخل لیگامانی یا بیماران اختلال انعقادی (تحت نظر طرح بالینی)', en: 'Selecting a shielded PDL syringe when supplemental intraligamentary anesthesia is indicated' },
    ],
    contraindications: [
      { fa: 'کاربرد سرنگ‌های فاقد قابلیت آسپیراسیون در بلاک‌های تنه عصبی (نظیر IANB یا PSA) با ریسک بالای تزریق داخل عروقی ممنوع است', en: 'Non-aspirating syringes are contraindicated for deep nerve blocks (IANB/PSA) with high positive-aspiration rates' },
      { fa: 'استفاده از سرنگ فشار بالای PDL در دندان‌های شیری نزدیک جوانه دندان دائمی یا بدون غلاف محافظ کارپول در برابر شکستن شیشه', en: 'Applying high-pressure PDL syringes indiscriminately on primary teeth over developing permanent tooth buds or without protective barrel sleeve' },
    ],
    requiredInstruments: [
      { fa: 'سرنگ فلزی آسپیره استاندارد (Breech-loading metallic harpoon syringe)', en: 'Breech-loading metallic harpoon syringe' },
      { fa: 'سرنگ خودآسپیره (Self-aspirating) یا سرنگ فشار قوی PDL مجهز به غلاف محافظ کارپول', en: 'Self-aspirating syringe or shielded high-pressure PDL syringe' },
    ],
    materials: [
      { fa: 'کارپول ۱.۸ میلی‌لیتری سازگار با پیستون سالم و سرسوزن استریل مناسب', en: 'Compatible 1.8 mL cartridge & sterile dental needle' },
    ],
    equipmentPreparation: [
      { fa: 'تست حرکت آزاد پیستون، سلامت رزوه آداپتور سرسوزن و تیزی نوک هارپون پس از هر سیکل اتوکلاو', en: 'Verify smooth thumb-ring movement, intact hub threads, and sharp harpoon tip after every autoclave cycle' },
    ],
    contentSections: [
      {
        id: 'anesth-syr-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق ایمنی سرنگ‌های آسپیره در دندانپزشکی', en: '1. Safety Rationale for Aspirating Dental Syringes' },
        body: {
          fa: 'میزان آسپیراسیون مثبت عروقی در بلاک‌های عمیق فکی (مانند IANB و PSA) قابل توجه است؛ بنابراین تنها سرنگ‌های دارای سازوکار قابل اتکای آسپیراسیون پیش از تزریق محلول ایمنی بیمار را در برابر LAST و واکنش‌های همودینامیک تضمین می‌کنند.',
          en: 'Positive intravascular aspiration rates are clinically significant during deep blocks (IANB, PSA); only verified aspirating mechanisms protect patients from intravascular LAST and cardiovascular spikes.',
        },
        sourceIds: ['malamed-anesthesia', 'asra-last-2020'],
      },
      {
        id: 'anesth-syr-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مقایسه سه سیستم رایج سرنگ دندانی', en: '2. Clinical Comparison of Syringe Architectures' },
        body: {
          fa: 'سرنگ فلزی هارپون‌دار استانداردترین ابزار برای بلاک و انفیلتراسیون است؛ سرنگ خودآسپیره با ارتجاع دیافراگم و بدون کشیدن شست آسپیره می‌کند؛ سرنگ PDL دارای جک اهرمی فشار بالا و غلاف محافظ شیشه برای تزریق لیگامانی محدود است.',
          en: 'Harpoon metallic syringes deliver active pullback aspiration; self-aspirating units use diaphragm elastic rebound without harpoons; PDL syringes pair mechanical leverage with a protective sleeve for intraligamentary supplementation.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های سرنگ فشار قوی و غیرآسپیره', en: '3. Limitations of PDL & Non-Aspirating Syringes' },
        body: {
          fa: 'سرنگ‌های فاقد قابلیت آسپیراسیون برای بلاک‌های عمیق مجاز نیستند. سرنگ PDL به دلیل فشار بالای تخلیه، نباید در بافت ملتهب یا روی دندان شیری با فشار زیاد روی جوانه دائمی زیرین به کار رود.',
          en: 'Never use non-aspirating systems for nerve blocks. Avoid forceful PDL injection in acute infection or primary teeth near permanent successors (risk of enamel hypoplasia).',
        },
        sourceIds: ['malamed-anesthesia', 'aapd-manual'],
      },
      {
        id: 'anesth-syr-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. بازرسی مکانیکی هارپون، پیستون و آداپتور نوک', en: '4. Mechanical Check: Harpoon, Piston Rod & Hub Adapter' },
        body: {
          fa: 'هارپون خم‌شده یا کند در پیستون گیر نمی‌کند و باعث آسپیراسیون منفی کاذب می‌شود؛ آداپتور سست یا ساییده‌شده سرسوزن نیز عامل نشت محلول به داخل دهان و افت دوز واقعی است.',
          en: 'Bent or dull harpoons slip out of stoppers creating false-negative aspiration, while worn needle adapters cause cross-threading and intraoral drug leakage.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. تناسب کارپول و پوشش محافظ شیشه', en: '5. Cartridge Fit & Protective Glass Sleeving' },
        body: {
          fa: 'در سیستم PDL به علت فشار مکانیکی بسیار بالا روی بدنه شیشه، وجود غلاف فلزی یا پلی‌کربنات سالم دور کارپول برای محافظت از بیمار و تیم درمان در برابر خرده‌شیشه ضروری است.',
          en: 'Because PDL syringes generate high internal cartridge pressure, an intact protective barrel sleeve or Mylar-wrapped cartridge is essential against glass fracture.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی پس از اتوکلاو و بررسی قفل بارگذاری', en: '6. Post-Sterilization Readiness & Breech-Load Check' },
        body: {
          fa: 'پیش از بارگذاری کارپول، حرکت آزاد پیستون و باز و بسته شدن قفل جانبی/انتهایی سرنگ کنترل می‌شود و بقایای کلسیم یا زنگ‌زدگی از آداپتور نوک پاک می‌گردد.',
          en: 'Check smooth piston sliding and breech/hub tightness after autoclaving; discard corroded or sticky spring mechanisms.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'anesth-syr-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. تکنیک آسپیراسیون دو صفحه‌ای (Two-Plane Aspiration)', en: '7. Two-Plane Aspiration Protocol' },
        body: {
          fa: 'پس از رسیدن نوک سرسوزن به هدف: ۱) کشیدن آرام حلقه شست (۱-۲ میلی‌متر) برای بررسی نبود خون در کارپول، ۲) چرخش سرنگ حدود ۴۵ درجه و آسپیراسیون دوم برای اطمینان از تکیه نداشتن اریب سوزن به دیواره رگ.',
          en: 'At target depth: 1) gently pull back thumb ring 1–2 mm checking cartridge clarity, 2) rotate syringe ~45° and re-aspirate to confirm the needle bevel is not suctioned against a vessel wall.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. معیارهای پذیرش کارکرد سرنگ و نگهداری اهرم PDL', en: '8. Functional Syringe QC & PDL Maintenance' },
        body: {
          fa: 'تست حباب هوای ریز در کارپول حین کشش پیستون نشان‌دهنده درگیری موفق هارپون است. سرنگ‌های با هارپون غیرقابل اعتماد فوراً برای تعویض از چرخه درمان خارج می‌شوند.',
          en: 'Observation of a small deflection bubble during gentle pullback confirms proper harpoon engagement; retire unreliable syringes promptly for service.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول هنگام آسپیراسیون و استفاده از PDL', en: '9. Common Aspiration & PDL Mistakes' },
        body: {
          fa: 'کشیدن شدید حلقه شست و جدا شدن هارپون از پیستون، تزریق سریع فشار بالا در PDL (ایجاد درد و اکستروژن/نکروز لیگامان)، و تکیه بر سوزن خیلی باریک ۳۰G برای بلاک‌های تنه عصبی.',
          en: 'Yanking thumb rings aggressively (pulling harpoons loose), rapid forceful PDL triggers causing ligament necrosis, and trusting 30G needles for high-aspiration blocks.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. عیب‌یابی آسپیراسیون مثبت یا منفی کاذب', en: '10. Troubleshooting Positive vs. False-Negative Aspiration' },
        body: {
          fa: 'در صورت مشاهده جریان خون داخل کارپول (آسپیراسیون مثبت)، تزریق نباید آغاز شود؛ عمق سوزن اندکی اصلاح یا کارپول کدر با یک کارپول جدید تعویض و آسپیراسیون دوصفحه‌ای تکرار می‌شود.',
          en: 'If blood enters the cartridge (positive aspiration), abort injection immediately, withdraw/reposition slightly, swap blood-clouded cartridges, and repeat two-plane aspiration.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-syr-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از تزریق داخل عروقی و سمیت سیستمیک (LAST)', en: '11. Preventing Intravascular Injection & LAST' },
        body: {
          fa: 'آسپیراسیون دوصفحه‌ای منفی همراه با تزریق بسیار آهسته مهم‌ترین سد پیشگیری از تزریق داخل عروقی و بروز فوری سمیت سیستمیک عصبی و قلبی است.',
          en: 'Two-plane negative aspiration coupled with slow injection rate forms the primary barrier against inadvertent intravascular bolus and rapid LAST onset.',
        },
        sourceIds: ['malamed-anesthesia', 'asra-last-2020'],
      },
      {
        id: 'anesth-syr-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت نتیجه آسپیراسیون و نوع سیستم تزریق', en: '12. Charting Aspiration Status & Syringe Technique' },
        body: {
          fa: 'ثبت نتیجه آسپیراسیون (منفی یا مثبت همراه تغییر موقعیت/کارپول) و تکنیک تکمیلی PDL در یادداشت بالینی بیمار.',
          en: 'Record aspiration result (negative, or positive requiring replacement/repositioning) and any supplemental PDL technique in the clinical anesthesia note.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'anesth-syr-p1',
        text: { fa: 'بررسی سلامت رزوه نوک سرنگ، پیستون صاف و تیزی هارپون پس از اتوکلاو پیش از بارگذاری کارپول', en: 'Inspect syringe needle adapter threads, straight piston rod, and sharp harpoon post-autoclave' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'anesth-syr-s1',
        text: { fa: 'عقب کشیدن آرام حلقه شست به اندازه ۱ تا ۲ میلی‌متر، چرخش ۴۵ درجه و تکرار آسپیراسیون در صفحه دوم', en: 'Gently pull back thumb ring 1–2 mm, rotate bevel 45°, and repeat aspiration in a second plane' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-syr-s2',
        text: { fa: 'در صورت مشاهده خون در کارپول (آسپیراسیون مثبت): توقف فوری تزریق، تغییر موقعیت و تعویض کارپول/سرسوزن پیش از ادامه', en: 'If blood appears in cartridge (positive aspiration): halt immediately, reposition, and replace blood-tinged cartridge' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-syr-s3',
        text: { fa: 'در استفاده از سرنگ PDL: حصول اطمینان از نصب غلاف محافظ کارپول و اعمال فشار آهسته و کنترل‌شده', en: 'When using a PDL syringe, confirm protective glass sleeve is secured and deliver slow controlled increments' },
        sourceRef: 'malamed-anesthesia',
      },
    ],
    qualityControl: [
      { fa: 'خروج از سرویس سرنگ‌های دارای هارپون کند یا قفل معیوب و برس زدن رزوه آداپتور نوک سرنگ در شستشو', en: 'Retire syringes with bent/dull harpoons for service and brush adapter threads during decontamination' },
    ],
    troubleshooting: [
      { fa: 'آسپیراسیون منفی کاذب به علت جداشدن هارپون یا استفاده از سوزن باریک ۳۰G: سرنگ و سوزن ۲۵G/27G را در دو صفحه چک کنید.', en: 'Suspected false-negative aspiration from slipped harpoon or narrow 30G gauge: re-seat harpoon or use 25G/27G needle for deep blocks.' },
    ],
    documentation: [
      { fa: 'ثبت نتیجه آسپیراسیون (منفی یا مثبت همراه تعویض کارپول) در یادداشت بی‌حسی بیمار', en: 'Record aspiration outcome (negative vs. positive requiring cartridge swap) in clinical anesthesia note' },
    ],
    safetyNotes: [
      { fa: 'همیشه پیش از تزریق در دو صفحه عمود بر هم آسپیره کنید؛ تزریق داخل عروقی خطر سمیت سیستمیک (LAST) را به شدت بالا می‌برد.', en: 'Always aspirate in two perpendicular planes before depositing anesthetic; intravascular bolus dramatically elevates LAST risk.' },
    ],
    commonMistakes: [
      { fa: 'عقب کشیدن شدید حلقه انگشت شست که باعث جدا شدن هارپون از پیستون می‌شود، یا استفاده از سرنگ بدون غلاف محافظ در PDL.', en: 'Pulling the thumb ring excessively hard (disengaging harpoon) or operating a PDL syringe without a glass shield.' },
    ],
    sourceIds: ['malamed-anesthesia', 'asra-last-2020', 'cdc-infection', 'aapd-manual', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['syringe', 'aspirating', 'pdl', 'سرنگ بی حسی'],
  }),

  buildGuide({
    id: 'anesth-ianb',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-needles',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'انتخاب سرسوزن (گیج و طول) و تکنیک بلاک آلوئولار تحتانی (IANB)',
      en: 'Needle Types, Gauge Selection & IANB Protocol',
    },
    englishTerminology: 'Needle Selection & Inferior Alveolar Nerve Block',
    description: {
      fa: 'راهنمای کامل انتخاب گیج و طول سرسوزن (۲۵G، ۲۷G، ۳۰G؛ بلند ۳۲ میلی‌متری در برابر کوتاه ۲۰ میلی‌متری) به همراه لندمارک‌های آناتومیک، عمق ورود، آسپیراسیون دو صفحه‌ای و تزریق آهسته بلاک IANB.',
      en: 'Complete needle gauge/length selection (25G/27G/30G; 32 mm long vs. 20 mm short) paired with anatomical landmarks, two-plane aspiration, and slow 60-second deposition for IANB.',
    },
    summary: {
      fa: 'در بلاک IANB به دلیل عمق بافتی ۲۰ تا ۲۵ میلی‌متری و میزان بالای آسپیراسیون مثبت، استفاده از سرسوزن بلند ۲۵G یا ۲۷G بدون فرو بردن تا هاب و تزریق آهسته ۶۰ ثانیه‌ای الزامی است.',
      en: 'IANB demands a 25G or 27G long needle (32 mm) reaching ~20–25 mm bony contact without burying to the hub, two-plane aspiration, and slow 60-second injection.',
    },
    purpose: {
      fa: 'بهینه‌سازی دقت آناتومیک و آسپیراسیون، پیشگیری از شکستگی سرسوزن و دستیابی ایمن به بی‌حسی مندیبولار.',
      en: 'Optimize aspiration reliability, minimize needle deflection/fracture, and achieve profound mandibular anesthesia safely.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'Syringe',
    indications: [
      { fa: 'درمان‌های ترمیمی، اندودانتیکس، پریودنتال یا کشیدن دندان‌های مندیبولار نیازمند بی‌حسی عمقی تنه عصب آلوئولار تحتانی و لینگوال', en: 'Restorative, endodontic, periodontal, or surgical procedures on mandibular teeth requiring IAN and lingual nerve anesthesia' },
    ],
    contraindications: [
      { fa: 'تزریق مستقیم از میان ناحیه عفونی یا سلولیت فعال (خطر گسترش عفونت و کاهش اثر بی‌حسی به دلیل pH اسیدی)', en: 'Injecting directly through active infection/cellulitis (risk of bacterial spread and acidic failure)' },
      { fa: 'بلاک‌های عمیق مندیبولار در اختلالات شدید انعقادی یا هموفیلی بدون جایگزینی فاکتور انعقادی (خطر هماتوم فضای پتریگومندیبولار و انسداد راه هوایی)', en: 'Deep nerve blocks in severe uncompensated coagulopathy/hemophilia without factor replacement (airway hematoma hazard)' },
    ],
    patientFactors: [
      { fa: 'بررسی کلاس ASA و داروهای ضدانعقاد؛ در کودکان خط اکلوزال پایین‌تر و فورامن مندیبولار هم‌سطح یا پایین‌تر از پلان اکلوزال قرار دارد (برخلاف ۶–۱۰ میلی‌متر بالاتر در بزرگسالان)', en: 'Screen ASA status and anticoagulants; in children, the mandibular foramen sits near or below the occlusal plane rather than 6–10 mm above it' },
      { fa: 'در بیماران مضطرب یا کودکان خردسال، از مصرف بنزوکائین بدون نسخه زیر ۲ سال اکیداً پرهیز و مراقب نشانه‌های گزش لب بعد از بلاک باشید', en: 'Strictly follow FDA <2y OTC benzocaine prohibition and counsel pediatric caregivers on post-IANB lip/tongue biting prevention' },
    ],
    requiredInstruments: [
      { fa: 'سرنگ آسپیره دندانی', en: 'Aspirating dental syringe' },
      { fa: 'سرسوزن بلند ۲۵G یا ۲۷G (طول ۳۲ میلی‌متر) برای بلاک IANB و گولگیتس/وزیرانی', en: 'Long 25G or 27G needle (32 mm) for IANB/Gow-Gates' },
      { fa: 'سرسوزن کوتاه ۲۷G یا ۳۰G (۲۰-۲۵ میلی‌متر) برای انفیلتراسیون سطحی', en: 'Short 27G or 30G needle (20–25 mm) for infiltration' },
    ],
    materials: [
      { fa: 'مقدار بسیار کم ژل بی‌حسی موضعی روی پنبه خشک‌کننده مخاط (رعایت هشدار FDA درباره بنزوکائین)', en: 'Minimal topical anesthetic gel on dry mucosa (observing FDA benzocaine cautions)' },
      { fa: 'کارپول لیدوکائین ۲٪ با اپی‌نفرین ۱:۱۰۰,۰۰۰', en: '2% Lidocaine with 1:100,000 epinephrine' },
      { fa: 'کارپول آرتیکائین ۴٪ جهت انفیلتراسیون باکال تکمیلی مولر پایین در صورت نیاز', en: '4% Articaine for supplemental mandibular buccal infiltration if indicated' },
    ],
    equipmentPreparation: [
      { fa: 'نصب هم‌محور سرسوزن بلند ۲۵G یا ۲۷G (۳۲ میلی‌متر) روی سرنگ آسپیره، تست قطره، و آماده‌سازی ساکشن و گاز خشک‌کننده', en: 'Mount sterile 25G/27G long needle (32 mm) coaxially on aspirating syringe and stage dry 2x2 gauze and suction' },
    ],
    contentSections: [
      {
        id: 'anesth-ianb-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبانی آناتومیک فضای پتریگومندیبولار و انتخاب سوزن', en: '1. Pterygomandibular Space Anatomy & Needle Rationale' },
        body: {
          fa: 'بلاک آلوئولار تحتانی با رساندن محلول به نزدیکی فورامن مندیبولار، همزمان عصب آلوئولار تحتانی و (هنگام خروج) عصب لینگوال را بی‌حس می‌کند. ضخامت بافتی نیازمند سرسوزن بلند ۳۲ میلی‌متری و گیج ۲۵ یا ۲۷ برای کنترل انحراف و آسپیراسیون مطمئن است.',
          en: 'The IANB deposits anesthetic near the mandibular foramen to anesthetize the inferior alveolar and lingual nerves. Reaching 20–25 mm tissue depth safely requires a 32 mm long 25G or 27G needle to minimize deflection and permit reliable aspiration.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های بلاک IANB و عصب باکال بلند', en: '2. Clinical Indications for IANB & Long Buccal Supplement' },
        body: {
          fa: 'مناسب برای درمان‌های تهاجمی ربع فک پایین (از مولرها تا خط وسط)؛ برای کار با کلمپ رابردم یا کشیدن مولر پایین، بی‌حسی تکمیلی عصب باکال بلند در چین موکوباکال دیستال نیز اضافه می‌شود.',
          en: 'Indicated for unilateral mandibular operative, endodontic, or surgical procedures; supplement separately with a long buccal nerve infiltration for molar rubber dam clamp or extraction comfort.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها: عفونت موضعی و اختلال انعقادی شدید', en: '3. Contraindications: Active Infection & Severe Coagulopathy' },
        body: {
          fa: 'تزریق داخل سلولیت فعال ممنوع است (تکنیک گولگیتس یا خارج عفونت جایگزین شود). در هموفیلی/اختلال شدید فاکتورهای انعقادی، از بلاک عمیق فضای پتریگومندیبولار بدون آماده‌سازی هماتولوژیک پرهیز شود.',
          en: 'Avoid passing needles through cellulitis (consider remote Gow-Gates or medical deferral). In severe untreated factor deficiencies, avoid deep pterygomandibular blocks due to airway hematoma risk.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace'],
      },
      {
        id: 'anesth-ianb-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، ریسک ASA و ملاحظات سنی فورامن', en: '4. Patient ASA Screening & Age-Based Landmarks' },
        body: {
          fa: 'ثبت کلاس ASA، سابقه واکنش به بی‌حسی و داروهای ضدانعقاد؛ ارزیابی تفاوت آناتومیک کودک (فورامن پایین‌تر و زاویه راموس بازتر) در برابر بزرگسال.',
          en: 'Review ASA physical status, medical history, and antithrombotic use; modify height landmark downward in pediatric patients with obtusely angled rami.',
        },
        sourceIds: ['malamed-anesthesia', 'asa-classification-2020'],
      },
      {
        id: 'anesth-ianb-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سرسوزن بلند و پوزیشن‌دهی صندلی', en: '5. Long-Needle Prep & Semi-Supine Positioning' },
        body: {
          fa: 'استفاده از سرسوزن بلند ۳۲ میلی‌متری (نه کوتاه ۲۰ میلی‌متری که در عمق ۲۰-۲۵ میلی‌متری تا هاب فرو می‌رود) و تنظیم صندلی در حالت نیمه‌خوابیده جهت دید واضح رافه پتریگومندیبولار.',
          en: 'Always fit a 32 mm long needle (never a short needle that buries to the hub at 20–25 mm) and position the chair semi-supine with clear illumination of the pterygomandibular raphe.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. لندمارک‌های آناتومیک، عمق ورود و تزریق آهسته IANB', en: '6. IANB Landmarks, Depth Control & Slow Deposition' },
        body: {
          fa: 'لمس کورونوئید ناچ و جهت‌دهی بدنه سرنگ از پرمولرهای سمت مقابل در ارتفاع ۶ تا ۱۰ میلی‌متر بالای پلان اکلوزال، ورود جانبی رافه تا تماس ملایم با استخوان در عمق ۲۰ تا ۲۵ میلی‌متری (همیشه ۵+ میلی‌متر بیرون از بافت بماند)، عقب کشیدن ۱ میلی‌متر، آسپیراسیون دوصفحه‌ای منفی و تزریق آهسته طی ۶۰ ثانیه.',
          en: 'Palpate coronoid notch, orient barrel from contralateral premolars 6–10 mm above mandibular occlusal plane, enter lateral to pterygomandibular raphe to gentle bone contact at 20–25 mm (leaving ≥5 mm needle exposed), withdraw 1 mm, aspirate in two planes, and deposit slowly over 60 seconds.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. ارزیابی عینی و ذهنی کفایت بی‌حسی پالپی', en: '7. Subjective & Objective Pulpal Anesthesia QC' },
        body: {
          fa: 'بی‌حسی لب پایین و زبان تنها نشانه موفقیت بافت نرم است؛ در دندان‌های دچار پالپیت حاد، تست سرد یا EPT بدون درد پیش از باز کردن حفره معیار عینی قابل اتکا است.',
          en: 'Lower lip and tongue tingling confirm soft-tissue block, whereas painless response to cold/EPT verification confirms true pulpal anesthesia prior to invasive instrumentation.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول تکنیکی و خطر شکستن سوزن', en: '8. Common Technical Pitfalls & Needle Breakage Risk' },
        body: {
          fa: 'فرو بردن سوزن تا هاب، چرخاندن یا خم کردن شدید سوزن داخل عمق بافت، استفاده از سوزن باریک ۳۰G برای IANB، و تزریق بدون لمس استخوانی (خطر فلج گذرای عصب صورت در پاروتید).',
          en: 'Burying the needle to the hub, aggressively redirecting deep inside muscle, using 30G needles for IANB, or injecting without bony contact (parotid/facial nerve palsy risk).',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی تماس زودهنگام، عدم تماس استخوانی و نقص بی‌حسی', en: '9. Troubleshooting Early/Missed Bone Contact & Incomplete Block' },
        body: {
          fa: 'تماس زودهنگام (<۱۵ میلی‌متر): سرنگ به قدام آمده است؛ عقب کشیده و بدنه را از قدام به سمت پرمولر مقابل برگردانید. عدم تماس در ۲۵ میلی‌متر: بدنه بیش از حد به قدام است و به پاروتید می‌رود؛ تزریق نکنید، عقب بکشید و به سمت مولرهای مقابل جهت دهید. در شکست بلاک، انفیلتراسیون باکال آرتیکائین ۴٪ یا PDL تکمیلی بررسی شود.',
          en: 'Early contact (<15 mm): barrel too anterior—withdraw slightly and angle back toward contralateral premolars. No bone at 25 mm: do not inject (parotid risk)—withdraw and angle posteriorly. If block remains partial at 10 min, supplement with buccal 4% articaine or PDL.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-ianb-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی هاب سوزن، هشدار بنزوکائین و محافظت بافت نرم', en: '10. Hub Fracture Prevention, Benzocaine & Soft-Tissue Safety' },
        body: {
          fa: 'ضعیف‌ترین بخش سوزن محل اتصال فلز به هاب پلاستیکی است و هیچ‌گاه نباید وارد بافت شود. مصرف موضعی بنزوکائین در مقدار کم و با رعایت هشدار متهموگلوبینمی FDA انجام گیرد.',
          en: 'Never insert the needle to the hub junction (primary fracture site); apply topical benzocaine minimally respecting FDA methemoglobinemia precautions.',
        },
        sourceIds: ['malamed-anesthesia', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-ianb-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پارامترهای بلاک IANB و واکنش بیمار', en: '11. Charting IANB Parameters & Supplemental Injections' },
        body: {
          fa: 'ثبت تکنیک بلاک IANB، گیج/طول سوزن، نتیجه آسپیراسیون دوصفحه‌ای، دوز میلی‌گرمی دارو، بی‌حسی‌های تکمیلی و هرگونه عارضه یا هشدار بعد از تزریق.',
          en: 'Document IANB technique, needle gauge/length, two-plane aspiration finding, total mg administered, supplemental infiltration, and post-care lip-biting warnings.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'an-p1',
        text: { fa: 'محاسبه حداکثر دوز مجاز بر اساس وزن و وضعیت قلبی-عروقی/ASA بیمار', en: 'Calculate weight-based MRD and verify patient ASA/cardiovascular history' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'an-p2',
        text: { fa: 'خشک کردن مخاط و اعمال مقدار کم ژل بی‌حسی موضعی (رعایت هشدار سنی FDA)', en: 'Dry mucosa and apply minimal topical anesthetic gel respecting FDA age limits' },
        sourceRef: 'fda-benzocaine-2018',
      },
    ],
    procedureChecklist: [
      {
        id: 'an-s1',
        text: { fa: 'لمس کورونوئید ناچ و هدایت سرنگ از سمت پرمولرهای مقابل در ارتفاع متناسب بالای پلان اکلوزال (۶–۱۰ میلی‌متر در بزرگسال)', en: 'Palpate coronoid notch and orient barrel from contralateral premolars 6–10 mm above adult occlusal plane' },
        sourceRef: 'malamed-anesthesia',
      },
      {
        id: 'an-s2',
        text: { fa: 'ورود سوزن بلند ۲۵G یا ۲۷G تا تماس آرام استخوانی در عمق ۲۰–۲۵ میلی‌متری (بدون فرو بردن کامل سوزن تا هاب)', en: 'Advance 25G/27G long needle gently to bony contact at 20–25 mm without burying to the hub' },
        warning: { fa: 'هرگز سوزن را تا هاب وارد بافت نکنید؛ ضعیف‌ترین نقطه سوزن محل اتصال به هاب است.', en: 'Never bury the needle to the hub; the hub junction is the primary fracture point.' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'an-s3',
        text: { fa: 'عقب کشیدن ۱ میلی‌متر، آسپیراسیون منفی در دو صفحه و تزریق آهسته طی ۶۰ ثانیه', en: 'Withdraw 1 mm, aspirate in two planes, and inject slowly over 60 seconds' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'an-s4',
        text: { fa: 'تایید عینی بی‌حسی و در صورت ناکافی بودن پس از ۱۰ دقیقه، بررسی انفیلتراسیون باکال یا PDL تکمیلی', en: 'Verify objective anesthesia; if incomplete at 10 min, consider supplemental buccal infiltration or PDL' },
        sourceRef: 'malamed-anesthesia',
      },
    ],
    qualityControl: [
      { fa: 'تایید همزمان بی‌حسی ذهنی لب پایین/زبان و تست سرد یا EPT منفی روی دندان هدف پیش از شروع کار', en: 'Confirm both subjective lip/tongue numbness and objective cold/EPT confirmation before starting cavity prep or surgery' },
    ],
    troubleshooting: [
      { fa: 'تماس زودهنگام (<۱۵mm): تغییر به قدام و بازگشت به مسیر صحیح. عدم تماس در ۲۵mm: تزریق نکنید (پاروتید)؛ عقب بکشید و بدنه را خلفی‌تر ببرید.', en: 'Early bone (<15 mm): adjust barrel posteriorly after slight withdrawal. No bone at 25 mm: do not inject (parotid risk)—withdraw and redirect posteriorly.' },
    ],
    documentation: [
      { fa: 'ثبت تکنیک بلاک IANB، گیج و طول سوزن، نتیجه آسپیراسیون دوصفحه‌ای، دوز میلی‌گرمی دارو و بی‌حسی‌های تکمیلی', en: 'Document IANB technique, needle gauge/length, two-plane aspiration result, total mg administered, and any supplements' },
    ],
    safetyNotes: [
      { fa: 'هرگز سوزن را تا هاب وارد بافت نکنید و از سرسوزن ۳۰G برای بلاک‌های عمیق استفاده نکنید.', en: 'Never bury a needle to the hub and avoid 30G needles for deep IANB/PSA blocks.' },
    ],
    commonMistakes: [
      { fa: 'تغییر جهت شدید سوزن در عمق بافت بدون عقب کشیدن که خطر شکستن سوزن را بالا می‌برد.', en: 'Redirecting the needle tip aggressively while deep inside soft tissue.' },
    ],
    sourceIds: ['malamed-anesthesia', 'little-falace', 'asa-classification-2020', 'fda-benzocaine-2018', 'local-clinic-protocol-unverified'],
    tags: ['needle', 'gauge', 'ianb', '25g', '27g', 'سرسوزن', 'بلاک'],
  }),
];
