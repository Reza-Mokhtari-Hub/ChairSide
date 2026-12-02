import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const MATERIALS_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'mat-composites-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-composites',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'رزین‌های کامپوزیت (نانوفیلد، میکروهایبرید، بالک‌فیل و فلو)', en: 'Composite Resins Classification & Handling' },
    englishTerminology: 'Resin-Based Dental Composites',
    summary: {
      fa: 'مرجع انتخاب، کاربرد و کنترل کیفیت رزین‌های کامپوزیت بر پایه نوع فیلر، ویسکوزیته، محدودیت عمق کیورینگ طبق IFU، تابش استاندارد لایت‌کیور و جایگزینی انتخابی ترمیم‌های آمالگام مطابق توصیه‌های FDA.',
      en: 'Selection, chairside handling, and curing control of resin composites by filler class, viscosity, IFU depth-of-cure limits, LCU radiant exposure (Price 2015), repair-over-replacement (Hickel 2013), and FDA 2020 amalgam guidance.',
    },
    description: {
      fa: 'مقایسه بالینی میزان فیلر، استحکام سایشی، انقباض پلیمریزاسیون، معیارهای تعمیر کامپوزیت و جایگزینی بدون جیوه برای گروه‌های پرخطر.',
      en: 'Clinical comparison of filler loading, wear resistance, shrinkage stress, composite repair vs. replacement, and mercury-free selection in high-risk groups.',
    },
    purpose: {
      fa: 'انتخاب بهینه کامپوزیت از نظر زیبایی، استحکام مکانیکی، پلیمریزاسیون کامل و حفاظت بافت دندانی.',
      en: 'Match composite viscosity, filler technology, and curing protocol to occlusal load, esthetics, and minimally invasive care.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'FlaskConical',
    indications: [
      { fa: 'ترمیم‌های مستقیم قدامی و خلفی، بستن دیاستم، بیلدآپ تاج، تعمیر ترمیم‌های معیوب با نقص موضعی (Hickel 2013) و انتخاب ترمیم بدون جیوه در بارداری/شیردهی/کودکان زیر ۶ سال طبق توصیه FDA (2020)', en: 'Direct anterior/posterior restorations, diastema closures, core buildups, repair of localized defects (Hickel 2013), and mercury-free direct restoration per FDA (2020) when feasible' },
    ],
    contraindications: [
      { fa: 'استفاده از کامپوزیت معمولی غیر بالک‌فیل در لایه‌های ضخیم‌تر از حد مجاز IFU، یا جایگذاری مستقیم رزین بدون ایزولاسیون و کنترل رطوبت', en: 'Placing conventional paste composite thicker than IFU increment limits or attempting direct composite placement in unisolated wet fields' },
      { fa: 'تراش و تعویض غیرضروری ترمیم‌های قدیمی سالم و بدون علامت (از جمله آمالگام سالم طبق FDA 2020) در نبود پوسیدگی یا نقص بالینی', en: 'Unnecessary total removal of sound asymptomatic restorations (including intact amalgam per FDA 2020) when no pathology exists' },
    ],
    requiredInstruments: [
      { fa: 'دستگاه لایت کیور LED کالیبره، رادیومتر سنجش تابش و شیلد چشمی نارنجی', en: 'Calibrated LED curing light, dental radiometer & orange eye shields' },
      { fa: 'قلم کامپوزیت نچسب و شید گاید', en: 'Non-stick composite instruments & shade guide' },
    ],
    instrumentRefs: ['inst-composite-instrument'],
    materials: [
      { fa: 'کامپوزیت نانوهایبرید/نانوفیلد خمیری', en: 'Nanohybrid / nanofilled paste composite' },
      { fa: 'کامپوزیت فلوابل و بالک‌فیل (Bulk-fill) با رعایت عمق کیور IFU', en: 'Flowable & Bulk-fill composite (strictly per IFU depth-of-cure)' },
    ],
    materialRefs: ['mat-nanohybrid-comp', 'mat-bulkfill-comp'],
    equipmentPreparation: [
      { fa: 'بررسی توان خروجی لایت کیور با رادیومتر (Price 2015)، تمیزی نوک فیبرنوری از رزین، و بستن فوری درپوش سرنگ پس از برداشتن ماده', en: 'Verify LCU output on radiometer (Price 2015), clean cured resin off light guide, and recap syringes immediately' },
    ],
    contentSections: [
      {
        id: 'mat-comp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار و طبقه‌بندی رزین‌های کامپوزیت بالینی', en: '1. Matrix-Filler Architecture & Clinical Composite Classes' },
        body: {
          fa: 'کامپوزیت‌های دندانی از ماتریس رزینی (Bis-GMA/UDMA/TEGDMA)، فیلرهای معدنی سیلانیزه‌شده و آغازگر نوری تشکیل شده‌اند. کامپوزیت نانوهایبرید/نانوفیلد برای استحکام سایشی و جلاپذیری اکلوزال/زیبایی، فلوابل برای آداپتاسیون کف حفره، و بالک‌فیل برای لایه‌گذاری عمیق‌تر (تنها در صورت تایید IFU) استفاده می‌شوند.',
          en: 'Dental resin composites combine methacrylate matrices, silanized inorganic fillers, and photoinitiators. Nanohybrids/nanofills balance wear and polish, flowables optimize cavity adaptation, and bulk-fills allow deeper placement strictly within IFU limits.',
        },
        sourceIds: ['phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'mat-comp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد در ترمیم جدید، تعمیر موضعی و جایگزین غیرآمالگام (FDA 2020)', en: '2. Direct Placement, Localized Repair & FDA 2020 Non-Amalgam Role' },
        body: {
          fa: 'علاوه بر ترمیم‌های اولیه، کامپوزیت‌ها طبق اجماع هیکل (2013) برای تعمیر موضعی لب‌پریدگی‌ها (به جای تعویض کامل و از دست دادن نسج سالم) کاربرد دارند؛ همچنین FDA (2020) رزین کامپوزیت یا گلاس‌آینومر را برای ترمیم‌های جدید در گروه‌های پرخطر (بارداری، شیردهی، کودکان زیر ۶ سال، بیماران کلیوی یا عصبی) ترجیح می‌دهد.',
          en: 'Beyond primary restorations, composite enables conservative repair of localized defects rather than destructive total replacement (Hickel 2013). Per FDA (2020), mercury-free resin composite or GI is preferred for new restorations in high-risk groups (pregnant/nursing individuals, children <6, neurological or renal impairment) whenever clinically feasible.',
        },
        sourceIds: ['hickel-2013-repair', 'fda-amalgam-2020', 'sturdevant-operative'],
      },
      {
        id: 'mat-comp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های رطوبت و منع تعویض آمالگام سالم (FDA 2020)', en: '3. Moisture Limitations & Prohibition of Sound Amalgam Replacement' },
        body: {
          fa: 'در نبود ایزولاسیون رطوبت (خون/بزاق)، پلیمریزاسیون و باند کامپوزیت به شدت افت می‌کند. از سوی دیگر مطابق اطلاعیه FDA (2020)، خارج کردن ترمیم‌های آمالگام موجود که سالم و بدون علامت هستند به دلیل تراش غیرضروری نسج و رهاسازی بخار جیوه توصیه نمی‌شود.',
          en: 'Uncontrolled saliva or sulcular bleeding compromises resin sealing. Equally important, FDA (2020) advises leaving existing intact, asymptomatic amalgam restorations undisturbed rather than replacing them preemptively.',
        },
        sourceIds: ['fda-amalgam-2020', 'sturdevant-operative'],
      },
      {
        id: 'mat-comp-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. قلم‌های نچسب و لایت‌کیور LED کالیبره با رادیومتر (Price 2015)', en: '4. Placement Instruments & Calibrated LCU Verification (Price 2015)' },
        body: {
          fa: 'به نقل از پرایس (2015)، بسیاری از لایت‌کیورهای مطب به دلیل کثیفی لنز، سقوط یا افت LED خروجی ناکافی دارند؛ پایش منظم با رادیومتر، تطبیق طیف نوری (Camphorquinone vs. TPO/Ivocerin در کامپوزیت‌های روشن/بالک‌فیل) و محافظت چشم با شیلد نارنجی ضروری است.',
          en: 'Per Price (2015), curing failures commonly trace back to dirty light guides, angled tips, or degraded LED output; verify irradiance via radiometer, match wavelength spectrum to the composite photoinitiator, and enforce orange eye shielding.',
        },
        sourceIds: ['price-2015-lcu'],
      },
      {
        id: 'mat-comp-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. انتخاب شید، ویسکوزیته و آغازگر نوری مطابق بروشور (IFU)', en: '5. Matching Shade, Viscosity & Photoinitiator Specs per IFU' },
        body: {
          fa: 'دقت شود رنگ‌های بسیار تیره (مثل A4/C4) یا اپک و بالک‌فیل‌ها ضخامت پلیمریزاسیون و زمان تابش متفاوتی در IFU دارند و در سرنگ‌های دارای آغازگرهای جایگزین باید از لایت‌کیور پهن‌طیف (Polywave) استفاده شود.',
          en: 'Dark or opaque shades absorb light faster and require stricter thickness limits; check IFU whether broad-spectrum polywave LED curing is needed for alternative photoinitiators.',
        },
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-comp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. مدیریت نور یونیت، دمای نگهداری و پوشش محافظ لنز', en: '6. Ambient Light Shielding, Storage & LCU Tip Care' },
        body: {
          fa: 'دور کردن چراغ یونیت (یا گذاشتن فیلتر زرد/نارنجی) پیش از چیدن کامپوزیت مانع شروع زودرس پلیمریزاسیون روی پد می‌شود؛ و استفاده از کاور یک‌بارمصرف کشیده بدون چین روی سر لایت کیور افت شدت تابش را به حداقل می‌رساند.',
          en: 'Dim/filter overhead operatory light before dispensing increments to avoid premature hardening, and fit thin smooth sleeves over LCU tips without blocking emission optics.',
        },
        sourceIds: ['price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-comp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. تکنیک لایه‌گذاری کنترل‌شده و تابش عمودی نزدیک', en: '7. Incremental Layering & Perpendicular Close-Range Curing' },
        body: {
          fa: 'قرار دادن ماده در لایه‌های مطابق سقف ضخامت IFU با حداقل C-factor (اتصال حداکثر دو دیواره همزمان در لایه‌گذاری مایل)، تطبیق بدون حباب به دیواره‌ها و تابش عمودی لایت کیور در نزدیک‌ترین فاصله ممکن بدون لرزش دست طبق زمان IFU.',
          en: 'Place increments strictly within IFU thickness limits using oblique/low-C-factor buildup, adapt cleanly to line angles without air voids, and hold the LCU tip perpendicular and stationary as close to the surface as possible for the full IFU duration.',
        },
        sourceIds: ['price-2015-lcu', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-comp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل سختی سطحی، حذف لایه مهارشده اکسیژن و پرداخت', en: '8. Polymerization Hardness, Oxygen-Inhibited Layer & Polish QC' },
        body: {
          fa: 'لایه سطحی مهارشده با اکسیژن ضمن پلیمریزاسیون و یا حین پرداخت نهایی (به ویژه با ژل گلیسیرین در لایه آخر) کنترل می‌شود؛ سطح نهایی باید کاملاً سخت، بدون حباب و دارای کانتور و صافی براق باشد.',
          en: 'Eliminate tacky oxygen-inhibited surface resin via final finishing/polishing (or glycerin gel barrier on occlusal top layer) and verify dense margins and smooth contours.',
        },
        sourceIds: ['phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'mat-comp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در کیورینگ، C-Factor و رقیق‌سازی با باندینگ', en: '9. Common Bulk-Layering, C-Factor & Adhesive-Wetting Errors' },
        body: {
          fa: 'لایه ضخیم با کامپوزیت معمولی، دور نگه داشتن نوک لایت کیور در باکس‌های دیستال عمیق (افت شدید انرژی تابشی)، و غوطه‌ور کردن قلم کامپوزیت در باندینگ رزین (تضعیف لایه سطحی و تغییر رنگ لبه).',
          en: 'Bulk-placing conventional composites, hovering curing tips far above deep proximal boxes, and dipping instruments in adhesive resin (weakening surface hardness and margins).',
        },
        sourceIds: ['price-2015-lcu', 'phillips-materials'],
      },
      {
        id: 'mat-comp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع چسبندگی ماده به قلم و تعمیر لب‌پریدگی موضعی', en: '10. Resolving Sticky Handling & Localized Marginal Chipping' },
        body: {
          fa: 'در صورت چسبیدن ماده به قلم، نوک قلم با الکل روی گاز پاک و خشک شود؛ در شکست یا نقص محدود کامپوزیت قدیمی سالم، آماده‌سازی موضعی (خش‌دار کردن و سایلن/باندینگ طبق Hickel 2013) به جای تراش کل ترمیم اجرا شود.',
          en: 'Wipe sticky composite cleanly from instruments with alcohol-dampened gauze rather than bonding resin; repair localized composite chips minimally (abrasion + primer/adhesive per Hickel 2013) rather than replacing sound bulk.',
        },
        sourceIds: ['hickel-2013-repair', 'phillips-materials'],
      },
      {
        id: 'mat-comp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. خطرات منومر آزاد، آسیب حرارتی پالپ و حفاظت چشم آبی', en: '11. Uncured Monomer Toxicity, Pulpal Heating & Blue-Light Eye Safety' },
        body: {
          fa: 'پلیمریزاسیون ناکامل در عمق باکس منومرهای آزاد سمّی برای پالپ رها می‌کند. از سوی دیگر کیورینگ طولانی بدون مکث با دستگاه‌های پرتوان می‌تواند دما را بالا ببرد (هواخنک‌کردن ملایم حین کیورهای عمیق کمک‌کننده است) و نور آبی بدون شیلد به شبکیه آسیب می‌زند.',
          en: 'Under-cured deep composite leaches cytotoxic monomers; conversely, high-irradiance LCUs can overheat pulp/gingiva unless timed carefully, and unshielded blue light harms retinas.',
        },
        sourceIds: ['price-2015-lcu', 'phillips-materials'],
      },
      {
        id: 'mat-comp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی برند کامپوزیت، شید، مد کیور و تاریخ انقضا', en: '12. Charting Product, Shade, Lot & Curing Verification' },
        body: {
          fa: 'ثبت نام محصول کامپوزیت، کد شید، نوع باندینگ و تایید کنترل سلامت تاریخ انقضا و لایت‌کیور در پرونده بیمار.',
          en: 'Document composite brand/type, shade code, adhesive strategy, and expiration/curing compliance in the patient clinical record.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-comp-p1', text: { fa: 'انتخاب کلاس کامپوزیت (نانوهایبرید زیبایی، فلو یا بالک‌فیل) متناسب با بار اکلوزال و اندیکاسیون', en: 'Match composite class (nanohybrid vs. flowable vs. bulk-fill) to occlusal load and clinical indication' }, materialRef: 'mat-nanohybrid-comp' },
      { id: 'mat-comp-p2', text: { fa: 'کنترل تاریخ مصرف، خروجی لایت کیور با رادیومتر و تطابق طیف نوری با آغازگر ماده در IFU', en: 'Verify expiration, LCU radiometer output, and photoinitiator spectral match per IFU' }, sourceRef: 'price-2015-lcu', critical: true },
    ],
    procedureChecklist: [
      { id: 'mat-comp-s1', text: { fa: 'حفاظت ماده برداشته‌شده از نور چراغ یونیت تا لحظه قرارگیری درون حفره ایزوله‌شده', en: 'Shield dispensed composite from overhead light until placement inside isolated cavity' }, materialRef: 'mat-nanohybrid-comp' },
      { id: 'mat-comp-s2', text: { fa: 'محدود کردن ضخامت هر لایه دقیقاً مطابق عمق کیور مندرج در بروشور محصول (IFU)', en: 'Limit increment thickness strictly per brand IFU depth-of-cure rating' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'mat-comp-s3', text: { fa: 'تطبیق بدون حباب به دیواره‌ها و پرهیز از آغشتن قلم به رزین باندینگ', en: 'Adapt cleanly without voids and avoid dipping placement tools into adhesive resin' }, instrumentRef: 'inst-composite-instrument' },
      { id: 'mat-comp-s4', text: { fa: 'تابش عمودی و نزدیک لایت کیور طبق زمان IFU همراه شیلد نارنجی چشم و حذف لایه مهارشده نهایی', en: 'Light-cure perpendicularly at close range per IFU with orange eye shield and polish off inhibited layer' }, sourceRef: 'price-2015-lcu' },
    ],
    qualityControl: [
      { fa: 'سختی یکنواخت سطح، نبود نواحی نرم، تغییر رنگ یا تخلخل مارجینال و تطبیق اکلوژن', en: 'Uniform surface hardness free of soft spots, marginal voids, or occlusal interferences' },
    ],
    troubleshooting: [
      { fa: 'چسبیدن کامپوزیت به قلم: پاکسازی با الکل روی گاز؛ در لب‌پریدگی موضعی ترمیم سالم قبلی، اولویت تعمیر موضعی به جای تعویض کل ترمیم.', en: 'Sticky instrument: wipe with alcohol gauze; for localized defects in otherwise sound composite, consider conservative repair.' },
    ],
    documentation: [
      { fa: 'ثبت نوع کامپوزیت، کد شید، تاییدیه تاریخ مصرف و پروتکل کیورینگ در پرونده بیمار', en: 'Record composite product, shade, expiration check, and curing protocol in chart' },
    ],
    safetyNotes: [
      { fa: 'سرنگ کامپوزیت را بلافاصله ببندید، لایه‌های بیش از حد ضخیم نگذارید و از جایگزینی پیشگیرانه آمالگام سالم بدون اندیکاسیون خودداری کنید.', en: 'Cap syringes promptly, prevent deep under-cured monomers, and avoid preemptive replacement of sound intact amalgam.' },
    ],
    commonMistakes: [
      { fa: 'اعمال لایه ضخیم با کامپوزیت معمولی غیر بالک‌فیل، تابش زاویه‌دار/دور لایت‌کیور یا فرو بردن قلم در باندینگ.', en: 'Placing thick bulk layers with conventional composite, curing from far/angled tips, or wetting instruments with adhesive.' },
    ],
    sourceIds: ['phillips-materials', 'sturdevant-operative', 'price-2015-lcu', 'hickel-2013-repair', 'fda-amalgam-2020', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['composite resin', 'nanohybrid', 'bulk-fill', 'lcu', 'رزین کامپوزیت'],
  }),

  buildGuide({
    id: 'mat-adhesives-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-adhesives',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'سیستم‌های ادهزیو و باندینگ دندانی', en: 'Dental Adhesive Systems' },
    englishTerminology: 'Etch-and-Rinse, Self-Etch & Universal Adhesives',
    summary: {
      fa: 'مقایسه سیستم‌های توتال‌اچ، سلف‌اچ و یونیورسال حاوی 10-MDP (ون‌میربیک 2020)، ضرورت اچ انتخابی مینا در یونیورسال/سلف‌اچ، مدیریت حلال‌های فرار، تبخیر کامل حلال و سازگاری با رزین‌های دوال‌کیور.',
      en: 'Comparing etch-and-rinse, self-etch, and 10-MDP universal adhesives (Van Meerbeek 2020), selective enamel etching, volatile solvent control, thorough air-thinning, and dual-cure compatibility.',
    },
    description: {
      fa: 'مرور نسل‌های باندینگ، مکانیسم باند شیمیایی منومر 10-MDP با کلسیم هیدروکسی‌آپاتیت و مدیریت حلال‌های استون، اتانول و آب.',
      en: 'Overview of dental adhesive generations, 10-MDP chemical nanolayering to hydroxyapatite, selective enamel etching, and acetone/ethanol/water solvent evaporation.',
    },
    purpose: {
      fa: 'به حداکثر رساندن استحکام باند مینایی-عاجی پایدار و پیشگیری از حساسیت پس از ترمیم.',
      en: 'Maximize durable enamel/dentin bond strength and prevent post-operative sensitivity via disciplined solvent evaporation.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'FlaskConical',
    indications: [
      { fa: 'باندینگ مستقیم کامپوزیت، ترمیم شکستگی سرامیک/کامپوزیت، و سمان‌کردن غیرمستقیم با رزین', en: 'Direct composite adhesion, intraoral restoration repair, and adhesive indirect resin cementation' },
    ],
    contraindications: [
      { fa: 'استفاده از بطری که درب آن باز مانده و حلال تبخیر شده، یا استفاده از ادهزیو تک‌بطری اسیدی همراه سمان رزینی دوال‌کیور بدون فعال‌کننده (Activator) یا تاییدیه سازگاری IFU', en: 'Using thickened evaporated adhesive from poorly capped bottles, or pairing acidic universal adhesives with dual-cure cements without an activator when required by IFU' },
    ],
    requiredInstruments: [
      { fa: 'اپلیکاتور میکروبراش و پلت دربسته محافظ نور', en: 'Microbrushes & light-shielded mixing well' },
    ],
    instrumentRefs: ['inst-composite-instrument'],
    materials: [
      { fa: 'باندینگ یونیورسال حاوی 10-MDP یا سیستم دو مرحله‌ای سلف‌اچ (Clearfil SE / دو بطری)', en: '10-MDP universal adhesive or 2-step self-etch system' },
    ],
    materialRefs: ['mat-universal-adhesive'],
    equipmentPreparation: [
      { fa: 'تهیه پلت دربسته محافظ نور و تست پوآر هوا روی دستمال/آینه برای اطمینان از نبود هرگونه قطره آب یا روغن کمپرسور', en: 'Stage light-protected well and verify air-syringe line delivers clean oil-/water-free air onto a mirror' },
    ],
    contentSections: [
      {
        id: 'mat-adh-sec-overview',
        domain: 'overview',
        title: { fa: '۱. طبقه‌بندی معاصر ادهزیوها و نقش 10-MDP (Van Meerbeek 2020)', en: '1. Modern Adhesive Classification & 10-MDP Chemistry (Van Meerbeek 2020)' },
        body: {
          fa: 'بر اساس مرور ون‌میربیک و همکاران (2020)، ادهزیوها به دو استراتژی اصلی Etch-and-Rinse (اچ کامل مینا و عاج) و Self-Etch / Universal تقسیم می‌شوند. منومر عملکردی 10-MDP با کلسیم هیدروکسی‌آپاتیت پیوند یونی پایدار (نانولایه‌بندی) تشکیل داده و ثبات طولانی‌مدت فصل مشترک عاج را به طور چشمگیری بهبود می‌بخشد.',
          en: 'Per Van Meerbeek et al. (2020), contemporary dental adhesion centers on etch-and-rinse versus self-etch/universal modes. Functional monomer 10-MDP forms stable ionic nanolayering with hydroxyapatite calcium, substantially improving dentin bond durability.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'phillips-materials'],
      },
      {
        id: 'mat-adh-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب مد کاربرد: اچ انتخابی مینا با سلف‌اچ عاج', en: '2. Preferred Mode: Selective Enamel Etch with Universal/Self-Etch Dentin' },
        body: {
          fa: 'مطابق شواهد بالینی، قوی‌ترین و پایدارترین استراتژی برای حفرات عمیق ترکیبی استفاده از اسید فسفریک صرفاً روی لبه‌های مینا (Selective Enamel Etch) همراه با کاربرد ملایم ادهزیو یونیورسال یا سلف‌اچ دومرحله‌ای روی عاج است تا بدون اچ‌شدن بیش‌ازحد عاج و کاهش حساسیت، سیل کامل مینایی حاصل شود.',
          en: 'Evidence strongly favors selective phosphoric-acid etching of enamel margins combined with self-etch application on dentin (using 2-step self-etch or 10-MDP universal adhesives), optimizing enamel seal while lowering post-op dentin sensitivity.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'mat-adh-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ناسازگاری ادهزیو اسیدی با کامپوزیت/سمان سلف‌کیور و حلال پریده', en: '3. Acidic Monomer Incompatibility & Solvent-Evaporated Bottles' },
        body: {
          fa: 'منومرهای اسیدی باقی‌مانده در ادهزیوهای یونیورسال/تک‌مرحله‌ای با آمین‌های سوم سمان‌های دوال‌کیور/خودسخت‌شونده واکنش داده و مانع سخت‌شدن می‌شوند (مگر با افزودن Dual-Cure Activator یا انتخاب برند سازگار در IFU). بطری‌های با درپوش بازمانده (به‌خصوص پایه استون) نیز فاز جداشده و فاقد اعتبارند.',
          en: 'Uncured acidic monomers in simplified universal adhesives can inhibit amine co-initiators of self-/dual-cure cements or cores unless paired with a manufacturer-specified activator or compatible cement chemistry. Discard bottles whose volatile solvent has thickened.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-adh-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. میکروبراش، پلت محافظ نور و پوآر هوای خشک', en: '4. Microbrushes, Light-Shielded Wells & Clean Air Lines' },
        body: {
          fa: 'استفاده از پوآر دارای رطوبت یا روغن کمپرسور لایه هیبرید را نابود می‌کند؛ پیش از خشک‌کردن ادهزیو همیشه جریان هوا روی گاز یا آینه خشک آزمایش می‌شود.',
          en: 'Moisture or oil mist inside air-water syringes destroys the hybrid layer; test air stream cleanly against a dry mirror before air-thinning adhesive.',
        },
        sourceIds: ['sturdevant-operative', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'mat-adh-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. شیمی حلال‌ها: استون در برابر اتانول/آب', en: '5. Solvent Chemistry: Acetone vs. Ethanol/Water Systems' },
        body: {
          fa: 'ادهزیوهای پایه استون بسیار فرارند (یونیت‌دوز ارجحیت دارد و بطری را نباید باز گذاشت) و برای عاج مرطوب در تکنیک توتال‌اچ حساسیت فنی بالایی دارند؛ سیستم‌های پایه اتانول-آب تحمل بیشتری نسبت به خشکی نسبی عاج نشان می‌دهند.',
          en: 'Acetone-based adhesives evaporate rapidly (favor unit doses and recap immediately) and are highly technique-sensitive to dentin dryness, whereas ethanol/water carriers offer wider moisture tolerance.',
        },
        sourceIds: ['phillips-materials', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'mat-adh-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. مدیریت پلت دربسته و شرایط یخچال/دمای اتاق', en: '6. Light-Shielded Wells & Storage Temperature Rules' },
        body: {
          fa: 'برخی سیستم‌ها نیازمند نگهداری در یخچال و رساندن به دمای اتاق پیش از کاربرد هستند و برخی در دمای اتاق؛ قطره باندینگ نباید پیش از زمان مصرف زیر نور قوی یونیت در پلت باز بماند.',
          en: 'Check IFU refrigeration vs. room-temperature storage rules and shield dispensed drops inside a covered light-blocking well until active application.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-adh-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. مالش فعال (Active Rubbing)، تبخیر کامل حلال و کیور عمودی', en: '7. Active Agitation, Solvent Air-Thinning & Perpendicular Cure' },
        body: {
          fa: '۱) مالش فعال میکروبراش روی عاج و مینا به مدت کامل IFU (معمولاً ۱۵–۲۰ ثانیه) برای نفوذ و تماس شیمیایی؛ ۲) جریان هوای ملایم تدریجی تا توقف حرکت امواج مایع و حذف حوضچه گوشه‌ها (تبخیر کامل حلال و آب)؛ ۳) بررسی نیاز به Dual-Cure Activator؛ ۴) لایت کیور عمودی کافی طبق IFU.',
          en: '1) Actively scrub adhesive onto dentin/enamel for full IFU rubbing time to aid infiltration and 10-MDP contact; 2) air-thin gently until liquid waves cease and corner pooling clears; 3) verify dual-cure activator needs; 4) light-cure perpendicularly per IFU and Price (2015) irradiance checks.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'price-2015-lcu', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-adh-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. معیار سطح براق یکنواخت بدون حوضچه ضخیم', en: '8. Uniform Glossy Film & Absence of Corner Pooling' },
        body: {
          fa: 'پس از کیورینگ، سطح حفره باید لایه‌ای نازک، براق و یکدست نشان دهد؛ نواحی مات نشانگر تبخیر ناکافی حلال یا جذب بیش‌ازحد است که مستلزم لایه دوم در حدود IFU می‌باشد.',
          en: 'Cured adhesive should exhibit a thin, uniform glossy appearance without corner pooling; dull/matte patches warrant controlled re-application per IFU.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'mat-adh-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول خشک‌کردن بیش‌ازحد عاج و تبخیر ناقص حلال', en: '9. Common Dentin Over-Drying & Under-Evaporation Mistakes' },
        body: {
          fa: 'خشک کردن شدید عاج پس از اچ اسید فسفریک (فروپاشی شبکه کلاژن و حساسیت)، باقی گذاشتن حلال و آب داخل باندینگ با هوای بسیار ضعیف (نشت حبابی نانولیکیج)، و باز گذاشتن درب بطری استونی.',
          en: 'Over-drying acid-etched dentin (collapsing demineralized collagen fibrils), failing to air-thin residual solvent/water out of box corners, and leaving acetone bottles uncapped.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'phillips-materials'],
      },
      {
        id: 'mat-adh-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. برخورد با غلیظ شدن بطری یا آلودگی ناخواسته به بزاق/خون', en: '10. Handling Thickened Adhesive or Salivary/Blood Contamination' },
        body: {
          fa: 'بطری کدر یا غلیظ‌شده را دور انداخته و از یونیت‌دوز یا بطری تازه استفاده کنید. اگر پیش از کیور آلودگی بزاق رخ داد، شستشو، خشک‌کردن کنترل‌شده و تکرار کامل مرحله اچ/ادهزیو لازم است.',
          en: 'Discard evaporated/thickened bottles for fresh unit-doses. If saliva/blood contaminates uncured adhesive, rinse thoroughly, re-isolate, and restart conditioning per IFU.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-adh-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از درماتیت تماسی متاکریلاتی (SDS) و حفاظت چشم', en: '11. Methacrylate Contact Dermatitis (SDS) & Eye Protection' },
        body: {
          fa: 'منومرهای HEMA و متاکریلات به راحتی از دستکش نازک لاتکس عبور کرده و درماتیت آلرژیک تماسی ایجاد می‌کنند؛ از دستکش نیتریل سالم بدون لمس مستقیم مایع استفاده و برگه SDS کلینیک بررسی شود.',
          en: 'Uncured HEMA/methacrylate monomers rapidly penetrate thin latex gloves and sensitize skin; avoid bare-glove contact, favor nitrile gloves, and consult clinic SDS sheets.',
        },
        sourceIds: ['phillips-materials', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'mat-adh-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت برند ادهزیو، استراتژی اچ و تاریخ انقضا/SDS', en: '12. Charting Adhesive System, Etch Mode & SDS Tracking' },
        body: {
          fa: 'ثبت نام ادهزیو (شامل مد انتخابی Selective Enamel / Self-Etch / Total-Etch)، استفاده از فعال‌کننده در سمان دوال‌کیور و کنترل تاریخ انقضا در کلینیک.',
          en: 'Document adhesive brand, chosen etch mode (selective enamel, self-etch, or etch-and-rinse), dual-cure activator use if applicable, and lot expiration.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-adh-p1', text: { fa: 'بررسی نوع حلال (استون، اتانول، آب)، وجود 10-MDP و شرایط یخچال/دمای اتاق طبق IFU', en: 'Verify solvent chemistry (acetone/ethanol/water), 10-MDP content, and storage temperature per IFU' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-adh-p2', text: { fa: 'تست هوای خشک بدون آب و روغن پوآر و بستن فوری درب بطری بلافاصله پس از چکاندن قطره', en: 'Test oil-/water-free air line on dry mirror and recap bottle immediately after dispensing' }, critical: true },
    ],
    procedureChecklist: [
      { id: 'mat-adh-s1', text: { fa: 'انتخاب مد مناسب (ترجیح اچ انتخابی مینا با ادهزیو یونیورسال/سلف‌اچ عاج) و مالش فعال روی عاج/مینا طبق زمان IFU', en: 'Select mode (preferring selective enamel etch + self-etch dentin) and scrub actively for full IFU duration' }, sourceRef: 'van-meerbeek-2020-adhesives', critical: true },
      { id: 'mat-adh-s2', text: { fa: 'پخش و تبخیر کامل حلال با جریان ملایم هوا تا توقف حرکت مایع و حذف حوضچه‌ها', en: 'Air-thin gently until liquid ripples cease and pooling clears from internal line angles' }, warning: { fa: 'پوآر دارای آب یا روغن تمام سطح ادهزیو را آلوده می‌کند.', en: 'Moisture or oil from air lines ruins hybrid-layer formation.' } },
      { id: 'mat-adh-s3', text: { fa: 'تایید نیاز به Dual-Cure Activator هنگام کاربرد کنار سمان رزینی/کور خودسخت‌شونده طبق IFU', en: 'Verify Dual-Cure Activator requirements per IFU before self-/dual-cure resin cements or cores' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-adh-s4', text: { fa: 'لایت کیور عمودی کافی با خروجی تست‌شده پیش از اولین لایه کامپوزیت', en: 'Light-cure perpendicularly with verified irradiance before placing first composite layer' }, sourceRef: 'price-2015-lcu' },
    ],
    qualityControl: [
      { fa: 'لایه نازک براق یکنواخت در تمامی سطوح بدون تجمع ضخیم در کف باکس یا خطوط زاویه', en: 'Thin uniform glossy film across all walls without pooling in gingival box corners' },
    ],
    troubleshooting: [
      { fa: 'افزایش غلظت یا کدرشدن باندینگ بر اثر تبخیر حلال: دور انداختن بطری و باز کردن یونیت‌دوز/بطری تازه.', en: 'Thickened or phase-separated liquid: discard bottle and open fresh unit-dose or bottle.' },
    ],
    documentation: [
      { fa: 'ثبت برند ادهزیو، مد اچینگ انتخابی (Selective/Self/Total) و بایگانی برگه SDS در کلینیک', en: 'Log adhesive brand, selected etch mode, and current clinic SDS/expiration tracking' },
    ],
    safetyNotes: [
      { fa: 'بلافاصله پس از ریختن قطره درب بطری را محکم ببندید و برای جلوگیری از درماتیت تماسی متاکریلاتی از تماس دست با باندینگ پرهیز کنید.', en: 'Cap adhesive bottles immediately and avoid bare/thin-glove skin contact with methacrylates per SDS.' },
    ],
    commonMistakes: [
      { fa: 'عدم تبخیر کافی حلال با هوای ملایم پیش از لایت کیور، یا خشک‌کردن شدید عاج توتال‌اچ.', en: 'Insufficient air-thinning before curing or over-drying acid-etched dentin.' },
    ],
    sourceIds: ['phillips-materials', 'sturdevant-operative', 'van-meerbeek-2020-adhesives', 'price-2015-lcu', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['adhesive', '10-mdp', 'bonding', 'باندینگ'],
  }),

  buildGuide({
    id: 'mat-etchants-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-etchants',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مواد اسید اچ (اسید فسفریک در برابر اسید هیدروفلوریک و زیرکونیا)', en: 'Dental Etching Materials (H3PO4, HF & Zirconia Rules)' },
    englishTerminology: 'Enamel/Dentin vs. Glass-Ceramic vs. Zirconia Conditioning',
    summary: {
      fa: 'مرز ایمنی قاطع بین اسید فسفریک ۳۷٪ داخل دهانی، اسید هیدروفلوریک (HF) ۵٪-۹٪ مخصوص سرامیک‌های شیشه‌ای خارج دهانی، و آماده‌سازی بدون HF زیرکونیا (سندبلاست اکسید آلومینیوم + پرایمر 10-MDP مطابق Blatz 2003/2018).',
      en: 'Strict chemical safety separating intraoral 37% H3PO4, strictly extraoral hydrofluoric acid (HF) for silica glass-ceramics, and HF-free zirconia conditioning (airborne abrasion + 10-MDP per Blatz 2003/2018).',
    },
    description: {
      fa: 'تفکیک قاطع اسید فسفریک ۳۷٪ داخل دهانی، اسید هیدروفلوریک (HF) خارج دهانی برای پرسلن/لیتیوم دی‌سیلیکات، و پروتکل سندبلاست+MDP برای زیرکونیا.',
      en: 'Strict boundary separating intraoral phosphoric acid, strictly extraoral HF glass-ceramic etching, and airborne-particle abrasion + MDP priming for zirconia.',
    },
    purpose: {
      fa: 'پیشگیری از آسیب‌های شدید شیمیایی با کنترل دقیق غلظت و تطبیق شیمی اچینگ با زیرساخت دندانی یا سرامیکی.',
      en: 'Prevent severe chemical burns and resin bond failures by matching conditioning chemistry strictly to tooth vs. glass-ceramic vs. zirconia.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'FlaskConical',
    indications: [
      { fa: 'اسید فسفریک: اچ داخل دهانی مینا/عاج؛ اسید HF: اچ کاملاً خارج دهانی سطوح داخلی سرامیک شیشه‌ای (پرسلن فلدسپاتیک/لیتیوم دی‌سیلیکات)؛ زیرکونیا: سندبلاست اکسید آلومینیوم + پرایمر MDP', en: 'H3PO4: intraoral enamel/dentin; HF: strictly extraoral silica glass-ceramic etching; Zirconia: airborne-particle abrasion + 10-MDP primer' },
    ],
    contraindications: [
      { fa: 'کاربرد اسید HF در داخل دهان بیمار به هر بهانه‌ای (نکروز بافتی عمیق)، و یا زدن HF روی زیرکونیای پلی‌کریستالین (زیرکونیا فاز شیشه‌ای ندارد و با HF اچ نمی‌شود)', en: 'Any intraoral HF contact (deep tissue necrosis) or etching polycrystalline zirconia with HF (lacks silica glassy phase)' },
    ],
    requiredInstruments: [
      { fa: 'سرسوزن اپلیکاتور رنگی و ساکشن پرقدرت جراحی', en: 'Color-coded applicator tips & high-volume evacuation' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'ژل اسید فسفریک ۳۵٪ تا ۳۷٪ (فقط داخل دهانی)', en: '35%–37% Phosphoric acid gel (intraoral tooth conditioning)' },
      { fa: 'ژل اسید هیدروفلوریک ۵٪ تا ۹٪ (صرفاً خارج دهانی روی سرامیک شیشه‌ای) + سایلن', en: '5%–9% Hydrofluoric acid gel (strictly extraoral glass-ceramic use) + silane' },
      { fa: 'ذرات آلومینیوم اکسید (سندبلاست کنترل‌شده) و پرایمر فسفاتی 10-MDP برای زیرکونیا (Blatz APC)', en: 'Alumina airborne-particle abrasion media + 10-MDP phosphate primer for zirconia' },
    ],
    materialRefs: ['mat-universal-adhesive'],
    equipmentPreparation: [
      { fa: 'نگهداری سرنگ‌های HF در کشوی/جعبه خارج‌دهانی قفل‌دار کاملاً جدا از سینی یونیت و دسترسی فوری به چشم‌شوی و کیت خنثی‌کننده SDS', en: 'Isolate HF syringes physically in a labeled extraoral cabinet away from chairside trays; stage eyewash and clinic SDS emergency kit' },
    ],
    contentSections: [
      {
        id: 'mat-etch-sec-overview',
        domain: 'overview',
        title: { fa: '۱. سه زیرساخت، سه شیمی کاملاً مجزا', en: '1. Three Substrates, Three Distinct Conditioning Chemistries' },
        body: {
          fa: 'دندان طبیعی (هیدروکسی‌آپاتیت) با اسید فسفریک ۳۵–۳۷٪، سرامیک‌های شیشه‌ای دارای سیلیس (فلدسپاتیک و لیتیوم دی‌سیلیکات) به صورت خارج‌دهانی با اسید هیدروفلوریک ۵–۹٪ و سایلن، و زیرکونیای فاقد شیشه (Blatz 2003/2018) با سندبلاست ملایم آلومینا و پرایمر 10-MDP آماده می‌شوند.',
          en: 'Natural tooth structure uses 35–37% phosphoric acid; silica-based glass-ceramics (feldspathic/lithium disilicate) require extraoral 5–9% HF + silane; and polycrystalline zirconia (Blatz 2003/2018) requires alumina air abrasion + 10-MDP priming rather than HF.',
        },
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'phillips-materials'],
      },
      {
        id: 'mat-etch-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد دقیق اچینگ در ترمیم مستقیم و غیرمستقیم', en: '2. Clinical Indications Across Direct & Indirect Restorations' },
        body: {
          fa: 'اسید فسفریک برای اچ انتخابی مینای ترمیم‌های کامپوزیتی یا شستشوی سطح زیرکونیای آلوده‌نشده استفاده نمی‌شود (در زیرکونیای آلوده به بزاق فقط پاک‌کننده اختصاصی غیرفسفاتی طبق IFU کاربرد دارد). اسید HF منحصراً روی سطح داخلی روکش/ونیر سرامیکی خارج از دهان قبل از چسباندن به کار می‌رود.',
          en: 'Phosphoric acid etches enamel/dentin selectively (do NOT use H3PO4 to decontaminate zirconia after try-in, as phosphate groups block MDP binding sites!). HF is strictly confined to extraoral intaglio glass-ceramic preparation.',
        },
        sourceIds: ['blatz-2018-ceramics', 'van-meerbeek-2020-adhesives'],
      },
      {
        id: 'mat-etch-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت مطلق HF داخل دهان و اچ زیرکونیا با HF', en: '3. Absolute Bans: Intraoral HF & Zirconia HF Etching' },
        body: {
          fa: 'اسید هیدروفلوریک از غشاهای لیپیدی عبور کرده و یون فلوراید در عمق بافت با کلسیم واکنش داده و نکروز شدید با تاخیر درد ایجاد می‌کند؛ ورود آن به داخل دهان مطلقاً ممنوع است. همچنین اچ زیرکونیا با HF هیچ ریزمکانیکی ایجاد نمی‌کند (Blatz 2003/2018).',
          en: 'HF penetrates mucosa and bone deeply via free fluoride ions causing severe delayed necrosis—never permit HF near a patient’s mouth. Equally, HF fails to etch zirconia because zirconia lacks a silica glassy matrix (Blatz 2003/2018).',
        },
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'phillips-materials'],
      },
      {
        id: 'mat-etch-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اپلیکاتور رنگی، دستکش محافظ و ساکشن پرقدرت', en: '4. Color-Coded Tips, Protective Gear & HVE Suction' },
        body: {
          fa: 'سرنگ‌های فسفریک (معمولاً آبی/سبز داخل دهانی) با سرسوزن‌های مشخص و سرنگ‌های HF (معمولاً قرمز/زرد با قفل مجزا در فضای لابراتوار مطب) هرگز نباید کنار هم در یک سینی قرار گیرند.',
          en: 'Keep intraoral phosphoric acid syringes strictly separate from distinctly colored extraoral HF syringes locked away in lab prep zones.',
        },
        sourceIds: ['cdc-infection', 'phillips-materials'],
      },
      {
        id: 'mat-etch-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. ژل‌های اچ، سایلن، پرایمر MDP و محلول پاکسازی رسوبات', en: '5. Etchant Gels, Silane, 10-MDP & Post-Etch Cleaning' },
        body: {
          fa: 'زمان اچ سرامیک شیشه‌ای (۲۰ ثانیه برای لیتیوم دی‌سیلیکات در برابر ۶۰–۹۰ ثانیه پرسلن فلدسپاتیک طبق IFU سرامیک) و سپس شستشوی اولتراسونیک/اسید فسفریک خارج دهانی برای حذف نمک‌های سفید فلوئوروسیلیکات پیش از سایلن طبق IFU الزامی است.',
          en: 'Respect ceramic IFU etch times (glass-ceramics vary by crystal content), then clean off white fluorosilicate salts ultrasonically or per IFU before applying fresh silane.',
        },
        sourceIds: ['blatz-2003-ceramic', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-etch-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. جداسازی فیزیکی محیط کار HF و دسترسی فوری چشم‌شوی', en: '6. Physical HF Isolation & SDS Eyewash Staging' },
        body: {
          fa: 'تمام مراحل کار با HF باید با عینک ایمنی کامل، دستکش و روی ظرف خنثی‌سازی/هود دور از یونیت بیمار انجام شود و چشم‌شوی اضطراری و برگه SDS در چند قدمی موجود باشد.',
          en: 'Perform all extraoral HF steps wearing side-shielded eyewear and gloves over a dedicated neutralization basin far from the dental chair, with eyewash and SDS steps immediately accessible.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'mat-etch-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی ایمن اچ اسید فسفریک در دهان در برابر آماده‌سازی خارج‌دهانی سرامیک', en: '7. Intraoral H3PO4 Workflow vs. Extraoral Ceramic Conditioning' },
        body: {
          fa: 'داخل دهان: اچ کنترل‌شده مینا (۱۵–۳۰ ثانیه) با محافظت دندان مجاور به کمک نوار مایلار/تفلون، مکش با HVE پیش از آبکشی، سپس شستشوی کامل. خارج دهان (سرامیک شیشه‌ای): اعمال HF طبق زمان IFU، شستشو در ظرف مخصوص، تمیزکاری نمک‌ها، خشک‌کردن و اعمال سایلن.',
          en: 'Intraoral H3PO4: protect adjacent teeth with PTFE/Mylar, etch enamel per IFU, aspirate gel first with HVE, then rinse cleanly. Extraoral glass-ceramic: apply HF strictly per ceramic IFU, rinse into neutralization cup, clean precipitates, dry, and silanize.',
        },
        sourceIds: ['blatz-2003-ceramic', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-etch-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. معیار ظاهری سطح اچ‌شده و نبود سوختگی مخاطی', en: '8. Chalky Matte Surface QC & Zero Mucosal Exposure' },
        body: {
          fa: 'مینای خشک‌شده پس از H3PO4 باید سفید گچی یکنواخت باشد و سطح داخلی سرامیک شیشه‌ای تمیز و مات بدون رسوب سفید پودری فلوئوروسیلیکات باشد.',
          en: 'Air-dried etched enamel appears uniformly frosty-chalky; glass-ceramic intaglio is uniformly matte without chalky white salt debris.',
        },
        sourceIds: ['blatz-2003-ceramic', 'sturdevant-operative'],
      },
      {
        id: 'mat-etch-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای خطرناک جابجایی سرنگ و شستشوی زیرکونیا با H3PO4', en: '9. Syringe Mix-Up & H3PO4 Zirconia Decontamination Errors' },
        body: {
          fa: 'اشتباه گرفتن سرنگ HF با ژل فسفریک، اچ کردن بیش از حد عاج با فسفریک، و شستشوی سطح داخلی زیرکونیا بعد از امتحان در دهان با اسید فسفریک (که پیوند MDP را مسدود می‌کند؛ Blatz 2018).',
          en: 'Confusing HF and H3PO4 syringes, over-etching dentin, and erroneously wiping saliva-contaminated zirconia intaglio with H3PO4 (blocking phosphate-MDP receptor sites per Blatz 2018).',
        },
        sourceIds: ['blatz-2018-ceramics', 'phillips-materials'],
      },
      {
        id: 'mat-etch-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع گرفتگی سرنگ و آلودگی بزاقی سطح اچ‌شده', en: '10. Resolving Clogged Tips & Post-Etch Salivary Contamination' },
        body: {
          fa: 'ژل خشک‌شده سر سوزن باید تعویض و جریان روی گاز خارج دهان تست شود تا ناگهان روی چشم یا بافت نپاشد؛ در آلودگی مینای اچ‌شده با بزاق، پس از شستشو و خشک‌کردن، مجدداً اچ کوتاه ۵–۱۰ ثانیه‌ای طبق پروتکل انجام گیرد.',
          en: 'Replace clogged tips and test gel extrusion on gauze away from eyes/skin; if etched enamel is contaminated by saliva, rinse, dry, and re-etch briefly per adhesive protocol.',
        },
        sourceIds: ['sturdevant-operative'],
      },
      {
        id: 'mat-etch-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. مدیریت فوری تماس پوستی/چشمی با اسید هیدروفلوریک (SDS)', en: '11. Emergency Protocol for HF Skin or Eye Exposure (SDS)' },
        body: {
          fa: 'در صورت تماس HF با پوست یا چشم: شستشوی فوری با حجم عظیم آب روان به مدت طولانی، اجرای دقیق برگه SDS (مثل اعمال ژل گلوکونات کلسیم در صورت موجودی در کیت اورژانس شیمیایی) و ارجاع فوری پزشکی حتی در غیاب درد اولیه.',
          en: 'For HF skin/eye contact: flush immediately with copious running water, activate SDS chemical-burn protocol (calcium gluconate gel if stocked in clinic kit), and seek urgent medical care even if pain is delayed.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'phillips-materials'],
      },
      {
        id: 'mat-etch-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت دسترسی SDS و آماده‌سازی سطح زیرساخت در پرونده', en: '12. Charting Substrate Conditioning & Clinic SDS Access' },
        body: {
          fa: 'ثبت روش آماده‌سازی سطح (اسید فسفریک داخل دهانی، HF+سایلن خارج دهانی، یا APC برای زیرکونیا) در پرونده بیمار و نگهداری برگه SDS به‌روز در اتاق.',
          en: 'Document exact conditioning protocol (H3PO4 intraorally, extraoral HF + silane, or zirconia APC) in chart and maintain current SDS sheets.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-etch-p1', text: { fa: 'تایید برچسب، غلظت سرنگ و جداسازی فیزیکی اسید HF در خارج از فضای یونیت بیمار', en: 'Verify etchant label/concentration and isolate HF syringes strictly away from chairside patient trays' }, critical: true },
      { id: 'mat-etch-p2', text: { fa: 'پوشیدن عینک ایمنی کامل با حفاظ جانبی و دستکش مقاوم پیش از کار با هر اسید اچ', en: 'Wear side-shielded protective eyewear and gloves before handling any acid etchant' }, sourceRef: 'cdc-infection' },
    ],
    procedureChecklist: [
      { id: 'mat-etch-s1', text: { fa: 'اسید فسفریک ۳۷٪: اعمال کنترل‌شده داخل دهان روی مینا/عاج، مکش ژل با HVE و شستشوی کامل', en: '37% H3PO4: apply intraorally with adjacent tooth protection, aspirate gel via HVE, and rinse thoroughly' }, sourceRef: 'sturdevant-operative' },
      { id: 'mat-etch-s2', text: { fa: 'اسید HF: کاربرد اکیداً خارج دهانی روی سرامیک شیشه‌ای (نه زیرکونیا!) و خنثی‌سازی/اولتراسونیک نمک‌های سفید', en: 'HF acid: apply strictly extraorally to glass-ceramics (never zirconia!) and clean white fluorosilicate salts' }, warning: { fa: 'اسید هیدروفلوریک نفوذ بافتی عمیق و نکروز بدون درد فوری ایجاد می‌کند.', en: 'Hydrofluoric acid penetrates tissue deeply—never bring HF near oral mucosa.' }, sourceRef: 'blatz-2003-ceramic', critical: true },
      { id: 'mat-etch-s3', text: { fa: 'زیرکونیا: به جای HF، اجرای سندبلاست اکسید آلومینیوم و پرایمر 10-MDP (پاکسازی غیرفسفاتی پس از امتحان)', en: 'Zirconia: use airborne-particle abrasion + 10-MDP primer rather than HF (non-phosphate cleaner post-try-in)' }, sourceRef: 'blatz-2018-ceramics', critical: true },
      { id: 'mat-etch-s4', text: { fa: 'رعایت دقیق زمان‌های اچینگ درج‌شده در بروشور سرامیک و اسید (IFU)', en: 'Follow exact ceramic and acid IFU etching times rather than guesses' }, sourceRef: 'manufacturer-ifu-unverified' },
    ],
    qualityControl: [
      { fa: 'سطح یکنواخت مات روی مینا یا سرامیک بدون هیچ گونه رسوب سفید و بدون تماس ناخواسته بافتی', en: 'Clean chalky etched surface free of white salt residue and zero soft-tissue exposure' },
    ],
    troubleshooting: [
      { fa: 'گرفتگی سرنگ اسید: تعویض نوک اپلیکاتور و تست روان بودن جریان روی گاز در جهت دور از چشم بیمار.', en: 'Clogged etchant tip: replace tip and test smooth flow onto gauze pointed away from eyes/patient.' },
    ],
    documentation: [
      { fa: 'ثبت دسترسی برگه SDS اسیدها و روش آماده‌سازی سطح زیرساخت در پرونده بالینی', en: 'Maintain accessible SDS sheets and chart exact tooth/ceramic conditioning chemistry used' },
    ],
    safetyNotes: [
      { fa: 'اسید هیدروفلوریک (HF) فوق‌العاده خورنده است و هرگز نباید وارد دهان شود؛ زیرکونیا نیز با HF اچ نمی‌شود.', en: 'Hydrofluoric acid causes deep necrosis—strictly extraoral on glass-ceramics only, never intraorally or on zirconia.' },
    ],
    commonMistakes: [
      { fa: 'اشتباه گرفتن سرنگ HF با فسفریک، اچ کردن زیرکونیا با HF، یا شستشوی زیرکونیای آلوده با اسید فسفریک.', en: 'Confusing HF with H3PO4 syringes, HF-etching zirconia, or wiping saliva off zirconia with H3PO4.' },
    ],
    sourceIds: ['phillips-materials', 'blatz-2003-ceramic', 'blatz-2018-ceramics', 'van-meerbeek-2020-adhesives', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['etchant', 'phosphoric acid', 'hydrofluoric acid', 'zirconia', 'اسید اچ'],
  }),

  buildGuide({
    id: 'mat-impressions-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-impressions',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مواد قالب‌گیری (آلژینات، PVS و پلی‌اتر)', en: 'Dental Impression Materials Reference' },
    englishTerminology: 'Irreversible Hydrocolloid & Elastomers',
    summary: {
      fa: 'مقایسه کاربردی آلژینات، سیلیکون افزایشی (PVS) و پلی‌اتر از نظر ثبات ابعادی، ناسازگاری شیمیایی لاتکس و هموستاتیک سولفوردار با PVS، زمان مجاز ریختن گچ و ضدعفونی ایمن لابراتواری.',
      en: 'Practical comparison of alginate, addition silicone (PVS), and polyether covering dimensional stability, latex/ferric-sulfate inhibition of PVS, pour timing, and CDC-compliant impression disinfection.',
    },
    description: {
      fa: 'پایداری ابعادی، آب‌دوستی، ناسازگاری با لاتکس و سولفیدها و زمان مجاز ریختن گچ در آلژینات، PVS و پلی‌اتر.',
      en: 'Dimensional stability, hydrophilicity, sulfur/latex inhibition risks, and pour-delay windows for alginate, PVS, and polyether.',
    },
    purpose: {
      fa: 'جلوگیری از اعوجاج ابعادی قالب و حباب در نواحی مارجین با مدیریت صحیح شرایط کار و ضدعفونی ایمن.',
      en: 'Prevent impression distortion and marginal surface voids through accurate handling and CDC-compliant disinfection.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'FlaskConical',
    indications: [
      { fa: 'آلژینات: مدل مطالعه و دندان مقابل؛ PVS/پلی‌اتر: قالب نهایی روکش، بریج، اینله و ایمپلنت با ثبات ابعادی بالا', en: 'Alginate: study/antagonist casts; PVS/Polyether: definitive crown, FPD, and implant impressions' },
    ],
    contraindications: [
      { fa: 'ورز دادن پوتی PVS با دستکش لاتکس یا در تماس با باقیمانده سولفات فریک، و رها کردن قالب آلژینات در هوای خشک یا غوطه‌وری طولانی هیدروکلوئید/پلی‌اتر', en: 'Kneading PVS putty in latex gloves or near residual ferric sulfate, or air-drying alginate / soaking alginate or polyether excessively' },
    ],
    requiredInstruments: [
      { fa: 'تری قالب‌گیری متناسب، کاسه/اسپاتول همزن آلژینات و گان اتومیکس الاستومری', en: 'Impression tray, mixing bowl/spatula & elastomeric automix gun' },
    ],
    instrumentRefs: ['inst-cord-crown'],
    materials: [
      { fa: 'آلژینات (هیدروکلوئید غیرقابل برگشت)', en: 'Alginate impression powder' },
      { fa: 'سیلیکون افزایشی PVS (پوتی و واش) و پلی‌اتر', en: 'PVS (putty/light body) & Polyether elastomers' },
    ],
    materialRefs: ['mat-alginate', 'mat-pvs'],
    equipmentPreparation: [
      { fa: 'اعمال ادهزیو اختصاصی روی تری خشک با زمان خشک‌شدن IFU و پوشیدن دستکش نیتریل یا وینیل برای کار با PVS', en: 'Coat tray with matching tray adhesive (allowing IFU dry time) and don nitrile/vinyl gloves for PVS' },
    ],
    contentSections: [
      {
        id: 'mat-imp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مقایسه شیمی و پایداری ابعادی سه خانواده قالب‌گیری', en: '1. Dimensional Stability Across Hydrocolloid & Elastomers' },
        body: {
          fa: 'آلژینات (هیدروکلوئید غیرقابل برگشت) حساس به از دست دادن یا جذب آب (Syneresis/Imbibition) است و باید سریع ریخته شود؛ PVS (پلی‌وینیل سیلوکسان) ثبات ابعادی عالی و بازیابی الاستیک بالا دارد اما آب‌گریزتر و حساس به گوگرد لاتکس است؛ پلی‌اتر ذاتاً آب‌دوست بوده و برای رطوبت کنترل‌شده عالی است اما بسیار سخت‌تر (Rigid) و متورم‌شونده در تماس طولانی با آب است.',
          en: 'Alginate suffers rapid syneresis/imbibition requiring prompt pouring; PVS offers superior dimensional stability and elastic recovery but is sensitive to latex sulfur contamination; Polyether is inherently hydrophilic yet much stiffer and prone to swelling during prolonged liquid soaking.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب ماده متناسب با دقت مورد نیاز', en: '2. Matching Material Class to Clinical Accuracy Needs' },
        body: {
          fa: 'آلژینات برای مدل‌های تشخیصی، قوس مقابل و پلاک‌های متحرک استفاده می‌شود؛ PVS و پلی‌اتر انتخاب اول برای خط خاتمه زیرلثوی، ایمپلنت و بریج‌های چندواحدی هستند.',
          en: 'Reserve alginate for diagnostic casts, opposing arches, and removable prostheses; deploy PVS or polyether for subgingival crown margins, inlays, and multi-unit implants.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ناسازگاری لاتکس با PVS و ریسک شکستگی اباتمنت با پلی‌اتر', en: '3. Latex Sulfur Inhibition (PVS) & Rigid Polyether Risks' },
        body: {
          fa: 'گوگرد دستکش لاتکس و باقی‌مانده سولفات فریک پلیمریزاسیون PVS را مهار کرده و سطح لثوی قالب را چسبناک می‌گذارد. در دندان‌های لقی شدید یا آندرکات‌های عمیق امبریژور، سفتی زیاد پلی‌اتر می‌تواند به کست گچی یا دندان لق فشار بیاورد (بلوک‌اوت موم توصیه می‌شود).',
          en: 'Sulfur from latex gloves and ferric sulfate hemostatics inhibits PVS set, leaving tacky uncured margins. Polyether’s high rigidity demands blocking out deep undercuts around periodontally mobile teeth.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. سفتی تری و انتخاب پنس/نخ کنارزننده همسو', en: '4. Tray Rigidity & Retraction Coordination' },
        body: {
          fa: 'تری پلاستیکی منعطف زیر فشار قالب‌گیری پوتی منحرف شده و پس از خروج باعث بازگشت فنری و تنگی روکش می‌شود؛ تری سخت پرفوره یا متالیک و استفاده از ادهزیو اختصاصی ضروری است.',
          en: 'Flimsy plastic stock trays flex under heavy putty pressure and rebound distorted; use rigid metal or reinforced rim-lock trays paired with matching adhesive.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. نسبت پودر/آب آلژینات و خروج گاز هیدروژن PVS', en: '5. Alginate Water/Powder Ratios & PVS Degassing Window' },
        body: {
          fa: 'هوادهی (Fluffing) قوطی پودر آلژینات پیش از پیمانه کردن و دمای آب مطابق IFU زمان کار را کنترل می‌کند. در برخی فرمولاسیون‌های قدیمی‌تر PVS رهاسازی هیدروژن تاخیر ۳۰-۶۰ دقیقه‌ای تا ریختن گچ را می‌طلبد (IFU چک شود).',
          en: 'Fluff settled alginate powder before scooping and use temperature-controlled water per IFU; verify PVS IFU whether a post-set hydrogen degassing interval is required prior to pouring stone.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-imp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی دستکش نیتریل و کارتریج اتومیکس', en: '6. Nitrile Glove Swap & Automix Cartridge Bleeding' },
        body: {
          fa: 'خارج کردن یکنواخت کاتالیست و بیس از سرنگ کارتریج قبل از نصب تیپ میکس (Bleeding) تضمین می‌کند که اولین حجم تزریقی داخل شیار لثه نسبت دقیق پلیمریزاسیون دارد.',
          en: 'Bleed both PVS/polyether barrels evenly before attaching mixing tips so early sulcus extrusion cures completely.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-imp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی قالب‌گیری، خروج ضربه‌ای (Snap) و ضدعفونی CDC', en: '7. Passive Seating, Snap Removal & CDC Disinfection' },
        body: {
          fa: '۱) تزریق واش از عمق شیار بدون حبس هوا و نشاندن تری بدون فشار جابجایی تا پایان کامل زمان ست داخل دهان طبق IFU؛ ۲) خروج با یک حرکت سریع و قاطع موازی محور تراش (Snap removal)؛ ۳) شستشو با آب سرد و اعمال ضدعفونی‌کننده سازگار طبق IFU پیش از ارسال به لابراتوار.',
          en: '1) Syringe light-body continuously around dry margins and seat tray passively for full intraoral IFU set time; 2) remove with a single crisp snap parallel to draw path; 3) rinse saliva/blood under cool water and disinfect with material-compatible agent per CDC & IFU before lab transfer.',
        },
        sourceIds: ['phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-imp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. ممیزی خط خاتمه ۳۶۰ درجه و نبود پارگی یا کشیدگی', en: '8. 360-Degree Margin Capture & Tear-Free QC' },
        body: {
          fa: 'بررسی تمام محیط فینیش‌لاین با لوپ زیر نور مستقیم: نبود حباب، پارگی لبه باریک شیار، کشیدگی (Drag) ناشی از شروع زودهنگام ست، یا جداشدن ماده از دیواره تری.',
          en: 'Inspect 360° margin capture under illumination for sharp flash-free finish lines, absence of air bubbles/voids, drags, tears, or tray delamination.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول ریختن با تاخیر و غوطه‌وری بیش‌ازحد', en: '9. Common Delayed-Pour & Over-Soaking Errors' },
        body: {
          fa: 'غوطه‌وری طولانی آلژینات یا پلی‌اتر در سطل ضدعفونی (جذب آب و تورم شدید)، رها کردن آلژینات بدون دستمال مرطوب در هوای اتاق، و خروج زودتر از زمان ست داخل دهانی به دلیل سطح گرم‌تر دهان در مقابل پد.',
          en: 'Soaking alginate or polyether overly long in liquid disinfectants (imbibition distortion), leaving alginate uncovered before pouring, and pulling trays early before complete intraoral elastic recovery.',
        },
        sourceIds: ['phillips-materials', 'cdc-infection'],
      },
      {
        id: 'mat-imp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع چسبناکی PVS در شیار و کشیدگی حباب', en: '10. Addressing Tacky Sulcular PVS & Marginal Voids' },
        body: {
          fa: 'سطح چسبناک PVS در تماس با بقایای هموستاتیک سولفوردار یا لاتکس غیرقابل اصلاح روی کست است؛ ناحیه با آب فراوان شسته، هموستاز با کلرید آلومینیوم جایگزین و قالب با دستکش نیتریل تکرار شود.',
          en: 'Tacky PVS caused by ferric sulfate or latex cannot be salvaged on the cast; flush tooth/sulcus cleanly, control bleeding with aluminum chloride/mechanical cord, switch to nitrile gloves, and retake.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از انتقال عفونت به لابراتوار و جا ماندن نخ/ماده در شیار', en: '11. Lab Cross-Infection Prevention & Retained Material Check' },
        body: {
          fa: 'کلیه قالب‌های ارسالی باید پس از شستشو طبق استاندارد CDC ضدعفونی شده و برچسب «ضدعفونی‌شده» داشته باشند؛ همچنین پس از خروج قالب حتماً شیار لثوی از نظر باقی نماندن نوار واش یا نخ رترکشن بازرسی شود.',
          en: 'Disinfect and label every impression per CDC guidelines before lab handling to protect technicians, and inspect the patient’s gingival sulcus thoroughly to ensure no torn elastomeric wisps remain.',
        },
        sourceIds: ['cdc-infection', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-imp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت نوع ماده قالب‌گیری، ضدعفونی و زمان ارسال لابراتوار', en: '12. Charting Impression Material, Disinfection & Lab Dispatch' },
        body: {
          fa: 'ثبت نوع ماده قالب‌گیری، روش و محصول ضدعفونی انجام‌شده، و ساعت ریختن گچ یا ارسال به لابراتوار روی برگ سفارش لابراتوار و پرونده بیمار.',
          en: 'Record impression chemistry, disinfection method completed, and pour/dispatch timestamp on both lab prescription and patient chart.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-imp-p1', text: { fa: 'هوادهی قوطی پودر آلژینات پیش از پیمانه و اندازه‌گیری دقیق نسبت آب/پودر مطابق IFU', en: 'Fluff alginate powder before scooping and measure water/powder per IFU' }, materialRef: 'mat-alginate', sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-imp-p2', text: { fa: 'استفاده از دستکش نیتریل/وینیل هنگام کار با PVS و تست خروج یکنواخت کارتریج اتومیکس', en: 'Wear nitrile/vinyl gloves for PVS putty and bleed automix cartridges evenly before tipping' }, materialRef: 'mat-pvs', critical: true },
    ],
    procedureChecklist: [
      { id: 'mat-imp-s1', text: { fa: 'پر کردن تری بدون حبس هوا و نشست پسیو تا اتمام کامل زمان ست دهانی مندرج در IFU', en: 'Load tray bubble-free and hold passively for full intraoral IFU setting time' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'mat-imp-s2', text: { fa: 'خارج کردن قالب با یک حرکت قاطع موازی محور تراش (Snap removal) و بررسی نبود تکه ماده در شیار', en: 'Remove with a crisp snap along path of draw and inspect sulcus for retained fragments' }, sourceRef: 'rosenstiel-prostho' },
      { id: 'mat-imp-s3', text: { fa: 'شستشو با آب سرد و ضدعفونی با اسپری/غوطه‌وری کوتاه سازگار بدون خیساندن طولانی آلژینات و پلی‌اتر', en: 'Rinse saliva/blood and disinfect via spray/short dip per IFU avoiding prolonged alginate/polyether soaking' }, warning: { fa: 'غوطه‌وری طولانی آلژینات یا پلی‌اتر باعث جذب آب (Imbibition) و اعوجاج ابعادی می‌شود.', en: 'Over-soaking alginate or polyether causes water imbibition and distorted casts.' }, sourceRef: 'cdc-infection' },
      { id: 'mat-imp-s4', text: { fa: 'رعایت بازه زمانی مجاز ریختن گچ (سریع/کیسه مرطوب برای آلژینات در برابر زمان خروج گاز PVS طبق IFU)', en: 'Respect IFU pour-delay window (prompt/humidified for alginate vs. degassing window for PVS)' }, materialRef: 'mat-pvs' },
    ],
    qualityControl: [
      { fa: 'ثبت کامل خط خاتمه ۳۶۰ درجه بدون حباب، پارگی یا کشیدگی در نواحی مارجینال', en: 'Crisp 360° finish line capture free of marginal tears, drags, or air voids' },
    ],
    troubleshooting: [
      { fa: 'باقی ماندن سطح چسبناک PVS کنار لثه: شستشوی کامل باقیمانده سولفات فریک، تغییر به دستکش نیتریل و تکرار قالب.', en: 'Tacky PVS margins: flush ferric sulfate hemostatic clean, switch to nitrile gloves, and retake.' },
    ],
    documentation: [
      { fa: 'ثبت ماده قالب‌گیری، روش ضدعفونی تاییدشده و زمان خروج قالب روی فرم لابراتوار و پرونده', en: 'Log impression material, disinfection status, and dispatch timestamp on lab Rx and chart' },
    ],
    safetyNotes: [
      { fa: 'دستکش لاتکس و باقیمانده سولفات فریک پلیمریزاسیون PVS را مهار می‌کنند؛ از دستکش نیتریل استفاده و تمام قالب‌ها را پیش از لابراتوار ضدعفونی کنید.', en: 'Use nitrile gloves for PVS to prevent sulfur inhibition and disinfect every impression before lab dispatch per CDC.' },
    ],
    commonMistakes: [
      { fa: 'غوطه‌ور کردن طولانی قالب آلژینات یا پلی‌اتر در محلول ضدعفونی یا خارج کردن زودتر از زمان ست دهانی.', en: 'Prolonged liquid immersion of alginate/polyether or removing trays before complete intraoral set.' },
    ],
    sourceIds: ['phillips-materials', 'rosenstiel-prostho', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['impression materials', 'alginate', 'pvs', 'polyether', 'مواد قالب گیری'],
  }),
];
