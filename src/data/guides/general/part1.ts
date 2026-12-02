import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const GENERAL_GUIDES_PART1: ClinicalGuide[] = [
  // =========================================================================
  // 1. gen-initial-exam-guide (procedure)
  // =========================================================================
  buildGuide({
    id: 'gen-initial-exam-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-initial-exam',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'معاینه اولیه جامع دهان و دندان',
      en: 'Comprehensive Initial Oral Examination',
    },
    englishTerminology: 'Extraoral, Mucosal Screening, Periodontal & Dental Intake Exam',
    description: {
      fa: 'روال نظام‌مند و گام‌به‌گام معاینه خارج‌دهانی (عدم تقارن صورت، مفصل TMJ، غدد لنفاوی)، غربالگری ضایعات بالقوه بدخیم مخاطی (ADA 2017)، بررسی پریودنتال، معاینه دندانی با خشک‌کردن و نور کافی و ارزیابی اکلوژن و تصویربرداری اختصاصی.',
      en: 'Systematic comprehensive intake examination covering extraoral TMJ/lymph node palpation, oral potentially malignant disorder (OPMD) screening (ADA 2017), periodontal probing, dry dental caries/crack charting, occlusal assessment, and individualized radiograph selection (ADA/AAOMR 2026).',
    },
    summary: {
      fa: 'معاینه جامع نباید به دندان شکایت اصلی محدود شود؛ توالی ثابت خارج‌دهانی به داخل‌دهانی (خارج‌دهانی -> مخاط نرم و غربالگری سرطان دهان -> پریودنشیوم -> دندان‌ها -> اکلوژن و انتخاب فردی رادیوگرافی) از جا ماندن ضایعات پنهان جلوگیری می‌کند.',
      en: 'A comprehensive exam must never stop at the chief-complaint tooth; a fixed outside-in sequence (extraoral -> mucosal cancer screen -> periodontium -> dry dentition -> occlusion & individualized radiograph ordering) prevents missed pathology.',
    },
    purpose: {
      fa: 'تشخیص جامع یافته‌های پاتولوژیک مخاطی، پریودنتال، دندانی و اکلوزالی در بدو پذیرش و هدایت ایمن طرح درمان و تصویربرداری.',
      en: 'Detect mucosal, periodontal, dental, and occlusal pathology systematically at intake to anchor diagnosis and individualized care.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'Stethoscope',
    indications: [
      { fa: 'ویزیت پذیرش اولیه بیمار جدید و ارزیابی جامع دوره‌ای سلامت دهان و دندان', en: 'New-patient comprehensive intake examination and periodic comprehensive oral re-evaluation' },
      { fa: 'ارزیابی مجدد بیمارانی که برای مدت طولانی مراجعه نداشته‌اند یا دارای ضایعات متعدد یا شکایات سیستمیک جدید هستند', en: 'Re-evaluation of returning patients after prolonged absence or with new mucosal, periodontal, or medical risk factors' },
    ],
    contraindications: [
      { fa: 'به تعویق انداختن معاینه جامع طولانی در بیمار دچار اورژانس حاد پزشکی، دیسترس راه هوایی، خونریزی فعال یا درد شدید نیازمند تریاژ فوری', en: 'Defer extended charting when acute medical emergency, airway threat, active hemorrhage, or severe urgent pain mandates immediate focused triage' },
    ],
    patientFactors: [
      { fa: 'در بیماران سالمند، کودکان مضطرب یا دارای محدودیت باز کردن دهان (تریسموس)، استراحت‌های کوتاه بین مراحل و نورپردازی ملایم‌تر اعمال شود', en: 'Pace steps with rest intervals for anxious pediatric, geriatric, or trismus patients while maintaining safe neck and airway support' },
      { fa: 'در بیماران مصرف‌کننده دخانیات، الکل یا دارای سابقه پرتودرمانی سر و گردن، دقت مضاعف بر کناره‌های زبان، کف دهان و کام نرم ضروری است', en: 'Heighten mucosal vigilance across lateral tongue, floor of mouth, and soft palate in patients with tobacco, alcohol, or head-and-neck radiation histories' },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی سطح قدامی شماره ۴ یا ۵، سوند اکسپلورر و پروب پریودنتال مدرج (UNC-15 یا WHO)', en: 'Front-surface mouth mirror (#4/#5), explorer & millimeter-graduated periodontal probe (UNC-15)' },
      { fa: 'گاز استریل ۲×۲ برای گرفتن نوک زبان و بررسی دقیق کناره‌ها و سطح شکمی زبان و کف دهان', en: 'Sterile 2x2 gauze for retracting tongue borders and inspecting ventral tongue and floor of mouth' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-unc15'],
    materials: [
      { fa: 'فرم چارت دندانی و پریودنتال، پنبه‌رول برای خشک‌نگه‌داشتن سطوح، و عینک محافظ بیمار', en: 'Dental & periodontal charting sheet, cotton rolls for dry enamel inspection & patient safety eyewear' },
    ],
    equipmentPreparation: [
      { fa: 'تنظیم چراغ متمرکز یونیت، تایید جریان خشک پوآر هوا/آب، استقرار صندلی در وضعیت ارگونومیک و آماده کردن نرم‌افزار چارتینگ', en: 'Verify focused operatory lamp, moisture-free air-water syringe spray, ergonomic chair posture, and open charting workstation' },
    ],
    contentSections: [
      {
        id: 'gen-ex-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار پنج‌مرحله‌ای خارج‌دهانی به داخل‌دهانی', en: '1. Five-Stage Outside-In Examination Architecture' },
        body: {
          fa: 'اجرای یک الگوریتم ثابت از بیرون به درون (خارج‌دهانی -> مخاط نرم -> پریودنشیوم -> دندان‌های خشک‌شده -> اکلوژن و تصویربرداری هدفمند) تضمین می‌کند که هیچ ضایعه مخاطی، عفونت نهفته یا بیماری پریودنتال در شلوغی شکایت اصلی پنهان نماند.',
          en: 'Executing a consistent outside-in sequence (extraoral -> soft-tissue OPMD screen -> periodontium -> dried dentition -> occlusion & individualized radiograph ordering) ensures urgent chief complaints never obscure silent malignancies, periodontal pockets, or occlusal trauma.',
        },
        sourceIds: ['little-falace', 'carranza-perio', 'ada-2017-opmd'],
      },
      {
        id: 'gen-ex-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های معاینه جامع و تجویز فردی تصویربرداری', en: '2. Comprehensive Exam Indications & Individualized Imaging Criteria' },
        body: {
          fa: 'این پروتکل در ویزیت اول هر بیمار جدید و معاینات جامع دوره‌ای اجرا می‌شود. مطابق راهنمای ADA/AAOMR (۲۰۲۶)، هرگونه رادیوگرافی تکمیلی تنها پس از اتمام معاینه بالینی و شرح حال و بر اساس نیاز تشخیصی فردی تجویز می‌گردد.',
          en: 'Perform this full workflow at every new-patient intake and periodic comprehensive re-evaluation. Per ADA/AAOMR (2026) selection guidance, prescribe diagnostic radiographs strictly after history and clinical exam rather than using blanket routine schedules.',
        },
        sourceIds: ['ada-aaomr-2026-selection', 'little-falace'],
      },
      {
        id: 'gen-ex-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت معاینه انتخابی و نارسایی ابزارهای کمکی غربالگری (ADA 2017)', en: '3. Emergency Triage Deferral & Adjunct Screening Limits (ADA 2017)' },
        body: {
          fa: 'در بیماران دارای درد حاد، آبسه گسترش‌یابنده یا وضعیت ناپایدار پزشکی، ابتدا معاینه متمرکز اورژانس انجام شده و چارت کامل به جلسه بعد موکول می‌شود. طبق راهنمای ADA (۲۰۱۷)، معاینه بصری و لمسی متعارف اساس ارزیابی OPMD است و ابزارهای کمکی نوری یا رنگ‌آمیزی جایگزین بیوپسی نیستند.',
          en: 'Defer full comprehensive charting during acute odontogenic infection or unstable vitals in favor of focused emergency triage. Per ADA (2017) OPMD guidelines, conventional visual and tactile examination remains primary and adjunct lights or vital stains cannot replace biopsy.',
        },
        sourceIds: ['ada-2017-opmd', 'little-falace'],
      },
      {
        id: 'gen-ex-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی پزشکی، عوامل خطر و تطبیق وضعیت بیمار', en: '4. Medical Context, Risk Profiling & Patient Positioning' },
        body: {
          fa: 'پیش از لمس بافت‌ها، تاریخچه پزشکی، مصرف دخانیات/الکل، حساسیت‌ها، علائم مفصل TMJ و سابقه تروما یا دندانپزشکی قبلی مرور می‌شود. پروتزهای متحرک باید پیش از ارزیابی ریج، کام و کف دهان خارج شوند تا ضایعات زیرپروتزی پنهان نمانند.',
          en: 'Before clinical palpation, reconcile medical alerts, tobacco/alcohol exposure, TMJ complaints, and dental history. Remove all partial or complete dentures prior to soft-tissue inspection so denture stomatitis, hyperplasia, or hidden ulcers beneath bases are never missed.',
        },
        sourceIds: ['little-falace', 'ada-2017-opmd'],
      },
      {
        id: 'gen-ex-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ابزار پایه، روشنایی و خشک‌کردن سطوح', en: '5. Diagnostic Armamentarium, Illumination & Dry-Field Setup' },
        body: {
          fa: 'آینه سطح قدامی بدون خش، پروب پریودنتال مدرج و سوند اکسپلورر تمیز به همراه گاز ۲×۲ روی سینی استریل چیده می‌شوند. وجود جریان هوای خشک پوآر بدون رطوبت یا روغن برای تشخیص لکه‌های سفید اولیه مینا و ترک‌های تاجی ضروری است.',
          en: 'Stage a scratch-free front-surface mirror, graduated periodontal probe, explorer, and sterile 2x2 gauze. Clean, moisture-free air-water syringe output and focused shadow-free illumination are mandatory to uncover white-spot enamel lesions and fine coronal cracks.',
        },
        sourceIds: ['sturdevant-operative', 'carranza-perio'],
      },
      {
        id: 'gen-ex-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. اجرای گام‌به‌گام معاینه خارج‌دهانی، مخاط، پریو و دندان', en: '6. Step-by-Step Extraoral, Mucosal, Periodontal & Dental Workflow' },
        body: {
          fa: '۱) خارج‌دهانی: تقارن صورت، پوست، لب‌ها، لمس دوطرفه غدد لنفاوی زیرچانه‌ای/زیرفکی/گردنی، عضلات جونده و حرکت/کلیک TMJ؛ ۲) بافت نرم: لب، گونه، کام سخت/نرم، اوروفارنکس، گرفتن زبان با گاز و بررسی کناره‌ها، سطح شکمی و کف دهان؛ ۳) پریودنتال: عمق پاکت، BOP، تحلیل لثه، فورکیشن و لقی؛ ۴) دندان‌ها با خشک‌کردن و ۵) اکلوژن.',
          en: '1) Extraoral: facial symmetry, skin/lips, bilateral submental/submandibular/cervical nodes, masticatory muscles, and TMJ motion/clicks; 2) Soft-tissue screen: mucosa, palate, oropharynx, and gauze-retracted lateral/ventral tongue and floor of mouth; 3) Periodontal: probing depth, BOP, recession, furcation, and mobility; 4) Dry dentition; 5) Occlusion.',
        },
        bullets: [
          { fa: 'در نواحی مشکوک به پوسیدگی اولیه غیرکاویته (لکه سفید)، از دید نوری و خشک‌کردن استفاده کنید و نوک تیز اکسپلورر را به زور داخل مینا فشار ندهید.', en: 'Inspect non-cavitated white-spot enamel optically after air-drying rather than plunging a sharp explorer tip into demineralized prisms.' },
        ],
        sourceIds: ['little-falace', 'carranza-perio', 'sturdevant-operative'],
      },
      {
        id: 'gen-ex-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت و تطبیق یافته‌های بالینی و گرافی', en: '7. Diagnostic Quality Control & Clinical-Radiographic Correlation' },
        body: {
          fa: 'پس از اتمام معاینه بالینی و گرافی‌های تجویزشده، تطابق کامل بین پاکت‌های پریودنتال، پوسیدگی‌ها، ترمیم‌های موجود و تست‌های حیات (سرما/دق) بررسی می‌شود تا هیچ دندان نیازمند مداخله یا ضایعه مشکوک مخاطی از فهرست تشخیصی حذف نشود.',
          en: 'Cross-check clinical charting against any indicated radiographs and pulp vitality/percussion tests before finalizing the problem list so every periodontal defect, proximal caries lesion, defective margin, and mucosal abnormality is accounted for.',
        },
        sourceIds: ['little-falace', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'gen-ex-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج معاینه اولیه و دام‌های تشخیصی', en: '8. Common Examination Pitfalls & Blind Spots' },
        body: {
          fa: 'شایع‌ترین خطاها شامل تمرکز انحصاری بر دندان دردناک، خارج نکردن پروتز متحرک بیمار پیش از بررسی کام و ریج، نادیده گرفتن کف دهان و یک‌سوم خلفی کناره‌های زبان، و ثبت پوسیدگی روی سطوح مرطوب پوشیده از بزاق یا پلاک است.',
          en: 'Frequent blind spots include tunnel-vision on the symptomatic tooth, leaving removable dentures seated during mucosal screening, skipping the posterior lateral tongue and floor of mouth, and attempting caries detection on wet, plaque-coated enamel.',
        },
        sourceIds: ['sturdevant-operative', 'ada-2017-opmd'],
      },
      {
        id: 'gen-ex-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. مدیریت رفلکس تهوع، محدودیت دهان و پوشش پلاک', en: '9. Managing Gag Reflex, Plaque Obscuration & Limited Opening' },
        body: {
          fa: 'در پوشش غلیظ پلاک یا جرم که مانع دید سطوح دندانی می‌شود، ابتدا با گاز مرطوب یا پروفیلاکسی ملایم سطوح را پاک کرده سپس خشک و معاینه کنید. در رفلکس تهوع، معاینه را با تنفس آرام بینی و لمس مختصر قدام به خلف در مراحل کوتاه پیش ببرید.',
          en: 'When heavy plaque obscures enamel margins, wipe gently with gauze or rubber-cup prophy before drying and charting. For pronounced gag reflexes, coach slow nasal breathing and examine posterior zones in brief quadrant passes.',
        },
        sourceIds: ['carranza-perio', 'sturdevant-operative'],
      },
      {
        id: 'gen-ex-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. پیگیری و ارجاع ضایعات مشکوک ماندگار (>۱۴ روز؛ ADA 2017)', en: '10. Persistent Mucosal Lesion Safety & Biopsy Referral (ADA 2017)' },
        body: {
          fa: 'بر اساس راهنمای ADA (۲۰۱۷) برای ضایعات بالقوه بدخیم دهانی (OPMD)، هر زخم، پلاک سفید، قرمز یا مخلوط سفید-قرمز توجیه‌نشده که بیش از ۲ هفته (۱۴ روز) پس از حذف محرک موضعی باقی بماند نیازمند مستندسازی دقیق اندازه/محل، انجام بیوپسی یا ارجاع فوری به متخصص جراحی/بیماری‌های دهان است.',
          en: 'Per the ADA (2017) OPMD guideline, any unexplained oral mucosal ulcer, white, red, or speckled lesion persisting beyond 14 days after removing local trauma requires precise measurement, documentation, and timely biopsy or specialist referral.',
        },
        sourceIds: ['ada-2017-opmd', 'little-falace'],
      },
      {
        id: 'gen-ex-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت جامع یافته‌های نرمال/پاتولوژیک و پیگیری', en: '11. Comprehensive Normal/Pathologic Charting & Follow-Up Plan' },
        body: {
          fa: 'تمام یافته‌های طبیعی و پاتولوژیک خارج‌دهانی، غربالگری بافت نرم (با ابعاد و نمای بالینی هر ضایعه)، نمودار دندانی، شاخص‌های پریودنتال (عمق پاکت، BOP، تحلیل)، اکلوژن، توجیه رادیوگرافی‌های تجویزی و تاریخ پیگیری ضایعات باید در پرونده ثبت شوند.',
          en: 'Record complete extraoral findings, negative or positive soft-tissue screening (including exact lesion site, color, borders, and mm size), dental charting, periodontal indices, occlusion, individualized radiographic justification, and follow-up dates.',
        },
        sourceIds: ['little-falace', 'ada-2017-opmd', 'ada-aaomr-2026-selection'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-ex-p1',
        text: { fa: 'مرور شرح حال پزشکی به‌روز و شکایت اصلی بیمار و خارج کردن کلیه پروتزهای متحرک پیش از شروع معاینه', en: 'Review updated medical history and chief complaint, and remove all removable dentures prior to mucosal exam' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-ex-p2',
        text: { fa: 'آماده‌سازی ست پایه معاینه (آینه سطح قدامی، اکسپلورر، پروب UNC-15، گاز ۲×۲) و تنظیم جریان هوای خشک پوآر', en: 'Stage diagnostic cassette (front-surface mirror, explorer, UNC-15 probe, 2x2 gauze) and dry air-water syringe spray' },
        instrumentRef: 'inst-mirror-pliers',
        sourceRef: 'sturdevant-operative',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'gen-ex-p3',
        text: { fa: 'تجهیز بیمار به عینک محافظ چشم و تنظیم ارتفاع ارگونومیک یونیت و چراغ متمرکز', en: 'Place protective patient eyewear and adjust operatory chair posture and focused overhead illumination' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-ex-s1',
        text: { fa: 'اجرای منظم معاینه خارج‌دهانی (عدم تقارن، لمس گره‌های لنفاوی گردنی، عضلات جونده و حرکات مفصل TMJ)', en: 'Complete systematic extraoral palpation (facial symmetry, cervical lymph nodes, masticatory muscles, and TMJ motion)' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-ex-s2',
        text: { fa: 'غربالگری کامل بافت نرم دهان شامل مخاط لب/گونه، کام، اوروفارنکس و گرفتن زبان با گاز ۲×۲ جهت بررسی کناره‌ها و کف دهان', en: 'Perform thorough mucosal cancer screen covering lips, buccal mucosa, palate, oropharynx, lateral/ventral tongue (with gauze), and floor of mouth' },
        sourceRef: 'ada-2017-opmd',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-ex-s3',
        text: { fa: 'اندازه‌گیری ۶ نقطه‌ای پروبینگ پریودنتال (عمق پاکت، BOP، تحلیل، فورکیشن، لقی) و خشک‌کردن دندان‌ها جهت ثبت پوسیدگی و اکلوژن', en: 'Record periodontal probing (depths, BOP, recession, furcation, mobility) and air-dry dentition to chart caries, cracks, and occlusion' },
        instrumentRef: 'inst-unc15',
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-ex-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار و تایید اندیکاسیون', en: 'Section 1: Patient Assessment & Indication' },
        items: [
          {
            id: 'gen-ex-p1',
            text: { fa: 'مرور شرح حال پزشکی به‌روز و شکایت اصلی بیمار و خارج کردن کلیه پروتزهای متحرک پیش از شروع معاینه', en: 'Review updated medical history and chief complaint, and remove all removable dentures prior to mucosal exam' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-ex-sec-2',
        title: { fa: 'بخش ۲: ابزار، مواد و آماده‌سازی تجهیزات', en: 'Section 2: Armamentarium & Equipment Setup' },
        items: [
          {
            id: 'gen-ex-p2',
            text: { fa: 'آماده‌سازی ست پایه معاینه (آینه سطح قدامی، اکسپلورر، پروب UNC-15، گاز ۲×۲) و تنظیم جریان هوای خشک پوآر', en: 'Stage diagnostic cassette (front-surface mirror, explorer, UNC-15 probe, 2x2 gauze) and dry air-water syringe spray' },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'sturdevant-operative',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-ex-p3',
            text: { fa: 'تجهیز بیمار به عینک محافظ چشم و تنظیم ارتفاع ارگونومیک یونیت و چراغ متمرکز', en: 'Place protective patient eyewear and adjust operatory chair posture and focused overhead illumination' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-ex-sec-3',
        title: { fa: 'بخش ۳: مراحل اجرایی و کنترل کیفی حین کار', en: 'Section 3: Procedural Workflow & Intra-op QC' },
        items: [
          {
            id: 'gen-ex-s1',
            text: { fa: 'اجرای منظم معاینه خارج‌دهانی (عدم تقارن، لمس گره‌های لنفاوی گردنی، عضلات جونده و حرکات مفصل TMJ)', en: 'Complete systematic extraoral palpation (facial symmetry, cervical lymph nodes, masticatory muscles, and TMJ motion)' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-ex-s2',
            text: { fa: 'غربالگری کامل بافت نرم دهان شامل مخاط لب/گونه، کام، اوروفارنکس و گرفتن زبان با گاز ۲×۲ جهت بررسی کناره‌ها و کف دهان', en: 'Perform thorough mucosal cancer screen covering lips, buccal mucosa, palate, oropharynx, lateral/ventral tongue (with gauze), and floor of mouth' },
            sourceRef: 'ada-2017-opmd',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-ex-s3',
            text: { fa: 'اندازه‌گیری ۶ نقطه‌ای پروبینگ پریودنتال (عمق پاکت، BOP، تحلیل، فورکیشن، لقی) و خشک‌کردن دندان‌ها جهت ثبت پوسیدگی و اکلوژن', en: 'Record periodontal probing (depths, BOP, recession, furcation, mobility) and air-dry dentition to chart caries, cracks, and occlusion' },
            instrumentRef: 'inst-unc15',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-ex-sec-4',
        title: { fa: 'بخش ۴: کنترل نهایی، ایمنی و مستندسازی', en: 'Section 4: Final Verification, Safety & Documentation' },
        items: [
          {
            id: 'gen-ex-c1',
            text: { fa: 'تجویز رادیوگرافی منحصراً بر اساس یافته‌های معاینه بالینی و خطر فردی بیمار طبق معیارهای ADA/AAOMR (۲۰۲۶)', en: 'Order radiographs strictly on individualized post-exam clinical indication per ADA/AAOMR (2026) guidance' },
            sourceRef: 'ada-aaomr-2026-selection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-ex-c2',
            text: { fa: 'ثبت ابعاد، محل و نمای بالینی هر ضایعه مخاطی مشکوک ماندگار (>۱۴ روز) و برنامه‌ریزی بیوپسی یا ارجاع تخصصی (ADA 2017)', en: 'Document dimensions/site of any mucosal lesion persisting >14 days and arrange biopsy or specialist referral (ADA 2017)' },
            sourceRef: 'ada-2017-opmd',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-ex-c3',
            text: { fa: 'تکمیل چارت دندانی، پریودنتال، اکلوژن و همبستگی با گرافی و تست‌های حیات پیش از تدوین طرح درمان', en: 'Finalize dental, periodontal, and occlusal chart correlated with radiographs and vitality testing prior to treatment planning' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'تطبیق یافته‌های بالینی، پریودنتال و رادیوگرافیک و ارجاع هر ضایعه مشکوک ماندگار (>۱۴ روز) با ثبت ابعاد و محل دقیق', en: 'Correlate exam with individualized radiographs and document location/size/referral of any mucosal lesion persisting >14 days' },
    ],
    troubleshooting: [
      { fa: 'رفلکس تهوع یا پوشش پلاک غلیظ مانع دید دقیق: تمیز کردن ملایم سطوح با گاز یا برس پیش از خشک‌کردن و معاینه مرحله‌ای کوادرانت‌ها.', en: 'Gag reflex or heavy plaque obscuring exam: gently wipe plaque with gauze/brush before air-drying and examine quadrant by quadrant.' },
    ],
    documentation: [
      { fa: 'ثبت کامل یافته‌های نرمال/پاتولوژیک خارج‌دهانی، غربالگری مخاط، چارت دندانی، شاخص پریودنتال و توجیه تصویربرداری', en: 'Chart complete extraoral, soft-tissue cancer screen, dental charting, periodontal indices, and individualized radiographic justification' },
    ],
    safetyNotes: [
      {
        fa: 'مطابق راهنمای ADA (۲۰۱۷)، هر زخم یا ضایعه مشکوک سفید/قرمز که بیش از ۱۴ روز باقی بماند نیازمند ثبت دقیق، بیوپسی یا ارجاع تخصصی است و نورهای کمکی جایگزین بیوپسی نمی‌شوند.',
        en: 'Per ADA (2017), any unexplained mucosal ulcer or red/white lesion persisting beyond 14 days requires biopsy or specialist referral; adjunct devices never substitute for biopsy.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تمرکز صرف روی دندان دردناک، خارج نکردن پروتز متحرک و نادیده گرفتن کف دهان و کناره‌های زبان.',
        en: 'Focusing solely on the chief-complaint tooth, skipping denture removal, or overlooking lateral tongue and floor-of-mouth screening.',
      },
    ],
    sourceIds: ['little-falace', 'carranza-perio', 'sturdevant-operative', 'ada-2017-opmd', 'ada-aaomr-2026-selection', 'local-clinic-protocol-unverified'],
    tags: ['initial exam', 'oral cancer screening', 'opmd', 'diagnosis', 'معاینه اولیه'],
  }),

  // =========================================================================
  // 2. gen-medical-history-guide (procedure)
  // =========================================================================
  buildGuide({
    id: 'gen-medical-history-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-medical-history',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'اخذ شرح حال پزشکی، دارویی و ارزیابی ASA',
      en: 'Medical History Intake & ASA Risk Assessment',
    },
    englishTerminology: 'Systemic History, Drug Reconciliation & ASA Classification',
    description: {
      fa: 'پروتکل نظام‌مند ارزیابی پزشکی پیش از درمان دندانپزشکی شامل ثبت بیماری‌های سیستمیک، تداخلات دارویی (ضدانعقادها/آنتی‌پلاکت‌ها طبق ADA، ضدتحلیل استخوان، استروئیدها، انسولین)، حساسیت‌ها، علائم حیاتی پایه و طبقه‌بندی ASA (۲۰۲۰).',
      en: 'Structured medical intake protocol covering systemic illnesses, high-risk medications (antithrombotics per ADA, antiresorptives, steroids, insulin), allergies, baseline vitals, and ASA Physical Status (2020) stratification.',
    },
    summary: {
      fa: 'تغییرات دارویی و پایش علائم حیاتی پایه در هر ویزیت جدید یا پیگیری، سپر اصلی پیشگیری از بحران‌های پزشکی کنار یونیت و مدیریت صحیح بیماران مصرف‌کننده رقیق‌کننده‌های خون بدون قطع خودسرانه دارو است.',
      en: 'Structured medication reconciliation, baseline vital signs, and ASA stratification prevent chairside medical crises and avoid unsafe unilateral discontinuation of antithrombotic therapy.',
    },
    purpose: {
      fa: 'شناسایی ریسک‌های سیستمیک، پیشگیری از تداخلات دارویی و تطبیق طرح درمان و بی‌حسی با وضعیت پزشکی بیمار.',
      en: 'Identify systemic risks, prevent adverse drug interactions, and adapt dental treatment and anesthesia safely.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Stethoscope',
    indications: [
      { fa: 'پذیرش هر بیمار جدید و به‌روزرسانی دوره‌ای شرح حال پیش از بی‌حسی موضعی، جراحی یا تجویز دارو در مراجعات پیگیری', en: 'Every new-patient intake and periodic medical update prior to local anesthesia, surgery, or prescribing' },
    ],
    contraindications: [
      { fa: 'در بیماران ASA IV (بیماری سیستمیک شدید تهدیدکننده حیات ناپایدار) درمان‌های انتخابی دندانپزشکی ممنوع و ارجاع فوری پزشکی ضروری است', en: 'Elective dental care is contraindicated in ASA IV unstable life-threatening systemic disease; arrange immediate medical evaluation' },
    ],
    patientFactors: [
      { fa: 'توجه ویژه به بیماران باردار، سالمندان دارای چنددارویی (Polypharmacy)، دیابتی‌های وابسته به انسولین و مصرف‌کنندگان داروهای ضدتحلیل استخوان (MRONJ risk)', en: 'Adapt scheduling, hemostasis, and infection precautions for pregnancy, geriatric polypharmacy, insulin-dependent diabetes, or antiresorptive therapy' },
      { fa: 'در بیماران دارای آنژین پایدار، آسم یا صرع، در دسترس بودن داروی نجات شخصی بیمار (مثل نیتروگلیسیرین یا اسپری) پیش از درمان کنترل شود', en: 'Verify patients with stable angina, asthma, or epilepsy have personal rescue medications accessible chairside before starting' },
    ],
    requiredInstruments: [
      { fa: 'فشارسنج بازویی کالیبره‌شده با سایز کاف متناسب با دور بازو، پالس اکسیمتر و دماسنج', en: 'Calibrated upper-arm BP monitor with appropriately sized cuff, pulse oximeter & thermometer' },
    ],
    materials: [
      { fa: 'فرم به‌روزشده شرح حال پزشکی/دارویی با تاریخ و امضا، کارت هشدار پزشکی پرونده و فرم مشاوره کتبی پزشک', en: 'Dated/signed medical & medication questionnaire, chart medical-alert flags & physician consult form' },
    ],
    equipmentPreparation: [
      { fa: 'انتخاب کاف فشارسنج متناسب (کاف کوچک فشار را کاذب بالا نشان می‌دهد) و استراحت نشسته ۵ دقیقه‌ای بیمار پیش از ثبت فشار پایه', en: 'Select properly sized BP cuff (undersized cuffs falsely elevate readings) and allow 5 minutes quiet seated rest before baseline measurement' },
    ],
    contentSections: [
      {
        id: 'gen-mh-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهداف ارزیابی پزشکی و به‌روزرسانی در مراجعات پیگیری', en: '1. Objectives of Intake Screening & Interval Updates' },
        body: {
          fa: 'تاریخچه پزشکی پویاست و نباید به فرم ویزیت اول بسنده کرد. پرسش صریح از تغییرات سلامتی، بستری شدن‌های اخیر، شروع یا تغییر دوز داروها (شامل داروهای بدون نسخه و مکمل‌های گیاهی خونریزی‌دهنده) و حساسیت‌ها پیش از تزریق بی‌حسی یا درمان تهاجمی حیاتی است.',
          en: 'Medical status changes continuously and intake forms quickly become outdated. Explicitly reconciling interval illnesses, recent hospitalizations, prescription/OTC/herbal changes, and drug or latex allergies before local anesthesia or invasive treatment prevents avoidable chairside emergencies.',
        },
        sourceIds: ['little-falace', 'asa-classification-2020'],
      },
      {
        id: 'gen-mh-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون ثبت علائم حیاتی و مشاوره پزشکی بین‌رشته‌ای', en: '2. Indications for Vital Signs & Medical Consultation' },
        body: {
          fa: 'ثبت فشار خون، ضربان قلب و در صورت اندیکاسیون اشباع اکسیژن در بیماران جدید، پیش از بی‌حسی یا پروسیجرهای جراحی/استرس‌زا ضروری است. در بیماری‌های کنترل‌نشده، شیمی‌درمانی/پرتودرمانی، یا تردید در دوز و INR، مکاتبه کتبی با پزشک معالج انجام می‌شود.',
          en: 'Record baseline blood pressure, pulse, and pulse oximetry where indicated at intake and prior to local anesthesia or surgical care. Initiate written physician coordination for poorly controlled systemic disease, active oncology therapy, or uncertain coagulation status.',
        },
        sourceIds: ['little-falace', 'malamed-emergencies'],
      },
      {
        id: 'gen-mh-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت درمان انتخابی در ناپایداری حاد و قطع خودسرانه ضدانعقاد', en: '3. Contraindications: Unstable Disease & Unilateral Antithrombotic Cessation' },
        body: {
          fa: 'در بیماران با علائم حاد قلبی-تنفسی یا فشار خون بسیار بالای علامت‌دار، درمان انتخابی متوقف و بیمار ارجاع می‌شود. علاوه بر این، مطابق توصیه ADA درباره داروهای آنتی‌ترومبوتیک، قطع روتین داروهای ضدپلاکت یا ضدانعقاد خوراکی پیش از درمان‌های معمول دندانپزشکی بدون هماهنگی پزشک به علت خطر ترومبوز تهدیدکننده حیات مجاز نیست.',
          en: 'Elective dental care must be deferred during unstable cardiopulmonary symptoms or severe hypertensive urgency. Equally critical, per ADA antithrombotic guidance, dentists must NOT routinely advise stopping antiplatelets or oral anticoagulants for routine dental care without physician coordination due to severe thromboembolic risk.',
        },
        sourceIds: ['ada-antithrombotics', 'asa-classification-2020'],
      },
      {
        id: 'gen-mh-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. طبقه‌بندی وضعیت فیزیکی ASA I تا IV (ASA 2020)', en: '4. ASA Physical Status Stratification (ASA I–IV, 2020)' },
        body: {
          fa: 'طبق تعاریف رسمی انجمن بیهوشی آمریکا (ASA 2020): ASA I بیمار سالم طبیعی است؛ ASA II بیماری سیستمیک خفیف بدون محدودیت عملکردی (مثل فشار خون یا دیابت کنترل‌شده، بارداری طبیعی، سیگار کشیدن)؛ ASA III بیماری سیستمیک شدید محدودکننده ولی کنترل‌شده (مثل آنژین پایدار، دیابت ضعیف‌کنترل‌شده، COPD)؛ ASA IV بیماری تهدیدکننده حیات ناپایدار که درمان انتخابی را ممنوع می‌سازد.',
          en: 'Per official ASA (2020) definitions: ASA I represents a normal healthy patient; ASA II indicates mild systemic disease without substantive functional limitations (well-controlled hypertension/diabetes, mild obesity, smoking); ASA III denotes severe systemic disease limiting function (stable angina, poorly controlled DM, COPD); ASA IV denotes severe disease posing a constant threat to life, precluding elective chairside dentistry.',
        },
        sourceIds: ['asa-classification-2020', 'little-falace'],
      },
      {
        id: 'gen-mh-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده و کالیبره‌بودن تجهیزات پایش علائم حیاتی', en: '5. Calibrated Vital-Sign & Alert Workflow Preparation' },
        body: {
          fa: 'فشارسنج بازویی کالیبره با کاف استاندارد و پهن (برای افراد چاق) و پالس اکسیمتر دارای باتری سالم باید پیش از ورود بیمار در دسترس باشد. نشانگر هشدار پزشکی (Medical Alert) در سیستم پرونده الکترونیک باید واضح و قابل رویت تنظیم گردد.',
          en: 'Ensure a calibrated upper-arm sphygmomanometer with standard and large adult cuffs plus a functional pulse oximeter are staged before patient seating, and verify high-visibility medical alert banners in the clinical chart.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-mh-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان گام‌به‌گام اخذ شرح حال، پایش علائم و طبقه ASA', en: '6. Step-by-Step History Reconciliation, Vitals & ASA Assignment' },
        body: {
          fa: '۱) مرور کتبی فرم سلامت با پرسش شفاهی مستقیم درباره بیماری‌های قلبی، دیابت، تشنج، آسم، بارداری، جراحی‌ها و آلرژی‌ها؛ ۲) تطبیق کامل نام و دوز داروها (رقیق‌کننده‌های خون، داروهای استخوان/بیس‌فسفونات، استروئیدها، انسولین)؛ ۳) استراحت ۵ دقیقه‌ای و اندازه‌گیری BP/نبض پایه؛ ۴) ثبت طبقه ASA و تصمیم به مشاوره پزشکی یا تعدیل درمان.',
          en: '1) Review written intake verbally asking directly about cardiac disease, diabetes, seizures, asthma, pregnancy, and allergies; 2) reconcile exact drugs/doses (antithrombotics, antiresorptives, steroids, insulin); 3) measure resting baseline BP/HR after 5 minutes; 4) assign ASA status and decide medical clearance or stress/hemostasis modifications.',
        },
        sourceIds: ['little-falace', 'asa-classification-2020', 'ada-antithrombotics'],
      },
      {
        id: 'gen-mh-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت، امضای تاریخ‌دار و بازبینی بین جلسات', en: '7. Quality Verification, Dated Signatures & Recall Review' },
        body: {
          fa: 'پیش از تزریق بی‌حسی یا شروع درمان، اطمینان حاصل کنید فرم شرح حال دارای تاریخ روز، امضای بیمار و تاییدیه دندانپزشک است و هیچ فیلد مهمی درباره آلرژی دارویی یا داروهای مصرفی خالی نمانده است.',
          en: 'Before delivering local anesthesia or beginning operative care, verify the health history bears current date, patient signature, clinician review initials, and zero unanswered medication or allergy items.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-mh-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در ارزیابی سیستمیک و دارویی', en: '8. Common Medical Intake & Antithrombotic Errors' },
        body: {
          fa: 'شایع‌ترین اشتباهات شامل پرسیدن سوال کلی «بیماری خاصی ندارید؟» به جای پرسش هدفمند درباره داروهای ضدانعقاد/ضدتحلیل استخوان، ثبت نکردن فشار خون پایه پیش از تزریق، یا توصیه خودسرانه به بیمار برای قطع آسپرین/وارفارین پیش از جرم‌گیری یا کشیدن ساده است.',
          en: 'Common pitfalls include asking only "Are you healthy?" instead of querying specific antithrombotic or antiresorptive medications, skipping baseline BP readings before vasoconstrictor injection, or instructing patients to stop antiplatelets/anticoagulants arbitrarily without physician agreement.',
        },
        sourceIds: ['ada-antithrombotics', 'little-falace'],
      },
      {
        id: 'gen-mh-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. برخورد با ابهام دارویی، فشار بالا یا نبود پاسخ پزشک', en: '9. Troubleshooting Uncertain Medications or Elevated Readings' },
        body: {
          fa: 'اگر بیمار نام دارو یا مقدار قند/INR اخیر خود را نمی‌داند، با داروخانه یا پزشک معالج تماس گرفته و درمان تهاجمی انتخابی را تا دریافت اطلاعات موثق به تعویق بیندازید. در فشار خون بالای اولیه، پس از ۵ تا ۱۰ دقیقه استراحت با کاف مناسب، اندازه‌گیری را تکرار کرده و در صورت تداوم افتراقی، ارجاع دهید.',
          en: 'When medication names or recent INR/HbA1c status remain uncertain, contact the pharmacy or physician and defer elective invasive care until verified. If an initial BP reading is elevated, re-measure after quiet rest using a properly fitted cuff and refer medically if sustained.',
        },
        sourceIds: ['little-falace', 'malamed-emergencies'],
      },
      {
        id: 'gen-mh-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی بحرانی در بیماران پرخطر و هموستاز موضعی', en: '10. Critical Medical Alerts & Local Hemostatic Precautions' },
        body: {
          fa: 'برای بیماران ASA III یا مصرف‌کنندگان ضدانعقاد که با تایید تداوم دارو تحت درمان قرار می‌گیرند، برنامه درمان کم‌استرس در صبح، پوزیشن ایمن، پرهیز از تداخلات NSAID/ماکرولید با وارفارین/لیتیوم و آماده‌سازی کامل اقدامات هموستاز موضعی (گاز، بخیه، هموستاتیک قابل جذب) الزامی است.',
          en: 'For ASA III patients or those remaining on antithrombotic therapy per ADA guidance, implement morning low-stress appointments, screen analgesic/antibiotic interactions (e.g., NSAIDs with warfarin/DOACs), and ensure local hemostatic supplies (gauze pressure, sutures, absorbable agents) are ready.',
        },
        sourceIds: ['ada-antithrombotics', 'little-falace', 'malamed-emergencies'],
      },
      {
        id: 'gen-mh-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت دقیق طبقه ASA، علائم حیاتی، آلرژی‌ها و مکاتبات پزشکی', en: '11. Charting ASA Class, Vitals, Allergies & Medical Clearances' },
        body: {
          fa: 'طبقه ASA، اعداد دقیق فشار خون/ضربان قلب، لیست کامل داروهای تاییدشده، حساسیت‌های دارویی با نوع واکنش، و کپی پاسخ مکتوب مشاوره پزشک معالج باید در بخش برجسته پرونده بیمار بایگانی شود.',
          en: 'Document assigned ASA class, exact baseline BP/HR values, reconciled drug list, specific allergy reactions, and scanned written physician consultations prominently in the permanent clinical record.',
        },
        sourceIds: ['little-falace', 'asa-classification-2020', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-mh-p1',
        text: { fa: 'دریافت فرم تاریخ‌دار شرح حال سلامت و بررسی مستقیم داروهای پرخطر (ضدانعقاد/آنتی‌پلاکت، ضدتحلیل استخوان، استروئیدها، انسولین)', en: 'Collect dated health intake and directly query high-risk medications (antithrombotics, antiresorptives, steroids, insulin)' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-mh-p2',
        text: { fa: 'تطبیق حساسیت‌های دارویی، لاتکس یا بی‌حس‌کننده‌ها و نوع واکنش قبلی (راش در برابر آنافیلاکسی)', en: 'Verify drug, latex, and local anesthetic allergies alongside exact prior reaction characteristics' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-mh-p3',
        text: { fa: 'انتخاب کاف فشارسنج متناسب و استراحت ۵ دقیقه‌ای بیمار پیش از ثبت فشار خون و نبض پایه', en: 'Select properly sized BP cuff and allow 5 minutes seated rest before measuring baseline vitals' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-mh-s1',
        text: { fa: 'اندازه‌گیری و ثبت فشار خون، ضربان قلب و اشباع اکسیژن (در صورت اندیکاسیون) پیش از تزریق بی‌حسی یا درمان تهاجمی', en: 'Measure and chart baseline BP, pulse rate, and SpO2 (when indicated) prior to anesthesia or invasive treatment' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-mh-s2',
        text: { fa: 'تعیین طبقه ASA (۲۰۲۰)، پرهیز از درمان انتخابی در ASA IV، و حفظ درمان ضدانعقاد روتین مگر با هماهنگی پزشک معالج (ADA)', en: 'Assign ASA status (2020), defer elective care for ASA IV, and avoid halting routine antithrombotics without physician coordination (ADA)' },
        sourceRef: 'asa-classification-2020',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-mh-s3',
        text: { fa: 'ثبت برجسته هشدارهای پزشکی (Medical alert) و ارسال/دریافت مشاوره کتبی پزشک پیش از پروسیجرهای نیازمند شفاف‌سازی', en: 'Flag medical alerts prominently in chart and secure written physician consultation prior to invasive care when warranted' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-mh-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار و تایید اندیکاسیون', en: 'Section 1: Patient Assessment & Indication' },
        items: [
          {
            id: 'gen-mh-p1',
            text: { fa: 'دریافت فرم تاریخ‌دار شرح حال سلامت و بررسی مستقیم داروهای پرخطر (ضدانعقاد/آنتی‌پلاکت، ضدتحلیل استخوان، استروئیدها، انسولین)', en: 'Collect dated health intake and directly query high-risk medications (antithrombotics, antiresorptives, steroids, insulin)' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-mh-p2',
            text: { fa: 'تطبیق حساسیت‌های دارویی، لاتکس یا بی‌حس‌کننده‌ها و نوع واکنش قبلی (راش در برابر آنافیلاکسی)', en: 'Verify drug, latex, and local anesthetic allergies alongside exact prior reaction characteristics' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-mh-sec-2',
        title: { fa: 'بخش ۲: ابزار، مواد و آماده‌سازی تجهیزات', en: 'Section 2: Armamentarium & Equipment Setup' },
        items: [
          {
            id: 'gen-mh-p3',
            text: { fa: 'انتخاب کاف فشارسنج متناسب و استراحت ۵ دقیقه‌ای بیمار پیش از ثبت فشار خون و نبض پایه', en: 'Select properly sized BP cuff and allow 5 minutes seated rest before measuring baseline vitals' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-mh-c1',
            text: { fa: 'در بیماران مصرف‌کننده رقیق‌کننده خون (ادامه دارو طبق ADA): آماده‌سازی کامل اقدامات هموستاز موضعی و پرهیز از تداخلات دارویی مسکن‌ها', en: 'For patients maintained on antithrombotics (ADA): verify local hemostasis tools and screen analgesic/antibiotic interactions' },
            sourceRef: 'ada-antithrombotics',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-mh-sec-3',
        title: { fa: 'بخش ۳: مراحل اجرایی و کنترل کیفی حین کار', en: 'Section 3: Procedural Workflow & Intra-op QC' },
        items: [
          {
            id: 'gen-mh-s1',
            text: { fa: 'اندازه‌گیری و ثبت فشار خون، ضربان قلب و اشباع اکسیژن (در صورت اندیکاسیون) پیش از تزریق بی‌حسی یا درمان تهاجمی', en: 'Measure and chart baseline BP, pulse rate, and SpO2 (when indicated) prior to anesthesia or invasive treatment' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-mh-s2',
            text: { fa: 'تعیین طبقه ASA (۲۰۲۰)، پرهیز از درمان انتخابی در ASA IV، و حفظ درمان ضدانعقاد روتین مگر با هماهنگی پزشک معالج (ADA)', en: 'Assign ASA status (2020), defer elective care for ASA IV, and avoid halting routine antithrombotics without physician coordination (ADA)' },
            sourceRef: 'asa-classification-2020',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-mh-s3',
            text: { fa: 'ثبت برجسته هشدارهای پزشکی (Medical alert) و ارسال/دریافت مشاوره کتبی پزشک پیش از پروسیجرهای نیازمند شفاف‌سازی', en: 'Flag medical alerts prominently in chart and secure written physician consultation prior to invasive care when warranted' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-mh-sec-4',
        title: { fa: 'بخش ۴: کنترل نهایی، ایمنی و مستندسازی', en: 'Section 4: Final Verification, Safety & Documentation' },
        items: [
          {
            id: 'gen-mh-c2',
            text: { fa: 'تاییدیه شفاهی تغییرات پزشکی، دارویی و بستری‌های اخیر در هر ویزیت پیگیری پیش از شروع کار', en: 'Verbally verify interval health, medication, and hospitalization changes at every recall visit before care' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-mh-c3',
            text: { fa: 'ثبت امضا و تاریخ بررسی دندانپزشک و بیمار روی فرم شرح حال، طبقه ASA و برگه مشاوره پزشکی در پرونده', en: 'Record clinician/patient dated sign-off, ASA classification, baseline vitals, and physician clearance notes in chart' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'تاییدیه شفاهی تغییرات پزشکی و دارویی در هر جلسه پیگیری و ثبت تاریخ به‌روزرسانی با امضای پزشک و بیمار', en: 'Verbally confirm interval health/medication changes at every recall and sign/date medical history updates' },
    ],
    troubleshooting: [
      { fa: 'عدم اطلاع بیمار از نام دقیق دارو یا میزان INR/HbA1c: تماس با داروخانه/پزشک معالج و تعویق درمان تهاجمی انتخابی تا دریافت لیست دقیق و تاییدیه کتبی.', en: 'Uncertain medication name/INR/HbA1c: contact patient physician or pharmacy and defer elective invasive procedures until verified.' },
    ],
    documentation: [
      { fa: 'ثبت طبقه ASA (۲۰۲۰)، علائم حیاتی پایه، آلرژی‌ها، لیست داروهای به‌روز و پاسخ مشاوره‌های پزشکی در پرونده', en: 'Record ASA status (2020), baseline vitals, allergies, reconciled medications, and medical clearance notes' },
    ],
    safetyNotes: [
      {
        fa: 'در هر ویزیت جدید یا پیگیری، داروها و آلرژی‌ها را تایید کنید و بدون هماهنگی پزشک معالج، داروهای ضدانعقاد یا ضدپلاکت را به طور روتین قطع نکنید (ADA).',
        en: 'Re-verify medications and allergies at every recall visit and do not routinely discontinue antithrombotics without physician coordination (ADA).',
      },
    ],
    commonMistakes: [
      {
        fa: 'پرسش مبهم «آیا سالم هستید؟» بدون سوال مستقیم درباره رقیق‌کننده‌های خون، استروئیدها و داروهای استخوان، یا حذف ثبت فشار خون پایه.',
        en: 'Asking only "Are you healthy?" without querying antithrombotics, steroids, and antiresorptives, or omitting baseline blood pressure.',
      },
    ],
    sourceIds: ['little-falace', 'malamed-emergencies', 'asa-classification-2020', 'ada-antithrombotics', 'local-clinic-protocol-unverified'],
    tags: ['medical history', 'asa', 'antithrombotics', 'vitals', 'شرح حال پزشکی'],
  }),

  // =========================================================================
  // 3. gen-documentation-guide (procedure)
  // =========================================================================
  buildGuide({
    id: 'gen-documentation-guide',
    specialtyId: 'general',
    subcategoryId: 'gen-documentation',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مستندسازی بالینی و ثبت استاندارد پرونده (SOAP)',
      en: 'Clinical Documentation Standards (SOAP Notes)',
    },
    englishTerminology: 'Contemporaneous Dental Charting & SOAP Framework',
    description: {
      fa: 'ساختار حرفه‌ای و حقوقی یادداشت روزانه پرونده بیمار بر پایه فرمت SOAP؛ شامل ثبت عینی یافته‌ها، نظام یکپارچه شماره‌گذاری دندان (FDI)، دوز میلی‌گرمی بی‌حسی و منقبض‌کننده عروق، لات مواد/گرافت، رضایت/رد آگاهانه و الحاقیه تاریخ‌دار.',
      en: 'Structured medicolegal SOAP note framework covering objective findings, unambiguous tooth notation (FDI), anesthetic mg and vasoconstrictor logging, material/lot traceability, informed consent/refusal documentation, and dated non-destructive addenda.',
    },
    summary: {
      fa: 'پرونده بالینی دقیق، عینی و هم‌زمان با درمان (Contemporaneous)، استمرار مراقبت بین همکاران و حفاظت حقوقی تیم درمان را تضمین می‌کند؛ اصلاحات بعدی منحصراً باید به صورت الحاقیه تاریخ‌دار ثبت شوند و هرگز نباید سابقه قبلی را پاک کرد.',
      en: 'Objective, contemporaneous SOAP charting guarantees continuity of care and medicolegal defensibility; post-signoff corrections must always be recorded as dated addenda rather than overwriting historical text.',
    },
    purpose: {
      fa: 'ایجاد پرونده دقیق، عینی، یکپارچه و قابل استناد برای تمام مراجعات تشخیصی، درمانی، اورژانس و تلفنی.',
      en: 'Maintain complete, objective, unambiguous clinical records across all diagnostic, operative, urgent, and telephone encounters.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'Stethoscope',
    indications: [
      { fa: 'تمامی ویزیت‌های تشخیصی، درمانی، اورژانس، تماس‌های تلفنی تریاژ، تجویز دارو و مراجعات پیگیری بیمار', en: 'All diagnostic, operative, emergency, telephone triage, prescribing, and recall patient encounters' },
    ],
    contraindications: [
      { fa: 'ثبت قضاوت‌های شخصی غیرعینی، حدسیات، پاک‌کردن یا ویرایش پنهانی یادداشت‌های امضاشده قبلی ممنوع است', en: 'Subjective judgmental remarks, unverified speculation, and deleting or overwriting prior signed entries are prohibited' },
    ],
    patientFactors: [
      { fa: 'در بیماران زیر سن قانونی، دارای اختلال شناختی یا نیازمند مترجم، هویت قیم قانونی یا نام مترجم در یادداشت همان جلسه ثبت شود', en: 'For minors, incapacitated adults, or non-native speakers, record the legal surrogate identity and interpreter used in the session note' },
    ],
    requiredInstruments: [
      { fa: 'سیستم پرونده الکترونیک دندانپزشکی (EHR) یا فرم استاندارد کاغذی پرونده کلینیک', en: 'Electronic health record (EHR) terminal or standardized clinic paper record system' },
    ],
    materials: [
      { fa: 'چک‌لیست اقلام اجباری ثبت: نظام FDI، نوع و میلی‌گرم بی‌حسی، منقبض‌کننده عروق، مواد ترمیمی و لیبل لات پیوند/ایمپلنت', en: 'Mandatory logging items: FDI tooth number, anesthetic mg & epinephrine ratio, restorative/liner materials, and graft/implant lot stickers' },
    ],
    equipmentPreparation: [
      { fa: 'ورود به سیستم با شناسه کاربری شخصی درمانگر، کنترل ساعت/تاریخ صحیح و قفل کردن صفحه هنگام ترک اتاق برای حفظ محرمانگی', en: 'Authenticate individual clinician session, verify system date/time, and lock workstation screen when stepping away to protect confidentiality' },
    ],
    contentSections: [
      {
        id: 'gen-doc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار چهاربخشی SOAP در دندانپزشکی', en: '1. Four-Part Dental SOAP Documentation Framework' },
        body: {
          fa: 'ساختار SOAP (Subjective, Objective, Assessment, Plan/Procedure) چهارچوبی استاندارد برای سازمان‌دهی تفکر بالینی و ثبت بدون ابهام است که امکان پیگیری فوری سیر بیماری، تشخیص و درمان‌های انجام‌شده را برای هر همکار فراهم می‌سازد.',
          en: 'The SOAP format (Subjective, Objective, Assessment, Plan/Procedure) organizes clinical reasoning into a reproducible sequence so any subsequent clinician can reconstruct symptoms, exam findings, diagnosis, consent, and exact treatment executed.',
        },
        bullets: [
          { fa: 'S (Subjective): شکایت اصلی به بیان بیمار، تاریخچه درد، تایید به‌روزرسانی وضعیت پزشکی و تغییرات دارویی.', en: 'S (Subjective): Chief complaint in patient terms, pain history, and confirmation of medical/medication review.' },
          { fa: 'O (Objective): علائم حیاتی، یافته‌های معاینه خارج/داخل دهانی، نتایج تست حیات/دق/پروبینگ و تفسیر رادیوگرافی.', en: 'O (Objective): Vital signs, clinical exam, pulp/percussion/probing data, and radiographic findings.' },
          { fa: 'A (Assessment): تشخیص قطعی یا افتراقی پالپی، پریاپیکال، پریودنتال یا ترمیمی.', en: 'A (Assessment): Explicit clinical diagnosis (pulpal/periapical/periodontal/caries status).' },
          { fa: 'P (Plan & Procedure): تایید رضایت آگاهانه، شرح درمان (شماره دندان FDI، دوز بی‌حسی به mg، تکنیک، ایزولاسیون، مواد/دارو)، توصیه‌های ترخیص و برنامه جلسه بعد.', en: 'P (Plan & Procedure): Informed consent confirmation, executed steps (FDI tooth #, anesthetic mg, isolation, materials/Rx), post-op instructions, and follow-up plan.' },
        ],
        sourceIds: ['little-falace', 'malamed-anesthesia'],
      },
      {
        id: 'gen-doc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. شمول مستندسازی در تمامی تماس‌های بالینی و غیرحضوری', en: '2. Scope Across In-Person, Emergency & Telephone Encounters' },
        body: {
          fa: 'مستندسازی تنها مخصوص پروسیجرهای ترمیمی و جراحی نیست؛ تماس‌های تلفنی بیمار با شکایت درد یا خونریزی، مشاوره‌های تلفنی، عدم حضورهای مکرر (No-show) و دستورالعمل‌های دارویی پس از کار نیز باید با تاریخ و ساعت ثبت گردند.',
          en: 'Documentation extends beyond operative visits: after-hours or telephone triage calls, prescriptions/refills, missed critical follow-ups, and verbal post-operative consultations must all be charted contemporaneously with timestamps.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'little-falace'],
      },
      {
        id: 'gen-doc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت دستکاری سابقه، قضاوت شخصی و ابهام دندانی', en: '3. Prohibited Practices: Overwriting History & Ambiguous Notation' },
        body: {
          fa: 'هرگز یادداشت‌های امضاشده قبلی را پاک نکنید یا متن گذشته را با تاریخ قدیمی تغییر ندهید؛ همچنین از عبارات غیرعینی یا توهین‌آمیز و از مخلوط کردن نظام‌های شماره‌گذاری دندان (FDI در برابر Universal یا Palmer) در یک پرونده خودداری کنید.',
          en: 'Never erase, back-date, or overwrite prior signed entries; never record derogatory or speculative remarks; and never mix tooth numbering systems (e.g., FDI vs. Universal without explicit labels) within the same clinical note.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. تطبیق دو شناسه هویتی بیمار و ثبت ظرفیت رضایت', en: '4. Dual Patient Identifiers & Decision-Capacity Recording' },
        body: {
          fa: 'پیش از تایپ هر یادداشت یا باز کردن پرونده جدید، دو شناسه مستقل بیمار (مانند نام کامل و تاریخ تولد یا کد ملی/شماره پرونده) برای جلوگیری از ثبت اشتباه در پرونده هم‌نام کنترل می‌شود و هویت قیم یا مترجم در صورت وجود ثبت می‌گردد.',
          en: 'Confirm at least two independent patient identifiers (e.g., full name and date of birth/chart ID) before opening or signing any note to eliminate wrong-chart documentation errors, and log legal guardian/interpreter presence when applicable.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'little-falace'],
      },
      {
        id: 'gen-doc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. امنیت دسترسی EHR، قفل صفحه و حفاظت حریم خصوصی', en: '5. EHR Session Security, Screen Locking & Data Privacy' },
        body: {
          fa: 'هر درمانگر باید صرفاً با حساب کاربری خود یادداشت را بنویسد و امضا کند. مانیتور بیمار نباید رو به سالن انتظار یا سایر بیماران باشد و هنگام خروج از اتاق، قفل خودکار یا دستی صفحه فعال گردد.',
          en: 'Each clinician must author and sign notes strictly under personal authenticated credentials. Position operatory screens away from public view and lock terminals whenever stepping away to preserve patient confidentiality.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان گام‌به‌گام ثبت هم‌زمان بی‌حسی، مواد و نسخه‌ها', en: '6. Contemporaneous Logging of Anesthetics, Materials & Prescriptions' },
        body: {
          fa: 'بلافاصله پس از پایان ویزیت (پیش از ورود بیمار بعدی): نوع بی‌حس‌کننده، غلظت، نسبت اپی‌نفرین، تعداد کارپول/دوز میلی‌گرمی کل (Malamed)، تکنیک تزریق، نوع ایزولاسیون، عمق پوسیدگی/لاینر، نام تجاری و شید کامپوزیت یا شماره لات ایمپلنت/گرافت، نسخه‌ها و توصیه‌های ترخیص ثبت و امضا می‌شوند.',
          en: 'Complete notes immediately post-visit before seating the next patient: log anesthetic drug, concentration, vasoconstrictor ratio, total mg delivered (Malamed), injection technique, isolation mode, caries depth/liner, restorative brand/shade or graft/implant lot numbers, prescriptions, and post-op care.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت امضا، قفل یادداشت و الحاقیه تاریخ‌دار', en: '7. Note Sign-Off Quality Control & Dated Addendum Protocol' },
        body: {
          fa: 'یادداشت باید توسط درمانگر اجراکننده در همان روز امضا یا قفل شود. اگر نکته یا اصلاحی پس از قفل کردن شناسایی گردید، منحصراً در قالب الحاقیه جدید (Addendum) با ذکر تاریخ و ساعت واقعی درج و علت اصلاح اضافه می‌شود.',
          en: 'Sign and lock encounter notes the same day. Any omitted detail discovered after locking must be entered strictly as a new signed, dated, time-stamped addendum referencing the original note rather than modifying past text.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول پرونده‌نویسی و حذف اطلاعات کلیدی', en: '8. Common Charting Omissions & Ambiguities' },
        body: {
          fa: 'جا انداختن دوز میلی‌گرمی بی‌حسی، ننوشتن نام سیستم شماره‌گذاری دندان، عدم ثبت گفتگوی ریسک‌های درمان (مثل احتمال نیاز به روت‌کانال در پوسیدگی عمیق)، یا تاخیر چندروزه در تکمیل پرونده که دقت جزئیات را از بین می‌برد از خطاهای پرریسک هستند.',
          en: 'High-risk charting omissions include writing only "1 carpule" without mg/vasoconstrictor, omitting tooth notation system, failing to chart pre-op risk warnings (e.g., deep caries pulp exposure risk), or batching notes days later from memory.',
        },
        sourceIds: ['malamed-anesthesia', 'little-falace'],
      },
      {
        id: 'gen-doc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. اصلاح اشتباهات املایی، پرونده اشتباه یا فراموشی جزئیات', en: '9. Correcting Misfiled Entries or Post-Signoff Omissions' },
        body: {
          fa: 'اگر یادداشتی به اشتباه در پرونده بیمار دیگری ثبت شد، مطابق رویه ممیزی EHR کلینیک فوراً به عنوان «ثبت اشتباه پرونده‌ای» علامت‌گذاری و قفل شده (بدون حذف ردپا در پرونده کاغذی، یک خط تکی با امضا و تاریخ) و به پرونده صحیح منتقل گردد.',
          en: 'If an entry is written into the wrong patient chart, follow clinic EHR audit policy—flag/annotate as "entered in error" with single-line dated correction (or system audit addendum) without obliterating audit history, then re-enter accurately in the correct chart.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. مستندسازی عوارض حین کار، ارجاعات و رد درمان (Informed Refusal)', en: '10. Documenting Complications, Referrals & Informed Refusal' },
        body: {
          fa: 'در رخدادهایی چون شکست فایل اندو، پرفوریشن، اکستروژن محلول، پارستزی یا امتناع بیمار از درمان یا رادیوگرافی ضروری (Informed Refusal)، شرح عینی حادثه، اطلاع‌رسانی صادقانه به بیمار، اقدامات اصلاحی یا ارجاع و امضای رد آگاهانه باید دقیق و بدون پیش‌داوری ثبت شود.',
          en: 'For intraoperative events (separated instrument, perforation, paresthesia) or patient refusal of recommended diagnostics/care (Informed Refusal), chart objective facts, transparent patient disclosure, corrective actions or specialist referrals, and signed refusal documentation without bias.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-doc-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. آرشیو یکپارچه گرافی، رضایت‌نامه و گزارش کنترل عفونت', en: '11. Linking Radiographs, Consent Forms & Lot Traceability' },
        body: {
          fa: 'اطمینان حاصل کنید هر ویزیت به فایل رادیوگرافی تاریخ‌دار، فرم رضایت‌نامه یا رد درمان امضاشده، برگه مشاوره پزشکی و شناسه استیکر لات تجهیزات استریل/ایمپلنت در سیستم پرونده متصل و قابل بازیابی باشد.',
          en: 'Verify every clinical encounter links cleanly to dated radiographic interpretations, signed consent or refusal documents, physician clearance letters, and traceable graft/implant/sterilization load records.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'little-falace'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-doc-p1',
        text: { fa: 'تطبیق دو شناسه هویتی بیمار (نام کامل + تاریخ تولد/کد ملی) و ورود با حساب کاربری شخصی درمانگر پیش از ثبت', en: 'Verify dual patient identifiers and active authenticated clinician session before charting' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-doc-p2',
        text: { fa: 'تایید یکپارچگی نظام شماره‌گذاری دندان (FDI) و آماده بودن فیلدهای اجباری SOAP در فرم جلسه', en: 'Confirm unambiguous FDI tooth notation convention and required SOAP template fields' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'gen-doc-p3',
        text: { fa: 'بازبینی رضایت‌نامه یا برگه رد درمان و تایید به‌روزرسانی شرح حال پزشکی پیش از شروع پروسیجر', en: 'Confirm updated health history sign-off and signed procedure consent prior to intervention' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-doc-s1',
        text: { fa: 'ثبت همزمان یا بلافاصله پس از ویزیت در قالب SOAP همراه دوز میلی‌گرمی بی‌حسی، منقبض‌کننده عروق، شماره دندان FDI و مواد', en: 'Complete contemporaneous SOAP note logging anesthetic mg, vasoconstrictor ratio, FDI tooth ID, and restorative materials' },
        sourceRef: 'malamed-anesthesia',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-doc-s2',
        text: { fa: 'ثبت عینی گفتگوی PARQ، گزینه‌های جایگزین، ریسک‌های شرح‌داده‌شده، رد درمان (در صورت وجود) و توصیه‌های ترخیص', en: 'Document PARQ discussion, alternatives, disclosed material risks, any informed refusal, and discharge instructions' },
        sourceRef: 'little-falace',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-doc-s3',
        text: { fa: 'ثبت تاریخ، امضا و قفل یادداشت روز و ثبت هرگونه تکمیل بعدی صرفاً به عنوان الحاقیه تاریخ‌دار بدون دستکاری متن قبلی', en: 'Sign/lock daily note and record any post-signoff addition exclusively as a dated addendum without altering original text' },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-doc-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار و تایید اندیکاسیون', en: 'Section 1: Patient Assessment & Indication' },
        items: [
          {
            id: 'gen-doc-p1',
            text: { fa: 'تطبیق دو شناسه هویتی بیمار (نام کامل + تاریخ تولد/کد ملی) و ورود با حساب کاربری شخصی درمانگر پیش از ثبت', en: 'Verify dual patient identifiers and active authenticated clinician session before charting' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-doc-p3',
            text: { fa: 'بازبینی رضایت‌نامه یا برگه رد درمان و تایید به‌روزرسانی شرح حال پزشکی پیش از شروع پروسیجر', en: 'Confirm updated health history sign-off and signed procedure consent prior to intervention' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-doc-sec-2',
        title: { fa: 'بخش ۲: ابزار، مواد و آماده‌سازی تجهیزات', en: 'Section 2: Armamentarium & Equipment Setup' },
        items: [
          {
            id: 'gen-doc-p2',
            text: { fa: 'تایید یکپارچگی نظام شماره‌گذاری دندان (FDI) و آماده بودن فیلدهای اجباری SOAP در فرم جلسه', en: 'Confirm unambiguous FDI tooth notation convention and required SOAP template fields' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-doc-sec-3',
        title: { fa: 'بخش ۳: مراحل اجرایی و کنترل کیفی حین کار', en: 'Section 3: Procedural Workflow & Intra-op QC' },
        items: [
          {
            id: 'gen-doc-s1',
            text: { fa: 'ثبت همزمان یا بلافاصله پس از ویزیت در قالب SOAP همراه دوز میلی‌گرمی بی‌حسی، منقبض‌کننده عروق، شماره دندان FDI و مواد', en: 'Complete contemporaneous SOAP note logging anesthetic mg, vasoconstrictor ratio, FDI tooth ID, and restorative materials' },
            sourceRef: 'malamed-anesthesia',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-doc-s2',
            text: { fa: 'ثبت عینی گفتگوی PARQ، گزینه‌های جایگزین، ریسک‌های شرح‌داده‌شده، رد درمان (در صورت وجود) و توصیه‌های ترخیص', en: 'Document PARQ discussion, alternatives, disclosed material risks, any informed refusal, and discharge instructions' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-doc-c1',
            text: { fa: 'ثبت شماره لات پیوند، غشاء، ایمپلنت، نسخه‌های تجویزی و پیگیری تماس‌های تلفنی یا عوارض حین درمان', en: 'Log graft/implant lot numbers, prescriptions issued, telephone consultations, and any intraoperative complications' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'gen-doc-sec-4',
        title: { fa: 'بخش ۴: کنترل نهایی، ایمنی و مستندسازی', en: 'Section 4: Final Verification, Safety & Documentation' },
        items: [
          {
            id: 'gen-doc-s3',
            text: { fa: 'ثبت تاریخ، امضا و قفل یادداشت روز و ثبت هرگونه تکمیل بعدی صرفاً به عنوان الحاقیه تاریخ‌دار بدون دستکاری متن قبلی', en: 'Sign/lock daily note and record any post-signoff addition exclusively as a dated addendum without altering original text' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-doc-c2',
            text: { fa: 'قفل کردن صفحه نمایش هنگام ترک اتاق و حفظ محرمانگی سوابق بالینی و تصاویر بیمار', en: 'Lock workstation screen when stepping away and safeguard clinical chart and image confidentiality' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'gen-doc-c3',
            text: { fa: 'اتصال و بررسی خوانایی فایل رادیوگرافی تاریخ‌دار، رضایت‌نامه و نامه ارجاع در پرونده الکترونیک', en: 'Verify linked dated radiographs, signed consent/refusal scans, and referral letters are retrievable in chart' },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'قفل کردن/امضای دیجیتال یادداشت روز و درج الحاقیه مجزا با تاریخ و امضا در صورت نیاز به تکمیل بعدی (بدون حذف سابقه قبلی)', en: 'Sign/lock daily note and record any subsequent correction as a signed, dated addendum without altering original text' },
    ],
    troubleshooting: [
      { fa: 'فراموشی ثبت جزئیات مهم پس از قفل کردن پرونده: ثبت الحاقیه (Addendum) با ذکر تاریخ و ساعت واقعی درج و علت اصلاح.', en: 'Omission noticed after chart sign-off: create a dated, time-stamped addendum rather than editing historical clinical notes.' },
    ],
    documentation: [
      { fa: 'تکمیل امضای دیجیتال/کتبی پزشک، شماره دندان FDI، دوز میلی‌گرمی بی‌حسی، مواد و نسخه‌های تجویزی', en: 'Verify clinician sign-off, FDI tooth numbers, anesthetic mg delivered, restorative lots, and prescribed medications' },
    ],
    safetyNotes: [
      {
        fa: 'یادداشت بالینی را هم‌زمان یا بلافاصله پس از اتمام جلسه ثبت کنید و هرگونه اصلاح بعدی را بدون حذف متن قبلی (با امضا و تاریخ) اضافه نمایید.',
        en: 'Complete clinical notes promptly after treatment and sign/date any addenda without altering original entries.',
      },
    ],
    commonMistakes: [
      {
        fa: 'نوشتن عبارت مبهم یا جا انداختن ثبت دوز میلی‌گرمی بی‌حسی، شماره دندان، علت تعویق درمان یا ریسک‌های توضیح‌داده‌شده به بیمار.',
        en: 'Omitting exact anesthetic dosage, tooth notation system, or informed-refusal discussions.',
      },
    ],
    sourceIds: ['malamed-anesthesia', 'little-falace', 'local-clinic-protocol-unverified'],
    tags: ['documentation', 'soap', 'charting', 'informed refusal', 'مستندسازی بالینی'],
  }),

  // =========================================================================
  // 4. general-medical-emergency (emergency) — ZERO hardcoded 0.3 mg epinephrine!
  // =========================================================================
  buildGuide({
    id: 'general-medical-emergency',
    specialtyId: 'general',
    subcategoryId: 'gen-treatment-prep',
    guideType: 'emergency',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی درمان و پروتکل اورژانس‌های پزشکی در مطب',
      en: 'Treatment Preparation & Chairside Medical Emergency Triage',
    },
    englishTerminology: 'Syncope, Hypoglycemia, Chest Pain & Anaphylaxis Response',
    description: {
      fa: 'الگوریتم اقدام سریع و هماهنگی تیمی در بحران‌های پزشکی کنار یونیت (سنکوپ وازوواگال، آنافیلاکسی حاد، هیپوگلیسمی، درد قفسه سینه و دیسترس تنفسی) همراه آمادگی کیت اورژانس و ارجاع دوزهای دارویی احیا به پروتکل رسمی BLS/ACLS و کارت دوز کلینیک.',
      en: 'Rapid team response algorithm for chairside medical emergencies (vasovagal syncope, acute anaphylaxis, hypoglycemia, acute chest pain, airway distress) and emergency kit readiness, deferring exact rescue drug doses strictly to official BLS/ACLS guidelines and the clinic emergency dosing card.',
    },
    summary: {
      fa: 'در تمام فوریت‌های پزشکی کنار یونیت گام صفر توقف فوری درمان دندانپزشکی و تخلیه دهان، پوزیشن‌دهی متناسب با سطح هوشیاری/تنفس، ارزیابی P-C-A-B-D و اکسیژن‌رسانی به موقع است؛ دوز وزنی دقیق داروهای احیا باید مطابق کارت دوز مصوب کیت اورژانس و دستورالعمل رسمی BLS/ACLS اجرا شود.',
      en: 'Every chairside medical emergency starts with halting the dental procedure, clearing the oral cavity, positioning by consciousness and breathing status, P-C-A-B-D triage, and activating EMS; weight-tiered resuscitation drug doses must follow current official BLS/ACLS guidelines and the clinic emergency dosing card.',
    },
    purpose: {
      fa: 'تضمین آمادگی تیم درمان برای توقف فوری کار، حفظ راه هوایی، تثبیت علائم حیاتی و فراخوان به‌موقع اورژانس پیش‌بیمارستانی.',
      en: 'Ensure coordinated team preparedness to halt care immediately, protect the airway, stabilize vital signs, and activate EMS promptly.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 15,
    icon: 'Stethoscope',
    indications: [
      { fa: 'بروز هرگونه علامت سیستمیک حاد کنار یونیت شامل سنکوپ، افت قند خون، واکنش آنافیلاکتیک حاد، درد قفسه سینه، حمله آسم یا ایست قلبی-تنفسی', en: 'Any acute systemic chairside event including vasovagal syncope, hypoglycemia, anaphylaxis, acute chest pain, bronchospasm, or cardiopulmonary arrest' },
    ],
    contraindications: [
      { fa: 'تجویز خوراکی مایعات، آب قند یا ژل گلوکز در بیمار نیمه‌هوشیار یا بیهوش به دلیل خطر شدید آسپیراسیون و انسداد راه هوایی اکیداً ممنوع است', en: 'Oral liquids or glucose gel are strictly contraindicated in patients with altered consciousness or absent gag reflex due to aspiration hazard' },
      { fa: 'اتکا به آنتی‌هیستامین خوراکی یا تزریقی به جای اپی‌نفرین عضلانی به عنوان خط اول آنافیلاکسی حاد ممنوع است', en: 'Never substitute antihistamines for immediate IM epinephrine as first-line therapy in acute anaphylaxis' },
    ],
    patientFactors: [
      { fa: 'در بیماران با سابقه آسم، آنژین صدری، دیابت یا آلرژی شدید، استقرار داروهای نجات شخصی بیمار (اسپری، نیتروگلیسیرین یا اتوانژکتور شخصی) روی میز کنار یونیت ضروری است', en: 'Keep personal rescue inhalers, nitroglycerin, or personal auto-injectors accessible chairside during treatment of asthmatic, cardiac, diabetic, or severe-allergy patients' },
      { fa: 'در بیماران باردار در سه‌ماهه سوم، هنگام خواباندن سوپاین از تیلت خفیف به پهلوی چپ برای جلوگیری از فشار به ورید اجوف تحتانی (Supine hypotensive syndrome) استفاده شود', en: 'In third-trimester pregnancy, apply left lateral tilt when placing the patient supine to avoid aortocaval compression' },
    ],
    requiredInstruments: [
      { fa: 'پالس اکسیمتر و فشارسنج دیجیتال بازویی با سایز کاف بزرگسال و کودک', en: 'Pulse oximeter & automated upper-arm BP cuff (adult/pediatric sizing)' },
      { fa: 'کپسول اکسیژن پر با گیج فشار (>۱۰۰۰ PSI)، ماسک غیربازدمی و آمبوبگ (BVM) بزرگسال/کودک', en: 'Full oxygen cylinder with pressure gauge (>1000 PSI), non-rebreather mask & adult/pediatric BVM' },
      { fa: 'دفیبریلاتور خودکار (AED) با پدهای تاریخ‌دار و ساکشن جراحی پرقدرت آماده', en: 'Automated External Defibrillator (AED) with unexpired pads & active high-volume surgical suction' },
    ],
    materials: [
      { fa: 'اپی‌نفرین ۱:۱۰۰۰ (اتوانژکتور یا آمپول متناسب با کارت دوز وزنی کیت اورژانس مصوب کلینیک و استاندارد BLS/ACLS)', en: 'Epinephrine 1:1000 IM (auto-injector or ampule per approved clinic emergency kit dosing card and BLS/ACLS guidelines)' },
      { fa: 'ژل گلوکز خوراکی (صرفاً در بیمار کاملاً هوشیار)، دیفن‌هیدرامین، اسپری سالبوتامول، آسپرین جویدنی و نیتروگلیسیرین زیرزبانی', en: 'Oral glucose gel (alert swallow intact only), diphenhydramine, albuterol inhaler, chewable aspirin & sublingual nitroglycerin' },
    ],
    equipmentPreparation: [
      { fa: 'چک ماهانه انقضای تمام داروهای کیت اورژانس، فشار کپسول اکسیژن، آمادگی باتری/پد AED و تعیین نقش‌های تیمی (رهبر، راه هوایی، دارو/تایمر، تماس ۱۱۵/EMS)', en: 'Audit emergency kit expirations, O2 tank pressure, AED battery/pads, and pre-assigned team emergency roles (leader, airway, timer/drugs, EMS caller)' },
    ],
    contentSections: [
      {
        id: 'gen-em-sec-overview',
        domain: 'overview',
        title: { fa: '۱. رویکرد سیستماتیک P-C-A-B-D در تمام فوریت‌های پزشکی', en: '1. Universal P-C-A-B-D Emergency Stabilization Framework' },
        body: {
          fa: 'بر اساس مدل استاندارد مالامد (Malamed)، تمام بحران‌های پزشکی کنار یونیت یک گام آغازین مشترک دارند: توقف فوری کار دندانپزشکی، تخلیه کامل دهان از گاز و ابزار، پوزیشن‌دهی متناسب با سطح هوشیاری و تنفس (P: Position)، سپس ارزیابی پیوسته گردش خون، راه هوایی و تنفس (C-A-B) و اجرای درمان قطعی (D: Definitive care) یا فراخوان ۱۱۵/EMS.',
          en: 'Following Malamed’s universal emergency sequence, every chairside medical crisis starts identically: halt the dental procedure immediately, clear all gauze/instruments from the mouth, Position (P) according to consciousness and dyspnea, execute Circulation-Airway-Breathing (C-A-B) checks, and initiate Definitive care (D) plus EMS activation.',
        },
        sourceIds: ['malamed-emergencies', 'little-falace'],
      },
      {
        id: 'gen-em-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مداخلات کلیدی در بحران‌های شایع: سنکوپ، افت قند، آنافیلاکسی و درد قفسه سینه', en: '2. Targeted Actions: Syncope, Hypoglycemia, Chest Pain & Anaphylaxis' },
        body: {
          fa: 'در سنکوپ وازوواگال: پوزیشن سوپاین با بالا آوردن ملایم پاها و اکسیژن؛ در هیپوگلیسمی هوشیار: قند/ژل خوراکی اما در افت هوشیاری ممنوعیت خوراکی و EMS؛ در آنافیلاکسی (تورم راه هوایی/ویزینگ/افت فشار): تزریق فوری عضلانی اپی‌نفرین در قدام-خارج ران (Vastus lateralis) و تماس فوری با ۱۱۵/EMS مطابق پروتکل وزنی مصوب BLS/ACLS و کارت دوز کیت کلینیک.',
          en: 'Vasovagal syncope: supine with slight leg elevation and oxygen. Hypoglycemia: oral glucose only when fully alert with intact swallow; keep NPO and call EMS if altered. Anaphylaxis (airway edema/wheezing/hypotension): immediate IM epinephrine into anterolateral thigh and EMS dispatch using weight-tiered dosing per current official BLS/ACLS guidelines and the clinic emergency dosing card.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-em-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت‌های بحرانی و پرهیز از دوزهای تجربی حافظه‌محور', en: '3. Critical Contraindications & Avoiding Memory-Based Dosing' },
        body: {
          fa: 'هرگز به بیمار نیمه‌هوشیار یا فاقد رفلاکس بلع، نوشیدنی یا ژل خوراکی ندهید. در آنافیلاکسی شدید، آنتی‌هیستامین جایگزین اپی‌نفرین نیست و در آسم حاد، مخدر یا آرام‌بخش تجویز نمی‌شود. همچنین دوز دقیق میلی‌گرمی یا زمان تکرار داروهای احیا نباید بر پایه حدس حفظی باشد و باید مستقیماً از کارت دوز تاییدشده کیت اورژانس و راهنمای رسمی BLS/ACLS قرائت شود.',
          en: 'Never force oral glucose or fluids into a drowsy or unconscious patient. Never delay IM epinephrine with antihistamines alone in anaphylaxis, and never rely on unverified memory for emergency drug mg doses—always confirm exact weight-tiered adult/pediatric dosing and repeat intervals directly from current BLS/ACLS references and the clinic emergency dosing card.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-em-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. شناسایی سریع علائم هشدار و عوامل مستعدکننده بیمار', en: '4. Rapid Red-Flag Triage & Patient Risk Factors' },
        body: {
          fa: 'از علائم هشدار اولیه شامل تعریق سرد، رنگ‌پریدگی، سرگیجه (پیش‌درآمد سنکوپ)، کهیر و خشونت صدا یا تنگی نفس (آنافیلاکسی)، تعریق و لرزش در بیمار دیابتی ناشتا (هیپوگلیسمی) و درد فشاری قفسه سینه منتشر به فک یا بازو غافل نشوید.',
          en: 'Recognize prodromal red flags early: diaphoresis, pallor, and lightheadedness (presyncope); urticaria, hoarseness, or stridor/wheezing (anaphylaxis); tremors and confusion in fasting diabetics (hypoglycemia); and substernal chest pressure radiating to the jaw or left arm (ACS).',
        },
        sourceIds: ['malamed-emergencies', 'little-falace'],
      },
      {
        id: 'gen-em-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آمادگی کیت اورژانس، اکسیژن، AED و تمرین تیمی (Mock Drills)', en: '5. Emergency Kit Readiness, Oxygen, AED & Team Mock Drills' },
        body: {
          fa: 'کیت اورژانس باید در محل شناخته‌شده، بدون قفل غیرضروری و قابل انتقال سریع کنار یونیت نگهداری شود و هر ماه تاریخ انقضای داروها (اپی‌نفرین، نیتروگلیسیرین، سالبوتامول، آسپرین)، فشار کپسول اکسیژن (>۱۰۰۰ PSI) و وضعیت باتری/الکترودهای AED بازرسی گردد.',
          en: 'Store the portable emergency kit unlocked in a centrally accessible zone, inspect drug expirations (epinephrine, nitroglycerin, albuterol, aspirin), verify O2 tank pressure (>1000 PSI) and AED battery/pads monthly, and run periodic team mock drills.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-em-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی هماهنگ تیم هنگام وقوع بحران پزشکی', en: '6. Coordinated Team Emergency Stabilization Sequence' },
        body: {
          fa: '۱) توقف درمان، خروج رابردم/گاز/ابزار؛ ۲) تنظیم صندلی (سوپاین با پای کمی بالا برای سنکوپ/افت فشار؛ نیمه‌نشسته برای دیسترس تنفسی/درد قلبی)؛ ۳) فراخوان کیت اورژانس و اکسیژن، ارزیابی هوشیاری و تنفس؛ ۴) اجرای مداخله اختصاصی (مثل IM اپی‌نفرین طبق کارت دوز وزنی BLS/ACLS در آنافیلاکسی) و تماس با ۱۱۵/EMS در هر خطر راه هوایی، قلبی یا کاهش هوشیاری؛ ۵) شروع CPR/AED فوری در نبود نبض و تنفس.',
          en: '1) Halt procedure and clear oral cavity; 2) position chair (supine/elevated legs for syncope/hypotension; semi-upright for dyspnea/chest pain); 3) summon kit/O2 and assess responsiveness/breathing; 4) execute definitive care (e.g., IM epinephrine per weight-tiered BLS/ACLS clinic dosing card in anaphylaxis) and call EMS immediately for airway, cardiac, or persistent neurologic compromise; 5) initiate CPR/AED immediately if unresponsive without normal breathing/pulse.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-em-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. پایش پیاپی علائم حیاتی تا پایداری یا تحویل به EMS', en: '7. Continuous Vital-Sign Monitoring & EMS Handoff QC' },
        body: {
          fa: 'پس از هر اقدام اولیه، فشار خون، نبض، ریت تنفس و اشباع اکسیژن (SpO2) به‌طور منظم پایش و با ساعت دقیق ثبت می‌شوند؛ حتی در سنکوپ بهبودیافته، بیمار نباید تا بازگشت کامل هوشیاری و علائم پایدار با رانندگی شخصی مرخص شود و خلاصه مکتوب وقایع به تیم ۱۱۵ تحویل می‌گردد.',
          en: 'Track serial BP, pulse, respiratory rate, and SpO2 with exact timestamps until resolution or EMS transfer. Never allow a recovering syncope patient to drive themselves prematurely, and deliver a concise written/verbal timeline handoff to arriving EMS paramedics.',
        },
        sourceIds: ['malamed-emergencies'],
      },
      {
        id: 'gen-em-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای خطرناک در مدیریت اورژانس مطب', en: '8. Critical Errors in Chairside Emergency Management' },
        body: {
          fa: 'خواباندن کامل به پشت بیمار دچار تنگی نفس شدید یا ادم ریوی، نشاندن عمودی بیمار دچار سنکوپ یا افت فشار (که ایسکمی مغزی را تشدید می‌کند)، تاخیر در تزریق IM اپی‌نفرین در آنافیلاکسی و تجویز اشتباه مایع خوراکی به بیمار نیمه‌بیهوش از خطاهای پرخطر هستند.',
          en: 'Dangerous pitfalls include forcing a severely dyspneic patient flat supine, keeping a hypotensive/syncopal patient upright, delaying IM epinephrine in anaphylaxis, and feeding oral sugar to an obtunded patient.',
        },
        sourceIds: ['malamed-emergencies'],
      },
      {
        id: 'gen-em-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عدم پاسخ به دوز اول، تداوم افت فشار یا ایست تنفسی', en: '9. Troubleshooting Non-Response, Recurrent Bronchospasm or Arrest' },
        body: {
          fa: 'اگر علائم آنافیلاکسی یا افت فشار پس از دوز اولیه پایدار ماند، ضمن تایید اعزام فوری اورژانس (۱۱۵) و حفظ اکسیژن‌رسانی با جریان بالا، زمان‌بندی دوز تکرار اپی‌نفرین طبق دستورالعمل رسمی BLS/ACLS و کارت دوز مصوب کلینیک آماده می‌شود و در صورت توقف تنفس، تهویه با آمبوبگ (BVM) آغاز می‌گردد.',
          en: 'If anaphylaxis or bronchospasm persists after initial dosing, reconfirm active EMS dispatch, sustain high-flow O2 or BVM ventilation if apneic, and follow current official BLS/ACLS and clinic emergency dosing card timing for repeat epinephrine administration.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'gen-em-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. هشدارهای ایمنی قطعی (آسپیراسیون، آنافیلاکسی و سمیت بی‌حسی)', en: '10. Definitive Safety Alerts (Aspiration, Anaphylaxis & LAST Cross-Link)' },
        body: {
          fa: 'تغییر وضعیت ناگهانی پس از تزریق بی‌حسی (طعم فلزی، وزوز گوش، تشنج یا ایست قلبی) می‌تواند نشانه مسمومیت سیستمیک بی‌حس‌کننده موضعی (LAST) باشد که نیازمند فعال‌سازی فوری ۱۱۵، حفاظت راه هوایی و پروتکل امولسیون لیپیدی بیمارستانی است. هرگز کارپول یا ابزار رهاشده را هنگام تشنج داخل دهان نگذارید.',
          en: 'Sudden metallic taste, tinnitus, seizures, or cardiovascular collapse shortly after local anesthesia may signify Local Anesthetic Systemic Toxicity (LAST), demanding immediate EMS activation and airway protection. Never force hard objects between teeth during tonic-clonic seizures.',
        },
        sourceIds: ['malamed-emergencies', 'little-falace'],
      },
      {
        id: 'gen-em-sec-doc',
        domain: 'documentation',
        title: { fa: '۱۱. ثبت گزارش کامل واقعه اورژانسی و ممیزی کیت', en: '11. Detailed Emergency Event Log & Kit Replenishment Audit' },
        body: {
          fa: 'ثبت گزارش دقیق شامل ساعت شروع، علائم مشاهده‌شده، وضعیت هوشیاری، مقادیر سریالی علائم حیاتی، نام، دوز، مسیر و ساعت تجویز هر دارو، زمان تماس و رسیدن ۱۱۵/EMS، تحویل بیمار و جایگزینی فوری اقلام مصرف‌شده کیت اورژانس الزامی است.',
          en: 'Complete an emergency incident log capturing exact symptom onset time, level of consciousness, serial vital signs, drug names/doses/routes/timestamps, EMS dispatch and arrival times, disposition, and immediate restocking of used emergency kit supplies.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'gen-em-p1',
        text: { fa: 'کنترل دوره‌ای کیت اورژانس (انقضای داروها، کارت دوز وزنی BLS/ACLS، فشار اکسیژن >۱۰۰۰ PSI و سلامت پد/باتری AED)', en: 'Verify emergency kit readiness (unexpired drugs, BLS/ACLS weight-tiered dosing card, O2 >1000 PSI, and functional AED)' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-em-p2',
        text: { fa: 'توقف فوری درمان دندانپزشکی و تخلیه کامل دهان از هرگونه گاز، رابردم یا ابزار هنگام بروز علائم هشدار حاد', en: 'Halt dental treatment immediately and clear oral cavity of all gauze, rubber dam, or loose instruments at first emergency sign' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-em-p3',
        text: { fa: 'فراخوان کمک تیمی داخل مطب، آوردن کیت اورژانس/اکسیژن/AED کنار یونیت و آماده‌باش تماس با ۱۱۵/EMS', en: 'Summon in-office team support, bring emergency kit/O2/AED chairside, and prepare immediate EMS dispatch' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'gen-em-s1',
        text: { fa: 'پوزیشن‌دهی متناسب (سوپاین با پای بالا در سنکوپ؛ نیمه‌نشسته در دیسترس تنفسی/درد قلبی) و ارزیابی P-C-A-B-D با ثبت علائم حیاتی', en: 'Position appropriately (supine/legs raised for syncope; semi-upright for dyspnea/chest pain), assess P-C-A-B-D, and log serial vitals' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-em-s2',
        text: { fa: 'در آنافیلاکسی: تزریق فوری IM اپی‌نفرین در عضله قدامی-جانبی ران طبق دوز وزنی رسمی BLS/ACLS و کارت دوز کیت کلینیک و تماس با ۱۱۵/EMS', en: 'For anaphylaxis: inject immediate IM epinephrine in anterolateral thigh strictly per weight-tiered BLS/ACLS clinic dosing card and call EMS' },
        warning: {
          fa: 'هرگز از آنتی‌هیستامین به تنهایی به عنوان درمان خط اول آنافیلاکسی استفاده نکنید و دوزهای عددی را بدون تطبیق کارت دوز وزنی کلینیک تزریق ننمایید.',
          en: 'Never substitute antihistamines for IM epinephrine in acute anaphylaxis, and confirm weight-tiered mg dosing directly against the clinic emergency dosing card.',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'gen-em-s3',
        text: { fa: 'در هیپوگلیسمی: خوراکی فقط در هوشیاری کامل و بلع سالم؛ در کاهش هوشیاری NPO، حفاظت راه هوایی، اکسیژن و انتقال فوری ۱۱۵/EMS', en: 'For hypoglycemia: oral glucose ONLY if fully alert with intact swallow; if altered consciousness, keep NPO, protect airway, deliver O2, and call EMS' },
        sourceRef: 'malamed-emergencies',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    checklistSections: [
      {
        id: 'gen-em-sec-1',
        title: { fa: 'بخش ۱: ارزیابی فوری، توقف کار و آماده‌سازی کیت', en: 'Section 1: Immediate Triage, Stoppage & Kit Readiness' },
        items: [
          {
            id: 'gen-em-p1',
            text: { fa: 'کنترل دوره‌ای کیت اورژانس (انقضای داروها، کارت دوز وزنی BLS/ACLS، فشار اکسیژن >۱۰۰۰ PSI و سلامت پد/باتری AED)', en: 'Verify emergency kit readiness (unexpired drugs, BLS/ACLS weight-tiered dosing card, O2 >1000 PSI, and functional AED)' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-p2',
            text: { fa: 'توقف فوری درمان دندانپزشکی و تخلیه کامل دهان از هرگونه گاز، رابردم یا ابزار هنگام بروز علائم هشدار حاد', en: 'Halt dental treatment immediately and clear oral cavity of all gauze, rubber dam, or loose instruments at first emergency sign' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-p3',
            text: { fa: 'فراخوان کمک تیمی داخل مطب، آوردن کیت اورژانس/اکسیژن/AED کنار یونیت و آماده‌باش تماس با ۱۱۵/EMS', en: 'Summon in-office team support, bring emergency kit/O2/AED chairside, and prepare immediate EMS dispatch' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-em-sec-2',
        title: { fa: 'بخش ۲: تثبیت راه هوایی و اقدامات اختصاصی بحران', en: 'Section 2: Positioning, Airway Stabilization & Specific Interventions' },
        items: [
          {
            id: 'gen-em-s1',
            text: { fa: 'پوزیشن‌دهی متناسب (سوپاین با پای بالا در سنکوپ؛ نیمه‌نشسته در دیسترس تنفسی/درد قلبی) و ارزیابی P-C-A-B-D با ثبت علائم حیاتی', en: 'Position appropriately (supine/legs raised for syncope; semi-upright for dyspnea/chest pain), assess P-C-A-B-D, and log serial vitals' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-s2',
            text: { fa: 'در آنافیلاکسی: تزریق فوری IM اپی‌نفرین در عضله قدامی-جانبی ران طبق دوز وزنی رسمی BLS/ACLS و کارت دوز کیت کلینیک و تماس با ۱۱۵/EMS', en: 'For anaphylaxis: inject immediate IM epinephrine in anterolateral thigh strictly per weight-tiered BLS/ACLS clinic dosing card and call EMS' },
            warning: {
              fa: 'هرگز از آنتی‌هیستامین به تنهایی به عنوان درمان خط اول آنافیلاکسی استفاده نکنید و دوزهای عددی را بدون تطبیق کارت دوز وزنی کلینیک تزریق ننمایید.',
              en: 'Never substitute antihistamines for IM epinephrine in acute anaphylaxis, and confirm weight-tiered mg dosing directly against the clinic emergency dosing card.',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-s3',
            text: { fa: 'در هیپوگلیسمی: خوراکی فقط در هوشیاری کامل و بلع سالم؛ در کاهش هوشیاری NPO، حفاظت راه هوایی، اکسیژن و انتقال فوری ۱۱۵/EMS', en: 'For hypoglycemia: oral glucose ONLY if fully alert with intact swallow; if altered consciousness, keep NPO, protect airway, deliver O2, and call EMS' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'gen-em-sec-3',
        title: { fa: 'بخش ۳: پایش پیوسته، تحویل EMS و ثبت گزارش واقعه', en: 'Section 3: Serial Monitoring, EMS Handoff & Incident Log' },
        items: [
          {
            id: 'gen-em-c1',
            text: { fa: 'در نبود تنفس یا نبض طبیعی: شروع فوری CPR با کیفیت بالا و اتصال AED طبق پروتکل رسمی BLS/ACLS', en: 'If unresponsive without normal breathing/pulse: start high-quality CPR immediately and apply AED per official BLS/ACLS guidelines' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-c2',
            text: { fa: 'پایش پیوسته علائم حیاتی، اکسیژن و آماده‌سازی خلاصه دقیق زمان‌ها و داروهای تزریقی برای تحویل به تیم اورژانس ۱۱۵', en: 'Monitor serial vitals and oxygen continuously and prepare concise timeline/drug summary for arriving EMS paramedics' },
            sourceRef: 'malamed-emergencies',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'gen-em-c3',
            text: { fa: 'تکمیل گزارش مکتوب واقعه اورژانسی در پرونده و جایگزینی فوری اقلام مصرف‌شده کیت اورژانس پیش از پذیرش بعدی', en: 'File complete emergency incident report in chart and immediately replenish used kit medications/supplies before next patient' },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'تکمیل گزارش واقعه اورژانسی شامل زمان شروع، علائم، دوز و ساعت تجویز داروها و تحویل خلاصه به تیم اورژانس/بیمارستان', en: 'Complete detailed emergency event log (timestamps, vitals, medications given) for EMS handoff and clinic audit' },
    ],
    troubleshooting: [
      { fa: 'عدم بهبود تنگی نفس یا افت فشار پس از دوز اول در آنافیلاکسی: تماس فوری مجدد با اورژانس، حفظ اکسیژن ۱۰۰٪ و آماده‌سازی دوز دوم مطابق پروتکل رسمی BLS/ACLS و کارت دوز کلینیک.', en: 'Persistent bronchospasm or hypotension: confirm EMS dispatch, sustain high-flow O2/airway maneuvers, and prepare repeat rescue dose per official BLS/ACLS and clinic dosing card.' },
    ],
    documentation: [
      { fa: 'ثبت گزارش واقعه بحران پزشکی با جزئیات دقیق زمانی، علائم حیاتی، داروهای تزریقی و وضعیت انتقال بیمار', en: 'Complete emergency medical incident log recording exact timestamps, serial vitals, drugs given, and EMS disposition' },
    ],
    safetyNotes: [
      {
        fa: 'در بیمار با کاهش هوشیاری هرگز خوراکی ندهید، در آنافیلاکسی بلافاصله اپی‌نفرین IM طبق کارت دوز وزنی رسمی BLS/ACLS کلینیک تزریق شود و کیت اورژانس ماهانه بازرسی گردد.',
        en: 'Keep obtunded patients NPO, execute immediate weight-tiered IM epinephrine strictly per official BLS/ACLS clinic card in anaphylaxis, and audit the emergency kit monthly.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تاخیر در تزریق عضلانی اپی‌نفرین در آنافیلاکسی شدید، خواباندن به پشت بیمار دچار تنگی نفس حاد یا اتکا به حافظه برای دوز احیا.',
        en: 'Delaying IM epinephrine in acute anaphylaxis, laying severely dyspneic patients flat, or guessing emergency doses from memory.',
      },
    ],
    sourceIds: ['malamed-emergencies', 'little-falace', 'local-clinic-protocol-unverified'],
    tags: ['medical emergency', 'syncope', 'anaphylaxis', 'epinephrine', 'bls', 'اورژانس پزشکی'],
  }),
];
