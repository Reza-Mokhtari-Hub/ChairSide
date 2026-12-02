import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const RESTORATIVE_GUIDES_PART3: ClinicalGuide[] = [
  // 9. Finishing, Polishing, Occlusal Adjustment & Longitudinal Repair Criteria (Procedure Guide)
  buildGuide({
    id: 'rest-finishing-polishing',
    specialtyId: 'restorative',
    subcategoryId: 'rest-finishing-polishing',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پرداخت، پالیش نهایی، تنظیم اکلوژن و پایش طولی ترمیم',
      en: 'Finishing, Polishing, Occlusal Equilibration & Longevity Surveillance',
    },
    englishTerminology: 'Contouring, Occlusal Adjustment, High-Gloss Polish & Failure Triage',
    summary: {
      fa: 'پروتکل علمی کانتورینگ آناتومیک، حذف لایه مهار اکسیژن زیر گلیسیرین، تنظیم دقیق اکلوژن در MI و حرکات طرفی با هشدار اثر ماسکه‌کننده بی‌حسی، توالی نزولی ابزارهای پرداخت بدون ایجاد پله یا حرارت، و ارزیابی طولی ترمیم در برابر شکستگی، لکه و پوسیدگی ثانویه (هیکل ۲۰۱۳).',
      en: 'Evidence-based sequence covering anatomical contouring, glycerin-shielded final cure, static/dynamic occlusal equilibration with anesthesia masking awareness, progressive grit polishing preventing root ditching and thermal pulp trauma, and longitudinal repair/refurbishment triage (Hickel 2013).',
    },
    description: {
      fa: 'توالی مرحله‌به‌مرحله کانتورینگ، حذف فلاش مارجینال، هم‌ترازی تماس اکلوزال و پالیش نزولی سایندگی جهت کاهش تجمع بیوفیلم و سایش مقابل، همراه با معیارهای نگهداری طولی ترمیم.',
      en: 'Stepwise anatomical finishing, flash removal, occlusal adjustment, and progressive abrasive polishing to minimize plaque biofilm retention and opposing wear, paired with longitudinal failure management.',
    },
    purpose: {
      fa: 'دستیابی به سطح صاف مقاوم به رنگ‌گیری و تجمع پلاک، مارجین هم‌سطح فاقد گیر سوند و اکلوژن متعادل بدون نقاط پیش‌تماس یا آسیب حرارتی به پالپ.',
      en: 'Achieve a plaque-resistant high-gloss surface, flush explorer-imperceptible margins, and balanced centric/excursive occlusion without thermal trauma or enamel/cementum ditching.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Layers',
    indications: [
      {
        fa: 'تمامی ترمیم‌های مستقیم کامپوزیت (و پالیش تکمیلی ترمیم‌های قدیمی طی نوسازی/Refurbishment) نیازمند اصلاح کانتور، اکلوژن یا درخشندگی سطحی.',
        en: 'All newly placed direct resin composite restorations plus existing restorations undergoing conservative refurbishment or marginal repolishing.',
      },
    ],
    contraindications: [
      {
        fa: 'پرداخت خشک با سرعت بالا یا شروع با دیسک زبر روی کامپوزیت دارای لایه مهار اکسیژن کیورنشده (ابتدا شستشو/کیور تکمیلی زیر ژل گلیسیرین انجام شود).',
        en: 'Never polish resin bearing an uncured oxygen-inhibited surface layer directly (clean or cure through glycerin first) and never dry-cut at high speed without cooling.',
      },
      {
        fa: 'تراش و پرداخت تهاجمی گلاس آینومر کانونشنال با توربین در همان جلسه پیش از تکمیل بلوغ واکنش اسید-باز.',
        en: 'Avoid aggressive high-speed rotary finishing of conventional glass ionomer in the placement visit before acid-base matrix maturation.',
      },
    ],
    patientFactors: [
      {
        fa: 'اثر ماسکه‌کننده بی‌حسی موضعی: بیمار تا زمان برگشت حس طبیعی ممکن است بلندی تماس اکلوزالی را حس نکند؛ تنظیم عینی با کاغذ کاربنی نازک و توصیه بازبینی الزامی است.',
        en: 'Local anesthesia masks patient awareness of high occlusal spots; rely objectively on thin articulating paper/shimstock and advise prompt return if the bite feels high later.',
      },
      {
        fa: 'ارزیابی عادات پارافانکشنال (براکسیزم)، رژیم رنگ‌زا و بهداشت دهان جهت تعیین نایت‌گارد یا برنامه پالیش دوره‌ای.',
        en: 'Assess bruxism/parafunction, staining habits, and oral hygiene to guide occlusal guidance checks and maintenance intervals.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'فرزهای کارباید چندپر (۱۲ و ۳۰ پر)، فرزهای الماسی ریز زرد/سفید و تیغه جراحی شماره ۱۲ برای فلاش‌های زیرلثه‌ای/پروگزیمال',
        en: '12- and 30-fluted carbide finishing burs, fine/extra-fine yellow/white diamonds, and #12 scalpel blade for flash removal',
      },
      {
        fa: 'آنگل کم‌سرعت، ماندریل دیسک‌ها، پنس کاغذ کاربنی و سوند تیز',
        en: 'Slow-speed contra-angle handpiece, disc mandrel, articulating paper forceps, and sharp explorer',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-composite-instrument'],
    materials: [
      {
        fa: 'ژل گلیسیرین، دیسک‌های ساینده درجه‌بندی‌شده (زبر تا بسیار نرم)، نوار پرداخت پروگزیمال، پوینت/چرخ سیلیکونی و خمیر پالیش الماس/آلومینا',
        en: 'Glycerin gel, graded abrasive discs (coarse to superfine), interproximal finishing strips, silicone/spiral polishers, and diamond/alumina polishing paste',
      },
      {
        fa: 'کاغذ کاربنی نازک دو رنگ (آبی/قرمز) و فویل شیم‌استاک (Shimstock) اکلوزالی',
        en: 'Thin dual-color articulating paper and occlusal shimstock foil',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'چیدمان ابزارهای ساینده دقیقاً به ترتیب نزولی زبری (Coarse -> Medium -> Fine -> Superfine) و تایید جریان خنک‌کننده/سرعت پایین آنگل.',
        en: 'Stage finishing abrasives sequentially from coarse to superfine on the tray and verify coolant spray/controlled slow-speed torque.',
      },
    ],
    contentSections: [
      {
        id: 'rest-finishing-polishing-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهمیت زبری سطح، لایه مهار اکسیژن و آناتومی بازتاب نور', en: '1. Surface Smoothness Biology, Oxygen Inhibition & Micro-Anatomy' },
        body: {
          fa: 'سطح ناصاف کامپوزیت تجمع بیوفیلم پلاک، تغییر رنگ خارجی و سایش دندان مقابل را تشدید می‌کند و بافت لثه مجاور را تحریک می‌نماید. علاوه بر درخشندگی، حفظ آناتومی اولیه (برآمدگی لبی، شیارهای اکلوزال)، ثانویه (لبه فرعی و شیارهای رشد) و ثالثیه (تکسچر سطحی) در قدامی و خلفی جلوه طبیعی و توزیع نیروی صحیح می‌سازد. همچنین سطح کامپوزیت در تماس با اکسیژن هوا دارای لایه نازک پلیمریزه‌نشده (Oxygen-Inhibited Layer) است که در سطوح آزاد بدون ماتریکس بهتر است زیر ژل گلیسیرین کیور تکمیلی شود.',
          en: 'Rough composite surfaces accelerate plaque biofilm retention, extrinsic staining, gingival inflammation, and opposing enamel wear. True finishing balances smooth luster with primary contour, secondary developmental grooves, and tertiary surface micro-texture rather than flattening anatomy. On unbanded free surfaces, curing through water-soluble glycerin gel eliminates the soft oxygen-inhibited surface layer prior to polishing.',
        },
        clinicalNote: {
          fa: 'حذف لایه مهار اکسیژن زیر ژل گلیسیرین سطحی سخت‌تر و مقاوم‌تر به لکه ایجاد کرده و از کثیف شدن دیسک‌ها با رزین نرم جلوگیری می‌کند.',
          en: 'Final light-curing through glycerin gel produces a harder, stain-resistant outer polymer skin without smearing uncured resin onto polishing discs.',
        },
        sourceIds: ['sturdevant-operative', 'phillips-materials', 'summitt-operative'],
      },
      {
        id: 'rest-finishing-polishing-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب ابزارهای پرداخت و نوسازی سطحی (Refurbishment)', en: '2. Armamentarium Selection & Conservative Refurbishment' },
        body: {
          fa: 'هر سطح دندان (اکلوزال، باکال/قدامی، پروگزیمال زیر کانتکت) نیازمند شکل هندسی متفاوتی از ابزار ساینده است.',
          en: 'Occlusal grooves, smooth facial surfaces, and sub-contact proximal embrasures each demand distinct finishing tool geometries.',
        },
        bullets: [
          {
            fa: 'کانتورینگ اولیه: فرزهای کارباید ۱۲-پر برای برش تمیز کامپوزیت نزدیک لبه بدون خط انداختن شدید مینا؛ فرزهای الماسی زرد/سفید (با آب‌پاشی) برای فرم‌دهی ظریف انحنای اکلوزال.',
            en: 'Gross contouring: 12-fluted carbide finishing burs trim excess cleanly without gouging enamel; fine yellow/white diamonds (with water spray) refine occlusal planes.',
          },
          {
            fa: 'فلاش مارجینال و پروگزیمال: تیغه جراحی شماره ۱۲ (حرکت برشی کنترل‌شده در زاویه بسته) برای فلاش باکس و طوق؛ نوارهای ساینده بسیار نازک زیر نقطه تماس بدون عبور از خود کانتکت.',
            en: 'Interproximal/gingival flash: #12 scalpel blade shaves thin adhesive/resin flash safely; narrow abrasive strips smooth cervical margins beneath—without flattening—the proximal contact.',
          },
          {
            fa: 'پالیش نهایی و Refurbishment (هیکل ۲۰۱۳): چرخ‌های مارپیچی سیلیکونی، دیسک‌های نرم و خمیر اکسید آلومینیوم/الماس؛ همچنین قابل کاربرد در نوسازی دوره‌ای لبه‌های رنگ‌گرفته ترمیم‌های قدیمی.',
            en: 'High-gloss polish & refurbishment (Hickel 2013): multi-step silicone spiral wheels, superfine discs, and diamond/alumina paste; equally effective for conservative margin refurbishment.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair', 'phillips-materials'],
      },
      {
        id: 'rest-finishing-polishing-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها و زمان‌هایی که پالیش به تنهایی کافی نیست', en: '3. Limitations & When Refinishing Is Insufficient' },
        body: {
          fa: 'پرداخت و پالیش نقص‌های عمقی نظیر کانتکت باز، حباب زیرسطحی، پوسیدگی عودکننده یا جداشدگی گسترده حاشیه را درمان نمی‌کند.',
          en: 'Polishing cannot rescue open contacts, deep subsurface voids, active recurrent caries, or extensive interfacial debonding.',
        },
        bullets: [
          {
            fa: 'پرهیز از فرزهای توربینی تهاجمی در طوق دندان روی سمنتوم و عاج ریشه (ریسک سریع گودی‌افتادگی / Ditching در ریشه).',
            en: 'Avoid high-speed burs along exposed cervical cementum or root dentin due to rapid root ditching.',
          },
          {
            fa: 'در صورت مشاهده شکاف باز عمیق یا پوسیدگی حاشیه‌ای فعال، ترمیم نیازمند تعمیر موضعی یا تعویض بر اساس معیارهای Hickel است، نه صرفاً پالیش سطحی.',
            en: 'Open deep crevices or active secondary caries require localized repair or replacement per Hickel criteria rather than superficial buffing.',
          },
        ],
        sourceIds: ['hickel-2013-repair', 'sturdevant-operative'],
      },
      {
        id: 'rest-finishing-polishing-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی اکلوژن، وضعیت بی‌حسی و پایش طولی ترمیم', en: '4. Patient Occlusion Check, Anesthesia Masking & Recall Triage' },
        body: {
          fa: 'تنظیم دقیق تماس اکلوزال یکی از مهم‌ترین عوامل پیشگیری از درد بعد از کار و شکستگی لبه ترمیم است، به‌خصوص که بی‌حسی موضعی درک فشار بیمار را کاهش می‌دهد.',
          en: 'Accurate occlusal equilibration prevents postoperative biting tenderness and marginal chipping, especially since local anesthesia masks subjective premature contact sensation.',
        },
        bullets: [
          {
            fa: 'مقایسه تماس‌های پس از ترمیم با نقشه تماس‌های پیش‌ازعمل و آزمایش با شیم‌استاک روی دندان‌های مجاور تا ترمیم مانع نشستن دندان‌های هم‌ردیف نشود.',
            en: 'Compare post-op contacts against pre-op occlusal map and verify shimstock still holds on adjacent natural teeth.',
          },
          {
            fa: 'پایش طولی در معاینات دوره‌ای از نظر شکستگی لبه (Chipping)، رنگ‌گیری حاشیه‌ای، پوسیدگی ثانویه، سایش و جداشدگی (Hickel 2013).',
            en: 'Monitor longitudinally at recalls for marginal chipping, staining, secondary caries, wear, and retention loss (Hickel 2013).',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair'],
      },
      {
        id: 'rest-finishing-polishing-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی دیسک‌ها، پاشش آب و جهت حرکت ساینده', en: '5. Sequential Grits, Coolant & Unidirectional Disc Mechanics' },
        body: {
          fa: 'چیدمان پلکانی مراحل از زبر تا بسیار نرم و رعایت جهت چرخش از کامپوزیت به سمت مینا، از خردشدن لبه رزین و ایجاد خط سفید جلوگیری می‌کند.',
          en: 'Sequential grit progression and sweeping discs from composite toward enamel prevent margin micro-fracture and white-line formation.',
        },
        bullets: [
          {
            fa: 'شستن ذرات زبر ساینده میان هر دو مرحله تغییر دیسک یا پوینت تا دانه‌های زبر جا مانده روی دندان، مرحله نرم بعدی را خط نیندازند.',
            en: 'Rinse tooth surfaces between grit steps so loose coarse abrasive particles do not scratch the surface during fine polishing.',
          },
          {
            fa: 'استفاده از فشار متناوب سبک و پاشش آب یا سرعت پایین آنگل طبق IFU برای جلوگیری از گرم شدن پالپ.',
            en: 'Apply light intermittent strokes with water coolant or controlled slow-speed RPM per IFU to avoid thermal pulpal injury.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-finishing-polishing-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی کانتورینگ، حذف فلاش، تنظیم اکلوژن و پالیش آینه‌ای', en: '6. Contouring, Flash Trimming, Occlusal Adjustment & Gloss Polish' },
        body: {
          fa: 'رعایت ترتیب منطقی (کیور گلیسیرین ← حذف فلاش ← کانتورینگ اولیه/ثانویه ← خشک کردن و تنظیم اکلوژن MI و طرفی ← پالیش پلکانی) مانع از دست رفتن درخشندگی در مرحله تنظیم اکلوژن می‌شود.',
          en: 'Executing glycerin air-block cure, gross flash trimming, primary/secondary shaping, occlusal equilibration (MI and excursions), and final progressive polishing prevents having to re-polish after bite adjustments.',
        },
        bullets: [
          {
            fa: 'گام ۱: پوشش سطح آزاد با ژل گلیسیرین، لایت‌کیور تکمیلی و شستشو، سپس حذف فلاش مارجینال با فرز کارباید ۱۲-پر یا تیغه ۱۲.',
            en: 'Step 1: Final cure through glycerin gel, rinse, and trim marginal resin flash with 12-fluted carbide or #12 blade.',
          },
          {
            fa: 'گام ۲: شکل‌دهی پروفیل لبی و خطوط زاویه (در قدامی) یا شیارهای آناتومیک (در خلفی) و حرکت دیسک‌ها به سمت مینا؛ در پروگزیمال نوار ظریف را با خم S زیر کانتکت بکشید.',
            en: 'Step 2: Refine labial line angles or occlusal grooves sweeping discs composite-to-enamel; thread narrow strips S-wise beneath proximal contacts.',
          },
          {
            fa: 'گام ۳: پس از برداشت رابردم، خشک کردن دندان‌ها، تست حداکثر درهم‌رفتگی (MI) با کاغذ آبی و حرکات طرفی/پروتروزیو با کاغذ قرمز و حذف نقاط پیش‌تماس روی ترمیم.',
            en: 'Step 3: After dam removal, dry occlusal tables, mark MI with blue articulating paper and excursions with red paper, and eliminate prematurities.',
          },
          {
            fa: 'گام ۴: اجرای توالی کامل رابرهای سیلیکونی/مارپیچی (از مدیوم تا اکسترافاین + خمیر الماس در صورت نیاز) و شستشو با فشار ملایم.',
            en: 'Step 4: Complete full silicone spiral/polisher progression (plus diamond paste if indicated) without skipping intermediate grits.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative', 'phillips-materials'],
      },
      {
        id: 'rest-finishing-polishing-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت صافی سطح، مارجین و اکلوژن', en: '7. Surface Luster, Margin & Occlusion Quality Control' },
        body: {
          fa: 'معاینه با سوند تیز، خشک کردن سطح برای دیدن جلای آینه‌ای و تایید تقارن بازتاب نور و تماس شیم‌استاک معیارهای عینی ترخیص بیمار هستند.',
          en: 'Sharp explorer probing, dry-field luster inspection, symmetric light-reflection line angles, and shimstock occlusal verification constitute objective clearance checks.',
        },
        bullets: [
          {
            fa: 'سطح خشک‌شده دارای درخشندگی یکنواخت بدون خراش عمیق و نوک سوند بدون گیر از روی لبه ترمیم به دندان و برعکس عبور می‌کند.',
            en: 'Dried surface exhibits uniform mirror luster without deep scratches, and explorer glides smoothly across the tooth-composite interface.',
          },
          {
            fa: 'تماس‌های MI متقارن با دندان‌های مجاور و بدون تداخل کارگر، غیرکارگر یا پروتروزیو در حرکات لترال/قدامی.',
            en: 'Centric stops match neighboring teeth evenly without working, balancing, or protrusive interferences.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-finishing-polishing-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع پرداخت و پالیش', en: '8. Common Finishing & Polishing Errors' },
        body: {
          fa: 'تراش خشک پرفشار، پریدن از مراحل میانی ساینده و برداشتن نقطه تماس پروگزیمال با نوار ساینده، سه خطای کلاسیک این مرحله هستند.',
          en: 'Dry high-pressure polishing, skipping intermediate grits, and stripping proximal contacts with wide finishing strips are classic finishing errors.',
        },
        bullets: [
          {
            fa: 'پالیش خشک طولانی و پرفشار که حرارت بالا به پالپ منتقل کرده و ترک‌های ریز سطحی (Micro-crazing) و لکه‌گیری زودرس ایجاد می‌کند.',
            en: 'High-pressure dry polishing overheats the pulp and causes surface resin crazing and rapid staining.',
          },
          {
            fa: 'پریدن از مرحله فاین یا مدیوم، یا عبور نوار ساینده مستقیم از روی نقطه تماس که کانتکت محکم را باز می‌کند.',
            en: 'Skipping intermediate abrasive grits or sawing strips directly across the contact area (opening the tight contact).',
          },
          {
            fa: 'تخت کردن برآمدگی لبی و محو کردن خطوط زاویه در قدامی با دیسک‌های زبر.',
            en: 'Flattening anterior labial anatomy and erasing reflection line angles with aggressive coarse discs.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-finishing-polishing-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی خط سفید حاشیه، گودی ریشه و ترمیم معیوب در پیگیری', en: '9. Troubleshooting White Lines, Root Ditching & Recall Defects' },
        body: {
          fa: 'خط سفید حاشیه‌ای پس از پرداخت یا نقص‌های موضعی مشاهده‌شده در ویزیت پیگیری، قابل مدیریت کم‌تهاجمی بر اساس چارچوب Hickel هستند.',
          en: 'Immediate post-polish white lines and focal recall defects can be managed conservatively using Hickel criteria.',
        },
        bullets: [
          {
            fa: 'خط سفید حاشیه‌ای (White line) بلافاصله پس از دیسک زدن: ناشی از شکست منشور مینا یا فشار کششی؛ پرداخت بسیار ملایم با فرز کارباید ۳۰-پر/دیسک نرم در جهت کامپوزیت به مینا، اچ انتخابی میکرو-شکاف و سیل با رزین بدون فیلر یا فلو.',
            en: 'Post-polish white line: gently smooth margin with 30-fluted bur/fine disc sweeping composite-to-enamel, selectively re-etch micro-gap, and seal with unfilled resin.',
          },
          {
            fa: 'نقایص طولی در پیگیری (Hickel 2013): تغییر رنگ سطحی یا پله کوچک ← Refurbishment/پالیش مجدد؛ شکستگی موضعی لبه یا پوسیدگی نقطه‌ای ← تعمیر موضعی (Repair) با زبرسازی، سیلان و ادهزیو؛ شکستگی گسترده/لقی ← تعویض.',
            en: 'Recall defects (Hickel 2013): superficial staining/small overhang -> polish/refurbish; focal marginal chip/caries -> localized repair (roughen + silane + adhesive); widespread failure -> replace.',
          },
        ],
        sourceIds: ['hickel-2013-repair', 'sturdevant-operative'],
      },
      {
        id: 'rest-finishing-polishing-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی حرارتی پالپ، محافظت چشم و کنترل آئروسل گرد کامپوزیت', en: '10. Thermal Safety, Eye Shields & Composite Dust Control' },
        body: {
          fa: 'پرداخت کامپوزیت گرد بسیار ریز (نانوذرات رزین/سیلیکا) و حرارت اصطکاکی تولید می‌کند؛ بنابراین ساکشن پرقدرت و عینک محافظ الزامی است.',
          en: 'Finishing resin composite generates fine airborne particulates and frictional heat, demanding HVE capture, water cooling, and protective eyewear.',
        },
        bullets: [
          {
            fa: 'استفاده از فشار سبک متناوب همراه خنک‌کاری آبی در فرزها/دیسک‌ها برای جلوگیری از آسیب حرارتی پالپ.',
            en: 'Use intermittent light pressure and water cooling to prevent pulpal thermal injury.',
          },
          {
            fa: 'ماسک استاندارد، عینک محافظ بیمار/تیم و ساکشن پرقدرت نزدیک جهت به حداقل رساندن استنشاق ذرات کامپوزیت و تکه‌های جداشده دیسک.',
            en: 'Wear proper respiratory/eye protection and position HVE close to capture resin dust and abrasive debris.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-finishing-polishing-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی تنظیم اکلوژن و توصیه پیگیری به بیمار', en: '11. Documenting Occlusal Equilibration & Post-Anesthesia Advice' },
        body: {
          fa: 'ثبت تایید اکلوژن در وضعیت MI و حرکات طرفی، عبور آزاد نخ دندان و آگاه‌سازی بیمار درباره برگشت حس بی‌حسی برای جلوگیری از ترومای اکلوزالی ضروری است.',
          en: 'Charting static/excursive occlusal balance, clean flossing, and anesthesia wear-off return instructions completes quality documentation.',
        },
        bullets: [
          {
            fa: 'ثبت تکمیل پرداخت/پالیش چندمرحله‌ای، تنظیم اکلوژن MI و طرفی، نبود فلاش در مارجین و راهنمایی بیمار جهت مراجعه در صورت احساس بلندی پس از رفع بی‌حسی.',
            en: 'Record multi-step polishing, MI/excursive equilibration, flush margins, and patient advice to report high bite post-anesthesia.',
          },
        ],
        sourceIds: ['sturdevant-operative', 'hickel-2013-repair'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-fp-sec-1',
        title: { fa: 'بخش ۱: کیور گلیسیرین، فلاش اولیه و اکلوژن‌پایش', en: 'Section 1: Glycerin Cure, Initial Flash & Anesthesia Awareness' },
        items: [
          {
            id: 'rest-fp-p1',
            text: {
              fa: 'لایت‌کیور تکمیلی سطوح آزاد زیر ژل گلیسیرین و حذف فلاش مارجینال با فرز ۱۲-پر یا تیغه ۱۲ پیش از برداشت رابردم',
              en: 'Final-cure free surfaces under glycerin gel and shave accessible marginal flash with 12-fluted bur or #12 blade',
            },
          },
          {
            id: 'rest-fp-p2',
            text: {
              fa: 'چیدن توالی ابزار ساینده (زبر تا بسیار نرم) و خشک کردن سطح دندان پیش از ثبت نقاط کاغذ کاربنی',
              en: 'Stage abrasives sequentially (coarse to superfine) and dry occlusal tables before articulating paper marking',
            },
          },
        ],
      },
      {
        id: 'rest-fp-sec-2',
        title: { fa: 'بخش ۲: کانتورینگ آناتومیک و حفاظت از حرارت/سمنتوم', en: 'Section 2: Anatomical Contouring & Thermal/Cementum Protection' },
        items: [
          {
            id: 'rest-fp-s1',
            text: {
              fa: 'تنظیم آناتومی اولیه/ثانویه با فشار سبک و خنک‌کاری آبی؛ حرکت دیسک از کامپوزیت به سمت مینا بدون گودی‌انداختن ریشه',
              en: 'Refine anatomy with light intermittent strokes and coolant; sweep discs composite-to-enamel without root ditching',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-fp-sec-3',
        title: { fa: 'بخش ۳: تنظیم اکلوژن (MI/طرفی) و پالیش نزولی', en: 'Section 3: Occlusal Equilibration & Progressive Polishing' },
        items: [
          {
            id: 'rest-fp-s2',
            text: {
              fa: 'چک تماس مرکزی (MI) و حرکات طرفی/قدامی با کاغذ کاربنی دو رنگ و شیم‌استاک و حذف نقاط پیش‌تماس',
              en: 'Equilibrate MI and lateral/protrusive contacts with dual-color articulating paper and shimstock',
            },
            critical: true,
          },
          {
            id: 'rest-fp-s3',
            text: {
              fa: 'پرداخت زیر کانتکت با نوار ظریف (بدون ساییدن کانتکت) و عبور از تمام درجات رابر سیلیکونی/خمیر بدون حذف مرحله میانی',
              en: 'Finish cervical embrasure gently below contact and progress through all silicone/diamond polish steps without skipping grits',
            },
          },
        ],
      },
      {
        id: 'rest-fp-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفیت نهایی، ایمنی و مستندسازی', en: 'Section 4: Final QC, Safety & Post-Op Documentation' },
        items: [
          {
            id: 'rest-fp-qc1',
            text: {
              fa: 'تایید سطح آینه‌ای بدون گیر سوند، عبور آزاد نخ دندان، توصیه چک پس از رفع بی‌حسی و ثبت پرونده',
              en: 'Verify high-gloss explorer-smooth margins, clean floss pass, post-anesthesia bite advice, and chart record',
            },
            critical: true,
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-fp-p1',
        text: {
          fa: 'لایت‌کیور نهایی زیر ژل گلیسیرین و حذف فلاش مارجینال با فرز ۱۲-پر یا تیغه ۱۲',
          en: 'Final-cure through glycerin gel and remove accessible marginal flash before polishing',
        },
      },
      {
        id: 'rest-fp-p2',
        text: {
          fa: 'چیدمان نزولی دیسک‌ها/رابرها و خشک کردن دندان‌ها پیش از تست کاغذ کاربنی',
          en: 'Arrange graded abrasives sequentially and dry teeth prior to articulating paper marking',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-fp-s1',
        text: {
          fa: 'کانتورینگ آناتومیک با خنک‌کاری آبی و حرکت دیسک از کامپوزیت به مینا',
          en: 'Refine anatomical contour under coolant sweeping discs from composite toward enamel',
        },
      },
      {
        id: 'rest-fp-s2',
        text: {
          fa: 'تست و تنظیم تماس مرکزی (MI) و حرکات طرفی/قدامی با کاغذ کاربنی دو رنگ',
          en: 'Verify and equilibrate centric (MI) and excursive occlusal contacts with thin articulating paper',
        },
        critical: true,
      },
      {
        id: 'rest-fp-s3',
        text: {
          fa: 'پرداخت زیر کانتکت با نوار ظریف بدون آسیب به نقطه تماس و پالیش کامل چندمرحله‌ای',
          en: 'Finish sub-contact proximal margins gently without opening contact and complete multi-step polishing',
        },
      },
    ],
    qualityControl: [
      {
        fa: 'صافی آینه‌ای سطح خشک، عبور روان سوند از تمام حاشیه‌ها، عبور نخ با Snap و اکلوژن متعادل.',
        en: 'Mirror-gloss dry finish, explorer-flush margins, intact floss snap, and balanced static/dynamic occlusion.',
      },
    ],
    troubleshooting: [
      {
        fa: 'خط سفید حاشیه‌ای: اصلاح با کارباید ۳۰-پر در جهت کامپوزیت به مینا و سیل میکرو-شکاف با رزین فلو/بدون فیلر؛ نقایص دوره‌ای: ترمیم موضعی یا نوسازی طبق Hickel 2013.',
        en: 'White line: smooth gently composite-to-enamel and seal micro-gap; recall defects: refurbish or repair locally per Hickel 2013.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت تایید تنظیم اکلوژن MI و طرفی، پالیش نهایی و راهنمایی چک مجدد پس از رفع بی‌حسی.',
        en: 'Document MI/excursive occlusal balance, final polish, and post-anesthesia bite return advice.',
      },
    ],
    warnings: [
      {
        fa: 'پالیش خشک با فشار زیاد باعث آسیب حرارتی پالپ و ریزترک سطحی رزین می‌شود.',
        en: 'High-pressure dry polishing induces thermal pulpal injury and resin surface micro-crazing.',
      },
    ],
    safetyNotes: [
      {
        fa: 'از فشار سبک متناوب، خنک‌کاری آبی، عینک محافظ و ساکشن HVE برای کنترل حرارت و گرد کامپوزیت استفاده کنید.',
        en: 'Use light intermittent pressure, water cooling, eye protection, and HVE to manage heat and resin dust.',
      },
    ],
    commonMistakes: [
      {
        fa: 'پریدن از مراحل میانی ساینده، گودی انداختن روی سمان ریشه یا آسیب به نقطه تماس پروگزیمال.',
        en: 'Skipping intermediate grits, ditching cervical root cementum, or opening proximal contacts with strips.',
      },
    ],
    sourceIds: ['sturdevant-operative', 'summitt-operative', 'phillips-materials', 'hickel-2013-repair', 'manufacturer-ifu-unverified'],
    tags: ['finishing', 'polishing', 'occlusion', 'refurbishment', 'پرداخت', 'پالیش'],
  }),

  // 10. Glass Ionomer & RMGI Restorations (Material Guide)
  buildGuide({
    id: 'rest-glass-ionomer',
    specialtyId: 'restorative',
    subcategoryId: 'rest-glass-ionomer',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ترمیم‌های گلاس آینومر و گلاس آینومر رزینی (GIC / RMGI)',
      en: 'Glass Ionomer & Resin-Modified Glass Ionomer (GIC / RMGI)',
    },
    englishTerminology: 'Conventional High-Viscosity GIC, RMGI & Sandwich Restorations',
    summary: {
      fa: 'مرجع علمی مواد گلاس آینومر شامل شیمی واکنش اسید-باز و باند یونی به هیدروکسی‌آپاتیت، تفاوت GIC پرقدرت و RMGI، توصیه‌های راهنمای ADA 2023 برای کلاس V، پوسیدگی ریشه، ART و محدودیت کلاس II دائمی، کاندیشنر پلی‌اکریلیک ۱۰–۲۰٪ و مدیریت حساسیت به رطوبت اولیه (سینرزیس/امبیبیشن).',
      en: 'Material reference covering acid-base chemistry and ionic adhesion, conventional high-viscosity GIC vs. RMGI, ADA 2023 recommendations for Class V/root caries/ART vs. Class II limitations, 10%–20% polyacrylic acid conditioning, and early water-balance protection against syneresis/imbibition.',
    },
    description: {
      fa: 'شیمی، انتخاب بالینی (تکنیک ساندویچ باز/بسته، کلاس V، ریشه، ART)، کاندیشنینگ پلی‌اکریلیک، پنجره براق جایگذاری و پوشش محافظ فوری رزین کوت/وارنیش برای GIC و RMGI.',
      en: 'Comprehensive guide to GIC/RMGI chemistry, clinical selection (Class V, root caries, ART, sandwich bases), polyacrylic conditioning, glossy-surface placement window, capsule mixing IFU, and immediate protective coating.',
    },
    purpose: {
      fa: 'بهره‌برداری صحیح از آزادسازی و شارژ مجدد فلوراید و پیوند شیمیایی به عاج/سمنتوم بدون آسیب به ماتریکس در حال بلوغ و پرهیز از کاربرد در نواحی خارج از توان مکانیکی ماده.',
      en: 'Harness fluoride release/recharge and chemical tooth adhesion while protecting maturing cement from early water imbalance and avoiding high-stress Class II overextension.',
    },
    difficulty: 'basic',
    estimatedMinutes: 18,
    icon: 'Layers',
    indications: [
      {
        fa: 'ترمیم ضایعات سرویکال (کلاس V)، پوسیدگی ریشه، ضایعات غیرپوسیدگی طوقی (NCCL) و بیماران با ریسک بالای پوسیدگی (توصیه ADA 2023 برای گزینه‌های GIC/RMGI).',
        en: 'Class V cervical restorations, root caries, NCCLs, and high-caries-risk cases where moisture control is challenging (supported by ADA 2023 Class V options).',
      },
      {
        fa: 'تکنیک ساندویچ باز یا بسته (Open/Closed Sandwich) با RMGI به عنوان لایه عاجی-سمنتومی زیر کامپوزیت در باکس جینجیوال فاقد مینا.',
        en: 'Open or closed sandwich technique using RMGI at deep enamel-free dentin/cementum margins beneath resin composite.',
      },
      {
        fa: 'دندان‌های شیری، تکنیک ART (درمان ترمیمی بدون تروما) و ترمیم‌های میانی/تثبیت پوسیدگی فعال متعدد.',
        en: 'Primary tooth restorations, Atraumatic Restorative Treatment (ART), and interim caries-control restorations.',
      },
    ],
    contraindications: [
      {
        fa: 'گلاس آینومر کانونشنال به عنوان ترمیم دائمی کلاس II تحت فشار جونده در دندان‌های دائمی توصیه نمی‌شود؛ راهنمای ADA 2023 کامپوزیت، آمالگام و RMGI را بر GIC متعارف ترجیح می‌دهد.',
        en: 'Conventional GIC is discouraged as a definitive stress-bearing Class II restoration in permanent teeth; ADA 2023 prioritizes composite, amalgam, or RMGI over conventional GIC.',
      },
      {
        fa: 'بازسازی کاسپ‌های کاری، زوایای انسیزال کلاس IV یا نواحی با نیاز زیبایی شفاف شدید (استحکام خمشی و شفافیت کمتر نسبت به کامپوزیت).',
        en: 'Stress-bearing cuspal reconstructions, Class IV incisal corners, or high-translucency anterior esthetic builds.',
      },
      {
        fa: 'استفاده از اسید فسفریک ۳۷٪ به عنوان کاندیشنر پیش از GIC/RMGI کانونشنال (کلسیم سطحی لازم برای باند شیمیایی را حذف می‌کند).',
        en: 'Applying 37% phosphoric acid prior to conventional GIC (strips calcium needed for carboxylate ionic chelation).',
      },
    ],
    requiredInstruments: [
      {
        fa: 'میکسر کپسولی (آمالگاماتور)، تفنگ اپلیکاتور کپسول یا اسپاتول پلاستیکی و پد اختلاط غیرجاذب (برای پودر/مایع)',
        en: 'Capsule triturator, capsule applier gun, or plastic spatula with non-absorbent mixing pad (for hand-mix)',
      },
      {
        fa: 'قلم ترمیمی صاف، میکروبراش و ماتریکس سرویکال/مایلار شفاف + تیغه تیز ۱۲ برای حذف اضافات پس از بلوغ اولیه',
        en: 'Smooth placement instrument, microbrushes, cervical/Mylar matrix, and sharp #12 blade for trimming',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-composite-instrument'],
    materials: [
      {
        fa: 'کاندیشنر اسید پلی‌اکریلیک ۱۰٪ تا ۲۰٪',
        en: '10%–20% polyacrylic acid dentin/enamel conditioner',
      },
      {
        fa: 'کپسول یا پودر/مایع گلاس آینومر ویسکوزیته بالا (GIC) یا گلاس آینومر رزینی (RMGI) و وارنیش/کوت رزینی محافظ سطح',
        en: 'High-viscosity conventional GIC or RMGI restorative material and protective surface resin coat/varnish',
      },
    ],
    materialRefs: ['mat-rmgi', 'mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'بررسی تاریخ انقضا و نگهداری مایع پلی‌آلکنوئیک درپوش‌بسته؛ مایع غلیظ یا ژله‌شده و پودر کلوخه‌شده غیرقابل استفاده است.',
        en: 'Inspect expiration and cap seal; thickened/gelled polyalkenoic liquid or clumped powder must be discarded.',
      },
      {
        fa: 'تنظیم زمان دقیق میکس کپسولی مطابق دستورالعمل همان برند (IFU) و آماده‌سازی کوت محافظ پیش از شروع اختلاط.',
        en: 'Program triturator mixing duration strictly per product IFU and stage protective coating before activating the capsule.',
      },
    ],
    contentSections: [
      {
        id: 'rest-glass-ionomer-sec-overview',
        domain: 'overview',
        title: { fa: '۱. شیمی واکنش اسید-باز، تفاوت GIC و RMGI و باند یونی', en: '1. Acid-Base Chemistry, GIC vs. RMGI & Ionic Carboxylate Bonding' },
        body: {
          fa: 'گلاس آینومر متعارف از واکنش اسید-باز میان شیشه فلوئوروآلومینوسیلیکات کلسیم/استرانسیوم و اسیدهای پلی‌آلکنوئیک (پلی‌اکریلیک) سخت می‌شود؛ گروه‌های کربوکسیلات با کلسیم هیدروکسی‌آپاتیت مینا، عاج و سمنتوم پیوند شیمیایی یونی برقرار کرده و فلوراید آزاد و بازجذب می‌کنند. گلاس آینومر رزینی (RMGI) مونومرهای متاکریلاتی آب‌دوست (نظیر HEMA) و آغازگرهای نوری را می‌افزاید تا سخت‌شدن فوری کنترل‌شده با نور و استحکام خمشی بهتر فراهم کند، در حالی که واکنش اسید-باز هم‌چنان ادامه می‌یابد.',
          en: 'Conventional GIC sets via an acid-base reaction between ion-leachable fluoroaluminosilicate glass and polyalkenoic acid, chelating directly to tooth calcium while releasing and recharging fluoride ions. Resin-modified GIC (RMGI) incorporates water-soluble methacrylate monomers (such as HEMA) and photoinitiators, enabling rapid light-cured command set and improved early flexural strength alongside ongoing acid-base maturation.',
        },
        clinicalNote: {
          fa: 'حساسیت زودرس GIC کانونشنال به رطوبت و خشکی («سینرزیس» و «امبیبیشن»): در ساعات اولیه پیش از بلوغ کامل ژل سیلیکا، آب اضافی ماتریکس را شسته و سطح گچی ایجاد می‌کند (Imbibition) و دهیدراتاسیون شدید نیز موجب انقباض و ترک‌خوردگی شبکه می‌شود (Syneresis).',
          en: 'Early water-balance sensitivity: during initial setting, excess water causes chalky surface washout (imbibition), while severe drying causes crazing/shrinkage cracking (syneresis), making immediate surface sealing mandatory.',
        },
        sourceIds: ['phillips-materials', 'sturdevant-operative', 'ada-restorative-caries-2023'],
      },
      {
        id: 'rest-glass-ionomer-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای بالینی (ADA 2023)، تکنیک ساندویچ و ART', en: '2. Clinical Indications (ADA 2023), Sandwich Bases & ART' },
        body: {
          fa: 'راهنمای بالینی ADA (۲۰۲۳) شواهد کاربرد GIC/RMGI را بر اساس موقعیت حفره و سطح فشار اکلوزالی تفکیک می‌کند.',
          en: 'The 2023 ADA clinical practice guideline differentiates conventional GIC vs. RMGI indications by cavity class and occlusal stress.',
        },
        bullets: [
          {
            fa: 'ضایعات سرویکال کلاس V و پوسیدگی ریشه: GIC/RMGI به دلیل باند شیمیایی به عاج/سمنتوم، آزادسازی فلوراید و تحمل بهتر رطوبت نسبی، از گزینه‌های معتبر هستند (ADA 2023).',
            en: 'Class V / cervical & root caries: both RMGI and high-viscosity GIC provide reliable chemical dentin/cementum sealing and fluoride protection (ADA 2023).',
          },
          {
            fa: 'تکنیک ساندویچ (Open / Closed) در کلاس II عمیق: زمانی که کف باکس فاقد مینا و روی سمنتوم عمیق است، لایه RMGI کف باکس را مهروموم کرده و سپس بدنه و سطح جونده با رزین کامپوزیت تکمیل می‌شود.',
            en: 'Open/closed sandwich in deep Class II boxes: RMGI seals enamel-free deep cementum/dentin floors while resin composite restores occlusal wear surfaces.',
          },
          {
            fa: 'دندان‌های شیری و تکنیک ART: با GIC ویسکوزیته بالا در موارد پوسیدگی متعدد یا محدودیت تجهیزات چرخشی.',
            en: 'Primary dentition & ART: high-viscosity GIC supports minimally invasive atraumatic caries control.',
          },
        ],
        sourceIds: ['ada-restorative-caries-2023', 'sturdevant-operative', 'summitt-operative'],
      },
      {
        id: 'rest-glass-ionomer-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های مکانیکی', en: '3. Contraindications & Mechanical Limitations' },
        body: {
          fa: 'تردی ذاتی و مقاومت سایشی کمتر GIC متعارف کاربرد آن را در سطوح تحت بار سنگین محدود می‌سازد.',
          en: 'Lower flexural strength and fracture toughness restrict conventional GIC under heavy occlusal or lateral stresses.',
        },
        bullets: [
          {
            fa: 'پرهیز از GIC متعارف به عنوان ترمیم دائمی کلاس II در دندان‌های دائمی تحت فشار جونده (ADA 2023).',
            en: 'Do not place conventional GIC as definitive Class II restorations in stress-bearing permanent teeth (ADA 2023).',
          },
          {
            fa: 'پرهیز در بازسازی کاسپی، کلاس IV انسیزال و موارد حساس به زیبایی شدید قدامی؛ همچنین در اکسپوز مستقیم پالپ (کپینگ مستقیم)، RMGI به دلیل آزادسازی HEMA کنتراندیکه است.',
            en: 'Avoid for cuspal coverage, Class IV incisal edges, high-esthetic veneers, or direct pulp capping (HEMA-containing RMGI is cytotoxic directly over exposed pulp).',
          },
        ],
        sourceIds: ['ada-restorative-caries-2023', 'phillips-materials', 'aae-vpt-2021'],
      },
      {
        id: 'rest-glass-ionomer-sec-patient',
        domain: 'patientAssessment',
        completenessStatus: 'not-applicable',
        title: { fa: '۴. ارزیابی بیمار (غیرقابل اعمال برای ماده — ارجاع به پروسیجر)', en: '4. Patient Assessment (Not Applicable to Standalone Material — See Procedure Guides)' },
        body: {
          fa: 'ارزیابی ریسک پوسیدگی بیمار، حیات پالپ و توانایی تحمل ایزولاسیون در راهنماهای پروسیجر تراش حفره و ترمیم مستقیم انجام می‌شود. این راهنما بر شیمی GIC/RMGI، کاندیشنینگ، اختلاط و حفاظت سطحی تمرکز دارد.',
          en: 'Patient caries risk, vitality testing, and isolation tolerance belong in procedural guides (Cavity Prep, Direct Composite). This material guide focuses on GIC/RMGI chemistry, conditioning, mixing, and surface protection.',
        },
      },
      {
        id: 'rest-glass-ionomer-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی کپسول/میکسر، پد و ابزار غیرفلزی', en: '5. Capsule Triturator, Mixing Pad & Tool Readiness' },
        body: {
          fa: 'آماده‌سازی سریع ابزار پیش از میکس و رعایت دقیق نسبت پودر به مایع یا زمان میکسر کپسولی، استحکام فشاری نهایی و پنجره کاری ماده را تعیین می‌کنند.',
          en: 'Staging tools prior to mixing and strictly controlling powder-to-liquid ratio or capsule triturator timing govern final mechanical strength and the brief placement window.',
        },
        bullets: [
          {
            fa: 'فعال‌سازی صحیح کپسول پیش از میکس طبق IFU، تنظیم تایمر دقیق میکسر، و استفاده از اسپاتول پلاستیکی با پد غیرجاذب در انواع دستی (اسپاتول فلزی می‌تواند توسط شیشه ساییده شده و رنگ مخلوط را خاکستری کند).',
            en: 'Activate capsules cleanly per IFU and verify exact triturator duration; use a plastic spatula and non-absorbent pad for hand-mixing to avoid metal abrasion graying.',
          },
          {
            fa: 'آماده‌داشتن رزین کوت/وارنیش محافظ و ماتریکس سرویکال پیش از شروع میکس زیرا زمان کاری پس از میکس بسیار کوتاه است.',
            en: 'Stage protective resin coat/varnish and cervical matrices prior to mixing because working time is brief.',
          },
        ],
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-glass-ionomer-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. کاندیشنینگ پلی‌اکریلیک، جایگذاری در پنجره براق و محافظت سطح', en: '6. Polyacrylic Conditioning, Glossy-Window Placement & Protective Coating' },
        body: {
          fa: 'پاکسازی اسمیرلیر با اسید پلی‌اکریلیک و قرار دادن ماده پیش از از بین رفتن جلای سطحی، پیوند شیمیایی یونی حداکثری را تضمین می‌کند.',
          en: 'Polyacrylic acid conditioning followed by placement while the freshly mixed surface retains its wet gloss ensures maximum carboxylic acid chelation to dentin calcium.',
        },
        bullets: [
          {
            fa: 'گام ۱ (کاندیشنینگ): اعمال اسید پلی‌اکریلیک ۱۰–۲۰٪ طبق مدت IFU (نه اسید فسفریک ۳۷٪)، شستشو با آب و خشک کردن ملایم بدون دهیدراته کردن عاج.',
            en: 'Step 1 (Conditioning): apply 10%–20% polyacrylic acid per IFU timing (never 37% phosphoric acid), rinse, and blot gently without desiccating dentin.',
          },
          {
            fa: 'گام ۲ (پنجره براق): تزریق سریع GIC/RMGI مخلوط‌شده پیش از کدر شدن سطح؛ ظاهر براق یعنی گروه‌های کربوکسیلات آزاد هنوز برای باند شیمیایی در دسترس هستند.',
            en: 'Step 2 (Glossy Placement): dispense mixed GIC/RMGI immediately while surface still shines—wet gloss confirms free polyacid groups remain available for tooth bonding.',
          },
          {
            fa: 'گام ۳ (کیور و کوت): شکل‌دهی زیر ماتریکس سرویکال/مایلار؛ لایت کیور طبق IFU در RMGI یا انتظار سخت‌شدن اولیه بدون حرکت در GIC؛ حذف اضافات با تیغه ۱۲ و اعمال فوری وارنیش/رزین کوت محافظ و کیور آن مطابق IFU.',
            en: 'Step 3 (Set & Seal): adapt under cervical matrix, light-cure (RMGI) or allow undisturbed set (GIC) per IFU, shave flash cleanly, and immediately apply protective resin coat/varnish.',
          },
        ],
        sourceIds: ['phillips-materials', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-glass-ionomer-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت سطح بلوغ‌یافته و مهروموم مارجینال', en: '7. Surface Integrity & Protective Coat Quality Control' },
        body: {
          fa: 'ترمیم گلاس آینومر پس از برداشت ماتریکس باید یکنواخت، عاری از حفره هوا، فاقد ترک‌خوردگی خشکی و دارای پوشش محافظ کامل باشد.',
          en: 'Upon matrix removal, verify a smooth void-free surface protected from early desiccation or salivary washout.',
        },
        bullets: [
          {
            fa: 'نبود ترک‌های ریز سطحی (Crazing)، نبود ظاهر گچی پودری و نبود فلاش شکننده روی بافت لثه.',
            en: 'Zero desiccation crazing, zero chalky water washout, and flush gingival margins free of brittle flash.',
          },
        ],
        sourceIds: ['phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'rest-glass-ionomer-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در کار با گلاس آینومر', en: '8. Common GIC / RMGI Handling Errors' },
        body: {
          fa: 'شستن کلسیم با اسید فسفریک، تاخیر در جاگذاری تا کدر شدن مخلوط و فراموش کردن کوت محافظ، سه علت اصلی افتادن زودهنگام ترمیم سرویکال GIC هستند.',
          en: 'Phosphoric acid etching, placing dull/thickened paste, and omitting the surface coat explain most premature cervical GIC failures.',
        },
        bullets: [
          {
            fa: 'استفاده از اسید فسفریک ۳۷٪ به جای پلی‌اکریلیک که باند شیمیایی یونی را تخریب می‌کند.',
            en: 'Applying 37% phosphoric acid instead of polyacrylic conditioner, stripping calcium binding sites.',
          },
          {
            fa: 'ادامه استفاده از مخلوط کدرشده با ویسکوزیته بالا که دیگر به دیواره عاج چسبندگی شیمیایی نمی‌دهد.',
            en: 'Forcing dull, setting-expired mix into the cavity (loses chemical adhesion and creates marginal gaps).',
          },
          {
            fa: 'پالیش تهاجمی توربینی GIC متعارف در همان جلسه یا ترک کردن ترمیم بدون وارنیش/رزین کوت محافظ.',
            en: 'High-speed wet/dry rotary finishing of conventional GIC during placement visit or leaving surface uncoated.',
          },
        ],
        sourceIds: ['phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'rest-glass-ionomer-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی مخلوط کدر، آلودگی و آسیب سطحی', en: '9. Troubleshooting Dull Mix, Contamination & Early Washout' },
        body: {
          fa: 'مخلوطی که جلای سطحی خود را پیش از قرارگیری در حفره از دست داده و کدر شده است، قابل احیا با افزودن قطره مایع نیست و باید فوراً دور ریخته شود.',
          en: 'Once surface gloss fades before cavity placement, adding extra liquid ruins powder-liquid stoichiometry and mechanical properties—discard immediately and mix fresh material.',
        },
        bullets: [
          {
            fa: 'کدر شدن مخلوط پیش از قرارگیری: دور ریختن فوری و آماده‌سازی کپسول یا سهم تازه (هرگز قطره مایع به مخلوط در حال سفت‌شدن اضافه نکنید).',
            en: 'Dull dry surface before placement: discard batch immediately and mix fresh capsule/portion (never add extra liquid to revive setting paste).',
          },
          {
            fa: 'آلودگی بزاقی پیش از پوشش کوت در GIC متعارف: اگر لایه رویی گچی و نرم شده است، لایه آسیب‌دیده را برداشته و سطح تازه را دوباره پر یا کوت کنید.',
            en: 'Premature moisture softening: if outer layer turns chalky/soft, trim affected layer and resurface/re-coat promptly.',
          },
        ],
        sourceIds: ['phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'rest-glass-ionomer-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی شیمیایی (SDS)، تماس HEMA در RMGI و IFU', en: '10. Chemical Safety (SDS), RMGI Monomers & Brand IFU' },
        body: {
          fa: 'اسید پلی‌اکریلیک چشم/مخاط را تحریک می‌کند و RMGI دارای مونومرهای HEMA است که به دستکش نفوذ کرده و مستقیماً روی پالپ باز سمی است.',
          en: 'Polyacrylic conditioners irritate eyes/mucosa, and HEMA in RMGI permeates gloves and is cytotoxic on direct pulp exposures.',
        },
        bullets: [
          {
            fa: 'تبعیت دقیق از زمان میکس، نسبت پودر/مایع، زمان کیور (RMGI) و زمان محافظت در برابر آب مطابق بروشور همان برند (IFU).',
            en: 'Adhere strictly to brand IFU for trituration speed/time, powder-to-liquid ratio, RMGI curing schedule, and moisture protection.',
          },
          {
            fa: 'پرهیز از تماس مستقیم RMGI با اکسپوز پالپ زنده و شستشوی فوری آب طبق SDS در تماس تصادفی مایع کاندیشنر با مخاط یا چشم.',
            en: 'Never apply RMGI directly onto exposed vital pulp, and flush polyacrylic liquid eye/mucosa contact immediately per SDS.',
          },
        ],
        sourceIds: ['phillips-materials', 'aae-vpt-2021', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-glass-ionomer-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی نوع GIC/RMGI و دستور مراقبت بیمار', en: '11. Documenting GIC/RMGI Type & Post-Op Care' },
        body: {
          fa: 'ثبت تمایز بین GIC متعارف و RMGI و تکنیک ساندویچ همراه دستور پرهیز از جویدن سفت در GIC شیمیایی تکمیل‌کننده کار است.',
          en: 'Charting conventional GIC vs. RMGI, sandwich configuration, and initial chewing precautions completes clinical documentation.',
        },
        bullets: [
          {
            fa: 'ثبت برند/نوع (Conventional GIC vs. RMGI vs. Sandwich)، کاندیشنر پلی‌اکریلیک و کوت محافظ، و توصیه پرهیز از غذای سفت در ساعات اولیه بلوغ GIC.',
            en: 'Document material class, polyacrylic conditioning, protective coat/varnish, and guidance to avoid heavy chewing on fresh conventional GIC.',
          },
        ],
        sourceIds: ['ada-restorative-caries-2023', 'manufacturer-ifu-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-gi-sec-1',
        title: { fa: 'بخش ۱: انتخاب ماده، تطابق اندیکاسیون و بازرسی کپسول', en: 'Section 1: Material Selection, Storage & Inspection' },
        items: [
          {
            id: 'rest-gi-p1',
            text: {
              fa: 'تایید تناسب ماده (GIC/RMGI برای کلاس V/ریشه/ART/ساندویچ؛ پرهیز از GIC متعارف در کلاس II دائمی) و تاریخ انقضا',
              en: 'Verify indication (GIC/RMGI for Class V/root caries/ART/sandwich; avoid conventional GIC in load-bearing Class II) and expiration',
            },
            materialRef: 'mat-rmgi',
            critical: true,
            sourceRef: 'ada-restorative-caries-2023',
          },
        ],
      },
      {
        id: 'rest-gi-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی کاندیشنر، میکسر و کوت محافظ', en: 'Section 2: Dispensing, Triturator & Conditioner Prep' },
        items: [
          {
            id: 'rest-gi-eq1',
            text: {
              fa: 'تنظیم زمان دقیق میکس کپسولی طبق IFU، آماده‌داشتن رزین کوت/وارنیش و اعمال پلی‌اکریلیک ۱۰–۲۰٪ (بدون اسید فسفریک)',
              en: 'Set capsule triturator per IFU, stage resin coat/varnish, and apply 10%–20% polyacrylic acid (no phosphoric acid)',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-gi-sec-3',
        title: { fa: 'بخش ۳: جایگذاری در پنجره براق، کیور و حفاظت سطحی', en: 'Section 3: Glossy-Window Placement & Protective Sealing' },
        items: [
          {
            id: 'rest-gi-s1',
            text: {
              fa: 'تزریق سریع داخل حفره تا زمانی که مخلوط هنوز سطح براق دارد (دور ریختن در صورت کدر شدن)',
              en: 'Dispense mixed cement immediately while surface retains wet gloss (discard and remix if dull)',
            },
            materialRef: 'mat-rmgi',
            critical: true,
          },
          {
            id: 'rest-gi-s2',
            text: {
              fa: 'کانتور با ماتریکس، کیور (RMGI) یا بلوغ اولیه (GIC) طبق IFU، تراش ملایم فلاش و اعمال فوری کوت محافظ در برابر سینرزیس/امبیبیشن',
              en: 'Contour under matrix, light-cure (RMGI) or allow set (GIC) per IFU, trim flash, and seal immediately with coat/varnish',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-gi-sec-4',
        title: { fa: 'بخش ۴: ایمنی شیمیایی (SDS) و مستندسازی بروشور', en: 'Section 4: Chemical Safety (SDS) & Documentation' },
        items: [
          {
            id: 'rest-gi-doc1',
            text: {
              fa: 'عدم کاربرد RMGI مستقیماً روی پالپ باز، ثبت نوع GIC/RMGI و کوت در پرونده، و توصیه پرهیز از غذای سفت اولیه برای GIC',
              en: 'Avoid RMGI on direct pulp exposures, chart product/coat details, and advise patient against hard chewing on fresh GIC',
            },
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-gi-p1',
        text: {
          fa: 'تنظیم زمان‌سنج میکسر کپسولی طبق IFU و چیدمان کاندیشنر پلی‌اکریلیک و کوت محافظ پیش از میکس',
          en: 'Set triturator per IFU and stage polyacrylic conditioner and surface coat prior to mixing',
        },
        materialRef: 'mat-rmgi',
      },
      {
        id: 'rest-gi-p2',
        text: {
          fa: 'حذف پوسیدگی محیطی و کنترل خونریزی شیار لثه پیش از کاندیشنینگ',
          en: 'Complete peripheral caries excavation and control crevicular bleeding before conditioning',
        },
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-gi-s1',
        text: {
          fa: 'اعمال کاندیشنر اسید پلی‌اکریلیک ۱۰–۲۰٪ طبق IFU، شستشو و خشک کردن ملایم بدون دهیدراته کردن عاج',
          en: 'Apply 10%–20% polyacrylic acid conditioner per IFU, rinse thoroughly, and blot dry gently',
        },
        critical: true,
      },
      {
        id: 'rest-gi-s2',
        text: {
          fa: 'میکس طبق IFU و جایگذاری سریع حین براق بودن سطح (در صورت کدر شدن مخلوط جدید آماده شود)',
          en: 'Mix per IFU and place immediately while surface looks glossy (discard dull mixes)',
        },
        materialRef: 'mat-rmgi',
        critical: true,
      },
      {
        id: 'rest-gi-s3',
        text: {
          fa: 'شکل‌دهی زیر ماتریکس سرویکال/مایلار و کیور RMGI یا سخت‌شدن اولیه GIC طبق IFU',
          en: 'Contour with cervical/Mylar matrix and light-cure (RMGI) or allow initial chemical set (GIC)',
        },
      },
      {
        id: 'rest-gi-s4',
        text: {
          fa: 'پوشاندن فوری با رزین کوت/وارنیش محافظ جهت پیشگیری از سینرزیس و امبیبیشن',
          en: 'Immediately seal surface with protective resin coat/varnish to prevent syneresis/imbibition',
        },
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'سطح یکنواخت بدون ترک خشکی (Crazing)، بدون شسته‌شدن گچی و دارای مهروموم محافظ.',
        en: 'Smooth surface without desiccation crazing or chalky washout, fully sealed by protective coat.',
      },
    ],
    troubleshooting: [
      {
        fa: 'کدر شدن مخلوط پیش از قرارگیری: زمان کاری گذشته است؛ مخلوط را دور ریخته و کپسول تازه آماده کنید.',
        en: 'Mixture loses gloss before placement: working time expired; discard and mix fresh batch.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نوع گلاس آینومر (GIC پرقدرت، RMGI یا تکنیک ساندویچ)، کاندیشنر پلی‌اکریلیک و کوت محافظ در پرونده.',
        en: 'Document GIC type, polyacrylic conditioning, protective coat, and patient chewing precautions.',
      },
    ],
    warnings: [
      {
        fa: 'نسبت پودر/مایع، زمان میکس و کیور بین برندها متفاوت است؛ هرگز اسید فسفریک ۳۷٪ را پیش از GIC متعارف به کار نبرید.',
        en: 'Powder-to-liquid ratios, mix times, and cure rules vary by brand IFU; never apply 37% phosphoric acid before conventional GIC.',
      },
    ],
    safetyNotes: [
      {
        fa: 'GIC متعارف در ۲۴ ساعت اول به تغییر آب (سینرزیس/امبیبیشن) حساس است و RMGI نباید مستقیماً روی پالپ باز قرار گیرد.',
        en: 'Protect fresh GIC from early moisture gain/loss with a surface coat, and never place RMGI directly onto exposed vital pulp.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اچ کردن با اسید فسفریک، جایگذاری مخلوط کدرشده یا پرداخت تهاجمی توربینی GIC متعارف در همان جلسه.',
        en: 'Phosphoric acid etching, placing dull paste, or aggressive high-speed finishing of immature conventional GIC.',
      },
    ],
    sourceIds: ['ada-restorative-caries-2023', 'phillips-materials', 'sturdevant-operative', 'summitt-operative', 'manufacturer-ifu-unverified'],
    tags: ['glass ionomer', 'gic', 'rmgi', 'sandwich', 'گلاس آینومر'],
  }),

  // 11. Dental Liners, Bases & Bioceramic Pulp Protection (Material Guide)
  buildGuide({
    id: 'rest-liners-bases',
    specialtyId: 'restorative',
    subcategoryId: 'rest-liners-bases',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'لاینرها، بیس‌ها و مواد بیوسرامیک محافظ پالپ (RDT، MTA و Biodentine)',
      en: 'Dental Liners, Bases & Bioceramic Pulp Protection (RDT, MTA & Biodentine)',
    },
    englishTerminology: 'Remaining Dentin Thickness, Ca(OH)2, RMGI & Calcium Silicates',
    summary: {
      fa: 'مرجع علمی مواد محافظ پالپ بر پایه ضخامت عاج باقیمانده (آستانه محافظت ادونتوبلاست >= ۰.۵ میلی‌متر موری ۲۰۰۳ و بافر حرارتی ~۲ میلی‌متر کتب مرجع)، تمایز لاینر/بیس/وارنیش، مقایسه Ca(OH)2 سخت‌شونده و نقص تونلی آن در برابر سیمان‌های سیلیکات کلسیم هیدرولیک (MTA/Biodentine در AAE 2021)، هشدار تغییر رنگ بیسموت اکساید در قدامی، مهار اوژنول ZOE و حفظ دیواره‌های باندینگ ۱۰۰٪ تمیز.',
      en: 'Evidence-based pulp-protection guide integrating Remaining Dentin Thickness thresholds (>=0.5 mm odontoblast survival threshold per Murray 2003 and classical ~2.0 mm thermal buffer), liner vs. base definitions, Ca(OH)2 solubility/tunnel defects requiring RMGI capping vs. hydraulic calcium silicates (MTA/Biodentine per AAE 2021), bismuth-oxide anterior discoloration warning, ZOE eugenol inhibition, and 100% clean peripheral DEJ bonding walls.',
    },
    description: {
      fa: 'انتخاب علمی بین ادهزیو تنهایی، لاینر RMGI، نقطه‌گذاری هیدروکسید کلسیم با پوشش RMGI و بیوسرامیک‌های سیلیکات کلسیم برای حفظ عاج واکنشی/ترمیمی و حیات پالپ.',
      en: 'Clinical selection among adhesive sealing alone, RMGI liners/bases, pinpoint Ca(OH)2 capped with RMGI, and hydraulic calcium silicate cements (MTA/Biodentine) to preserve reactionary/reparative dentinogenesis and pulp vitality.',
    },
    purpose: {
      fa: 'فراهم کردن سیل زیستی و عایق حرارتی/شیمیایی متناسب با RDT، محافظت ادونتوبلاست‌ها و تحریک پل عاجی در اکسپوزهای قابل کنترل بدون آلودگی دیواره‌های مینایی و DEJ برای باندینگ نهایی.',
      en: 'Provide biocompatible sealing and thermal/chemical protection matched to RDT, preserve odontoblasts or promote dentin bridging under controllable hemostasis, and keep 100% of peripheral DEJ/enamel bonding walls clean.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 18,
    icon: 'Layers',
    indications: [
      {
        fa: 'حفرات عمیق نزدیک شاخ پالپ (عاج باقیمانده < ۰.۵ تا ۱ میلی‌متر بدون اکسپوز): لاینر بیوسرامیک یا RMGI/Ca(OH)2 نقطه‌ای به همراه سیل محیطی کامل (در حفرات کم‌عمق تا متوسط با عاج باقیمانده کافی، ادهزیو دندانی به تنهایی کافی است).',
        en: 'Deep cavities close to the pulp horn without exposure (RDT ~<0.5–1 mm): biocompatible liner/seal (bioceramic or pinpoint Ca(OH)2 capped with RMGI); shallow-to-moderate cavities generally require adhesive sealing only.',
      },
      {
        fa: 'اکسپوز نقطه‌ای مکانیکی یا پوسیدگی پالپ زنده با خونریزی قابل کنترل (AAE 2021): پوشش مستقیم پالپ با سیمان سیلیکات کلسیم هیدرولیک (MTA / Biodentine) همراه با سیل فوری تاجی.',
        en: 'Pinpoint vital pulp exposure with verified hemostasis under rubber dam (AAE 2021): direct pulp capping using hydraulic calcium silicate cements (MTA / Biodentine) plus immediate coronal seal.',
      },
      {
        fa: 'بیس گلاس آینومر رزینی (RMGI) به عنوان جایگزین عاج ازدست‌رفته، پوشاننده لاینر کلسیمی در برابر اسید اچ، یا عایق زیر ترمیم فلزی.',
        en: 'RMGI base for dentin replacement, protective capping over Ca(OH)2 prior to phosphoric acid etching, or thermal insulation beneath metallic restorations.',
      },
    ],
    contraindications: [
      {
        fa: 'دندان‌های دارای پالپیت برگشت‌ناپذیر علامت‌دار، نکروز پالپ، خونریزی غیرقابل کنترل پس از اکسپوز یا ضایعه پری‌اپیکال (نیازمند پالپوتومی عمیق‌تر یا درمان ریشه؛ لاینر/پالپ‌کپ ممنوع است).',
        en: 'Symptomatic irreversible pulpitis, pulpal necrosis, uncontrollable exposure bleeding, or periapical pathology (requires pulpotomy escalation or NSRCT, not direct capping).',
      },
      {
        fa: 'سمان‌های حاوی اوژنول (ZOE / اکسید روی اوژنول) زیر ترمیم‌های رزین کامپوزیت کاملاً ممنوع هستند (اوژنول پلیمریزاسیون رادیکال آزاد رزین را مهار می‌کند).',
        en: 'Never place zinc oxide eugenol (ZOE) bases beneath composite resin restorations (eugenol inhibits methacrylate polymerization).',
      },
      {
        fa: 'فرمولاسیون‌های MTA حاوی بیسموت اکساید (Bismuth oxide) به عنوان رادیواپک‌کننده در ناحیه زیبایی قدامی کنتراندیکاسیون نسبی/جدی دارند به علت خطر تغییر رنگ تاجی خاکستری-تیره (به جای آن از بیوسرامیک بدون بیسموت مانند Biodentine یا تانتالیوم/زیرکونیا اکساید استفاده شود).',
        en: 'Avoid bismuth-oxide-radiopacified MTA formulas in esthetically sensitive anterior crowns due to high risk of dark coronal discoloration; prefer bismuth-free calcium silicates (e.g., Biodentine or zirconium/tantalum-oxide bioceramics).',
      },
    ],
    requiredInstruments: [
      {
        fa: 'اپلیکاتور توپی ظریف (Dycal applicator)، کریر مخصوص MTA/بیوسرامیک و پلت شیشه یا پد اختلاط غیرجاذب',
        en: 'Fine ball-tipped liner applicator, MTA/bioceramic carrier, and glass slab or non-absorbent mixing pad',
      },
      {
        fa: 'اکسکاویتور قاشقی کوچک تیز یا فرز کارباید/الماسی برای پاکسازی کامل ذرات لاینر از روی دیواره‌های محیطی DEJ',
        en: 'Small sharp spoon excavator or fine bur to clean every trace of liner off peripheral DEJ and enamel walls',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-rubber-dam-forceps'],
    materials: [
      {
        fa: 'سیمان سیلیکات کلسیم هیدرولیک (MTA، Biodentine یا بیوسرامیک آماده)، یا هیدروکسید کلسیم سخت‌شونده؛ سالین استریل / NaOCl کنترل‌شده جهت هموستاز',
        en: 'Hydraulic calcium silicate cement (MTA, Biodentine, or premixed bioceramic), or setting Ca(OH)2; sterile saline / controlled NaOCl for hemostasis',
      },
      {
        fa: 'لاینر/بیس گلاس آینومر رزینی (RMGI) برای پوشش روی Ca(OH)2 و ایجاد بستر مقاوم در برابر اچ و انقباض',
        en: 'RMGI liner/base to seal over pinpoint Ca(OH)2 and provide a durable dentin-replacement base',
      },
    ],
    materialRefs: ['mat-mta', 'mat-rmgi', 'mat-naocl'],
    equipmentPreparation: [
      {
        fa: 'تایید شرایط ایزولاسیون رابردم پیش از دست‌زدن به عاج نزدیک پالپ تا اکسپوز احتمالی در محیط عاری از بزاق رخ دهد (AAE 2021).',
        en: 'Confirm rubber dam isolation prior to deep excavation so any pulp exposure is managed strictly aseptically (AAE 2021).',
      },
      {
        fa: 'چک کردن تاریخ انقضا، بسته‌بندی ضد رطوبت پودر MTA/Biodentine (هیدراتاسیون زودرس پودر را فاسد می‌کند) و آماده کردن سالین/NaOCl و پلت پنبه استریل.',
        en: 'Verify expiration and airtight moisture barrier packaging of calcium silicate powders (premature humidity ruins setting) and stage sterile saline/NaOCl pellets.',
      },
    ],
    contentSections: [
      {
        id: 'rest-liners-bases-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مبنای بیولوژیک RDT، واکنش ادونتوبلاست و تمایز لاینر از بیس', en: '1. Remaining Dentin Thickness (RDT), Odontoblast Biology & Liner vs. Base Definitions' },
        body: {
          fa: 'موری و همکاران (۲۰۰۳) نشان دادند که ضخامت عاج باقیمانده (RDT) بین کف حفره و پالپ تعیین‌کننده اصلی بقای ادونتوبلاست‌هاست: در RDT برابر با ۰.۵ میلی‌متر یا بیشتر، پاسخ پالپ خفیف و ادونتوبلاست‌ها حفظ می‌شوند و عاج «واکنشی» (Reactionary) می‌سازند؛ اما در RDT کمتر از ۰.۵ میلی‌متر افت شدیدی در شمار ادونتوبلاست‌ها رخ می‌دهد و در اکسپوز پالپ نزدیک به ۹۹٪ ادونتوبلاست‌های موضعی از بین می‌روند و نیازمند تشکیل عاج «ترمیمی» (Reparative) توسط سلول‌های شبه‌ادونتوبلاست جدید هستند. همچنین کتب مرجع دندانپزشکی ترمیمی (استوردوانت، سامیت) فاصله ~۲.۰ میلی‌متر عاج باقیمانده را حاشیه ایمنی طبیعی در برابر شوک حرارتی زیر ترمیم‌های فلزی می‌دانند. از نظر تعریف: «وارنیش» محلول رزینی قدیمی و زیر کامپوزیت منسوخ است؛ «لاینر» لایه‌ای نازک جهت سیل زیستی یا تحریک عاج و «بیس» لایه ضخیم‌تر جایگزین عاج با استحکام مکانیکی برای تحمل فشار کندانس یا کاهش حجم ترمیم است.',
          en: 'Murray et al. (2003) demonstrated that Remaining Dentin Thickness (RDT) critically dictates odontoblast survival: when RDT is >=0.5 mm, pulpal injury stays mild and surviving odontoblasts secrete reactionary dentin, whereas below 0.5 mm odontoblast counts drop sharply (~99% local loss upon pulp exposure, shifting healing to reparative dentinogenesis). Restorative textbooks also recognize ~2.0 mm of total dentin/base thickness as the classical thermal buffer beneath metallic restorations. Materially, traditional cavity varnish is obsolete under resin composite; a liner is a thin therapeutic/sealing barrier, whereas a base is a thicker dentin-replacement layer supporting compressive stress.',
        },
        clinicalNote: {
          fa: 'به جای پوشاندن بی‌رویه کل کف حفره با لاینر ضعیف، تنها نقاط بسیار عمیق (RDT < ~۰.۵–۱ میلی‌متر) به لاینر محافظ نیاز دارند تا سطح باند عاج محیطی حداکثری باقی بماند.',
          en: 'Avoid blanketing broad cavity floors with weak liners; restrict therapeutic liners strictly to deep pulpal zones (RDT < ~0.5–1 mm) to preserve peripheral dentin bonding.',
        },
        sourceIds: ['murray-2003-rdt', 'sturdevant-operative', 'phillips-materials'],
      },
      {
        id: 'rest-liners-bases-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مقایسه مواد: ادهزیو تنهایی، RMGI، Ca(OH)2 و بیوسرامیک‌های MTA/Biodentine', en: '2. Material Comparison: Adhesive Alone, RMGI, Ca(OH)2 & Calcium Silicates' },
        body: {
          fa: 'انتخاب ماده محافظ بر پایه وجود یا عدم اکسپوز پالپ، رطوبت حفره و موقعیت زیبایی دندان صورت می‌گیرد.',
          en: 'Biomaterial choice depends on pulp exposure vs. intact deep dentin, hemostasis capability, and coronal esthetics.',
        },
        bullets: [
          {
            fa: 'حفره کم‌عمق تا متوسط (RDT >= ~۱ تا ۱.۵ میلی‌متر): سیل با ادهزیو به تنهایی (به‌خصوص سلف‌اچ ملایم یا 10-MDP یونیورسال) بهترین و بدون‌نشت‌ترین محافظت پالپ است.',
            en: 'Shallow-to-moderate cavities (RDT >= ~1–1.5 mm): sealing directly with dental adhesive (selective enamel etch + mild self-etch/universal) provides optimal pulpal protection without extra liners.',
          },
          {
            fa: 'حفره عمیق بدون اکسپوز (برداشت انتخابی عاج پوسیده روی کف پالپال): لایه نازک RMGI روی کف عمیق، یا در صورت نیاز به لاینر Ca(OH)2 سخت‌شونده نقطه‌ای، بلافاصله روی Ca(OH)2 با RMGI پوشانده شود زیرا Ca(OH)2 حلالیت بالا و ریزنشت «نقص تونلی» دارد.',
            en: 'Deep unexposed cavity (including selective removal floor): place RMGI liner or, if pinpoint setting Ca(OH)2 is used, immediately seal over Ca(OH)2 with RMGI because Ca(OH)2 suffers from high solubility, washout, and tunnel defects.',
          },
          {
            fa: 'اکسپوز پالپ زنده با خونریزی قابل کنترل (AAE 2021): سیمان‌های سیلیکات کلسیم هیدرولیک (MTA یا Biodentine) به عنوان استاندارد معاصر پالپ‌کپ مستقیم؛ پل عاجی ضخیم‌تر، یکنواخت‌تر و با حلالیت بسیار کمتر نسبت به Ca(OH)2 ایجاد می‌کنند.',
            en: 'Controllable vital pulp exposure (AAE 2021): hydraulic calcium silicate cements (MTA/Biodentine) supersede Ca(OH)2 for direct pulp capping, producing tighter seals, minimal washout, and more complete reparative dentin bridges.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'murray-2003-rdt', 'phillips-materials', 'iccc-caries-removal-2016'],
      },
      {
        id: 'rest-liners-bases-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها: پالپ غیرزنده، اوژنول زیر رزین و لکه بیسموت اکساید', en: '3. Contraindications: Necrosis, Eugenol (ZOE) & Bismuth Oxide Staining' },
        body: {
          fa: 'دو ناسازگاری شیمیایی-زیبایی مهم و یک محدودیت تشخیصی قطعی باید پیش از انتخاب لاینر یا بیس کنترل شوند.',
          en: 'Two material incompatibilities and strict pulpal diagnostic limits must be screened before placing any liner or base.',
        },
        bullets: [
          {
            fa: 'التهاب برگشت‌ناپذیر/نکروز/خونریزی مهارنشدنی پالپ: ادامه به پوشش ساده پالپ شکست درمان و آبسه می‌سازد (نیاز به پالپوتومی یا درمان ریشه).',
            en: 'Irreversible pulpitis, necrosis, or non-hemostatic bleeding: simple capping is contraindicated (escalate to pulpotomy or NSRCT).',
          },
          {
            fa: 'بیس ZOE زیر کامپوزیت: اوژنول آزاد پلیمریزاسیون رزین و ادهزیو را مهار می‌کند و حاشیه ترمیم را نرم می‌سازد.',
            en: 'ZOE bases beneath resin composites: eugenol inhibits free-radical polymerization and softens overlying resin.',
          },
          {
            fa: 'MTA حاوی بیسموت اکساید در دندان‌های قدامی یا ناحیه لبخند: برهم‌کنش بیسموت اکساید با کلاژن عاج و NaOCl/نور باعث تغییر رنگ تیره خاکستری-قهوه‌ای تاج می‌شود؛ از فرمولاسیون‌های فاقد بیسموت (مانند Biodentine یا MTA با زیرکونیا/تانتالیوم اکساید) استفاده کنید.',
            en: 'Bismuth-oxide MTA in anterior esthetic zones: bismuth oxide reacts with dentin collagen, NaOCl, and light to stain teeth gray-brown; choose bismuth-free calcium silicates (e.g., Biodentine or zirconium/tantalum-oxide formulations).',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'rest-liners-bases-sec-patient',
        domain: 'patientAssessment',
        completenessStatus: 'not-applicable',
        title: { fa: '۴. ارزیابی بیمار (غیرقابل اعمال برای ماده — ارجاع به پروسیجر)', en: '4. Patient Assessment (Not Applicable to Standalone Material — See Procedure Guides)' },
        body: {
          fa: 'تست‌های حیات پالپ، رادیوگرافی بایت‌وینگ، ارزیابی درد شبانه و رضایت آگاهانه بیمار پیش از تراش در راهنمای پروسیجر «تراش محافظه‌کارانه حفره» و راهنماهای VPT اندودانتیکس انجام می‌شود. این راهنما بر انتخاب ماده محافظ پالپ، هموستاز و سازگاری با ترمیم نهایی تمرکز دارد.',
          en: 'Baseline pulp sensibility testing, bitewings, pain triage, and consent belong in procedural guides (Cavity Preparation and Endodontic VPT). This material guide focuses on biomaterial selection, RDT thresholds, hemostasis protocol, and restorative compatibility.',
        },
      },
      {
        id: 'rest-liners-bases-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ایزولاسیون، هموستاز و اختلاط طبق IFU', en: '5. Asepsis, Hemostasis Solutions & IFU Mixing Prep' },
        body: {
          fa: 'در تمام کاربردهای مستقیم روی پالپ یا نزدیک آن، رابردم، سالین/NaOCl استریل و ابزار استریل جهت قرارگیری دقیق الزامی هستند.',
          en: 'Rubber dam isolation, sterile saline/NaOCl hemostatic agents, and sterile placement carriers are prerequisites for deep pulp-protection biomaterials.',
        },
        bullets: [
          {
            fa: 'آماده کردن رابردم پیش از اکسپوز، سالین یا NaOCl استریل (مطابق IFU/پروتکل) روی پلت پنبه برای هموستاز و ابزار تمیز توپی/کریر.',
            en: 'Verify rubber dam seal, stage sterile saline or NaOCl damp pellets for hemostasis, and inspect ball applicator / bioceramic carrier.',
          },
          {
            fa: 'رعایت دقیق نسبت اختلاط، زمان ست شدن اولیه و امکان یا عدم امکان اچ فوری (مانند نیاز برخی MTAهای کلاسیک به زمان ست چندساعته در برابر Biodentine یا بیوسرامیک‌های پرست/سریع طبق IFU).',
            en: 'Check IFU for exact liquid-powder mixing, initial setting time, and whether immediate etching/composite layering is permitted or requires a protective RMGI cap.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-liners-bases-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی بالینی هموستاز، نقطه‌گذاری و ساندویچ محافظ', en: '6. Hemostasis Verification, Pinpoint Placement & Protective Sealing Workflow' },
        body: {
          fa: 'موفقیت لاینرها و مواد VPT وابسته به دو شرط غیرقابل مذاکره است: کنترل کامل خونریزی بدون لخته ضخیم روی پالپ و تمیز ماندن صددرصدی دیواره‌های عاجی و مینایی پیرامون برای باندینگ.',
          en: 'Biomaterial success hinges on two non-negotiable rules: achieving complete hemostasis without a thick intervening blood clot, and keeping 100% of peripheral DEJ and enamel margins spotless for definitive bonding.',
        },
        bullets: [
          {
            fa: 'گام ۱ (هموستاز در اکسپوز — AAE 2021): شستشوی آرام با سالین یا پلت آغشته به NaOCl با فشار ملایم برای چند دقیقه تا توقف کامل خونریزی؛ هرگونه لخته ضخیم مانع تماس بیوسرامیک با بافت زنده پالپ می‌شود.',
            en: 'Step 1 (Hemostasis if exposed — AAE 2021): gently flush and apply light pressure with saline or NaOCl-moistened cotton pellet until bleeding stops completely; remove thick blood clots blocking biomaterial-pulp contact.',
          },
          {
            fa: 'گام ۲ (قرارگیری دقیق در نقطه عمیق): نشاندن بیوسرامیک (MTA/Biodentine) روی محل اکسپوز و عاج مجاور (یا نقطه‌گذاری کوچک Ca(OH)2 سخت‌شونده روی عمیق‌ترین نقطه بدون اکسپوز) با ضخامت مناسب IFU، بدون کشیدن روی دیواره‌ها.',
            en: 'Step 2 (Targeted Placement): apply calcium silicate cement gently over the exposure (or pinpoint setting Ca(OH)2 on the deepest unexposed pulpal point) without spreading onto cavity walls.',
          },
          {
            fa: 'گام ۳ (پوشش RMGI و پاکسازی محیط): پس از سخت‌شدن اولیه مطابق IFU (و اجباراً روی هرگونه Ca(OH)2)، قرارگیری لایه نازک RMGI جهت محافظت در برابر شستشو و اسید اچ، سپس تراش/پاک کردن ۱۰۰٪ دیواره‌های محیطی DEJ و مینا با اکسکاویتور/فرز پیش از باندینگ و ترمیم فوری تاجی.',
            en: 'Step 3 (RMGI Seal & Peripheral Cleanup): once initially set per IFU (mandatory over any Ca(OH)2), cap with thin RMGI against etchant washout, confirm peripheral DEJ/enamel walls are 100% residue-free, and bond definitive coronal seal immediately.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-liners-bases-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت لاینر و پاک بودن حاشیه محیطی DEJ', en: '7. Liner Coverage & Peripheral DEJ Bonding Quality Control' },
        body: {
          fa: 'حذف کوچک‌ترین ذره لاینر Ca(OH)2 یا بیوسرامیک از روی لبه مینایی و DEJ برای جلوگیری از ریزنشت بعدی الزامی است.',
          en: 'Inspecting peripheral walls under magnification ensures zero liner residue compromises the definitive coronal adhesive seal.',
        },
        bullets: [
          {
            fa: 'نقطه عمیق پالپال یا محل اکسپوز کاملاً توسط بیوسرامیک/RMGI مهروموم شده و بدون حباب باشد، و ۱۰۰٪ حاشیه محیطی مینا و DEJ تمیز و دست‌نخورده برای باندینگ آماده باشد.',
            en: 'Deepest pulpal spot/exposure is hermetically sealed void-free while 100% of peripheral DEJ and enamel walls remain clean and uncontaminated.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'rest-liners-bases-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در کاربرد لاینر و بیس', en: '8. Common Liner & Base Errors' },
        body: {
          fa: 'مالیدن Ca(OH)2 روی کل کف و دیواره‌ها، گذاشتن بیوسرامیک روی خونریزی فعال و مصرف بیس ZOE زیر کامپوزیت رایج‌ترین خطاهای پرهزینه هستند.',
          en: 'Blanketing entire cavities with soluble Ca(OH)2, capping active hemorrhage, and placing ZOE under composite remain frequent avoidable failures.',
        },
        bullets: [
          {
            fa: 'پوشاندن سطح وسیع عاج با هیدروکسید کلسیم بدون کاپ RMGI که طی ماه‌ها حل شده و ترمیم را زیر بار اکلوزال خالی می‌گذارد.',
            en: 'Over-lining broad dentin with unsealed Ca(OH)2, which dissolves over time and undermines restoration support.',
          },
          {
            fa: 'شستشو با اسید فسفریک ۳۷٪ روی بیوسرامیک تازه‌گذاشته پیش از رسیدن به سختی مجاز IFU، یا جا گذاشتن ذرات لاینر روی حاشیه کاووسورفیس.',
            en: 'Rinsing phosphoric acid over unset calcium silicate before IFU set threshold or leaving liner specks on cavosurface margins.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-liners-bases-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی خونریزی مقاوم پالپ و شستشوی زودهنگام بیوسرامیک', en: '9. Troubleshooting Refractory Bleeding & Washout Risk' },
        body: {
          fa: 'ناتوانی در کنترل خونریزی پالپ علامت تشخیصی کلینیکی بسیار مهمی است که نشانه التهاب عمیق‌تر بافت تاجی می‌باشد.',
          en: 'Refractory pulpal bleeding is an intraoperative diagnostic sign indicating deeper coronal pulp inflammation.',
        },
        bullets: [
          {
            fa: 'تداوم خونریزی از محل اکسپوز پس از چند دقیقه فشار سالین/NaOCl (هموستاز ناموفق طبق AAE 2021): بافت سطحی ملتهب را تا عمق پالپوتومی جزئی (Cvek) یا کامل با فرز الماسی استریل پرسرعت و آب/سالین بردارید تا به بافت سالم با خونریزی قابل کنترل برسید یا درمان ریشه انجام دهید.',
            en: 'Persistent bleeding despite saline/NaOCl hemostasis (AAE 2021): do not cap active bleeders; escalate to partial or full pulpotomy using a sterile high-speed diamond under coolant until healthy hemostasis is achieved, or proceed to NSRCT.',
          },
          {
            fa: 'آلودگی اتفاقی مینا با ذرات لاینر/RMGI: پاک کردن مکانیکی آرام با اکسکاویتور تیز یا فرز کارباید بسیار کوچک پیش از اچ انتخابی مینا.',
            en: 'Stray liner/RMGI specks on enamel margins: remove mechanically with a sharp excavator or fine bur prior to selective enamel etching.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'rest-liners-bases-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی زیستی و شیمیایی (SDS / IFU): قلیاییت بالا و زمان ست', en: '10. Biological & Chemical Safety (SDS / IFU): High Alkalinity & Setting' },
        body: {
          fa: 'محصولات کلسیم هیدروکساید و سیلیکات کلسیم پس از مخلوط شدن pH قلیایی بسیار بالا (~۱۱–۱۲+) دارند که تماس مستقیم طولانی آن با مخاط یا چشم می‌تواند تحریک سوزاننده ایجاد کند.',
          en: 'Mixed calcium hydroxide and hydraulic calcium silicate cements exhibit strongly alkaline pH, demanding mucosal/ocular protection and strict adherence to IFU setting instructions.',
        },
        bullets: [
          {
            fa: 'شستشوی فوری مخاط/چشم با آب طبق SDS در تماس تصادفی؛ جلوگیری از تماس RMGI حاوی HEMA با پالپ اکسپوزشده زنده.',
            en: 'Irrigate accidental eye/mucosal contact per SDS; never apply HEMA-containing RMGI directly onto vital exposed pulp.',
          },
          {
            fa: 'زمان دقیق میکس، ویسکوزیته و زمان انتظار پیش از شستشو یا کیور روی MTA/Biodentine تنها از IFU رسمی همان برند پیروی شود.',
            en: 'Follow brand IFU strictly for mixing speed, hydration liquid, initial setting time, and restorative timing.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'rest-liners-bases-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی عمق/اکسپوز، ماده VPT و برنامه پیگیری حیات پالپ', en: '11. Documenting Depth, Biomaterial & Pulp Vitality Recall' },
        body: {
          fa: 'قید دقیق نوع کپینگ (غیرمستقیم یا مستقیم)، برند بیوسرامیک (مثلاً فاقد بیسموت) و تایید هموستاز برای پیگیری حیات پالپ و پیشگیری از اشتباه تشخیصی در رادیوگرافی ضروری است.',
          en: 'Charting indirect vs. direct capping, exact biomaterial brand (e.g., non-staining formula), hemostasis verification, and scheduled pulp vitality tests ensures proper longitudinal follow-up.',
        },
        bullets: [
          {
            fa: 'ثبت عمق تخمینی یا اکسپوز پالپ، زمان کنترل خونریزی، ماده (Biodentine/MTA/Ca(OH)2 + RMGI)، سیل فوری تاجی و برنامه ارزیابی سرما/EPT و رادیوگرافی پیگیری.',
            en: 'Document lesion depth/exposure, hemostasis method, biomaterial + RMGI cap, immediate coronal seal, and planned vitality/radiographic follow-up.',
          },
        ],
        sourceIds: ['aae-vpt-2021', 'murray-2003-rdt'],
      },
    ],
    checklistSections: [
      {
        id: 'rest-lb-sec-1',
        title: { fa: 'بخش ۱: انتخاب ماده بر مبنای RDT، زیبایی و بازرسی پک', en: 'Section 1: Biomaterial Selection by RDT, Esthetics & Inspection' },
        items: [
          {
            id: 'rest-lb-p1',
            text: {
              fa: 'تعیین نیاز بر اساس RDT (ادهزیو در کم‌عمق/متوسط؛ RMGI/نقطه‌ای Ca(OH)2+RMGI در عمیق؛ بیوسرامیک بدون بیسموت در قدامی/اکسپوز)',
              en: 'Select by RDT (adhesive alone if shallow/mod; RMGI or Ca(OH)2+RMGI if deep; bismuth-free calcium silicate if exposed/anterior)',
            },
            materialRef: 'mat-mta',
            critical: true,
            sourceRef: 'murray-2003-rdt',
          },
          {
            id: 'rest-lb-p2',
            text: {
              fa: 'بررسی سلامت بسته‌بندی ضد رطوبت، تاریخ انقضا و نبود سمان اوژنول‌دار (ZOE) زیر ترمیم رزین',
              en: 'Verify moisture-barrier packaging, expiration, and strict exclusion of ZOE beneath resin composites',
            },
            critical: true,
          },
        ],
      },
      {
        id: 'rest-lb-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی رابردم، هموستاز و اختلاط IFU', en: 'Section 2: Rubber Dam, Hemostasis Agents & IFU Mixing Prep' },
        items: [
          {
            id: 'rest-lb-eq1',
            text: {
              fa: 'تایید رابردم بدون نشت پیش از اکسپوز، آماده‌داشتن سالین/NaOCl استریل و ابزار استریل مطابق IFU ماده',
              en: 'Confirm leak-free rubber dam, stage sterile saline/NaOCl hemostatic pellets, and check brand IFU mixing/set times',
            },
            instrumentRef: 'inst-rubber-dam-forceps',
            critical: true,
            sourceRef: 'aae-vpt-2021',
          },
        ],
      },
      {
        id: 'rest-lb-sec-3',
        title: { fa: 'بخش ۳: هموستاز، قرارگیری نقطه‌ای، سیل RMGI و پاکسازی محیط', en: 'Section 3: Hemostasis, Pinpoint Placement, RMGI Seal & Clean DEJ' },
        items: [
          {
            id: 'rest-lb-s1',
            text: {
              fa: 'در اکسپوز: شستشو با سالین/NaOCl و حصول هموستاز کامل بدون لخته ضخیم پیش از قرارگیری MTA/Biodentine',
              en: 'If exposed: verify complete saline/NaOCl hemostasis with zero thick clot before seating calcium silicate cement',
            },
            materialRef: 'mat-naocl',
            critical: true,
            sourceRef: 'aae-vpt-2021',
          },
          {
            id: 'rest-lb-s2',
            text: {
              fa: 'جایگذاری دقیق بیوسرامیک یا Ca(OH)2 نقطه‌ای روی عمیق‌ترین ناحیه و پوشش‌دهی Ca(OH)2 با RMGI؛ پاکسازی ۱۰۰٪ دیواره‌های DEJ و مینا',
              en: 'Place bioceramic or pinpoint Ca(OH)2 strictly on deepest point, cap Ca(OH)2 with RMGI, and clean 100% of DEJ/enamel walls',
            },
            materialRef: 'mat-rmgi',
            critical: true,
          },
        ],
      },
      {
        id: 'rest-lb-sec-4',
        title: { fa: 'بخش ۴: ایمنی شیمیایی (SDS)، سیل فوری تاجی و مستندسازی', en: 'Section 4: Chemical Safety (SDS), Immediate Seal & Follow-Up Charting' },
        items: [
          {
            id: 'rest-lb-doc1',
            text: {
              fa: 'اجرای سیل فوری تاجی با رعایت حفاظت قلیایی SDS و ثبت نوع پالپ‌کپ، ماده (و وضعیت غیربیسموتی) و پیگیری تست حیات',
              en: 'Place immediate coronal seal respecting alkaline SDS precautions, and document pulp-cap type, biomaterial, and vitality recall',
            },
            critical: true,
          },
        ],
      },
    ],
    preparationChecklist: [
      {
        id: 'rest-lb-p1',
        text: {
          fa: 'تایید زنده بودن پالپ و تخمین RDT (ادهزیو در کم‌عمق/متوسط؛ محافظت بیوسرامیک/RMGI در عمیق < ۰.۵–۱ میلی‌متر)',
          en: 'Confirm vital pulp status and RDT (adhesive alone if shallow/moderate; bioceramic/RMGI protection if deep < ~0.5–1 mm)',
        },
        critical: true,
      },
      {
        id: 'rest-lb-p2',
        text: {
          fa: 'نصب رابردم بدون نشت، بررسی تاریخ انقضا و انتخاب بیوسرامیک بدون بیسموت اکساید در دندان قدامی',
          en: 'Verify rubber dam isolation, expiration, and choose bismuth-free calcium silicate in anterior esthetic zones',
        },
        materialRef: 'mat-mta',
      },
    ],
    procedureChecklist: [
      {
        id: 'rest-lb-s1',
        text: {
          fa: 'در اکسپوز نقطه‌ای: حصول هموستاز کامل با سالین/NaOCl ملایم بدون باقی ماندن لخته ضخیم (AAE 2021)',
          en: 'If pinpoint exposure: achieve complete hemostasis using sterile saline/controlled NaOCl without thick clot (AAE 2021)',
        },
        critical: true,
      },
      {
        id: 'rest-lb-s2',
        text: {
          fa: 'قرارگیری بیوسرامیک (MTA/Biodentine) یا Ca(OH)2 نقطه‌ای صرفاً روی عمیق‌ترین نقطه پالپال',
          en: 'Place bioceramic or setting Ca(OH)2 strictly as a pinpoint spot over deepest pulpal zone',
        },
        materialRef: 'mat-mta',
        critical: true,
      },
      {
        id: 'rest-lb-s3',
        text: {
          fa: 'پوشش لاینر Ca(OH)2 با RMGI و رعایت زمان ست اولیه بیوسرامیک طبق IFU پیش از اچ و باند',
          en: 'Seal over Ca(OH)2 liner with thin RMGI (and verify calcium silicate IFU initial set) prior to etching/bonding',
        },
        materialRef: 'mat-rmgi',
      },
      {
        id: 'rest-lb-s4',
        text: {
          fa: 'پاکسازی ۱۰۰٪ دیواره‌های محیطی DEJ و مینا از هرگونه ذره لاینر پیش از سیل فوری تاجی',
          en: 'Verify peripheral DEJ dentin and enamel walls are 100% free of liner residue before immediate coronal seal',
        },
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'محافظت کامل نقطه عمیق یا اکسپوز همراه با ۱۰۰٪ حاشیه محیطی DEJ و مینای تمیز برای سیل چسبنده.',
        en: 'Deepest pulpal spot/exposure sealed while 100% of peripheral DEJ and enamel margins stay clean for bonding.',
      },
    ],
    troubleshooting: [
      {
        fa: 'خونریزی مقاوم پس از اکسپوز: عدم کپینگ روی خونریزی فعال؛ ارتقاء به پالپوتومی جزئی/کامل یا درمان ریشه (AAE 2021).',
        en: 'Persistent exposure bleeding: escalate to partial/full pulpotomy or endodontic therapy rather than capping active bleeding (AAE 2021).',
      },
    ],
    documentation: [
      {
        fa: 'ثبت کپینگ مستقیم/غیرمستقیم، هموستاز، ماده (Biodentine/MTA/Ca(OH)2 + RMGI) و برنامه پیگیری تست حیات پالپ.',
        en: 'Document indirect/direct pulp cap, hemostasis, biomaterial used, and planned pulp vitality recall.',
      },
    ],
    warnings: [
      {
        fa: 'سمان‌های اوژنول‌دار (ZOE) زیر رزین کامپوزیت و MTA حاوی بیسموت اکساید در دندان قدامی (ریسک تغییر رنگ تاجی) ممنوع‌اند.',
        en: 'Never place ZOE beneath composite resin, and avoid bismuth-oxide MTA in esthetic anterior crowns due to coronal staining.',
      },
    ],
    safetyNotes: [
      {
        fa: 'RMGI را مستقیماً روی پالپ باز نگذارید؛ مخلوط‌های قلیایی Ca(OH)2/بیوسرامیک را از چشم و مخاط دور نگه داشته و دقیقاً طبق IFU عمل کنید.',
        en: 'Never place RMGI onto exposed pulp; shield eyes/mucosa from alkaline pastes and follow product IFU setting times.',
      },
    ],
    commonMistakes: [
      {
        fa: 'گسترش Ca(OH)2 روی دیواره‌های باندینگ یا گذاشتن بیس بدون پوشش RMGI که به حلالیت و نقص تونلی منتهی می‌شود.',
        en: 'Spreading soluble Ca(OH)2 across bonding walls or omitting protective RMGI seal over Ca(OH)2.',
      },
    ],
    sourceIds: ['murray-2003-rdt', 'aae-vpt-2021', 'iccc-caries-removal-2016', 'sturdevant-operative', 'phillips-materials', 'manufacturer-ifu-unverified'],
    tags: ['liner', 'base', 'rdt', 'mta', 'biodentine', 'pulp protection', 'لاینر', 'بیوسرامیک'],
  }),
];
