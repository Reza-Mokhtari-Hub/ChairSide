import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PERIODONTICS_GUIDES_PART1: ClinicalGuide[] = [
  // =========================================================================
  // 1. perio-exam (procedure)
  // =========================================================================
  buildGuide({
    id: 'perio-exam',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-exam',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'معاینه جامع پریودنتال، تشخیص و ارزیابی خطر',
      en: 'Comprehensive Periodontal Examination, Diagnosis & Risk Assessment',
    },
    englishTerminology: 'Comprehensive Periodontal Evaluation, AAP/EFP Staging & Grading',
    summary: {
      fa: 'راهنمای آموزشی ساختاریافته برای معاینه جامع بافت‌های نگهدارنده دندان و ایمپلنت، تمایز غربالگری از تشخیص قطعی، طبقه‌بندی ۲۰۱۷/۲۰۱۸ AAP/EFP (سلامت، ژنژیویت، پریودنتیت Stage/Grade و شرایط پری‌ایمپلنت)، شناسایی آبسه پریودنتال و ضایعات اندو-پریودنتال، ارزیابی عوامل خطرساز سیستمیک و معیارهای ارجاع تخصصی.',
      en: 'Structured educational reference covering periodontal anatomy, screening vs. comprehensive diagnosis, the 2017/2018 AAP/EFP classification (health, gingivitis, Stage I–IV / Grade A–C periodontitis, and peri-implant status), acute abscesses and endo-periodontal lesions, cautious systemic risk assessment, and referral criteria.',
    },
    description: {
      fa: 'ارزیابی بالینی، رادیوگرافیک و سیستمیک بافت‌های لثه، الیاف چسبندگی سوپراکرستال، فورکیشن، لقی دندان و شرایط موکوژنژیوال بر پایه طبقه‌بندی معاصر پریودنتال.',
      en: 'Clinical, radiographic, and systemic periodontal evaluation covering gingiva, supracrestal tissue attachment, furcation grading, tooth mobility, mucogingival phenotype, and contemporary diagnostic taxonomy.',
    },
    purpose: {
      fa: 'تشخیص افتراقی دقیق سلامت پریودنتال، ژنژیویت و پریودنتیت (Stage و Grade)، شناسایی عوامل پلاک‌گیر موضعی و تعدیل‌کننده‌های سیستمیک، و تفکیک مراحل غربالگری، تشخیص، طرح درمان و ارجاع.',
      en: 'Differentiate periodontal health, gingivitis, periodontitis (Staging and Grading), acute/endo-perio lesions, and peri-implant conditions while clearly separating screening, diagnosis, treatment planning, and specialist referral.',
    },
    difficulty: 'basic',
    estimatedMinutes: 25,
    icon: 'HeartPulse',
    indications: [
      {
        fa: 'معاینه پایه تمام بیماران جدید، ارزیابی پیش از درمان‌های ترمیمی، پروتزی، ارتودنسی یا ایمپلنت، و بازبینی جامع در صورت تغییرات سیستمیک یا علائم حاد پریودنتال.',
        en: 'Baseline assessment for all new dental patients, pre-restorative/prosthodontic/orthodontic/implant clearance, and comprehensive re-evaluation when systemic risk or acute periodontal symptoms emerge.',
      },
      {
        fa: 'پیگیری یافته‌های مثبت غربالگری اولیه (نظیر افزایش عمق شیار، خونریزی گسترده، تحلیل لثه، لقی دندان یا چرک) جهت ثبت تشخیص کامل.',
        en: 'Definitive follow-up after positive initial screening (elevated probing depths, widespread bleeding, recession, mobility, or suppuration) to establish full diagnosis.',
      },
    ],
    contraindications: [
      {
        fa: 'کاوش عمیق زیرلثه‌ای بدون پوشش آنتی‌بیوتیک پروفیلاکسی در بیمارانی که مطابق دستورالعمل رسمی AHA (۲۰۲۱) در گروه پرخطر اندوکاردیت عفونی قرار دارند و دستکاری بافت لثه برای آنان اندیکاسیون پروفیلاکسی دارد.',
        en: 'Subgingival probing without verified antibiotic prophylaxis in patients meeting strict AHA (2021) highest-risk infective endocarditis criteria for gingival manipulation.',
      },
      {
        fa: 'اجرای معاینه الکتیو غیرضروری در بیماران با اورژانس پزشکی ناپایدار (مانند بحران فشار خون یا تنگی نفس حاد) یا ارجاع فوری ضایعات نکروزان/آبسه‌های همراه با علائم سیستمیک.',
        en: 'Deferring routine elective evaluation during unstable medical emergencies or acute spreading fascial/systemic infection requiring urgent medical or surgical stabilization.',
      },
    ],
    patientFactors: [
      {
        fa: 'دیابت و قند خون: طبق اجماع IDF/EFP (۲۰۱۸)، پریودنتیت و دیابت رابطه‌ای دوطرفه دارند و هموگلوبین گلیکوزیله (HbA1c) در تعیین Grade بیماری نقش دارد؛ درمان پریودنتال جایگزین مراقبت پزشکی دیابت نیست.',
        en: 'Diabetes & glycemic status: per IDF/EFP (2018) consensus, periodontitis and diabetes exhibit a bidirectional relationship and HbA1c informs Grading; periodontal care complements rather than replaces physician diabetes management.',
      },
      {
        fa: 'مصرف دخانیات (تعداد نخ سیگار در روز، ویپ یا تنباکو) به عنوان تعدیل‌کننده اصلی Grade و پنهان‌کننده بالینی خونریزی لثه به دلیل انقباض عروقی.',
        en: 'Tobacco exposure (cigarettes/day, vaping, smokeless tobacco) as a core Grade modifier that can mask gingival bleeding via peripheral vasoconstriction.',
      },
      {
        fa: 'داروهای مرتبط با بزرگ‌شدگی لثه (فنی‌توئین، مسدودکننده‌های کانال کلسیم مانند نیفدیپین/آملودیپین، سیکلوسپورین)، داروهای ضدانعقاد/ضدپلاکت (ADA 2022) و عوامل مرتبط با ریسک استئونکروز فک.',
        en: 'Medications causing drug-influenced gingival enlargement (phenytoin, calcium-channel blockers, cyclosporine), antithrombotic agents (ADA 2022), and antiresorptive/bone-modifying therapies.',
      },
      {
        fa: 'غربالگری شرایط قلبی پرخطر نیازمند پروفیلاکسی اندوکاردیت (پروتز دریچه‌ای، سابقه اندوکاردیت، برخی نقایص مادرزادی قلب، پیوند قلب با والولوپاتی) بر اساس بیانیه AHA 2021.',
        en: 'Targeted infective endocarditis screening strictly for AHA (2021) highest-risk cardiac categories (prosthetic valves, prior IE, specific congenital heart disease, cardiac transplant valvulopathy).',
      },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی Front-surface، پنس قفل‌دار و اکسپلورر برای ارزیابی پلاک، جرم و لبه‌های ترمیمی', en: 'Front-surface mouth mirror, locking pliers & dental explorer for calculus and restorative overhangs' },
      { fa: 'پروب پریودنتال مدرج UNC-15 (با خط‌کشی واضح ۱ تا ۱۵ میلی‌متر)', en: 'Calibrated UNC-15 periodontal probe (clear 1–15 mm markings)' },
      { fa: 'پروب منحنی فورکیشن نایبرز (Nabers) برای ارزیابی درگیری افقی فورکیشن دندان‌های چندریشه‌ای', en: 'Curved Nabers furcation probe for horizontal furcation assessment on multirooted teeth' },
      { fa: 'دسته دو ابزار صلب (مانند دسته آینه و دسته پروب) برای آزمون لقی دندان', en: 'Two rigid blunt instrument handles for objective tooth mobility grading' },
    ],
    instrumentRefs: ['inst-unc15', 'inst-mirror-pliers'],
    materials: [
      { fa: 'گاز استریل، پنبه‌رول، پوآر هوای تمیز و محلول آشکارساز پلاک در صورت نیاز آموزشی', en: 'Sterile gauze, cotton rolls, clean air syringe & plaque disclosing solution when indicated' },
      { fa: 'چارت تشخیصی پریودنتال و دسترسی به رادیوگرافی‌های بایت‌وینگ و پری‌اپیکال فعلی', en: 'Periodontal diagnostic chart & current bitewing/periapical radiographs' },
    ],
    equipmentPreparation: [
      {
        fa: 'بازبینی وضوح علائم میلی‌متری پروب UNC-15، سلامت نوک کند پروب نایبرز، تامین نور بدون سایه روی دندان‌های خلفی و بارگذاری گرافی‌های دیجیتال هم‌زمان.',
        en: 'Inspect millimeter markings on UNC-15 and blunt tip of Nabers probe, optimize shadow-free illumination, and display current radiographs alongside the charting screen.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-ex-p1',
        text: {
          fa: 'مرور شرح حال پزشکی، قند خون/HbA1c، مصرف دخانیات، داروهای ضدانعقاد یا ایجادکننده هیپرپلازی لثه و غربالگری شرایط قلبی پرخطر اندوکاردیت (AHA 2021)',
          en: 'Review medical history, HbA1c/diabetes status, tobacco exposure, gingival-overgrowth/antithrombotic meds, and AHA (2021) high-risk IE prophylaxis criteria',
        },
        sourceRef: 'aha-2021-ie',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ex-p2',
        text: {
          fa: 'تفکیک هدف ویزیت (غربالگری سریع در برابر معاینه جامع تشخیصی) و بررسی رادیوگرافی‌های بایت‌وینگ/پری‌اپیکال برای تحلیل استخوان افقی یا عمودی، لبه جرم و نسبت تاج به ریشه',
          en: 'Distinguish initial screening from comprehensive exam and inspect bitewings/periapicals for crestal bone loss pattern, subgingival calculus ledges, and furcation radiolucencies',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ex-p3',
        text: {
          fa: 'تایید وضوح خطوط پروب UNC-15، پروب نایبرز، آینه دهانی و ثبت رضایت بیمار پیش از آغاز معاینه بافت نرم و زیرلثه‌ای',
          en: 'Verify crisp markings on UNC-15/Nabers probes, ready two blunt handles for mobility testing, and confirm patient consent before intraoral probing',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-ex-s1',
        text: {
          fa: 'معاینه مخاط دهان و لثه از نظر رنگ، کانتور، قوام، ادم، فیستول، چرک، پهنای لثه کراتینیزه، فنوتیپ لثه‌ای و عوامل پلاک‌گیر (اورهنگ ترمیم، جرم، مال‌پوزیشن)',
          en: 'Inspect oral mucosa and gingiva for color, contour, consistency, exudate/suppuration, keratinized tissue width, gingival phenotype, and plaque-retentive factors',
        },
        detail: {
          fa: 'در بیماران سیگاری، لثه ممکن است با وجود تخریب عمیق استخوانی فیبروتیک و بدون قرمزی و خونریزی بارز به نظر برسد.',
          en: 'In smokers, gingiva may appear pale and fibrotic with blunted bleeding despite advanced underlying bone loss.',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ex-s2',
        text: {
          fa: 'کاوش شش‌نقطه‌ای ملایم با پروب UNC-15، ارزیابی خونریزی حین کاوش (BOP)، ثبت تحلیل لثه نسبت به CEJ و معاینه ملایم اطراف ایمپلنت‌ها',
          en: 'Perform gentle 6-site UNC-15 probing, record delayed BOP %, reference CEJ for true attachment level, and gently evaluate any dental implants for BOP or suppuration',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'chapple-2018-gingival',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ex-s3',
        text: {
          fa: 'ارزیابی فورکیشن مولرها با پروب نایبرز (مشخص کردن سیستم درجه‌بندی همپ یا گلیکمن در پرونده) و سنجش لقی با دو دسته ابزار صلب به همراه بررسی فرِمیتوس اکلوزالی',
          en: 'Grade molar furcations with Nabers probe (specifying Hamp Degree I–III or Glickman I–IV system) and assess tooth mobility between two rigid instrument handles plus fremitus',
        },
        detail: {
          fa: 'تست لقی با نوک نرم انگشتان دقت ندارد؛ همواره از دو دسته صلب در جهت باکولینگوال و عمودی استفاده کنید.',
          en: 'Avoid using soft fingertips for mobility testing; use two rigid instrument handles in buccolingual and axial directions.',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ex-s4',
        text: {
          fa: 'غربالگری علائم حاد (آبسه پریودنتال، زخم نکروزان پاپیلا با درد و خونریزی، یا پاکت عمقی منفرد نیازمند تست پالپ برای افتراق ضایعه اندو-پریو و ترک عمودی ریشه)',
          en: 'Screen acute lesions (periodontal abscess, necrotizing ulcerated papillae, or isolated deep pocket requiring pulp sensibility testing to differentiate endo-perio lesion or vertical root fracture)',
        },
        warning: {
          fa: 'تورم منتشر فضای فاشیال، تریسموس، تب یا لنفادنوپاتی نیازمند تریاژ و ارجاع فوری پزشکی/جراحی است.',
          en: 'Spreading fascial swelling, trismus, fever, or systemic toxicity requires urgent medical or surgical escalation.',
        },
        sourceRef: 'herrera-2018-acute-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ex-s5',
        text: {
          fa: 'تعیین تشخیص ساختاریافته AAP/EFP (سلامت روی پریودنشیوم سالم/کاهش‌یافته، ژنژیویت، پریودنتیت Stage I–IV / Grade A–C یا سلامت/موکوزیت/پری‌ایمپلنتیت) و تفکیک طرح درمان از موارد ارجاع تخصصی',
          en: 'Assign structured 2018 AAP/EFP diagnosis (health on intact/reduced periodontium, gingivitis, periodontitis Stage I–IV / Grade A–C, peri-implant status) and document referral vs. Phase I plan',
        },
        sourceRef: 'aap-staging',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'perio-exam-sec-overview',
        domain: 'overview',
        title: { fa: '۱. آناتومی پریودنتال، مرور کلی و تفکیک سطوح مراقبت', en: '1. Periodontal Anatomy, Overview & Care Boundaries' },
        body: {
          fa: 'پریودنشیوم شامل لثه (آزاد و چسبنده)، چسبندگی بافتی سوپراکرستال (اپیتلیوم اتصالی و بافت همبند سوپراکرستال—جایگزین اصطلاح قدیمی عرض بیولوژیک در کارگاه جهانی ۲۰۱۷)، رباط پریودنتال (PDL)، سمنتوم و استخوان آلوئولار است. این راهنما بر ارزیابی جامع تشخیصی متمرکز است و به صراحت میان غربالگری اولیه، تشخیص قطعی، برنامه‌ریزی درمان، اجرای مداخله، مراقبت نگهدارنده و ارجاع به متخصص پریودانتیکس تمایز قائل می‌شود.',
          en: 'The periodontium comprises the gingiva, supracrestal tissue attachment (junctional epithelium and supracrestal connective tissue attachment—replacing the historic term biologic width per the 2017 World Workshop), periodontal ligament (PDL), cementum, and alveolar bone. This reference distinguishes rapid screening from definitive comprehensive diagnosis, treatment planning, therapy delivery, supportive maintenance, and specialist referral.',
        },
        bullets: [
          {
            fa: 'تفاوت ساختاری در دندان‌های دارای ایمپلنت: فاقد PDL و سمنتوم بوده و الیاف کلاژن به جای ورود عمودی به سمنتوم به صورت موازی در اطراف کاف مخاطی قرار می‌گیرند که به همین دلیل پروبینگ نیازمند نیروی بسیار ملایم‌تر است.',
            en: 'Peri-implant anatomical contrast: implants lack a PDL and cementum, with connective tissue fibers oriented parallel rather than inserting perpendicularly, making gentle probing critical.',
          },
        ],
        clinicalNote: {
          fa: 'غربالگری کوتاه (مانند ثبت انتخابی شاخص‌ها) جایگزین چارتینگ شش‌نقطه‌ای کامل و بررسی رادیوگرافیک برای تشخیص Stage و Grade در بیماران مشکوک یا مبتلا به پریودنتیت نیست.',
          en: 'Brief screening does not substitute for full 6-site charting and radiographic interpretation when establishing Staging and Grading in periodontitis patients.',
        },
        sourceIds: ['carranza-perio', 'jepsen-2018-supracrestal', 'berglundh-2018-periimplant'],
      },
      {
        id: 'perio-exam-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و مبانی طبقه‌بندی معاصر AAP/EFP (۲۰۱۸)', en: '2. Indications & Contemporary AAP/EFP (2018) Diagnostic Framework' },
        body: {
          fa: 'از اصطلاحات منسوخ «پریودنتیت مزمن» و «تهاجمی» به عنوان سیستم اصلی نام‌گذاری استفاده نمی‌شود. بر اساس کارگاه جهانی ۲۰۱۷/۲۰۱۸، شرایط پریودنتال به صورت دقیق بین سلامت لثه (BOP کمتر از ۱۰٪ روی پریودنشیوم سالم یا کاهش‌یافته)، ژنژیویت ناشی از پلاک (BOP ۱۰٪ یا بیشتر؛ موضعی ۱۰–۳۰٪ و ژنرالیزه بالای ۳۰٪)، بیماری‌های لثه غیرمرتبط با بیوفیلم پلاک، و پریودنتیت (Stage I تا IV و Grade A تا C) تفکیک می‌گردد.',
          en: 'Outdated terms such as "chronic" and "aggressive" periodontitis are superseded as primary diagnostic labels. Under the 2017/2018 AAP/EFP World Workshop framework, clinicians classify clinical gingival health (<10% BOP on an intact or reduced periodontium), plaque-induced gingivitis (≥10% BOP; localized 10–30%, generalized >30%), non-plaque-induced gingival conditions, and periodontitis using Staging (I–IV) and Grading (A–C).',
        },
        bullets: [
          {
            fa: 'Stage (I تا IV): بیانگر شدت از دست رفتن چسبندگی/استخوان و از دست رفتن دندان به دلیل پریودنتیت همراه با پیچیدگی درمان (عمق پاکت، نقص عمودی، درگیری فورکیشن، لقی، کلاپس اکلوزال).',
            en: 'Staging (I–IV) captures disease severity (CAL, radiographic bone loss, tooth loss due to periodontitis) and management complexity (deep pockets, intrabony defects, furcations, mobility, bite collapse).',
          },
          {
            fa: 'Grade (A، B، C): بیانگر سرعت پیشرفت بیماری (از دست رفتن طولی یا نسبت تحلیل استخوان به سن) و تعدیل‌کننده‌های خطر سیستمیک/رفتاری نظیر مصرف روزانه سیگار و کنترل HbA1c دیابت.',
            en: 'Grading (A–C) estimates biological progression rate (longitudinal bone/CAL change or bone loss/age) adjusted for risk modifiers including smoking intensity and diabetic HbA1c control.',
          },
          {
            fa: 'بیماری‌های پری‌ایمپلنت نیز به صورت مجزا به سلامت پری‌ایمپلنت (بدون اریتم/BOP/تورم/چرک)، موکوزیت پری‌ایمپلنت (التهاب مخاطی با BOP بدون تحلیل استخوان پیش‌رونده) و پری‌ایمپلنتیت (التهاب مخاط + تحلیل استخوان پشتیبان) طبقه‌بندی می‌شوند.',
            en: 'Peri-implant status is distinctly classified into peri-implant health (no erythema, BOP, swelling, or suppuration), peri-implant mucositis (bleeding on gentle probing without progressive bone loss), and peri-implantitis (mucosal inflammation plus progressive supporting bone loss).',
          },
        ],
        sourceIds: ['chapple-2018-gingival', 'aap-staging', 'berglundh-2018-periimplant'],
      },
      {
        id: 'perio-exam-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها، احتیاط‌های قلبی و معیارهای ارجاع', en: '3. Contraindications, Cardiac Precautions & Referral Criteria' },
        body: {
          fa: 'پروبینگ پریودنتال معمولاً یک اقدام تشخیصی کم‌تهاجمی است، اما در بیماران دارای شرایط قلبی پرخطر بر اساس بیانیه AHA 2021 به دلیل باکتریمی گذرای ناشی از دستکاری بافت لثه ملتهب، بررسی نیاز به پروفیلاکسی آنتی‌بیوتیک پیش از معاینه زیرلثه‌ای الزامی است. علاوه بر این، معاینه بالینی نباید جایگزین ارزیابی فوری پزشکی یا ارجاع به متخصص در موارد تهدیدکننده یا پیچیده شود.',
          en: 'While probing is minimally invasive, patients meeting AHA (2021) highest-risk infective endocarditis criteria require prophylaxis verification prior to subgingival gingival manipulation. Routine diagnostic charting must also be deferred when unstable medical status or urgent acute surgical/systemic red flags take precedence.',
        },
        bullets: [
          {
            fa: 'معیارهای ارجاع تخصصی (بدون ارائه دستورالعمل جراحی): پریودنتیت Stage III–IV، درگیری فورکیشن درجه II–III، نقص‌های عمودی نیازمند بررسی بازسازی، زخم نکروزان (NPD)، ضایعات موکوژنژیوال پیش‌رونده، آبسه مکرر، یا پری‌ایمپلنتیت همراه تحلیل استخوان.',
            en: 'Referral triggers include Stage III–IV complexity, Degree II–III furcations, intrabony defects, necrotizing periodontal diseases, progressive mucogingival defects, refractory abscesses, or peri-implantitis with bone loss.',
          },
          {
            fa: 'در بیماران تحت درمان ضدانعقاد یا ضدپلاکت (ADA 2022)، معاینه ملایم و ادامه داروهای تجویزشده با اقدامات هموستاز موضعی رویکرد استاندارد است؛ هرگونه تغییر دارویی صرفاً با پزشک معالج هماهنگ می‌شود.',
            en: 'Per ADA (2022) guidance, antithrombotic medications are generally continued for routine procedures using local hemostatic precautions; medication alterations require physician consultation.',
          },
        ],
        sourceIds: ['aha-2021-ie', 'ada-antithrombotics', 'aap-staging'],
      },
      {
        id: 'perio-exam-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، عوامل خطر و ارتباط‌های سیستمیک با بیان محتاطانه', en: '4. Patient Risk Factors & Cautious Systemic-Association Framing' },
        body: {
          fa: 'ارزیابی عوامل فردی شامل پایش دیابت، مصرف دخانیات، استرس، داروها و عوامل پلاک‌گیر دهانی است. در ارتباط پریودنتیت با بیماری‌های سیستمیک، تمایز میان «همراهی علمی (Association)» و «رابطه علّی قطعی (Causation)» ضروری است: اجماع مشترک IDF/EFP (۲۰۱۸) شواهد قوی از ارتباط دوطرفه پریودنتیت و دیابت و کاهش حدود ۰.۲۷٪ تا ۰.۴۸٪ در HbA1c طی ۳ ماه پس از درمان پریودنتال گزارش کرده، اما درمان لثه جایگزین کنترل دارویی و متابولیک دیابت نیست.',
          en: 'Patient assessment integrates glycemic control, tobacco use, medications, and local plaque-retentive factors. When counseling on systemic links, clinicians must distinguish observed association from proven causation: IDF/EFP (2018) consensus documents a bidirectional relationship between periodontitis and diabetes with reported HbA1c reductions of 0.27%–0.48% at 3 months post-therapy, without replacing medical glycemic care.',
        },
        bullets: [
          {
            fa: 'در مورد بیماری‌های قلبی‌عروقی، حاملگی و سایر شرایط سیستمیک، شواهد همه‌گیرشناختی عمدتاً نشان‌دهنده ارتباط التهابی یا هم‌زمانی عوامل خطر مشترک (مانند سیگار و دیابت) است و نباید وعده‌های پیشگیری قطعی سیستمیک به بیمار داده شود.',
            en: 'For cardiovascular or systemic comorbidities, avoid implying direct causal cure from periodontal care alone; emphasize shared inflammatory pathways and joint medical risk-factor management.',
          },
        ],
        sourceIds: ['sanz-2018-perio-diabetes', 'little-falace'],
      },
      {
        id: 'perio-exam-sec-equipment-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ابزارهای معاینه و شرایط محیطی', en: '5. Diagnostic Armamentarium & Operatory Setup' },
        body: {
          fa: 'کیت معاینه استریل شامل آینه دهانی، پنس، پروب مدرج UNC-15 (با نوارهای رنگی دقیق در ۵، ۱۰ و ۱۵ میلی‌متر)، پروب منحنی نایبرز، ابزار تست پالپ در صورت شک به ضایعه اندو-پریودنتال و ساکشن ملایم/پوآر هوا برای دید مستقیم مارجین لثه و CEJ چیده می‌شود.',
          en: 'Stage a sterile examination tray with front-surface mirror, UNC-15 probe (clear 1-mm markings and 5/10/15-mm bands), curved Nabers furcation probe, pulp sensibility testing supplies when indicated, clean air syringe, and gauze.',
        },
        bullets: [
          {
            fa: 'پیش از استفاده، سلامت اتوکلاو، خوانایی خط‌کشی پروب و عدم خمیدگی نوک پروب بررسی می‌شود.',
            en: 'Inspect sterile pouch integrity, probe band legibility, and straight tip alignment before intraoral use.',
          },
        ],
        sourceIds: ['carranza-perio', 'cdc-infection'],
      },
      {
        id: 'perio-exam-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. گام‌های اجرایی معاینه، آبسه پریودنتال و ضایعات اندو-پریودنتال', en: '6. Examination Sequence, Acute Abscesses & Endo-Periodontal Lesions' },
        body: {
          fa: 'معاینه با بررسی بافت‌های نرم خارج‌دهانی و داخل‌دهانی آغاز شده، سپس وضعیت لثه، پهنای لثه کراتینیزه، تحلیل، عوامل پلاک‌گیر، کاوش شش‌نقطه‌ای (BOP، PD، CAL)، فورکیشن و لقی ارزیابی می‌شود. در مواجهه با پاکت عمیق موضعی یا تورم حاد، افتراق بین آبسه پریودنتال (پاکت عمیق، خونریزی، چرک و درد با دندان اغلب زنده)، بیماری نکروزان (درد، خونریزی، اولسراسیون پاپیلا) و ضایعه اندو-پریودنتال (تست حیاتی پالپ و رادیوگرافی جهت رد شکستگی عمودی ریشه یا پرفوراسیون) الزامی است.',
          en: 'Follow a reproducible sequence: extraoral/intraoral soft-tissue screening, gingival inflammation/phenotype and plaque-retentive inspection, 6-site probing/BOP/CAL, Nabers furcation grading, and two-handle mobility testing. For acute swelling or an isolated deep pocket, differentiate periodontal abscess, necrotizing periodontal disease (pain, bleeding, papillary necrosis), and endo-periodontal lesions (vitality testing + imaging to exclude vertical root fracture or perforation).',
        },
        bullets: [
          {
            fa: 'تشخیص صحیح ضایعات اندو-پریو مانع جرم‌گیری تکراری بی‌ثمر روی دندان نکروتیک نیازمند درمان ریشه یا رها کردن شکستگی ریشه غیرقابل نگهداری می‌شود.',
            en: 'Accurate endo-perio differentiation prevents futile repeated scaling on a necrotic tooth requiring endodontics or missed vertical root fractures.',
          },
        ],
        sourceIds: ['carranza-perio', 'herrera-2018-acute-perio'],
      },
      {
        id: 'perio-exam-sec-quality-control',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت تشخیصی و هم‌راستایی بالینی-رادیوگرافیک', en: '7. Diagnostic Quality Control & Radiographic Correlation' },
        body: {
          fa: 'تشخیص نهایی زمانی قابل اتکا است که یافته‌های بالینی (CAL، BOP، فورکیشن، لقی) با رادیوگرافی‌های با کیفیت (استخوان کرستال، زاویه ضایعات، لبه جرم یا ترمیم) تطابق کامل داشته باشد و بین یک سیستم درجه‌بندی مشخص برای فورکیشن (همپ I–III یا گلیکمن I–IV) ثبات ثبتی برقرار باشد.',
          en: 'Diagnostic reliability requires matching clinical CAL/BOP/furcation/mobility findings with current radiographs (crestal bone pattern, angular defects, overhangs) while consistently specifying which furcation grading scale (Hamp vs. Glickman) is recorded.',
        },
        bullets: [
          {
            fa: 'تطبیق تعداد دندان‌های از دست رفته دقیقاً «به دلیل پریودنتیت» (نه پوسیدگی یا ارتودنسی) برای تعیین صحیح Stage III یا IV ضروری است.',
            en: 'Verify whether missing teeth were lost specifically due to periodontitis (versus caries/orthodontics) before assigning Stage III vs. IV.',
          },
        ],
        sourceIds: ['aap-staging', 'carranza-perio'],
      },
      {
        id: 'perio-exam-sec-common-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج معاینه و پیشگیری', en: '8. Common Examination Errors & Prevention' },
        body: {
          fa: 'رایج‌ترین خطاها شامل اعمال فشار بیش از حد پروب در بافت ملتهب، اکتفا به عمق پاکت بدون ثبت سطح چسبندگی بالینی، تست لقی با انگشتان دست، نادیده گرفتن فورکیشن دیستولینگوال مولرهای فک بالا یا استفاده از برچسب‌های قدیمی بیماری است.',
          en: 'Frequent pitfalls include excessive probing force in inflamed gingiva, relying on PD alone without CAL, testing mobility with soft fingers, overlooking distopalatal maxillary molar furcations, and using obsolete disease labels.',
        },
        bullets: [
          {
            fa: 'عدم انجام تست حیاتی پالپ در پاکت‌های منفرد عمیق، علت شایع اشتباه در تشخیص ضایعات اندو-پریودنتال یا ترک عمودی ریشه است.',
            en: 'Omitting pulp sensibility testing on isolated deep defects commonly misclassifies endo-perio lesions or vertical root fractures.',
          },
        ],
        sourceIds: ['carranza-perio', 'herrera-2018-acute-perio'],
      },
      {
        id: 'perio-exam-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی بالینی حین معاینه', en: '9. Chairside Diagnostic Troubleshooting' },
        body: {
          fa: 'در صورت انسداد مسیر پروب توسط جرم زیرلثه‌ای متراکم، ثبت محدودیت دسترسی و اندازه‌گیری مجدد پس از دبریدمان اولیه انجام می‌شود. در تحلیل شدید یا لقی درجه بالا، علاوه بر بررسی تداخل اکلوزالی (فرمیتوس)، ارزیابی ضرورت تثبیت یا مشاوره اندو/پروتز/پریو پیش از مداخلات تهاجمی مطرح می‌گردد.',
          en: 'If dense calculus ledges block probe seating, document the tactile obstruction and re-measure post-debridement. For severe mobility with fremitus or unclear restorative/endodontic prognosis, integrate occlusal and interdisciplinary consultations prior to definitive planning.',
        },
        bullets: [
          {
            fa: 'در صورت پنهان بودن CEJ زیر روکش یا ترمیم، از مارجین روکش به عنوان نقطه مرجع ثابت طولی در پرونده نام ببرید.',
            en: 'When crowns obscure the CEJ, document the restoration margin consistently as a longitudinal reference landmark.',
          },
        ],
        sourceIds: ['carranza-perio', 'aap-staging'],
      },
      {
        id: 'perio-exam-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بیمار، کنترل عفونت و علائم هشدار حاد', en: '10. Patient Safety, Infection Control & Acute Red Flags' },
        body: {
          fa: 'رعایت اصول کنترل عفونت CDC (حفاظت فردی، ابزارهای استریل با اندیکاتور تاییدشده، پوآر عاری از پاشش غیرضروری) و ارزیابی خطر اندوکاردیت و خونریزی پیش از دستکاری زیرلثه‌ای الزامی است. وجود تورم رو به گسترش فاشیال، تب، دیسفاژی یا زخم نکروزان حاد نیازمند مدیریت یا ارجاع فوری است.',
          en: 'Follow CDC infection-control standards (PPE, sterile verified instruments) and verify IE prophylaxis/bleeding risks before subgingival probing. Acute febrile, spreading fascial, dysphagia, or necrotizing ulcerative presentations demand prompt urgent care or referral.',
        },
        bullets: [
          {
            fa: 'ثبت ریسک خونریزی و عدم قطع خودسرانه داروهای ضدانعقاد بیمار مطابق راهنمای ADA پیش از هرگونه اقدام.',
            en: 'Never instruct patients to self-discontinue prescribed antithrombotics; follow ADA and physician-coordinated protocols.',
          },
        ],
        sourceIds: ['aha-2021-ie', 'ada-antithrombotics', 'cdc-infection'],
      },
      {
        id: 'perio-exam-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی پرونده، مشاوره بیمار و ارجاع', en: '11. Chart Documentation, Patient Counseling & Referral Logging' },
        body: {
          fa: 'پرونده بیمار باید شامل تشخیص دقیق AAP/EFP (سلامت، ژنژیویت یا پریودنتیت با Stage و Grade)، وضعیت ایمپلنت‌ها، شاخص BOP و پلاک، درجات فورکیشن و لقی (با ذکر مقیاس)، یافته‌های رادیوگرافیک، آموزش بهداشت و عوامل خطر (سیگار/دیابت)، طرح مرحله‌ای درمان یا برگه ارجاع تخصصی و رضایت آگاهانه باشد.',
          en: 'Record the full 2018 AAP/EFP diagnosis (health/gingivitis/Stage & Grade + peri-implant status), BOP %, plaque score, furcation/mobility scales, radiographic bone summary, smoking/diabetes risk counseling, stepwise treatment or specialist referral rationale, and informed consent.',
        },
        bullets: [
          {
            fa: 'درج نوع مقیاس فورکیشن (Hamp یا Glickman) و مقیاس لقی (Miller I–III) در چارت از ابهام بین جلسات جلوگیری می‌کند.',
            en: 'Explicitly document the chosen furcation and mobility grading conventions to preserve longitudinal comparability.',
          },
        ],
        sourceIds: ['local-clinic-protocol-unverified', 'aap-staging'],
      },
    ],
    checklistSections: [
      {
        id: 'perio-exam-chk-sec-1',
        title: { fa: 'بخش ۱: ارزیابی پزشکی، رادیوگرافی و آمادگی ایمنی', en: 'Section 1: Medical Risk, Imaging & Safety Screening' },
        items: [
          {
            id: 'perio-ex-p1',
            text: {
              fa: 'بررسی شرح حال پزشکی، دیابت/HbA1c، مصرف دخانیات، داروهای ضدانعقاد یا هیپرپلازی لثه و شرایط پرخطر اندوکاردیت (AHA 2021)',
              en: 'Screen medical history, HbA1c/diabetes, smoking exposure, overgrowth/antithrombotic meds, and AHA (2021) high-risk IE prophylaxis status',
            },
            sourceRef: 'aha-2021-ie',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ex-p2',
            text: {
              fa: 'بازبینی رادیوگرافی‌های بایت‌وینگ و پری‌اپیکال برای سطح استخوان کرستال، الگوهای افقی/عمودی و علائم رادیولوسنت فورکیشن',
              en: 'Review bitewing and periapical radiographs for crestal bone levels, horizontal vs. angular defects, and furcation radiolucencies',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ex-p3',
            text: {
              fa: 'تفکیک هدف ویزیت (غربالگری یا تشخیص جامع) و دریافت رضایت آگاهانه بیمار برای معاینه کامل و رادیوگرافی‌های لازم',
              en: 'Clarify visit scope (screening vs. comprehensive evaluation) and confirm patient consent for examination and diagnostic imaging',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-exam-chk-sec-2',
        title: { fa: 'بخش ۲: چیدمان ابزارهای تشخیصی و شرایط دید', en: 'Section 2: Diagnostic Armamentarium & Operatory Setup' },
        items: [
          {
            id: 'perio-ex-arm-1',
            text: {
              fa: 'تایید بسته استریل آینه دهانی، پروب UNC-15 با خط‌کشی واضح، پروب منحنی نایبرز و دو دسته ابزار صلب برای تست لقی',
              en: 'Verify sterile front-surface mirror, legible UNC-15 probe, curved Nabers probe, and two rigid blunt handles for mobility grading',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ex-arm-2',
            text: {
              fa: 'آماده‌سازی گاز استریل، پنبه‌رول، پوآر هوا و ابزار تست حیاتی پالپ جهت بررسی پاکت‌های منفرد عمیق مشکوک',
              en: 'Stage sterile gauze, cotton rolls, air syringe, and pulp vitality testing supplies when isolated deep defects are suspected',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'herrera-2018-acute-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ex-arm-3',
            text: {
              fa: 'آماده‌سازی نرم‌افزار یا فرم چارتینگ استاندارد همراه با نمایش هم‌زمان رادیوگرافی‌های دیجیتال',
              en: 'Ready standardized charting template/recorder alongside displayed digital radiographs',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-exam-chk-sec-3',
        title: { fa: 'بخش ۳: اجرای سیستماتیک معاینه و تشخیص افتراقی', en: 'Section 3: Systematic Exam & Differential Recognition' },
        items: [
          {
            id: 'perio-ex-s1',
            text: {
              fa: 'ارزیابی مخاط، رنگ/کانتور لثه، پهنای لثه کراتینیزه، تحلیل، چرک، و عوامل پلاک‌گیر موضعی (اورهنگ ترمیم یا کانتکت باز)',
              en: 'Inspect mucosa, gingival contour, keratinized width, recession, suppuration, and local plaque-retentive factors (overhangs, open contacts)',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ex-s2',
            text: {
              fa: 'کاوش شش‌نقطه‌ای با فشار سبک، ثبت درصد BOP و ارزیابی ملایم ایمپلنت‌ها از نظر خونریزی یا چرک',
              en: 'Execute light-force 6-site probing, calculate BOP %, and gently screen dental implants for mucosal bleeding or suppuration',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'chapple-2018-gingival',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ex-s3',
            text: {
              fa: 'بررسی فورکیشن مولرها با پروب نایبرز و تست لقی با دو دسته ابزار صلب به همراه ثبت فرِمیتوس',
              en: 'Measure molar furcations with Nabers probe and grade mobility between two rigid handles plus occlusal fremitus',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ex-s4',
            text: {
              fa: 'شناسایی علائم حاد (آبسه پریودنتال، زخم نکروزان یا ضایعه اندو-پریو/ترک ریشه) و تریاژ فوری علائم سیستمیک هشداردهنده',
              en: 'Screen acute lesions (periodontal abscess, necrotizing ulceration, or endo-perio/VRF suspicion) and escalate any systemic red flags urgently',
            },
            sourceRef: 'herrera-2018-acute-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-exam-chk-sec-4',
        title: { fa: 'بخش ۴: جمع‌بندی تشخیص، مشاوره بیمار و مستندسازی', en: 'Section 4: Diagnosis Synthesis, Counseling & Documentation' },
        items: [
          {
            id: 'perio-ex-doc-1',
            text: {
              fa: 'ثبت تشخیص رسمی ۲۰۱۸ AAP/EFP (سلامت، ژنژیویت یا پریودنتیت با Stage/Grade و وضعیت پری‌ایمپلنت) بدون تکیه بر برچسب‌های قدیمی',
              en: 'Document formal 2018 AAP/EFP diagnosis (health, gingivitis, periodontitis Stage/Grade, and peri-implant status) using contemporary taxonomy',
            },
            sourceRef: 'aap-staging',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ex-doc-2',
            text: {
              fa: 'ارائه مشاوره غیرعلّی و متعادل به بیمار درباره کنترل بیوفیلم، دخانیات و ارتباط دوطرفه دیابت و سلامت لثه',
              en: 'Counsel patient accurately on plaque control, tobacco risks, and cautious bidirectional diabetes-periodontitis links without overstating systemic causation',
            },
            sourceRef: 'sanz-2018-perio-diabetes',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ex-doc-3',
            text: {
              fa: 'ثبت طرح مراقبت مرحله‌ای، اندیکاسیون‌های ارجاع تخصصی به پریودنتیست/اندودنتیست و نوبت پیگیری طبق پروتکل کلینیک',
              en: 'Log stepwise care plan, specialist referral indications when criteria are met, and follow-up scheduling per clinic protocol',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'انطباق کامل تشخیص بالینی (CAL، BOP، فورکیشن، لقی) با یافته‌های رادیوگرافیک و ذکر مقیاس‌های سنجش در پرونده.', en: 'Clinical CAL, BOP, furcation, and mobility findings align consistently with radiographs and documented grading scales.' },
      { fa: 'تفکیک شفاف سلامت روی پریودنشیوم کاهش‌یافته از پریودنتیت فعال و تمایز موکوزیت پری‌ایمپلنت از پری‌ایمپلنتیت.', en: 'Clear differentiation between clinical health on a reduced periodontium vs. active periodontitis, and peri-implant mucositis vs. peri-implantitis.' },
    ],
    safetyNotes: [
      { fa: 'پیش از کاوش زیرلثه‌ای، وضعیت قلبی پرخطر AHA 2021 و ریسک خونریزی بیمار را بررسی کنید.', en: 'Screen AHA (2021) high-risk IE indications and bleeding risks before subgingival instrumentation.' },
      { fa: 'فشار ملایم پروب مانع عبور کاذب از اپیتلیوم اتصالی ملتهب و آسیب بافتی می‌شود.', en: 'Gentle probing force avoids penetrating inflamed junctional epithelium and overestimating pocket depth.' },
    ],
    warnings: [
      { fa: 'ورم منتشر صورت یا گردن، تب، تریسموس یا زخم نکروزان حاد پاپیلا نیازمند ارزیابی فوری و ارجاع تخصصی/پزشکی است.', en: 'Spreading facial/neck swelling, fever, trismus, or acute necrotizing papillary ulceration warrants urgent care or referral.' },
      { fa: 'پروبه کردن بدون دقت اطراف ایمپلنت به دلیل نبود الیاف عمودی سمنتوم-PDL می‌تواند عمق کاذب ایجاد کرده و بافت را آزار دهد.', en: 'Excessive force around dental implants penetrates softer peri-implant mucosal attachment and distorts measurements.' },
    ],
    commonMistakes: [
      { fa: 'اکتفا به ثبت عمق پاکت (PD) بدون سنجش تحلیل لثه و سطح چسبندگی بالینی (CAL).', en: 'Recording probing depths without gingival margin/CEJ positions, masking true Clinical Attachment Loss.' },
      { fa: 'استفاده از دو انگشت دست به جای دو دسته ابزار صلب برای درجه‌بندی لقی.', en: 'Grading tooth mobility between fingertips rather than two rigid instrument handles.' },
    ],
    troubleshooting: [
      { fa: 'در صورت مسدود بودن شیار با جرم زیرلثه‌ای متراکم، مانع را در پرونده ثبت و پس از دبریدمان اولیه عمق واقعی را اندازه‌گیری کنید.', en: 'When dense subgingival calculus blocks probe seating, document obstruction and re-measure post-debridement.' },
      { fa: 'در پاکت‌های منفرد عمیق، با تست پالپ و گرافی دقیق بین آبسه پریودنتال، ضایعه اندو-پریو و ترک عمودی ریشه افتراق قائل شوید.', en: 'For isolated deep pockets, apply pulp testing and targeted imaging to distinguish periodontal abscess, endo-perio lesion, and vertical root fracture.' },
    ],
    documentation: [
      { fa: 'ثبت تشخیص ۲۰۱۸ AAP/EFP (Stage/Grade و وضعیت پری‌ایمپلنت)، شاخص‌های BOP/پلاک، فورکیشن، لقی و عوامل خطر سیستمیک.', en: 'Record 2018 AAP/EFP diagnosis (Stage/Grade + peri-implant status), BOP %, plaque score, furcations, mobility, and risk modifiers.' },
      { fa: 'ثبت برنامه فاز I، مشاوره اصلاح عوامل خطر یا برگه ارجاع تخصصی و رضایت آگاهانه بیمار.', en: 'Document Phase I plan, risk-factor counseling, specialist referral criteria when indicated, and informed consent.' },
    ],
    sourceIds: ['carranza-perio', 'aap-staging', 'chapple-2018-gingival', 'jepsen-2018-supracrestal', 'berglundh-2018-periimplant', 'herrera-2018-acute-perio', 'sanz-2018-perio-diabetes', 'aha-2021-ie', 'ada-antithrombotics', 'little-falace'],
    tags: ['periodontal exam', 'staging grading', 'nabers', 'endo-perio', 'معاینه لثه'],
  }),

  // =========================================================================
  // 2. perio-charting (procedure)
  // =========================================================================
  buildGuide({
    id: 'perio-charting',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-charting',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'چارتینگ پریودنتال شش‌نقطه‌ای و پایش اطراف ایمپلنت',
      en: '6-Point Periodontal Charting & Peri-Implant Monitoring',
    },
    englishTerminology: '6-Site Probing Depth, CAL Math, Mucogingival Width & Implant Probing',
    summary: {
      fa: 'راهنمای فنی و آموزشی برای ثبت تکرارپذیر ۶ نقطه در هر دندان با پروب UNC-15، محاسبه دقیق سطح چسبندگی بالینی (CAL) در برابر کاذب‌پاکت (Pseudopocket)، سنجش پهنای لثه کراتینیزه و چسبنده، ثبت BOP و تمایز اصول کاوش در دندان طبیعی و ایمپلنت.',
      en: 'Technical and educational guide to reproducible 6-site UNC-15 charting, accurate CAL calculation vs. gingival pseudopockets, keratinized/attached gingiva measurement, delayed BOP scoring, and gentle peri-implant monitoring.',
    },
    description: {
      fa: 'اصول اندازه‌گیری عمق پاکت (PD)، موقعیت مارجین لثه نسبت به CEJ، محاسبه CAL، پهنای بافت کراتینیزه و مقایسه طولی چارت‌ها.',
      en: 'Measuring 6-site probing depth, gingival margin-to-CEJ distance, CAL arithmetic, keratinized tissue width, and longitudinal chart comparisons.',
    },
    purpose: {
      fa: 'ایجاد داده‌های عینی و قابل مقایسه برای تشخیص، ارزیابی مجدد پس از درمان غیرجراحی و پایش بلندمدت ثبات یا پیشرفت بیماری.',
      en: 'Produce standardized, reproducible longitudinal charting data for diagnosis, post-SRP re-evaluation, and lifelong supportive care surveillance.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'HeartPulse',
    indications: [
      { fa: 'چارتینگ پایه بیماران مشکوک یا مبتلا به پریودنتیت، ارزیابی مجدد پس از تکمیل درمان فاز I و پایش دوره‌ای بیماران تحت مراقبت نگهدارنده (SPC) و ایمپلنت.', en: 'Baseline charting for periodontitis patients, re-evaluation after Phase I therapy, and periodic surveillance during SPC and implant maintenance.' },
    ],
    contraindications: [
      { fa: 'استفاده از پروب با خط‌کشی محوشده، نوک خمیده یا تفاوت نوع پروب (مثلاً تعویض دلخواه پروب با قطر و خط‌کشی متفاوت در جلسات پیگیری).', en: 'Using probes with faded calibration bands, bent tips, or mixing inconsistent probe designs across longitudinal visits.' },
      { fa: 'پروب کردن تهاجمی و پرفشار اطراف ایمپلنت‌ها یا در نواحی دارای جراحی/پیوند تازه در دوره ترمیم اولیه.', en: 'Forceful probing around dental implants or across newly healing surgical/grafted sites prior to clinician-cleared maturation.' },
    ],
    patientFactors: [
      { fa: 'ارزیابی حساسیت لثه‌ای یا عاجی بیمار (استفاده از ژل موضعی یا بی‌حسی با نظر درمانگر در پاکت‌های بسیار حساس جهت جلوگیری از انقباض عضلانی بیمار و خطای قرائت).', en: 'Assess pocket tenderness or root hypersensitivity; clinician-directed topical/local comfort measures prevent flinching and improve measurement accuracy.' },
      { fa: 'ثبت دندان‌های غایب، ریشه‌های باقی‌مانده، روکش‌ها، بریج‌ها و ایمپلنت‌ها پیش از شروع خوانش.', en: 'Verify missing teeth, retained roots, crowns, pontics, and implant fixtures on the charting record before probing.' },
    ],
    requiredInstruments: [
      { fa: 'پروب مدرج UNC-15 (مدرج از ۱ تا ۱۵ میلی‌متر با نوارهای واضح در ۵، ۱۰ و ۱۵ میلی‌متر)', en: 'UNC-15 periodontal probe (1–15 mm markings with clear bands at 5, 10, 15 mm)' },
      { fa: 'آینه دهانی Front-surface و در صورت نیاز پروب پلاستیکی/تیتانیومی مدرج مخصوص ایمپلنت مطابق پروتکل کلینیک', en: 'Front-surface mirror and implant-compatible calibrated probe per clinic protocol' },
    ],
    instrumentRefs: ['inst-unc15', 'inst-mirror-pliers'],
    materials: [
      { fa: 'گاز استریل، پنبه‌رول و پوآر هوا برای خشک کردن ملایم ناحیه سرویکال و رویت CEJ', en: 'Sterile gauze, cotton rolls & gentle air syringe to visualize the CEJ' },
      { fa: 'فرم کاغذی یا نرم‌افزار چارتینگ ۶ نقطه‌ای پریودنتال', en: '6-point periodontal charting form or software' },
    ],
    equipmentPreparation: [
      {
        fa: 'هماهنگی دستیار ثبت‌کننده (یا سیستم ثبت صوتی/دیجیتال)، تنظیم ترتیب استاندارد قرائت ربع‌ها و بررسی وضوح اعداد چارت قبلی در جلسات پیگیری.',
        en: 'Coordinate charting assistant (or digital recorder), verify consistent quadrant reading order, and open prior baseline chart when performing re-evaluation.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-ch-p1',
        text: {
          fa: 'تطبیق دندان‌های موجود، کشیده‌شده، ایمپلنت‌ها و پونتیک‌های بریج روی قالب چارت پیش از شروع پروبینگ',
          en: 'Audit present teeth, missing teeth, pontics, and dental implants on the charting grid before initiating measurements',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ch-p2',
        text: {
          fa: 'خشک کردن ملایم شیار و سرویکس دندان برای مشاهده مستقیم CEJ (یا ثبت مارجین ترمیم در صورت پوشانده شدن CEJ)',
          en: 'Gently dry tooth cervix to visualize the CEJ landmark (or designate restorative margin when CEJ is obscured)',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ch-p3',
        text: {
          fa: 'بررسی سلامت خط‌کشی پروب UNC-15 و تایید نیاز یا عدم نیاز به پوشش ایمنی قلبی پیش از کاوش',
          en: 'Inspect UNC-15 millimeter bands for legibility and confirm cardiac/medical safety clearance before subgingival probing',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'aha-2021-ie',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-ch-s1',
        text: {
          fa: 'اعمال نیروی سبک و یکنواخت پروبینگ همراه با تکیه‌گاه محکم انگشتی داخل دهان و حفظ موازات بدنه پروب با محور طولی ریشه',
          en: 'Apply light, steady probing force with a secure intraoral finger rest while keeping the probe parallel to the tooth long axis',
        },
        detail: {
          fa: 'کدهای آموزشی رایج معمولاً نیروی سبک حدود ۲۰ تا ۲۵ گرم را ملاک می‌گیرند؛ فشار بیش از حد در بافت ملتهب موجب نفوذ به اپیتلیوم اتصالی و ثبت عمق کاذب می‌شود.',
          en: 'Textbook guidance describes light (~20–25 g) probing force; excess pressure penetrates inflamed junctional epithelium and exaggerates depth.',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ch-s2',
        text: {
          fa: 'اجرای حرکت قدم‌به‌قدم (Walking stroke) در ۶ ناحیه (MB, B, DB, ML, L, DL) و کج کردن ملایم حدود ۱۰ درجه زیر کانتکت در ناحیه کول بین‌دندانی برای ثبت عمیق‌ترین عدد هر ناحیه',
          en: 'Walk the probe circumferentially across all 6 zones (MB, B, DB, ML, L, DL), tilting gently (~10°) beneath contacts into the col area to capture the deepest reading per zone',
        },
        sourceRef: 'carranza-perio',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ch-s3',
        text: {
          fa: 'ثبت موقعیت لبه لثه نسبت به CEJ (تحلیل آپیکالی در برابر پوشانده شدن کرونالی) و محاسبه دقیق CAL برای تفکیک پاکت واقعی از پاکت کاذب (Pseudopocket)',
          en: 'Record gingival margin position relative to CEJ (apical recession vs. coronal overgrowth) and compute true CAL to separate true attachment loss from pseudopockets',
        },
        detail: {
          fa: 'وقتی مارجین لثه آپیکال‌تر از CEJ است: CAL = PD + میزان تحلیل؛ وقتی مارجین کرونال‌تر از CEJ است (هایپرپلازی/ادم): فاصله لبه تا CEJ از PD کم می‌شود.',
          en: 'With apical recession: CAL = PD + recession. With coronal overgrowth/edema above CEJ: CAL = PD minus margin-to-CEJ overlap.',
        },
        sourceRef: 'aap-staging',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-ch-s4',
        text: {
          fa: 'ثبت تاخیری خونریزی حین کاوش (BOP) پس از چند ثانیه مکث در هر سگمنت، اندازه‌گیری پهنای لثه کراتینیزه (KTW) تا MGJ و محاسبه لثه چسبنده (KTW منهای PD)',
          en: 'Score delayed BOP per segment, measure keratinized tissue width (margin to MGJ), and derive attached gingiva (KTW minus PD)',
        },
        sourceRef: 'chapple-2018-gingival',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-ch-s5',
        text: {
          fa: 'در اطراف ایمپلنت‌ها: پروب با نیروی بسیار ملایم‌تر و مقایسه عدد با رادیوگرافی پایه برای افتراق سلامت، موکوزیت پری‌ایمپلنت (BOP) و پری‌ایمپلنتیت (BOP/چرک + تحلیل استخوان)',
          en: 'Around implants: probe with ultra-gentle pressure and correlate with baseline radiographs to distinguish health, peri-implant mucositis (BOP), and peri-implantitis (BOP/pus + progressive bone loss)',
        },
        sourceRef: 'berglundh-2018-periimplant',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'perio-charting-sec-overview',
        domain: 'overview',
        title: { fa: '۱. هدف چارتینگ ۶ نقطه‌ای و تفاوت آن با غربالگری', en: '1. Purpose of 6-Point Charting & Screening Distinction' },
        body: {
          fa: 'چارتینگ پریودنتال شش‌نقطه‌ای نقشه کمی بافت‌های نگهدارنده هر دندان و ایمپلنت است که شامل عمق پاکت (PD)، موقعیت مارجین لثه نسبت به CEJ، سطح چسبندگی بالینی (CAL)، خونریزی حین کاوش (BOP)، چرک، پهنای لثه کراتینیزه، درگیری فورکیشن و لقی است. این فرایند معیار پایه تشخیص دقیق و پایش عینی پاسخ به درمان غیرجراحی و مراقبت نگهدارنده محسوب می‌شود.',
          en: 'Six-point periodontal charting creates a reproducible quantitative baseline of probing depth (PD), gingival margin position relative to the CEJ, clinical attachment level (CAL), bleeding on probing (BOP), suppuration, keratinized tissue width, furcation involvement, and mobility. Unlike rapid screening indices, full charting tracks site-specific healing or disease progression across visits.',
        },
        clinicalNote: {
          fa: 'بدون ثبت موقعیت CEJ، تغییرات التهابی مثل تحلیل لثه پس از کاهش تورم می‌تواند کاهش عمق پاکت را بدون تغییر واقعی چسبندگی پنهان یا مخدوش کند.',
          en: 'Without CEJ-referenced CAL, post-therapy gingival shrinkage alters PD readings without isolating true attachment gain or loss.',
        },
        sourceIds: ['carranza-perio', 'aap-staging'],
      },
      {
        id: 'perio-charting-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های چارتینگ کامل و ارزیابی مجدد', en: '2. Indications for Baseline Charting & Longitudinal Re-Evaluation' },
        body: {
          fa: 'چارتینگ کامل در ارزیابی تشخیصی تمام بیماران مشکوک یا مبتلا به پریودنتیت، پیش از درمان‌های جامع پروتزی/ارتودنسی/ایمپلنت، در جلسه ارزیابی مجدد پس از تکمیل دبریدمان غیرجراحی (Step 2) و در بازبینی‌های دوره‌ای مراقبت نگهدارنده (Step 4 / SPC) کاربرد دارد.',
          en: 'Full 6-point charting is indicated at baseline diagnosis for periodontitis patients, before complex prosthodontic/orthodontic/implant rehabilitation, at post-instrumentation re-evaluation (following Step 2 therapy), and periodically during Step 4 supportive periodontal care.',
        },
        bullets: [
          {
            fa: 'در بیماران بدون سابقه پریودنتیت و بدون افزایش عمق شیار یا علائم بالینی، معاینه غربالگری مطابق پروتکل بالینی کلینیک تصمیم‌گیری می‌شود.',
            en: 'In periodontally healthy patients without elevated screening scores, charting scope follows clinic diagnostic protocols.',
          },
        ],
        sourceIds: ['efp-s3-perio-2020', 'aap-staging'],
      },
      {
        id: 'perio-charting-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ابزار و خطاهای تفسیری', en: '3. Measurement Limitations & Contraindications' },
        body: {
          fa: 'پروبینگ بالینی تحت تاثیر قطر نوک پروب، نیروی دست معاینه‌گر، زاویه ورود، وجود جرم زیرلثه‌ای، اورهنگ ترمیم و شدت التهاب اپیتلیوم اتصالی قرار دارد. همچنین استفاده از پروب‌های فرسوده با علائم محوشده، پروب کردن در محل جراحی تازه پیش از بلوغ بافتی، یا پروبینگ بدون احتیاط اطراف ایمپلنت‌ها دقت و ایمنی را کاهش می‌دهد.',
          en: 'Probing accuracy varies with probe tip diameter, probing force, angulation, subgingival calculus ledges, restorative overhangs, and gingival inflammation. Avoid probing newly healing surgical grafts prematurely, using bent/faded probes, or applying heavy force around implants.',
        },
        bullets: [
          {
            fa: 'در پاکت‌های ملتهب، نوک پروب به داخل بافت همبند زیر اپیتلیوم اتصالی نفوذ می‌کند و پس از کنترل التهاب ممکن است کاهش عددی ظاهری ناشی از سفت شدن بافت ثبت شود.',
            en: 'In inflamed sites, the probe tip penetrates into subepithelial connective tissue; post-treatment PD reduction partly reflects tissue tightening and gingival recession.',
          },
        ],
        sourceIds: ['carranza-perio', 'berglundh-2018-periimplant'],
      },
      {
        id: 'perio-charting-sec-patient-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. عوامل بیمار و کاوش اطراف ایمپلنت‌های دندانی', en: '4. Patient Comfort & Peri-Implant Monitoring Distinctions' },
        body: {
          fa: 'احساس درد یا واکنش دفاعی بیمار در پاکت‌های ملتهب باعث تغییر مسیر پروب و ثبت اعداد ناقص می‌شود؛ بنابراین آرامش بیمار و در صورت نیاز استفاده از ژل یا بی‌حسی با صلاحدید درمانگر اهمیت دارد. در مورد ایمپلنت‌ها، بر اساس اجماع کارگاه جهانی ۲۰۱۷ (Berglundh 2018)، عدد ثابتی به عنوان «عمق پاکت سالم ایمپلنت» تعریف نمی‌شود و سلامت بر اساس نبود اریتم، BOP، تورم و چرک در مقایسه با سطح استخوان پایه رادیوگرافیک سنجیده می‌شود.',
          en: 'Patient flinching from acute gingival tenderness distorts readings, making comfort management essential. For dental implants, Berglundh et al. (2018) emphasize that no single probing-depth range defines peri-implant health; instead, health is defined by absence of erythema, BOP, swelling, and suppuration alongside stable radiographic bone levels.',
        },
        bullets: [
          {
            fa: 'مخاط اطراف ایمپلنت هم‌تراز الیاف عمودی دندان طبیعی در برابر پروب مقاومت نشان نمی‌دهد؛ بنابراین کاوش ملایم همراه با بررسی چرک و مقایسه رادیوگرافیک الزامی است.',
            en: 'Because peri-implant mucosa lacks perpendicular cemental fiber insertion, use ultra-gentle probing and pair clinical BOP/suppuration checks with baseline radiographic comparisons.',
          },
        ],
        sourceIds: ['berglundh-2018-periimplant', 'efp-s3-periimplant-2023'],
      },
      {
        id: 'perio-charting-sec-equipment-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی پروب و ثبت هماهنگ ۶ نقطه‌ای', en: '5. Probe Verification & Charting Workflow Readiness' },
        body: {
          fa: 'پروب UNC-15 (با درجه‌بندی ۱ میلی‌متری و نوارهای سیاه روی ۵، ۱۰ و ۱۵ میلی‌متر) پیش از شروع از نظر صافی بدنه و خوانایی علامت‌ها بررسی می‌شود. رول‌پنبه و جریان هوای ملایم برای خشک کردن ناحیه طوق و رویت CEJ، و چیدمان ثبت صوتی یا دستیار برای جلوگیری از خطای رونویسی آماده می‌گردند.',
          en: 'Verify a straight, clearly calibrated UNC-15 probe (1-mm steps with dark bands at 5, 10, and 15 mm), cotton rolls and gentle air for CEJ exposure, and a charting recorder or assistant for uninterrupted 6-site entry.',
        },
        bullets: [
          {
            fa: 'در تمام ویزیت‌های بعدی از همان مدل پروب استاندارد کلینیک استفاده کنید تا خطای سیستماتیک بین ابزارها حذف شود.',
            en: 'Maintain consistent probe calibration across longitudinal follow-up visits to minimize instrument-related measurement drift.',
          },
        ],
        sourceIds: ['carranza-perio', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'perio-charting-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. تکنیک پروبینگ، محاسبه CAL و پهنای لثه چسبنده', en: '6. Walking-Stroke Technique, CAL Math & Attached Gingiva' },
        body: {
          fa: 'پروب را با تکیه‌گاه محکم انگشتی و موازی محور طولی دندان در شیار قرار دهید و با حرکت پیوسته گام‌به‌گام (Walking stroke) تمام سطوح باکال (MB, B, DB) و لینگوال (ML, L, DL) را بپیمایید. در نواحی بین‌دندانی درست در زیر نقطه تماس، زاویه پروب را اندکی (حدود ۱۰ درجه در منابع آموزشی) متمایل به مرکز بین‌دندانی (Col) قرار دهید تا عمیق‌ترین نقطه کف پاکت خوانده شود. سپس فاصله مارجین لثه تا CEJ و پهنای لثه کراتینیزه تا خط موکوژنژیوال (MGJ) ثبت می‌شود.',
          en: 'Using a firm intraoral fulcrum, keep the probe parallel to the tooth axis and advance with small circumferential walking strokes across MB, B, DB and ML, L, DL zones. Beneath proximal contacts, tilt slightly (~10° per textbook technique) toward the col area to avoid underestimating interproximal defects. Then record gingival margin position relative to CEJ and keratinized tissue width from margin to MGJ.',
        },
        bullets: [
          {
            fa: 'فرمول CAL در حضور تحلیل لثه (مارجین آپیکال‌تر از CEJ): CAL = PD + میزان تحلیل؛ مثال: پاکت ۵ میلی‌متر + تحلیل ۲ میلی‌متر = CAL ۷ میلی‌متر.',
            en: 'CAL with recession (margin apical to CEJ): CAL = PD + recession (e.g., 5 mm PD + 2 mm recession = 7 mm CAL).',
          },
          {
            fa: 'فرمول CAL در بزرگ‌شدگی یا تورم لثه (مارجین کرونال‌تر از CEJ): CAL = PD − فاصله لبه لثه تا CEJ؛ در پاکت کاذب (Pseudopocket) عمق کاوش ۴–۵ میلی‌متر است اما CAL صفر میلی‌متر باقی می‌ماند.',
            en: 'CAL with gingival enlargement/edema (margin coronal to CEJ): CAL = PD minus CEJ-to-margin overlap, distinguishing true attachment loss from pseudopockets (where CAL = 0 mm).',
          },
          {
            fa: 'پهنای لثه چسبنده (Attached Gingiva) = پهنای کل لثه کراتینیزه (از مارجین آزاد تا MGJ) منهای عمق پاکت (PD).',
            en: 'Attached gingiva width = total keratinized tissue width (gingival margin to MGJ) minus probing depth (PD).',
          },
        ],
        sourceIds: ['carranza-perio', 'aap-staging'],
      },
      {
        id: 'perio-charting-sec-quality-control',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت عددی و خوانش تاخیری BOP', en: '7. Arithmetic QC & Delayed BOP Verification' },
        body: {
          fa: 'چارت کامل نباید هیچ دندان موجودی را از قلم بیندازد، جمع یا تفریق CAL باید با PD و تحلیل لثه هم‌خوانی ریاضی داشته باشد، و BOP پس از چند ثانیه مکث در هر ربع ثبت گردد تا خونریزی تاخیری نواحی ملتهب حذف نشود (معیار <۱۰٪ برای سلامت بالینی لثه).',
          en: 'Verify that no present teeth are skipped, CAL values mathematically match PD and CEJ-margin entries, and delayed BOP is scored per quadrant/sextant so subtle bleeding is not missed (clinical health threshold <10% BOP per Chapple et al., 2018).',
        },
        bullets: [
          {
            fa: 'تطبیق نقاط دارای BOP مثبت و پاکت ≥۴ میلی‌متر پایه مستند برای تصمیم‌گیری درمان فاز I یا مراقبت نگهدارنده است.',
            en: 'Identify all BOP-positive ≥4 mm sites cleanly as actionable baseline targets for non-surgical therapy or maintenance.',
          },
        ],
        sourceIds: ['chapple-2018-gingival', 'carranza-perio'],
      },
      {
        id: 'perio-charting-sec-common-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول چارتینگ و راه‌های پیشگیری', en: '8. Common Charting Errors & Prevention' },
        body: {
          fa: 'خطاهای رایج شامل زاویه‌دهی بیش‌ازحد پروب در سطح صاف، توقف پروب روی لبه جرم زیرلثه‌ای، محاسبه نکردن منفی/مثبت بودن مارجین نسبت به CEJ، خوانش فوری BOP پیش از چند ثانیه، و نادیده گرفتن تفاوت ایمپلنت‌ها در چارت است.',
          en: 'Frequent mistakes include over-tilting the probe on facial/lingual walls, stopping on calculus ledges, omitting negative/positive CEJ sign conventions, reading BOP prematurely, and failing to flag dental implants distinctly.',
        },
        bullets: [
          {
            fa: 'در دندان‌های کج (Tilted) یا شلوغی قدامی، محور طولی واقعی ریشه را دنبال کنید تا عدد کاذب ثبت نشود.',
            en: 'Follow the true anatomic root inclination on tilted or crowded teeth rather than holding the probe vertically.',
          },
        ],
        sourceIds: ['carranza-perio'],
      },
      {
        id: 'perio-charting-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی در شرایط دشواری دید CEJ یا روکش‌ها', en: '9. Troubleshooting Obscured CEJ & Crown Margins' },
        body: {
          fa: 'هنگامی که CEJ زیر روکش، ونیر یا پوسیدگی سرویکال پنهان است، از نوک اکسپلورر برای لمس پله احتمالی استفاده کرده یا مارجین ترمیم را به عنوان مرجع ثابت در تمام ویزیت‌ها ثبت کنید. اگر مارجین زیرلثه‌ای است یا خونریزی دید را محدود می‌کند، با ساکشن ملایم و گاز خشک‌کننده عمل کنید.',
          en: 'When crowns or cervical restorations cover the CEJ, record the restoration margin explicitly as the fixed longitudinal reference landmark. Control heavy sulcular bleeding gently with gauze and suction rather than forcing repeated re-insertions.',
        },
        bullets: [
          {
            fa: 'اگر ترمیم دچار اورهنگ شدید است که از حرکت عمودی پروب جلوگیری می‌کند، وجود اورهنگ را به عنوان عامل پلاک‌گیر برای اصلاح ترمیمی ثبت نمایید.',
            en: 'If a severe restorative overhang blocks vertical probe passage, chart it as a plaque-retentive factor requiring restorative correction.',
          },
        ],
        sourceIds: ['carranza-perio', 'jepsen-2018-supracrestal'],
      },
      {
        id: 'perio-charting-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بیمار، کنترل عفونت و کاوش ملایم ایمپلنت', en: '10. Patient Safety, Infection Control & Implant Probing Care' },
        body: {
          fa: 'همواره از دستکش و محافظ چشم استفاده کرده و پیش از کاوش وضعیت ایمنی قلبی بیمار را بررسی کنید. در نواحی اطراف ایمپلنت، با نیروی بسیار سبک عمل کنید و برای جلوگیری از خراش تیتانیوم طبق پروتکل کلینیک و ابزارهای در دسترس، پروب استاندارد یا پلیمری تمیز را به نرمی هدایت نمایید.',
          en: 'Maintain standard CDC PPE and cardiac screening before probing. Around dental implants, use ultra-light probing force to avoid traumatizing delicate mucosal attachments and select probe materials aligned with clinic implant-care protocols.',
        },
        bullets: [
          {
            fa: 'از انتقال چارت آلوده کاغذی یا تماس دستکش خون‌آلود با کیبورد بدون محافظ باریر کنترل عفونت خودداری کنید.',
            en: 'Prevent cross-contamination by using barrier-protected charting keyboards or voice/assistant data entry.',
          },
        ],
        sourceIds: ['cdc-infection', 'berglundh-2018-periimplant', 'aha-2021-ie'],
      },
      {
        id: 'perio-charting-sec-documentation',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی کامل و مقایسه طولی چارت‌ها', en: '11. Chart Archiving & Longitudinal Comparison' },
        body: {
          fa: 'چارت تاریخ‌دار شامل اعداد PD، مارجین/CEJ، CAL، BOP %، چرک، پهنای لثه کراتینیزه، فورکیشن، لقی، نام مرجع جایگزین CEJ (در صورت وجود روکش) و مقایسه سایت‌هایی که تغییر ≥۲ میلی‌متر نشان داده‌اند باید در پرونده ثبت شود.',
          en: 'Archive the dated chart containing 6-site PD, CEJ-to-margin, CAL, BOP %, suppuration, KTW, furcation/mobility grades, alternate crown landmarks, and sites demonstrating longitudinal change for re-evaluation or SPC comparison.',
        },
        bullets: [
          {
            fa: 'ارائه خلاصه قابل فهم تعداد نقاط خونریزی‌دهنده و پاکت‌های عمیق به بیمار، انگیزه پایبندی به بهداشت دهان را افزایش می‌دهد.',
            en: 'Sharing simplified BOP % and pocket trends visually improves patient engagement in home biofilm control.',
          },
        ],
        sourceIds: ['local-clinic-protocol-unverified', 'carranza-perio'],
      },
    ],
    checklistSections: [
      {
        id: 'perio-charting-chk-sec-1',
        title: { fa: 'بخش ۱: تایید وضعیت دندان‌ها، ایمنی و نشانه‌گذاری CEJ', en: 'Section 1: Chart Setup, Medical Safety & CEJ Prep' },
        items: [
          {
            id: 'perio-ch-p1',
            text: {
              fa: 'تطبیق فهرست دندان‌های موجود، کشیده‌شده، ایمپلنت‌ها و روکش‌ها/بریج‌ها روی فرم چارت و آماده‌سازی چارت قبلی در ویزیت پیگیری',
              en: 'Verify present teeth, missing teeth, implants, and crowns/pontics on the charting template and open prior baseline chart if re-evaluating',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-p2',
            text: {
              fa: 'خشک کردن نسبی طوق دندان با گاز و پوآر هوا جهت رویت مستقیم CEJ (یا ثبت مارجین روکش به عنوان مرجع)',
              en: 'Dry cervical surfaces gently with air/gauze for clear CEJ visualization (or designate crown margins as fixed reference)',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-p3',
            text: {
              fa: 'تایید شرایط ایمنی قلبی/پزشکی بیمار پیش از پروبینگ زیرلثه‌ای و اطمینان از خوانایی علامت‌های پروب UNC-15',
              en: 'Confirm cardiac/medical clearance prior to subgingival probing and inspect UNC-15 millimeter bands for legibility',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'aha-2021-ie',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-charting-chk-sec-2',
        title: { fa: 'بخش ۲: ابزار و مدیریت کنترل عفونت چارتینگ', en: 'Section 2: Probe Calibration & Aseptic Recording Setup' },
        items: [
          {
            id: 'perio-ch-arm-1',
            text: {
              fa: 'استفاده از پروب استاندارد UNC-15 (یا پروب پلیمری/سازگار ایمپلنت طبق پروتکل) بدون خمیدگی نوک',
              en: 'Verify straight UNC-15 probe tip (and implant-safe probe if dictated by clinic protocol)',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-arm-2',
            text: {
              fa: 'قرار دادن پوشش محافظ روی صفحه‌کلید/موس یا هماهنگی ثبت‌کننده دستیار جهت جلوگیری از آلودگی متقاطع پرونده',
              en: 'Ensure barrier protection on computer peripherals or dedicated assistant entry to prevent cross-contamination',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-arm-3',
            text: {
              fa: 'تامین راحتی بیمار در نواحی حساس (با ژل موضعی یا بی‌حسی تحت نظر درمانگر در صورت اندیکاسیون) تا قرائت دقیق حاصل شود',
              en: 'Address localized probing tenderness per clinician judgment so flinching does not distort readings',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-charting-chk-sec-3',
        title: { fa: 'بخش ۳: اجرای تکنیک شش‌نقطه‌ای و محاسبه CAL', en: 'Section 3: 6-Site Probing Workflow & CAL Calculation' },
        items: [
          {
            id: 'perio-ch-s1',
            text: {
              fa: 'نگهداری پروب موازی محور ریشه با نیروی سبک و تکیه‌گاه محکم انگشتی داخل دهان',
              en: 'Hold probe parallel to root axis using light probing force and secure intraoral fulcrum',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-s2',
            text: {
              fa: 'پیمایش گام‌به‌گام (Walking stroke) و ثبت عمیق‌ترین عدد در هر ۶ ناحیه (MB, B, DB, ML, L, DL) با زاویه ملایم زیر کانتکت بین‌دندانی',
              en: 'Perform circumferential walking stroke capturing deepest PD in MB, B, DB, ML, L, DL with slight col-area tilt beneath contacts',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ch-s3',
            text: {
              fa: 'ثبت فاصله مارجین لثه تا CEJ (تحلیل آپیکالی یا پوشش کرونالی) و محاسبه دقیق CAL برای تفکیک پاکت کاذب از چسبندگی ازدست‌رفته',
              en: 'Chart gingival margin relative to CEJ (recession vs. overgrowth) and derive true CAL to distinguish pseudopockets from true attachment loss',
            },
            sourceRef: 'aap-staging',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ch-s4',
            text: {
              fa: 'ثبت تاخیری BOP در هر سگمنت، پهنای لثه کراتینیزه (KTW) و کاوش بسیار ملایم ایمپلنت‌ها برای ثبت BOP/چرک',
              en: 'Score delayed BOP per segment, record keratinized tissue width, and probe implants ultra-gently for BOP or suppuration',
            },
            sourceRef: 'berglundh-2018-periimplant',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-charting-chk-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفیت، مقایسه طولی و ثبت پرونده', en: 'Section 4: Quality Verification, Comparison & Archiving' },
        items: [
          {
            id: 'perio-ch-doc-1',
            text: {
              fa: 'بازبینی کامل بودن همه دندان‌ها در چارت و تطبیق ریاضی CAL با اعداد PD و موقعیت مارجین لثه',
              en: 'Audit all present teeth for missed entries and verify CAL arithmetic against PD and CEJ-margin recordings',
            },
            sourceRef: 'carranza-perio',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-ch-doc-2',
            text: {
              fa: 'محاسبه درصد BOP کل دهان (<۱۰٪ به عنوان آستانه سلامت بالینی لثه) و ثبت نقاط دارای پیشرفت یا بهبود نسبت به چارت قبلی',
              en: 'Calculate full-mouth BOP % (<10% clinical gingival health threshold) and highlight progressing or improving sites vs. prior chart',
            },
            sourceRef: 'chapple-2018-gingival',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-ch-doc-3',
            text: {
              fa: 'ذخیره چارت تاریخ‌دار به همراه یادداشت مرجع‌های جایگزین CEJ و عوامل پلاک‌گیر شناسایی‌شده در پرونده بیمار',
              en: 'Archive dated chart with any alternate crown-margin references and local plaque-retentive findings in the patient record',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    qualityControl: [
      { fa: 'انطباق محاسبه ریاضی CAL در تمام سایت‌های دارای تحلیل یا هایپرپلازی لثه و نبود جاافتادگی دندانی در چارت.', en: 'Accurate CAL derivation across all recession and enlargement sites with zero omitted present teeth.' },
      { fa: 'هم‌خوانی درصد BOP ثبت‌شده با وضعیت بالینی و معیار <۱۰٪ در تعریف سلامت بالینی لثه (Chapple 2018).', en: 'Full-mouth BOP % accurately calculated and interpreted against the <10% clinical gingival health threshold.' },
    ],
    safetyNotes: [
      { fa: 'در بیماران دارای ایمپلنت، با نیروی بسیار سبک‌تر از دندان طبیعی کاوش کنید و علائم التهاب یا چرک را در کنار رادیوگرافی پایه بررسی نمایید.', en: 'Probe dental implants with ultra-light pressure and interpret readings alongside baseline radiographs.' },
      { fa: 'همواره تکیه‌گاه محکم انگشتی برقرار کنید تا لغزش پروب به کف شیار یا مخاط آسیبی نرساند.', en: 'Use a stable intraoral finger rest to avoid sudden sulcular or mucosal trauma.' },
    ],
    warnings: [
      { fa: 'تفسیر عمق پاکت بدون موقعیت CEJ می‌تواند بزرگ‌شدگی دارویی یا ادماتوز لثه (پاکت کاذب) را به اشتباه به عنوان پریودنتیت پیشرفته نشان دهد.', en: 'Interpreting probing depth without CEJ position can misclassify drug-influenced or edematous pseudopockets as advanced attachment loss.' },
      { fa: 'اعمال فشار زیاد در پاکت‌های حاد یا ایمپلنت موجب درد بیمار، خونریزی تروماتیک کاذب و خطای تشخیصی می‌شود.', en: 'Excessive force in acutely inflamed pockets or implants causes pain, traumatic bleeding artifacts, and false readings.' },
    ],
    commonMistakes: [
      { fa: 'ندادن زاویه ملایم زیر نقطه تماس و ثبت اعداد کمتر از عمق واقعی پاکت اینترپروگزیمال.', en: 'Failing to tilt gently beneath proximal contacts into the col region, underestimating interproximal defects.' },
      { fa: 'فراموش کردن ثبت پهنای لثه کراتینیزه یا استفاده از پروب‌های متفاوت در ویزیت‌های متوالی.', en: 'Omitting keratinized tissue width or switching probe types across re-evaluation appointments.' },
    ],
    troubleshooting: [
      { fa: 'وقتی مارجین ترمیم روی CEJ قرار دارد، مارجین ترمیم را در یادداشت چارت به عنوان نقطه مرجع ثابت مشخص کنید تا روند تغییرات بعدی دقیق بماند.', en: 'When restorative margins cover the CEJ, document the restoration margin as the fixed reference landmark for longitudinal tracking.' },
      { fa: 'اگر جرم زیرلثه‌ای فراوان مانع عبور پروب است، ناحیه را علامت‌گذاری کرده و پس از دبریدمان اولیه مجدداً چارت نمایید.', en: 'If tenacious calculus blocks probe entry, flag the site and re-chart after initial debridement.' },
    ],
    documentation: [
      { fa: 'ذخیره چارت شش‌نقطه‌ای تاریخ‌دار شامل PD، CEJ-margin، CAL، BOP %، چرک، KTW و فورکیشن/لقی.', en: 'Save dated 6-point chart capturing PD, margin-to-CEJ, CAL, BOP %, suppuration, KTW, and furcation/mobility.' },
      { fa: 'درج نوع پروب استفاده‌شده، نقاط مرجع جایگزین و خلاصه تغییرات طولی در مقایسه با ویزیت قبلی.', en: 'Record probe model used, alternate CEJ landmarks, and longitudinal site changes relative to baseline.' },
    ],
    sourceIds: ['carranza-perio', 'aap-staging', 'chapple-2018-gingival', 'berglundh-2018-periimplant', 'efp-s3-periimplant-2023', 'efp-s3-perio-2020', 'aha-2021-ie', 'cdc-infection', 'local-clinic-protocol-unverified'],
    tags: ['charting', 'cal', 'probing', 'bop', 'peri-implant', 'چارتینگ'],
  }),
];
