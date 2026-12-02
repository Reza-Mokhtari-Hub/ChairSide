import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PEDIATRIC_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'ped-exam',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-exam',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'معاینه دندانپزشکی کودکان و هدایت رفتار', en: 'Pediatric Examination' },
    englishTerminology: 'Pediatric Oral Exam, Trauma Triage & Behavior Guidance',
    description: {
      fa: 'چارچوب بالینی جامع معاینه کودک شامل نخستین ویزیت تا ۱۲ ماهگی، رویکرد Tell-Show-Do، معاینه زانو به زانو، غربالگری ریسک پوسیدگی، تریاژ اورژانس ترومای دندانی IADT (شیری در برابر دائمی)، ملاحظات کودکان با نیازهای ویژه و مستندسازی حفاظت کودک.',
      en: 'Comprehensive pediatric examination covering first visit by 12 months, Tell-Show-Do behavior guidance, knee-to-knee infant positioning, caries risk assessment, IADT dental trauma triage (primary vs. permanent avulsion), SHCN sensory adaptations, and child safeguarding documentation.',
    },
    summary: {
      fa: 'معاینه موفق کودک بر ارتباط آرام متناسب با سن، معاینه غیرتهاجمی بدون فشار سوند تیز، تصویربرداری هدفمند بر اساس ریسک پوسیدگی/تماس بسته، تریاژ دقیق ترومای شیری و دائمی و ثبت دقیق یافته‌های تکاملی و ایمنی استوار است.',
      en: 'Effective pediatric examinations combine Tell-Show-Do communication, gentle non-cavitation mirror exams, risk-based radiograph selection, accurate primary vs. permanent trauma triage, and thorough safeguarding records.',
    },
    purpose: {
      fa: 'ایجاد تجربه مثبت در اولین مراجعه کودک، تشخیص زودهنگام پوسیدگی زودرس کودکی (ECC)، مداخله ایمن در ترومای دندانی و پشتیبانی از کودکان با نیازهای ویژه.',
      en: 'Build lifelong dental trust while identifying ECC, eruption/space anomalies, pediatric dental trauma, and special healthcare needs early.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'Smile',
    indications: [
      { fa: 'نخستین معاینه رویش دندان شیری (حداکثر ۱۲ ماهگی یا ۶ ماه پس از رویش اولین دندان)، چکاپ‌های دوره‌ای و ارزیابی ریسک پوسیدگی', en: 'First infant oral exam (by 12 months / within 6 months of first tooth), periodic recalls, and caries-risk stratification' },
      { fa: 'مراجعات فوری ترومای دندانی یا بافت نرم دهانی در کودکان و نوجوانان جهت تریاژ بر اساس گایدلاین IADT ۲۰۲۰', en: 'Urgent pediatric dental or oral soft-tissue trauma evaluations triaged under IADT 2020 guidance' },
    ],
    contraindications: [
      { fa: 'اجرای درمان انتخابی غیرفوری با اجبار فیزیکی در کودک دچار وحشت حاد پیش از ارتباط Tell-Show-Do و مشاوره آگاهانه والدین', en: 'Proceeding with elective invasive care under forceful restraint prior to Tell-Show-Do rapport and informed caregiver discussion' },
      { fa: 'کاشت مجدد (Replantation) دندان شیری بیرون‌افتاده از حفره (Avulsed primary tooth) که به جوانه دندان دائمی زیرین آسیب می‌زند', en: 'Replanting an avulsed primary tooth, which risks severe damage to the underlying permanent successor bud' },
    ],
    patientFactors: [
      { fa: 'در کودکان با اضطراب شدید، اوتیسم یا نیازهای ویژه مراقبتی (SHCN)، کاهش محرک‌های حسی (نور مستقیم/صدای ساکشن)، نوبت کوتاه‌تر و پیش‌بینی‌پذیری مراحل ضروری است', en: 'For anxious children or those with Special Healthcare Needs (SHCN), reduce sensory overload, schedule concise visits, and keep steps predictable' },
      { fa: 'در ترومای بیرون‌افتادگی (Avulsion): دندان شیری هرگز دوباره کاشته نمی‌شود؛ اما دندان دائمی بیرون‌افتاده باید فوری کاشته شود یا در شیر سرد / HBSS / سالین تا انتقال اورژانس نگهداری گردد', en: 'In avulsion trauma: NEVER replant a primary tooth; replant an avulsed permanent tooth urgently or transport in cold milk / HBSS / saline' },
      { fa: 'بررسی الگوهای کبودی، آسیب لب/فرنوم غیرمتناسب با شرح واقعه یا غفلت شدید دندانی و مستندسازی عینی حفاظت کودک مطابق مقررات قانونی و پروتکل کلینیک', en: 'Inspect unexplained perioral bruising, frenum tears, or severe neglect objectively and follow institutional child-safeguarding reporting protocols' },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی سایز کودک و سوند نوک‌گرد (تنها برای پاک کردن آرام دبری، بدون فشار به شیارها)', en: 'Pediatric mouth mirror & blunt explorer (visual/gentle debris check without pit probing)' },
      { fa: 'مسواک آموزشی کودک و مدل دندانی نمایشی', en: 'Demonstration pediatric toothbrush & dental model' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'عینک محافظ رنگی کودک، گاز استریل مرطوب برای پاک کردن پلاک، و فرم ارزیابی ریسک پوسیدگی AAPD', en: 'Pediatric tinted eyewear, moist gauze for plaque wiping & AAPD caries risk form' },
      { fa: 'برگه آموزش بهداشت، تغذیه شبانه و دستورالعمل اورژانس تروما برای والدین', en: 'Parent oral hygiene, nighttime feeding & dental trauma action sheet' },
    ],
    equipmentPreparation: [
      { fa: 'تنظیم نور ملایم دور از چشم کودک، ساکشن آرام و چیدمان ابزارهای غیرتهاجمی خارج از دید مستقیم کودک', en: 'Stage gentle indirect lighting, quiet suction setup, and non-threatening demo items out of direct sightline' },
    ],
    contentSections: [
      {
        id: 'ped-exam-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهداف معاینه زودهنگام و ایجاد خانه دندانی', en: '1. Early Dental Home & Non-Invasive Exam Objectives' },
        body: {
          fa: 'نخستین معاینه تا سن ۱۲ ماهگی پایه‌گذار پیشگیری از پوسیدگی زودرس کودکی (ECC) است و معاینه آرام با مشارکت والدین تجربه روانی مثبتی در حافظه کودک می‌سازد.',
          en: 'Establishing a dental home by 12 months enables early childhood caries prevention, feeding counseling, and positive behavioral conditioning.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-exam-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های چکاپ، ارزیابی رویش و تریاژ تروما', en: '2. Indications: Wellness Recalls, Space Check & Trauma Triage' },
        body: {
          fa: 'ارزیابی دوره‌ای الگوی رویش و حفظ فضا پس از کشیدن زودرس دندان شیری، غربالگری لکه‌های سفید دمینرالیزاسیون و تریاژ فوری آسیب‌های ضربه‌ای مطابق IADT در این راهنما پوشش داده می‌شوند.',
          en: 'Covers periodic eruption/space monitoring after premature primary loss, white-spot caries screening, and immediate IADT dental trauma triage.',
        },
        sourceIds: ['aapd-manual', 'iadt-2020-trauma'],
      },
      {
        id: 'ped-exam-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های معاینه تهاجمی و ممنوعیت کاشت مجدد دندان شیری', en: '3. Probing Restraints & Primary Avulsion Contraindication' },
        body: {
          fa: 'فشار دادن سوند تیز درون شیارهای شیری/دائمی می‌تواند مینای دمینرالیزه قابل ترمیم را سوراخ کند؛ همچنین کاشت مجدد دندان شیری بیرون‌افتاده به جوانه دندان دائمی آسیب می‌زند.',
          en: 'Forcing sharp explorers into sticky fissures fractures remineralizable enamel, and replanting an avulsed primary tooth risks ankylosis or permanent bud injury.',
        },
        sourceIds: ['aapd-manual', 'iadt-2020-trauma'],
      },
      {
        id: 'ped-exam-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. هدایت بیمار با نیازهای ویژه (SHCN)، تروما و حفاظت کودک', en: '4. SHCN Adaptations, IADT Avulsion & Safeguarding' },
        body: {
          fa: 'توجه به نیازهای حسی کودکان SHCN، تفکیک سریع دندان شیری از دائمی در اورژانس ترومای آوالژن و ثبت دقیق علائم هشداردهنده سوءرفتار یا غفلت بخش جدایی‌ناپذیر معاینه است.',
          en: 'Tailoring sensory conditions for SHCN children, separating primary from permanent avulsion protocols, and documenting safeguarding observations accurately are essential.',
        },
        bullets: [
          { fa: 'آوالژن دندان دائمی (IADT ۲۰۲۰): شستشوی ملایم آلودگی با سالین/شیر بدون دست‌زدن به ریشه و کاشت فوری یا نگهداری در شیر سرد/HBSS/سالین (پرهیز از آب شیر یا خشکی).', en: 'Permanent avulsion (IADT 2020): hold crown only, rinse gently with saline/milk, replant immediately or store in cold milk/HBSS/saline (never dry or tap water).' },
          { fa: 'آوالژن دندان شیری (IADT ۲۰۲۰): هرگز دوباره کاشته نمی‌شود؛ بررسی احتمال بلع/آسپیراسیون یا ورود به استخوان (Intrusion) و آرام‌سازی کودک/والدین.', en: 'Primary avulsion (IADT 2020): do NOT replant; check radiographs to rule out complete intrusion or aspiration and reassure caregivers.' },
        ],
        sourceIds: ['iadt-2020-trauma', 'aapd-manual', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'ped-exam-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی صندلی کودک، نور غیرمستقیم و ابزار نمایشی', en: '5. Child-Friendly Operatory, Indirect Light & Demo Prep' },
        body: {
          fa: 'آماده کردن عینک رنگی، مسواک آموزشی و حذف ابزارهای تیز از میدان دید پیش از نشستن کودک، اضطراب اولیه را کاهش می‌دهد.',
          en: 'Place tinted sunglasses and demo toothbrush forward while keeping sharp instruments out of sight before seating the child.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-exam-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی Tell-Show-Do، معاینه زانو به زانو و غربالگری', en: '6. Tell-Show-Do, Knee-to-Knee Exam & Risk Workflow' },
        body: {
          fa: 'با زبان متناسب با سن توضیح دهید، ابزار را روی انگشت کودک نمایش دهید و سپس معاینه بافت نرم، دندان‌های خشک‌شده با گاز، فضاهای بین‌دندانی و اکلوژن را با تقویت مثبت پیوسته اجرا کنید.',
          en: 'Apply Tell-Show-Do on the child’s finger, examine infants knee-to-knee with caregiver support, inspect gauze-dried enamel for white spots, and stratify caries risk.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-exam-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای تجویز رادیوگرافی فردی و کنترل فضا', en: '7. Individualized Radiographic Selection & Space QC' },
        body: {
          fa: 'تجویز بایت‌وینگ در کودکان نباید بر اساس سن ثابت بدون معاینه انجام شود؛ بر اساس بسته بودن تماس مولرهای شیری، ریسک پوسیدگی و معیارهای ADA/AAOMR ۲۰۲۶ تصمیم‌گیری کنید.',
          en: 'Select bitewing or periapical radiographs strictly by clinical indication—such as closed primary molar contacts and elevated caries risk—per ADA/AAOMR 2026 guidance.',
        },
        sourceIds: ['ada-aaomr-2026-selection', 'aapd-manual'],
      },
      {
        id: 'ped-exam-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در معاینه کودکان', en: '8. Common Pediatric Examination Errors' },
        body: {
          fa: 'عجله برای درمان تهاجمی پیش از آشنایی حسی، کاشت مجدد دندان شیری پس از ضربه، یا استفاده از سوند تیز در شیارهای اولیه از خطاهای رایج بالینی‌اند.',
          en: 'Forcing invasive procedures before Tell-Show-Do, replanting avulsed primary incisors, or probing sticky fissures with sharp explorers.',
        },
        sourceIds: ['aapd-manual', 'iadt-2020-trauma'],
      },
      {
        id: 'ped-exam-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی امتناع کودک از صندلی و همکاری محدود', en: '9. Troubleshooting Chair Refusal & Anxiety' },
        body: {
          fa: 'در خردسالان مقاوم به صندلی یونیت، انتقال آرام به معاینه زانو به زانو در آغوش والدین، بازی شمارش دندان با مسواک و تقسیم اهداف در ویزیت‌های کوتاه‌تر همکاری را برمی‌گرداند.',
          en: 'For chair refusal in toddlers, transition seamlessly to knee-to-knee lap positioning, toothbrush counting games, and short graduated visits.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-exam-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی معاینه، حفاظت اشعه کودکان و مستندسازی حفاظت کودک', en: '10. Probing Safety, Pediatric ALARA & Child Safeguarding' },
        body: {
          fa: 'تایید ایمنی بافتی، کاهش دوز اشعه با رعایت معیارهای انتخابی کودکان و گزارش فوری موارد مشکوک آسیب غیرتصادفی مطابق قوانین محلی ایمنی کودک را تضمین می‌کنند.',
          en: 'Avoid explorer cavitation, minimize pediatric ionizing exposure via strict selection criteria, and follow mandatory safeguarding reporting per local law.',
        },
        sourceIds: ['ada-aaomr-2026-selection', 'aapd-manual', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'ped-exam-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی مقیاس Frankl، ریسک پوسیدگی و پیگیری', en: '11. Charting Frankl Behavior, Caries Risk & Recall' },
        body: {
          fa: 'ثبت رده‌بندی رفتاری Frankl، وضعیت ریسک پوسیدگی، نمودار رویش و فضای قوس، یافته‌های تروما (یا حفاظت کودک در صورت وجود) و فاصله پیگیری الزامی است.',
          en: 'Document Frankl behavior rating, AAPD caries risk profile, eruption/space status, trauma notes if applicable, and customized recall interval.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-ex-p1', text: { fa: 'بررسی شرح حال پزشکی، سابقه مراجعات قبلی، نیازهای ویژه (SHCN)، اضطراب والدین و عادات تغذیه‌ای/شیشه شیر', en: 'Review medical history, prior visits, SHCN adaptations, caregiver anxiety, and bottle/dietary habits' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-ex-p2', text: { fa: 'آماده‌سازی ابزارها دور از دید مستقیم کودک و قرار دادن عینک محافظ و مسواک آموزشی روی میز', en: 'Stage sharp instruments out of sight and place child eyewear and demo brush ready' }, sourceRef: 'mcdonald-pediatric' },
    ],
    procedureChecklist: [
      { id: 'ped-ex-s1', text: { fa: 'اجرای Tell-Show-Do روی دست کودک با آینه و پوآر هوا (یا معاینه زانو به زانو برای زیر ۳ سال) پیش از ورود به دهان', en: 'Perform Tell-Show-Do on child’s fingernail (or knee-to-knee exam under age 3) before intraoral entry' }, sourceRef: 'aapd-manual' },
      { id: 'ped-ex-s2', text: { fa: 'معاینه منظم بافت نرم، شیارهای دندان، لکه‌های سفید دمینرالیزاسیون (پس از خشک کردن با گاز) و اکلوژن/رویش', en: 'Examine soft tissues, dried enamel white spots, caries, and eruption/space relationships gently' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-ex-s3', text: { fa: 'در مراجعه تروما: تفکیک شیری از دائمی، ممنوعیت کاشت مجدد دندان شیری و هدایت فوری/ذخیره دندان دائمی در شیر یا HBSS', en: 'In trauma: separate primary vs. permanent tooth, never replant avulsed primary teeth, and triage permanent avulsion in cold milk/HBSS' }, sourceRef: 'iadt-2020-trauma', critical: true },
      { id: 'ped-ex-s4', text: { fa: 'تعیین سطح ریسک پوسیدگی، غربالگری نیاز به بایت‌وینگ (تماس بسته و ریسک) و آموزش مسواک والدین', en: 'Assign caries risk, verify individualized radiograph need, and coach parent-assisted brushing' }, sourceRef: 'ada-aaomr-2026-selection' },
    ],
    qualityControl: [
      { fa: 'بررسی نیاز به رادیوگرافی بایت‌وینگ بر اساس بسته بودن کانتکت‌های مولر شیری و سطح ریسک پوسیدگی مطابق معیارهای ۲۰۲۶ ADA/AAOMR', en: 'Verify individualized radiographic need based on closed primary molar contacts and caries risk per 2026 ADA/AAOMR guidance' },
    ],
    troubleshooting: [
      { fa: 'امتناع کودک از نشستن روی صندلی یونیت: انتقال به معاینه زانو به زانو در آغوش والدین یا استفاده از مسواک شمارش دندان قبل از ورود آینه', en: 'Chair refusal in toddlers: switch to caregiver-lap knee-to-knee exam or begin with toothbrush counting game before mirror placement' },
    ],
    documentation: [
      { fa: 'ثبت رده‌بندی همکاری رفتاری (مقیاس Frankl)، امتیاز ریسک پوسیدگی AAPD، یافته‌های رویش/فضا، تروما/حفاظت کودک و فاصله نوبت در پرونده', en: 'Record Frankl behavior score, AAPD caries risk status, eruption/space chart, trauma/safeguarding notes, and tailored recall interval' },
    ],
    safetyNotes: [
      { fa: 'از اکسپلورر تیز برای فشار دادن درون شیارهای مشکوک خودداری کنید و در صورت آوالژن دندان شیری هرگز آن را دوباره در حفره قرار ندهید.', en: 'Never force sharp explorers into sticky fissures and never replant an avulsed primary tooth.' },
    ],
    commonMistakes: [
      { fa: 'شروع درمان‌های تهاجمی در اولین جلسه بدون آشنایی کودک با محیط، صداها و تکنیک Tell-Show-Do.', en: 'Rushing into invasive care on a first visit before establishing rapport with Tell-Show-Do.' },
    ],
    sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'iadt-2020-trauma', 'ada-aaomr-2026-selection', 'local-clinic-protocol-unverified'],
    tags: ['pediatric', 'exam', 'tell show do', 'trauma', 'iadt', 'معاینه کودکان'],
  }),

  buildGuide({
    id: 'ped-fissure-sealant',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-fissure-sealant',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'فیشور سیلانت (شیارپوش دندان‌های دائمی و شیری)', en: 'Fissure Sealant' },
    englishTerminology: 'Pit and Fissure Sealant Placement',
    description: {
      fa: 'پروتکل گام‌به‌گام بر اساس گایدلاین ADA/AAPD ۲۰۱۶ شامل کاربرد سیلانت برای شیارهای سالم و ضایعات غیرکاویته مینایی، پاکسازی با پامیس فاقد روغن و فلوراید، ایزولاسیون کاملاً خشک، اچ فسفریک اسید، اعمال سیلانت رزینی و کنترل حباب و اکلوژن.',
      en: 'ADA/AAPD 2016 guideline-aligned fissure sealant protocol covering sound and noncavitated occlusal fissures, oil-free pumice cleaning, strict dry isolation, enamel etching, resin/GI placement, and occlusion verification.',
    },
    summary: {
      fa: 'راهنمای ADA و AAPD (۲۰۱۶) کاربرد سیلانت را هم برای سطوح اکلوزال سالم و هم برای ضایعات پوسیدگی غیرکاویته اولیه در مولرهای شیری و دائمی کودکان توصیه می‌کند؛ در ایزولاسیون دشوار مولر نیمه‌رویش‌یافته، گلاس آینومر موقت انتخاب ایمن‌تری است.',
      en: 'The 2016 ADA/AAPD guideline strongly recommends pit-and-fissure sealants on both sound and noncavitated occlusal surfaces of primary and permanent molars; interim high-viscosity GI protects partially erupted teeth when dry isolation fails.',
    },
    purpose: {
      fa: 'مسدودسازی مکانیکی شیارهای عمیق اکلوزال برای پیشگیری و توقف ضایعات اولیه پوسیدگی در کودکان و نوجوانان.',
      en: 'Prevent new occlusal caries and arrest noncavitated lesions across primary and permanent molars.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Smile',
    indications: [
      { fa: 'شیارها و فرورفتگی‌های عمیق سالم و نیز ضایعات پوسیدگی غیرکاویته اکلوزال در مولرهای دائمی اول و دوم و مولرهای شیری (طبق گایدلاین ADA/AAPD ۲۰۱۶)', en: 'Sound occlusal pits/fissures AND noncavitated occlusal carious lesions in primary and permanent molars (per 2016 ADA/AAPD guideline)' },
    ],
    contraindications: [
      { fa: 'پوسیدگی کاویته آشکار عاجی نیازمند ترمیم یا پوسیدگی بین‌دندانی؛ یا مولر نیمه‌رویش‌یافته زیر اپرکولوم بدون امکان کنترل رطوبت برای سیلانت رزینی', en: 'Frank cavitated dentin caries requiring restoration, or partially erupted molars under operculum unable to sustain dry resin isolation' },
    ],
    patientFactors: [
      { fa: 'در کودکان با ترشح بزاق زیاد یا رویش ناقص مولر اول دائمی، از گلاس آینومر موقت تا زمان فراهم شدن ایزولاسیون خشک برای سیلانت رزینی استفاده کنید', en: 'In partially erupted first molars or limited cooperation, place interim GI sealant until dry resin isolation is feasible' },
    ],
    requiredInstruments: [
      { fa: 'برس/کاپ پروفیلاکسی کم‌سرعت و ابزار هدایت رزین (اکسپلورر/میکروبراش)', en: 'Low-speed prophy brush/cup & fine microbrush/explorer' },
      { fa: 'رابردم یا ایزولیت/پنبه‌رول و مثلث‌های جاذب بزاق (Dry angles) + ساکشن پرقدرت', en: 'Rubber dam or Isolite / cotton rolls, parotid dry angles & high-volume suction' },
      { fa: 'دستگاه لایت کیور با عینک/شیلد محافظ چشم بیمار و اپراتور', en: 'Calibrated LED curing light with ocular protection shields' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps'],
    materials: [
      { fa: 'پامیس فاقد روغن و فلوراید (پرهیز از خمیرهای حاوی روغن یا فلوراید)', en: 'Oil-free, fluoride-free pumice slurry' },
      { fa: 'ژل اسید فسفریک ۳۷٪ و رزین فیشور سیلانت (یا گلاس آینومر ویسکوزیته بالا در رطوبت‌زدایی دشوار)', en: '37% phosphoric acid etch & resin sealant (or high-viscosity GI when moisture control fails)' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'چک کردن خروج خشک هوای عاری از رطوبت و روغن پوآر، آماده بودن ساکشن با قدرت بالا و تست لایت کیور', en: 'Verify oil/water-free air syringe blow, high-volume suction readiness, and curing light output' },
    ],
    contentSections: [
      {
        id: 'ped-seal-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبنای علمی پیشگیری و توقف پوسیدگی با سیلانت', en: '1. Clinical Rationale & 2016 ADA/AAPD Evidence Basis' },
        body: {
          fa: 'گایدلاین مشترک ADA و AAPD (۲۰۱۶) نشان می‌دهد سیلانت‌ها روی سطوح اکلوزال سالم و حتی ضایعات غیرکاویته مینایی خطر پیشرفت پوسیدگی را به شکل چشمگیری کاهش می‌دهند.',
          en: 'The 2016 ADA/AAPD clinical guideline confirms sealants sharply reduce occlusal caries progression on both sound pits/fissures and noncavitated incipient enamel lesions.',
        },
        sourceIds: ['ada-aapd-sealants-2016', 'aapd-manual'],
      },
      {
        id: 'ped-seal-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب بین سیلانت رزینی و گلاس آینومر', en: '2. Indications: Resin vs. High-Viscosity Glass Ionomer Sealant' },
        body: {
          fa: 'میزان کنترل رطوبت قابل دستیابی هنگام اجرا، تعیین‌کننده انتخاب بین رزین با ماندگاری بالا یا گلاس آینومر موقت متحمل رطوبت است.',
          en: 'Achievable chairside moisture control dictates selecting durable resin-based sealants versus moisture-tolerant interim glass ionomer.',
        },
        bullets: [
          { fa: 'سیلانت رزینی: ارجح در تمام دندان‌هایی که ایزولاسیون کاملاً خشک و مینای گچی یکنواخت قابل حفظ است.', en: 'Resin sealant: highest retention when strict dry isolation and chalky-white enamel etch are sustained.' },
          { fa: 'گلاس آینومر (ART/Interim Sealant): رهایش فلوراید و پوشش موقت محافظ در مولرهای نیمه‌رویش‌یافته زیر لثه تا رویش کامل.', en: 'High-viscosity GI sealant: interim protective seal on partially erupted molars under opercula until resin bonding becomes feasible.' },
        ],
        sourceIds: ['ada-aapd-sealants-2016', 'aapd-manual'],
      },
      {
        id: 'ped-seal-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها: پوسیدگی عاجی و نقص کنترل رطوبت', en: '3. Contraindications: Cavitated Caries & Salivary Contamination' },
        body: {
          fa: 'شیارهای دارای حفره عاجی باز یا پوسیدگی پروگزیمال باید ترمیم شوند و اعمال رزین روی مینای مرطوب یا آلوده به بزاق فوراً منجر به شکست باند می‌شود.',
          en: 'Cavitated dentin caries or interproximal lesions require restoration, while applying resin over saliva-contaminated enamel causes rapid bond failure.',
        },
        sourceIds: ['ada-aapd-sealants-2016', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-seal-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی مرحله رویش، همکاری و نیازهای محافظتی کودک', en: '4. Eruption Stage, Cooperation & Caries-Risk Check' },
        body: {
          fa: 'بررسی سطح رویش مولر اول/دوم دائمی، میزان همکاری کودک برای تحمل رابردم یا رول پنبه و استفاده از عینک محافظ نوری پیش‌نیاز اجرا است.',
          en: 'Assess eruption height of first/second permanent molars, child cooperation for isolation, and ocular comfort prior to starting.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-seal-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی خط هوای بدون روغن و لایت کیور', en: '5. Oil-Free Air Line, Isolation & Curing Light Prep' },
        body: {
          fa: 'اطمینان از خشک و بدون روغن بودن پوآر هوا، آماده بودن ساکشن پرقدرت و بررسی سلامت باتری/رادیومتر لایت کیور پیش از اچ الزامی است.',
          en: 'Check compressed air purity on gauze, stage high-volume suction plus dry angles/dam, and confirm curing light output.',
        },
        sourceIds: ['price-2015-lcu', 'aapd-manual'],
      },
      {
        id: 'ped-seal-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی پاکسازی، اچ، هدایت سیلانت و کیور', en: '6. Stepwise Cleaning, Etching, Bubble-Free Flow & Curing' },
        body: {
          fa: 'پاکسازی با پامیس بدون روغن، ایزولاسیون خشک، اچ اسید فسفریک طبق IFU، شستشوی کامل و خشک‌کردن تا نمای گچی مات، هدایت لایه نازک سیلانت به عمق شیار با اکسپلورر بدون حبس حباب و لایت کیور اجرا می‌شود.',
          en: 'Prophy with oil-free pumice, isolate dry, acid-etch per IFU, suction-rinse and dry to chalky white, tease a thin void-free coat into fissures, and cure per IFU.',
        },
        sourceIds: ['ada-aapd-sealants-2016', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-seal-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت مکانیکی گیرنده‌های حاشیه‌ای و بایت', en: '7. Margin Explorer Check & Occlusion Quality Control' },
        body: {
          fa: 'پاک کردن لایه مهار اکسیژن با پنبه/گاز مرطوب، تست آرام با اکسپلورر برای یافتن حفره یا لبه جداشده (شامل شیارهای باکال/پالاتال) و بررسی عدم بلندی بایت کیفیت کار را تایید می‌کند.',
          en: 'Wipe away the oxygen-inhibited layer, gently test all margins (including buccal/palatal pits) with an explorer for catch or voids, and verify comfortable occlusion.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-seal-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در فیشور سیلانت', en: '8. Common Sealant Placement Errors' },
        body: {
          fa: 'آلودگی بزاقی مینای اچ‌شده، استفاده از خمیر پروفیلاکسی حاوی فلوراید/روغن، یا پر کردن بیش‌ازحد اکلوزال (ایجاد تماس پیش‌رس) شایع‌ترین عوامل شکست‌اند.',
          en: 'Salivary contamination before resin placement, oily prophy paste, and overfilling fissures creating premature occlusal wear.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-seal-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی حباب، پریدگی لبه یا آلودگی بزاقی', en: '9. Troubleshooting Voids, Margin Catch & Moisture' },
        body: {
          fa: 'در صورت مشاهده حباب یا جداشدن جزئی پیش از خروج، ایزولاسیون خشک برقرار کرده، ناحیه را به کوتاهی مجدد اچ و با سیلانت تازه ترمیم و کیور کنید؛ با ناتوانی در خشک‌ماندن، به GI پناه ببرید.',
          en: 'Repair small voids immediately via re-isolation, brief re-etching, and fresh resin cure; switch to high-viscosity GI if salivary pooling cannot be controlled.',
        },
        sourceIds: ['ada-aapd-sealants-2016', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-seal-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی چشم در برابر اسید و نور آبی و مراقبت لثه', en: '10. Etchant Splash, Ocular Light & Gingival Safety' },
        body: {
          fa: 'حفاظت چشمی با عینک رنگی در برابر اسید اچ و تابش آبی لایت کیور و استفاده از ساکشن پرقدرت پیش از شستشوی ژل اسید از تحریک بافت نرم کودک جلوگیری می‌کند.',
          en: 'Protect the child’s eyes from caustic phosphoric acid and blue light while vacuuming bulk etchant gel before air-water rinsing.',
        },
        sourceIds: ['aapd-manual', 'price-2015-lcu'],
      },
      {
        id: 'ped-seal-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی دندان‌های سیلانت‌شده و پیگیری ماندگاری', en: '11. Charting Sealed Teeth & Recall Monitoring' },
        body: {
          fa: 'ثبت شماره دندان‌ها، نوع ماده (رزینی یا گلاس آینومر موقت) و نیاز به ارزیابی مجدد حفظ سیلانت در ویزیت‌های ۶ ماهه در پرونده ضروری است.',
          en: 'Record treated teeth, sealant class (resin vs. interim GI), and retention check plan at routine recalls.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-seal-p1', text: { fa: 'بررسی عدم وجود پوسیدگی کاویته عاجی نیازمند ترمیم در شیارها و انتخاب سطوح سالم یا غیرکاویته مطابق ADA/AAPD ۲۰۱۶', en: 'Confirm absence of cavitated dentin caries and verify sound/noncavitated fissure indication per 2016 ADA/AAPD guideline' }, sourceRef: 'ada-aapd-sealants-2016', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-seal-s1', text: { fa: 'تمیز کردن شیارها با پامیس فاقد روغن/فلوراید، شستشوی کامل و برقراری ایزولاسیون خشک (رابردم یا پنبه‌رول + Dry angle)', en: 'Clean fissures with oil-free pumice, rinse thoroughly, and establish dry isolation' }, sourceRef: 'aapd-manual' },
      { id: 'ped-seal-s2', text: { fa: 'اچ کردن مینای شیارها، شستشوی کامل با مکش پرقدرت و خشک کردن با هوای عاری از روغن/رطوبت تا نمای سفید گچی یکنواخت', en: 'Etch enamel pits/fissures, suction-rinse thoroughly, and dry with oil-free air to uniform frosty-white appearance' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'ped-seal-s3', text: { fa: 'اعمال رزین سیلانت در لایه نازک با هدایت به داخل شیارها بدون حبس حباب هوا، سپس لایت کیور طبق IFU', en: 'Flow thin sealant into fissures avoiding air voids or overfill, then light-cure per IFU' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'ped-seal-s4', text: { fa: 'پاک کردن لایه مهار اکسیژن، تست مکانیکی لبه‌ها با اکسپلورر و کنترل اکلوژن', en: 'Wipe oxygen-inhibited layer, probe margins gently with explorer for voids, and verify occlusion' }, sourceRef: 'aapd-manual' },
    ],
    qualityControl: [
      { fa: 'تایید چسبندگی کامل در تمامی شیارهای باکال/پالاتال و نبود ارتفاع اضافه در اکلوژن کودک', en: 'Verify complete fissure coverage (including buccal/palatal pits) and zero occlusal interference' },
    ],
    troubleshooting: [
      { fa: 'مشاهده حباب یا پریدگی لبه سیلانت هنگام تست با اکسپلورر: خشک‌کردن، اچ کوتاه ناحیه نقص و اعمال رزین تازه با کیور مجدد', en: 'Void or margin catch on explorer check: isolate dry, briefly re-etch defect margin, add flowable sealant, and cure' },
    ],
    documentation: [
      { fa: 'ثبت دندان‌های سیلانت‌شده، نوع ماده (رزینی یا گلاس آینومر) و برنامه بررسی ماندگاری در ویزیت‌های ۶ ماهه در پرونده', en: 'Document sealed tooth numbers, material used (resin vs. GI), and retention recheck plan at recall' },
    ],
    safetyNotes: [
      { fa: 'در دندان‌های نیمه‌رویش‌یافته با پوشش لثه‌ای که امکان ایزولاسیون خشک برای رزین وجود ندارد، استفاده موقت از گلاس آینومر ویسکوزیته بالا (ART/GI sealant) ایمن‌تر است.', en: 'When moisture control is impossible on partially erupted molars, use high-viscosity GI sealant temporarily.' },
    ],
    commonMistakes: [
      { fa: 'آلودگی سطح اچ‌شده با بزاق پیش از ریختن سیلانت یا پرکردن بیش از حد شیار که باعث تداخل اکلوزالی و شکست زودرس ماده می‌شود.', en: 'Salivary contamination prior to sealant placement or overfilling fissures causing occlusal interference.' },
    ],
    sourceIds: ['ada-aapd-sealants-2016', 'aapd-manual', 'mcdonald-pediatric', 'price-2015-lcu', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['fissure sealant', 'molar', 'preventive', 'ada aapd 2016', 'فیشور سیلانت'],
  }),

  buildGuide({
    id: 'ped-fluoride',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-fluoride',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'فلورایدتراپی موضعی و SDF (وارنیش، ژل و فلوراید دی‌آمین نقره)', en: 'Fluoride Application & Nonrestorative SDF' },
    englishTerminology: '2.26% Fluoride Varnish (5% NaF) & 38% SDF Protocol',
    description: {
      fa: 'پروتکل بالینی مبتنی بر گایدلاین ADA ۲۰۱۳ (وارنیش فلوراید ۲.۲۶٪ / ۵٪ NaF برای کودکان در ریسک بالا از جمله زیر ۶ سال و پرهیز از سینی ژل APF زیر ۶ سال) و کاربرد ۳۸٪ فلوراید دی‌آمین نقره (SDF) بر اساس گایدلاین ADA ۲۰۱۸ برای توقف پوسیدگی کاویته در دندان‌های شیری همراه رضایت آگاهانه لکه تیره.',
      en: 'ADA 2013 topical fluoride guideline protocol (2.26% fluoride / 5% NaF varnish for elevated-risk children including <6 years; avoiding APF gel trays <6 years) paired with ADA 2018 38% Silver Diamine Fluoride (SDF) caries-arrest workflow and staining consent.',
    },
    summary: {
      fa: 'وارنیش فلوراید ۵٪ NaF به دلیل بسته‌بندی تک‌دوز برند، گیرش در تماس بزاق و حداقل بلع، استاندارد ایمن پیشگیری در کودکان به‌ویژه زیر ۶ سال است؛ و ۳۸٪ SDF گزینه غیرترمیم مؤثر برای توقف پوسیدگی کاویته شیری با اطلاع‌رسانی رضایت لکه سیاه دائمی روی عاج پوسیده است.',
      en: 'Unit-dose 5% NaF (2.26% F) varnish is the preferred topical preventive option in children—especially under age 6—due to rapid moisture-setting and minimal ingestion, while biannual 38% SDF arrests cavitated primary lesions with dark-staining consent.',
    },
    purpose: {
      fa: 'پیشگیری از پوسیدگی، ریمینرالیزاسیون ضایعات اولیه لکه سفید و توقف غیرتهاجمی پوسیدگی‌های کاویته دندان شیری با حداکثر ایمنی.',
      en: 'Prevent caries, remineralize early white-spot lesions, and arrest cavitated primary caries nonrestoratively with minimal ingestion risk.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Smile',
    indications: [
      { fa: 'کودکان و نوجوانان در ریسک بالای پوسیدگی یا دارای ضایعات لکه سفید اولیه (وارنیش ۲.۲۶٪ فلوراید / ۵٪ NaF طبق ADA ۲۰۱۳)', en: 'Children/adolescents at elevated caries risk or with incipient white spots (2.26% fluoride / 5% NaF varnish per ADA 2013)' },
      { fa: 'توقف غیرترمیم پوسیدگی کاویته در دندان‌های شیری (به‌ویژه در کودکان کم‌همکار یا تا زمان ترمیم قطعی) با محلول ۳۸٪ SDF هر ۶ ماه یک‌بار (طبق ADA ۲۰۱۸)', en: 'Nonrestorative arrest of cavitated coronal caries in primary teeth (e.g., young/pre-cooperative patients) using biannual 38% SDF per ADA 2018' },
    ],
    contraindications: [
      { fa: 'حساسیت تاییدشده به کلوفونی/رزین کاج (Colophony)، زخم‌های مخاطی حاد/ژنژیواستوماتیت، یا استفاده از سینی ژل APF در کودکان زیر ۶ سال', en: 'Confirmed colophony/pine rosin allergy, acute ulcerative gingivostomatitis, or APF tray gel in children under age 6' },
      { fa: 'کاربرد SDF روی دندان دارای پالپ درگیر/درد خودبه‌خودی/فیستول، حساسیت به نقره، یا عدم پذیرش تغییر رنگ سیاه دائمی ضایعه توسط والدین', en: 'Applying SDF on teeth with pulpal necrosis/sinus tracts/spontaneous pain, silver allergy, or when parents decline permanent black lesion staining' },
    ],
    patientFactors: [
      { fa: 'کودکان زیر ۶ سال منحصراً باید وارنیش فلوراید تک‌دوز دریافت کنند و در وضعیت نشسته قرار گیرند؛ سینی ژل/فوم APF در زیر ۶ سال به‌دلیل ریسک بلع توصیه نمی‌شود', en: 'Children under age 6 must receive unit-dose 5% NaF varnish in upright seating rather than APF gel/foam trays to avoid ingestion' },
      { fa: 'پیش از به‌کارگیری ۳۸٪ SDF، والدین باید رضایت آگاهانه درباره سیاه‌شدن دائمی بافت پوسیده (و لکه‌دار شدن موقت پوست/لب در صورت تماس) را ثبت کنند', en: 'Before 38% SDF, obtain informed caregiver consent regarding permanent black staining of carious dentin and potential transient skin/gingival staining' },
    ],
    requiredInstruments: [
      { fa: 'اپلیکاتور میکروبراش کوچک و گاز استریل خشک‌کننده', en: 'Small microbrush applicator & dry sterile gauze' },
      { fa: 'رترکتور یا پنبه‌رول برای حفاظت لب و لثه هنگام کاربرد نقطه‌ای SDF', en: 'Lip/cheek guard, cotton rolls & petrolatum barrier during pinpoint SDF placement' },
    ],
    materials: [
      { fa: 'بسته تک‌دوز وارنیش فلوراید سدیم ۵٪ (۲.۲۶٪ فلوراید / ۲۲۶۰۰ ppm F) طبق برچسب شرکت سازنده', en: 'Unit-dose 5% NaF (2.26% F / 22,600 ppm F) varnish blister strictly per manufacturer label' },
      { fa: 'در اندیکاسیون توقف پوسیدگی: محلول ۳۸٪ فلوراید دی‌آمین نقره (SDF) همراه با ژل محافظ لثه/وازلین برای بافت نرم مجاور', en: 'When caries arrest indicated: 38% Silver Diamine Fluoride (SDF) solution plus gingival/lip petrolatum protection' },
    ],
    materialRefs: ['mat-fluoride-varnish'],
    equipmentPreparation: [
      { fa: 'باز کردن پک تک‌دوز درست پیش از خشک کردن دندان‌ها، هم‌زدن محتوا در صورت ته‌نشینی و آماده کردن محافظ سطوح/پیش‌بند در کاربرد SDF (لکه‌بری روی پارچه/کابینت دائمی است)', en: 'Open unit-dose varnish immediately before drying, stir if settled, and drape bib/surface barriers for SDF (permanent stain on fabrics/counters)' },
    ],
    contentSections: [
      {
        id: 'ped-fl-sec-overview',
        domain: 'overview',
        title: { fa: '۱. جایگاه بالینی وارنیش فلوراید ۲.۲۶٪ و ۳۸٪ SDF', en: '1. Clinical Overview: 2.26% Fluoride Varnish & 38% SDF' },
        body: {
          fa: 'فلوراید موضعی با وارنیش ۵٪ NaF پایه پیشگیری در کودکان پرخطر است، و محلول ۳۸٪ SDF طبق راهنمای ADA (۲۰۱۸) امکان توقف غیرتهاجمی پوسیدگی‌های کاویته دندان شیری را در کاربرد شش‌ماهه فراهم می‌کند.',
          en: 'Professional 5% NaF (2.26% F) varnish anchors pediatric caries prevention under ADA 2013 guidance, while biannual 38% SDF provides an ADA 2018 evidence-based option to arrest cavitated primary lesions.',
        },
        sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf'],
      },
      {
        id: 'ped-fl-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های وارنیش در مقابل SDF و ژل مطبی', en: '2. Indications: Age-Specific Varnish, APF Gel & SDF Selection' },
        body: {
          fa: 'گایدلاین ADA (۲۰۱۳) استفاده از وارنیش ۲.۲۶٪ را برای کودکان زیر ۶ سال و نیز افراد ۶ سال به بالا در ریسک بالا توصیه می‌کند، در حالی که ژل APF محدود به ۶ سال و بالاتر با کنترل ساکشن است.',
          en: 'ADA 2013 recommends 2.26% fluoride varnish for elevated-risk patients of all pediatric ages (including <6 years), restricting APF trays to ages ≥6 with suction control; ADA 2018 recommends biannual 38% SDF for cavitated primary teeth.',
        },
        sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf', 'aapd-manual'],
      },
      {
        id: 'ped-fl-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها، آلرژی کلوفونی و محدودیت زیبایی SDF', en: '3. Contraindications: Colophony, APF <6y & SDF Pulp/Esthetic Limits' },
        body: {
          fa: 'استفاده از سینی ژل APF در زیر ۶ سال به‌دلیل خطر بلع فلوراید و فلوئوروزیس ممنوع است؛ حساسیت به کلوفونی منع مصرف وارنیش رزین‌دار و درگیری پالپ یا مخالفت با لکه سیاه منع SDF هستند.',
          en: 'Avoid APF tray gel under age 6 due to ingestion toxicity; screen colophony sensitivity for rosin varnishes, and exclude irreversible pulpitis or staining refusal from SDF.',
        },
        sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf', 'aapd-manual'],
      },
      {
        id: 'ped-fl-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. غربالگری ریسک، رضایت آگاهانه لکه تیره و دوز تک‌واحدی', en: '4. Risk Assessment, SDF Consent & Manufacturer Unit-Dose Rules' },
        body: {
          fa: 'انتخاب بسته تک‌دوز متناسب با سن دقیقاً بر اساس برچسب محصول (Manufacturer IFU) و بررسی رضایت آگاهانه والدین برای لکه سیاه پوسیدگی پیش از مصرف SDF ضروری است.',
          en: 'Select the unit-dose varnish blister strictly per the active manufacturer label rather than fixed clinic guesses, and obtain explicit parent consent for SDF lesion darkening.',
        },
        sourceIds: ['ada-2018-sdf', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-fl-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ظروف تک‌دوز و محافظت سطوح در SDF', en: '5. Unit-Dose Dispensing & SDF Surface Protection Prep' },
        body: {
          fa: 'پوشاندن لباس کودک و لب‌ها با وازلین هنگام استفاده از SDF از لکه‌های ناخواسته جلوگیری کرده و باز کردن پک تک‌دوز درست پیش از خشک‌کردن دندان‌ها تبخیر حلال وارنیش را کم می‌کند.',
          en: 'Protect lips/gingiva with petrolatum and cover clothing/counters before dispensing SDF; unseal unit-dose varnish just before drying teeth.',
        },
        sourceIds: ['aapd-manual', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-fl-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. اجرای وارنیش نازک (و پروتکل نقطه‌ای ۳۸٪ SDF)', en: '6. Stepwise Thin-Film Varnish & Pinpoint SDF Workflow' },
        body: {
          fa: 'پلاک دندانی با مسواک یا گاز پاک شده، سطوح کوادرانت به کوادرانت با گاز خشک و لایه بسیار نازک وارنیش روی شیارها و طوق‌ها مالیده می‌شود تا در تماس بزاق ببندد؛ در SDF ضایعه خشک‌شده به‌صورت نقطه‌ای با میکروبراش آغشته و اضافات بدون آبکشی پاک می‌شوند.',
          en: 'Wipe plaque and dry quadrant by quadrant with gauze, paint an ultra-thin film of 5% NaF varnish across fissures/cervical surfaces to set with saliva; for 38% SDF, blot debris dry, apply pinpoint strictly to carious dentin per IFU, and blot excess.',
        },
        sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-fl-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت لایه‌گذاری نازک و راهنمای پس از درمان', en: '7. Thin-Coat QC & Caregiver Post-Op Counseling' },
        body: {
          fa: 'اطمینان از نبود توده انباشته وارنیش در شیار یا کف دهان، راهنمایی درباره رژیم غذایی نرم و تاخیر مسواک طبق IFU محصول (معمولاً ۴–۶ ساعت یا شبانه) و تایید سیاه‌شدن تدریجی ضایعه SDF در پیگیری انجام می‌شود.',
          en: 'Verify a thin uniform coat without pooled lumps, counsel parents on soft diet and delaying brushing per brand IFU, and verify hard arrested black dentin at SDF recall.',
        },
        sourceIds: ['aapd-manual', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-fl-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در فلورایدتراپی و SDF', en: '8. Common Topical Fluoride & SDF Errors' },
        body: {
          fa: 'استفاده از سینی ژل APF در خردسالان زیر ۶ سال، مالیدن حجم ضخیم وارنیش (باعث کنده شدن لایه و بلع)، یا تماس SDF با لب و لباس بدون محافظت خطاهای رایج‌اند.',
          en: 'Using APF tray gel under age 6, globbing thick varnish coats that peel off and get swallowed, or staining unprotected skin/lips with SDF.',
        },
        sourceIds: ['ada-2013-fluoride', 'aapd-manual'],
      },
      {
        id: 'ped-fl-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی پوسته‌شدن وارنیش یا تماس SDF با لثه', en: '9. Troubleshooting Varnish Clumping & Soft-Tissue SDF Contact' },
        body: {
          fa: 'پاک کردن توده‌های اضافه وارنیش روی لب با گاز مرطوب و شستشوی فوری مخاط در صورت تماس تصادفی SDF (همراه اطلاع‌رسانی اینکه لکه موقت مخاطی ظرف چند روز تا هفته برطرف می‌شود) بیمار و والدین را آرام می‌کند.',
          en: 'Wipe clumped varnish from lips with damp gauze; rinse accidental mucosal SDF contact immediately and reassure caregivers that transient white/dark mucosal marks resolve as epithelium turns over.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-fl-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل دوز ایمن، پیشگیری از بلع و شفافیت رنگ موقت/دائم', en: '10. Unit-Dose Ingestion Safety & Staining Transparency' },
        body: {
          fa: 'همواره بسته‌های تک‌دوز مورد تایید سازنده بر اساس رده سنی را به کار ببرید، حالت نشسته کودک را حفظ کنید و تفاوت رنگ زرد موقت وارنیش با لکه سیاه دائم بافت پوسیده در SDF را پیشاپیش توضیح دهید.',
          en: 'Use only manufacturer-labeled unit doses in upright posture and distinguish transient yellow varnish film from permanent black carious staining of SDF.',
        },
        sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-fl-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی محصول، دوز واحد، رضایت SDF و نوبت تکرار', en: '11. Charting Agent, Unit-Dose Label, Consent & Recall' },
        body: {
          fa: 'ثبت نوع فرآورده، دوز تک‌واحدی مصرف‌شده طبق برچسب، رضایت‌نامه لکه تیره در صورت کاربرد SDF و بازه پیگیری ۳ تا ۶ ماهه بر اساس ریسک در پرونده الزامی است.',
          en: 'Log specific fluoride/SDF product, labeled unit dose dispensed, signed SDF staining consent when applied, and 3–6 month risk-based recall schedule.',
        },
        sourceIds: ['ada-2018-sdf', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-fl-p1', text: { fa: 'بررسی سابقه حساسیت به رزین طبیعی/کلوفونی (Colophony/Rosin) پیش از وارنیش یا آلرژی نقره و وضعیت پالپ پیش از SDF', en: 'Screen for colophony/rosin allergy prior to varnish, or silver sensitivity and pulpal necrosis prior to SDF' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-fl-p2', text: { fa: 'انتخاب پک تک‌دوز متناسب با سن دقیقاً مطابق برچسب محصول سازنده (پرهیز از سینی ژل APF در زیر ۶ سال)', en: 'Select age-appropriate unit dose strictly per manufacturer label (no APF tray gel under age 6)' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-fl-s1', text: { fa: 'پاک کردن دبری و خشک کردن کوادرانت به کوادرانت دندان‌ها با گاز استریل یا هوای ملایم در حالت نشسته کودک', en: 'Wipe plaque and dry teeth quadrant by quadrant with gauze or gentle air in upright seating' }, sourceRef: 'aapd-manual' },
      { id: 'ped-fl-s2', text: { fa: 'اعمال لایه بسیار نازک وارنیش ۵٪ NaF روی کل تاج دندان‌ها و اجازه تماس مختصر با بزاق جهت ست شدن لایه', en: 'Brush a very thin coat of 5% NaF varnish onto tooth surfaces and allow saliva contact to set the film' }, materialRef: 'mat-fluoride-varnish', sourceRef: 'ada-2013-fluoride', critical: true },
      { id: 'ped-fl-s3', text: { fa: 'در اندیکاسیون ۳۸٪ SDF: اخذ رضایت لکه تیره، محافظت لب/لثه با وازلین و اعمال نقطه‌ای دقیق طبق IFU', en: 'When 38% SDF is indicated: verify staining consent, protect lips/gingiva with petrolatum, and apply pinpoint per IFU' }, sourceRef: 'ada-2018-sdf' },
      { id: 'ped-fl-s4', text: { fa: 'تحویل راهنمای مکتوب تغذیه نرم، زمان تاخیر مسواک طبق IFU و تنظیم نوبت ۳ تا ۶ ماهه بر اساس ریسک', en: 'Deliver written soft-diet/brushing-delay instructions per IFU and schedule 3–6 month risk-based recall' }, sourceRef: 'manufacturer-ifu-unverified' },
    ],
    qualityControl: [
      { fa: 'اطمینان از عدم باقی ماندن توده ضخیم وارنیش در شیار یا کف دهان و ارائه راهنمای مکتوب مراقبت به والدین', en: 'Confirm thin uniform film without pooled excess and provide written caregiver instructions' },
    ],
    troubleshooting: [
      { fa: 'کنده شدن تکه‌ای از وارنیش یا احساس چسبندگی شدید توسط کودک: پاک کردن اضافات چسبیده روی لب/مخاط با گاز مرطوب و اطمینان‌بخشی به والدین', en: 'Clumped excess on lips/mucosa: wipe gently off soft tissue with damp gauze and reassure caregivers about thin remaining enamel film' },
    ],
    documentation: [
      { fa: 'ثبت نوع، دوز واحد برچسب محصول، رضایت SDF (در صورت اجرا)، تحویل برگه مراقبت و زمان نوبت بعدی (۳ تا ۶ ماهه بر اساس ریسک)', en: 'Record formulation, labeled unit volume, SDF consent if applicable, post-care handout delivery, and risk-based 3–6 month recall schedule' },
    ],
    safetyNotes: [
      { fa: 'همواره از بسته‌های تک‌دوز متناسب با سن مطابق برچسب سازنده استفاده کنید و از سینی ژل APF در زیر ۶ سال پرهیز نمایید.', en: 'Use only manufacturer-labeled unit doses matched to age and avoid APF gel trays in children under 6 years.' },
      { fa: 'پیش از به‌کارگیری SDF، رضایت آگاهانه بابت سیاه‌شدن دائمی ضایعه پوسیده اخذ کرده و بافت نرم و لباس را محافظت نمایید.', en: 'Obtain informed consent regarding permanent black carious staining and shield soft tissue/clothing before applying 38% SDF.' },
    ],
    commonMistakes: [
      { fa: 'استفاده از سینی ژل APF در کودکان زیر ۶ سال که خطر بلع و تهوع دارد، یا کاربرد حجم ضخیم وارنیش به جای لایه نازک.', en: 'Using APF tray gel in children under 6 instead of unit-dose 5% NaF varnish, or applying thick clumped varnish coats.' },
    ],
    sourceIds: ['ada-2013-fluoride', 'ada-2018-sdf', 'aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['fluoride', 'varnish', 'naf', 'sdf', 'فلوراید'],
  }),

  buildGuide({
    id: 'ped-composite',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-composite',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'ترمیم کامپوزیت دندان‌های شیری', en: 'Pediatric Composite Restoration' },
    englishTerminology: 'Primary Tooth Adhesive Restoration',
    description: {
      fa: 'ملاحظات آناتومیک دندان شیری (مینای نازک‌تر، شاخک‌های پالپی برجسته و سطح سرویکال همگرا)، انتخاب سیستم ماتریکس کودک، ایزولاسیون سریع با رابردم و کنترل حفره بر اساس گایدلاین ترمیمی ADA ۲۰۲۳.',
      en: 'Primary tooth anatomical considerations (thinner enamel, high pulp horns, cervical constriction), pediatric matrix systems, rapid rubber dam isolation, and adhesive composite or RMGI fallback per ADA 2023 restorative guidance.',
    },
    summary: {
      fa: 'ترمیم کامپوزیت در دندان شیری نیازمند تراش محافظه‌کارانه با آگاهی از برجستگی شاخک پالپی مزیوباکال، ایزولاسیون قطعی، انتخاب صحیح بین کامپوزیت/RMGI و روکش SSC در ضایعات وسیع، و آموزش والدین درباره پیشگیری از گازگرفتن لب بی‌حس است.',
      en: 'Pediatric composite care balances conservative box depth protecting high pulp horns, reliable dry isolation, realistic triage vs. RMGI or full-coverage SSC, and immediate post-op lip-biting warnings.',
    },
    purpose: {
      fa: 'ترمیم زیبایی و بادوام دندان شیری تا زمان ریزش فیزیولوژیک با حداقل زمان نشستن کودک روی یونیت.',
      en: 'Restore primary tooth form and function predictably with minimized chairside time until natural exfoliation.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 25,
    icon: 'Smile',
    indications: [
      { fa: 'پوسیدگی‌های کلاس I و کلاس II محدود تا متوسط در مولرهای شیری و ترمیم‌های قدامی با امکان ایزولاسیون قابل اعتماد', en: 'Conservative Class I, small-to-moderate Class II primary molar caries, and anterior restorations with reliable isolation' },
    ],
    contraindications: [
      { fa: 'پوسیدگی بسیار وسیع چندسطحی یا دندان شیری بعد از درمان پالپ (روکش SSC ارجحیت دارد) یا عدم امکان کنترل خونریزی/رطوبت (RMGI انتخاب بهتر است)', en: 'Extensive multi-surface breakdown or pulp-treated primary molars (SSC preferred), or uncontrolled moisture/bleeding (RMGI favored)' },
    ],
    patientFactors: [
      { fa: 'تاکید مکرر به کودک و والدین جهت گاز نگرفتن لب، گونه یا زبان بی‌حس تا رفع کامل بی‌حسی موضعی پس از اتمام کار', en: 'Emphasize lip/cheek/tongue biting precautions to child and parent immediately post-op until local anesthesia wears off' },
      { fa: 'به‌کارگیری بایت بلاک بنددار متناسب با فک کودک برای کاهش خستگی فکی و کوتاه کردن زمان مراحل باندینگ', en: 'Use a tethered child-sized bite block to reduce jaw fatigue and shorten isolation time' },
    ],
    requiredInstruments: [
      { fa: 'فرزهای کوتاه کودکان (Short-shank burs) و اکسکاویتور قاشقی ظریف', en: 'Pediatric short-shank burs & fine spoon excavators' },
      { fa: 'رابردم کودکان، تی-بند (T-band) یا ماتریکس سکشنال/تافلمایر کودک و وج چوبی', en: 'Pediatric rubber dam, T-band or pediatric sectional matrix & wedges' },
      { fa: 'ابزار کامپوزیت نچسب و لایت کیور با عینک/شیلد محافظ', en: 'Non-stick composite instruments & curing light with ocular shield' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-composite-instrument'],
    materials: [
      { fa: 'باندینگ یونیورسال و کامپوزیت نانوهیبرید یا بالک‌فیل (یا RMGI در همکاری محدود/رطوبت)', en: 'Universal adhesive & nanohybrid/bulk-fill composite (or RMGI when cooperation limits dryness)' },
    ],
    materialRefs: ['mat-universal-adhesive', 'mat-nanohybrid-comp', 'mat-rmgi'],
    equipmentPreparation: [
      { fa: 'چک کردن سایز کلمپ شیری با نخ ایمنی، بایت بلاک بنددار و قرارگیری فرزهای کوتاه روی توربین و آنگل پیش از شروع', en: 'Verify tethered pediatric bite block, floss-tied primary clamp, and short-shank burs seated in handpieces' },
    ],
    contentSections: [
      {
        id: 'ped-comp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. آناتومی اختصاصی دندان شیری و اصول تراش محافظه‌کارانه', en: '1. Primary Tooth Anatomy & Conservative Adhesive Rationale' },
        body: {
          fa: 'دندان‌های شیری دارای ضخامت کمتر مینا و عاج، شاخک‌های پالپی بلند (به‌ویژه شاخک مزیوباکال مولرها) و باریک‌شدگی سرویکال مشخص هستند؛ از این‌رو حفره‌سازی محافظه‌کارانه همراه حذف انتخابی پوسیدگی عمیق بر اساس ADA ۲۰۲۳ اولویت دارد.',
          en: 'Primary molars have thinner enamel/dentin, prominent pulp horns (especially mesiobuccal), and marked cervical constriction—demanding shallow rounded boxes and conservative selective caries removal per ADA 2023.',
        },
        sourceIds: ['mcdonald-pediatric', 'ada-restorative-caries-2023'],
      },
      {
        id: 'ped-comp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های کامپوزیت در برابر RMGI و روکش SSC', en: '2. Case Selection: Composite vs. RMGI vs. Stainless Steel Crown' },
        body: {
          fa: 'در ضایعات تک‌سطحی یا پروگزیمال محدود با ایزولاسیون خشک قابل اتکا، کامپوزیت انتخاب عالی است؛ اما در همکاری ضعیف یا حاشیه زیرلثه‌ای RMGI و در تخریب وسیع یا پس از پالپوتومی، SSC ماندگاری برتری دارد.',
          en: 'Composite succeeds in limited Class I/II lesions under rubber dam; RMGI handles moisture challenges in uncooperative toddlers, whereas extensive breakdown or pulp-treated molars favor SSCs.',
        },
        sourceIds: ['ada-restorative-caries-2023', 'aapd-manual'],
      },
      {
        id: 'ped-comp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌های کامپوزیت در مولرهای شیری', en: '3. Contraindications in Primary Molars' },
        body: {
          fa: 'پوسیدگی‌های چندسطحی گسترده با شکست دیواره‌های باکال/لینگوال یا عدم امکان ایزولاسیون از بزاق و خون، ترمیم کامپوزیت را مستعد ریزنشت و شکست لثه‌ای می‌کند.',
          en: 'Wide multi-surface carious destruction losing axial walls or uncontrolled gingival bleeding leads to rapid cervical microleakage and marginal failure.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-comp-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی همکاری، نیاز به بی‌حسی و هشدار گازگرفتگی لب', en: '4. Cooperation Assessment, Bite Block & Lip-Biting Triage' },
        body: {
          fa: 'زمان‌بندی سریع‌تر کار با رول پنبه/رابردم و بایت‌بلاک بنددار، همراه آموزش فوری والدین برای مراقبت از کودک تا رفع بی‌حسی عصب آلوئولار یا اینفیلتراسیون از زخم شدید لب جلوگیری می‌کند.',
          en: 'Efficient isolation paired with a tethered bite block minimizes fatigue, while warning parents about anesthetized lower lips prevents severe self-inflicted mucosal trauma.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-comp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی فرزهای کوتاه، تی‌بند/ماتریکس کودک و رابردم', en: '5. Short-Shank Burs, Pediatric Matrix & Dam Readiness' },
        body: {
          fa: 'فرزهای کوتاه به دلیل بازشدن کمتر دهان کودک دسترسی عمودی ایمن می‌دهند و گره‌زدن نخ به کلمپ رابردم و وج/ماتریکس مانع آسپیراسیون می‌شود.',
          en: 'Short-shank burs fit limited inter-arch opening safely, and floss ties on pediatric clamps/wedges maintain airway protection.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-comp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی تراش کم‌عمق، ماتریکس‌گذاری، باندینگ و کیور', en: '6. Stepwise Prep, Matrixing, Bonding & Layering Workflow' },
        body: {
          fa: 'پس از بی‌حسی و رابردم، حفره محافظه‌کارانه با زوایای داخلی گرد تراشیده می‌شود، دیواره‌های محیطی تا عاج سالم پاکسازی می‌گردند، ماتریکس و وج متناسب با سرویکال باریک شیری قرار گرفته و باندینگ و کامپوزیت طبق IFU لایه‌گذاری و کیور می‌شوند.',
          en: 'Under rubber dam, prepare shallow rounded boxes protecting pulp horns, clear peripheral caries cleanly, seal cervical constriction with pediatric matrix and wedge, bond and increment composite per IFU, and equilibrate occlusion after dam removal.',
        },
        sourceIds: ['mcdonald-pediatric', 'ada-restorative-caries-2023', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-comp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت کانتکت بین‌دندانی، نبود پله و اکلوژن', en: '7. Proximal Contact, Margin Flash & Occlusion QC' },
        body: {
          fa: 'کنترل عبور نخ دندان، صاف بودن کف باکس پروگزیمال با سوند بدون پله اضافه و بررسی تماس اکلوژن کودک با کاغذ کاربن پس از برداشتن رابردم ضروری است.',
          en: 'Verify smooth cervical adaptation with explorer/floss (zero overhang) and check static/excursive contacts after rubber dam removal.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-comp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در ترمیم کامپوزیت شیری', en: '8. Common Pediatric Composite Errors' },
        body: {
          fa: 'تراش بیش‌ازحد دیواره پالپال یا آکسیال و اکسپوژر شاخک پالپی مزیوباکال، بستن ماتریکس گشاد بدون وج در سرویکال همگرا، یا انتخاب کامپوزیت به جای SSC در پوسیدگی وسیع خطاهای شایع‌اند.',
          en: 'Exposing high mesiobuccal pulp horns via deep box preparation, failing to wedge constricted primary cervices, or choosing composite over SSC in gross multi-surface caries.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-comp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی از دست رفتن همکاری حین کار و نشت رطوبت', en: '9. Troubleshooting Waning Cooperation & Moisture Seepage' },
        body: {
          fa: 'در صورت بی‌قراری ناگهانی کودک یا رطوبت مهارنشدنی پس از پاکسازی پوسیدگی، تعویض سریع ماده ترمیمی به RMGI سریع‌گیر ضمن حفظ سیل قابل قبول، زمان کار را کوتاه می‌کند.',
          en: 'If child cooperation deteriorates after caries excavation and dry control fails, pivot cleanly to moisture-tolerant RMGI to establish an immediate seal.',
        },
        sourceIds: ['ada-restorative-caries-2023', 'aapd-manual'],
      },
      {
        id: 'ped-comp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. حفاظت پالپ، ایمنی راه هوایی و پیشگیری از آسیب لب بی‌حس', en: '10. Pulp-Horn Safety, Airway Guards & Lip-Biting Warnings' },
        body: {
          fa: 'حفاظت از شاخک‌های پالپی حین تراش، استفاده مداوم از رابردم با نخ ایمنی، و دادن پنبه رولی/برگه هشدار گازگرفتگی لب به والدین پیش از ترخیص ایمنی کودک را تضمین می‌کند.',
          en: 'Keep preparations conservative above pulp horns, keep clamps floss-tethered, and give explicit verbal and written lip-biting warnings to parents at discharge.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-comp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی دندان شیری، ماده مصرفی و توصیه‌های والدین', en: '11. Charting Primary Tooth, Material & Post-Op Warnings' },
        body: {
          fa: 'ثبت شماره دندان شیری (FDI)، سطوح ترمیم‌شده، برند باندینگ/کامپوزیت (یا RMGI جایگزین) و تحویل هشدار مراقبت لب بی‌حس به والدین در پرونده ضروری است.',
          en: 'Log primary tooth code, restored surfaces, adhesive/composite (or RMGI fallback), and confirmation of parent lip-biting counseling.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-comp-p1', text: { fa: 'ارزیابی وسعت پوسیدگی و تطابق با اندیکاسیون کامپوزیت (نه پالپ درگیر یا تخریب وسیع نیازمند SSC)', en: 'Confirm caries extent suits composite rather than pulp therapy or full-coverage SSC' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-comp-p2', text: { fa: 'برقرار کردن بی‌حسی موضعی، بایت بلاک بنددار کودک و ایزولاسیون با رابردم دارای نخ ایمنی پیش از تراش', en: 'Achieve anesthesia, place tethered child bite block, and isolate with floss-tied rubber dam' }, instrumentRef: 'inst-rubber-dam-forceps', sourceRef: 'mcdonald-pediatric', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-comp-s1', text: { fa: 'تراش محافظه‌کارانه حفره با لبه‌های گرد و حذف انتخابی پوسیدگی دیواره‌های محیطی با رعایت عمق ایمن از شاخک پالپی', en: 'Prepare conservative rounded cavity and clear peripheral caries while protecting prominent pulp horns' }, sourceRef: 'mcdonald-pediatric', critical: true },
      { id: 'ped-comp-s2', text: { fa: 'بستن ماتریکس متناسب (تی‌بند/سکشنال کودک) و وج بین‌دندانی برای بازسازی کانتکت، سپس اچ/باندینگ مطابق IFU', en: 'Adapt pediatric matrix and wedge for tight proximal seal, then apply adhesive per IFU' }, materialRef: 'mat-universal-adhesive', sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'ped-comp-s3', text: { fa: 'پرکردن حفره در ضخامت مجاز و لایت کیور طبق IFU، پالیش و کنترل اکلوژن پس از برداشتن رابردم', en: 'Place and cure composite within incremental limits per IFU, remove dam, and verify occlusion' }, instrumentRef: 'inst-composite-instrument', sourceRef: 'ada-restorative-caries-2023' },
      { id: 'ped-comp-s4', text: { fa: 'ارائه آموزش صریح به کودک و والدین برای گاز نگرفتن لب/گونه تا برطرف‌شدن کامل بی‌حسی موضعی', en: 'Deliver explicit post-op lip/cheek-biting warning to child and caregiver until anesthesia wears off' }, sourceRef: 'aapd-manual', critical: true },
    ],
    qualityControl: [
      { fa: 'چک کردن نبود پله لثه‌ای پروگزیمال با نخ دندان و سوند، و تطبیق اکلوژن کودک بدون تماس پیش‌رس', en: 'Confirm smooth gingival margins without overhang using floss/explorer and check pediatric occlusion' },
    ],
    troubleshooting: [
      { fa: 'از دست رفتن همکاری کودک حین کار پس از برداشت پوسیدگی: تغییر ماده نهایی به RMGI سریع‌گیر جهت سیل قابل قبول و کوتاه کردن زمان درمان', en: 'Waning cooperation after caries removal: pivot restorative material to moisture-tolerant RMGI to seal cavity rapidly' },
    ],
    documentation: [
      { fa: 'ثبت شماره دندان شیری (FDI)، سطوح ترمیم‌شده، سیستم باندینگ/کامپوزیت و هشدار مکتوب مراقبت لب بی‌حس به والدین', en: 'Document treated primary tooth, surfaces restored, adhesive/resin brand, and parent lip-biting warning' },
    ],
    safetyNotes: [
      { fa: 'به دلیل نزدیک بودن شاخک‌های پالپی مزیوباکال در مولرهای شیری، عمق تراش باکس و ایستـموس را دقیقاً کنترل کنید و پس از کار مراقبت لب بی‌حس را گوشزد نمایید.', en: 'Keep cavity depth conservative to protect prominent mesiobuccal pulp horns in primary molars and warn caregivers against lip biting.' },
    ],
    commonMistakes: [
      { fa: 'ترمیم کلاس II در پوسیدگی بسیار وسیع مولر شیری با کامپوزیت به جای روکش SSC که احتمال شکست دیواره دارد.', en: 'Placing large multi-surface Class II composites in primary molars where an SSC is indicated.' },
    ],
    sourceIds: ['ada-restorative-caries-2023', 'aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['pediatric composite', 'primary tooth', 'کامپوزیت کودکان'],
  }),
];
