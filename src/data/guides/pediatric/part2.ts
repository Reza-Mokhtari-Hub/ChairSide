import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PEDIATRIC_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'pediatric-pulpotomy-ssc',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-pulpotomy',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'پالپوتومی دندان شیری و محافظت پالپ', en: 'Primary Molar Pulpotomy' },
    englishTerminology: 'Vital Coronal Pulpotomy (Primary Teeth)',
    description: {
      fa: 'پروتکل استاندارد برداشت کامل پالپ تاجی در دندان‌های شیری با پالپیت برگشت‌پذیر و عاری از التهاب رادیکولار، ارزیابی هموستاز ۳ تا ۵ دقیقه‌ای در دهانه کانال‌ها، سیل بیوسرامیکی با MTA یا بایودنتین و محافظت فوری با روکش SSC.',
      en: 'Standardized coronal pulp amputation in vital primary molars without radicular inflammation, 3–5 minute hemostasis diagnostic check, MTA/Biodentine bioceramic dressing, and immediate SSC coronal seal.',
    },
    summary: {
      fa: 'پالپوتومی دندان شیری تنها در دندان زنده بدون درد خودبه‌خودی شبانه، بدون ضایعه فورکیشن و با توقف خونریزی ریشه‌ای ظرف ۳ تا ۵ دقیقه قابل پیش‌بینی است؛ و در گایدلاین‌های معاصر AAPD بیوسرامیک‌ها (MTA/Biodentine) بر فرموکرزول ارجحیت دارند.',
      en: 'Primary pulpotomy requires vital radicular pulp without nocturnal pain, furcation pathosis, or uncontrolled hemorrhage past 3–5 minutes, favoring MTA or Biodentine over formocresol per contemporary AAPD guidance.',
    },
    purpose: {
      fa: 'حفظ حیات پالپ ریشه‌ای و نگهداری دندان شیری بدون علامت به عنوان بهترین فضانگهدار طبیعی تا زمان رویش دندان جانشین.',
      en: 'Preserve radicular pulp vitality and maintain the primary molar as a natural space maintainer until physiological exfoliation.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 35,
    icon: 'Smile',
    indications: [
      { fa: 'اکسپوژر پالپ حین حذف پوسیدگی در دندان شیری زنده و بدون نشانه‌های نکروز یا التهاب ریشه‌ای', en: 'Carious pulp exposure in a vital primary tooth free of radicular pathosis' },
      { fa: 'حفظ حداقل دوسوم طول ریشه فیزیولوژیک در رادیوگرافی و قابلیت ترمیم تاج با روکش SSC در همان جلسه', en: 'Radiographically intact root length (≥2/3) and tooth restorability (typically immediate SSC)' },
    ],
    contraindications: [
      { fa: 'درد خودبه‌خودی شبانه، حساسیت به دق، لقی پاتولوژیک، فیستول لثه‌ای، تحلیل داخلی/خارجی پاتولوژیک ریشه یا رادیولوسنسی فورکیشن', en: 'Spontaneous nocturnal pain, percussion tenderness, sinus tract, pathologic internal/external root resorption, or furcation pathosis' },
      { fa: 'تداوم خونریزی تیره و کنترل‌نشده ریشه‌ای پس از ۳ تا ۵ دقیقه فشار پنبه استریل مرطوب (نیازمند تغییر به پالپکتومی)', en: 'Persistent dark hyperemic radicular bleeding failing to arrest after 3–5 min damp sterile cotton pressure (convert to pulpectomy)' },
    ],
    patientFactors: [
      { fa: 'بررسی همکاری کودک برای تحمل بی‌حسی و رابردم و برنامه‌ریزی ترمیم نهایی تاجی (معمولاً روکش SSC) در همان جلسه جهت حفظ سیل تاجی', en: 'Confirm child tolerance for anesthesia/rubber dam and plan immediate coronal restoration (typically SSC) same visit' },
    ],
    requiredInstruments: [
      { fa: 'ست رابردم کودکان و کلمپ متناسب مولر شیری دارای نخ ایمنی', en: 'Pediatric rubber dam kit & floss-tethered primary molar clamp' },
      { fa: 'فرز کارباید/الماسی برای برداشت کامل سقف اتاق پالپ + اکسکاویتور قاشقی تیز بزرگ استریل مجزا برای ورود به پالپ', en: 'Chamber-unroofing bur & dedicated sterile large sharp spoon excavator' },
      { fa: 'اپلیکاتور MTA (MTA carrier) و پلیت‌های پنبه استریل مرطوب‌شده با سالین', en: 'MTA carrier & sterile saline-moistened cotton pellets' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps'],
    materials: [
      { fa: 'MTA یا Biodentine (ارجحیت بالا در گایدلاین AAPD؛ پرهیز از فرموکرزول در استانداردهای نوین)', en: 'MTA or Biodentine (preferred per contemporary AAPD guidelines over formocresol)' },
      { fa: 'پد/اسلب استریل و سمان بیس IRM یا گلاس آینومر مدیفای‌شده با رزین (RMGI)', en: 'Sterile mixing pad & IRM or RMGI chamber base' },
      { fa: 'نرمال سالین استریل برای شستشوی ملایم و کنترل خونریزی', en: 'Sterile saline for gentle chamber rinsing and hemostasis' },
    ],
    materialRefs: ['mat-mta', 'mat-rmgi'],
    equipmentPreparation: [
      { fa: 'جداسازی یک اکسکاویتور استریل دست‌نخورده جهت ورود به پالپ پس از پاک کردن پوسیدگی محیطی، و آماده‌سازی سالین استریل و MTA', en: 'Set aside an uncontaminated sterile spoon excavator for chamber entry after caries removal; stage sterile saline and MTA' },
    ],
    contentSections: [
      {
        id: 'ped-pulp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق بیولوژیک پالپوتومی در دندان شیری زنده', en: '1. Biological Rationale for Vital Primary Pulpotomy' },
        body: {
          fa: 'پالپوتومی تاجی بافت پالپ ملتهب تاجی را به‌طور کامل تا دهانه کانال‌ها برمی‌دارد تا پالپ سالم و غیرعفونی ریشه‌ها حیات خود را حفظ کرده و دندان شیری به عنوان طبیعی‌ترین فضانگهدار باقی بماند.',
          en: 'Coronal pulpotomy amputates irreversibly inflamed coronal tissue cleanly to the canal orifices so healthy radicular pulp maintains tooth vitality and natural arch space.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pulp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. معیارهای انتخاب دندان و ارجحیت MTA/بایودنتین', en: '2. Indications & Bioceramic Medicament Preference' },
        body: {
          fa: 'تنها در اکسپوژر پوسیدگی دندان شیری زنده بدون درد شبانه و با حداقل دوسوم ریشه سالم قابل اجراست؛ گایدلاین AAPD امروزه MTA یا بایوسرامیک‌ها را بر فرموکرزول به دلیل نگرانی‌های فرمالدهید ترجیح می‌دهد.',
          en: 'Indicated in carious exposures of vital primary molars with ≥2/3 root length and zero radicular symptoms; contemporary AAPD guidance prioritizes MTA/Biodentine over formocresol.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pulp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و مرز تغییر طرح به پالپکتومی', en: '3. Contraindications & Conversion Threshold to Pulpectomy' },
        body: {
          fa: 'هرگونه درد خودبه‌خودی شبانه، فیستول، ضایعه فورکیشن یا خونریزی پالپ ریشه‌ای که ظرف ۳ تا ۵ دقیقه با پنبه مرطوب متوقف نشود، نشانگر درگیری ریشه‌ای و منع پالپوتومی است.',
          en: 'Nocturnal pain, sinus tracts, furcation radiolucency, or persistent bleeding beyond 3–5 minutes of cotton pressure signal radicular inflammation and contraindicate pulpotomy.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pulp-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی رادیوگرافی پیش‌عمل و پیش‌آگهی فضانگهداری', en: '4. Pre-Op Radiographic Triage & Restorative Planning' },
        body: {
          fa: 'بررسی سلامت کرپت جوانه دندان دائمی زیرین، نبود تحلیل داخلی ریشه و امکان نصب روکش کامل (SSC) در همان ویزیت پیش از آغاز بی‌حسی ارزیابی می‌شوند.',
          en: 'Check radiograph for intact lamina dura at the permanent bud, absence of internal resorption, and feasibility of immediate full-coverage SSC seal.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pulp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ابزار استریل مجزا و ایزولاسیون رابردم', en: '5. Aseptic Second-Spoon Segregation & Dam Setup' },
        body: {
          fa: 'جدا نگه‌داشتن اکسکاویتور استریل تمیز از فرزهای برداشت پوسیدگی و بستن نخ ایمنی به کلمپ رابردم شیری از ورود باکتری به بافت ریشه‌ای پیشگیری می‌کند.',
          en: 'Separate clean sterile pulp-entry instruments from caries-excavation burs and mount a floss-tethered pediatric rubber dam before pulp exposure.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pulp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی پاکسازی محیطی، برداشت تاجی، هموستاز و سیل', en: '6. Stepwise Unroofing, 3–5 Min Hemostasis & Bioceramic Seal' },
        body: {
          fa: 'ابتدا تمام پوسیدگی محیطی پیش از ورود به سقف پالپ برداشته می‌شود؛ سپس سقف کامل و پالپ تاجی تا دهانه کانال‌ها حذف، خونریزی ظرف ۳ تا ۵ دقیقه با پنبه مرطوب سالین کنترل و MTA یا بایودنتین با بیس RMGI/IRM و روکش SSC قرار می‌گیرد.',
          en: 'Clear all peripheral caries first, unroof chamber completely, amputate coronal pulp cleanly to orifices, confirm physiologic hemostasis within 3–5 minutes using saline cotton, dress with MTA/Biodentine per IFU, seal with RMGI/IRM, and restore with SSC.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-pulp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت هموستاز و انطباق رادیوگرافیک ماده پالپوتومی', en: '7. Hemostasis & Post-Op Radiographic Seal QC' },
        body: {
          fa: 'لخته نازک یا توقف تمیز خونریزی در دهانه‌ها پیش از گذاشتن MTA (بدون جاگذاشتن تکه‌های پالپ زیر سقف) و تماس همگن ماده روی دهانه کانال‌ها بدون حباب در رادیوگرافی تایید می‌شود.',
          en: 'Verify clean orifice hemostasis free of overhanging pulp remnants and confirm dense void-free bioceramic placement over canal orifices on radiograph.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pulp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در پالپوتومی شیری', en: '8. Common Primary Pulpotomy Errors' },
        body: {
          fa: 'جاگذاشتن شاخک یا تگ پالپی در زیر سقف اتاق پالپ (باعث ادامه خونریزی کاذب)، یا گذاشتن پانسمان موقت بدون روکش SSC قطعی که موجب ریزنشت و شکست درمان می‌شود.',
          en: 'Incomplete chamber roof/tag removal mimicking radicular hemorrhage, or delaying definitive SSC crown placement after pulpotomy.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-pulp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی خونریزی مداوم پس از ۵ دقیقه', en: '9. Troubleshooting Persistent Bleeding Beyond 5 Minutes' },
        body: {
          fa: 'در صورت تداوم خونریزی، ابتدا بقایای احتمالی بافت تاجی زیر لبه‌های دیواره را با اکسکاویتور تمیز کرده و مجدد فشار پنبه دهید؛ اگر خونریزی همچنان بند نیامد، فوراً به پالپکتومی کامل تغییر دهید.',
          en: 'Re-inspect for residual coronal tags along walls; if dark radicular bleeding still persists past 5 minutes of gentle pressure, transition promptly to pulpectomy.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pulp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی مواد پالپوتومی و حفاظت جوانه دائمی', en: '10. Medicament Biocompatibility & Permanent Bud Safety' },
        body: {
          fa: 'پرهیز از فرموکرزول به نفع بیوسرامیک‌های زیست‌سازگار (MTA/Biodentine)، استفاده از ایزولاسیون رابردم در تمام مراحل و اجرای اختلاط دقیق MTA مطابق IFU ایمنی بافتی را تضمین می‌کند.',
          en: 'Prefer biocompatible MTA/Biodentine over formocresol, maintain continuous rubber dam isolation, and hydrate MTA strictly per IFU.',
        },
        sourceIds: ['aapd-manual', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-pulp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی تشخیص، زمان هموستاز، ماده پالپ و روکش SSC', en: '11. Charting Diagnosis, Hemostasis, Medicament & SSC' },
        body: {
          fa: 'ثبت تشخیص پالپ پیش از عمل، کیفیت و زمان توقف خونریزی، ماده پالپوتومی (MTA/Biodentine)، بیس و نصب روکش SSC در پرونده الزامی است.',
          en: 'Document pre-op pulpal diagnosis, hemostasis timing/quality, medicament brand, RMGI/IRM base, and SSC placement.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-p1', text: { fa: 'بررسی رادیوگرافی برای نبود تحلیل ریشه پاتولوژیک، تحلیل داخلی یا ضایعه فورکیشن', en: 'Confirm absence of pathologic root resorption, internal resorption, or furcation radiolucency' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-p2', text: { fa: 'ایزولاسیون کامل با رابردم دارای نخ ایمنی پس از بی‌حسی موضعی', en: 'Achieve local anesthesia and complete floss-tethered rubber dam isolation' }, instrumentRef: 'inst-rubber-dam-forceps', sourceRef: 'aapd-manual', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-s1', text: { fa: 'حذف پوسیدگی محیطی پیش از ورود به پالپ و برداشت کامل سقف اتاق پالپ و پالپ تاجی تا دهانه کانال‌ها با ابزار استریل', en: 'Clear peripheral caries before pulp entry, unroof chamber completely, and amputate coronal pulp cleanly to orifices' }, sourceRef: 'aapd-manual' },
      { id: 'ped-s2', text: { fa: 'شستشوی ملایم با سالین، کنترل خونریزی ظرف ۳–۵ دقیقه با پنبه مرطوب استریل و اعمال ماده پالپوتومی (MTA/Biodentine)', en: 'Irrigate gently with saline, achieve hemostasis in 3–5 min with sterile damp cotton, and apply MTA/Biodentine' }, materialRef: 'mat-mta', warning: { fa: 'اگر خونریزی پالپ رادیکولار پس از ۵ دقیقه فشار پنبه متوقف نشد، درمان باید به پالپکتومی تغییر یابد.', en: 'If radicular hemorrhage persists past 5 minutes of cotton pressure, transition to pulpectomy.' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-s3', text: { fa: 'قرار دادن بیس محافظ (RMGI/IRM) روی اتاق پالپ مطابق زمان ستینگ IFU', en: 'Seal pulp chamber with RMGI/IRM base observing IFU setting requirements' }, materialRef: 'mat-rmgi', sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'ped-s4', text: { fa: 'تراش و نصب روکش استنلس استیل (SSC) در همان جلسه جهت برقراری سیل تاجی قطعی و جلوگیری از شکستگی', en: 'Restore full coronal coverage (typically immediate SSC) same visit to secure hermetic coronal seal' }, sourceRef: 'aapd-manual', critical: true },
    ],
    qualityControl: [
      { fa: 'تهیه رادیوگرافی کنترلی جهت تایید سیل کامل روی مدخل کانال‌ها و نبود پرشدگی ناقص یا هوا زیر اتاق پالپ', en: 'Capture radiograph verifying homogeneous dressing adaptation over orifices and sound coronal seal' },
    ],
    troubleshooting: [
      { fa: 'تداوم خونریزی تیره ریشه‌ای پس از ۳ تا ۵ دقیقه فشار پنبه استریل: بازبینی باقی‌مانده تگ پالپی در دیواره؛ در صورت استمرار خونریزی، تغییر فوری طرح به پالپکتومی کامل', en: 'Persistent dark radicular bleeding past 5 minutes: check for retained pulp tags; if persistent, convert immediately to full pulpectomy' },
    ],
    documentation: [
      { fa: 'ثبت تشخیص پالپ پیش از عمل، زمان و کیفیت هموستاز، ماده پالپوتومی (MTA/Biodentine)، بیس و ترمیم نهایی (SSC) در پرونده', en: 'Document pre-op pulp diagnosis, hemostasis quality, medicament placed (MTA/Biodentine), base, and SSC placement' },
    ],
    safetyNotes: [
      { fa: 'اگر خونریزی پالپ رادیکولار پس از ۵ دقیقه فشار پنبه متوقف نشد، دندان کاندید پالپکتومی است و بیوسرامیک‌ها بر فرموکرزول ارجحیت دارند.', en: 'If radicular hemorrhage persists past 5 minutes of moist cotton pressure, transition to pulpectomy; favor MTA/Biodentine over formocresol.' },
    ],
    commonMistakes: [
      { fa: 'انجام پالپوتومی در دندانی که درد خودبه‌خودی شبانه، فیستول یا ضایعه فورکیشن دارد.', en: 'Performing pulpotomy on teeth with spontaneous nocturnal pain, sinus tract, or furcation pathosis.' },
    ],
    sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['pulpotomy', 'mta', 'biodentine', 'pediatric', 'پالپوتومی'],
  }),

  buildGuide({
    id: 'ped-pulpectomy',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-pulpectomy',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'پالپکتومی دندان شیری (درمان ریشه شیری)', en: 'Primary Tooth Pulpectomy' },
    englishTerminology: 'Non-Vital Primary Root Canal Therapy',
    description: {
      fa: 'اصول دبریدمان ملایم کانال‌های منحنی و روبانی دندان شیری با فایل‌های کوتاه ۲۱ میلی‌متری، شستشوی کنترل‌شده بدون فشار و پرکردن منحصراً با خمیر جذبی جهت حفاظت از جوانه دندان دائمی و حفظ فضا.',
      en: 'Gentle debridement of curved ribbon-shaped primary canals using 21 mm hand files, non-binding irrigation, and strictly resorbable paste obturation to protect permanent buds and preserve arch space.',
    },
    summary: {
      fa: 'تفاوت کلیدی درمان ریشه شیری با دندان دائمی، اجتناب از فایلینگ تهاجمی دیواره‌های نازک و استفاده انحصاری از خمیرهای قابل جذب (هرگز گوتاپرکا!) به همراه طرح نگهداری فضا در صورت پیش‌آگهی ضعیف است.',
      en: 'Primary pulpectomy protects thin curved roots and underlying permanent buds via 1–2 mm short working lengths and strictly resorbable pastes—never gutta-percha—plus space-maintenance planning if extraction becomes necessary.',
    },
    purpose: {
      fa: 'حفظ دندان شیری غیرزنده قابل ترمیم تا زمان رویش دندان جانشین دائمی بدون آسیب به فولیکول دائمی زیرین یا انحراف رویش.',
      en: 'Maintain salvageable non-vital primary teeth as natural space maintainers without harming or deflecting the developing permanent successor.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 45,
    icon: 'Smile',
    indications: [
      { fa: 'پالپیت برگشت‌ناپذیر، نکروز پالپ یا خونریزی ریشه‌ای کنترل‌نشده پس از پالپوتومی در دندان شیری قابل ترمیم با حداقل دوسوم طول ریشه', en: 'Irreversible pulpitis, pulp necrosis, or unresolved pulpotomy bleeding in a restorable primary tooth with ≥2/3 root' },
    ],
    contraindications: [
      { fa: 'تحلیل ریشه پاتولوژیک یا فیزیولوژیک پیشرفته (بیش از یک‌سوم طول)، درگیری استخوانی نزدیک به کریپت جوانه دائمی، شکستگی عمودی یا دندان غیرقابل ترمیم (بررسی کشیدن + فضانگهدار)', en: 'Advanced root resorption (>1/3), bone loss breaching the permanent tooth crypt, or non-restorable structure (consider extraction + space maintainer)' },
    ],
    patientFactors: [
      { fa: 'بررسی سن تکامل جوانه دائمی زیرین روی رادیوگرافی و پایش دوره‌ای سرعت جذب فیزیولوژیک ریشه شیری (یا نیاز به فضانگهدار در صورت کشیدن زودهنگام)', en: 'Check underlying permanent tooth-bud development on radiograph and monitor physiological root exfoliation during recalls (plan space maintenance if extracted)' },
    ],
    requiredInstruments: [
      { fa: 'ست رابردم کودکان با کلمپ دارای نخ ایمنی', en: 'Pediatric rubber dam isolation with floss-tied clamp' },
      { fa: 'فایل‌های دستی کوتاه ۲۱ میلی‌متری با استاپ سیلیکونی دقیق (#15 تا #35)', en: 'Short 21 mm hand files with silicone stops (#15–#35)' },
      { fa: 'سوزن شستشوی دریچه جانبی ایمن (Side-vented) و سرنگ مخصوص خمیر جذبی/لنتولو', en: 'Side-vented irrigation needle & resorbable-paste delivery syringe/lentulo' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-endo-files'],
    materials: [
      { fa: 'محلول سالین استریل یا هیپوکلریت رقیق با شستشوی غیرفشاری', en: 'Sterile saline or dilute NaOCl delivered passively' },
      { fa: 'خمیر پرکردن قابل جذب (یدوفرم/هیدروکسید کلسیم یا خمیر ZOE غیرتقویت‌شده؛ هرگز گوتاپرکا نیست)', en: 'Strictly resorbable obturation paste (Ca(OH)2-iodoform or pure ZOE; never gutta-percha)' },
      { fa: 'بیس RMGI/IRM و روکش SSC', en: 'RMGI/IRM chamber seal & stainless steel crown' },
    ],
    materialRefs: ['mat-rmgi', 'mat-naocl'],
    equipmentPreparation: [
      { fa: 'نصب استاپ‌های سیلیکونی روی فایل‌های کوتاه ۲۱ میلی‌متری با ۱–۲ میلی‌متر فاصله ایمن از اپکس و بررسی خروج روان خمیر جذبی از نوک سرنگ تحویل', en: 'Set silicone working-length stops on 21 mm files 1–2 mm short of radiographic apex and test resorbable paste syringe flow' },
    ],
    contentSections: [
      {
        id: 'ped-pel-sec-overview',
        domain: 'overview',
        title: { fa: '۱. آناتومی کانال دندان شیری و تفاوت بنیادین با دندان دائمی', en: '1. Primary Canal Morphology & Contrast with Permanent NSRCT' },
        body: {
          fa: 'ریشه‌های دندان شیری دیواره نازک، شکل روبانی و انحنای شدید اطراف جوانه دائمی دارند و همزمان در مسیر تحلیل فیزیولوژیک قرار می‌گیرند؛ لذا باید دبریدمان ملایم بوده و ماده پرکردنی همگام با ریشه جذب شود.',
          en: 'Primary roots are thin, ribbon-shaped, curved around permanent premolar buds, and undergo physiologic resorption—requiring gentle hand debridement and resorbable paste obturation.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها: نکروز، خونریزی رادیکولار و حفظ فضا', en: '2. Indications: Necrosis, Persistent Bleeding & Space Preservation' },
        body: {
          fa: 'هنگامی که دندان شیری دارای ریشه کافی (حداقل دوسوم) و بدون تخریب کریپت دائمی است، پالپکتومی ارزشمندترین راهبرد نگهداری فضا تا رویش دندان دائمی جانشین محسوب می‌شود.',
          en: 'When ≥2/3 root remains without permanent crypt involvement, primary pulpectomy preserves natural arch length better than premature extraction and prosthetic space maintenance.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و تصمیم کشیدن همراه فضانگهدار', en: '3. Contraindications & Extraction/Space-Maintainer Threshold' },
        body: {
          fa: 'در تحلیل بیش از یک‌سوم ریشه، درگیری عفونی جوانه دائمی زیرین، لقی پیشرفته یا کودک با نقص ایمنی شدید، کشیدن دندان شیری و ارزیابی فضانگهدار (Band-and-loop یا Lingual arch) امن‌تر از پالپکتومی است.',
          en: 'Extensive resorption (>1/3), crypt pathosis, severe mobility, or immunocompromised status favors extraction plus timely space-maintainer assessment over pulpectomy.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی رادیوگرافیک موقعیت جوانه دائمی و همکاری کودک', en: '4. Permanent Tooth Bud Mapping & Cooperation Assessment' },
        body: {
          fa: 'تعیین دقیق فاصله جوانه پرمولر زیر فورکیشن در رادیوگرافی اولیه و ارزیابی توان کودک برای جلسه ۴۵ دقیقه‌ای زیر رابردم پیش از شروع کار ضروری است.',
          en: 'Map permanent premolar follicle proximity on pre-op radiography and verify child cooperation for rubber dam pulpectomy.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pel-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی فایل‌های ۲۱ میلی‌متری و سوزن دریچه جانبی', en: '5. 21 mm File Stops & Side-Vented Irrigation Prep' },
        body: {
          fa: 'فایل‌های کوتاه ۲۱ میلی‌متری با استاپ دقیق برای دهان کوچک کودک و سوزن شستشوی دریچه جانبی بدون قفل شدن در کانال ایمنی جوانه زیرین را تامین می‌کنند.',
          en: 'Short 21 mm hand files match limited pediatric opening while side-vented needles prevent positive-pressure apical extrusion onto the permanent follicle.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی پاکسازی ملایم و پرکردن با خمیر جذبی', en: '6. Stepwise Debridement & Resorbable Paste Workflow' },
        body: {
          fa: 'زیر رابردم، طول کارکرد ۱ تا ۲ میلی‌متر کوتاه‌تر از اپکس رادیوگرافیک (یا بالاتر از مرز تحلیل) تعیین می‌شود؛ فایلینگ سبک تا #30–#35، شستشوی غیرفشاری با سالین/NaOCl رقیق، خشک کردن و پرکردن یکنواخت با خمیر جذبی و سیل SSC اجرا می‌گردد.',
          en: 'Set working length 1–2 mm short of radiographic apex, debride gently avoiding thin wall stripping, irrigate passively with sterile saline or dilute NaOCl, dry, obturate with resorbable paste, and seal coronally.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-pel-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت پرشدگی رادیوگرافیک و سیل تاجی', en: '7. Radiographic Fill Density & Coronal Seal QC' },
        body: {
          fa: 'رادیوگرافی پایانی باید پرشدگی همگن بدون حفره در طول ایمن و بدون خروج توده‌ای خمیر به کریپت دائمی را نشان دهد و تاج با RMGI/SSC پلمپ شود.',
          en: 'Confirm homogeneous fill inside canals without gross periradicular overfill on final radiograph, paired with a dense RMGI/SSC coronal seal.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-pel-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در پالپکتومی شیری', en: '8. Common Primary Pulpectomy Errors' },
        body: {
          fa: 'استفاده از گوتاپرکا (مانع جذب فیزیولوژیک ریشه)، فشار دادن سوزن در انتهای کانال یا اورفیل شدید خمیر ZOE روی جوانه دندان دائمی خطاهای خطرناک‌اند.',
          en: 'Using non-resorbable gutta-percha, wedging irrigation needles apically, or extruding thick ZOE paste directly onto the permanent tooth bud.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی ترشح چرکی مداوم درون کانال نکروتیک', en: '9. Troubleshooting Persistent Canal Weeping' },
        body: {
          fa: 'اگر ترشح اگزودا حین جلسه قطع نشود، پس از شستشوی ملایم، داروگذاری موقت هیدروکسید کلسیم و پانسمان موقت محکم انجام داده و پرکردن نهایی به جلسه بعد موکول می‌شود.',
          en: 'If purulent weeping prevents drying, place an interim calcium hydroxide dressing beneath a tight temporary seal and defer paste obturation.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. حفاظت جوانه دائمی و ممنوعیت کامل گوتاپرکا', en: '10. Permanent Successor Protection & Gutta-Percha Ban' },
        body: {
          fa: 'هرگز از گوتاپرکا یا سیلر غیرجذبی در دندان شیری استفاده نکنید، طول کارکرد را ۱–۲ میلی‌متر کوتاه‌تر نگه دارید و در صورت اکستروژن ZOE مسیر رویش دندان دائمی را تحت نظر بگیرید.',
          en: 'Never place non-resorbable gutta-percha in primary canals, keep working lengths 1–2 mm short of apex, and monitor successor eruption if minor extrusion occurs.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-pel-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی طول کارکرد، خمیر جذبی و پیگیری رویش', en: '11. Charting Length, Resorbable Paste & Eruption Recall' },
        body: {
          fa: 'ثبت تعداد کانال‌ها، طول کارکرد محافظه‌کارانه، نام تجاری خمیر جذبی، رادیوگرافی پایانی و زمان‌بندی پیگیری تحلیل ریشه و رویش دندان دائمی الزامی است.',
          en: 'Record canals treated, conservative working lengths, resorbable paste product, post-op radiograph, and eruption recall schedule.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-pel-p1', text: { fa: 'ارزیابی رادیوگرافی برای کفایت طول ریشه باقیمانده (≥۲/۳)، موقعیت جوانه دندان دائمی و قابلیت ترمیم تاجی', en: 'Evaluate radiograph for remaining root length (≥2/3), permanent tooth bud position, and crown restorability' }, sourceRef: 'aapd-manual', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-pel-s1', text: { fa: 'ایزولاسیون رابردم، برداشت سقف اتاق پالپ و تعیین طول کارکرد محافظه‌کارانه (۱–۲ میلی‌متر کوتاه‌تر از اپکس)', en: 'Isolate with rubber dam, unroof chamber, and set conservative working length (1–2 mm short)' }, instrumentRef: 'inst-endo-files', sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-pel-s2', text: { fa: 'شکل‌دهی سبک بدون نازک‌کردن دیواره و شستشوی آرام با سوزن دریچه جانبی بدون فشار، سپس خشک کردن با کن کاغذی کوتاه', en: 'Gently clean canals with passive non-binding side-vented irrigation, then dry short at working length with paper points' }, sourceRef: 'mcdonald-pediatric', critical: true },
      { id: 'ped-pel-s3', text: { fa: 'پرکردن منحصراً با خمیر جذبی (Ca(OH)2-یدوفرم یا ZOE غیرتقویت‌شده) تا طول ایمن بدون اکستروژن پرحجم و پلمپ با IRM/RMGI', en: 'Obturate strictly with resorbable paste avoiding apical overfill and seal chamber with IRM/RMGI' }, sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-pel-s4', text: { fa: 'نصب روکش کامل (SSC) و ثبت رادیوگرافی کنترل همراه برنامه پایش رویش جانشین یا طرح فضانگهدار در صورت نیاز', en: 'Place full-coverage SSC, capture control radiograph, and set successor eruption/space recall plan' }, sourceRef: 'aapd-manual' },
    ],
    qualityControl: [
      { fa: 'تایید رادیوگرافیک تراکم یکنواخت خمیر جذبی داخل کانال‌ها و نبود خروج حجیم ماده به ناحیه پری‌رادیکولار', en: 'Verify homogeneous resorbable fill inside canals on post-op radiograph without gross extrusion' },
    ],
    troubleshooting: [
      { fa: 'ترشح چرکی یا خونریزی مداوم درون کانال در دندان نکروتیک حاد: شستشوی ملایم کامل و پانسمان موقت هیدروکسید کلسیم با پلمپ محکم بین‌جلسه‌ای تا آرام شدن کانال', en: 'Persistent weeping/exudate in necrotic canals: gently irrigate, dry, place interim Ca(OH)2 dressing, and seal tightly until dry' },
    ],
    documentation: [
      { fa: 'ثبت تعداد کانال‌ها، طول کارکرد انتخاب‌شده، نوع خمیر جذبی استفاده‌شده، رادیوگرافی نهایی و زمان پیگیری رویش دندان جانشین', en: 'Document canals treated, working lengths, resorbable paste brand, post-op radiograph, and eruption recall plan' },
    ],
    safetyNotes: [
      { fa: 'در دندان شیری هرگز از گوتاپرکا (غیرقابل جذب) استفاده نکنید و طول کارکرد را ۱ تا ۲ میلی‌متر کوتاه‌تر از اپکس رادیوگرافیک نگه دارید تا به جوانه دندان دائمی آسیب نرسد.', en: 'Never use non-resorbable gutta-percha in primary teeth; stay 1–2 mm short of radiographic apex to protect the permanent successor.' },
    ],
    commonMistakes: [
      { fa: 'اکستروژن بیش‌ازحد خمیر ZOE به بافت پریاپیکال که ممکن است مسیر رویش دندان دائمی را منحرف کند یا استفاده از فایل‌های تهاجمی روتاری در ریشه نازک.', en: 'Overfilling ZOE paste beyond the apex or aggressive shaping of fragile ribbon-shaped primary walls.' },
    ],
    sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['pulpectomy', 'resorbable paste', 'zoe', 'پالپکتومی'],
  }),

  buildGuide({
    id: 'ped-ssc',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-ssc',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'روکش استنلس استیل کودکان (SSC)', en: 'Stainless Steel Crown' },
    englishTerminology: 'Preformed Metal Crown (SSC) for Primary Molars',
    description: {
      fa: 'مراحل تراش اکلوزالی متوازن، برش پروگزیمال بدون شولدر (Feather-edge)، حفظ برجستگی سرویکال باکال، انتخاب سایز با کلیک (Snap-fit)، کریمپینگ مارجین، سمان با RMGI/GI و ارزیابی نگهداری فضا.',
      en: 'Occlusal reduction, feather-edge proximal slicing, buccal bulge preservation, snap-fit size selection, margin crimping, GI/RMGI cementation, and space preservation.',
    },
    summary: {
      fa: 'گیر مکانیکی روکش SSC به برآمدگی سرویکال لثه‌ای و انطباق دقیق مارجین پس از کریمپینگ متکی است؛ همچنین نصب به‌موقع SSC مانع از دست رفتن طول قوس و نیاز به فضانگهدار ناشی از پوسیدگی پروگزیمال می‌گردد.',
      en: 'SSC retention relies on cervical undercut engagement and precise margin crimping—avoiding proximal gingival ledges while preserving primary arch length and space integrity.',
    },
    purpose: {
      fa: 'محافظت کامل تاجی پس از پالپوتومی/پالپکتومی یا پوسیدگی‌های چندسطحی وسیع دندان‌های شیری و پیشگیری از از دست رفتن فضا.',
      en: 'Provide durable full-coverage protection after primary pulp therapy or multi-surface caries while preserving arch length.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 30,
    icon: 'Smile',
    indications: [
      { fa: 'مولرهای شیری پس از پالپوتومی/پالپکتومی، پوسیدگی‌های وسیع چندسطحی، هیپوپلازی/MIH شدید یا دندان مستعد شکستگی در کودک پرخطر', en: 'Primary molars post-pulpotomy/pulpectomy, extensive multi-surface caries, severe hypoplasia/MIH, or high-caries-risk teeth' },
    ],
    contraindications: [
      { fa: 'دندان شیری نزدیک به ریزش فیزیولوژیک، از دست رفتن فضا بدون امکان جبران، یا حساسیت شدید تاییدشده به نیکل (جایگزین روکش زیرکونیا کودکان)', en: 'Primary tooth near exfoliation, severe unmanageable space loss, or confirmed severe nickel allergy (choose pediatric zirconia)' },
    ],
    patientFactors: [
      { fa: 'اطلاع به والدین درباره سفیدشدگی موقت لثه و احساس فشار یا ارتفاع مختصر در ۲۴ ساعت اول پس از سمان، همراه اهمیت بهداشت طوق روکش', en: 'Advise parents of transient gingival blanching, brief initial tight-bite sensation, and brushing along crown margins' },
      { fa: 'در صورت از دست رفتن زودرس مولر شیری غیرقابل ترمیم به جای SSC، ارزیابی فوری نیاز به فضانگهدار (Space Maintainer)', en: 'If a primary molar is deemed non-restorable rather than SSC-salvageable, evaluate space-maintainer indications immediately' },
    ],
    requiredInstruments: [
      { fa: 'فرز فلیم الماسی باریک (169L/Flame) و فرز چرخ/فوتبال اکلوزال', en: 'Thin tapered diamond/carbide bur & occlusal reduction wheel/football bur' },
      { fa: 'پنس کانتورینگ جانسون (#114)، پنس کریمپینگ (#800-417) و قیچی برش تاج', en: 'Johnson contouring pliers, crimping pliers & crown scissors' },
      { fa: 'رابردم یا گاز باز ۴×۴ محافظ حلق حین امتحان روکش', en: 'Rubber dam or open 4x4 throat-shield gauze during try-in' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps'],
    materials: [
      { fa: 'کیت سایزبندی SSC مولر شیری و سمان گلاس آینومر لوتینگ یا RMGI', en: 'Primary molar SSC assortment kit & GI/RMGI luting cement' },
      { fa: 'نخ دندان گره‌دار برای پاک کردن کامل اضافات سمان پروگزیمال', en: 'Knotted dental floss for interproximal cement cleanup' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'قرار دادن گاز استریل ۴×۴ باز به عنوان سد محافظ حلق (در صورت نبود رابردم) و آماده بودن نخ دندان گره‌دار و پنس کریمپ', en: 'Stage open 4x4 throat screen gauze if dam is absent, plus knotted floss and crimping pliers' },
    ],
    contentSections: [
      {
        id: 'ped-ssc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. بیومکانیک گیر روکش‌های پیش‌ساخته فلزی کودکان (SSC)', en: '1. Biomechanical Retention of Preformed Stainless Steel Crowns' },
        body: {
          fa: 'برخلاف روکش‌های ریختگی پروتز بزرگسال که بر موازی‌سازی دیواره‌ها متکی‌اند، SSC به کشسانی آندرکات سرویکال باکال و لبه کریمپ‌شده زیرلثه‌ای برای ایجاد کلیک (Snap-fit) و سیل کامل متکی است.',
          en: 'Unlike cast adult crowns relying on parallel wall taper, pediatric SSCs engage the natural buccal cervical bulge with crimped elastic margins for snap-fit retention.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-ssc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های استاندارد SSC و حفظ فضای قوس', en: '2. Indications: Post-Pulp Seal, MIH & Arch-Length Preservation' },
        body: {
          fa: 'هر مولر شیری که تحت پالپوتومی یا پالپکتومی قرار گرفته یا بیش از دو سطح پوسیدگی دارد، برای پیشگیری از شکستگی دیواره و حفظ تماس مزیودیستال به SSC نیاز دارد.',
          en: 'Any primary molar following pulpotomy/pulpectomy or extensive multi-surface decay benefits from SSC coverage to prevent fracture and maintain mesiodistal space.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-ssc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها: ریزش نزدیک، لقی پاتولوژیک و آلرژی نیکل', en: '3. Contraindications: Imminent Exfoliation & Nickel Sensitivity' },
        body: {
          fa: 'اگر تاج دندان شیری در آستانه رویش دندان دائمی است یا به دلیل حساسیت شدید تاییدشده به نیکل کاربرد فلز مجاز نیست (گزینه زیرکونیای پیش‌ساخته)، SSC استاندارد انتخاب نمی‌شود.',
          en: 'Skip conventional SSCs if physiological exfoliation is imminent, roots are non-salvageable, or severe nickel hypersensitivity mandates zirconia.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-ssc-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی عرض مزیودیستال، اکلوژن و توجیه والدین', en: '4. Mesiodistal Width Measurement, Bite Check & Parent Briefing' },
        body: {
          fa: 'سنجش عرض پیش از تراش، بررسی رابطه‌های کلاس/اکلوژن و اطلاع به والدین درباره سفیدشدگی موقت حاشیه لثه و حس تغییر بایت گذرا در ۲۴ ساعت اول همکاری بعد از سمان را افزایش می‌دهد.',
          en: 'Measure mesiodistal span pre-op and brief caregivers beforehand about transient gingival blanching and temporary occlusal adjustment.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-ssc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی سد محافظ حلق، کیت SSC و ابزار کریمپ', en: '5. Throat-Screen Gauze, SSC Kit & Crimping Plier Readiness' },
        body: {
          fa: 'ایمن‌سازی راه هوایی کودک با رابردم یا گاز ۴×۴ باز در پشت دهان حین پرو روکش و استریل‌سازی/تفکیک روکش‌های امتحان شده که استفاده نشده‌اند بخش ضروری مدیریت عفونت است.',
          en: 'Always protect the pharynx with rubber dam or 4x4 throat gauze during crown try-in, and segregate any tried-in unchosen crowns for sterilization.',
        },
        sourceIds: ['aapd-manual', 'cdc-infection'],
      },
      {
        id: 'ped-ssc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس تراش، انتخاب سایز با کلیک، کریمپ و سمان', en: '6. Stepwise Reduction, Snap-Fit Sizing, Crimping & Cementation' },
        body: {
          fa: 'کاهش اکلوزال حدود ۱.۵ میلی‌متر و برش مزیال/دیستال با پایان Feather-edge زیر لثه (بدون پله) و گرد کردن زوایای خطی انجام می‌شود؛ کوچک‌ترین روکش دارای کلیک انتخاب، حاشیه در صورت نیاز کوتاه و به داخل کریمپ شده و با سمان GI/RMGI از لینگوال به باکال نشانده می‌شود.',
          en: 'Reduce ~1.5 mm occlusally, slice proximal contacts cleanly to subgingival feather-edges, round line angles, select smallest snap-fit crown, trim/crimp cervical margins, fill 2/3 with GI/RMGI, seat lingual-to-buccal, and floss-clear excess cement.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-ssc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت انطباق لثه‌ای، حذف سمان و اکلوژن', en: '7. Margin Fit, Sulcus Cleanup & Occlusal QC' },
        body: {
          fa: 'عبور اکسپلورر در محیط لثه‌ای برای تایید نبود لبه باز و نبود تکه‌های سخت‌شده سمان در سالکوس، همراه کنترل بستن متعادل بایت کودک پیش از خروج کنترل می‌شود.',
          en: 'Trace margins with an explorer to confirm snug cervical grip, floss out all residual sulcus cement, and check balanced occlusal closure.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-ssc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در تراش و جایگذاری SSC', en: '8. Common SSC Preparation & Seating Errors' },
        body: {
          fa: 'برجای گذاشتن پله (Ledge) در مارجین دیستال یا مزیال (مانع نشست روکش)، تراش زیاد دیواره باکال (کاهش گیر) یا باقی‌گذاشتن سمان اضافی زیرلثه‌ای (تحریک لثه و لکال استخوان) خطاهای متداول‌اند.',
          en: 'Creating subgingival proximal ledges, stripping the buccal cervical bulge, or leaving retained interproximal cement.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-ssc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی گیر کردن روکش روی دیستال یا لبه بلند', en: '9. Troubleshooting Distal Hang-Ups & Blanching' },
        body: {
          fa: 'در صورت ننشستن روکش یا سفیدشدگی وسیع مداوم لثه، پله دیستال با فرز الماسی باریک حذف شده، زوایای خطی گرد می‌شوند و لبه بلند روکش با قیچی کوتاه و مجدد کریمپ و پالیش می‌گردد.',
          en: 'Check and remove hidden distal subgingival ledges, round sharp mesiobuccal line angles, and trim/re-crimp overextended crown margins.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-ssc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی هنگام پرو و بهداشت روکش‌های پرو شده', en: '10. Try-In Airway Safety & Reprocessing Tried-In Crowns' },
        body: {
          fa: 'روکش لغزنده در دهان کودک بدون رابردم نیازمند سد گاز ۴×۴ است؛ همچنین تمام روکش‌های آزمایش‌شده در دهان که استفاده نهایی نشده‌اند باید طبق دستورالعمل CDC شسته و استریل شوند.',
          en: 'Never try in loose SSCs without a throat gauze screen or rubber dam, and reprocess any intraorally tried-in unused crowns per CDC sterilization rules.',
        },
        sourceIds: ['aapd-manual', 'cdc-infection'],
      },
      {
        id: 'ped-ssc-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی سایز روکش، سمان و آموزش مراقبت به والدین', en: '11. Charting Crown Size, Cement & Hygiene Guidance' },
        body: {
          fa: 'ثبت شماره دندان شیری، سایز دقیق روکش SSC، نوع سمان GI/RMGI، تایید پاکسازی سمان بین‌دندانی و آموزش بهداشت طوق روکش در پرونده ضروری است.',
          en: 'Log primary tooth code, exact SSC size number, luting cement used, interproximal cement clearance, and parent margin-brushing instructions.',
        },
        sourceIds: ['aapd-manual', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-ssc-p1', text: { fa: 'سنجش عرض مزیودیستال دندان پیش از تراش با کالیپر برای پیش‌تخمین سایز روکش و آماده‌سازی کیت', en: 'Measure mesiodistal width pre-op to estimate crown size and stage SSC kit' }, sourceRef: 'mcdonald-pediatric' },
      { id: 'ped-ssc-p2', text: { fa: 'گسترش پوشش گاز باز ۴×۴ محافظ حلق یا استفاده از رابردم حین پرو امتحان روکش در دهان کودک', en: 'Ensure rubber dam or open 4x4 throat-shield gauze protection during try-in' }, sourceRef: 'aapd-manual', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-ssc-s1', text: { fa: 'کاهش ارتفاع اکلوزال (حدود ۱.۵ میلی‌متر) و باز کردن کانتکت‌های مزیال/دیستال با پایان Feather-edge زیر لثه بدون پله', en: 'Reduce occlusal height (~1.5 mm) and slice mesial/distal contacts cleanly to subgingival feather-edge without ledges' }, sourceRef: 'mcdonald-pediatric', critical: true },
      { id: 'ped-ssc-s2', text: { fa: 'گرد کردن تمامی زوایای خطی، حفظ برجستگی سرویکال باکال و امتحان کوچک‌ترین سایزی که با کلیک (Snap) می‌نشیند همراه کریمپ مارجین', en: 'Round line angles preserving buccal bulge, select smallest snap-fit crown, and trim/crimp cervical margin as needed' }, sourceRef: 'mcdonald-pediatric' },
      { id: 'ped-ssc-s3', text: { fa: 'پر کردن دوسوم داخلی روکش با سمان GI/RMGI، نشاندن قاطع از لینگوال به باکال، بایت کودک و پاک کردن کامل اضافات با نخ گره‌دار', en: 'Fill 2/3 of crown with GI/RMGI cement, seat firmly lingual-to-buccal, and remove all excess interproximal cement with knotted floss' }, materialRef: 'mat-rmgi', sourceRef: 'aapd-manual', critical: true },
      { id: 'ped-ssc-s4', text: { fa: 'کنترل اکلوژن و سفیدشدگی موقت لثه و استریل‌کردن مجدد روکش‌های امتحان‌شده استفاده‌نشده طبق کنترل عفونت', en: 'Verify occlusion/gingival fit and send any tried-in unused crowns for validated sterilization' }, sourceRef: 'cdc-infection' },
    ],
    qualityControl: [
      { fa: 'کنترل نشست کامل، سفیدشدگی موقت لثه و نبود لبه باز یا بقایای سمان در سالکوس', en: 'Verify snug subgingival adaptation, intact marginal seal, and zero retained sulcus cement' },
    ],
    troubleshooting: [
      { fa: 'ننشستن کامل روکش روی دیستال یا گیر کردن هنگام جاگذاری: بررسی حذف پله لثه‌ای دیستال، گرد کردن خط زاویه مزیوباکال و کوتاه‌کردن/کریمپ لبه بلند روکش پیش از سمان', en: 'Crown hangs up distally during try-in: check for subgingival proximal ledge, round line angles, and trim/crimp overextended margin before cementing' },
    ],
    documentation: [
      { fa: 'ثبت شماره دندان شیری، سایز روکش SSC انتخاب‌شده، نوع سمان و تایید حذف اضافات سمان در پرونده بیمار', en: 'Document primary tooth treated, SSC size number, cement brand used, and post-cementation margin clearance' },
    ],
    safetyNotes: [
      { fa: 'هنگام امتحان روکش در دهان پیش از سمان، اگر رابردم نیست حتماً پشت دندان گاز استریل ۴×۴ پهن بگذارید تا در صورت لیز خوردن بلعیده یا آسپیره نشود.', en: 'Use an open 4x4 throat-shield gauze screen when trying in loose SSCs without a rubber dam.' },
    ],
    commonMistakes: [
      { fa: 'ایجاد لبه پله‌ای (Ledge) زیر لثه در دیستال که مانع نشست کامل روکش می‌شود یا جاگذاشتن سمان زیرلثه‌ای.', en: 'Leaving an interproximal gingival ledge that prevents full SSC seating or leaving retained subgingival cement.' },
    ],
    sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ssc', 'stainless steel crown', 'crimping', 'روکش کودکان'],
  }),

  buildGuide({
    id: 'ped-instruments',
    specialtyId: 'pediatric',
    subcategoryId: 'ped-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مرجع ابزارهای دندانپزشکی کودکان', en: 'Pediatric Dental Instruments' },
    englishTerminology: 'Pediatric Extraction Forceps, Clamps & Mouth Props',
    description: {
      fa: 'معرفی تخصصی ابزارهای کوچک‌شده کودکان شامل فورسپس‌های کوتاه (150S/151S)، کلمپ‌های بال‌دار/بی‌بال شیری (#3، #8A، #14A، #W3)، بایت‌بلاک رابری دارای بند ایمنی نخ دندان و پنس‌های کانتورینگ و کریمپ SSC.',
      en: 'Detailed inventory of scaled pediatric instruments including 150S/151S extraction forceps, primary molar clamps (#3, #8A, #14A, #W3), floss-tethered mouth props, and SSC contouring/crimping pliers.',
    },
    summary: {
      fa: 'استفاده از ابزارهای متناسب با قوس کوچک فک و کوتاه بودن بازشدن دهان کودک، کارایی بالینی را بالا می‌برد، اضطراب ناشی از ابزارهای حجیم بزرگسالان را حذف می‌کند و از آسیب به جوانه پرمولر زیرین جلوگیری می‌نماید.',
      en: 'Pediatric-scaled forceps, short-shank burs, and floss-tethered props optimize access in small arches, protect the airway, and safeguard developing permanent premolar buds.',
    },
    purpose: {
      fa: 'انتخاب ابزار دقیق متناسب با آناتومی دندان شیری و حفاظت از جوانه دندان‌های دائمی و راه هوایی کودک.',
      en: 'Select anatomically proportioned tools that protect permanent tooth buds and child airway safety.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Smile',
    indications: [
      { fa: 'کلیه اقدامات معاینه، ترمیم، ایزولاسیون، پالپوتومی، روکش SSC و کشیدن دندان‌های شیری در بیماران کودک', en: 'All pediatric exams, restorations, rubber dam isolation, pulp therapy, SSC placement, and primary extractions' },
    ],
    contraindications: [
      { fa: 'استفاده از فورسپس‌های بزرگ‌جثه بزرگسالان یا دهان‌بازکن و کلمپ بدون بند ایمنی نخ دندان در کودکان خردسال', en: 'Using full-sized adult extraction forceps or untethered intraoral mouth props and clamps in young children' },
    ],
    requiredInstruments: [
      { fa: 'فورسپس‌های کودکان (#150S بالا و #151S پایین)', en: 'Pediatric extraction forceps (#150S maxillary, #151S mandibular)' },
      { fa: 'کلمپ‌های رابردم کودک (#3، #8A، #14A و #W3 برای دندان‌های نیمه‌رویش‌یافته)', en: 'Pediatric rubber dam clamps (#3, #8A, #14A, #W3)' },
      { fa: 'بایت بلاک رابری کودک همراه بند ایمنی نخ دندان موم‌دار یا زنجیر', en: 'Pediatric rubber bite block with safety waxed floss tether' },
      { fa: 'فرزهای دست‌پیس کوتاه (Short-shank) و پنس کانتور/کریمپ SSC', en: 'Short-shank burs & SSC contouring/crimping pliers' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-elevator-forceps'],
    materials: [
      { fa: 'گاز استریل و نخ دندان موم‌دار بلند برای بستن بند ایمنی به تمام کلمپ‌ها و دهان‌بازکن‌ها', en: 'Sterile gauze & long waxed floss safety tethers for clamps and bite props' },
    ],
    equipmentPreparation: [
      { fa: 'بستن بند نخ دندان روی تک‌تک کلمپ‌ها و بایت‌بلوک‌های کودکان پیش از ورود کودک به اتاق درمان و پنهان‌کردن ابزارهای ترسناک از دید مستقیم', en: 'Pre-tie waxed floss safety tethers onto pediatric clamps and bite blocks before child entry and stage tools out of direct view' },
    ],
    contentSections: [
      {
        id: 'ped-inst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق کوچک‌سازی و تناسب ابزاری در دندانپزشکی کودکان', en: '1. Rationale for Pediatric-Scaled Instrument Ergonomics' },
        body: {
          fa: 'دندان‌های شیری ابعاد کوچک‌تر و ریشه‌های واگرای نازک‌تری دارند و کودکان بازشدن محدودتر دهان نشان می‌دهند؛ بنابراین فرزهای کوتاه، فورسپس‌های #150S/#151S و کلمپ‌های #3/#8A/#14A دسترسی ایمن و پنهان‌شدنی در کف دست فراهم می‌کنند.',
          en: 'Primary teeth have smaller crowns and widely flared roots cradling permanent buds inside smaller oral cavities—making short-shank burs, #150S/#151S forceps, and scaled clamps indispensable.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-inst-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد کلمپ‌ها، فورسپس‌های کودک و پنس SSC', en: '2. Clinical Applications: Clamps, 150S/151S Forceps & SSC Pliers' },
        body: {
          fa: 'کلمپ #3 و #W3 برای مولرهای شیری کامل‌رویش‌یافته، #8A/#14A برای مولرهای نیمه‌رویش‌یافته و فورسپس #150S/#151S برای کشیدن کنترل‌شده دندان شیری بدون دخالت بین‌ریشه‌ای کاربرد دارند.',
          en: 'Use #3/#W3 clamps for fully erupted primary molars, #8A/#14A for partially erupted molars, #150S/#151S forceps for primary extractions, and Johnson/crimping pliers for SSC fit.',
        },
        sourceIds: ['mcdonald-pediatric', 'aapd-manual'],
      },
      {
        id: 'ped-inst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت ابزارهای بی‌بند و فورسپس شاخ‌گاوی بین‌ریشه‌ای', en: '3. Contraindications: Untethered Props & Deep Interradicular Forceps' },
        body: {
          fa: 'قرار دادن بایت‌بلاک یا کلمپ بدون نخ ایمنی خطر آسپیراسیون ایجاد می‌کند و فشار عمیق نوک فورسپس بین ریشه‌های واگرای مولر شیری می‌تواند جوانه پرمولر دائمی را جابه‌جا یا زخمی کند.',
          en: 'Untethered props or clamps risk pediatric aspiration, while forcing cowhorn/adult forceps beaks between flared primary molar roots threatens the underlying premolar follicle.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-inst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. آماده‌سازی بند ایمنی و بررسی کشسانی کلمپ‌ها', en: '4. Pre-Use Floss Ligation & Clamp Tension Verification' },
        body: {
          fa: 'پیش از نشستن کودک، استحکام نخ موم‌دار دور کمان کلمپ و سوراخ ایمنی بایت‌بلاک چک شده و کارایی فنر کلمپ‌ها و لولای پنس‌ها بازبینی می‌شود.',
          en: 'Confirm strong waxed-floss ligation on every clamp bow and bite block outside the mouth, and verify clamp spring tension plus hinge action.',
        },
        sourceIds: ['aapd-manual'],
      },
      {
        id: 'ped-inst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. کاربری ایمن کنار یونیت و بازپردازش کنترل عفونت', en: '5. Chairside Handoff Workflow & Sterile Reprocessing' },
        body: {
          fa: 'ابزارها پایین‌تر از خط دید کودک جابه‌جا می‌شوند، سمان و خون بلافاصله پس از کار از لولای پنس‌های کریمپ و فورسپس پاک شده و چرخه شستشو و اتوکلاو بخار مطابق CDC و IFU انجام می‌گردد.',
          en: 'Transfer tools below the child’s eye line, wipe cement/blood off forceps and crimping hinges immediately after use, and sterilize per CDC guidelines and device IFU.',
        },
        sourceIds: ['cdc-infection', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-inst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت پس از استریلیزاسیون', en: '6. Post-Sterilization Tension & Joint QC' },
        body: {
          fa: 'بررسی عدم کج‌شدگی چنگک کلمپ‌های شیری و تمیزی کامل شیارهای فورسپس پیش از چیدمان در کاست کودک تضمین‌کننده عملکرد ایمن است.',
          en: 'Check clamp prong symmetry, spring rebound, and debris-free forceps serrations after steam sterilization.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ped-inst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول در ابزار کودکان', en: '7. Common Pediatric Instrument Mistakes' },
        body: {
          fa: 'استفاده از کلمپ بدون بند ایمنی، عبور دادن ابزار جراحی از جلوی چشم کودک مضطرب، یا پک کردن پنس کریمپ با سمان خشک‌شده در لولا خطاهای شایع‌اند.',
          en: 'Omitting safety floss tethers, passing forceps across a fearful child’s sightline, or autoclaving crimping pliers with dried RMGI cement in joints.',
        },
        sourceIds: ['aapd-manual', 'cdc-infection'],
      },
      {
        id: 'ped-inst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی لیز خوردن کلمپ از مولر شیری مخروطی', en: '8. Troubleshooting Clamp Slippage on Conical Primary Molars' },
        body: {
          fa: 'در صورت لیز خوردن کلمپ از تاج کوتاه یا مخروطی مولر شیری، به جای فشار لثه‌ای زیاد، به کلمپ بال‌دار/زیرلثه‌ای #8A یا #14A دارای نخ ایمنی تغییر دهید یا از دو وج چوبی کمکی بهره ببرید.',
          en: 'Switch to retentive #8A or #14A subgingival wingless/winged clamps with floss tethers or stabilize sheets with wooden wedges rather than over-tightening a slipping clamp.',
        },
        sourceIds: ['mcdonald-pediatric'],
      },
      {
        id: 'ped-inst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی راه هوایی و حفاظت از جوانه دندان دائمی', en: '9. Pediatric Airway & Permanent Bud Protection' },
        body: {
          fa: 'تمام کلمپ‌ها و بایت‌بلاک‌ها باید با نخ بلند بیرون از دهان مهار شوند و هنگام کشیدن مولر شیری، نوک فورسپس تنها روی تاج و سرویکال قرار گیرد نه بین ریشه‌ها.',
          en: 'Keep external floss tethers attached to all intraoral clamps and bite props, and seat extraction forceps strictly at the cervical line—not deep into the furcation.',
        },
        sourceIds: ['aapd-manual', 'mcdonald-pediatric'],
      },
      {
        id: 'ped-inst-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. ثبت شماره کلمپ و اندازه بایت‌بلوک برای ویزیت‌های بعدی', en: '10. Charting Optimal Clamp/Prop Size & Sterilization Logs' },
        body: {
          fa: 'ثبت شماره کلمپ و اندازه بایت‌بلاک مناسب در پرونده کودک و نگهداری لاگ استریل ابزارهای کودکان کارایی نوبت‌های آینده را افزایش می‌دهد.',
          en: 'Record well-fitting clamp codes and bite-block sizes in the child’s chart alongside routine sterilization batch logs.',
        },
        sourceIds: ['cdc-2003', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ped-inst-p1', text: { fa: 'بستن نخ دندان موم‌دار ایمنی به کمان کلمپ رابردم و چک کردن بند ایمنی بایت‌بلاک کودک پیش از شروع', en: 'Tie waxed floss safety tether to rubber dam clamp and check pediatric bite block tether' }, instrumentRef: 'inst-rubber-dam-forceps', sourceRef: 'aapd-manual', critical: true },
    ],
    procedureChecklist: [
      { id: 'ped-inst-s1', text: { fa: 'انتخاب فرزهای کوتاه (Short-shank) و فورسپس‌های #150S/#151S متناسب با قوس کوچک و خارج از میدان دید مستقیم کودک', en: 'Use short-shank pediatric burs and #150S/#151S forceps passed below the child’s direct sightline' }, instrumentRef: 'inst-elevator-forceps', sourceRef: 'mcdonald-pediatric' },
      { id: 'ped-inst-s2', text: { fa: 'پرهیز از نشست عمیق نوک فورسپس بین ریشه‌های واگرا جهت حفاظت از جوانه پرمولر زیرین', en: 'Keep extraction forceps beaks strictly cervical without deep interradicular seating above premolar buds' }, sourceRef: 'mcdonald-pediatric', critical: true },
      { id: 'ped-inst-s3', text: { fa: 'پاکسازی فوری سمان یا خون از لولای پنس‌های کریمپینگ و فورسپس پیش از چرخه شستشو و اتوکلاو بخار مطابق CDC', en: 'Wipe cement and blood from crimping pliers and forceps joints immediately prior to CDC-validated sterilization' }, sourceRef: 'cdc-infection' },
    ],
    qualityControl: [
      { fa: 'بررسی سلامت کشسانی کلمپ‌های کوچک کودک و تیز بودن نوک پنس‌های کریمپ SSC پس از اتوکلاو', en: 'Inspect pediatric clamp spring tension and SSC pliers jaw alignment post-sterilization' },
    ],
    troubleshooting: [
      { fa: 'لیز خوردن کلمپ رابردم از مولر شیری مخروطی یا نیمه‌رویش‌یافته: تعویض به کلمپ بال‌دار یا زیرلثه‌ای مثل #8A یا #14A با نخ ایمنی محکم', en: 'Clamp slipping on conical/partially erupted primary molar: switch to retentive #8A or #14A subgingival clamp with floss tether' },
    ],
    documentation: [
      { fa: 'ثبت شماره کلمپ استفاده‌شده یا اندازه بایت‌بلاک مناسب در پرونده کودک جهت تسریع جلسات بعدی و ثبت لاگ استریل', en: 'Note well-fitting pediatric clamp number or bite-block size in chart plus sterilization logs' },
    ],
    safetyNotes: [
      { fa: 'هنگام کشیدن دندان‌های شیری مولر، از فشار عمیق اپیکالی فورسپس بین ریشه‌های واگرا پرهیز کنید و تمام کلمپ‌ها و بایت‌بلاک‌ها را با نخ ایمنی ببندید.', en: 'Avoid forcing forceps beaks deeply between flared primary molar roots and tether all clamps and props with safety floss.' },
    ],
    commonMistakes: [
      { fa: 'انتخاب فورسپس بزرگسالان یا دهان‌بازکن بدون بند ایمنی برای کودک.', en: 'Using adult-sized forceps or untethered intraoral props in small children.' },
    ],
    sourceIds: ['aapd-manual', 'mcdonald-pediatric', 'cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['pediatric instruments', '150s', 'bite block', 'ابزار کودکان'],
  }),
];
