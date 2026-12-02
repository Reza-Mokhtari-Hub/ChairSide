import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ORTHODONTICS_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'ortho-bracket-bonding',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-bracket-bonding',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'آماده‌سازی باندینگ براکت ارتودنسی', en: 'Bracket Bonding Setup' },
    englishTerminology: 'Direct Orthodontic Bracket Bonding Setup',
    description: {
      fa: 'پروتکل کامل آماده‌سازی مینا با پامیس فاقد روغن و فلوراید، ایزولاسیون میدان خشک (Nola/رترکتور)، اسید اچ، پرایمر، جایگذاری دقیق ارتفاع براکت با گیج، حذف فلش، لایت کیور و آموزش پیشگیری از ضایعات سفید مینایی (WSL).',
      en: 'Complete direct bonding protocol covering oil- and fluoride-free pumice prophylaxis, dry-field isolation, enamel etching, primer, gauge-verified bracket positioning, flash cleanup, light curing, and white-spot lesion prevention.',
    },
    summary: {
      fa: 'موفقیت باند براکت و سلامت مینا در درمان ارتودنسی به کنترل کامل رطوبت روی مینای اچ‌شده، هم‌راستایی دقیق شیار براکت با گیج، پاکسازی کامل کامپوزیت اضافی (Flash) پیش از کیورینگ و غربالگری خطر دکلسیفیکاسیون وابسته است.',
      en: 'Reliable bracket adhesion and enamel health depend on moisture-free frosted etched enamel, accurate height-gauge placement, complete flash removal before curing, and white-spot caries risk prevention.',
    },
    purpose: {
      fa: 'آماده‌سازی میدان کاملاً خشک و سینی چیدمان منظم براکت‌ها برای کاهش دیباند تصادفی، التهاب لثه و پوسیدگی اطراف براکت.',
      en: 'Establish contamination-free isolation and ordered bracket trays to minimize bond failures, gingival inflammation, and peribracket demineralization.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 35,
    icon: 'Sliders',
    indications: [
      { fa: 'آغاز درمان ارتودنسی ثابت روی مینای سالم پس از جرم‌گیری و پروفیلاکسی با پامیس فاقد روغن و فلوراید', en: 'Initiating fixed orthodontic therapy on sound enamel after calculus removal and oil-free, fluoride-free pumice prophylaxis' },
      { fa: 'ریباند تکی براکت‌های جداشده پس از پاکسازی ایمن کامپوزیت قبلی بدون آسیب به منشورهای مینا', en: 'Targeted rebonding of debonded brackets after safe residual adhesive cleanup' },
    ],
    contraindications: [
      { fa: 'بیمار با بهداشت دهان کنترل‌نشده، ژنژیویت فعال یا ضایعات سفید دکلسیفیکاسیون فعال پیشرونده تا زمان تثبیت بهداشت و رژیم فلوراید', en: 'Uncontrolled poor oral hygiene, active gingivitis, or progressive white-spot decalcification until hygiene stabilizes' },
      { fa: 'عدم امکان کنترل رطوبت و بزاق در ناحیه مورد باند تا برطرف کردن تداخل بافتی یا رطوبتی', en: 'Inability to maintain dry-field salivary isolation over the bonding substrate' },
    ],
    patientFactors: [
      { fa: 'ارزیابی خطر پوسیدگی و شاخص پلاک پیش از شروع درمان ثابت و آموزش رژیم مسواک ارتودنسی و فلوراید موضعی طبق نظر کلینیک', en: 'Assess caries risk and plaque control before bonding fixed appliances and coach orthodontic hygiene plus topical fluoride support' },
      { fa: 'در دندان‌های دارای فلئوروزیس، هیپوپلازی، یا سطوح غیرمینایی (پرسلن، زیرکونیا، آمالگام و روکش کامپوزیتی)، انتخاب پروتکل آماده‌سازی سطحی متناسب با بروشور سازنده (IFU)', en: 'Teeth with fluorosis, hypoplasia, porcelain, zirconia, amalgam, or composite restorations require substrate-specific conditioning strictly per IFU' },
      { fa: 'پرهیز از درخواست CBCT روتین برای هر بیمار پیش از باندینگ؛ تصویربرداری سه‌بعدی تنها در اندیکاسیون اختصاصی (مانند دندان نهفته/تحلیل ریشه) مطابق راهنمای AAOMR/ADA تجویز شود', en: 'Avoid routine baseline orthodontic CBCT before bonding; reserve 3D imaging for individualized indications such as impactions or resorption per AAOMR/ADA guidance' },
    ],
    requiredInstruments: [
      { fa: 'پنس نگه‌دارنده براکت (Reverse-action bracket tweezers) و اکسپلورر ظریف حذف فلش', en: 'Reverse-action bracket tweezers & fine explorer for pre-cure flash removal' },
      { fa: 'گیج اندازه‌گیری ارتفاع براکت (Boone یا MBT gauge) و آینه معاینه بدون خش', en: 'Bracket height placement gauge (Boone/MBT) & front-surface mouth mirror' },
      { fa: 'رترکتور گونه و سیستم میدان خشک (Nola dry-field system، پنبه‌رول و ساکشن پرقدرت)', en: 'Cheek retractors & dry-field isolation system (Nola, cotton rolls, high-volume suction)' },
      { fa: 'دستگاه لایت کیور LED کالیبره‌شده همراه شیلد محافظ چشم بیمار و اپراتور', en: 'Calibrated orthodontic LED curing light with patient and operator eye protection shields' },
    ],
    instrumentRefs: ['inst-ortho-tweezers', 'inst-mirror-pliers'],
    materials: [
      { fa: 'پامیس فاقد فلوراید و روغن همراه کاپ لاستیکی پروفیلاکسی', en: 'Oil-free, fluoride-free pumice slurry & prophy cup' },
      { fa: 'ژل اسید فسفریک ۳۷٪، پرایمر باندینگ و خمیر کامپوزیت ارتودنسی', en: '37% phosphoric acid etch, orthodontic primer & bracket adhesive paste' },
      { fa: 'کیت مرتب براکت‌های کدگذاری‌شده بر اساس شماره دندان و بایت‌توربو در صورت نیاز اکلوزال', en: 'Tooth-indexed bracket setup tray and bite-turbo resin if needed for deep overbite clearance' },
    ],
    materialRefs: ['mat-universal-adhesive'],
    equipmentPreparation: [
      { fa: 'بررسی تمیزی خط هوای پوآر (عاری از روغن یا رطوبت)، کالیبراسیون شدت خروجی لایت کیور با رادیومتر و آماده‌سازی شیلدهای نوری', en: 'Verify oil- and moisture-free air-water syringe spray, check LCU output on radiometer, and stage orange protective shields' },
      { fa: 'تطبیق ست براکت‌ها با نسخه (Prescription) فک بالا و پایین روی کیت شماره دندان پیش از ایزولاسیون بیمار', en: 'Cross-check maxillary and mandibular bracket prescription slots on the indexed tray prior to isolation' },
    ],
    contentSections: [
      {
        id: 'ortho-bb-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبنای بالینی باندینگ مستقیم و سلامت مینا', en: '1. Clinical Rationale for Direct Enamel Bonding' },
        body: {
          fa: 'باندینگ مستقیم براکت‌ها بر پایه اچ اسیدی مینا (تشکیل تگ‌های میکرومکانیکی رزینی روی منشورهای مینایی) استوار است و همزمان باید خطر پوسیدگی سفید اطراف پایه براکت (White Spot Lesions) را با حذف کامل فلش رزینی و نظارت بهداشتی به حداقل برساند.',
          en: 'Direct bracket bonding relies on micromechanical enamel-resin tag infiltration while minimizing plaque retention and white-spot demineralization through precision gauge seating and pre-cure flash cleanup.',
        },
        sourceIds: ['proffit-ortho', 'buonocore-1955-etch'],
      },
      {
        id: 'ortho-bb-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های باندینگ استاندارد و ریباند انتخابی', en: '2. Indications for Initial Bonding & Targeted Rebonding' },
        body: {
          fa: 'درمان ثابت روی مینای سالم پس از تایید سلامت پریودنتال و کنترل فعال پوسیدگی آغاز می‌شود و تصویربرداری تشخیصی پایه بر اساس معیارهای انتخاب بالینی انجام می‌گردد.',
          en: 'Fixed bracket placement proceeds after periodontal/caries stabilization and individualized radiographic selection per diagnostic guidelines.',
        },
        sourceIds: ['proffit-ortho', 'aaomr-2013-ortho-cbct', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'ortho-bb-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های سطوح غیرمینایی', en: '3. Contraindications & Non-Enamel Substrate Limits' },
        body: {
          fa: 'باندینگ در حضور خونریزی لثوی کنترل‌نشده، پلاک سنگین یا ضایعات سفید فعال موجب دیباند زودرس و پیشروی دکلسیفیکاسیون می‌شود؛ سطوح سرامیکی یا فلزی نیز نیازمند پرایمر/اچ اختصاصی طبق IFU هستند.',
          en: 'Bonding amid bleeding gingiva, heavy plaque, or active decalcification risks rapid failure and enamel breakdown; porcelain, zirconia, and metal crowns require dedicated IFU surface prep.',
        },
        sourceIds: ['proffit-ortho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-bb-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، آلرژی و پیشگیری از ضایعات سفید', en: '4. Patient Screening, Allergy Check & WSL Risk Assessment' },
        body: {
          fa: 'پیش از باندینگ، سابقه حساسیت به نیکل یا لاتکس، وضعیت پریودنتال، وجود تداخل بایت عمیق روی براکت‌های قدامی پایین و سطح همکاری بهداشتی بیمار ارزیابی و مستند می‌شود.',
          en: 'Screen for nickel or latex allergies, assess periodontal thickness, evaluate deep overbite lower-bracket contacts, and document baseline oral hygiene compliance.',
        },
        sourceIds: ['proffit-ortho', 'aaomr-2013-ortho-cbct'],
      },
      {
        id: 'ortho-bb-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی میدان خشک، گیج و لایت کیور', en: '5. Dry-Field System, Gauges & Light-Curing Prep' },
        body: {
          fa: 'اطمینان از خشک و بدون روغن بودن هوای پوآر، کارکرد ساکشن بزاق‌گیر و خروجی استاندارد نور لایت کیور (پرهیز از کاهش شدت نور روی خمیر براکت‌های فلزی) پایه کیفیت باند است.',
          en: 'Verify oil-free compressed air, uninterrupted Nola/cheek retraction suction, and calibrated radiometer output before opening adhesive syringes.',
        },
        sourceIds: ['price-2015-lcu', 'proffit-ortho'],
      },
      {
        id: 'ortho-bb-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی دقیق آماده‌سازی مینا، جایگذاری براکت و حذف فلش', en: '6. Stepwise Enamel Conditioning, Seating & Flash Cleanup' },
        body: {
          fa: 'سطوح باکال با پامیس فاقد روغن و فلوراید تمیز و شسته می‌شوند؛ سپس در میدان خشک، اچ اسیدی، شستشو و خشک کردن تا نمای مات گچی، اعمال پرایمر، نشاندن براکت با گیج ارتفاع، حذف کامل فلش و تابش نور طبق IFU اجرا می‌گردد.',
          en: 'Prophy with oil-/fluoride-free pumice, isolate dry, acid-etch and dry to uniform frosty chalky enamel, apply primer, seat brackets with height gauge, clean every trace of excess flash before curing, and polymerize per IFU.',
        },
        bullets: [
          { fa: 'اگر بزاق یا خون پس از اچ با مینا تماس یافت، مجدداً با آب بشویید، خشک کنید و اچ کوتاه تکرار نمایید.', en: 'If saliva or blood contacts etched enamel, rinse thoroughly, dry, and briefly re-etch per IFU.' },
          { fa: 'پاکسازی کامل فلش اطراف بال‌های براکت و حاشیه لثه پیش از تابش نور، از ایجاد پله پلاک‌گیر و تغییر رنگ اطراف براکت جلوگیری می‌کند.', en: 'Removing peripheral flash around tie-wings and gingival margins prior to curing eliminates plaque traps.' },
        ],
        sourceIds: ['proffit-ortho', 'buonocore-1955-etch', 'price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-bb-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت موقعیت براکت و تداخل اکلوزال', en: '7. Bracket Alignment & Occlusal Clearance QC' },
        body: {
          fa: 'پیش از بستن اولین آرچ‌وایر، ثبات هر براکت با فشار ملایم بررسی شده و بسته شدن فک برای نبود تماس دندان مقابل روی براکت‌های پایین (نیاز به بایت‌توربو) چک می‌شود.',
          en: 'Check mechanical stability of every bracket before wire engagement and inspect centric closure for opposing cusp contacts on lower brackets.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-bb-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول باندینگ و آثار آن بر مینا', en: '8. Common Bracket Bonding Errors & Enamel Harm' },
        body: {
          fa: 'استفاده از خمیر پروفیلاکسی حاوی فلوراید/روغن، رها کردن فلش کیورشده دور پایه براکت یا خطای زاویه محور طولی باعث دیباند مکرر، دکلسیفیکاسیون و جابه‌جایی نامطلوب ریشه می‌شود.',
          en: 'Fluoridated/oily prophy pastes, uncured flash left around bases, and angulation errors cause premature debonds, white spots, and unintended root torque.',
        },
        sourceIds: ['proffit-ortho', 'phillips-materials'],
      },
      {
        id: 'ortho-bb-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی آلودگی بزاقی و دندان‌های هیپوپلاستیک', en: '9. Troubleshooting Moisture Contamination & Fluorosis' },
        body: {
          fa: 'در صورت تماس رطوبت قبل از پرایمر، شستشو و اچ کوتاه مجدد انجام دهید؛ در مینای فلئوروزیس شدید یا سطوح روکش، روش آماده‌سازی سطحی اختصاصی را مطابق IFU برگزینید.',
          en: 'On salivary contamination prior to primer, rinse, dry, and re-etch briefly; on fluorotic enamel or ceramic crowns, apply validated substrate-specific conditioning per IFU.',
        },
        sourceIds: ['proffit-ortho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-bb-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. حفاظت چشمی، ایمنی اسید فسفریک و کنترل فلش', en: '10. Ocular Protection, Acid Safety & Hygiene Guidance' },
        body: {
          fa: 'استفاده از عینک محافظ برای جلوگیری از پاشش اسید اچ و تابش نور آبی، کشیدن کامل رترکتور برای حفاظت لب و ارائه دستورالعمل مراقبت از براکت‌ها پس از جلسه الزامی است.',
          en: 'Protect patient eyes from acid-etch splashes and blue LED light, guard lips during cheek retraction, and deliver written fixed-appliance hygiene instructions.',
        },
        sourceIds: ['proffit-ortho', 'price-2015-lcu'],
      },
      {
        id: 'ortho-bb-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی نسخه براکت، ارتفاع و توصیه بهداشتی', en: '11. Charting Prescription, Heights & Hygiene Instructions' },
        body: {
          fa: 'ثبت نسخه براکت‌های باندشده، ارتفاع مبنای انتخابی (مانند MBT/Roth)، قرارگیری بایت‌توربو و رضایت‌آگاهانه خطر ضایعات سفید/تحلیل ریشه در پرونده ضروری است.',
          en: 'Document bonded bracket prescription, height reference chart, bite turbos placed, and informed consent regarding oral hygiene and WSL prevention.',
        },
        sourceIds: ['proffit-ortho', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-bb-p1', text: { fa: 'تطبیق کامل ست براکت‌ها روی کیت شماره دندان، نسخه (Prescription) و سلامت قلاب‌ها/پایه مش', en: 'Verify complete tooth-by-tooth bracket prescription alignment and intact mesh bases' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-bb-p2', text: { fa: 'پروفیلاکسی مینا با پامیس فاقد روغن و فلوراید و نصب سیستم میدان خشک (Nola/رترکتور) با ساکشن', en: 'Perform oil- and fluoride-free pumice prophylaxis and establish dry-field cheek/tongue isolation' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-bb-s1', text: { fa: 'اچ کردن محل باند براکت، شستشو با مکش پرقدرت و خشک کردن با هوای تمیز تا نمای سفید گچی یکنواخت', en: 'Etch bonding zone, suction-rinse thoroughly, and dry with oil-free air to uniform frosty enamel' }, sourceRef: 'buonocore-1955-etch', critical: true },
      { id: 'ortho-bb-s2', text: { fa: 'اعمال لایه نازک پرایمر، بارگذاری کنترل‌شده کامپوزیت پشت پایه مش و نشاندن دقیق براکت با پنس و گیج ارتفاع', en: 'Apply thin primer layer, load bracket base, and seat firmly with tweezers and height gauge' }, instrumentRef: 'inst-ortho-tweezers', sourceRef: 'proffit-ortho' },
      { id: 'ortho-bb-s3', text: { fa: 'پاک کردن کامل تمام فلش کامپوزیت اطراف پایه و لثه پیش از تابش نور و سپس لایت کیور طبق IFU', en: 'Remove all excess peripheral flash with an explorer before curing, then polymerize per brand IFU' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'ortho-bb-s4', text: { fa: 'چک تداخل بایت مقابل (اضافه‌کردن بایت‌توربو در صورت تماس دندان بالا روی براکت پایین) و تحویل دستورالعمل بهداشت براکت', en: 'Check opposing occlusion (place bite turbos if interference) and deliver fixed-appliance hygiene guidance' }, sourceRef: 'proffit-ortho' },
    ],
    qualityControl: [
      { fa: 'کنترل ثبات همه براکت‌ها پیش از بستن آرچ‌وایر اولیه و اطمینان از عدم وجود کامپوزیت اضافی پلاک‌گیر اطراف بال‌ها', en: 'Verify bracket bond stability prior to wire engagement and confirm zero cured peripheral flash' },
      { fa: 'بررسی عدم تماس اکلوزال پیش‌رس دندان‌های مقابل با براکت‌های فک پایین', en: 'Confirm absence of opposing-cusp occlusal interference against mandibular brackets' },
    ],
    troubleshooting: [
      { fa: 'آلودگی بزاقی سطح اچ‌شده پیش از پرایمر: شستشو با آب، خشک‌کردن مجدد، اچ کوتاه دوباره مطابق دستورالعمل برند و ادامه باندینگ در میدان خشک', en: 'Salivary contamination on etched enamel: rinse, dry, briefly re-etch per IFU, and proceed in dry isolation' },
    ],
    documentation: [
      { fa: 'ثبت نسخه و ارتفاع استاندارد براکت‌های باندشده، نیاز به بایت‌توربو و آموزش بهداشت پیشگیری از لکه‌های سفید (WSL) در پرونده', en: 'Document bracket prescription/heights bonded, bite turbos placed, and WSL prevention hygiene coaching' },
    ],
    safetyNotes: [
      { fa: 'اضافات کامپوزیت اطراف پایه براکت را قبل از لایت کیور کامل پاک کنید تا التهاب لثه و پوسیدگی سفید اطراف براکت ایجاد نشود.', en: 'Remove all excess flash composite around bracket bases before curing to prevent plaque traps and white-spot lesions.' },
      { fa: 'هنگام تابش لایت کیور از شیلد یا عینک محافظ نارنجی برای بیمار و تیم استفاده کنید و تماس بزاق پس از اچ را صفر نگه دارید.', en: 'Maintain ocular curing shields for patient and clinician and strictly isolate etched enamel from moisture.' },
    ],
    commonMistakes: [
      { fa: 'استفاده از خمیر پروفیلاکسی حاوی فلوراید یا روغن پیش از اچ کردن مینا که استحکام باند را کاهش می‌دهد.', en: 'Using fluoridated or oil-based prophy paste prior to enamel etching.' },
    ],
    sourceIds: ['proffit-ortho', 'buonocore-1955-etch', 'price-2015-lcu', 'phillips-materials', 'aaomr-2013-ortho-cbct', 'ada-aaomr-2026-selection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['bracket bonding', 'orthodontics', 'nola', 'white spot lesions', 'باندینگ براکت'],
  }),

  buildGuide({
    id: 'ortho-emergency-care',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-wire-change',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'تعویض آرچ‌وایر و مراقبت اضطراری ارتودنسی', en: 'Wire Change & Urgent Care' },
    englishTerminology: 'Archwire Sequencing & Protruding Wire Care',
    description: {
      fa: 'پروتکل منظم باز کردن اورینگ‌ها یا کلیپس براکت سلف‌لیگیت، بررسی بهداشت و تحلیل لثه/ریشه، نشاندن ایمن آرچ‌وایر جدید، سینچ-بک/برش دیستال با گارد ایمنی و رفع فوری ترومای سیم بیرون‌زده یا براکت لق.',
      en: 'Structured workflow for ligature removal, hygiene/periodontal check, NiTi/SS wire seating, safety-hold distal cutting/cinch-back, and urgent relief of poking wires or loose brackets.',
    },
    summary: {
      fa: 'تعویض سیم و مراقبت اضطراری ایمن مستلزم تطبیق سفتی سیم با تراز دندان‌ها (پیشگیری از نیروی سنگین و تحلیل ریشه)، استفاده از کاتر دیستال گارددار با گاز محافظ و کنترل ترومای بافت نرم است.',
      en: 'Safe wire progression and urgent care match wire flexibility to alignment (avoiding excessive root-resorbing forces), guard distal wire clips with safety-hold cutters and gauze, and relieve mucosal trauma promptly.',
    },
    purpose: {
      fa: 'تعویض استاندارد آرچ‌وایر بدون آسیب به راه هوایی یا ریشه و ارائه تسکین فوری در اورژانس‌های ارتودنسی (سیم بلند، براکت لق، بند شل).',
      en: 'Execute safe archwire transitions without airway or root hazards and deliver prompt relief for protruding wires or loose hardware.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'Sliders',
    indications: [
      { fa: 'ویزیت‌های دوره‌ای ارتقای سایز آرچ‌وایر در طرح درمان ثابت', en: 'Scheduled orthodontic archwire progression visits during fixed therapy' },
      { fa: 'مراجعات فوری ناشی از سیم بیرون‌زده دیستال، زخم مخاطی، براکت جداشده یا لیگاتور آزادشده', en: 'Urgent visits for poking distal wires, mucosal ulcers, debonded brackets, or broken ligatures' },
    ],
    contraindications: [
      { fa: 'وارد کردن آرچ‌وایر بسیار سفت (مانند SS مستطیلی ضخیم) در دندان‌های نامرتب به جای بازگشت به سیم فنری NiTi (خطر دیباند یا تحلیل اپیکال ریشه)', en: 'Forcing rigid stainless steel wires into crowded unaligned brackets instead of flexible NiTi leveling wires' },
    ],
    patientFactors: [
      { fa: 'ارزیابی زخم‌های تروماتیک مخاط گونه و زبان، درد شدید نامعمول پس از فعال‌سازی، لقی دندان و سطح بهداشت/التهاب لثه در هر نوبت', en: 'Inspect cheek/tongue ulcers, abnormal post-activation pain, excessive tooth mobility, and plaque/gingivitis at every visit' },
      { fa: 'در صورت سابقه تحلیل ریشه اپیکال (EARR) یا لقی بیش از حد، ارزیابی نیاز به استراحت نیرو یا تصویربرداری هدفمند پری‌اپیکال طبق معیارهای انتخابی', en: 'If apical root resorption or unexplained mobility is suspected, pause heavy mechanics and consider targeted radiographic re-evaluation per selection criteria' },
    ],
    requiredInstruments: [
      { fa: 'کاتر دیستال دارای گارد نگه‌دارنده قطعه (Safety-hold distal end cutter)', en: 'Safety-hold distal end wire cutter' },
      { fa: 'پنس وینگارت (Weingart)، هموستات متیو (Mathieu) و ابزار باز کردن اورینگ/کلیپس سلف‌لیگیت', en: 'Weingart pliers, Mathieu ligature forceps & ligature director / self-ligating opener' },
      { fa: 'تاکر استیل لیگاتور (Ligature tucker) و آینه دستی جهت معاینه', en: 'Ligature tucker & diagnostic mouth mirror' },
    ],
    instrumentRefs: ['inst-ortho-tweezers', 'inst-mirror-pliers'],
    materials: [
      { fa: 'آرچ‌وایر جدید مطابق مرحله درمان (NiTi / TMA / SS)', en: 'Replacement archwire matched to stage (NiTi, TMA, or SS)' },
      { fa: 'اورینگ الاستومریک، سیم لیگاتور استیل (و جایگزین غیرلاتکس در بیماران آلرژیک) و موم ارتودنسی', en: 'Elastomeric modules (non-latex option if allergic), stainless ligatures & patient relief wax' },
      { fa: 'گاز استریل برای قرار دادن زیر تیغه کاتر دیستال جهت مهار قطعه بریده‌شده', en: 'Sterile gauze sponge cupped beneath distal cutter to catch clipped ends' },
    ],
    equipmentPreparation: [
      { fa: 'بررسی سلامت پد لاستیکی گیرنده قطعه در کاتر دیستال و قرار دادن موم ارتودنسی و آینه روی سینی', en: 'Inspect safety-hold elastomer pad on distal end cutter and stage patient wax plus hand mirror' },
    ],
    contentSections: [
      {
        id: 'ortho-wc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. توالی بیومکانیکی سیم‌ها و تریاژ اورژانس', en: '1. Archwire Sequencing Rationale & Urgent Triage' },
        body: {
          fa: 'پیشرفت منظم از سیم‌های کم‌سختی NiTi به سیم‌های سفت‌تر TMA و استیل ضمن حفظ نیروهای فیزیولوژیک سبک، حرکت ایمن دندان‌ها را ممکن می‌سازد و در ویزیت‌های فوری با رفع نقاط تیز از آسیب مخاط و بلع قطعات آزاد جلوگیری می‌شود.',
          en: 'Gradual progression from superelastic NiTi to TMA and stainless steel keeps orthodontic forces physiologic while protecting roots, and rapid urgent care prevents mucosal ulceration or hardware aspiration.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های ارتقای سیم و مداخله اورژانس', en: '2. Indications for Wire Advancement & Urgent Relief' },
        body: {
          fa: 'سیم جدید تنها زمانی که سیم قبلی در همه شیارهای براکت به صورت کاملاً پسیو نشسته باشد جایگزین می‌شود؛ در مراجعات اورژانس، تمرکز بر ایمن‌سازی سیم بیرون‌زده، بند لق و لیگاتور شل است.',
          en: 'Advance wire dimension only once the preceding wire rests passively inside every bracket slot; urgent visits address poking ends, debonded attachments, and loose ligatures.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های اعمال نیرو و ریسک تحلیل ریشه', en: '3. Heavy-Force Limits & External Apical Root Resorption Risk' },
        body: {
          fa: 'اعمال نیروی سنگین ناشی از سیم سفت در براکت‌های نامرتب نه تنها موجب دیباند و درد شدید می‌شود بلکه می‌تواند تحلیل ریشه اپیکال (EARR) و نکروز پالپی را تشدید کند.',
          en: 'Engaging stiff rectangular wires into severely misaligned brackets creates excessive force spikes linked to debonding and heightened external apical root resorption risk.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. معاینه بافت نرم، پلاک و پایش پیشرفت ریشه', en: '4. Mucosal Check, Plaque Review & Root Monitoring' },
        body: {
          fa: 'در هر جلسه، مخاط گونه، کام و زبان از نظر زخم ناشی از سیم، میزان تجمع پلاک دور براکت‌ها (ضایعات سفید) و علائم حساسیت شدید دندانی بررسی می‌شود.',
          en: 'Evaluate buccal mucosa/tongue for wire trauma, inspect peribracket plaque/demineralization, and check abnormal percussion/mobility at each activation.',
        },
        sourceIds: ['proffit-ortho', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'ortho-wc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی کاتر گارددار، گاز و موم بیمار', en: '5. Safety-Hold Cutter, Gauze & Wax Readiness' },
        body: {
          fa: 'اطمینان از سالم بودن پد نگه‌دارنده در کاتر دیستال و استفاده از عینک محافظ بیمار در تمام زمان برش سیم، احتمال جهش قطعه فلزی به چشم یا حلق را حذف می‌کند.',
          en: 'Verify elastomer trap integrity in the distal end cutter, keep protective patient eyewear on, and stage sterile gauze before cutting any wire.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس تعویض سیم، بستن و ایمن‌سازی انتهای دیستال', en: '6. Stepwise Wire Replacement & Distal Protection' },
        body: {
          fa: 'پس از باز کردن لیگاتورها، بررسی تمام براکت‌ها و تمیز کردن جرم/پلاک، سیم جدید از میدلاین هم‌محور شده، در تمام شیارها نشانده می‌شود، لیگاتورها بسته شده و انتهای دیستال با کاتر گارددار + گاز بریده یا سینچ می‌شود.',
          en: 'Remove ties, inspect bracket integrity, center the new archwire midline, seat fully in slots, ligate completely, and flush-cut or cinch distal ends while cupping gauze under the cutter.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل لمسی انتهای دیستال و راحتی بیمار', en: '7. Gloved Palpation QC & Comfort Confirmation' },
        body: {
          fa: 'کشیدن انگشت دستکش‌دار پشت آخرین تیوب مولر هر چهار کوادرانت و بستن دهان توسط بیمار پیش از خروج، نبود هرگونه تیزی سیم یا لیگاتور فلزی را تایید می‌کند.',
          en: 'Palpate behind all four terminal molar tubes with a gloved finger and verify full patient occlusal comfort before dismissal.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در تعویض و چیدن سیم', en: '8. Common Wire-Change & Trimming Errors' },
        body: {
          fa: 'رها کردن سیم‌های فنری NiTi بدون خم دیستال (که با حرکت دندان به سمت عقب سر می‌خورد)، بیرون زدن نوک لیگاتور استیل به طرف گونه یا بریدن سیم بدون گاز زیر کاتر خطاهای تکرارشونده‌اند.',
          en: 'Leaving flexible NiTi wires uncinched (leading to distal wire shift as teeth align), untucked steel ligature pigtails, or cutting without safety gauze cause avoidable injury.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی سیم گیرکرده در تیوب و مدیریت اورژانس', en: '9. Troubleshooting Bound Molar Tubes & Urgent Scenarios' },
        body: {
          fa: 'برطرف‌سازی سریع سیم گیرکرده یا براکت/بند جداشده، ایمنی راه هوایی و آسایش بیمار را حفظ می‌کند.',
          en: 'Systematic relief of bound molar tubes, poking ends, and loose attachments protects airway safety and mucosa.',
        },
        bullets: [
          { fa: 'سیم بیرون‌زده از پشت تیوب مولر: چیدن دقیق فلاش با کاتر دیستال گارددار یا خم کردن انتهای سیم‌های نازک NiTi به سمت لثه (Cinch-back).', en: 'Poking distal wire: Trim flush behind molar tube with safety-hold cutter + gauze or cinch flexible tips gingivally.' },
          { fa: 'براکت یا بند لق شده: تثبیت موقت با موم اگر غیرقابل ریباند فوری است، و خارج کردن فوری قطعات کوچک انتهایی دارای خطر بلع یا آسپیراسیون.', en: 'Debonded bracket/loose band: Secure or cushion with wax if safe, and promptly remove loose terminal segments posing aspiration risk.' },
          { fa: 'گیر کردن سیم درون تیوب مولر: پاک کردن پلاک/کامپوزیت از خروجی تیوب و حرکت ملایم رفت‌وبرگشتی با پنس وینگارت.', en: 'Wire bound in molar tube: Clear calculus/composite flash at tube exit and glide smoothly forward with Weingart pliers.' },
        ],
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی، چشمی و موم تسکین مخاط', en: '10. Airway, Ocular & Mucosal Protection' },
        body: {
          fa: 'همیشه گاز استریل را زیر کاتر دیستال قرار دهید و از عینک محافظ بیمار استفاده کنید؛ موم ارتودنسی و توصیه شستشوی آب‌نمک ولرم برای زخم‌های تروماتیک ارائه گردد.',
          en: 'Always cup sterile gauze below the distal cutter with protective eyewear on, and supply orthodontic relief wax plus warm saline rinses for mucosal ulcers.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-wc-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی سیم نصب‌شده، اورژانس و بهداشت', en: '11. Charting Wire Stage, Urgent Care & Hygiene' },
        body: {
          fa: 'ثبت آلیاژ و سایز دقیق آرچ‌وایر بالا و پایین، براکت‌های نیازمند ریباند، مداخله اورژانس انجام‌شده و ارزیابی بهداشت دهان در پرونده ضروری است.',
          en: 'Log installed maxillary/mandibular archwire dimensions/alloys, debonded brackets, urgent relief provided, and oral hygiene notes.',
        },
        sourceIds: ['proffit-ortho', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-wc-p1', text: { fa: 'بررسی شماره/سایز سیم فعلی، طرح درمان مرحله بعدی، تمامیت تمام براکت‌ها و بهداشت لثه بیمار پیش از باز کردن سیم', en: 'Check current wire stage, next prescribed archwire, bracket integrity, and gingival hygiene before untying' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-wc-s1', text: { fa: 'باز کردن اورینگ‌ها یا کلیپس براکت‌ها، خارج کردن سیم قبلی و ارزیابی سلامت تمامی براکت‌ها و تیوب‌های مولر', en: 'Remove ligatures/open clips, withdraw old archwire, and inspect every bracket/molar tube for debonding' }, sourceRef: 'proffit-ortho' },
      { id: 'ortho-wc-s2', text: { fa: 'قرینه‌سازی میدلاین آرچ‌وایر جدید با پنس وینگارت و نشاندن کامل سیم داخل تمام شیارهای براکت با نیروی کنترل‌شده', en: 'Center archwire midline mark and seat wire passively into bracket slots with Weingart pliers' }, sourceRef: 'proffit-ortho' },
      { id: 'ortho-wc-s3', text: { fa: 'بستن کامل اورینگ/لیگاتور (جمع کردن تیزی لیگاتور فلزی زیر سیم) و برش یا سینچ دیستال با گاز محافظ زیر کاتر گارددار', en: 'Ligate brackets (tucking metal ties beneath wire) and flush-cut/cinch distal ends with gauze under safety cutter' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-wc-s4', text: { fa: 'تحویل موم ارتودنسی و توصیه‌های تسکین زخم مخاطی در صورت بروز نقاط تحریک یا مراقبت فوری', en: 'Provide orthodontic relief wax and mucosal comfort care instructions when irritation or urgent repairs occur' }, sourceRef: 'proffit-ortho' },
    ],
    qualityControl: [
      { fa: 'لمس با دستکش در هر دو انتهای دیستال برای تایید نبود لبه تیز و پرسش از بیمار درباره راحتی بایت و گونه پیش از خروج', en: 'Palpate distal ends with gloved finger to ensure zero sharp protrusions and confirm patient comfort' },
    ],
    troubleshooting: [
      { fa: 'گیر کردن سیم NiTi درون تیوب مولر یا بسته شدن شیار سلف‌لیگیت: تمیز کردن جرم/کامپوزیت اطراف تیوب با پنس وینگارت و چرخش ملایم به جلو قبل از کشیدن', en: 'Wire binding inside molar tube: clear plaque/composite debris around tube exit and glide smoothly forward with Weingart pliers' },
    ],
    documentation: [
      { fa: 'ثبت سایز و آلیاژ آرچ‌وایر نصب‌شده در فک بالا/پایین، براکت‌های ریباندشده، تحلیل ریشه مشکوک و وضعیت بهداشت دهان در پرونده', en: 'Record installed maxillary/mandibular wire size and alloy, rebonded brackets, any resorption monitoring, and oral hygiene status' },
    ],
    safetyNotes: [
      { fa: 'هنگام چیدن انتهای سیم، همیشه گاز استریل را زیر نوک کاتر دیستال قرار دهید و از عینک محافظ برای جلوگیری از پرتاب قطعه سیم به حلق یا چشم استفاده کنید.', en: 'Always cup sterile gauze beneath the distal end cutter with protective eyewear on so clipped wire segments cannot injure eyes or airway.' },
    ],
    commonMistakes: [
      { fa: 'رها کردن انتهای سیم نازک NiTi بدون خم کردن یا کوتاه کردن فلاش پشت تیوب مولر.', en: 'Leaving flexible NiTi wire ends uncinched or protruding behind buccal tubes.' },
    ],
    sourceIds: ['proffit-ortho', 'ada-aaomr-2026-selection', 'local-clinic-protocol-unverified'],
    tags: ['wire change', 'archwire', 'distal cutter', 'urgent care', 'تعویض سیم'],
  }),

  buildGuide({
    id: 'ortho-impression',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-impression',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'قالب‌گیری ارتودنسی (مدل مطالعه و اپلاینس)', en: 'Orthodontic Impression' },
    englishTerminology: 'Full-Arch Alginate Study Cast & Appliance Impression',
    description: {
      fa: 'پروتکل انتخاب تری ارتودنسی با دیواره بلند، موم‌بندی حاشیه‌ای، کنترل رفلکس تهوع، هم‌زدن بی‌حباب آلژینات، نشست از خلف به قدام، ضدعفونی و بسته‌بندی مرطوب تا ریختن فوری گچ.',
      en: 'Protocol for deep-flange tray selection, utility wax border relief, gag-reflex control, smooth alginate mixing, posterior-to-anterior seating, disinfection, and damp wrapping prior to prompt pouring.',
    },
    summary: {
      fa: 'در قالب‌گیری ارتودنسی، ثبت کامل عمق وستیبول باکال/لبیال و خط کام برای طراحی پلاک‌های متحرک و مدل‌های مطالعه استاندارد ضروری است و قالب آلژینات باید پس از ضدعفونی سریع ریخته شود تا دچار سینرزیس یا ایمبیبیشن نشود.',
      en: 'Orthodontic alginate impressions must capture full vestibular depth and palatal anatomy cleanly while undergoing rapid disinfection and prompt pouring to prevent syneresis or imbibition.',
    },
    purpose: {
      fa: 'دستیابی به مدل گچی دقیق برای آنالیز فضا و بولتون یا ساخت اپلاینس‌های متحرک، ریتینرها و فضانگهدارها.',
      en: 'Produce distortion-free study casts and working casts capturing full vestibular extensions for space analysis and appliance fabrication.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Sliders',
    indications: [
      { fa: 'تهیه مدل مطالعه ارتودنسی، آنالیز فضا و ساخت پلاک‌های متحرک، هالی ریتینر و فضانگهدار', en: 'Orthodontic study casts, space analysis, removable appliances, Hawley retainers, and space maintainers' },
    ],
    contraindications: [
      { fa: 'قالب‌گیری آلژینات روی دندان‌های دارای لقی شدید بدون پوشاندن آندرکات با موم، یا رفلکس گگ مهارنشدنی در صورت در دسترس بودن اسکن دیجیتال', en: 'Alginate impressions over severely mobile teeth without undercut blockout, or uncontrolled gag reflex when IOS is available' },
    ],
    patientFactors: [
      { fa: 'نشاندن بیمار با زاویه تقریباً عمودی (۹۰ درجه)، پاشنه فک موازی زمین، شستشوی دهان قبل از شروع و تنفس آرام از بینی در بیماران با رفلکس گگ', en: 'Position patient upright (~90°), rinse mouth beforehand, and coach slow nasal breathing for gag-prone patients' },
      { fa: 'پوشاندن آندرکات‌های شدید براکت/هوک یا دندان‌های با لقی زیاد پیش از نشاندن تری تا آلژینات پاره نشود و به دندان فشار وارد نکند', en: 'Block out severe bracket/hook undercuts or mobile teeth gently with wax so alginate removes cleanly without tearing' },
    ],
    requiredInstruments: [
      { fa: 'تری‌های سوراخ‌دار ارتودنسی دیواره بلند (Rim-lock/Perforated) در سایزهای متناسب با قوس', en: 'Deep-flange perforated/rim-lock orthodontic impression trays' },
      { fa: 'کاسه رابری خشک تمیز و اسپاتول پهن آلژینات (یا میکسر آلژینات)', en: 'Clean dry flexible mixing bowl & wide alginate spatula' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'پودر آلژینات ارتودنسی، پیمانه استاندارد پودر و آب خنک اندازه‌گیری‌شده طبق IFU', en: 'Orthodontic alginate, standardized powder scoop & measured water per IFU' },
      { fa: 'موم حاشیه‌ای نرم (Utility/Rope wax) برای لبه‌های تری یا کام عمیق', en: 'Soft utility/rope wax for tray border extension & high palates' },
      { fa: 'اسپری ضدعفونی‌کننده سازگار با آلژینات و کیسه زیپ‌کیپ دارای دستمال مرطوب', en: 'Alginate-compatible disinfectant & sealed humidified zip bag' },
    ],
    materialRefs: ['mat-alginate'],
    equipmentPreparation: [
      { fa: 'تکان دادن ملایم ظرف درپوش‌دار پودر آلژینات پیش از پیمانه کردن، آماده‌سازی کاسه خشک عاری از بقایای گچ و تنظیم دمای آب مطابق IFU', en: 'Fluff sealed alginate canister before scooping, ensure plaster-free dry bowl, and measure water temperature per IFU' },
    ],
    contentSections: [
      {
        id: 'ortho-imp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهداف قالب‌گیری ارتودنسی و ثبت عمق وستیبول', en: '1. Orthodontic Impression Goals & Vestibular Anatomy' },
        body: {
          fa: 'برخلاف قالب‌گیری پروتزی متمرکز بر مارجین تکی، قالب ارتودنسی باید تا انتهای سالکوس باکال/لبیال، فرنوم‌ها، لندمارک‌های کام و آخرین مولر را بدون حفره یا کشیدگی ثبت کند.',
          en: 'Unlike single-tooth crown impressions, orthodontic alginate impressions must capture full vestibular sulcus extensions, frena, palatal vault, and terminal molars without drags or tears.',
        },
        sourceIds: ['proffit-ortho', 'phillips-materials'],
      },
      {
        id: 'ortho-imp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردها: مدل مطالعه و پلاک‌های متحرک', en: '2. Indications: Study Models & Removable Appliances' },
        body: {
          fa: 'زمانی که به ساخت پلاک متحرک آکریلی، هالی ریتینر یا فضانگهدار با ثبت عمق کامل بافت نرم نیاز باشد و اسکن مستقیم کام با چالش روبه‌رو باشد، آلژینات دقیق با تری بلند گزینه استاندارد است.',
          en: 'Indicated for orthodontic study models, space maintainers, and removable acrylic appliances requiring complete tissue-borne border capture.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-imp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ثبات ابعادی آلژینات و جایگزین اسکن', en: '3. Alginate Dimensional Stability Limits & Contraindications' },
        body: {
          fa: 'هیدروکلوئید برگشت‌ناپذیر (آلژینات) در هوای خشک دچار از دست دادن آب و انقباض (Syneresis) و در غوطه‌وری طولانی آب دچار تورم (Imbibition) می‌شود؛ لذا تاخیر در ریختن گچ یا ارسال بدون ضدعفونی غیرمجاز است.',
          en: 'Alginate undergoes syneresis in dry air and imbibition if soaked in water; delayed pouring or un-disinfected lab transport compromises accuracy.',
        },
        sourceIds: ['phillips-materials', 'cdc-infection'],
      },
      {
        id: 'ortho-imp-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. مدیریت رفلکس تهوع و وضعیت بیمار', en: '4. Gag-Reflex Control & Upright Positioning' },
        body: {
          fa: 'نشاندن بیمار در وضعیت عمودی، چانه کمی پایین، تنفس آرام از بینی و پرهیز از پر کردن بیش‌ازحد خلف تری از تحریک کام نرم و بروز رفلکس گگ جلوگیری می‌کند.',
          en: 'Position the patient upright with slight chin tilt, coach nasal breathing, and avoid over-loading the posterior tray edge to keep excess paste forward.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-imp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تری، کاسه عاری از گچ و پیمانه‌گیری', en: '5. Tray Fit, Clean Bowl & Powder-Water Prep' },
        body: {
          fa: 'امتحان تری در دهان با ۲–۳ میلی‌متر فضای باکال اطراف دندان/براکت و هم‌زدن ظرف پودر قبل از پیمانه‌گیری برای یکنواختی ذرات فیلر و آلژینات ضروری است.',
          en: 'Try trays in for 2–3 mm buccal/bracket clearance and fluff the canister prior to scooping so powder density remains uniform.',
        },
        sourceIds: ['proffit-ortho', 'phillips-materials'],
      },
      {
        id: 'ortho-imp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس هم‌زدن، نشست خلف به قدام و جداسازی سریع', en: '6. Mixing, Posterior-to-Anterior Seating & Snap Removal' },
        body: {
          fa: 'آلژینات مطابق نسبت IFU تا قوام کرمی صاف مخلوط می‌شود، مقدار کمی روی سطوح اکلوزال مالیده و تری ابتدا از عقب به جلو همراه بالابردن لب نشانده می‌شود؛ پس از ست کامل طبق IFU با حرکت قاطع در راستای محور دندان خارج و ضدعفونی می‌گردد.',
          en: 'Mix smoothly per IFU, wipe a small increment onto occlusal grooves, seat posteriorly first rolling forward while lifting lips, and snap out along tooth long axes once fully gelled before rinsing and disinfecting.',
        },
        sourceIds: ['proffit-ortho', 'phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-imp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت سطح قالب و مرز وستیبول', en: '7. Impression Integrity & Vestibular Capture QC' },
        body: {
          fa: 'ثبت بدون حباب تمام دندان‌ها، عمق کامل وستیبول، فرنوم‌ها و عدم سوراخ‌شدگی کف تری پیش‌شرط تایید قالب پیش از ضدعفونی و ریختن است.',
          en: 'Inspect occlusal detail, full vestibular sulcus capture, frena relief, and absence of tray show-through or tears before disinfection and pouring.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-imp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول قالب‌گیری ارتودنسی', en: '8. Common Alginate Impression Errors' },
        body: {
          fa: 'تکان دادن تری حین ست شدن (ایجاد کشیدگی و دوگانگی لبه)، کشیدن آهسته هنگام خروج (پارگی آلژینات) یا رها کردن قالب بدون بسته مرطوب باعث اعوجاج مدل می‌شود.',
          en: 'Tray movement during gelation, slow rocking removal instead of snap pull, or leaving impressions exposed to air ruins cast accuracy.',
        },
        sourceIds: ['phillips-materials', 'proffit-ortho'],
      },
      {
        id: 'ortho-imp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی ست‌شدن سریع/کند و حفره‌های هوا', en: '9. Troubleshooting Gelation Rate & Air Voids' },
        body: {
          fa: 'تنظیم دمای آب طبق IFU، شستشوی کامل بقایای سولفات کلسیم (گچ) از کاسه و مالیدن آلژینات با انگشت روی شیارهای اکلوزال پیش از نشاندن تری، حفره و تغییر زمان ژلاسیون را برطرف می‌کند.',
          en: 'Use plaster-free bowls, verify water temperature per IFU, and pre-wipe occlusal pits/bracket surrounds to prevent trapped voids.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-imp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل ریسک بلع/آسپیراسیون و ضدعفونی قبل از لابراتوار', en: '10. Airway Safety & Lab Disinfection Compliance' },
        body: {
          fa: 'نشست از عقب به جلو اضافه ماده را به جلو هدایت کرده و از افتادن آلژینات به حلق جلوگیری می‌کند؛ همچنین تمامی قالب‌ها قبل از ارسال به لابراتوار یا گچ‌ریزی باید طبق دستورالعمل CDC ضدعفونی شوند.',
          en: 'Posterior-to-anterior seating directs excess paste away from the soft palate, and every impression must be rinsed and disinfected per CDC protocol before lab transfer.',
        },
        sourceIds: ['cdc-infection', 'proffit-ortho'],
      },
      {
        id: 'ortho-imp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی ضدعفونی، زمان گچ‌ریزی و دستور ساخت', en: '11. Charting Disinfection, Pour Time & Lab Prescription' },
        body: {
          fa: 'ثبت زمان قالب‌گیری، ضدعفونی انجام‌شده، زمان ریختن فوری گچ و جزئیات طراحی اپلاینس روی فرم لابراتوار برای کنترل کیفیت ضروری است.',
          en: 'Log impression disinfection verification, prompt pour timestamp, and full appliance design prescription on the lab slip.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-imp-p1', text: { fa: 'امتحان تری در دهان (حفظ حداقل ۲–۳ میلی‌متر فضا تا سطوح باکال/براکت و پوشش کامل آخرین مولرها) و حاشیه‌بندی با موم در صورت نیاز', en: 'Try in trays for 2–3 mm buccal clearance and posterior molar coverage; add utility wax borders if short' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-imp-s1', text: { fa: 'مخلوط کردن آلژینات طبق نسبت پودر/آب IFU تا خمیر همگن کرمی و اعمال کمی آلژینات روی سطوح اکلوزال قبل از نشاندن تری', en: 'Mix alginate to smooth creamy consistency per IFU and wipe small amount onto occlusal surfaces before seating' }, materialRef: 'mat-alginate', sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'ortho-imp-s2', text: { fa: 'نشاندن تری ابتدا از عقب و چرخاندن به جلو همراه بالابردن لب برای خروج حباب هوا در وستیبول و کنترل رفلکس گگ', en: 'Seat tray posteriorly first and roll anteriorly while lifting lips to capture full vestibule cleanly' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-imp-s3', text: { fa: 'نگه داشتن ثابت تری تا پایان ژلاسیون کامل طبق IFU و خارج کردن قاطع در راستای محور طولی دندان‌ها', en: 'Hold tray motionless until full gelation per IFU, then snap out decisively along tooth long axis' }, materialRef: 'mat-alginate', sourceRef: 'phillips-materials', critical: true },
      { id: 'ortho-imp-s4', text: { fa: 'شستشو با آب سرد، اسپری ضدعفونی سازگار طبق زمان تماس، بسته‌بندی مرطوب و ریختن فوری گچ بدون تاخیر', en: 'Rinse, spray compatible disinfectant per contact time, wrap humidified, and pour promptly' }, sourceRef: 'cdc-infection', critical: true },
    ],
    qualityControl: [
      { fa: 'بررسی ثبت واضح تمام دندان‌ها، عمق سالکوس باکال/لینگوال، فرنوم‌ها و نبود پارگی، حباب یا تماس فلز تری', en: 'Inspect impression for full tooth anatomy, vestibular depth, frenum relief, and zero voids, tears, or tray show-through' },
    ],
    troubleshooting: [
      { fa: 'ست شدن بیش از حد سریع یا کند آلژینات: تعدیل دمای آب طبق IFU و حذف هرگونه بقایای گچ خشک‌شده از کاسه اختلاط', en: 'Premature or delayed gelation: verify clean plaster-free bowl and calibrate water temperature per brand IFU' },
    ],
    documentation: [
      { fa: 'ثبت زمان قالب‌گیری، ضدعفونی و زمان دقیق تحویل به لابراتوار یا ریختن گچ، به همراه دستور ساخت اپلاینس در کارت لابراتوار', en: 'Log impression disinfection time, prompt pour timestamp, and appliance design instructions on lab slip' },
    ],
    safetyNotes: [
      { fa: 'تری را ابتدا از بخش خلفی بنشانید و سپس به سمت قدام فشار دهید تا اضافه آلژینات به جای حلق به سمت جلو خارج شود.', en: 'Seat the posterior tray first and roll anteriorly to direct excess alginate away from the soft palate.' },
      { fa: 'تمامی قالب‌ها قبل از جابه‌جایی در بخش لابراتوار باید شستشو و با ماده سازگار طبق دستورالعمل کنترل عفونت ضدعفونی شوند.', en: 'Rinse and disinfect every impression before lab transport per clinic infection control protocol.' },
    ],
    commonMistakes: [
      { fa: 'باقی ماندن قالب آلژینات در هوای آزاد یا غوطه‌وری طولانی در آب که باعث انقباض (Syneresis) یا تورم (Imbibition) مدل گچی می‌شود.', en: 'Leaving alginate impressions unwrapped in open air or soaking in water prior to pouring.' },
    ],
    sourceIds: ['proffit-ortho', 'phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['orthodontic impression', 'alginate', 'study model', 'قالب ارتودنسی'],
  }),

  buildGuide({
    id: 'ortho-digital-scan',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-digital-scan',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'اسکن دیجیتال ارتودنسی (الاینر و مدل سه‌بعدی)', en: 'Orthodontic Digital Scanning' },
    englishTerminology: 'Full-Arch Orthodontic IOS for Aligners & Digital Setup',
    description: {
      fa: 'مسیر سیستماتیک اسکن کامل هر دو قوس برای طراحی الاینر شفاف، باندینگ غیرمستقیم و ریتینر؛ شامل مدیریت سطح براق کام، ثبت سطوح دیستال مولر آخر و اسکن بایت دوطرفه.',
      en: 'Systematic full-arch intraoral scanning workflow for clear aligners and indirect bonding covering palatal dryness, distal terminal molars, and bilateral MI bite capture.',
    },
    summary: {
      fa: 'اسکن ارتودنسی نیازمند دقت سراسری قوس، ثبت دیواره دیستال آخرین مولرها، حاشیه لثه‌ای تمیز برای خط برش الاینر و ثبت پایدار بایت دوطرفه است.',
      en: 'Full-arch orthodontic scanning prioritizes cross-arch trueness, complete terminal-molar distal walls, crisp gingival margins for aligner trimlines, and accurate bilateral MI bite registration.',
    },
    purpose: {
      fa: 'تولید فایل‌های سه‌بعدی استاندارد و بدون حفره برای الاینر شفاف، چاپ مدل و بایگانی دیجیتال.',
      en: 'Produce complete, artifact-free 3D arch meshes for aligner fabrication, 3D printing, and digital study models.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Sliders',
    indications: [
      { fa: 'اسکن کامل دو قوس برای طراحی الاینر شفاف، باندینگ غیرمستقیم، ساخت ریتینر و بایگانی مدل سه‌بعدی تشخیصی', en: 'Full-arch digital capture for clear aligners, indirect bonding trays, retainers, and 3D diagnostic models' },
    ],
    contraindications: [
      { fa: 'اتکا به اسکن دیجیتال منفرد برای اپلاینس‌های متکی بر مخاط متحرک عمقی وستیبول در صورت ناتوانی بافتی برای کنار زدن یکنواخت لب و گونه', en: 'Relying solely on IOS for deeply tissue-borne vestibular appliances when movable sulcus border molding cannot be stabilized' },
    ],
    patientFactors: [
      { fa: 'در بیماران با ترشح بزاق فراوان، استفاده همزمان از رترکتور لب/گونه و ساکشن و خشک نگه‌داشتن سطوح اکلوزال باعث تسریع دوخت (Stitching) نرم‌افزاری می‌شود', en: 'Patients with heavy salivation benefit from lip/cheek retractors plus active suctioning to speed optical mesh stitching' },
    ],
    requiredInstruments: [
      { fa: 'اسکنر داخل دهانی (IOS) با سری اتوکلاوشده یا غلاف یک‌بارمصرف مطابق IFU', en: 'Intraoral scanner (IOS) with sterilized or single-use sleeve/tip per IFU' },
      { fa: 'رترکتور دوطرفه گونه و لب (OptraGate یا رترکتور پلاستیکی اتوکلاوپذیر)', en: 'Bilateral lip/cheek retractor (e.g., OptraGate)' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'گاز استریل برای خشک کردن سطوح براق بزاقی و مکش بزاق‌گیر', en: 'Sterile gauze for mucosal/enamel drying & saliva suction' },
    ],
    equipmentPreparation: [
      { fa: 'کالیبراسیون سه‌بعدی اسکنر طبق دوره برند و گرم کردن پیش‌دمای آینه تیپ جهت جلوگیری از بخارگرفتگی حین اسکن', en: 'Verify scanner calibration schedule and pre-warm scanner mirror tip to prevent intraoral fogging' },
    ],
    contentSections: [
      {
        id: 'ortho-ios-sec-overview',
        domain: 'overview',
        title: { fa: '۱. الزامات دقت سراسری قوس در اسکن ارتودنسی', en: '1. Full-Arch Orthodontic IOS Trueness Overview' },
        body: {
          fa: 'اسکن قوس کامل نسبت به اسکن یک دندان تکی، مستعد خطای تجمعی در چرخش قوس است؛ بنابراین پیروی از مسیر پیوسته اسکن پیشنهادشده در IFU اسکنر و کنترل هم‌پوشانی بافت کلید دقت است.',
          en: 'Full-arch scans accumulate cross-arch stitching drift unless guided smoothly along the manufacturer scan path with clean, dry occlusal landmarks.',
        },
        sourceIds: ['mangano-2017-ios', 'proffit-ortho'],
      },
      {
        id: 'ortho-ios-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای بالینی مدل دیجیتال ارتودنسی', en: '2. Clinical Indications: Aligners, Retainers & IDB' },
        body: {
          fa: 'ثبت مستقیم دیجیتال برای ساخت الاینرهای شفاف، ریتینرهای وکیوم‌فرم یا پرینت‌سه‌بعدی، باندینگ غیرمستقیم و آنالیز بولتون دیجیتال جایگزین کارآمد قالب سنتی است.',
          en: 'Preferred for clear aligner setups, Essix/3D-printed retainers, indirect bonding trays, and digital space analysis without alginate distortion.',
        },
        sourceIds: ['proffit-ortho', 'mangano-2017-ios'],
      },
      {
        id: 'ortho-ios-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های نوری و بافت متحرک در اسکنر داخل دهانی', en: '3. Optical Limitations & Soft-Tissue Movement' },
        body: {
          fa: 'بزاق جمع‌شده، خونریزی فعال، براقیت شدید فلز یا حرکت زبان/لب در مسیر دوربین باعث ایجاد آرتیفکت مش، دوگانگی و خطای ثبت بایت می‌شود.',
          en: 'Pooling saliva, bleeding, reflective metallic crowns, and tongue or cheek motion interfere with optical stitching and bite registration.',
        },
        sourceIds: ['mangano-2017-ios'],
      },
      {
        id: 'ortho-ios-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، رفلکس گگ و کنترل بزاق', en: '4. Patient Comfort, Saliva Control & Cheek Retraction' },
        body: {
          fa: 'پرهیز از تماس مداوم سر اسکنر با کام نرم در بیماران حساس و کنار زدن کامل لب و گونه با رترکتور، اسکن سریع‌تر و کم‌استرس‌تر فراهم می‌سازد.',
          en: 'Avoid resting the wand on the soft palate in sensitive patients and use full cheek/lip retraction to keep soft tissue clear of tooth margins.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ios-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تیپ استریل، گرمایش آینه و رترکتور', en: '5. Sterile Tip, Anti-Fog Warmup & Retractor Setup' },
        body: {
          fa: 'بررسی سلامت آینه داخلی تیپ (نبود خش یا لکه اثر انگشت)، ضدعفونی بدنه هندپیس طبق دستورالعمل CDC و نصب رترکتور پیش از آغاز اسکن الزامی است.',
          en: 'Inspect scanner mirror for scratches/smudges, follow CDC reprocessing on removable tips/handpiece sheaths, and seat retractors before starting.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-ios-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. مسیر یکنواخت اسکن دو قوس و ثبت بایت دوطرفه', en: '6. Systematic Arch Scan Path & Bilateral Bite Scan' },
        body: {
          fa: 'پس از حذف پلاک و خشک کردن نسبی، سطوح اکلوزال، پالاتال/لینگوال و باکال هر قوس به همراه دیواره دیستال مولر آخر و طاق کام (در صورت نیاز اپلاینس) اسکن شده و سپس بایت در MI دوطرفه ثبت می‌گردد.',
          en: 'Scan occlusal, palatal/lingual, and buccal sweeps continuously—including distal walls of terminal molars and palate as needed—then capture bilateral buccal bite scans in stable MI.',
        },
        sourceIds: ['proffit-ortho', 'mangano-2017-ios'],
      },
      {
        id: 'ortho-ios-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت مش سه‌بعدی و نقشه تماس اکلوزال', en: '7. 3D Mesh Completeness & Occlusal Contact Map QC' },
        body: {
          fa: 'چرخش کامل مدل روی صفحه برای یافتن حفره‌های لثه‌ای، حذف قطعات شناور گونه/زبان و تطبیق نقشه تماس نرم‌افزاری با بایت واقعی بیمار پیش از ارسال الزامی است.',
          en: 'Inspect rotated meshes for missing gingival trimlines or distal molar gaps, trim stray cheek artifacts, and confirm occlusal contacts match intraoral MI.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ios-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول اسکن ارتودنسی', en: '8. Common Orthodontic IOS Errors' },
        body: {
          fa: 'حذف دیواره دیستال آخرین مولرها (که فیت الاینر را مختل می‌کند)، ثبت بایت پیش‌آمدگی به جای MI یا پرش سریع اسکنر روی سطح قدامی صاف، خطاهای اصلی‌اند.',
          en: 'Omitting distal terminal molar contours, scanning an edge-to-edge protruded bite instead of true MI, or sweeping too quickly across smooth incisors.',
        },
        sourceIds: ['proffit-ortho', 'mangano-2017-ios'],
      },
      {
        id: 'ortho-ios-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی از دست رفتن ردیابی (Tracking Loss)', en: '9. Troubleshooting Tracking Loss & Saliva Glare' },
        body: {
          fa: 'در صورت قطع ردیابی، تیپ را به آخرین دندان پُرشیار شناخته‌شده (پرمولر/مولر) بازگردانده، بزاق سطح را خشک کرده و با چرخش ملایم به آرامی پیشروی کنید.',
          en: 'Return the scanner head to an already-captured posterior occlusal landmark, blot glossy saliva with gauze, and advance slowly past smooth incisal edges.',
        },
        sourceIds: ['mangano-2017-ios', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-ios-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل عفونت تیپ اسکنر و ایمنی براکت‌ها', en: '10. Scanner Tip Reprocessing & Bracket Safety' },
        body: {
          fa: 'سری اسکنر پس از هر بیمار مطابق IFU اتوکلاو یا تعویض می‌شود؛ در بیماران دارای براکت ثابت نیز سر اسکنر بدون کوبیدن به بال‌های براکت عبور داده می‌شود.',
          en: 'Reprocess or discard scanner sleeves strictly per CDC and device IFU; glide lightly over fixed brackets to prevent accidental wing debonding.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-ios-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی کد بیمار، فایل STL/PLY و ارسال لابراتوار', en: '11. Patient ID Verification & Digital Lab Archiving' },
        body: {
          fa: 'تطبیق نام و کد بیمار، پیوست عکس‌های داخل/خارج دهانی و نسخه دیجیتال و تایید رسید ارسال به لابراتوار پیش از حذف فایل‌های موقت ضروری است.',
          en: 'Verify patient identity/scan date, attach intraoral photos and prescription, and confirm lab upload receipt.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-ios-p1', text: { fa: 'حذف پلاک یا بقایای کامپوزیت قبل از اسکن، نصب رترکتور لب/گونه و خشک نگه‌داشتن سطوح دندانی و لثه', en: 'Remove heavy plaque/flash, place lip/cheek retractor, and dry tooth/gingival surfaces' }, sourceRef: 'proffit-ortho' },
    ],
    procedureChecklist: [
      { id: 'ortho-ios-s1', text: { fa: 'اجرای مسیر اسکن یکنواخت قوس پایین و بالا (اکلوزال -> لینگوال/پالاتال -> باکال) شامل دیواره دیستال مولر آخر و طاق کام در صورت نیاز', en: 'Scan mandibular and maxillary arches sequentially (occlusal -> lingual/palatal -> buccal), capturing terminal molar distals and palate if needed' }, sourceRef: 'mangano-2017-ios', critical: true },
      { id: 'ortho-ios-s2', text: { fa: 'اسکن دوطرفه بایت در حداکثر تماس (MI) با نگه داشتن ثابت فک بیمار و پرهیز از جلوآوردن فک پایین', en: 'Capture bilateral buccal bite scans in stable maximum intercuspation (MI) without mandibular protrusion' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-ios-s3', text: { fa: 'توقف و بررسی مدل سه‌بعدی در نماهای اکلوزال و مارجین لثه، تکمیل حفره‌های مش و پاک کردن آرتیفکت زبان/گونه', en: 'Inspect 3D mesh for holes along gingival trimlines, patch missing zones, and trim tongue/cheek artifacts' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'ortho-ios-s4', text: { fa: 'ارسال فایل استاندارد با کد بیمار، بررسی نقشه اکلوژن و استریل‌سازی/تعویض تیپ اسکنر مطابق IFU و کنترل عفونت', en: 'Verify occlusal map, export patient-matched STL/PLY files, and reprocess scanner tip per CDC/IFU' }, sourceRef: 'cdc-infection' },
    ],
    qualityControl: [
      { fa: 'بررسی نمای تماس اکلوزال (Occlusion map) روی نرم‌افزار اسکنر و تطبیق بصری با تماس واقعی دهان بیمار و دیستال مولر آخر', en: 'Verify software occlusal contact map matches true intraoral MI bite and terminal molar distals are complete' },
    ],
    troubleshooting: [
      { fa: 'از دست رفتن ردیابی (Tracking loss) روی دندان‌های قدامی یا کام صاف: برگرداندن تیپ اسکنر به آخرین ناحیه شناخته‌شده پرشیار (پرمولر/مولر) و حرکت آهسته با چرخش ملایم به سمت جلو', en: 'Tracking loss in flat palate/incisors: return tip to an occlusal posterior anchor landmark and advance smoothly' },
    ],
    documentation: [
      { fa: 'تایید کد بیمار و تاریخ اسکن، ارسال فایل STL/PLY همراه نسخه لابراتوار و عکس‌های داخل دهانی به پورتال لابراتوار', en: 'Verify patient ID/scan date, attach Rx and intraoral photos, and archive STL/PLY submission receipt' },
    ],
    safetyNotes: [
      { fa: 'در بیماران تحت درمان ارتودنسی ثابت، تیپ اسکنر را آرام از روی براکت‌ها عبور دهید تا فشار مکانیکی باعث کنده شدن براکت نشود، و از تیپ استریل برای هر بیمار استفاده کنید.', en: 'Glide the scanner head smoothly past fixed brackets without bumping wings, using a freshly sterilized or single-use tip per patient.' },
    ],
    commonMistakes: [
      { fa: 'اسکن ناقص سطح دیستال آخرین مولرها یا خط حاشیه لثه که در طراحی الاینر شفاف مشکل فیت ایجاد می‌کند.', en: 'Omitting distal surfaces of terminal molars or gingival trimlines, compromising clear aligner retention.' },
    ],
    sourceIds: ['proffit-ortho', 'mangano-2017-ios', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['digital scan', 'aligner', 'ios', 'اسکن ارتودنسی'],
  }),
];
