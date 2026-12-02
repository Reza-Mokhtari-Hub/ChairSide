import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ORTHODONTICS_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'ortho-retainer-prep',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-retainer-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'آماده‌سازی ریتینر (نگهدارنده ثابت و متحرک)', en: 'Retainer Preparation' },
    englishTerminology: 'Fixed Lingual Wire & Essix/Hawley Retainer Prep',
    description: {
      fa: 'پروتکل کامل مرحله دیباند و تثبیت: حذف ایمن کامپوزیت باقی‌مانده بدون خط انداختن روی مینا، آماده‌سازی لینگوال قدامی، باندینگ کاملاً پسیو ریتینر ثابت با دسترسی نخ دندان و قالب‌گیری/اسکن دقیق ریتینر شفاف Essix.',
      en: 'Post-debond retention protocol: safe adhesive cleanup preserving enamel, dead-passive lingual fixed-retainer bonding, floss-clearance verification, and Essix scan/impression.',
    },
    summary: {
      fa: 'تثبیت بلندمدت ارتودنسی نیازمند پاکسازی دقیق چسب با فرز چندتیغه کارباید بدون تراش مینا، نشاندن کاملاً پسیو ریتینر ثابت بدون پل‌زدن امبریژورها و پایبندی بیمار به برنامه استفاده از ریتینر متحرک است.',
      en: 'Long-term orthodontic retention relies on enamel-sparing carbide adhesive removal, dead-passive fixed lingual wire bonding with open floss embrasures, and strict removable retainer compliance.',
    },
    purpose: {
      fa: 'پیشگیری از بازگشت دندان‌ها (Relapse) پس از اتمام درمان فعال ارتودنسی ضمن حفاظت از مینای طبیعی و سلامت بافت پریودنتال.',
      en: 'Prevent post-orthodontic relapse while protecting intact enamel and interproximal periodontal health.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 25,
    icon: 'Sliders',
    indications: [
      { fa: 'فاز تثبیت بلافاصله پس از دیباند براکت‌های ارتودنسی برای جلوگیری از بازگشت فضایی و چرخشی دندان‌ها', en: 'Immediate post-debond retention phase to prevent rotational, vertical, and space-opening relapse' },
    ],
    contraindications: [
      { fa: 'باندینگ ریتینر ثابت لینگوال در قدام فک بالا هنگام وجود اوربایت عمیق بدون فضای اکلوزالی، یا در بیمار با ناتوانی در نخ کشیدن بین‌دندانی', en: 'Maxillary lingual fixed wires where deep overbite causes opposing contact, or severe interproximal hygiene neglect' },
    ],
    patientFactors: [
      { fa: 'آموزش عملی عبور سوپرفلاس از زیر وایر لینگوال، تاکید بر ساعت پوشیدن ریتینر متحرک Essix/Hawley و مراجعه فوری در صورت شل‌شدن هر نقطه باند', en: 'Train patient on daily superfloss threading around fixed wires, removable Essix/Hawley wear schedule, and prompt repair if a bond loosens' },
      { fa: 'بررسی سلامت پریودنتال و نیاز به مراقبت یا تصویربرداری هدفمند پس از درمان تنها بر اساس یافته‌های بالینی (پرهیز از گرافی غیرضروری)', en: 'Verify periodontal stability at debond and reserve post-treatment radiographs strictly for clinical indications rather than blanket checklists' },
    ],
    requiredInstruments: [
      { fa: 'پنس دیباندینگ براکت و فرزهای تنگستن کارباید چندتیغه (Multi-fluted tungsten carbide) حذف کامپوزیت با پاشش کنترل‌شده/خشک ملایم طبق IFU', en: 'Bracket debonding pliers & multi-fluted tungsten carbide adhesive-removal burs' },
      { fa: 'دیسک‌های/رابـرهای پالیشینگ مینا و رترکتور زبان/سیستم خشک‌کننده لینگوال', en: 'Enamel polishing cups/discs & lingual dry-field isolation' },
      { fa: 'حلقه‌های نخ دندان یا الاستومر برای تثبیت غیرفعال (پسیو) وایر لینگوال حین باندینگ', en: 'Dental floss loops for dead-passive lingual wire stabilization during bonding' },
    ],
    instrumentRefs: ['inst-ortho-tweezers', 'inst-mirror-pliers'],
    materials: [
      { fa: 'وایر چندرشته‌ای لینگوال شکل‌داده‌شده و استرس‌زدایی‌شده روی مدل یا دهان', en: 'Pre-adapted dead-passive multi-stranded lingual retainer wire' },
      { fa: 'پامیس فاقد روغن، اسید فسفریک ۳۷٪، باندینگ و کامپوزیت فلو/ارتودنسی', en: 'Oil-free pumice, 37% phosphoric acid, adhesive & flowable composite' },
      { fa: 'سوپرفلاس (Superfloss) برای تست تمام امبریژورها و اسکنر/آلژینات برای ریتینر Essix', en: 'Superfloss for embrasure check & IOS/alginate for Essix retainer' },
    ],
    materialRefs: ['mat-universal-adhesive', 'mat-alginate'],
    equipmentPreparation: [
      { fa: 'تست فرزهای کارباید چندتیغه سالم (بدون تیغه کندشده)، ساکشن پرقدرت جمع‌آوری گرد کامپوزیت و ماسک/عینک محافظ در زمان دیباند', en: 'Verify sharp multi-fluted carbide burs, high-volume aerosol suction for resin dust, and eye/respiratory PPE before debond cleanup' },
    ],
    contentSections: [
      {
        id: 'ortho-ret-sec-overview',
        domain: 'overview',
        title: { fa: '۱. بیولوژی بازگشت ارتودنسی (Relapse) و نقش ریتینرها', en: '1. Orthodontic Relapse Biology & Retention Rationale' },
        body: {
          fa: 'الیاف کلاژن لثه (به‌ویژه الیاف سوپراکرستال) و فشار بافت نرم اطراف دندان‌ها پس از برداشتن براکت تا ماه‌ها تمایل به برگرداندن دندان‌ها به موقعیت پیشین دارند؛ لذا تثبیت پیوسته بلافاصله پس از دیباند ضروری است.',
          en: 'Supracrestal gingival fibers and perioral soft-tissue pressures continue remodeling for months post-debond, requiring immediate passive stabilization to prevent relapse.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون ریتینر ثابت لینگوال در مقابل ریتینر متحرک', en: '2. Indications: Fixed Lingual Wire vs. Removable Essix/Hawley' },
        body: {
          fa: 'ریتینر ثابت برای حفظ ردیف‌شدگی قدامی پایین یا بستن دیاستم خط وسط ایده‌آل است و اغلب با ریتینر شبانه شفاف (تثبیت دوگانه) همراه می‌شود.',
          en: 'Fixed lingual retainers excel at stabilizing lower incisors and closed midline diastemas, frequently paired with removable Essix/Hawley retainers for full-arch transverse/vertical retention.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون باندینگ ثابت و خطرات وایر فعال', en: '3. Contraindications & Inadvertent Active-Wire Hazard' },
        body: {
          fa: 'ریتینر چندرشته‌ای اگر با کشیدگی یا فنریت باند شود (یا پس از جداشدن جزئی تحت فشار قرار گیرد)، می‌تواند گشتاور یا حرکت ناخواسته ریشه بیرون از صفحه استخوانی (Wire Syndrome) ایجاد کند.',
          en: 'A fixed wire bonded under residual tension—or partially debonded and distorted—can actively torque roots outside alveolar housing ("wire syndrome").',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی اکلوژن، جرم لینگوال و توان بهداشتی بیمار', en: '4. Overbite Clearance, Calculus Removal & Patient Hygiene Assessment' },
        body: {
          fa: 'بررسی جرم لینگوال قدام پایین، اندازه بایت فک بالا روی سینگولوم قدامی (برای پیشگیری از برخورد بایت روی ریتینر بالا) و تعهد بیمار به استفاده از سوپرفلاس پیش‌شرط تثبیت ایمن است.',
          en: 'Scale sub- and supragingival lingual calculus, verify vertical occlusal clearance for upper wires, and confirm patient commitment to superfloss care.',
        },
        sourceIds: ['proffit-ortho', 'ada-aaomr-2026-selection'],
      },
      {
        id: 'ortho-ret-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ابزار دیباندینگ و ایزولاسیون خشک لینگوال', en: '5. Debonding Bur Setup & Lingual Dry-Field Prep' },
        body: {
          fa: 'خشک نگه داشتن سطح لینگوال قدامی پایین با رترکتور زبان، رول پنبه و ساکشن مداوم از ورود بزاق غدد زیرزبانی پیش از باندینگ جلوگیری می‌کند.',
          en: 'Isolate mandibular lingual surfaces aggressively against sublingual salivary flow using tongue retractors, dry angles/cotton rolls, and continuous suction.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس دیباند، پالیش مینا، باند پسیو و قالب Essix', en: '6. Debond Cleanup, Passive Wire Bonding & Essix Capture' },
        body: {
          fa: 'پس از حذف براکت و پاکسازی چسب با کارباید چندتیغه و پالیش مینا، وایر کاملاً پسیو با حلقه‌های نخ ثابت و با کامپوزیت صاف روی تک‌تک دندان‌ها (دور از امبریژورها) باند شده و سپس اسکن/قالب Essix تهیه می‌گردد.',
          en: 'Remove brackets, polish residual adhesive cleanly with multi-fluted carbides and polishing cups, seat a dead-passive lingual wire with floss loops, bond smooth isolated domes clear of embrasures, and then capture the Essix scan/impression.',
        },
        sourceIds: ['proffit-ortho', 'van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-ret-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. تست عبور سوپرفلاس و بررسی تداخل اکلوزال', en: '7. Superfloss Embrasure Check & Occlusal QC' },
        body: {
          fa: 'پس از کیورینگ کامل، تمام فضاهای بین‌دندانی با سوپرفلاس تست شده و سطوح کامپوزیت لینگوال با دستکش و کاغذ کاربن از نظر صافی و نبود بلندی اکلوزال بررسی می‌شوند.',
          en: 'Thread superfloss cleanly beneath every bonded contact and verify smooth, interference-free lingual composite domes with articulating paper.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در مرحله دیباند و ریتینر', en: '8. Common Debonding & Retainer Errors' },
        body: {
          fa: 'تراش خشن مینا با فرز الماسی (ایجاد شیار دائمی)، قالب‌گیری Essix پیش از پاکسازی چسب باکال، یا پل زدن کامپوزیت داخل پاپیلای بین‌دندانی موجب آسیب دائمی مینا و التهاب لثه می‌شود.',
          en: 'Using diamond burs instead of multi-fluted carbides on enamel, taking Essix impressions over residual bracket adhesive, or bridging resin across embrasures.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی پل رزینی و شل‌شدن یک نقطه باند', en: '9. Troubleshooting Blocked Embrasures & Spot Debonds' },
        body: {
          fa: 'در صورت انسداد فضای بین‌دندانی توسط کامپوزیت، پل اضافی با فرز فینیشینگ ظریف بدون تماس با رشته‌های وایر آزاد می‌شود؛ اگر وایر دچار پیچش فعال شده باشد، به جای چسباندن مجدد با تنش باید تعویض گردد.',
          en: 'Trim interproximal composite bridges gently without nicking wire strands; replace any distorted or actively bent wire rather than re-bonding it under stress.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-ret-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل ذرات گرد کامپوزیت، ایمنی مینا و پایش ریتینر', en: '10. Resin Dust Suction, Enamel Protection & Retention Monitoring' },
        body: {
          fa: 'استفاده همزمان از مکش پرقدرت، ماسک مناسب و عینک محافظ حین برداشت چسب با فرز از استنشاق ذرات رزینی جلوگیری می‌کند و تست سوپرفلاس جلوی گیر غذایی و تحلیل استخوان بین‌دندانی را می‌گیرد.',
          en: 'Operate high-volume suction and eye/respiratory PPE during carbide resin cleanup, and verify every embrasure admits floss to prevent periodontal bone loss.',
        },
        sourceIds: ['proffit-ortho', 'cdc-infection'],
      },
      {
        id: 'ortho-ret-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی محدوده ریتینر، تحویل Essix و پیگیری', en: '11. Charting Retainer Span, Essix Delivery & Recall' },
        body: {
          fa: 'ثبت دندان‌های متصل به وایر ثابت، تحویل پلاک متحرک و امضای تحویل دستورالعمل کتبی مراقبت و نوبت کنترل بعدی تثبیت در پرونده بیمار ضروری است.',
          en: 'Document fixed-retainer tooth span, Essix/Hawley delivery confirmation, written hygiene/wear instructions, and retention check intervals.',
        },
        sourceIds: ['proffit-ortho', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-ret-p1', text: { fa: 'حذف امن براکت و پاکسازی کامل کامپوزیت با فرز کارباید چندتیغه + پالیش مینا، همراه جرم‌گیری لینگوال و پامیس فاقد روغن', en: 'Safely debond brackets, polish adhesive with multi-fluted carbides, scale lingual calculus, and clean with oil-free pumice' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-ret-s1', text: { fa: 'چک کردن نشست کاملاً پسیو وایر (بدون فنریت) دور از بایت فک مقابل و تثبیت با حلقه‌های نخ دندان', en: 'Verify dead-passive wire seating clear of opposing occlusion and stabilize with interproximal floss loops' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-ret-s2', text: { fa: 'اچ و باندینگ لینگوال، پوشاندن وایر با گنبدهای صاف و کوچک کامپوزیت فلو دور از لثه و امبریژور، و لایت کیور طبق IFU', en: 'Etch/bond lingual surfaces, cover wire with smooth minimal composite domes clear of gingiva/embrasures, and cure per IFU' }, materialRef: 'mat-universal-adhesive', sourceRef: 'van-meerbeek-2020-adhesives' },
      { id: 'ortho-ret-s3', text: { fa: 'تست عبور آزاد سوپرفلاس از زیر تمام اتصالات بین‌دندانی و کنترل نبود تداخل اکلوزال با کاغذ کاربن', en: 'Verify superfloss passage beneath every bonded contact and check zero occlusal premature contact' }, sourceRef: 'proffit-ortho', critical: true },
      { id: 'ortho-ret-s4', text: { fa: 'تهیه اسکن دیجیتال یا قالب تمیز (پس از اتمام پرداخت باکال و باندینگ ثابت) برای ساخت ریتینر شفاف Essix و تحویل برنامه نگهداری', en: 'Capture clean digital scan or alginate impression (after buccal polish and fixed bonding) for Essix fabrication and deliver wear guidance' }, sourceRef: 'proffit-ortho' },
    ],
    qualityControl: [
      { fa: 'عبور دادن سوپرفلاس از تمام فضاهای بین‌دندانی برای اطمینان از عدم پل زدن کامپوزیت و چک نبود تماس پیش‌رس در بایت', en: 'Verify floss passage beneath every interproximal contact and confirm zero occlusal interference on composite domes' },
    ],
    troubleshooting: [
      { fa: 'پل زدن کامپوزیت در فضای بین‌دندانی یا تماس پیش‌رس روی گنبد لینگوال بالا: برش دقیق پل رزینی با فرز سوزنی ظریف بدون آسیب به وایر و تنظیم با کاغذ کاربن', en: 'Blocked embrasure or occlusal premature spot: carefully clear resin bridge with fine finishing bur avoiding wire nicking and check articulating paper' },
    ],
    documentation: [
      { fa: 'ثبت دندان‌های متصل به ریتینر ثابت، تحویل ریتینر Essix/Hawley، دستورالعمل نگهداری و برنامه ویزیت‌های کنترل تثبیت', en: 'Record fixed-retainer tooth span, Essix/Hawley delivery, hygiene/wear protocol, and retention follow-up schedule' },
    ],
    safetyNotes: [
      { fa: 'پیش از مرخص کردن بیمار با ریتینر ثابت، تمام فضاهای بین‌دندانی را با سوپرفلاس تست کنید و وایر دارای پیچش فعال را باند نکنید.', en: 'Pass floss beneath every interproximal contact after bonding a fixed retainer and never bond a distorted active wire.' },
    ],
    commonMistakes: [
      { fa: 'باقی ماندن کامپوزیت براکت قبلی روی سطح باکال پیش از قالب‌گیری برای ریتینر Essix یا استفاده از فرز الماسی روی مینا هنگام دیباند.', en: 'Taking the Essix impression before polishing off residual bracket adhesive or using diamond burs during enamel cleanup.' },
    ],
    sourceIds: ['proffit-ortho', 'van-meerbeek-2020-adhesives', 'ada-aaomr-2026-selection', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['retainer', 'essix', 'fixed retainer', 'debonding', 'ریتینر'],
  }),

  buildGuide({
    id: 'ortho-instruments',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مرجع ابزارهای تخصصی ارتودنسی', en: 'Orthodontic Instruments' },
    englishTerminology: 'Pliers, Cutters & Debonding Instruments',
    description: {
      fa: 'مرجع جامع پلایرها و کاترهای ارتودنسی شامل وینگارت، کاتر دیستال گارددار، پین اند لیگاتور کاتر، هموستات متیو، پلایر خم‌کن (Bird-beak / Tweed / Three-jaw) و پنس دیباندینگ؛ همراه قوانین ظرفیت سیم، روغن‌کاری لولا و استریلیزاسیون.',
      en: 'Comprehensive guide to Weingart, safety-hold distal cutters, pin-and-ligature cutters, Mathieu forceps, wire-bending pliers, and debonding pliers including wire gauge ratings, hinge lubrication, and sterile reprocessing.',
    },
    summary: {
      fa: 'شناخت دقیق حداکثر ضخامت سیم مجاز برای هر کاتر و جلوگیری از خیساندن پلایرهای تنگستن کارباید در محلول‌های خورنده کلرید، عمر مفید ابزارهای دقیق ارتودنسی را چندین برابر می‌کند.',
      en: 'Matching wire gauge to each cutter’s rated capacity and avoiding corrosive cold-sterilization baths preserves precision carbide cutting inserts.',
    },
    purpose: {
      fa: 'تفکیک کاربرد هر ابزار ارتودنسی، پیشگیری از لب‌پر شدن تیغه‌های کاتر و استانداردسازی ضدعفونی و روغن‌کاری.',
      en: 'Prevent carbide insert chipping, improve chairside handoff accuracy, and standardize orthodontic plier maintenance.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'Sliders',
    indications: [
      { fa: 'شناسایی، تفکیک کاربرد و نگهداری استاندارد پلایرها و کاترهای تخصصی در جلسات ارتودنسی ثابت و متحرک', en: 'Proper selection, rated wire-gauge handling, and sterilization maintenance of orthodontic pliers and cutters' },
    ],
    contraindications: [
      { fa: 'برش آرچ‌وایر ضخیم با پین اند لیگاتور کاتر، یا غوطه‌وری پلایرهای تنگستن کارباید در محلول‌های ضدعفونی کلرید/سرد خورنده', en: 'Cutting heavy archwires with ligature cutters, or soaking tungsten-carbide pliers in corrosive cold baths' },
    ],
    requiredInstruments: [
      { fa: 'پنس وینگارت (Weingart) برای قرارگیری و برداشت آرچ‌وایر', en: 'Weingart utility pliers for archwire insertion/removal' },
      { fa: 'کاتر دیستال دارای گارد (Safety-hold distal end cutter) برای سیم‌های انتهایی ضخیم تا محدوده مجاز ابزار', en: 'Safety-hold distal end wire cutter for heavy archwire distal trimming' },
      { fa: 'کاتر ظریف پین و لیگاتور (Pin & Ligature Cutter) منحصراً برای سیم‌های نازک لیگاتور استیل و پین', en: 'Fine pin-and-ligature cutter (soft ligature wires only)' },
      { fa: 'پلایرهای خم‌کن (Bird-beak / Tweed / Three-prong) و پنس دیباندینگ براکت/باند ریموور', en: 'Bird-beak/Tweed/3-prong wire pliers & bracket/band-removing pliers' },
    ],
    instrumentRefs: ['inst-ortho-tweezers'],
    materials: [
      { fa: 'روغن روانکار مفاصل محلول در آب مخصوص اتوکلاو و محلول شوینده آنزیمی غیرخورنده با pH خنثی', en: 'Neutral-pH enzymatic cleaner & steam-permeable water-soluble plier hinge lubricant' },
    ],
    equipmentPreparation: [
      { fa: 'تفکیک فیزیکی کاترهای دیستال از کاترهای ظریف لیگاتور روی سینی و آماده بودن روانکار محلول در آب برای مفاصل', en: 'Physically separate distal cutters from ligature cutters on tray and stage water-soluble hinge lubricant' },
    ],
    contentSections: [
      {
        id: 'ortho-inst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ساختار مهندسی و دسته‌بندی پلایرهای ارتودنسی', en: '1. Engineering Architecture & Classification of Orthodontic Pliers' },
        body: {
          fa: 'ابزارهای ارتودنسی به سه خانواده عملکردی تقسیم می‌شوند: ابزارهای جابه‌جایی و بستن (وینگارت، متیو)، کاترهای سیم (دیستال گارددار در برابر لیگاتور کاتر) و ابزارهای خم‌کردن/دیباند (Bird-beak، لول‌ساز، براکت‌ریموور) که تیغه بسیاری از آن‌ها با اینسرت تنگستن کارباید تقویت شده است.',
          en: 'Orthodontic hand instruments divide into placement/tying pliers (Weingart, Mathieu), wire cutters (safety-hold distal vs. pin-and-ligature), and bending/debonding pliers—frequently fitted with replaceable tungsten-carbide inserts.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-inst-sec-indications',
        domain: 'indications',
        title: { fa: '۲. تطبیق دقیق ابزار با ضخامت و نوع سیم', en: '2. Matching Each Cutter & Plier to Wire Gauge' },
        body: {
          fa: 'کاتر دیستال گارددار برای برش انتهای آرچ‌وایرهای استاندارد طبق محدوده حک‌شده روی دسته طراحی شده و قطعه را نگه می‌دارد؛ در حالی که لیگاتور کاتر تنها برای سیم‌های نرم لیگاتور استیل و پین‌های برنجی/استیل ظریف است.',
          en: 'Safety-hold distal cutters slice archwires up to their engraved gauge limit while retaining clipped fragments; fine pin-and-ligature cutters are strictly restricted to soft ligature wires and elastomeric ties.',
        },
        sourceIds: ['proffit-ortho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ظرفیت برش و خوردگی کارباید', en: '3. Wire Gauge Limits & Cold-Sterilant Corrosion Hazards' },
        body: {
          fa: 'قرار دادن سیم مستطیلی SS یا حتی NiTi ضخیم بین تیغه‌های لیگاتور کاتر، یا غوطه‌وری طولانی ابزارهای مفصل‌دار در محلول‌های کلره یا ضدعفونی سرد خورنده موجب لب‌پر شدن کارباید و قفل شدن مفصل می‌شود.',
          en: 'Cutting heavy rectangular SS or thick NiTi wires with ligature cutters or immersing box-locks in chloride/corrosive cold solutions rapidly chips carbide inserts and seizes joints.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. بازرسی پیش از مصرف تیغه‌ها، پد گارد و لولا', en: '4. Pre-Use Blade, Safety-Pad & Hinge Inspection' },
        body: {
          fa: 'چک بصری بسته شدن بدون روزنه تیغه کاترها، وجود و چسبندگی پد لاستیکی گیرنده قطعه سیم در کاتر دیستال و حرکت روان مفصل پیش‌شرط ایمن کار بالینی است.',
          en: 'Verify clean blade closure against light, intact elastomer hold-pad in distal cutters, and smooth joint articulation before patient care.',
        },
        sourceIds: ['proffit-ortho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. کاربری صحیح و چرخه پاکسازی و اتوکلاو پلایرها', en: '5. Chairside Handling & Neutral-pH Reprocessing Sequence' },
        body: {
          fa: 'پس از کاربرد، ابزارهای ارتودنسی بلافاصله با دترجنت آنزیمی با pH خنثی شسته و کاملاً خشک می‌شوند، سپس مفاصل با روغن محلول در آب روغن‌کاری و پلایرها در حالت نیمه‌باز اتوکلاو بخار مطابق IFU می‌گردند.',
          en: 'Clean instruments promptly with neutral-pH enzymatic detergent, dry completely, lubricate box-locks with steam-permeable oil, and autoclave pliers in the open position per IFU.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. تست عملکرد کاتر و نظارت بر سایش مفصل', en: '6. Cut-Test Quality Control & Hinge Check' },
        body: {
          fa: 'تست برش تمیز روی قطعه سیم آزمون پیش از پک‌گذاری و اطمینان از هم‌راستایی نوک وینگارت و پلایر خم‌کن، کیفیت کار دستیار را تضمین می‌کند.',
          en: 'Perform a test snip on sample wire before packaging and verify aligned serrated Weingart tips and undamaged beaks.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول نگهداری پلایر و کاتر', en: '7. Common Plier & Cutter Maintenance Mistakes' },
        body: {
          fa: 'استریل کردن پلایرهای قفل‌شده (فشار به مفصل هنگام انبساط حرارتی)، خشک نکردن پیش از پوچ‌گذاری (زنگ‌زدگی مفصل) و استفاده از کاتر اشتباه خطاهای رایج‌اند.',
          en: 'Autoclaving box-lock pliers fully latched, sealing damp hinges in pouches, or overloading fine ligature tips with archwires.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی لولای سفت‌شده یا کاتر کند', en: '8. Troubleshooting Seized Box-Locks & Chipped Inserts' },
        body: {
          fa: 'در صورت سفت شدن مفصل پس از اتوکلاو، شستشوی رسوبات شوینده در آب گرم، اعمال روانکار محلول در آب و باز و بسته کردن آرام لولا مشکل را برطرف می‌کند؛ کارباید لب‌پر شده باید برای تعمیر کارخانه‌ای ارسال شود.',
          en: 'Flush detergent buildup from stiff joints with warm water and articulate with water-soluble lubricant; send chipped carbide cutters for factory insert replacement.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-inst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی قطعه بریده‌شده، پد گارد و کنترل عفونت', en: '9. Fragment Retention Safety & Infection Control' },
        body: {
          fa: 'فقدان پد گیرنده در کاتر دیستال باعث پرتاب شدن قطعه سیم در دهان بیمار می‌شود؛ بنابراین کاتر با پد فرسوده باید پیش از جراحی/درمان از سینی خارج شود.',
          en: 'A missing or worn elastomer hold-pad on a distal end cutter allows clipped wire fragments to launch intraorally—withdraw defective cutters immediately.',
        },
        sourceIds: ['proffit-ortho', 'cdc-infection'],
      },
      {
        id: 'ortho-inst-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. ثبت سیکل استریلیزاسیون و گزارش خرابی تیغه', en: '10. Sterilization Logs & Maintenance Tracking' },
        body: {
          fa: 'ثبت لُت اتوکلاو، پایش بیولوژیک هفتگی و ثبت ابزارهای ارسال‌شده برای تیزکاری یا تعویض کارباید مدیریت تجهیزات کلینیک را کامل می‌کند.',
          en: 'Log autoclave load indicators, weekly spore tests, and repair dispatches for chipped or dull orthodontic instruments.',
        },
        sourceIds: ['cdc-2003', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-inst-p1', text: { fa: 'چک بصری لبه کاترها از نظر لب‌پریدگی، نرمی حرکت لولا و سلامت پد لاستیکی گیرنده قطعه سیم در کاتر دیستال', en: 'Inspect cutter inserts for chips, check smooth hinge action, and verify intact silicone hold-insert on distal cutters' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-inst-s1', text: { fa: 'تفکیک کاربرد کاترها مطابق حک ظرفیت سیم روی بدنه هر ابزار (عدم استفاده از لیگاتور کاتر برای آرچ‌وایر)', en: 'Match wire gauge strictly to engraved cutter limits (never cut archwires with ligature cutters)' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'ortho-inst-s2', text: { fa: 'پاکسازی فوری با دترجنت آنزیمی با pH خنثی، شستشو، خشک‌کردن کامل و روغن‌کاری لولا با روانکار محلول در آب', en: 'Clean promptly with neutral-pH enzymatic detergent, rinse, dry completely, and lubricate hinges with steam-permeable oil' }, sourceRef: 'cdc-infection' },
      { id: 'ortho-inst-s3', text: { fa: 'چیدن پلایرهای مفصل‌دار در حالت باز در کاست/پوچ و اتوکلاو بخار دقیقاً مطابق دستورالعمل کارخانه (IFU)', en: 'Pouch box-lock pliers in open position and run validated steam sterilization strictly per manufacturer IFU' }, sourceRef: 'cdc-2003', critical: true },
    ],
    qualityControl: [
      { fa: 'تست برش تمیز روی تکه سیم آزمون برای کاترها پیش از چیدمان در سینی بالینی و تایید نرمی لولا', en: 'Verify clean test cut on cutter blades and smooth box-lock articulation prior to clinical tray staging' },
    ],
    troubleshooting: [
      { fa: 'سفت شدن لولای پلایر پس از اتوکلاو: تمیز کردن بقایای شوینده در لولا، اعمال روانکار محلول در آب مخصوص و باز و بسته کردن آرام تا روان شدن کامل', en: 'Stiff plier box-lock post-autoclave: rinse away detergent residue, apply water-soluble instrument oil, and articulate smoothly' },
    ],
    documentation: [
      { fa: 'ثبت گزارش تیغه‌های لب‌پریده، تعویض پد لاستیکی کاتر دیستال و لاگ استریلیزاسیون جهت نگهداری کیفیت کلینیک', en: 'Log chipped cutting inserts, worn distal-cutter safety pads, and sterilization batch verification' },
    ],
    safetyNotes: [
      { fa: 'کاتر لیگاتور (Pin & Ligature Cutter) را هرگز برای بریدن آرچ‌وایر استیل ضخیم یا NiTi استفاده نکنید؛ لبه‌های ظریف آن فوراً لب‌پر می‌شود.', en: 'Never cut heavy archwires with fine ligature cutters; verify each cutter’s maximum wire rating.' },
    ],
    commonMistakes: [
      { fa: 'قرار دادن پلایرهای ارتودنسی در محلول‌های کلرید سدیم یا ضدعفونی سرد خورنده، یا اتوکلاو کردن در حالت بسته که لولای آن‌ها را قفل می‌کند.', en: 'Soaking orthodontic pliers in corrosive cold-sterilization baths or autoclaving latched box-locks.' },
    ],
    sourceIds: ['proffit-ortho', 'cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ortho instruments', 'pliers', 'cutter', 'ابزار ارتودنسی'],
  }),

  buildGuide({
    id: 'ortho-materials',
    specialtyId: 'orthodontics',
    subcategoryId: 'ortho-materials',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مرجع مواد و سیم‌های ارتودنسی', en: 'Orthodontic Materials' },
    englishTerminology: 'Brackets, Archwire Alloys, Elastomerics & GIC Band Cement',
    description: {
      fa: 'مرجع متالورژی و بیومواد ارتودنسی شامل آلیاژهای آرچ‌وایر (NiTi، Cu-NiTi، TMA، استیل ضدزنگ)، براکت‌های فلزی و سرامیکی، زنجیرهای الاستومری، مینی‌اسکرو/اتچمنت و سمان RMGI آبی‌باند؛ همراه غربالگری نیکل و لاتکس.',
      en: 'Orthodontic biomaterials guide covering archwire alloys (NiTi, Cu-NiTi, TMA, Stainless Steel), metal/ceramic brackets, elastomerics, and fluoride-releasing band cements with nickel/latex allergy screening.',
    },
    summary: {
      fa: 'انتخاب آلیاژ سیم بر اساس مدول الاستیسیته، حافظه شکلی (Shape memory) و فرم‌پذیری در مراحل ردیف‌کردن اولیه، کار میانی و فینیشینگ ضمن کنترل حساسیت نیکل/لاتکس تعیین‌کننده کارایی بیومکانیکی است.',
      en: 'Matching archwire stiffness, springback, and formability to alignment, space-closure, and finishing stages optimizes tooth movement while protecting nickel- and latex-sensitive patients.',
    },
    purpose: {
      fa: 'انتخاب سریع سیم، الاستومر و سمان متناسب با مرحله درمان و غربالگری حساسیت‌های بیمار (از جمله آلرژی به نیکل و لاتکس).',
      en: 'Select stage-appropriate archwires, elastomerics, and cements while screening nickel and latex sensitivities.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Sliders',
    indications: [
      { fa: 'انتخاب آلیاژ آرچ‌وایر، الاستومرها و سمان باند متناسب با هر مرحله درمان ارتودنسی و نیاز زیستی بیمار', en: 'Selecting stage-appropriate archwire alloys, elastomerics, and band cements per clinical mechanics and biocompatibility' },
    ],
    contraindications: [
      { fa: 'به‌کارگیری براکت یا سیم حاوی نیکل در بیماران دارای حساسیت تاییدشده به نیکل، یا الاستیک لاتکسی در بیماران آلرژیک به لاتکس', en: 'Nickel-containing stainless steel/NiTi appliances in nickel-allergic patients, or latex elastics in latex allergy' },
    ],
    requiredInstruments: [
      { fa: 'رَک منظم تفکیک سایز و فرم قوس آرچ‌وایرهای گرد و مستطیلی (ماگزیلا و مندیبل)', en: 'Size- and archform-labeled maxillary/mandibular archwire organizer rack' },
      { fa: 'اسپاتول و پد اختلاط سمان باند مولر و هموستات متیو', en: 'Cement mixing pad/spatula & Mathieu forceps' },
    ],
    materials: [
      { fa: 'آرچ‌وایرهای نیکل-تیتانیوم (NiTi / Cu-NiTi)، بتا-تیتانیوم (TMA) و استیل ضدزنگ (SS)', en: 'NiTi, Cu-NiTi, Beta-Titanium (TMA) & Stainless Steel archwires' },
      { fa: 'الاستیک‌های بین‌فکی (موجود در نوع غیرلاتکس)، پاورچین و اورینگ‌ها', en: 'Interarch elastics (non-latex stock available), power chains & elastomeric ties' },
      { fa: 'سمان RMGI آبی‌رنگ مخصوص باند مولر با رهایش فلوراید', en: 'Blue fluoride-releasing RMGI molar band cement' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'جداسازی واضح قفسه‌های سیم بالا و پایین، سایزهای گرد/مستطیل و کیت الاستیک بدون لاتکس و بدون نیکل در کشوهای کلینیک', en: 'Segregate maxillary/mandibular archwire sleeves by dimension and clearly label non-latex elastomeric and nickel-free stock' },
    ],
    contentSections: [
      {
        id: 'ortho-mat-sec-overview',
        domain: 'overview',
        title: { fa: '۱. طبقه‌بندی بیومکانیکی مواد و آلیاژهای ارتودنسی', en: '1. Biomechanical Classification of Orthodontic Materials' },
        body: {
          fa: 'شناخت دقیق رفتار کشسانی، اصطکاک، فرم‌پذیری و سازگاری زیستی آلیاژهای سیم (NiTi، TMA، استیل)، براکت‌ها، الاستومرها و سمان‌های باند امکان اعمال نیروهای کنترل‌شده با کمترین عارضه را فراهم می‌کند.',
          en: 'Matching stiffness, friction, formability, and biocompatibility across wire alloys, brackets, elastomerics, and RMGI band cements allows predictable physiological tooth movement.',
        },
        sourceIds: ['phillips-materials', 'proffit-ortho'],
      },
      {
        id: 'ortho-mat-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مقایسه کاربردی آلیاژهای آرچ‌وایر و سمان باند', en: '2. Clinical Indications Across Archwire Alloys & Band Cements' },
        body: {
          fa: 'هر آلیاژ برای مرحله خاصی از درمان ثابت طراحی شده است و انتخاب سمان فلورایدآزادکن در باند مولرها خطر پوسیدگی زیر بند را کاهش می‌دهد.',
          en: 'Each wire alloy serves a dedicated phase of fixed mechanics while fluoride-releasing RMGI band cement protects covered molar enamel.',
        },
        bullets: [
          { fa: 'NiTi و Cu-NiTi (سوپرالاستیک/فعال‌شونده حرارتی): مدول الاستیسیته پایین و فنریت بسیار بالا؛ ایده آل برای ردیف‌کردن اولیه (Leveling & Aligning) با نیروی سبک مداوم؛ غیرقابل لحیم‌کاری یا خم تیز.', en: 'NiTi / Cu-NiTi: Very high springback, low stiffness, and light continuous forces for initial alignment; not readily formable.' },
          { fa: 'TMA (بتا-تیتانیوم): انعطاف‌پذیری میانی، فاقد نیکل، قابلیت خم کردن لوپ (Closing loops) و اعمال گشتاور فینیشینگ بدون شکنندگی.', en: 'TMA (Beta-Ti): Intermediate stiffness, nickel-free, excellent formability for closing loops and finishing bends.' },
          { fa: 'استیل ضدزنگ (Stainless Steel): بالاترین سفتی و حداقل اصطکاک لغزشی (Sliding mechanics)؛ مناسب بستن فضا و تثبیت فرم قوس (حاوی نیکل در گریدهای معمول).', en: 'Stainless Steel: High stiffness and low sliding friction for space closure and arch stabilization (typically contains nickel).' },
        ],
        sourceIds: ['phillips-materials', 'proffit-ortho'],
      },
      {
        id: 'ortho-mat-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌های آلرژیک (نیکل و لاتکس) و محدودیت بازاستفاده', en: '3. Allergy Contraindications (Nickel/Latex) & Elastomeric Degradation' },
        body: {
          fa: 'حساسیت تماسی به نیکل (موجود در سیم‌های NiTi و استیل معمولی) و آلرژی به لاتکس در کش‌های بین‌فکی از موانع مهم مصرف معمول‌اند؛ همچنین اتوکلاو کردن الاستومرها باعث تخریب حافظه کشسانی می‌شود.',
          en: 'Confirmed nickel hypersensitivity precludes conventional SS/NiTi alloys, latex allergy requires synthetic elastics, and heat-autoclaving ruins elastomeric modules.',
        },
        sourceIds: ['proffit-ortho', 'cdc-infection'],
      },
      {
        id: 'ortho-mat-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. سازماندهی رک سیم، پد سمان و انبارش دور از گرما', en: '4. Wire Organizer, Cement Slab & Environmental Storage' },
        body: {
          fa: 'نگهداری پاورچین‌ها و الاستیک‌ها در ظروف درپوش‌دار دور از نور UV/حرارت چراغ یونیت و تطبیق تاریخ انقضای سمان RMGI عملکرد مکانیکی یکنواخت را تضمین می‌کند.',
          en: 'Store power chains and elastomerics sealed away from operatory heat and UV light, and inspect RMGI cement shelf dates before dispensing.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-mat-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. جریان انتخاب، تطبیق قوس و مدیریت الاستومر و سمان', en: '5. Archform Matching, Single-Patient Elastomerics & Cementation' },
        body: {
          fa: 'بررسی فرم قوس بالا/پایین پیش از باز کردن پک سیم، انتخاب جایگزین بدون نیکل/لاتکس در صورت آلرژی، استفاده تک‌بیماری از اورینگ و پاکسازی دقیق فلش سمان باند مولر مراحل کلیدی هستند.',
          en: 'Confirm maxillary/mandibular archform and gauge before opening wire sleeves, substitute nickel-/latex-free stock when indicated, dispense elastomerics single-patient, and trim RMGI band flash cleanly.',
        },
        sourceIds: ['proffit-ortho', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-mat-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت پاکسازی فلش سمان باند و فرم سیم', en: '6. Band Cement Flash Removal & Archwire Quality Control' },
        body: {
          fa: 'اطمینان از حذف کامل اضافات سمان RMGI آبی از حاشیه اکلوزال و لثه‌ای بند مولر و چک نکردن تغییر رنگ یا افت کشسانی در الاستومر پیش‌نیاز کنترل کیفی است.',
          en: 'Confirm complete blue RMGI cement flash removal around molar band margins and verify active elasticity without snapping in dispensed ties.',
        },
        sourceIds: ['proffit-ortho'],
      },
      {
        id: 'ortho-mat-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول در انتخاب و نگهداری مواد ارتودنسی', en: '7. Common Orthodontic Material Handling Errors' },
        body: {
          fa: 'اتوکلاو کردن الاستیک/پاورچین (از بین رفتن الاستیسیته)، جابه‌جایی سیم فک بالا به جای پایین یا باقی ماندن فلش سمان زیر لثه خطاهای رایج‌اند.',
          en: 'Heat-sterilizing elastomerics, swapping maxillary/mandibular archforms, or leaving subgingival band cement flash behind.',
        },
        sourceIds: ['proffit-ortho', 'cdc-infection'],
      },
      {
        id: 'ortho-mat-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی پاره شدن کش و شل شدن بند مولر', en: '8. Troubleshooting Snapping Elastics & Loose Molar Bands' },
        body: {
          fa: 'پاره شدن زودرس کش‌ها یا افت سریع نیرو معمولاً به تاریخ انقضا/قرارگیری در معرض نور و گرما برمی‌گردد؛ در بند لق نیز کل سمان قدیمی تمیز و بند با باند RMGI تازه در محیط خشک سمان می‌شود.',
          en: 'Check shelf life and heat/UV storage if elastics snap early; for loose bands, ultrasonically clean internal cement completely and re-cement in a dry field with fresh RMGI.',
        },
        sourceIds: ['phillips-materials', 'proffit-ortho'],
      },
      {
        id: 'ortho-mat-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی حساسیت‌زایی فلزات و پرهیز از الاستیک لاتکس در آلرژی', en: '9. Nickel/Latex Hypersensitivity & SDS Safety' },
        body: {
          fa: 'در بیماران دارای حساسیت تاییدشده به نیکل، از براکت سرامیکی/تیتانیومی و سیم‌های فاقد نیکل (مانند TMA یا روکش‌دار فاقد نیکل طبق IFU) استفاده شده و الاستیک‌های غیرلاتکس جایگزین می‌شوند.',
          en: 'Screen strictly for nickel hypersensitivity (choosing ceramic/titanium brackets and TMA/nickel-free wires per IFU) and use non-latex elastics in latex-allergic patients.',
        },
        sourceIds: ['proffit-ortho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'ortho-mat-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی آلیاژ سیم، سمان و هشدارهای آلرژی', en: '10. Charting Wire Alloys, Cement & Allergy Alerts' },
        body: {
          fa: 'ثبت دقیق آلیاژ/ابعاد سیم، شماره لُت در صورت نیاز کلینیک، سمان باند مولر و برچسب هشدار نیکل/لاتکس روی پرونده الزامی است.',
          en: 'Log exact archwire alloy/dimension, band cement used, and prominent nickel-free / latex-free chart alerts.',
        },
        sourceIds: ['proffit-ortho', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'ortho-mat-p1', text: { fa: 'غربالگری حساسیت به نیکل (در براکت/سیم استیل و NiTi) و حساسیت به لاتکس (در الاستیک‌های بین‌فکی) در پرونده بیمار', en: 'Screen patient chart for nickel allergy (wire/bracket selection) and latex allergy (non-latex elastics)' }, sourceRef: 'proffit-ortho', critical: true },
    ],
    procedureChecklist: [
      { id: 'ortho-mat-s1', text: { fa: 'تایید فرم قوس (Archform) بالا و پایین و ابعاد سیم متناسب با مرحله درمان پیش از باز کردن بسته سیم جدید', en: 'Confirm maxillary/mandibular archform and wire dimension before opening sealed archwire sleeve' }, sourceRef: 'proffit-ortho' },
      { id: 'ortho-mat-s2', text: { fa: 'استفاده از الاستیک و پاورچین تک‌بیماری (یک‌بارمصرف) و نگهداری در بسته‌بندی درپوش‌دار دور از نور/گرما', en: 'Use single-patient elastomeric chains/ties and store stock away from heat/UV light' }, sourceRef: 'cdc-infection' },
      { id: 'ortho-mat-s3', text: { fa: 'آماده‌سازی و اعمال سمان RMGI آبی‌رنگ داخل بند مولر مطابق IFU و پاکسازی فوری تمام اضافات لثه‌ای/اکلوزال', en: 'Prepare blue fluoride-releasing RMGI band cement per IFU and clear all gingival/occlusal flash promptly' }, materialRef: 'mat-rmgi', sourceRef: 'manufacturer-ifu-unverified', critical: true },
    ],
    qualityControl: [
      { fa: 'اطمینان از حذف کامل اضافات سمان RMGI اطراف مارجین بند مولر پس از لایت کیور/ست شدن برای پیشگیری از التهاب لثه و دکلسیفیکاسیون', en: 'Inspect molar band margins to ensure complete removal of excess RMGI cement flash' },
    ],
    troubleshooting: [
      { fa: 'افت سریع نیروی پاورچین یا پاره شدن الاستیک‌ها: بررسی تاریخ تولید و دوری بسته‌ها از نور مستقیم آفتاب/چراغ یونیت و جایگزینی با لات تازه', en: 'Premature elastomeric force decay or snapping: check manufacture date/UV heat exposure and replace from fresh sealed lot' },
    ],
    documentation: [
      { fa: 'ثبت آلیاژ/ابعاد سیم و نوع سمان یا الاستومر غیرلاتکس استفاده‌شده در پروفایل درمان ارتودنسی', en: 'Log exact archwire alloy/dimension, band cement used, and latex-free/nickel-free alerts in patient record' },
    ],
    safetyNotes: [
      { fa: 'در بیماران حساس به نیکل، از براکت‌های تیتانیوم/سرامیک و سیم‌های فاقد نیکل (مثل TMA) و در آلرژی لاتکس از الاستیک سنتتیک استفاده کنید.', en: 'Screen for nickel and latex hypersensitivity and substitute TMA/ceramic/titanium options and non-latex elastics when indicated.' },
    ],
    commonMistakes: [
      { fa: 'اتوکلاو کردن الاستیک‌ها یا پاورچین که خاصیت کشسانی آن‌ها را از بین می‌برد.', en: 'Heat-sterilizing elastomeric modules or power chains, degrading elastic memory.' },
    ],
    sourceIds: ['proffit-ortho', 'phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ortho materials', 'niti', 'tma', 'elastomerics', 'مواد ارتودنسی'],
  }),
];
