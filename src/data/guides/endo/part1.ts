import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ENDODONTICS_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'endo-rct-molar',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-root-canal-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی درمان ریشه استاندارد (دندان مولر)',
      en: 'Root Canal Preparation (Molar Protocol)',
    },
    englishTerminology: 'Root Canal Preparation & NSRCT Overview',
    summary: {
      fa: 'مرجع ساختاریافته درمان ریشه غیرجراحی در دندان‌های مولر از ارزیابی قابلیت ترمیم و آناتومی پیچیده کانال‌ها تا ایزولاسیون رابردم، پاکسازی شیمیایی-مکانیکی، آبچوریشن و سیل فوری تاجی.',
      en: 'Comprehensive nonsurgical molar root canal workflow covering restorability triage, complex molar canal anatomy, rubber dam asepsis, chemomechanical debridement, obturation, and immediate coronal sealing.',
    },
    description: {
      fa: 'پروتکل کامل و مرحله‌به‌مرحله درمان ریشه غیرجراحی در مولرهای فک بالا و پایین با تاکید بر یافتن کانال‌های اضافی (MB2 / کانال چهارم)، کنترل طول کارکرد، هم‌افزایی شستشو و شکل‌دهی، و پیشگیری از شکستگی تاجی پس از درمان.',
      en: 'End-to-end nonsurgical endodontic protocol for maxillary and mandibular molars emphasizing extra-canal detection (MB2/fourth canal), working length precision, chemomechanical synergy, and post-treatment coronal protection.',
    },
    purpose: {
      fa: 'کاهش بار میکروبی و حذف بافت پالپی عفونی یا نکروتیک از سیستم چندریشه‌ای کانال‌ها، پیشگیری از حوادث حین کار (پرفوراسیون، شکستگی فایل، اکستروژن شستشو) و آماده‌سازی دندان برای بازسازی پروتزی بادوام.',
      en: 'Eliminate microbial biofilm and necrotic pulp tissue across multi-rooted canal systems while preventing iatrogenic complications (perforation, file separation, irrigant extrusion) and preserving structural dentin for durable restoration.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 65,
    icon: 'Activity',
    indications: [
      {
        fa: 'پالپیت غیرقابل برگشت علامت‌دار یا بدون علامت در مولر با ساختار تاجی کافی برای برقراری Ferrule و قابلیت ترمیم قطعی',
        en: 'Symptomatic or asymptomatic irreversible pulpitis in a molar with adequate coronal structure (ferrule) for predictable restoration',
      },
      {
        fa: 'نکروز پالپ همراه با پریودنتیت اپیکال علامت‌دار، آبسه اپیکال یا ضایعه پریاپیکال مزمن در مولر قابل نگهداری از نظر پریودنتال',
        en: 'Pulp necrosis with symptomatic or asymptomatic apical periodontitis or chronic apical abscess in a periodontally maintainable molar',
      },
      {
        fa: 'نیاز پروتزی قطعی به فضای داخل کانالی (پست/کور) پس از ارزیابی توزیع نیرو و سلامت بافت نگهدارنده',
        en: 'Intentional endodontic therapy required for intraradicular retention after confirming periodontal and restorative prognosis',
      },
    ],
    contraindications: [
      {
        fa: 'دندان غیرقابل ترمیم به دلیل پوسیدگی عمیق زیرلثه‌ای بدون امکان افزایش طول تاج، یا شکستگی عمودی ریشه (VRF) تاییدشده',
        en: 'Non-restorable tooth structure lacking feasible ferrule or confirmed vertical root fracture (VRF)',
      },
      {
        fa: 'تخریب شدید استخوانی و لقی پیشرونده پریودنتال غیرقابل کنترل یا عدم ارزش استراتژیک دندان در طرح درمان جامع',
        en: 'Severe unmanageable periodontal bone loss or non-strategic tooth lacking functional occlusal value',
      },
      {
        fa: 'عدم امکان ایزولاسیون ایمن با رابردم یا شرایط پزشکی ناپایدار نیازمند مشاوره و کنترل پیش از درمان (مانند انفارکتوس اخیر یا تریسموس شدید)',
        en: 'Inability to establish safe rubber dam isolation or unstable systemic status requiring prior medical clearance or trismus resolution',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی میزان باز شدن دهان (حداقل فضای عمودی بین قوس‌ها در خلفی) و کشسانی گونه برای ورود مستقیم فایل به مولرهای دوم و سوم',
        en: 'Measure inter-arch vertical opening and buccal cheek retraction capacity to verify rotary/hand file access in second molars',
      },
      {
        fa: 'ثبت کامل شرح حال سیستمیک، آلرژی به لاتکس/مواد بی‌حسی/هیپوکلریت، مصرف آنتی‌کوآگولانت‌ها یا بیس‌فسفونات‌ها و کنترل اضطراب بیمار',
        en: 'Review systemic medical history, latex/anesthetic/irrigant sensitivities, antithrombotic therapy, and dental anxiety management needs',
      },
      {
        fa: 'انجام حداقل دو آزمون تشخیصی عینی (تست سرما، تست الکتریکی پالپ، ضربه، لمس پریاپیکال، پروبینگ نقطه‌ای جهت رد ترک عمودی)',
        en: 'Document objective diagnostic testing (cold/EPT sensibility, percussion, palpation, and narrow isolated periodontal probing to rule out VRF)',
      },
    ],
    requiredInstruments: [
      { fa: 'ست معاینه (آینه Front-Surface، پنس قفل‌دار، سوند و پروب پریودنتال برای رد پاکت عمیق تک‌نقطه‌ای)', en: 'Diagnostic kit (front-surface mirror, locking pliers, explorer, periodontal probe for isolated crack defects)' },
      { fa: 'ست کامل رابردم (فریم رادیولوسنت، پانچ، فورسپس، کلمپ مولر بالدار/بدون بال با نخ ایمنی)', en: 'Full rubber dam kit (radiolucent frame, punch, forceps, winged/wingless molar clamps with floss tie)' },
      { fa: 'توربین و آنگل، فرز الماسی روند #2/#4 و فرز غیربرنده سرصاف Endo-Z', en: 'High/low-speed handpieces, #2/#4 round diamond burs, and safe-ended Endo-Z bur' },
      { fa: 'اکسپلورر اندو DG-16، قاشقک ساق‌بلند اندو و لوپ/بزرگنمایی با نور هم‌محور', en: 'DG-16 endodontic explorer, long-shank endo excavator, and coaxial magnification' },
      { fa: 'اپکس لوکیتور الکترونیک کالیبره‌شده، خط‌کش میلی‌متری اندو و هولدر رادیوگرافی سازگار با رابردم', en: 'Calibrated electronic apex locator (EAL), sterile endo gauge, and endo radiograph holder' },
      { fa: 'فایل‌های دستی K-File/C-Pilot (#08 تا #25)، اندوموتور کنترل گشتاور و ست فایل‌های NiTi', en: 'Hand K/C-Pilot files (#08–#25), torque-controlled endomotor, and NiTi shaping system' },
      { fa: 'اسپریدر/پلاگرهای مدرج، خط‌کش کالیبراسیون گوتاپرکا و سرسوزن‌های شستشو ۳۰G دریچه جانبی', en: 'Calibrated pluggers/spreaders, gutta-percha sizing gauge, and 30G side-vented irrigation needles' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-dg16', 'inst-endo-files', 'inst-mirror-pliers'],
    materials: [
      { fa: 'هیپوکلریت سدیم تازه (در ظرف مات، سرنگ برچسب‌دار با استاپ عمق)', en: 'Fresh sodium hypochlorite (NaOCl, opaque bottle, labeled Luer-Lock syringe with depth stop)' },
      { fa: 'محلول کیلیت‌کننده EDTA ۱۷٪ و نرمال سالین استریل جهت شستشوی واسط', en: '17% EDTA chelating solution and sterile normal saline for intermediate rinses' },
      { fa: 'ژل روان‌کننده EDTA (برای نفوذ اولیه)، خمیر هیدروکسید کلسیم (در موارد چندجلسه‌ای)', en: 'EDTA lubricant gel (initial scouting) and calcium hydroxide paste (when multi-visit indicated)' },
      { fa: 'کن‌های گوتاپرکا و پیپرپوینت استریل هم‌تیپر، سیلر اپوکسی رزین یا بایوسرامیک کلسیم سیلیکات', en: 'Matched-taper gutta-percha cones, sterile paper points, and epoxy resin or bioceramic sealer' },
      { fa: 'نوار PTFE استریل، رزین لیکوئید دام و ماده بیلدآپ/پانسمان موقت (Cavit یا RMGI)', en: 'Sterile PTFE spacer, light-cured liquid dam block-out, and RMGI/composite pre-endo buildup or Cavit' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta', 'mat-rmgi'],
    equipmentPreparation: [
      { fa: 'بررسی سلامت کولانت آبی توربین، عملکرد مکش جراحی/اندو و بررسی اتصال سالم کابل‌های اپکس لوکیتور', en: 'Verify handpiece coolant spray, high-volume/micro-suction, and intact apex locator probe/lip-clip continuity' },
      { fa: 'تنظیم برنامه سرعت (RPM) و حداکثر گشتاور (Torque) اندوموتور مطابق دقیق IFU سیستم فایل NiTi انتخابی', en: 'Program endomotor RPM and torque ceiling strictly per the selected NiTi file manufacturer IFU' },
      { fa: 'جداسازی فیزیکی سرنگ‌های بی‌حسی از سرنگ‌های Luer-Lock برچسب‌دار شستشو با قراردادن استاپ عمق روی سوزن (جهت تنظیم ۱–۲ میلی‌متر کوتاه‌تر از WL پس از تعیین طول کارکرد)', en: 'Separate anesthetic syringes physically from labeled Luer-Lock irrigation syringes fitted with depth stops (adjusted 1–2 mm short of verified WL once measured)' },
    ],
    contentSections: [
      {
        id: 'endo-rct-molar-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تعریف، مبنای بیولوژیک و هدف درمانی در مولرها', en: '1. Clinical Purpose & Biological Rationale in Molars' },
        body: {
          fa: 'درمان ریشه غیرجراحی (NSRCT) در دندان‌های مولر با هدف حذف میکروارگانیسم‌ها، بیوفیلم باکتریایی و بقایای بافت پالپی از شبکه سه‌بعدی کانال‌ها، ایستموس‌ها و توبول‌های عاجی و سپس مسدودسازی سه‌بعدی فضای پاکسازی‌شده انجام می‌شود تا التهاب پریاپیکال التیام یابد و دندان عملکرد جویدن را حفظ کند.',
          en: 'Nonsurgical root canal treatment (NSRCT) in molars aims to eliminate microbial biofilm, necrotic debris, and antigenic byproducts across interconnected canals, isthmuses, and lateral ramifications, followed by three-dimensional obturation and immediate coronal sealing to resolve or prevent apical periodontitis.',
        },
        clinicalNote: {
          fa: 'موفقیت بلندمدت مولر درمان‌ریشه‌شده به همان اندازه که به پاکسازی اپیکال وابسته است، به جلوگیری از نشت میکروبی تاجی (Coronal Seal) و حفاظت از کاسپ‌ها در برابر شکستگی متکی است.',
          en: 'Long-term molar survival depends equally on apical chemomechanical disinfection and timely coronal sealing/cuspal coverage to prevent microleakage and vertical fracture.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rct-molar-sec-anatomy',
        domain: 'patientAssessment',
        title: { fa: '۲. آناتومی اختصاصی مولرها و الگوهای کانال‌های اضافی', en: '2. Molar Root & Canal Anatomy Considerations' },
        body: {
          fa: 'مولرها شایع‌ترین محل خطای تشخیصی به دلیل تنوع آناتومیک و هم‌پوشانی رادیوگرافیک ریشه‌ها هستند. شناخت نقشه دهانه کانال‌ها پیش از تراش دسترسی از جا انداختن کانال و سوراخ‌شدگی کف پالپ جلوگیری می‌کند.',
          en: 'Molars account for the highest frequency of missed canals and procedural errors due to overlapping radiographic roots and variable canal configurations. Anticipating orifice geometry before access prevents missed anatomy and furcal perforation.',
        },
        bullets: [
          {
            fa: 'مولر اول بالا معمولاً ۳ ریشه و ۴ کانال دارد؛ کانال MB2 در اکثر موارد مزیوپالاتال‌تر از خط واصل MB1 به پالاتال و اغلب زیر طاق عاجی قرار می‌گیرد.',
            en: 'Maxillary first molars frequently possess 4 canals; the MB2 orifice typically lies mesial and slightly palatal to an imaginary line between MB1 and palatal orifices beneath a dentin shelf.',
          },
          {
            fa: 'مولر اول پایین معمولاً دارای ۲ ریشه (مزیال با دو کانال MB و ML و دیستال با ۱ یا ۲ کانال) است و در برخی بیماران ریشه سوم دیستولینگوال (Radix Entomolaris) یا کانال مزیال میانی (Middle Mesial) دیده می‌شود.',
            en: 'Mandibular first molars commonly present two roots with MB/ML and one or two distal canals, with occasional radix entomolaris (distolingual root) or middle mesial canal variants.',
          },
          {
            fa: 'دیواره دیستال ریشه مزیال مولر پایین و دیواره پالاتال ریشه MB مولر بالا («منطقه خطر» رو به فورکیشن) ضخامت عاجی اندکی دارند و در برابر فایلینگ تهاجمی آسیب‌پذیرند.',
            en: 'The furcation-facing concavity (distal aspect of mandibular mesial roots; palatal aspect of maxillary MB roots) is a thin danger zone vulnerable to strip perforation.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-rct-molar-sec-indications',
        domain: 'indications',
        title: { fa: '۳. معیارهای انتخاب بیمار و ارزیابی قابلیت نگهداری دندان', en: '3. Case Selection, Restorability & Contraindications' },
        body: {
          fa: 'پیش از آغاز درمان ریشه، باید قابلیت بازسازی تاج، نسبت تاج به ریشه، هم‌راستایی اکلوژن و ریسک شکستگی ارزیابی شود. باز کردن حفره دسترسی در دندانی که فاقد ساختار قابل ترمیم است، زمان و اعتماد بیمار را هدر می‌دهد.',
          en: 'Confirm structural restorability, periodontal attachment, and occlusal feasibility before initiating endodontics; entering a non-restorable tooth compromises patient care.',
        },
        bullets: [
          {
            fa: 'حذف پوسیدگی قبل از دسترسی (Caries Excavation): تمام پوسیدگی و ترمیم‌های ترک‌خورده/نشت‌دار را بردارید تا میزان عاج سالم باقیمانده برای برقراری Ferrule ترمیمی نهایی (طبق ارزیابی پروتزی) عینی سنجیده شود.',
            en: 'Perform pre-endodontic caries excavation to evaluate remaining sound axial tooth structure and restorative ferrule feasibility before committing to RCT.',
          },
          {
            fa: 'در صورت نبود یک یا چند دیواره محوری، ابتدا دیواره موقت با کامپوزیت یا RMGI بسازید تا کلمپ رابردم پایدار بماند و حوضچه هیپوکلریت درون اتاق پالپ حفظ شود.',
            en: 'Build up missing axial walls with composite or RMGI prior to clamping so the rubber dam seals reliably and retains an irrigant reservoir.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rct-molar-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۴. کنتراندیکاسیون‌ها و محدودیت‌های درمانی', en: '4. Contraindications & Clinical Limitations' },
        body: {
          fa: 'وجود پاکت پریودنتال باریک و عمیق در یک نقطه (Isolated Deep Probing) همراه با رادیولوسنسی J-شکل اطراف ریشه، قویاً مطرح‌کننده شکستگی عمودی ریشه است که پیش‌آگهی درمان ریشه در آن ناموفق خواهد بود.',
          en: 'An isolated narrow deep periodontal defect coupled with a J-shaped periradicular radiolucency strongly indicates vertical root fracture, where NSRCT is contraindicated.',
        },
        bullets: [
          {
            fa: 'تغییر فرم و کلسیفیکاسیون شدید کانال یا انحنای دوگانه (S-curve) در مولر دوم ممکن است نیازمند بزرگنمایی میکروسکوپ و ارجاع به متخصص اندودانتیکس باشد.',
            en: 'Severe canal obliteration, sharp S-curves, or limited posterior opening in second molars may warrant specialist referral with dental operating microscope support.',
          },
          {
            fa: 'رادیوگرافی دو‌بعدی استاندارد می‌تواند انحنای باکولینگوال ریشه یا ضایعات کوچک استخوان اسفنجی را پنهان کند؛ در ابهام تشخیصی، CBCT با فیلد محدود در نظر گرفته می‌شود.',
            en: 'Standard 2D periapicals miss buccolingual curvatures and early cancellous lesions; small-FOV CBCT may clarify complex anatomy when justified.',
          },
        ],
        sourceIds: ['cohen-endo', 'white-pharoah-rad'],
      },
      {
        id: 'endo-rct-molar-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تجهیزات، بی‌حسی و ایزولاسیون پیش از ورود', en: '5. Pre-Entry Anesthesia, Equipment & Aseptic Isolation' },
        body: {
          fa: 'بی‌حسی ناکافی در مولر پایین با پالپیت حاد («Hot Tooth») یکی از موانع اصلی کنار یونیت است. پیش از نصب رابردم از بی‌حسی عمقی و صحت تجهیزات الکترونیک اطمینان یابید.',
          en: 'Achieving profound pulpal anesthesia in inflamed mandibular molars and calibrating electronic hardware prior to chamber entry prevents intraoperative pain interruptions.',
        },
        bullets: [
          {
            fa: 'تست بی‌حسی لیپ-سیگناژ به تنهایی نشانگر بی‌حسی پالپ ملتهب نیست؛ در مولرهای پایین با پالپیت حاد، تکرار تست سرما و آماده‌باش تزریق کمکی باکال/PDL/داخل پالپی را پیش‌بینی کنید.',
            en: 'Lip numbness does not guarantee pulpal anesthesia in hot mandibular molars; re-test with cold and stage supplemental buccal infiltration, PDL, or intrapulpal backup.',
          },
          {
            fa: 'کلمپ رابردم باید پیش از ورود به دهان با نخ دندان بلند به کمان (Bow) گره بخورد و شیت روی فریم رادیولوسنت نصب شود.',
            en: 'Tie a long floss safety ligature to the clamp bow before intraoral insertion and mount the dam onto a radiolucent frame.',
          },
        ],
        sourceIds: ['malamed-anesthesia', 'aae-endo'],
      },
      {
        id: 'endo-rct-molar-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی بالینی و هم‌افزایی شیمیایی-مکانیکی', en: '6. Clinical Workflow & Chemomechanical Synergy' },
        body: {
          fa: 'درمان ریشه مولر یک زنجیره پیوسته است: دسترسی خط مستقیم تنش روی فایل را کم می‌کند، تعیین طول الکترونیک + رادیوگرافیک حدود کار را تثبیت می‌کند، ایجاد Glide Path خطر شکستگی روتاری را کاهش می‌دهد و شستشوی مداوم بخش‌های دست‌نخورده ایستموس را ضدعفونی می‌نماید.',
          en: 'Each phase depends on the prior step: straight-line access eliminates coronal deflection, combined EAL + radiographic length prevents over-instrumentation, manual glide path protects NiTi instruments, and active irrigation disinfects fins unreachable by files.',
        },
        bullets: [
          {
            fa: 'از قوانین کف پالپ کراسنر-رنکو پیروی کنید و با دنبال کردن خطوط تیره رشد کف اتاق پالپ، ناحیه مزیوپالاتال از MB1 را زیر بزرگنمایی بدون آسیب به کف پالپ برای یافتن MB2 کاوش نمایید.',
            en: 'Follow Krasner-Rankow dark developmental floor lines and trough cautiously mesiopalatally from MB1 under magnification to uncover MB2 without gouging the pulp floor.',
          },
          {
            fa: 'تا زمانی که فایل دستی #10/#15 به نرمی به طول کارکرد کامل نرسیده (Glide Path)، هیچ فایل شکل‌دهنده روتاری را وارد کانال نکنید.',
            en: 'Never advance shaping rotary NiTi files until a #10/#15 hand file establishes a smooth, reproducible glide path to full working length.',
          },
          {
            fa: 'حین شکل‌دهی از حرکت‌های کوتاه رفت‌وبرگشتی بدون فشار (معمولاً ۲ تا ۳ پیشروی کوتاه یا مطابق IFU سیستم منتخب) پیش از خروج فایل، تمیز کردن شیارها و شستشو با NaOCl استفاده کنید.',
            en: 'Limit rotary insertions to brief passive pecking strokes (typically 2–3 passes or per the selected file IFU); withdraw to wipe flutes and replenish fresh NaOCl.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-rct-molar-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت در هر مرحله', en: '7. Staged Quality Control Checkpoints' },
        body: {
          fa: 'کنترل کیفی مرحلهای (پس از دسترسی، پس از تعیین طول، هنگام تست مستر کن و پس از آبچوریشن) از انباشت خطاهای میلی‌متری در درمان چندکاناله مولرها جلوگیری می‌کند.',
          en: 'Validating objective checkpoints after access, working length, master-cone fit, and obturation prevents compounding millimeter errors across multiple molar canals.',
        },
        bullets: [
          {
            fa: 'رادیوگرافی مستر کن پیش از سیلرگذاری، نشان‌دهنده نشست دقیق کن در تنگی اپیکال بدون کوتاهی یا اکستروژن همراه با Tug-Back واقعی است.',
            en: 'Pre-sealer master-cone radiograph confirms seated apical fit at working length without under- or over-extension, paired with true apical tug-back.',
          },
          {
            fa: 'رادیوگرافی پایانی با زاویه مناسب، تراکم همگن پرکردگی تا انتهای طول کارکرد و سیل فوری تاجی عاری از حباب را نشان می‌دهد.',
            en: 'Final post-obturation radiograph confirms homogeneous fill density to working length and a void-free immediate coronal seal.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rct-molar-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در درمان ریشه مولر و پیشگیری', en: '8. Common Molar Errors & Prevention' },
        body: {
          fa: 'مولرها بیشترین نرخ خطاهای آناتومیک و مکانیکی را دارند که اغلب با عجله در دسترسی و حذف مراحل پایه رخ می‌دهند.',
          en: 'Molars experience the highest rate of missed anatomy and procedural errors when foundational access and glide-path steps are rushed.',
        },
        bullets: [
          {
            fa: 'جا انداختن کانال MB2 یا کانال دیستال دوم به دلیل دسترسی محدود یا باقی‌ماندن مثلث عاجی روی دهانه کانال.',
            en: 'Missing MB2 or a second distal canal due to under-extended mesial access or unremoved coronal dentin shelves.',
          },
          {
            fa: 'سوراخ‌شدگی کف پالپ با فرز روند یا ایجاد Strip Perforation در دیواره خطر فورکیشن با برسینگ تهاجمی.',
            en: 'Gouging the pulp floor with round burs or stripping the thin furcal danger zone through aggressive inner-wall filing.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-rct-molar-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی موانع حین درمان (کانال کلسیفیه، پله، خونریزی)', en: '9. Intraoperative Troubleshooting (Calcification, Ledge, Bleeding)' },
        body: {
          fa: 'هنگام برخورد با انسداد مسیر یا خونریزی غیرمنتظره، توقف کار روتاری و ارزیابی مجدد از آسیب غیرقابل برگشت جلوگیری می‌کند.',
          en: 'Halting rotary files immediately upon resistance and diagnosing the obstruction prevents irreversible ledging or separation.',
        },
        bullets: [
          {
            fa: 'عدم عبور فایل از مسیر: شستشوی فراوان با NaOCl، بررسی احتمال پله با خم کردن ملایم نوک فایل #08/#10 و بازگرداندن Glide Path پیش از ادامه روتاری.',
            en: 'Resistance during shaping: flush debris thoroughly, explore gently with a pre-curved #08/#10 hand file to bypass any ledge or dentin plug, and re-verify WL.',
          },
          {
            fa: 'خونریزی مقاوم حین کار: بررسی باقی‌ماندن بافت پالپی زنده، پرفوراسیون احتمالی کف یا دیواره (نیازمند ترمیم بایوسرامیک) یا نشت بزاق از زیر کلمپ رابردم.',
            en: 'Persistent canal bleeding: rule out residual inflamed pulp tags, occult furcal perforation, or salivary seepage past a leaking clamp.',
          },
        ],
        sourceIds: ['ingle-endo', 'cohen-endo'],
      },
      {
        id: 'endo-rct-molar-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی بیمار و مدیریت حادثه شستشو', en: '10. Patient Safety & Irrigant Extrusion Protocol' },
        body: {
          fa: 'ایمنی در درمان ریشه مولر متکی بر ایزولاسیون بدون وقفه رابردم، شستشوی بدون فشار با سوزن دریچه جانبی و پایش سیکل خستگی فایل‌ها است.',
          en: 'Molar endodontic safety requires uninterrupted rubber dam isolation, passive side-vented irrigation below positive binding pressure, and strict file fatigue tracking.',
        },
        bullets: [
          {
            fa: 'در صورت درد ناگهانی شدید، خونریزی پرفشار یا تورم فوری صورت حین تزریق NaOCl، شستشو را متوقف کرده با سالین آبکشی کنید و مراقبت حمایتی/ارجاعی مطابق پروتکل کلینیک انجام دهید.',
            en: 'On suspected NaOCl extrusion (sudden severe pain, rapid swelling, profuse hemorrhage), halt injection immediately, rinse with sterile saline, and manage/escalate per institutional protocol.',
          },
          {
            fa: 'حفاظت چشمی بیمار و تیم در تمام مراحل دسترسی، اکتیواسیون شستشو و برش حرارتی گوتاپرکا الزامی است.',
            en: 'Maintain protective eyewear for patient and clinicians throughout access, irrigant activation, and heat obturation.',
          },
        ],
        sourceIds: ['aae-endo', 'ingle-endo', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'endo-rct-molar-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی کامل پرونده و طرح بازسازی تاجی', en: '11. Clinical Documentation & Post-Endo Restorative Plan' },
        body: {
          fa: 'ثبت دقیق جزئیات درمان امکان پیگیری پیش‌آگهی و تداوم صحیح درمان توسط دندانپزشک ترمیم‌کننده را فراهم می‌سازد.',
          en: 'Thorough charting preserves legal traceability and guides the restoring clinician on ferrule, build-up, and cuspal protection.',
        },
        bullets: [
          {
            fa: 'ثبت تعداد و نام کانال‌ها، نقاط مرجع تاجی، طول کارکرد (WL)، سایز و تیپر اپیکال نهایی، داروها/شستشودهنده‌ها و نوع سیلر/پانسمان.',
            en: 'Chart all identified canals, coronal reference landmarks, working lengths, master apical size/taper, irrigants/medicaments, sealer type, and temporary restoration.',
          },
          {
            fa: 'گزارش صریح هرگونه رخداد حین کار (مانند فایل شکسته یا انحراف جزئی) و توصیه مکتوب زمان‌بندی روکش/انله محافظ کاسپ.',
            en: 'Document any intraoperative complication transparently and provide a clear timeline for definitive cuspal-coverage restoration.',
          },
        ],
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-rct-p1',
        text: { fa: 'بررسی رادیوگرافی اولیه برای تعداد ریشه‌ها، انحنای کانال‌ها و احتمال کانال‌های اضافی', en: 'Review pre-op radiograph for root number, canal curvature, and additional anatomy' },
        detail: { fa: 'با تغییر زاویه افقی تیوب (SLOB) ریشه‌های هم‌پوشان و مسیر MB2 یا ریشه سوم دیستولینگوال را پیش‌بینی کنید.', en: 'Use shifted radiographs where indicated to anticipate overlapping roots, MB2, or radix entomolaris anatomy.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-rct-p2',
        text: { fa: 'تست حیات پالپ و ایجاد بی‌حسی موضعی عمقی پیش از ایزولاسیون', en: 'Confirm pulp sensibility and deliver profound local anesthesia' },
        detail: { fa: 'در مولرهای پایین با پالپیت حاد، آمادگی برای تزریق‌های کمکی (باکال ارتیکائین، اینترالیگامنتری یا داخل پالپی) را پیش‌بینی کنید.', en: 'For hot mandibular molars, prepare supplemental buccal infiltration, PDL, or intrapulpal anesthesia prior to pulp exposure.' },
        sourceRef: 'malamed-anesthesia',
      },
      {
        id: 'endo-rct-p3',
        text: { fa: 'حذف کامل پوسیدگی، بازسازی دیواره مفقود و نصب رابردم با سیل کامل', en: 'Remove caries, perform pre-endo buildup if needed, and place leak-free rubber dam' },
        detail: { fa: 'کمان کلمپ را با نخ دندان ایمن کنید و درزهای ریز طوق را با لیکوئید دام بپوشانید.', en: 'Tie safety floss to the clamp bow and seal cervical micro-gaps with light-cured liquid barrier.' },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
        sourceRef: 'aae-endo',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-rct-s1',
        text: { fa: 'ایجاد حفره دسترسی مستقیم بدون آسیب به کف اتاق پالپ', en: 'Establish straight-line access while preserving pulp floor anatomy' },
        detail: { fa: 'پس از برداشت کامل سقف و شاخک‌های پالپی، دیواره‌ها را با فرز غیربرنده Endo-Z هموار کنید.', en: 'After complete chamber unroofing, refine axial walls with safe-ended Endo-Z without touching the dark pulp floor.' },
        educationalNote: { fa: 'تبعیت از قوانین آناتومی کف پالپ کراسنر-رنکو احتمال پرفوراسیون کف و جا افتادن کانال MB2 را به شدت کاهش می‌دهد.', en: 'Applying Krasner-Rankow floor anatomy laws prevents furcal gouging and missed MB2 canals.' },
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-rct-s2',
        text: { fa: 'شناسایی دهانه کانال‌ها با DG-16 و تعیین طول کارکرد الکترونیک + رادیوگرافیک', en: 'Locate orifices with DG-16 and confirm working length electronically + radiographically' },
        detail: { fa: 'رطوبت اضافی اتاق پالپ را خشک کنید تا مدار اپکس لوکیتور اتصال کوتاه ندهد و رفرنس پوینت هر کانال را جداگانه ثبت نمایید.', en: 'Blot excess chamber irrigant for stable EAL readings and chart individual coronal reference points per canal.' },
        instrumentRef: 'inst-dg16',
        critical: true,
      },
      {
        id: 'endo-rct-s3',
        text: { fa: 'ایجاد Glide Path (#10–#15) و شکل‌دهی تدریجی همراه شستشوی مداوم NaOCl و حذف اسمیرلیر با EDTA', en: 'Establish #10–#15 glide path and shape progressively with continuous NaOCl irrigation and final 17% EDTA rinse' },
        detail: { fa: 'از وارد کردن فشار به منطقه خطر فورکیشن خودداری کرده، بین هر تعویض فایل شستشو دهید و پاتنسی اپیکال را ملایم حفظ کنید.', en: 'Brush away from the furcal danger zone, maintain gentle apical patency, and irrigate copiously between instrument passes.' },
        warning: { fa: 'سوزن شستشو را در کانال قفل نکنید و همواره بر اساس IFU فایل NiTi از سرعت و گشتاور مجاز تبعیت کنید.', en: 'Never wedge the irrigation needle; follow the NiTi manufacturer IFU strictly for torque and speed settings.' },
        instrumentRef: 'inst-endo-files',
        materialRef: 'mat-naocl',
      },
      {
        id: 'endo-rct-s4',
        text: { fa: 'خشک کردن با پیپرپوینت، تست مستر کن رادیوگرافیک، آبچوریشن و ثبت رادیوگرافی نهایی', en: 'Dry with paper points, verify master cone radiographically, obturate, and capture final radiograph' },
        detail: { fa: 'پس از آبچوریشن، گوتاپرکا را تا سطح دهانه کانال قطع کرده و دیواره‌های اتاق پالپ را از باقیمانده سیلر پاک کنید.', en: 'Trim gutta-percha cleanly to orifice level and wipe excess sealer from chamber walls before sealing.' },
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-rct-s5',
        text: { fa: 'ایجاد سیل فوری تاجی (بیلدآپ باندشونده یا PTFE + پانسمان ۳.۵–۴ میلی‌متری) و تنظیم اکلوژن جهت پیشگیری از شکستگی', en: 'Place immediate coronal barrier/seal (bonded core or PTFE + 3.5–4 mm temporary) and relieve heavy occlusal contacts' },
        detail: { fa: 'به بیمار لزوم ارجاع سریع برای ترمیم قطعی محافظ کاسپ (روکش/اونله) را توضیح دهید.', en: 'Advise prompt scheduling for definitive cuspal-coverage restoration to prevent post-RCT vertical fracture.' },
        materialRef: 'mat-rmgi',
      },
    ],
    qualityControl: [
      { fa: 'یافتن و پاکسازی تمام کانال‌های قابل انتظار (از جمله بررسی سیستماتیک MB2 در مولر بالا)', en: 'Systematic search and negotiation of all expected canals including maxillary MB2' },
      { fa: 'تایید تاگ‌بک (Tug-back) و طول رادیوگرافیک مستر کن پیش از سیلرگذاری', en: 'Confirm master cone tug-back and radiographic length prior to sealer placement' },
      { fa: 'رادیوگرافی نهایی با پرشدگی متراکم هم‌طول با تنگی اپیکال، بدون حفره و با سیل تاجی استاندارد', en: 'Post-obturation radiograph demonstrating dense homogeneous fill to working length and sealed access' },
    ],
    safetyNotes: [
      {
        fa: 'در تمام مراحل درمان ریشه، نصب رابردم برای پیشگیری از آسپیراسیون فایل و آسیب مخاطی هیپوکلریت الزامی است.',
        en: 'Rubber dam isolation is mandatory throughout treatment to prevent instrument aspiration and NaOCl mucosal injury.',
      },
      {
        fa: 'پیش از کاربرد هر فایل NiTi شیارهای آن را از نظر پیچ‌خوردگی یا شکستگی میکروسکوپی بازرسی کنید.',
        en: 'Inspect NiTi file flutes for unwinding or distortion prior to every canal insertion.',
      },
    ],
    warnings: [
      {
        fa: 'بروز درد ناگهانی شدید، خونریزی فعال یا تورم فوری هنگام شستشو نشانه احتمالی اکستروژن هیپوکلریت است؛ تزریق را فوراً متوقف کنید.',
        en: 'Sudden sharp pain, profuse canal hemorrhage, or rapid swelling during irrigation signals suspected NaOCl extrusion—stop immediately.',
      },
    ],
    commonMistakes: [
      {
        fa: 'جا انداختن کانال MB2 در مولرهای فک بالا به دلیل دسترسی کوتاه در مزیال یا تمیز نکردن طاق عاجی روی دهانه.',
        en: 'Missing the MB2 canal in maxillary molars due to insufficient mesial outline or unremoved dentin shelf.',
      },
      {
        fa: 'گشاد کردن افراطی دیواره رو به فورکیشن (Danger Zone) با فایل‌های بزرگ یا گیتس گلیدن که موجب Strip Perforation می‌شود.',
        en: 'Over-flaring furcation-facing canal walls leading to strip perforation in curved molar roots.',
      },
      {
        fa: 'تاخیر طولانی در ترمیم تاجی نهایی پس از درمان ریشه و بروز ریزنشت باکتریایی یا شکستگی عمودی کاسپ.',
        en: 'Delaying definitive coronal coverage, exposing the root filling to microleakage and catastrophic cusp fracture.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت انسداد یا کلسیفیکاسیون دهانه MB2: تراش بسیار محافظه‌کارانه مزیوپالاتال طاق عاجی تحت دید بزرگنمایی با تیپ اولتراسونیک ظریف با پالس‌های کوتاه یا خنک‌کاری هوا/آب مطابق IFU (پرهیز از حرارت ممتد بدون آب)، همراه ژل EDTA و کاوش ملایم با فایل C-Pilot.', en: 'For calcified MB2 orifices: trough cautiously mesiopalatally under magnification using fine ultrasonic tips in brief intermittent passes with appropriate air/water cooling per tip IFU to avoid thermal injury, alongside EDTA gel and gentle C-Pilot scouting.' },
      { fa: 'در صورت مقاومت بی‌حسی در مولر پایین زنده («Hot Tooth»): تزریق مکمل اینفیلیتراسیون باکال، بلاک جایگزین، تزریق PDL یا داخل پالپی پس از باز شدن کوچک شاخک پالپی.', en: 'For persistent sensitivity in hot mandibular molars: add supplemental buccal infiltration, PDL, intraosseous, or brief high-pressure intrapulpal anesthesia.' },
      { fa: 'در صورت ادامه خونریزی یا اگزودای مداوم کانال: بررسی احتمال پرفوراسیون یا شکستگی، شستشو، داروگذاری هیدروکسید کلسیم و تعویق آبچوریشن.', en: 'If weeping exudate or bleeding persists, rule out perforation/crack, medicate with calcium hydroxide, and defer obturation.' },
    ],
    documentation: [
      { fa: 'ثبت نتایج آزمون‌های تشخیصی، تشخیص پالپی/پریاپیکال و تایید رضایت آگاهانه بیمار', en: 'Document diagnostic sensibility tests, pulpal/apical diagnosis, and informed consent' },
      { fa: 'ثبت تعداد کانال‌ها، نقاط مرجع تاجی، طول کارکرد (mm)، مستر اپیکال سایز/تیپر هر کانال', en: 'Chart canal count, coronal reference landmarks, working lengths (mm), and master apical size/taper per canal' },
      { fa: 'ثبت محلول‌های شستشو، سیلر، داروهای بی‌حسی، مواد سیل تاجی، رادیوگرافی‌ها و دستور ارجاع پروتزی/روکش', en: 'Record irrigants, sealer type, anesthetic regimen, coronal seal material, radiographic findings, and definitive crown/onlay plan' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'white-pharoah-rad', 'malamed-anesthesia', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['root canal', 'endo', 'molar', 'nsrct', 'mb2', 'درمان ریشه'],
  }),

  buildGuide({
    id: 'endo-instrument-setup',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-instrument-setup',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'چیدمان سینی و ابزار درمان ریشه',
      en: 'Root Canal Instrument Setup',
    },
    englishTerminology: 'Endodontic Tray & Cassette Organization',
    summary: {
      fa: 'استاندارد چیدمان آسپتیک سینی اندودانتیکس، تفکیک ایمن سرنگ‌های شستشو و بی‌حسی، سازماندهی فایل‌ها بر اساس سایز ISO و نگهداری تجهیزات الکترونیک.',
      en: 'Aseptic endodontic cassette setup, strict syringe color-coding to avoid chemical mix-ups, ISO file clean-stand staging, and electronic device positioning.',
    },
    description: {
      fa: 'راهنمای کاربردی آماده‌سازی میز کار دستیار و دندانپزشک برای کاهش خطای انسانی کنار یونیت، حفظ زنجیره استریل، جلوگیری از اشتباه سرنگ هیپوکلریت و بازرسی پیش‌مصرف فایل‌ها.',
      en: 'Operational guide for chairside tray zoning, sterilization verification, Luer-Lock irrigant syringe safety, ISO file organization, and pre-use instrument inspection.',
    },
    purpose: {
      fa: 'افزایش سرعت و نظم دسترسی به ابزارها، حفظ استریلیزاسیون در تمام طول جلسه و پیشگیری از حوادثی نظیر تزریق تصادفی شستشودهنده یا افتادن ابزارهای غیراستریل.',
      en: 'Minimize chairside search time, sustain aseptic continuity throughout canal therapy, and prevent high-consequence syringe mix-ups or unsterile instrument re-entry.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Activity',
    indications: [
      { fa: 'تمامی جلسات درمان ریشه غیرجراحی، درمان مجدد (Retreatment)، آپکسیفیکاسیون و پالپوتومی/پالپکتومی اورژانس', en: 'All primary NSRCT, retreatment, apexification, and emergency endodontic procedures' },
    ],
    contraindications: [
      { fa: 'استفاده از کاست یا پوچ دارای رطوبت پس از اتوکلاو، پارگی بسته یا عدم تغییر رنگ اندیکاتور شیمیایی', en: 'Opening cassettes or pouches with wet packs, barrier tears, or unverified chemical sterilization indicators' },
      { fa: 'استفاده مجدد از فایل‌های دستی بسیار ظریف (#06 تا #10 یا فایل‌های #15 خم‌شده) یا فایل‌های NiTi خارج از محدودیت تک‌مصرف یا سیکل کنترل‌شده IFU', en: 'Reusing fine scouting files (#06–#10 or bent #15 files) or multi-use NiTi instruments outside IFU/institutional single-use or cycle tracking rules' },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی Front-Surface (بدون تصویر دوگانه)، پنس قفل‌دار اندو، سوند معاینه و سوند اندو DG-16', en: 'Front-surface mirror, locking endo cotton pliers, explorer, and DG-16 orifice explorer' },
      { fa: 'قاشقک ساق‌بلند اندو (Long-shank Spoon Excavator) و فرزهای دسترسی (روند الماسی + Endo-Z)', en: 'Long-shank endo spoon excavator and access burs (round diamond + safe-ended Endo-Z)' },
      { fa: 'ست کامل رابردم (فریم رادیولوسنت، پانچ، فورسپس، کلمپ‌های انتخابی با نخ ایمنی)', en: 'Radiolucent rubber dam frame, punch, clamp forceps, and floss-tethered clamps' },
      { fa: 'اسپانج استریل فایل (Clean-stand)، خط‌کش میلی‌متری اندو و کالیبراتور گوتاپرکا', en: 'Sterile foam endo clean-stand, autoclavable endo ruler, and gutta-percha sizing block' },
      { fa: 'تجهیزات الکترونیک با روکش استریل/یکبارمصرف: اندوموتور کنترل گشتاور و اپکس لوکیتور', en: 'Barrier-protected torque-controlled endomotor and electronic apex locator' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-dg16', 'inst-endo-files', 'inst-rubber-dam-forceps'],
    materials: [
      { fa: 'سرنگ‌های Luer-Lock کدگذاری‌شده با برچسب واضح برای NaOCl، EDTA ۱۷٪ و سالین استریل', en: 'Distinctly labeled, color-coded Luer-Lock syringes for NaOCl, 17% EDTA, and sterile saline' },
      { fa: 'سرسوزن‌های شستشوی ۲۷G یا ۳۰G دارای دریچه جانبی (Side-Vented) همراه استاپ عمق', en: '27G/30G side-vented endodontic irrigation needles fitted with rubber depth stops' },
      { fa: 'گاز استریل، پنبه‌گاز مرطوب با الکل (جهت پاک کردن دبریس فایل/سیلر) و نوار PTFE استریل', en: 'Sterile gauze, alcohol wipe pads, and autoclaved PTFE spacer strips' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta'],
    equipmentPreparation: [
      { fa: 'گندزدایی سطح میز دستیار، پهن کردن پوشش استریل و باز کردن کاست اتوکلاوشده بدون لمس داخل پوچ', en: 'Disinfect tray bracket surface, drape barrier sheet, and present autoclaved cassette aseptically' },
      { fa: 'تست پیچ‌شدن محکم سرسوزن Luer-Lock روی هر سرنگ شستشو و تست جریان آرام پیش از قرارگیری در سینی', en: 'Seat Luer-Lock side-vented needles firmly onto irrigation syringes and verify unobstructed flow outside patient reach' },
      { fa: 'قرار دادن اپکس لوکیتور در خط دید مستقیم دندانپزشک و بررسی باتری/سیم‌های پروب', en: 'Position apex locator within direct line of sight of operator and confirm battery/lead continuity' },
    ],
    contentSections: [
      {
        id: 'endo-setup-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق طراحی سینی اندو و زنجیره آسپتیک', en: '1. Tray Zoning Logic & Aseptic Chain Rationale' },
        body: {
          fa: 'درمان ریشه برخلاف بسیاری از پروسیجرهای ترمیمی، مستقیماً به فضای استریل پریاپیکال منتهی می‌شود و همزمان از محلول‌های شیمیایی سوزاننده استفاده می‌کند. چیدمان منطقه‌ای سینی (منطقه تشخیصی و دسترسی، منطقه فایل‌های ISO و اندازه‌گیری، منطقه شستشو و خشک‌کردن) انتقال میکروبی متقاطع را کاهش داده و خطای دستیار در تحویل ابزار را نزدیک به صفر می‌رساند.',
          en: 'Because endodontics opens sterile periapical tissues while handling caustic irrigants and delicate rotating alloys, zoning the tray into Diagnostic/Access, ISO Measuring/Files, and Irrigation/Obturation prevents cross-contamination and wrong-instrument handoffs.',
        },
        clinicalNote: {
          fa: 'اصلی‌ترین قاعده ایمنی سینی اندو: سرنگ بی‌حسی و کارپول‌ها هرگز نباید هم‌زمان کنار سرنگ‌های شستشوی هیپوکلریت یا EDTA روی یک فضای بی‌برچسب چیده شوند.',
          en: 'Golden rule of endo setup: local anesthetic syringes must remain physically separated from clearly labeled NaOCl and EDTA irrigation syringes at all times.',
        },
        sourceIds: ['cohen-endo', 'cdc-infection'],
      },
      {
        id: 'endo-setup-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اجزای استاندارد کاست اندودانتیکس و چیدمان گام‌به‌گام', en: '2. Standard Endodontic Armamentarium & Sequencing' },
        body: {
          fa: 'ترتیب چیدمان از سمت دسترسی تا پرکردن کانال، نیاز به چرخش مداوم و جستجو را حذف می‌کند و از برخورد دستکش آلوده به بسته‌های ذخیره جلوگیری می‌نماید.',
          en: 'Ordering instruments left-to-right (or matched to operator handedness) in sequence of clinical use keeps dirty-to-clean traffic controlled.',
        },
        bullets: [
          {
            fa: 'ردیف اول (معاینه و ایزولاسیون): آینه Front-Surface، پنس قفل‌دار، DG-16، اکسکاویتور اندو، فورسپس رابردم و کلمپ دارای نخ ایمنی.',
            en: 'Zone 1 (Exam & Isolation): Front-surface mirror, locking cotton pliers, DG-16 explorer, long-shank spoon excavator, clamp forceps, floss-tied clamp.',
          },
          {
            fa: 'ردیف دوم (دسترسی و شکل‌دهی): بلوک فرز استریل (روند #2/#4 و Endo-Z)، اسفنج استریل دارای فایل‌های #08/#10/#15 و سری NiTi، و خط‌کش میلی‌متری اندو.',
            en: 'Zone 2 (Access & Shaping): Sterile bur block (round diamond + Endo-Z), clean-stand staged sequentially (#08/#10/#15 hand + NiTi files), and endo measuring gauge.',
          },
          {
            fa: 'ردیف سوم (شستشو و پایان): سرنگ‌های Luer-Lock کد رنگی (NaOCl، EDTA، سالین) با سرسوزن دریچه جانبی، پیپرپوینت‌های هم‌سایز، اسپریدر/پلاگر و پانسمان موقت.',
            en: 'Zone 3 (Irrigation & Finish): Color-coded Luer-Lock syringes with side-vented needles, matched paper points, spreaders/pluggers, PTFE spacer, and temporary material.',
          },
        ],
        sourceIds: ['cohen-endo', 'cdc-2003'],
      },
      {
        id: 'endo-setup-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ابزار، بازرسی خستگی و سیاست یک‌بارمصرف', en: '3. Fatigue Screening, Limitations & Single-Use Policy' },
        body: {
          fa: 'فایل‌های اندودانتیکس ظریف‌ترین ابزارهای برنده در دندانپزشکی هستند و شکستگی داخل کانالی آن‌ها می‌تواند پیش‌آگهی دندان را تهدید کند. بازرسی چشمی پیش از چیدمان در اسفنج حیاتی است.',
          en: 'Endodontic files endure high cyclic and torsional stresses; structured pre-use visual inspection before placing files into the clean-stand prevents unexpected separation.',
        },
        bullets: [
          {
            fa: 'بازرسی فایل‌های فلزی زیر نور و بزرگنمایی: هرگونه بازشدگی شیار (Unwinding)، لکه براق بازتاب‌دهنده نور، خمیدگی تیز یا زنگ‌زدگی به معنای دور انداختن فوری است.',
            en: 'Inspect flutes under magnification and bright light: unwinding, shiny stress spots, tip kinks, or pitting corrosion mandate immediate disposal.',
          },
          {
            fa: 'فایل‌های دستی #06، #08 و #10 به دلیل ظرافت شدید نباید برای بیش از یک بیمار استریل مجدد شوند؛ برای فایل‌های NiTi چندمصرفی از سیستم ردیابی سیکل یا سیاست تک‌مصرف طبق دستورالعمل موسسه و IFU تبعیت کنید.',
            en: 'Treat #06–#10 scouting files as strictly single-patient; for NiTi files follow manufacturer IFU and institutional single-use or tracked cycle limits.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-setup-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. استاندارد ایمنی سرنگ‌های شستشو و کاور تجهیزات', en: '4. Irrigation Syringe Engineering & Equipment Barrier Prep' },
        body: {
          fa: 'تفاوت میان سرنگ تزریق بی‌حسی و سرنگ شستشو فقط در برچسب نیست؛ انتخاب نوع سرسوزن و قفل سرنگ مستقیماً از پاشش چشمی و اکستروژن اپیکال جلوگیری می‌کند.',
          en: 'Selecting engineered safety syringes and protective device barriers prevents both ocular chemical splash and unsterile equipment contamination.',
        },
        bullets: [
          {
            fa: 'استفاده انحصاری از سرنگ Luer-Lock (پیچی): سرنگ‌های Luer-Slip ممکن است تحت فشار ناگهانی کانال جدا شده و هیپوکلریت را به صورت بیمار یا تیم درمان بپاشند.',
            en: 'Mandate Luer-Lock threaded syringes: slip-tip needles can blow off under resistance, spraying caustic NaOCl onto eyes or skin.',
          },
          {
            fa: 'استفاده از سرسوزن نوک‌بسته با دریچه جانبی (Side-Vented 30G): خروج جریان به طرفین، فشار مستقیم رو به اپکس را کاهش می‌دهد.',
            en: 'Use closed-tip side-vented (30G) irrigation needles to direct flow laterally against canal walls rather than apically.',
          },
        ],
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-setup-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. جریان گام‌به‌گام چیدمان آسپتیک و تحویل حین کار', en: '5. Aseptic Staging & Chairside Handoff Workflow' },
        body: {
          fa: 'باز کردن بسته‌های اتوکلاوشده باید با ترتیب مشخص از «بخش تمیز» به سمت «بخش مصرفی» انجام شود تا دستکش آلوده به لوازم ذخیره تماس نیابد.',
          en: 'Staging sterile cassettes chronologically prevents glove cross-contamination with reserve supplies during active treatment.',
        },
        bullets: [
          {
            fa: 'قرار دادن فایل‌های ISO به ترتیب از نازک‌ترین (#08 تا #40) در اسفنج Clean-stand همراه استاپ عمود و بررسی طول اولیه.',
            en: 'Seat ISO hand files in sequential size slots inside a sterile clean-stand with perpendicular stops checked prior to use.',
          },
          {
            fa: 'تحویل ابزارها در منطقه انتقال ایمن، تمیزکردن مداوم شیار فایل روی اسفنج استریل یا گاز مرطوب با سالین/الکل (نه غوطه‌وری در هیپوکلریت) و بازگرداندن مستقیم ابزار تیز به جایگاه مشخص.',
            en: 'Pass and retrieve sharp files within the designated transfer zone and wipe debris off flutes continuously using a sterile sponge or saline/alcohol-dampened gauze (never prolonged NaOCl immersion).',
          },
        ],
        sourceIds: ['cdc-infection', 'cohen-endo'],
      },
      {
        id: 'endo-setup-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. معیارهای کنترل کیفیت چیدمان', en: '6. Chairside Setup Quality Control' },
        body: {
          fa: 'پیش از آغاز بی‌حسی و دسترسی، صحت اتوکلاو، ایمنی سرنگ‌های شستشو و آمادگی کاور دستگاه‌ها تایید می‌شود.',
          en: 'Sterility integrity, Luer-Lock locking security, and electronic barrier placement must pass visual verification prior to chamber entry.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'endo-setup-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول در چیدمان سینی اندو', en: '7. Common Endodontic Tray Setup Errors' },
        body: {
          fa: 'بسیاری از حوادث شیمیایی یا افت استریلیتی ریشه در اختلاط فیزیکی سرنگ‌ها یا باز شدن ناقص بسته‌ها پیش از بررسی اندیکاتور دارد.',
          en: 'Most chemical mix-ups and sterility breaches trace directly to unlabeled syringes or overlooked wet sterilization packs.',
        },
        bullets: [
          {
            fa: 'قرار دادن سرنگ بدون برچسب هیپوکلریت یا EDTA در سینی کنار سرنگ بی‌حسی یا استفاده از سرنگ Luer-Slip.',
            en: 'Placing unlabeled NaOCl/EDTA syringes alongside anesthetic cartridges or using slip-tip rather than Luer-Lock syringes.',
          },
          {
            fa: 'باز کردن پوچ اتوکلاو دارای رطوبت یا باقی گذاشتن فایل‌های آغشته به خون و عاج تا خشک شدن پس از درمان.',
            en: 'Using damp sterilization pouches or allowing protein/dentin debris to bake dry onto fine file flutes after treatment.',
          },
        ],
        sourceIds: ['cdc-infection', 'aae-endo'],
      },
      {
        id: 'endo-setup-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی خطای چیدمان یا نقص استریل حین کار', en: '8. Troubleshooting Compromised Sterility or Setup Faults' },
        body: {
          fa: 'در صورت مشاهده نقص بسته یا افتادن ابزار از سینی، جایگزینی ایمن بدون توقف غیرضروری مسیر استریل را حفظ می‌کند.',
          en: 'Immediate replacement of any dropped or unverified pack keeps treatment moving safely without breaking asepsis.',
        },
        bullets: [
          {
            fa: 'پوچ مرطوب یا اندیکاتور نامشخص: استفاده نکنید؛ کل کاست به سیکل شستشو و استریل بازگردانده شود و از کاست جایگزین سالم استفاده گردد.',
            en: 'Wet pack or failed indicator: quarantine immediately for full reprocessing and open a validated backup cassette.',
          },
          {
            fa: 'جابجایی یا نشت سرنگ شستشو: فوراً سرسوزن جدید Luer-Lock محکم شده و محلول پاشیده‌شده از سینی با گاز استریل پاک شود.',
            en: 'Loose/leaking irrigation hub: replace with a fresh locked Luer-Lock assembly and wipe spilled solution cleanly.',
          },
        ],
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'endo-setup-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ملاحظات ایمنی شارپ، پاشش شیمیایی و کنترل خوردگی', en: '9. Sharps Safety, Chemical Splash Prevention & Corrosion Control' },
        body: {
          fa: 'فایل‌های اندو و سرسوزن‌های دسترسی دارای نوک بسیار برنده و شکننده هستند که نیازمند تفکیک مستقیم به شارپ‌باکس بدون دستکاری با دست خالی می‌باشند.',
          en: 'Fine stainless/NiTi files and irrigation needles require no-touch sharps disposal and strict separation from prolonged NaOCl immersion.',
        },
        bullets: [
          {
            fa: 'دور انداختن بدون تماس دستی سرسوزن‌ها و فایل‌های یک‌بارمصرف/خم‌شده در ظرف ایمن مقاوم به سوراخ‌شدگی.',
            en: 'Discard single-use needles and deformed files directly into a puncture-resistant sharps container without manual recapping or bending.',
          },
          {
            fa: 'پرهیز از غوطه‌وری طولانی فایل‌ها در هیپوکلریت که موجب خوردگی حفره‌ای (Pitting) و شکست ناگهانی آلیاژ در بیمار بعدی می‌شود.',
            en: 'Avoid prolonged NaOCl soaking, which induces pitting corrosion and weakens NiTi/steel fatigue resistance.',
          },
        ],
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-setup-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی زنجیره استریل و ردیابی فایل‌های چندمصرفی', en: '10. Sterilization Traceability & Instrument Cycle Logging' },
        body: {
          fa: 'ثبت شماره لُت استریلیزاسیون، نتیجه اندیکاتور بیولوژیک هفتگی و تعداد دفعات مصرف فایل‌های NiTi (در صورت استفاده چندباره طبق IFU و دستورالعمل مرکز) الزامی است.',
          en: 'Log autoclave batch load IDs on clinical records and track NiTi cycle counts strictly whenever single-use policy is not enforced by local protocol.',
        },
        sourceIds: ['cdc-2003', 'manufacturer-ifu-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-setup-p1',
        text: { fa: 'بررسی تاریخ استریلیزاسیون و اندیکاتور شیمیایی خارجی و داخلی کاست اندو', en: 'Inspect sterilization date and external/internal chemical indicators on endo cassette' },
        detail: { fa: 'بسته دارای رطوبت، پارگی یا تغییررنگ ناقص اندیکاتور باید از چرخه مصرف خارج شود.', en: 'Reject any pouch or cassette showing dampness, tears, or incomplete indicator transition.' },
        critical: true,
        sourceRef: 'cdc-infection',
      },
      {
        id: 'endo-setup-p2',
        text: { fa: 'بررسی سلامت فیزیکی فایل‌های دستی و روتاری از نظر پیچ‌خوردگی پیش از چیدمان در اسفنج', en: 'Inspect hand and rotary files for flute distortion prior to staging in clean-stand' },
        detail: { fa: 'شیارهای فایل‌های کوچک و NiTi را زیر نور کافی بررسی کرده و استاپ‌های سیلیکونی را عمود بر بدنه قرار دهید.', en: 'Inspect fine and NiTi flutes under lighting and seat flat, undamaged silicone depth stops.' },
        instrumentRef: 'inst-endo-files',
        critical: true,
      },
      {
        id: 'endo-setup-p3',
        text: { fa: 'نصب روکش یکبارمصرف روی هندپیس اندوموتور، بدنه اپکس لوکیتور و سنسور رادیوگرافی', en: 'Apply disposable protective barriers to endomotor handpiece, apex locator unit, and imaging sensor' },
        sourceRef: 'cdc-2003',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-setup-s1',
        text: { fa: 'چیدمان ابزار معاینه و دسترسی (آینه، پنس قفل‌دار، DG-16، اکسکاویتور و فرزها) به ترتیب جریان کار', en: 'Arrange diagnostic and access instruments (mirror, locking pliers, DG-16, spoon, burs) in sequence' },
        detail: { fa: 'قرار دادن ابزارهای دستی از چپ به راست یا مطابق دست غالب دندانپزشک سرعت دسترسی و امنیت تبادل را بالا می‌برد.', en: 'Zone instruments sequentially per operator handedness to prevent reaching across contaminated areas.' },
        instrumentRef: 'inst-dg16',
      },
      {
        id: 'endo-setup-s2',
        text: { fa: 'پر کردن و برچسب‌گذاری مجزای سرنگ‌های NaOCl، EDTA و سالین با سرسوزن دریچه جانبی Luer-Lock', en: 'Fill and distinctly label NaOCl, EDTA, and saline Luer-Lock syringes fitted with side-vented needles' },
        detail: { fa: 'استاپ لاستیکی را روی هر سرسوزن شستشو پیش‌تنظیم کنید و سینی بی‌حسی را پس از تزریق دور از دسترس سینی شستشو قرار دهید.', en: 'Pre-set depth stops on irrigation tips and keep the local anesthetic tray physically isolated from irrigants.' },
        warning: { fa: 'اشتباه گرفتن سرنگ هیپوکلریت با سرنگ بی‌حسی می‌تواند نکروز شدید بافت نرم و آسیب دائمی ایجاد کند.', en: 'Confusing NaOCl for local anesthetic causes catastrophic soft-tissue chemical necrosis.' },
        critical: true,
        materialRef: 'mat-naocl',
      },
      {
        id: 'endo-setup-s3',
        text: { fa: 'آماده‌سازی خط‌کش اندو، اسفنج استریل فایل و چیدمان فایل‌ها بر اساس سایز ISO', en: 'Stage endo measuring gauge and arrange files sequentially in sterile foam stand' },
        detail: { fa: 'جدا کردن جایگاه فایل‌های استفاده‌شده از فایل‌های آماده کار درون اسفنج از تماس متقاطع جلوگیری می‌کند.', en: 'Maintain separate clean and used zones within the foam stand during multi-canal treatment.' },
        instrumentRef: 'inst-endo-files',
      },
      {
        id: 'endo-setup-s4',
        text: { fa: 'قرار دادن اپکس لوکیتور و اندوموتور با کاور یکبارمصرف در زاویه دید بدون کشش کابل', en: 'Position barrier-covered apex locator and endomotor within ergonomic reach without cord tension' },
        detail: { fa: 'اتصال کلیپس لب و پروب اپکس لوکیتور را پیش از شروع دسترسی تست کنید و سلامت سیم را بسنجید.', en: 'Verify lip-clip and file-clip circuit continuity before canal negotiation.' },
      },
      {
        id: 'endo-setup-s5',
        text: { fa: 'تفکیک فایل‌های تک‌مصرف به باکس شارپ و ارسال کاست به شستشوی آنزیمی/اولتراسونیک پس از پایان کار', en: 'Dispose single-use files into sharps container and transfer cassette for enzymatic/ultrasonic cleaning' },
        detail: { fa: 'پیش از اتوکلاو، سطوح فایل‌های چندمصرفی تاییدشده را کاملاً از دبریس خشک‌شده پاک کنید.', en: 'Ensure zero dried debris remains on reusable instruments before sterilization packaging.' },
        sourceRef: 'cdc-infection',
      },
    ],
    qualityControl: [
      { fa: 'جدا بودن فیزیکی سینی بی‌حسی از سرنگ‌های شستشوی اندو و قابل خواندن بودن برچسب‌ها روی هر سرنگ', en: 'Physical separation between anesthetic tray and color-coded, labeled irrigation syringes verified' },
      { fa: 'وجود فایل‌های یدکی سایزهای #08 و #10 و پیپرپوینت متناظر در دسترس بدون شکستن زنجیره استریل', en: 'Backup small scouting files and matched paper points available without breaking asepsis' },
      { fa: 'سرسوزن‌های شستشو تماماً از نوع Luer-Lock و دارای دریچه جانبی بدون نوک تیز اریبی', en: 'All irrigation tips confirmed Luer-Lock and closed-end side-vented' },
    ],
    safetyNotes: [
      {
        fa: 'سرنگ هیپوکلریت سدیم باید همواره برچسب واضح و رنگ متمایز داشته باشد تا با سرنگ بی‌حسی یا سالین اشتباه نشود.',
        en: 'Always label and color-code NaOCl syringes clearly so they cannot be confused with local anesthetic or saline.',
      },
      {
        fa: 'برای پیشگیری از آسیب سرسوزن (Needlestick Injury)، درپوش سرسوزن را فقط با تکنیک یک‌دستی (Scoop Technique) ببندید.',
        en: 'Use the one-handed scoop technique or dedicated holder whenever recapping needles to prevent needlestick injuries.',
      },
    ],
    warnings: [
      { fa: 'استفاده از سرسوزن Luer-Slip معمولی به جای Luer-Lock خطر پریدن سرسوزن و پاشش هیپوکلریت به چشم را افزایش می‌دهد.', en: 'Non-locking slip-tip syringes can detach under pressure and spray NaOCl toward patient/staff eyes.' },
    ],
    commonMistakes: [
      {
        fa: 'چیدمان فایل‌های دسته‌بندی‌نشده یا استفاده از سرسوزن نوک‌تیز معمولی به جای سرسوزن دریچه جانبی.',
        en: 'Unorganized file sequences or mounting standard beveled injection needles instead of side-vented irrigation tips.',
      },
      {
        fa: 'قرار دادن گلوله‌های پنبه معمولی باز روی میز به جای اسفنج/پد استریل و افزایش خطر الیاف آزاد داخل کانال.',
        en: 'Using loose unsterilized cotton fibers instead of clean sterile gauze/PTFE spacers.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت افتادن فایل یا ابزار خارج از فیلد استریل، بلافاصله ابزار استریل جایگزین از کاست یا پوچ زاپاس جایگذاری شود و ابزار افتاده به سینی آلوده منتقل گردد.', en: 'If any instrument leaves the sterile field, discard or segregate it to contaminated zone and open a spare sterile pouch.' },
      { fa: 'در صورت قطع مکرر خوانش اپکس لوکیتور، محل اتصال فیش به بدنه دستگاه و وجود رطوبت داخل کانکتور گیره فایل بررسی شود.', en: 'If apex locator readings cut out intermittently, inspect probe jack seating and moisture inside the file-clip contacts.' },
    ],
    documentation: [
      { fa: 'ثبت شماره لات یا تعداد دفعات استفاده فایل‌های NiTi و تایید اندیکاتور استریلیزاسیون کاست در سیستم ردیابی کلینیک', en: 'Log cassette sterilization indicator pass and track NiTi cycle or single-use disposal per clinic policy' },
    ],
    sourceIds: ['cohen-endo', 'cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
    tags: ['tray setup', 'endo setup', 'instruments', 'luer-lock', 'چیدمان اندو'],
  }),

  buildGuide({
    id: 'endo-working-length',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-working-length',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تعیین طول کارکرد کانال ریشه',
      en: 'Working Length Determination',
    },
    englishTerminology: 'Electronic Apex Locator & Radiographic Length',
    summary: {
      fa: 'راهنمای جامع مبانی آناتومیک ناحیه اپیکال (تنگی اپیکال و CDJ)، مقایسه روش‌های الکترونیک و رادیوگرافیک، تکنیک عملی اندازه‌گیری، تفسیر قرائت‌ها و عوامل مداخله‌گر.',
      en: 'In-depth educational guide covering apical anatomy (apical constriction vs. radiographic apex), electronic vs. radiographic measurement methods, step-by-step protocol, interpretation, and interference troubleshooting.',
    },
    description: {
      fa: 'پروتکل دقیق تعیین فاصله بین رفرنس تاجی قابل تکرار و تنگی اپیکال کانال با ترکیب اپکس لوکیتور چندفرکانسه و رادیوگرافی تطبیقی (و قانون SLOB در ریشه‌های چندکاناله).',
      en: 'Protocol combining multi-frequency electronic apex locator (EAL) and confirmatory periapical radiography (including buccal object SLOB separation) to locate the apical constriction accurately.',
    },
    purpose: {
      fa: 'تضمین ختم آماده‌سازی و پرکردن کانال دقیقاً در محدوده فیزیولوژیک تنگی اپیکال، جلوگیری از باقیماندن بافت نکروتیک در صورت کوتاه‌شدن (Under-fill) و ممانعت از تخریب فورامن و التهاب پریاپیکال در صورت عبور از اپکس (Over-instrumentation).',
      en: 'Terminate shaping and obturation precisely at the physiological apical constriction—avoiding necrotic remnants from under-instrumentation and periapical trauma/extrusion from over-instrumentation.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'Activity',
    indications: [
      { fa: 'تمامی کانال‌های ریشه در درمان ریشه اولیه یا درمان مجدد بلافاصله پس از دستیابی به مسیر مستقیم و گشادی یک‌سوم تاجی', en: 'All root canals in primary RCT or retreatment immediately after establishing straight-line access and coronal pre-flaring' },
      { fa: 'اندازه‌گیری مجدد (Re-verification) پس از گشاد کردن انحنای یک‌سوم میانی پیش از انتخاب مستر اپیکال فایل', en: 'Mandatory length re-verification after coronal/mid-root enlargement in curved canals prior to final apical shaping' },
    ],
    contraindications: [
      { fa: 'تکیه انحصاری بر قرائت الکترونیک بدون تایید رادیوگرافیک و روش کاغذ خشک‌کن در ریشه‌های با اپکس باز نابالغ، تحلیل شدید اپیکال یا پرفوراسیون مشکوک', en: 'Sole reliance on electronic apex locator without radiographic/paper-point confirmation in wide immature apices, severe apical resorption, or suspected perforation' },
      { fa: 'استفاده از اپکس لوکیتور در بیماران دارای دستگاه الکترونیک قلبی کاشته‌شده (Pacemaker / ICD) بدون تایید پزشک معالج و بررسی محدودیت‌های دستورالعمل سازنده دستگاه', en: 'Using electronic apex locators in patients with implanted cardiac electronic devices (CIEDs) prior to verifying device manufacturer IFU and physician guidance' },
    ],
    patientFactors: [
      { fa: 'بررسی شرح حال از نظر وجود پیس‌میکر یا دفیبریلاتور قلبی کاشته‌شده و ملاحظات تداخل الکترومغناطیسی در دفترچه اپکس لوکیتور', en: 'Screen medical history for cardiac pacemakers/ICDs and review EAL electromagnetic safety precautions in the manufacturer IFU' },
      { fa: 'ارزیابی میزان بزاق، ترمیم‌های فلزی/آمالگام یا روکش‌های فلزی مجاور که در صورت تماس با بدنه فایل باعث اتصال کوتاه مدار می‌شوند', en: 'Inspect for metallic restorations, amalgam walls, crowns, or salivary bridges capable of short-circuiting EAL electrical impedance' },
      { fa: 'ارزیابی وجود تحلیل ریشه (التهابی یا اینترنال/اکسترنال) یا اپکس نابالغ در گرافی اولیه که محل تنگی اپیکال را تغییر می‌دهد', en: 'Evaluate pre-op imaging for apical resorption or incomplete root development altering true apical constriction anatomy' },
    ],
    requiredInstruments: [
      { fa: 'اپکس لوکیتور الکترونیک چندفرکانسه کالیبره‌شده به همراه کابل سالم، کلیپس لب و پروب گیره فایل', en: 'Calibrated multi-frequency electronic apex locator (EAL) with intact lead wire, lip clip, and file clip' },
      { fa: 'فایل‌های دستی استنلس استیل K-File یا C-Pilot سایز #10، #15 و #20 مجهز به استاپ سیلیکونی صاف', en: 'Stainless steel hand K-files (#10, #15, #20) with snug, flat silicone stops' },
      { fa: 'خط‌کش میلی‌متری اندودانتیکس (Endo Gauge) با دقت ۰.۵ میلی‌متر و پنس قفل‌دار', en: 'Precision 0.5 mm calibrated endodontic ruler and locking pliers' },
      { fa: 'پوآر هوا یا پنبه‌گاز/پیپرپوینت جهت خشک کردن سطحی اتاق پالپ و هولدر گرافی سازگار با رابردم', en: 'Paper points/cotton pellet for chamber drying and endo-compatible radiograph positioning holder' },
    ],
    instrumentRefs: ['inst-endo-files', 'inst-dg16', 'inst-mirror-pliers'],
    materials: [
      { fa: 'محلول هیپوکلریت سدیم یا نرمال سالین درون لومن کانال (به عنوان الکترولیت کنترل‌شده)', en: 'NaOCl or sterile saline strictly inside the canal lumen (controlled conductive electrolyte)' },
      { fa: 'ژل روان‌کننده EDTA جهت عبور ایمن فایل دستی اولیه در کانال‌های باریک', en: 'EDTA chelating gel lubricant for initial negotiation of narrow canals' },
      { fa: 'پنبه‌گاز و پیپرپوینت جهت جمع‌آوری رطوبت اضافی اتاق پالپ پیش از اتصال گیره اپکس لوکیتور', en: 'Cotton pellets and paper points to remove excess fluid from the pulp chamber floor' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta'],
    equipmentPreparation: [
      { fa: 'بررسی سطح باتری اپکس لوکیتور (باتری ضعیف می‌تواند نوسان قرائت ایجاد کند) و اتصال محکم کلیپس لب و گیره فایل', en: 'Verify EAL battery charge (low voltage causes erratic drift) and secure cable connections' },
      { fa: 'تست مدار کوتاه (Short-circuit self-test طبق IFU دستگاه) با لمس کوتاه پروب و کلیپس لب پیش از ورود به دهان', en: 'Run device continuity test per manufacturer IFU before intraoral file measurement' },
      { fa: 'قرار دادن استاپ سیلیکونی دقیقاً عمود بر محور فایل؛ از استاپ‌های شل یا زاویه‌دار که باعث خطای ۱ میلی‌متری می‌شوند صرف‌نظر کنید', en: 'Align silicone stopper strictly perpendicular to the file shaft; replace loose or tilted stoppers' },
    ],
    contentSections: [
      {
        id: 'endo-wl-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تعریف طول کارکرد و اهمیت بالینی آن', en: '1. Definition & Clinical Purpose of Working Length' },
        body: {
          fa: 'طول کارکرد (Working Length) عبارت است از فاصله بین یک نقطه مرجع تاجی مشخص و تغییرناپذیر (Coronal Reference Point) تا نقطه‌ای در انتهای کانال که پاکسازی، شکل‌دهی و پرکردن باید در آن ختم شود. تعیین دقیق این عدد مهم‌ترین گام کمی در درمان ریشه است زیرا هم پاکسازی کامل یک‌سوم اپیکال و هم حفظ سلامت بافت پری‌اپیکال مستقیماً به آن وابسته است.',
          en: 'Working length (WL) is defined as the distance from a fixed, reproducible coronal reference point to the point at which canal preparation and obturation should terminate. Accurate WL determination governs both apical bacterial elimination and periapical tissue preservation.',
        },
        clinicalNote: {
          fa: 'هرگز از میانگین طول دندان در کتب به عنوان طول نهایی استفاده نکنید؛ میانگین‌ها تنها برای برآورد اولیه پیش از ورود فایل اول کاربرد دارند.',
          en: 'Textbook average tooth lengths serve only as initial preoperative estimates—never as definitive working lengths.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-wl-sec-anatomy',
        domain: 'patientAssessment',
        title: { fa: '۲. مفاهیم آناتومیک ناحیه اپیکال (تنگی اپیکال، CDJ و فورامن ماژور)', en: '2. Relevant Apical Anatomy: Constriction, CDJ & Foramen' },
        body: {
          fa: 'هدف ایده‌آل ختم درمان ریشه، باریک‌ترین بخش طبیعی انتهای کانال یعنی «تنگی اپیکال» (Apical Constriction یا Minor Diameter) است که معمولاً در حوالی پیوستگاه سمنتوم-عاج (CDJ) قرار می‌گیرد. نکته کلیدی این است که فورامن ماژور در بسیاری از دندان‌ها به صورت جانبی (Lateral) باز می‌شود و بنابراین همیشه بر نوک هندسی ریشه (Radiographic Apex) منطبق نیست.',
          en: 'The ideal biologic endpoint is the apical constriction (minor diameter), generally near the cementodentinal junction (CDJ), where pulp tissue transitions to periapical connective tissue. Crucially, the major apical foramen frequently exits laterally rather than at the anatomical/radiographic root tip.',
        },
        bullets: [
          {
            fa: 'تنگی اپیکال (Minor Diameter): باریک‌ترین قطر کانال؛ معمولاً در حدود ۰.۵ تا ۱ میلی‌متر کرونالی‌تر از فورامن ماژور قرار دارد و نقطه ایده‌آل برای ایجاد توقف اپیکال (Apical Stop) است.',
            en: 'Apical constriction (minor diameter): narrowest canal cross-section, typically 0.5–1.0 mm coronal to the major foramen, forming a natural matrix against obturation extrusion.',
          },
          {
            fa: 'فورامن اپیکال ماژور (Major Foramen) و راس رادیوگرافیک (Radiographic Apex): به دلیل رسوب سمنتوم در طول عمر یا خمیدگی انتهای ریشه، خروج فورامن می‌تواند ۱ تا ۲ میلی‌متر یا گاهی بیشتر با راس رادیوگرافیک فاصله داشته باشد.',
            en: 'Major foramen vs. radiographic apex: due to physiologic cementum deposition or apical curvature, the major foramen frequently deviates 1–2 mm (and occasionally further) from the radiographic root apex.',
          },
          {
            fa: 'تخریب تنگی اپیکال بر اثر تحلیل التهابی یا گشادکردن بی‌رویه، کنترل طول و جلوگیری از خروج سیلر را دشوارتر می‌کند.',
            en: 'Inflammatory root resorption or over-instrumentation destroys the natural apical constriction, complicating obturation length control.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-wl-sec-methods',
        domain: 'indications',
        title: { fa: '۳. مقایسه روش‌های موجود تعیین طول کارکرد', en: '3. Comparison of Available Measurement Methods' },
        body: {
          fa: 'هیچ روش واحدی در تمام شرایط بالینی بدون خطا نیست؛ ترکیب اپکس لوکیتور الکترونیک چندفرکانسه با رادیوگرافی تاییدی بالاترین دقت و کمترین دوز تکرار اشعه را فراهم می‌کند.',
          en: 'No single method is infallible in all situations; pairing multi-frequency electronic apex location with confirmatory radiography delivers optimal accuracy while minimizing repeat radiation exposure.',
        },
        bullets: [
          {
            fa: 'اپکس لوکیتور الکترونیک (EAL): دستگاه‌های نسل جدید با سنجش نسبت امپدانس بین دو فرکانس، بدون تکیه بر تصویر دو‌بعدی، موقعیت تغییر مقاومت بافتی در نزدیکی پیوستگاه پریاپیکال (فورامن ماژور/تنگی) را با دقت بالا حتی در حضور رطوبت داخل کانال مشخص می‌کنند.',
            en: 'Electronic Apex Locator (EAL): multi-frequency impedance-ratio devices detect the periodontal ligament electrical transition near the apical constriction independently of 2D radiographic superimposition.',
          },
          {
            fa: 'روش رادیوگرافیک (تکنیک پارالل + قانون SLOB): برای تایید مسیر فایل، بررسی هم‌خوانی با انحنای ریشه و تفکیک کانال‌های دوگانه روی هم افتاده (مانند مزیوباکال و مزیولینگوال) با شیفت افقی تیوب ۲۰–۳۰ درجه ضروری است.',
            en: 'Radiographic Verification (Paralleling + SLOB Rule): essential to visualize file path, root curvature, and separate superimposed multi-canal roots using a 20–30° horizontal tube shift.',
          },
          {
            fa: 'حس لامسه (Tactile Sensation): غیرقابل اعتماد است؛ تنگی‌های عاجی میانی، کلسیفیکاسیون یا خمیدگی کانال اغلب حس کاذب تنگی اپیکال را القا می‌کنند.',
            en: 'Tactile sensation alone is unreliable because mid-root calcifications or curvatures mimic apical constriction resistance.',
          },
          {
            fa: 'آزمون نقطه خونریزی پیپرپوینت (Paper-Point Bleeding Point): یک روش کمکی مفید در دندان‌های با اپکس باز یا تحلیل‌رفته است؛ محل دقیق مرطوب شدن پیپرپوینت خشک بر طول تقریبی خروج به بافت پریاپیکال دلالت دارد.',
            en: 'Paper-point wetness/bleeding mark: a helpful adjunct in wide-open apices or resorbed roots where electronic impedance transitions are blunted.',
          },
        ],
        sourceIds: ['cohen-endo', 'white-pharoah-rad', 'aae-endo'],
      },
      {
        id: 'endo-wl-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۴. عوامل مداخله‌گر و محدودیت‌های دقت دستگاه', en: '4. Factors Affecting Accuracy & Method Limitations' },
        body: {
          fa: 'درک علل خطای الکترونیک و رادیوگرافیک مانع پذیرش اعداد اشتباه کنار یونیت می‌شود. هرگاه عدد دستگاه با طول تخمینی رادیوگرافی اولیه هم‌خوانی نداشت، پیش از فایلینگ علت مداخله‌گر را پیدا کنید.',
          en: 'Recognizing factors that distort electronic impedance or radiographic projection prevents accepting false readings at chairside.',
        },
        bullets: [
          {
            fa: 'اتصال کوتاه فلزی و رطوبتی یا کانال کاملاً خشک: تماس ساق فایل با آمالگام/روکش یا استخر مایع در اتاق پالپ باعث صفر زودرس می‌شود؛ در مقابل، کانال کاملاً خشک فاقد الکترولیت نیز می‌تواند مدار را قطع کرده یا قرائت ناپایدار بدهد.',
            en: 'Electrical short-circuiting or overly dry canal: file contact with amalgam/crowns or pooled chamber fluid triggers premature zero readings, whereas a completely dry non-conductive canal impairs circuit continuity.',
          },
          {
            fa: 'فایل بسیار نازک در کانال گشاد: اگر بین فایل و دیواره‌های عاجی اپیکال تماس مناسب نباشد، قرائت ناپایدار خواهد بود؛ سایز فایل را متناسب با قطر کانال بالا ببرید.',
            en: 'Loose file fit: an undersized #08/#10 file floating in a wide canal creates unstable readings—upsize to a file that engages apical walls gently.',
          },
          {
            fa: 'اپکس باز و تحلیل ریشه: به دلیل فقدان تنگی ناگهانی، دقت EAL کاهش می‌یابد؛ ترکیب قرائت تکراری، گرافی و نقطه مرطوب پیپرپوینت توصیه می‌شود.',
            en: 'Immature open apices and severe resorption flatten impedance gradients; corroborate with radiographs and paper-point tactile moisture verification.',
          },
          {
            fa: 'کوتاه شدن طول در کانال‌های خمیده: پس از پیش‌گشادی تاجی/میانی، مسیر فایل صاف‌تر شده و طول واقعی ۰.۵ تا ۱ میلی‌متر کوتاه‌تر می‌شود؛ لذا طول باید مجدداً چک شود.',
            en: 'Coronal flaring straightens curved canals, typically reducing working length by 0.5–1.0 mm—always re-measure prior to finishing files.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'little-falace'],
      },
      {
        id: 'endo-wl-sec-prep',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی پیش از اندازه‌گیری', en: '5. Preparation Requirements Before Measurement' },
        body: {
          fa: 'کیفیت قرائت طول کارکرد مستقیماً به آماده‌سازی حفره دسترسی و پیش‌گشادی تاجی بستگی دارد. وجود دیواره تاجی تیز یا تداخل عاجی در یک‌سوم تاجی مانع ورود مستقیم فایل و ثبت رفرنس پایدار می‌شود.',
          en: 'Pre-measurement preparation—stabilizing coronal reference points and removing coronal interferences—prevents false tactile stops and mid-treatment reference loss.',
        },
        bullets: [
          {
            fa: 'کاسپ‌های ضعیف یا دیواره بدون ساپورت را پیش از تعیین طول حدود ۲ میلی‌متر کوتاه و تخت کنید تا ضمن کاهش خطر شکستن حین درمان، یک سطح مرجع واضح به دست آید.',
            en: 'Flatten undermined or fractured cusps prior to measuring so the coronal landmark cannot chip off between passes.',
          },
          {
            fa: 'اتاق پالپ را شسته، سپس با پنبه یا پیپرپوینت خشک کنید تا حوضچه مایع کف اتاق پالپ بین دهانه کانال‌ها اتصال برقرار نکند، اما داخل کانال اندکی مرطوب بماند.',
            en: 'Blot pooled chamber fluid so canals are electrically isolated from one another while retaining mild canal moisture for electrical conduction.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-wl-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. تفسیر قرائت‌ها و روند گام‌به‌گام اندازه‌گیری', en: '6. Step-by-Step Workflow & Measurement Interpretation' },
        body: {
          fa: 'در تمام دستگاه‌های اپکس لوکیتور باید نحوه نمایش فورامن ماژور (0.0 / Apex) در مقابل منطقه تنگی اپیکال را دقیقاً مطابق بروشور همان برند (IFU) تفسیر کرد.',
          en: 'Always interpret the EAL display (0.0/Apex versus bar zones coronal to Apex) strictly per that specific device’s IFU, then correlate with radiographic anatomy.',
        },
        bullets: [
          {
            fa: 'تفسیر استاندارد EAL: فایل را به آرامی تا رسیدن پایدار به نشانه فورامن ماژور (Apex / 0.0) پیش ببرید، سپس حدود ۰.۵ میلی‌متر کرونالی‌تر به عقب برگردانید (یا دقیقاً روی نشانگر تنگی اپیکال تعریف‌شده در IFU دستگاه تنظیم نمایید) و استاپ را مماس رفرنس تاجی قرار دهید.',
            en: 'Standard EAL interpretation: advance gently until stable Apex/0.0 signal registers, verify repeatability, then retract ~0.5 mm coronally (or align to the specific apical-constriction zone defined in that device’s IFU) before fixing the silicone stop flush to the reference point.',
          },
          {
            fa: 'تفسیر رادیوگرافی تاییدی: اگر رادیوگرافی اولیه و قرائت الکترونیک اختلافی بیش از ۱ میلی‌متر نشان دادند (مثلاً خطای کشیدگی تصویر یا خروج جانبی فورامن)، گرافی با اصلاح زاویه یا ارزیابی مجدد مدار EAL انجام شود.',
            en: 'Radiographic correlation: confirm file tip lies smoothly within canal lumen without foreshortening/elongation artifacts; note that true lateral foramen exit may place EAL working length 0.5–1.5 mm short of the geometric radiographic apex.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-wl-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول و روش پیشگیری', en: '7. Common Errors & How to Avoid Them' },
        body: {
          fa: 'خطاهای کوچک در اندازه‌گیری میلی‌متری به‌سرعت منجر به شستشوی ناقص یا آسیب بافتی می‌شوند.',
          en: 'Millimeter errors during measurement propagate directly into shaping, irrigation, and obturation outcomes.',
        },
        bullets: [
          {
            fa: 'استاپ شل و جابجا شده: هنگام خارج کردن فایل یا تماس با دیواره حفره، استاپ جابجا شده و عدد خوانده‌شده روی خط‌کش را باطل می‌کند.',
            en: 'Stopper slippage against access walls shifts recorded lengths; pinch or verify stop stability visually before removing the file.',
          },
          {
            fa: 'نبود قانون SLOB (Same Lingual, Opposite Buccal): در دندان‌های دوکاناله روی هم افتاده (پرمولر بالا، ریشه مزیال مولر پایین)، خواندن تک‌گرافی اورتوگراد موجب تشخیص اشتباه کانال بلند یا کوتاه می‌شود.',
            en: 'Omitting a 20–30° horizontal shift (SLOB rule) makes superimposed canals indistinguishable on radiographs.',
          },
          {
            fa: 'استفاده از رفرنس متغیر یا فراموشی یادداشت نقطه مرجع برای هر کانال به صورت مجزا.',
            en: 'Switching coronal reference cusps mid-case or recording one single length instead of canal-specific landmarks.',
          },
        ],
        sourceIds: ['cohen-endo', 'white-pharoah-rad'],
      },
      {
        id: 'endo-wl-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی قرائت‌های نامتعارف و اصلاح حین کار', en: '8. Troubleshooting Erratic Readings & Discrepancies' },
        body: {
          fa: 'هنگام مواجهه با نوسان عقربه اپکس لوکیتور یا اختلاف رادیوگرافی، از الگوریتم عیب‌یابی پله‌به‌پله زیر پیروی کنید.',
          en: 'Follow a structured diagnostic cascade whenever EAL readings oscillate or diverge from radiographs.',
        },
        bullets: [
          {
            fa: 'نوسان شدید یا صفر زودرس: ابتدا وجود رطوبت کف اتاق پالپ را با پیپرپوینت بخشکانید، تماس با آمالگام/روکش را قطع (یا با لیکوئید دام/تیوب ایزوله) کنید و کلیپس لب را بررسی نمایید.',
            en: 'Erratic jump to zero: dry excess chamber fluid, eliminate metallic crown/amalgam contact, verify dry gloves, and inspect lip-clip moisture contact.',
          },
          {
            fa: 'عدم رسیدن به اپکس در فایل اولیه: وجود دبریس فشرده، پله (Ledge) یا کلسیفیکاسیون؛ کانال را شستشو دهید، ژل EDTA بزنید و با فایل #08/#10 با خم ملایم نوک به آرامی مسیر را کاوش کنید.',
            en: 'Inability to reach constriction: suspect packed dentin mud, ledge, or calcification—irrigate, lubricate with EDTA, and explore gently with a pre-curved #08/#10 file.',
          },
        ],
        sourceIds: ['ingle-endo', 'cohen-endo'],
      },
      {
        id: 'endo-wl-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۹. معیارهای کنترل کیفیت طول کارکرد', en: '9. Working Length Quality Control Criteria' },
        body: {
          fa: 'پیش از ورود فایل‌های شکل‌دهنده روتاری، طول کارکرد هر کانال باید با تکرارپذیری قرائت الکترونیک، انطباق رادیوگرافیک و ثبات رفرنس تاجی تایید شده باشد.',
          en: 'Before initiating rotary shaping, verify reproducible EAL readings, radiographic anatomic alignment, and an intact coronal reference point for every canal.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-wl-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی بافتی، رادیولوژیک و دستگاه الکترونیک', en: '10. Periapical, Radiographic & Device Safety Considerations' },
        body: {
          fa: 'حفاظت بافت پریاپیکال در برابر عبور مکرر فایل و رعایت نکات سازنده در بیماران دارای تجهیزات الکترونیک کاشته‌شده ضروری است.',
          en: 'Prevent repetitive periapical mechanical trauma during probing and follow manufacturer safety precautions regarding implanted electronic devices.',
        },
        bullets: [
          {
            fa: 'از عبور مکرر و فشار تند فایل دستی از فورامن برای «تایید صفر» بپرهیزید؛ آسیب به لیگامان پریاپیکال احتمال درد و تورم پس از درمان را بالا می‌برد.',
            en: 'Avoid repeated forceful extrusion past the apical foramen while seeking zero readings, as apical tissue trauma elevates postoperative pain.',
          },
          {
            fa: 'اصول ALARA را در گرافی‌های کارکرد با فوکوس صحیح (کاهش تکرار نما) رعایت کنید و بروشور رسمی اپکس لوکیتور را در بیماران دارای پیس‌میکر/دفیبریلاتور کاشته‌شده مطابق دستورالعمل کارخانه و مشاوره پزشکی بررسی نمایید.',
            en: 'Apply ALARA radiographic discipline to limit retakes, and consult device IFU and physician clearance protocols when treating patients with implanted cardiac pacemakers or defibrillators.',
          },
        ],
        sourceIds: ['little-falace', 'white-pharoah-rad', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-wl-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی دقیق پرونده بالینی', en: '11. Working Length Chart Documentation' },
        body: {
          fa: 'ثبت مشخصات کامل برای هر کانال امکان بازگشت ایمن در جلسات بعدی و پرکردن دقیق بدون حدس‌زدن را تضمین می‌کند.',
          en: 'Channel-by-channel length charting prevents confusion across multi-visit appointments and guides master-cone obturation fitting.',
        },
        bullets: [
          {
            fa: 'ثبت نام هر کانال (مانند MB1، MB2، DB، P)، نقطه مرجع تاجی (مثل قله کاسپ مزیوباکال)، طول کارکرد به میلی‌متر (WL) و سایز فایل مرجع (#15 K-file).',
            en: 'Record canal identifier (e.g., MB1, MB2, DB, P), exact coronal reference cusp/wall, working length in mm, and reference file gauge.',
          },
          {
            fa: 'ثبت هرگونه اصلاح طول پس از پیش‌گشادی تاجی/میانی و انطباق قرائت الکترونیک با رادیوگرافی تاییدی.',
            en: 'Document any working-length recalculation after coronal flaring along with EAL and radiographic concordance notes.',
          },
        ],
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-wl-p1',
        text: { fa: 'تسطیح و تثبیت کاسپ یا لبه تاجی شکننده پیش از انتخاب رفرنس پوینت', en: 'Reduce unsupported cusps or fragile enamel before choosing coronal reference points' },
        detail: { fa: 'شکستن دیواره حین درمان باعث تغییر رفرنس پوینت و خطا در کل طول کارکرد می‌شود.', en: 'Fracture of an unsupported cusp mid-treatment invalidates recorded lengths.' },
        critical: true,
      },
      {
        id: 'endo-wl-p2',
        text: { fa: 'تخلیه محتویات تاجی و پیش‌گشادی ملایم یک‌سوم تاجی برای کاهش تداخل عاجی', en: 'Debride coronal pulp chamber and pre-flare coronal third for tactile apex access' },
        detail: { fa: 'پیش‌گشادی تاجی تماس جانبی فایل را حذف کرده و مسیر مستقیم تا اپکس می‌سازد.', en: 'Coronal pre-flaring relieves coronal binding so the file feels apical constriction accurately.' },
      },
      {
        id: 'endo-wl-p3',
        text: { fa: 'کنترل شارژ باتری، تست اتصال کابل اپکس لوکیتور و بررسی عمود بودن استاپ‌های سیلیکونی', en: 'Verify EAL battery, probe continuity, and perpendicular silicone file stops' },
        sourceRef: 'manufacturer-ifu-unverified',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-wl-s1',
        text: { fa: 'تثبیت نقطه مرجع واضح روی کاسپ یا دیواره سالم دندان و ثبت آن برای هر کانال', en: 'Select and record a flat, reproducible coronal reference point for each canal' },
        detail: { fa: 'برای مثال: نوک کاسپ مزیوباکال برای کانال MB1/MB2 و کاسپ دیستوباکال برای DB به طور مجزا مشخص شود.', en: 'Assign specific landmarks (e.g., MB cusp tip for MB1/MB2, DB cusp for DB) per canal.' },
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-wl-s2',
        text: { fa: 'حذف رطوبت اضافی اتاق پالپ و قرائت پایدار اپکس لوکیتور با فایل متناسب با قطر کانال', en: 'Blot excess chamber fluid and record stable apex locator reading with snug apical file' },
        detail: { fa: 'فایل را تا علامت صفر/Apex پیش برده و حدود ۰.۵ میلی‌متر عقب‌تر (مطابق IFU دستگاه) تنظیم کنید؛ مراقب عدم تماس با آمالگام/روکش باشید.', en: 'Advance gently to stable Apex reading, retract ~0.5 mm (or per device IFU), and prevent metallic restoration contact.' },
        warning: { fa: 'فایل خیلی نازک در کانال گشاد ممکن است قرائت ناپایدار بدهد؛ سایز فایل را متناسب با قطر کانال انتخاب کنید.', en: 'An undersized file floating in a wide canal gives erratic readings; match file diameter to apical canal size.' },
        instrumentRef: 'inst-endo-files',
        critical: true,
      },
      {
        id: 'endo-wl-s3',
        text: { fa: 'تایید رادیوگرافیک طول کارکرد (با شیفت افقی SLOB برای کانال‌های دوگانه) و ثبت در پرونده', en: 'Confirm working length radiographically (with SLOB horizontal shift for multi-canal roots) and log in chart' },
        detail: { fa: 'انطباق تصویر فایل را نسبت به راس رادیوگرافیک بررسی کنید و در صورت اختلاف >۱ میلی‌متر علت خطا را اصلاح نمایید.', en: 'Reconcile EAL measurement with radiographic apex distance and investigate discrepancies >1 mm.' },
        sourceRef: 'white-pharoah-rad',
        critical: true,
      },
      {
        id: 'endo-wl-s4',
        text: { fa: 'بازبینی مجدد طول کارکرد پس از شکل‌دهی یک‌سوم میانی در کانال‌های دارای انحنای شدید', en: 'Re-verify working length after coronal/mid-root flaring in curved canals' },
        detail: { fa: 'کاهش انحنای تاجی معمولاً طول خطی کانال را ۰.۵ تا ۱ میلی‌متر کوتاه‌تر می‌کند؛ پیش از فایل پایانی مجدد چک شود.', en: 'Straightening coronal curvature slightly shortens working length—recheck before master apical finishing.' },
      },
      {
        id: 'endo-wl-s5',
        text: { fa: 'انتقال استاپ سیلیکونی یا تنظیم گیره روی تمام فایل‌های دستی و روتاری بعدی دقیقاً مطابق طول کارکرد تاییدشده', en: 'Transfer verified working lengths cleanly onto subsequent hand and rotary instruments via endo ruler' },
      },
    ],
    qualityControl: [
      { fa: 'انطباق قرائت پایدار و تکرارپذیر اپکس لوکیتور با رادیوگرافی تاییدی بدون لغزش استاپ', en: 'Repeatable EAL reading concordant with confirmatory radiograph and flush stopper' },
      { fa: 'جداسازی واضح کانال‌های هم‌پوشان (نظیر MB/ML) در رادیوگرافی با تغییر زاویه افقی', en: 'Clear separation of superimposed canals on angled working-length radiographs' },
      { fa: 'ثبت رفرنس پوینت و میلی‌متر دقیق برای تمام کانال‌ها قبل از ورود فایل‌های شکل‌دهنده روتاری', en: 'Reference landmark and millimeter length recorded for every canal prior to rotary shaping' },
    ],
    safetyNotes: [
      {
        fa: 'تماس فایل با ترمیم‌های فلزی، آمالگام یا بزاق درون اتاق پالپ باعث خطای مدار اپکس لوکیتور و خطر تعیین طول نادرست می‌شود.',
        en: 'Contact between the file and metallic restorations or pooled chamber fluid causes false apex locator readings.',
      },
      {
        fa: 'در بیماران دارای دستگاه‌های قلبی کاشته‌شده، پیش از روشن کردن اپکس لوکیتور با سازنده دستگاه و پزشک بیمار هماهنگ کنید.',
        en: 'Consult CIED precautions and physician guidance before electronic apex locator use in patients with pacemakers/ICDs.',
      },
    ],
    warnings: [
      { fa: 'عبور مکرر یا خشن فایل دستی از فورامن اپیکال باعث آسیب به رباط پریاپیکال، خونریزی مداوم و درد شدید پس از درمان می‌شود.', en: 'Repeatedly forcing files beyond the apical foramen traumatizes periapical tissues and increases postoperative pain.' },
    ],
    commonMistakes: [
      {
        fa: 'لغزش استاپ پلاستیکی روی فایل پیش از خواندن طول روی خط‌کش یا عدم عمود بودن استاپ.',
        en: 'Silicone stopper shifting or tilting during removal before measurement on the endo ruler.',
      },
      {
        fa: 'خواندن رادیوگرافی بدون اصلاح زاویه در ریشه‌های دارای دو کانال مثل پرمولر اول بالا یا ریشه مزیال مولر پایین.',
        en: 'Omitting horizontal shift radiograph when separating superimposed canals (e.g., MB/ML or B/P).',
      },
      {
        fa: 'عدم بازبینی مجدد طول کارکرد پس از صاف شدن انحنای تاجی کانال و در نتیجه عبور ناخواسته فایل پایانی از اپکس.',
        en: 'Failing to re-check WL after coronal flaring, causing accidental over-instrumentation in curved roots.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت نوسان مداوم نشانگر اپکس لوکیتور، اتاق پالپ را با پیپرپوینت خشک کرده، دیواره آمالگام مجاور را حذف یا با کامپوزیت/لیکوئید دام ایزوله کنید و سایز فایل را تا حدی که در اپکس کمی گیر کند بالا ببرید.', en: 'If EAL fluctuates wildly: blot chamber fluid, isolate adjacent metallic walls, check lip-clip contact, and upsize file for snug apical contact.' },
      { fa: 'در اپکس‌های باز نابالغ که EAL زودهنگام یا مبهم می‌خواند، از روش نقطه مرطوب/خونریزی پیپرپوینت همراه با رادیوگرافی چندفایله استفاده کنید.', en: 'In immature wide-open apices, corroborate radiographs with the paper-point moisture/bleeding-point method.' },
    ],
    documentation: [
      { fa: 'ثبت نام کانال، عدد دقیق طول کارکرد (mm)، سایز فایل رفرنس و نقطه مرجع تاجی هر کانال در جدول اندو پرونده', en: 'Chart canal designation, working length (mm), reference file size, and coronal reference point per canal' },
      { fa: 'ثبت روش‌های اندازه‌گیری استفاده‌شده (EAL + رادیوگرافی / شیفت زاویه) و هرگونه تغییر طول پس از صاف شدن انحنا', en: 'Record measurement modalities (EAL + angled radiograph) and any post-flaring WL adjustment' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'white-pharoah-rad', 'little-falace', 'manufacturer-ifu-unverified'],
    tags: ['working length', 'apex locator', 'slob', 'apical constriction', 'طول کارکرد'],
  }),

  buildGuide({
    id: 'endo-canal-irrigation',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-canal-irrigation',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پروتکل و ایمنی شستشوی کانال ریشه',
      en: 'Canal Irrigation Protocol & Safety',
    },
    englishTerminology: 'Endodontic Irrigation & Smear Layer Management',
    summary: {
      fa: 'راهنمای علمی پاکسازی شیمیایی کانال ریشه شامل مکانیسم اثر NaOCl، نقش EDTA ۱۷٪ در حذف اسمیرلیر، ناسازگاری با کلرهگزیدین (رسوب PCA)، اکتیواسیون و پیشگیری/مدیریت حادثه هیپوکلریت.',
      en: 'Scientific endodontic disinfection guide covering NaOCl tissue dissolution, 17% EDTA smear-layer chelation, NaOCl–CHX PCA incompatibility, safe fluid dynamics, agitation, and NaOCl accident escalation.',
    },
    description: {
      fa: 'توالی شیمیایی استاندارد شستشو با هیپوکلریت سدیم (NaOCl)، نرمال سالین واسط و کیلیت‌کننده EDTA به همراه اصول دینامیک سیالات با سوزن دریچه جانبی و جلوگیری از اکستروژن اپیکال.',
      en: 'Sequenced irrigation protocol pairing NaOCl, intermediate sterile saline, and 17% EDTA with side-vented needle fluid dynamics, vapor-lock disruption, and extrusion safeguards.',
    },
    purpose: {
      fa: 'ضدعفونی نواحی دست‌نخورده توسط فایل‌ها (ایستموس‌ها، باله‌های کانال و توبول‌های عاجی)، انحلال بافت آلی نکروتیک، برداشت لایه اسمیر غیرآلی و جلوگیری مطلق از عوارض شیمیایی پریاپیکال.',
      en: 'Disinfect uninstrumented canal fins, isthmuses, and dentinal tubules, dissolve necrotic tissue, clear the inorganic smear layer, and strictly prevent apical chemical extrusion.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'Activity',
    indications: [
      { fa: 'تمامی مراحل پاکسازی بین هر تعویض فایل حین شکل‌دهی و شستشوی نهایی پیش از آبچوریشن', en: 'Continuous irrigation between all shaping files and final disinfection/smear-layer protocol prior to obturation' },
      { fa: 'عفونت‌های پالپی نکروتیک، درمان مجدد ریشه و ضدعفونی نواحی کلسیفیه یا دارای انشعاب پیچیده', en: 'Necrotic pulpal infections, retreatments, and disinfection of complex fins or isthmuses' },
    ],
    contraindications: [
      { fa: 'کاربرد NaOCl در بیمار با حساسیت تاییدشده به هیپوکلریت یا در دندانی که ایزولاسیون کامل و ضدنشت رابردم ممکن نیست', en: 'Documented NaOCl hypersensitivity or inability to achieve completely sealed rubber dam isolation' },
      { fa: 'تزریق همزمان یا اختلاط مستقیم NaOCl با کلرهگزیدین (تولید رسوب سمی PCA) یا با EDTA (خنثی‌سازی کلر فعال)', en: 'Direct mixing of NaOCl with chlorhexidine (toxic PCA precipitate) or EDTA (immediate loss of free chlorine)' },
    ],
    patientFactors: [
      { fa: 'بررسی رادیوگرافیک برای اپکس باز، تحلیل شدید اپیکال، شکستگی یا پرفوراسیون ریشه که خطر اکستروژن محلول را افزایش می‌دهند', en: 'Screen radiographs for open apices, root resorption, or perforations that dramatically increase extrusion risk' },
      { fa: 'پوشاندن چشم بیمار با عینک محافظ و حفاظت لباس با پیش‌بند ضدآب پیش از باز کردن درب محلول NaOCl', en: 'Ensure protective eyewear and waterproof patient bib before transferring NaOCl over the patient' },
    ],
    requiredInstruments: [
      { fa: 'سرنگ‌های Luer-Lock برچسب‌دار مجزا برای NaOCl، EDTA و نرمال سالین استریل', en: 'Separately labeled Luer-Lock syringes for NaOCl, 17% EDTA, and sterile saline' },
      { fa: 'سرسوزن‌های شستشوی باریک ۳۰G (یا ۲۷G) دارای نوک بسته و دریچه جانبی (Side-Vented) با استاپ عمق', en: '30G (or 27G) closed-end, side-vented irrigation needles with depth stops' },
      { fa: 'تیپ اکتیویشن اولتراسونیک غیربرنده (PUI)، سونیک یا مخروط پلیمری / گوتاپرکای هم‌سایز برای اکتیواسیون دینامیک (MDA)', en: 'Passive ultrasonic (PUI), sonic/polymer agitation tip, or matched gutta-percha cone for manual dynamic activation (MDA)' },
      { fa: 'نوک باریک میکروساکشن اندودانتیکس در مدخل حفره دسترسی', en: 'Fine endodontic micro-suction tip positioned at access cavity opening' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-endo-files'],
    materials: [
      { fa: 'محلول هیپوکلریت سدیم تازه (تامین‌شده در ظرف مات دور از نور و حرارت؛ غلظت مطابق پروتکل کلینیک و برگه ایمنی)', en: 'Fresh sodium hypochlorite (stored in opaque light-shielded container; concentration per clinic protocol/IFU)' },
      { fa: 'محلول کیلیت‌کننده EDTA ۱۷٪ جهت حذف بخش غیرآلی اسمیرلیر', en: '17% EDTA chelating solution for inorganic smear-layer removal' },
      { fa: 'نرمال سالین استریل جهت شستشوی واسط بین محلول‌های شیمیایی ناسازگار', en: 'Sterile normal saline for intermediate chemical flushing' },
      { fa: 'کلرهگزیدین ۲٪ (در صورت اندیکاسیون تکمیلی؛ منحصراً پس از خنثی‌سازی و شستشوی کامل NaOCl با سالین)', en: '2% Chlorhexidine gluconate (optional adjunct—strictly after thorough saline flush of NaOCl)' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta'],
    equipmentPreparation: [
      { fa: 'تنظیم استاپ لاستیکی روی سرسوزن ۳۰G دریچه جانبی دقیقاً ۱ تا ۲ میلی‌متر کوتاه‌تر از طول کارکرد تاییدشده', en: 'Set rubber stop on 30G side-vented needle strictly 1–2 mm short of working length' },
      { fa: 'بررسی قفل کامل Luer-Lock و تست روان بودن پیستون خارج از دهان برای جلوگیری از جهش ناگهانی فشار', en: 'Confirm secure Luer-Lock seating and smooth plunger motion outside mouth to avoid sudden pressure spikes' },
      { fa: 'آماده بودن سرنگ یدک نرمال سالین استریل و دسترسی فوری به چشم‌شوی اضطراری در محیط کلینیک', en: 'Keep sterile saline flush ready and verify clinic eyewash station accessibility' },
    ],
    contentSections: [
      {
        id: 'endo-irr-sec-overview',
        domain: 'overview',
        title: { fa: '۱. هدف بیولوژیک شستشو و چرا فایلینگ به تنهایی کافی نیست', en: '1. Biological Rationale: Why Mechanical Shaping Alone Fails' },
        body: {
          fa: 'بررسی‌های میکرو‌سی‌تی نشان می‌دهند که ابزارهای دستی و روتاری درصد قابل توجهی از دیواره‌های کانال (به ویژه نواحی بیضی، ایستموس‌ها و باله‌های جانبی) را لمس نمی‌کنند. بنابراین شستشوی شیمیایی تنها راه تعلیق دبریس عاجی، انحلال بافت آلی پالپ، نفوذ به بیوفیلم باکتریایی و باز کردن توبول‌های عاجی است.',
          en: 'Micro-CT studies confirm that rotary and hand instruments leave substantial portions of canal walls (fins, isthmuses, oval recesses) untouched. Chemomechanical irrigation is essential to suspend debris, dissolve organic pulp remnants, disrupt biofilm, and remove the smear layer.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-irr-sec-chemistry',
        domain: 'indications',
        title: { fa: '۲. خواص، محدودیت‌ها و تداخلات شیمیایی محلول‌های شستشو', en: '2. Irrigant Pharmacology, Limitations & Chemical Compatibility' },
        body: {
          fa: 'هر محلول شستشو نقش شیمیایی مجزایی دارد و هیچ محلول واحدی هم‌زمان بافت آلی و لایه اسمیر غیرآلی را پاک نمی‌کند. شناخت تداخلات میان محلول‌ها برای حفظ اثر ضدمیکروبی و پیشگیری از تشکیل رسوبات سمی ضروری است.',
          en: 'No single irrigant accomplishes both organic dissolution and inorganic smear-layer removal; understanding chemical incompatibilities prevents loss of efficacy and toxic precipitate formation.',
        },
        bullets: [
          {
            fa: 'هیپوکلریت سدیم (NaOCl): حلال اصلی بافت آلی نکروتیک و زنده با طیف وسیع ضدباکتری و ضدبیوفیلم، اما فاقد اثر روی بخش غیرآلی اسمیرلیر و دارای سمیت شدید در تماس با بافت پریاپیکال؛ غلظت بالینی (معمولاً در بازه حدود ۰.۵٪ تا ۵.۲۵٪/۶٪) بر اساس پروتکل مصوب موسسه و ارزیابی ریسک اپیکال انتخاب می‌شود.',
            en: 'Sodium hypochlorite (NaOCl): primary organic tissue solvent and broad-spectrum antimicrobial, but ineffective against inorganic smear layer and highly cytotoxic periapically; clinical strength (commonly ~0.5%–5.25%/6%) follows institutional protocol and apical extrusion risk.',
          },
          {
            fa: 'EDTA ۱۷٪: کیلیت‌کننده کلسیم برای انحلال بخش معدنی لایه اسمیر و باز کردن مدخل توبول‌های عاجی؛ کاربرد پایانی کوتاه‌مدت (حدود ۱ دقیقه) توصیه می‌شود تا ضمن تمیزی، اروژن بیش‌ازحد عاج پره‌توبولار رخ ندهد.',
            en: '17% EDTA: chelates calcium ions to remove inorganic smear layer; short final contact (~1 minute) cleans tubule orifices while avoiding excessive peritubular dentin erosion.',
          },
          {
            fa: 'کلرهگزیدین ۲٪ (CHX): اثر ضدمیکروبی وسیع و ماندگاری سطحی (Substantivity)، ولی فاقد توان انحلال بافت آلی؛ تماس مستقیم CHX با NaOCl بلافاصله رسوب قهوه‌ای-نارنجی حاوی پاراکلروآنیلین (PCA) با پتانسیل سمیت ایجاد می‌کند—همواره بین آن دو با سالین فراوان بشویید.',
            en: '2% Chlorhexidine (CHX): provides antimicrobial substantivity but cannot dissolve necrotic tissue; direct contact with NaOCl forms a toxic orange-brown para-chloroaniline (PCA)-containing precipitate—always flush thoroughly with sterile saline between them.',
          },
          {
            fa: 'تداخل NaOCl + EDTA: EDTA کلر آزاد هیپوکلریت را به سرعت غیرفعال می‌کند؛ بنابراین از این دو در یک ظرف یا به صورت مخلوط همزمان استفاده نکنید.',
            en: 'NaOCl + EDTA interaction: EDTA rapidly consumes free available chlorine in NaOCl—use sequentially rather than simultaneously.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'phillips-materials', 'basrani-2007-pca', 'calt-serper-2002-edta'],
      },
      {
        id: 'endo-irr-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های آناتومیک و پیشگیری از «قفل بخار اپیکال» (Vapor Lock)', en: '3. Anatomic Limits, Fluid Dynamics & Apical Vapor Lock' },
        body: {
          fa: 'حباب گاز به دام افتاده در انتهای بسته کانال (Apical Vapor Lock) مانع رسیدن محلول شستشو به ۱ تا ۲ میلی‌متر انتهایی می‌شود، مگر آنکه حجم، عمق سوزن و اکتیواسیون کنترل شوند.',
          en: 'Because the apical root acts as a closed-end tube, trapped gas bubbles (apical vapor lock) block passive irrigant exchange in the final 1–2 mm unless needle depth, canal taper, and agitation overcome surface tension.',
        },
        bullets: [
          {
            fa: 'سوزن ۳۰G دریچه جانبی برای رسیدن به ۱–۲ میلی‌متری طول کارکرد حداقل نیازمند آماده‌سازی کانال تا سایز حدود #25/#30 است تا فضای بازگشت (Reflux) دور سوزن وجود داشته باشد.',
            en: 'Effective 30G needle placement 1–2 mm short of WL generally requires apical enlargement (~#25–#30) so irrigant flows freely back coronally without building apical pressure.',
          },
          {
            fa: 'در صورت اپکس باز، تحلیل یا پرفوراسیون، جریان فشار مثبت را محدود و سوزن را کوتاه‌تر نگه دارید یا سیستم فشار منفی به کار ببرید.',
            en: 'In open apices, resorption, or perforations, pull needle further coronally, minimize expression rate, or use negative-pressure irrigation.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-irr-sec-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، وضعیت اپکس و حساسیت‌های شیمیایی', en: '4. Patient & Root Apex Assessment Before Irrigation' },
        body: {
          fa: 'قبل از تزریق محلول، وضعیت بلوغ یا تحلیل ریشه، احتمال ارتباط با سینوس فک بالا یا کانال عصب آلوئولار و سابقه حساسیت/آسم بیمار بررسی شود.',
          en: 'Assess apical patency/resorption width, proximity to maxillary sinus or mandibular canal, and any known chlorine/chlorhexidine hypersensitivity before dispensing irrigants.',
        },
        sourceIds: ['cohen-endo', 'little-falace'],
      },
      {
        id: 'endo-irr-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سرنگ، فشار کنترل‌شده و اکتیواسیون شستشو', en: '5. Syringe Control & Irrigant Activation Techniques' },
        body: {
          fa: 'اکتیواسیون کنترل‌شده محلول در کانال کاملاً شکل‌دهی‌شده بدون تماس خشن با دیواره، دسترسی به ایستموس‌ها و حذف حباب هوا را بسیار افزایش می‌دهد.',
          en: 'Safe irrigant agitation in a shaped canal breaks apical vapor lock and drives disinfectant into uninstrumented recesses.',
        },
        bullets: [
          {
            fa: 'تکنیک فشار با انگشت سبابه: به جای انگشت شست از انگشت سبابه روی پیستون با حرکت مداوم رفت‌وبرگشتی سوزن (۱–۲ میلی‌متر) استفاده کنید تا سوزن قفل نشود.',
            en: 'Use index-finger plunger control combined with continuous 1–2 mm up-and-down needle oscillation to prevent binding.',
          },
          {
            fa: 'اکتیواسیون دینامیک دستی (MDA): حرکت پمپی ملایم مستر کن گوتاپرکا (۲–۳ میلی‌متر عمودی) داخل کانال پر از محلول حباب اپیکال را خارج می‌کند.',
            en: 'Manual Dynamic Activation (MDA): gentle 2–3 mm pumping strokes with a fitted gutta-percha cone safely displace apical vapor lock.',
          },
          {
            fa: 'اکتیواسیون اولتراسونیک غیربرنده (PUI) یا سونیک: تیپ را ۲ میلی‌متر کوتاه‌تر از طول کارکرد و آزاد در مرکز کانال نگه دارید تا دیواره عاجی پله نشود.',
            en: 'Passive ultrasonic/sonic agitation: keep tips passive, non-binding, and 2 mm short of working length to prevent canal ledging.',
          },
        ],
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-irr-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. ترتیب استاندارد شستشو در طول و پایان درمان', en: '6. Stepwise Intra-Op & Final Irrigation Sequence' },
        body: {
          fa: 'حجم و توالی محلول‌ها باید به صورت پیوسته بین فایل‌ها اجرا شود و در پایان کار لایه اسمیر غیرآلی برداشته شده و محلول فعال مجدد کانال را پاکسازی نماید.',
          en: 'Maintain continuous irrigant replenishment between instrument passes followed by a structured final smear-layer removal protocol.',
        },
        bullets: [
          {
            fa: 'حین شکل‌دهی: حفظ حوضچه NaOCl تازه در اتاق پالپ و شستشوی آرام با ۲–۵ میلی‌لیتر بین هر سایز فایل همراه کنترل پاتنسی.',
            en: 'During shaping: keep pulp chamber flooded with fresh NaOCl and irrigate smoothly between file passes.',
          },
          {
            fa: 'پروتکل پایانی اسمیرلیر: شستشوی نهایی با EDTA ۱۷٪ (حدود ۱ دقیقه با اکتیواسیون ملایم)، سپس شستشوی واسط با نرمال سالین استریل و شستشوی نهایی ضدعفونی‌کننده طبق پروتکل کلینیک (در صورت استفاده کوتاه از NaOCl پس از EDTA از تماس طولانی برای پیشگیری از اروژن عاج بپرهیزید، و پیش از هر کاربرد CHX شستشوی کامل با سالین الزامی است).',
            en: 'Final rinse sequence: 17% EDTA (~1 min with gentle agitation) to clear smear layer, followed by sterile saline flush and final antimicrobial rinse per protocol (avoid prolonged post-EDTA NaOCl to limit dentin erosion; enforce full saline separation before any CHX).',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'calt-serper-2002-edta', 'basrani-2007-pca'],
      },
      {
        id: 'endo-irr-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت شستشو و سلامت میدان ایزوله', en: '7. Irrigation Quality Control & Seal Verification' },
        body: {
          fa: 'خروج محلول کاملاً شفاف بدون دبریس معلق، خشک شدن سریع با پیپرپوینت بدون بوی تعفن و سلامت کامل مخاط زیر رابردم شاخص کیفیت پایان شستشو هستند.',
          en: 'Clear irrigant return without visible dentin mud, clean odor-free paper points, and dry unblanched mucosa verify quality completion.',
        },
        sourceIds: ['cohen-endo', 'cdc-infection'],
      },
      {
        id: 'endo-irr-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول شستشو و پیشگیری', en: '8. Common Irrigation Errors & Prevention' },
        body: {
          fa: 'تکیه بر شستشوی اندک یا تزریق بی‌محابا با سوزن درگیر در دیواره شایع‌ترین اشتباهات قابل پیشگیری در اتاق عمل است.',
          en: 'Low irrigant volume, stale solutions, and wedged needle delivery are the primary preventable irrigation errors.',
        },
        bullets: [
          {
            fa: 'قفل کردن سرسوزن در کانال تنگ یا استفاده از سوزن انتها-باز (Open-Ended) با فشار شست.',
            en: 'Wedging an irrigation needle in a narrow canal or applying thumb force through an open-ended needle.',
          },
          {
            fa: 'اختلاط همزمان NaOCl با EDTA یا CHX بدون شستشوی میانی با نرمال سالین، یا استفاده از بطری NaOCl تاریخ‌گذشته در نور.',
            en: 'Mixing NaOCl directly with EDTA/CHX without saline flushing, or dispensing degraded light-exposed NaOCl.',
          },
        ],
        sourceIds: ['cohen-endo', 'phillips-materials'],
      },
      {
        id: 'endo-irr-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی نشت مخاطی، خونریزی مقاوم و انسداد جریان', en: '9. Troubleshooting Leakage, Bleeding & Flow Obstruction' },
        body: {
          fa: 'در صورت مشاهده طعم کلر توسط بیمار یا بازگشت خون و دبریس، پیش از ادامه تزریق، علت را سریعاً برطرف کنید.',
          en: 'Any patient report of chlorine taste or obstructed needle return requires halting and fixing the cause before another drop is expressed.',
        },
        bullets: [
          {
            fa: 'طعم کلر یا نشت زیر شیت: مکش فوری، شستشوی دهان با آب/سالین، خشک کردن حاشیه طوق و آب‌بندی مجدد با رزین لیکوئید دام.',
            en: 'Chlorine taste or seepage: suction immediately, rinse mucosa thoroughly, dry margin, and re-seal gaps with light-cured liquid dam.',
          },
          {
            fa: 'عدم بازگشت محلول حین تزریق (Lack of Reflux): تزریق را بلافاصله قطع کرده سوزن را ۱–۲ میلی‌متر به تاج برگردانید و کالیبراسیون شکل‌دهی تاج را بررسی نمایید.',
            en: 'Absent coronal reflux: stop plunger pressure immediately, withdraw needle 1–2 mm coronally, and confirm adequate canal flare.',
          },
        ],
        sourceIds: ['aae-endo', 'ingle-endo'],
      },
      {
        id: 'endo-irr-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بحرانی و مدیریت حادثه هیپوکلریت (NaOCl Accident)', en: '10. Critical Safety & Sodium Hypochlorite Accident Management' },
        body: {
          fa: 'عبور NaOCl از اپکس به بافت نرم پریاپیکال، همولیز گلبول‌های قرمز، نکروز بافتی و تورم/اکیموز سریع ایجاد می‌کند. پیشگیری مطلق با سوزن دریچه جانبی، استاپ عمق و فشار پایین همیشه اولویت اول است.',
          en: 'Extrusion of NaOCl beyond the apex causes immediate hemolysis, endothelial injury, chemical necrosis, severe pain, and rapid edema/ecchymosis. Prevention via non-binding side-vented needles is paramount.',
        },
        bullets: [
          {
            fa: 'اقدام فوری در بروز حادثه مشکوک: توقف فوری تزریق، شستشوی ملایم کانال با نرمال سالین استریل، اطمینان‌بخشی آرام به بیمار و تزریق بی‌حسی موضعی برای کنترل درد حاد.',
            en: 'Immediate chairside response: halt irrigation at once, flush canal gently with sterile normal saline, reassure patient calmly, and consider local anesthesia for acute pain.',
          },
          {
            fa: 'حمایت بافتی و پیگیری: اعمال کمپرس سرد در ۲۴ ساعت نخست (و سپس کمپرس گرم پس از ۲۴ ساعت طبق پروتکل پیگیری)، پایش دقیق راه هوایی/تورم ساب‌مندیبولار یا نزدیک چشم، و تجویز مسکن یا ارجاع اورژانس بیمارستانی بر اساس شدت و پروتکل موسسه.',
            en: 'Follow-up care: cold compresses during the first 24 hours (transitioning to warm compresses after 24 hours per protocol), close monitoring of airway/orbital/facial swelling progression, and analgesic or escalated hospital care strictly per institutional protocol.',
          },
        ],
        sourceIds: ['aae-endo', 'ingle-endo', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'endo-irr-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی شستشودهنده‌ها و حوادث ایمنی', en: '11. Irrigation & Safety Event Documentation' },
        body: {
          fa: 'ثبت دقیق محلول‌های استفاده‌شده، ترتیب پایانی و وضعیت سلامت بافت نرم، هم برای پیگیری درمان چندجلسه‌ای و هم برای گزارش‌دهی ایمنی کلینیکی ضروری است.',
          en: 'Recording irrigants, final smear-layer sequence, activation method, and soft-tissue integrity supports clinical continuity and safety governance.',
        },
        bullets: [
          {
            fa: 'ثبت نوع محلول‌ها، ترتیب نهایی (مثل NaOCl سپس EDTA ۱۷٪ و شستشوی پایانی)، روش اکتیواسیون (MDA/PUI) و سلامت بافت مخاطی در پایان جلسه.',
            en: 'Document irrigant agents, final smear-layer sequence, agitation technique, and intact mucosal status at completion.',
          },
          {
            fa: 'در صورت وقوع هرگونه نشت مخاطی یا اکستروژن اپیکال، زمان رویداد، اقدامات فوری انجام‌شده و دستورالعمل پیگیری بیمار به طور دقیق درج شود.',
            en: 'Record exact timeline, immediate countermeasures, and patient follow-up plan if any mucosal splash or suspected extrusion occurred.',
          },
        ],
        sourceIds: ['cohen-endo', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-irr-p1',
        text: { fa: 'اطمینان از سیل کامل رابردم و پوشیدن عینک محافظ توسط بیمار، پزشک و دستیار', en: 'Verify leak-free rubber dam seal and protective eyewear for patient and clinical team' },
        detail: { fa: 'لبه‌های شیت رابردم باید در طوق دندان معکوس شده و هرگونه درز ریز با لیکوئید دام مسدود شده باشد.', en: 'Ensure inverted dam cuff and zero mucosal seepage beneath clamps before introducing NaOCl.' },
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-irr-p2',
        text: { fa: 'تایید برچسب سرنگ‌های Luer-Lock، استاپ ۱–۲ میلی‌متر کوتاه‌تر از WL و استقرار میکروساکشن کنار حفره دسترسی', en: 'Confirm labeled Luer-Lock syringes, depth stop 1–2 mm short of WL, and micro-suction at chamber orifice' },
        materialRef: 'mat-naocl',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-irr-s1',
        text: { fa: 'تزریق آرام NaOCl با حرکت رفت‌وبرگشتی سوزن دریچه جانبی آزاد و مکش همزمان از اتاق پالپ', en: 'Express NaOCl slowly with continuous oscillating side-vented needle and simultaneous chamber suction' },
        detail: { fa: 'از فشار ملایم انگشت سبابه استفاده کنید و به محض احساس مقاومت در حرکت سوزن، آن را ۱–۲ میلی‌متر کرونالی‌تر بکشید.', en: 'Use gentle index-finger pressure; if needle engages canal walls, pull back 1–2 mm immediately.' },
        warning: { fa: 'قفل کردن نوک سوزن در دیواره کانال باعث افزایش شدید فشار هیدرواستاتیک و حادثه هیپوکلریت می‌شود.', en: 'Wedging the needle tip forces caustic irrigant past the apex, risking severe NaOCl accident.' },
        materialRef: 'mat-naocl',
        critical: true,
      },
      {
        id: 'endo-irr-s2',
        text: { fa: 'شستشوی مداوم بین هر تعویض فایل برای معلق‌سازی دبریس و جلوگیری از مسدود شدن کانال', en: 'Irrigate copiously between every file pass to suspend dentin debris and prevent blockage' },
        detail: { fa: 'پس از شکل‌دهی هر سایز، کانال را شسته و با فایل #10 مسیر اپیکال را باز نگه دارید.', en: 'Flush after each instrument and confirm gentle patency so dentin mud does not pack apically.' },
        instrumentRef: 'inst-endo-files',
      },
      {
        id: 'endo-irr-s3',
        text: { fa: 'شستشوی واسط با سالین و کاربرد کنترل‌شده EDTA ۱۷٪ جهت حذف اسمیرلیر پیش از خشک‌کردن نهایی', en: 'Perform intermediate saline flush and apply controlled 17% EDTA rinse to remove smear layer' },
        detail: { fa: 'زمان تماس EDTA را حدود ۱ دقیقه کنترل کنید تا از اروژن بیش از حد عاج و نرم شدن دیواره جلوگیری شود.', en: 'Limit EDTA exposure (~1 minute) to clear smear layer without over-eroding peritubular dentin.' },
        materialRef: 'mat-edta',
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-irr-s4',
        text: { fa: 'اکتیواسیون ایمن محلول (MDA با گوتاپرکا، سونیک/پلیمری یا PUI غیربرنده بدون تماس دیواره)', en: 'Agitate irrigant safely (MDA with gutta-percha, sonic/polymer, or passive ultrasonic non-binding tip)' },
        detail: { fa: 'در اکتیواسیون اولتراسونیک، تیپ باید آزادانه و ۲ میلی‌متر کوتاه‌تر از طول کارکرد ارتعاش یابد.', en: 'Keep passive ultrasonic tips centered, free of wall contact, and 2 mm short of working length.' },
      },
      {
        id: 'endo-irr-s5',
        text: { fa: 'شستشوی نهایی هم‌ساز با سیلر انتخابی (شستشوی سالین در صورت استفاده از CHX یا بایوسرامیک طبق IFU)', en: 'Execute final rinse protocol compatible with planned sealer chemistry (with saline flush if using CHX)' },
        sourceRef: 'manufacturer-ifu-unverified',
      },
    ],
    qualityControl: [
      { fa: 'خروج محلول شفاف بدون دبریس معلق در شستشوی نهایی و تمیز بودن دیواره‌های اتاق پالپ', en: 'Clear irrigant return free of dentin shavings and clean pulp chamber walls' },
      { fa: 'عدم وجود هرگونه نشت هیپوکلریت زیر رابردم یا سفیدی/التهاب مخاطی', en: 'Zero rubber dam leakage or mucosal bleaching during irrigation cycles' },
      { fa: 'تضمین شستشوی واسط با سالین در تمام موارد کاربرد ترکیبی محلول‌ها (جلوگیری از رسوب PCA)', en: 'Verified intermediate saline rinse whenever switching between incompatible irrigants' },
    ],
    safetyNotes: [
      {
        fa: 'سوزن شستشو را هرگز در دیواره کانال گیر نیندازید و همیشه در فضای آزاد ۱–۲ میلی‌متر کوتاه‌تر از طول کارکرد با حرکت رفت‌وبرگشتی تزریق کنید.',
        en: 'Never bind the irrigation needle; keep 1–2 mm short of working length with passive oscillating motion.',
      },
      {
        fa: 'بین هیپوکلریت سدیم و کلرهگزیدین حتماً با سالین فراوان بشویید تا رسوب سمی پاراکلروآنیلین تشکیل نشود.',
        en: 'Always flush thoroughly with saline between NaOCl and chlorhexidine to prevent toxic para-chloroaniline precipitate.',
      },
    ],
    warnings: [
      { fa: 'در دندان‌های با اپکس باز یا پرفوراسیون، جریان فشار مثبت را به شدت محدود یا از سیستم فشار منفی استفاده کنید.', en: 'In open apices or perforations, minimize positive pressure or use negative-pressure irrigation systems.' },
    ],
    commonMistakes: [
      {
        fa: 'تزریق با فشار انگشت شست در حالت قفل بودن سوزن که خطر حادثه هیپوکلریت را به شدت افزایش می‌دهد.',
        en: 'Applying forceful thumb pressure while the needle is wedged, risking severe NaOCl extrusion accident.',
      },
      {
        fa: 'شستشو با EDTA برای مدت طولانی یا مخلوط همزمان با NaOCl که سبب تخریب عاج و بی‌اثر شدن کلر می‌شود.',
        en: 'Leaving EDTA in canals overly long or mixing directly with NaOCl, eroding dentin and neutralizing chlorine.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت شک به حادثه هیپوکلریت: توقف فوری شستشو، شستشوی آرام با سالین، بی‌حسی موضعی جهت درد، کمپرس سرد ۲۴ ساعت اول، ارزیابی راه هوایی/چشم و پیگیری دقیق یا ارجاع اورژانس.', en: 'If NaOCl extrusion occurs: stop at once, rinse canal gently with saline, manage acute pain, apply cold compresses initially, monitor airway/orbital edema, and escalate if indicated.' },
      { fa: 'در صورت پاشش به لباس یا پوست/چشم بیمار: شستشوی فوری و ممتد با آب فراوان یا چشم‌شوی استریل و ارزیابی چشم‌پزشکی در درگیری چشمی.', en: 'For accidental dermal or ocular splash: flush immediately with copious water/eyewash and seek urgent ophthalmology evaluation for eye contact.' },
    ],
    documentation: [
      { fa: 'ثبت نوع محلول‌های شستشو، حجم تقریبی، ترتیب پایانی، روش اکتیواسیون و سلامت مخاط در پرونده', en: 'Record irrigants used, final sequence, agitation technique, and absence of adverse mucosal events' },
      { fa: 'در صورت وقوع اکستروژن: ثبت دقیق ساعت، علامت بیمار، حجم تخمینی، اقدامات اولیه و پیگیری روزانه', en: 'In any suspected extrusion: document timestamp, symptoms, immediate management, airway screen, and follow-up plan' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'phillips-materials', 'basrani-2007-pca', 'calt-serper-2002-edta', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['irrigation', 'naocl', 'edta', 'chx', 'vapor lock', 'شستشوی کانال'],
  }),
];
