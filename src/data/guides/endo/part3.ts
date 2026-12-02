import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ENDODONTICS_GUIDES_PART3: ClinicalGuide[] = [
  buildGuide({
    id: 'endo-instruments',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع ابزارهای تخصصی اندودانتیکس',
      en: 'Endodontic Instruments Reference',
    },
    englishTerminology: 'Hand Files, Rotary Systems & Diagnostic Tools',
    summary: {
      fa: 'مرجع علمی ابزارشناسی اندودانتیکس شامل استانداردسازی ISO (قطر D0، تیپر ۰.۰۲ و کد رنگ)، مقایسه ساختار و حرکت برشی K-File، C-Pilot و Hedstrom، متالورژی فایل‌های NiTi، گیتس گلیدن، معیارهای خستگی فلز و اصول استریلیزاسیون.',
      en: 'Comprehensive endodontic instrument reference covering ISO standardization (D0 tip, 0.02 taper, color bands), K-file vs. C-Pilot vs. Hedstrom flute geometry and cutting motions, NiTi metallurgy, Gates-Glidden burs, fatigue inspection, and reprocessing.',
    },
    description: {
      fa: 'شناخت دقیق طراحی مهندسی، تفاوت آلیاژ استنلس استیل و نیکل-تیتانیوم (مارتنزیتی/آستنیتی)، روش صحیح حرکت هر ابزار دستی و روتاری، پیشگیری از شکستگی و اصول پاکسازی و استریلیزاسیون.',
      en: 'Engineering classification, stainless steel vs. heat-treated NiTi alloy behavior, motion kinematics, fracture inspection criteria, and sterile reprocessing for endodontic hand and rotary instruments.',
    },
    purpose: {
      fa: 'انتخاب دقیق ابزار متناسب با آناتومی و کلسیفیکاسیون کانال، اجرای حرکت برشی ایمن هر ابزار و جلوگیری از شکستگی داخل کانالی یا انتقال آلودگی.',
      en: 'Select the right instrument design and alloy for canal anatomy, apply safe cutting kinematics, and prevent instrument separation or cross-infection.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'Activity',
    indications: [
      { fa: 'کاوش دهانه کانال و تشخیص کلسیفیکاسیون (DG-16)، ایجاد Glide Path و تعیین طول کارکرد (K-File / C-Pilot)', en: 'Orifice negotiation (DG-16), glide path creation and working length measurement (K-File / C-Pilot)' },
      { fa: 'حذف گوتاپرکا یا بافت نرم و شکل‌دهی مکانیکی دیواره (H-File با حرکت کششی، فایل‌های NiTi کنترل گشتاور)', en: 'Gutta-percha/debris pull-stroke retrieval (H-File) and curved canal shaping (torque-controlled NiTi)' },
    ],
    contraindications: [
      { fa: 'چرخاندن فایل هدستروم (H-File) به صورت دورانی در کانال تنگ (موجب قفل شدن و شکست فوری می‌شود)', en: 'Rotating Hedstrom files inside constricted canals (deep helical flutes lock and snap rapidly)' },
      { fa: 'استفاده مجدد از فایل‌های کاوش ظریف (#06 تا #10)، فایل‌های #15 خم‌شده/زنگ‌زده یا فایل‌های NiTi دارای بازشدگی شیار (Unwinding) یا خارج از محدودیت IFU', en: 'Reusing single-use fine scouting files (#06–#10), deformed/corroded #15+ stainless files, or NiTi instruments with unwound flutes or beyond IFU limits' },
    ],
    requiredInstruments: [
      { fa: 'اکسپلورر دو سر زاویه‌دار DG-16 و قاشقک ساق‌بلند اندو', en: 'Double-ended DG-16 endodontic explorer and long-shank endo spoon excavator' },
      { fa: 'فایل‌های دستی استنلس استیل: K-File، K-Flex، C-Pilot / C+ File و Hedstrom (H-File)', en: 'Stainless steel hand files: K-files, K-flex, stiffer C-Pilot/C+ files, and Hedstrom (H-files)' },
      { fa: 'گیتس گلیدن (#1 تا #4 با نوک غیربرنده شعله‌ای) یا اوریفیس اپنر NiTi', en: 'Gates-Glidden drills (#1–#4 flame-shaped safe tip) or NiTi orifice openers' },
      { fa: 'فایل‌های شکل‌دهنده NiTi چرخشی یا رسیپروکال با تیپر متغیر/ثابت و استاپ‌های سیلیکونی دقیق', en: 'Heat-treated rotary or reciprocating NiTi shaping files with matched silicone depth stops' },
      { fa: 'اپکس لوکیتور الکترونیک، خط‌کش میلی‌متری اندو و تیپ‌های اولتراسونیک غیربرنده', en: 'Electronic apex locator, endo gauge, and specialized endodontic ultrasonic tips' },
    ],
    instrumentRefs: ['inst-endo-files', 'inst-dg16', 'inst-mirror-pliers'],
    materials: [
      { fa: 'استاپ‌های سیلیکونی کد رنگی، اسفنج استریل تمیزکننده فایل و محلول شوینده آنزیمی جهت پردازش پس از کار', en: 'Color-coded silicone stops, sterile endo clean-stand foam, and enzymatic instrument cleaner' },
      { fa: 'ژل EDTA جهت روان‌کاری حین کاوش دستی و محلول نرمال سالین/الکل جهت تمیزکردن شیارها (نه خیساندن طولانی در NaOCl)', en: 'EDTA gel lubricant for scouting and sterile wipe/enzymatic bath (avoid prolonged NaOCl immersion)' },
    ],
    materialRefs: ['mat-edta'],
    equipmentPreparation: [
      { fa: 'تست هم‌محوری چرخش فایل در هد هندپیس روتاری (نبود لرزش نوک یا Run-out) و بررسی نور کافی زیر لوپ', en: 'Check rotary file concentricity (zero tip wobble) in endomotor head and prepare bright coaxial magnification' },
      { fa: 'جداسازی محل قرارگیری فایل‌های مستعمل از فایل‌های استریل و بررسی عملکرد تیغه تیز یا استریل پوچ‌ها', en: 'Segregate used vs. unused instruments on the clean-stand and verify pouch sterilization indicators' },
    ],
    contentSections: [
      {
        id: 'endo-inst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. استانداردسازی ISO و کالبدشناسی فایل اندودانتیکس', en: '1. ISO Standardization & Endodontic File Geometry' },
        body: {
          fa: 'طبق استاندارد ISO ۳۶۳۰، فایل‌های دستی استاندارد دارای طول بخش برنده ۱۶ میلی‌متر (از D0 در نوک تا D16 در انتهای شیارها) و شیب ثابت ۰.۰۲ میلی‌متر به ازای هر میلی‌متر طول هستند. بنابراین شماره فایل نشان‌دهنده قطر نوک (D0) بر حسب صدم میلی‌متر است (برای مثال فایل #25 دارای قطر نوک ۰.۲۵ میلی‌متر و قطر D16 برابر با ۰.۵۷ میلی‌متر است).',
          en: 'Under ISO 3630 standards, conventional hand files feature a 16 mm cutting flute length (D0 tip to D16) with a constant 0.02 mm/mm taper. The file number equals tip diameter (D0) in hundredths of a millimeter (e.g., #25 has D0 = 0.25 mm and D16 = 0.57 mm).',
        },
        clinicalNote: {
          fa: 'چرخه ۶ رنگ استاندارد ISO برای یادآوری سریع کنار یونیت: سفید (۱۵/۴۵/۹۰)، زرد (۲۰/۵۰/۱۰۰)، قرمز (۲۵/۵۵/۱۱۰)، آبی (۳۰/۶۰/۱۲۰)، سبز (۳۵/۷۰/۱۳۰)، سیاه (۴۰/۸۰/۱۴۰)؛ رنگ‌های تکمیلی ریزتر شامل صورتی (#06)، خاکستری (#08) و بنفش (#10) است.',
          en: 'ISO 6-color repeating band cycle: White (15/45/90), Yellow (20/50/100), Red (25/55/110), Blue (30/60/120), Green (35/70/130), Black (40/80/140); sub-15 scouting sizes use Pink (#06), Gray (#08), and Purple (#10).',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-inst-sec-design',
        domain: 'indications',
        title: { fa: '۲. تفاوت طراحی، آلیاژ و حرکت مجاز هر خانواده ابزار', en: '2. Instrument Families, Metallurgy & Authorized Kinematics' },
        body: {
          fa: 'ساختار مقطع و فرآیند تولید (پیچش در مقابل تراش‌کاری) تعیین می‌کند یک فایل باید با حرکت رفت‌وبرگشتی چرخشی، فشار متعادل یا کشش خطی به کار رود.',
          en: 'Cross-sectional geometry and manufacturing method (twisted blank vs. ground spiral vs. heat-treated NiTi) dictate safe cutting kinematics.',
        },
        bullets: [
          {
            fa: 'K-File و K-Flex: ساخته‌شده از پیچاندن سیم مربع یا لوزی استنلس استیل؛ ایمن برای حرکت Watch-Winding (چرخش رفت‌وبرگشتی ۳۰–۶۰ درجه). برای تکنیک Balanced Force در کانال‌های خمیده، فایل‌های دارای نوک اصلاح‌شده غیربرنده (مانند Flex-R / Batt-Tip) خطر پله‌سازی را کاهش می‌دهند.',
            en: 'K-File & K-Flex: twisted square/rhomboid stainless-steel shafts suited for gentle watch-winding (30–60° oscillation); for Roane’s Balanced Force technique in curved canals, modified non-cutting transition-tip files (e.g., Flex-R / Batt-style tips) prevent outer-wall ledging.',
          },
          {
            fa: 'C-Pilot / C+ Files: فایل‌های استنلس استیل با استحکام خمشی بالاتر در محور تاجی-میانی برای نفوذ کنترل‌شده به کانال‌های کلسیفیه یا تنگ بدون تا شدن بدنه.',
            en: 'C-Pilot / C+ Files: stiffened stainless-steel carbon/heat-treated files designed to resist buckling when negotiating calcified orifices.',
          },
          {
            fa: 'Hedstrom (H-File): با تراش شیار عمیق از مفتول گرد ساخته می‌شود (لبه برنده بسیار تیز رو به تاج)؛ منحصراً برای حرکت کششی خطی روی دیواره‌ها یا خروج گوتاپرکا است و هرگز نباید چرخانده شود.',
            en: 'Hedstrom (H-File): ground from round blank into aggressive coronally angled flutes; cut strictly on pull-stroke withdrawal—rotating binds flutes and snaps the core.',
          },
          {
            fa: 'فایل‌های NiTi چرخشی و رسیپروکال (آلیاژ مارتنزیتی/حرارت‌دیده): مدول الاستیسیته بسیار پایین و سوپرالاستیسیته برای پیروی از انحنای کانال بدون صاف کردن مسیر؛ نیازمند اندوموتور کنترل گشتاور و پیروی دقیق از IFU سیستم.',
            en: 'NiTi Rotary/Reciprocating Systems: superelastic and heat-treated martensitic alloys follow curved anatomy without transportation, requiring torque-limited motors per manufacturer IFU.',
          },
          {
            fa: 'گیتس گلیدن (#1 تا #6): فرزهای ساق‌بلند با نوک غیربرنده و ناحیه شکست ایمن نزدیک شفت (نزدیک به هندپیس) جهت پیش‌گشادی یک‌سوم تاجی؛ باید با حرکت برسینگ دور از فورکیشن استفاده شوند.',
            en: 'Gates-Glidden Drills (#1–#6): safe-tipped coronal pre-flaring burs engineered to fracture near the shank (away from apex) if bound; keep away from furcal danger zones.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'roane-1985-balanced-force'],
      },
      {
        id: 'endo-inst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. معیارهای خستگی فلز و محدودیت‌های استفاده مجدد', en: '3. Metal Fatigue Criteria & Reuse Limitations' },
        body: {
          fa: 'فایل‌های NiTi اغلب پیش از شکستگی ناشی از خستگی خمشی هیچ علامت ظاهری در شیارها نشان نمی‌دهند؛ بنابراین شمارش کاربرد در کانال‌های خمیده از اتکای صرف به دید ظاهری مهم‌تر است.',
          en: 'Cyclic flexural fatigue inside curved canals can fracture NiTi instruments without visible flute unwinding; tracking usage cycles complements magnification inspection.',
        },
        bullets: [
          {
            fa: 'نشانه‌های ظاهری خطر در هر فایل: بازشدگی گام شیارها، فشردگی غیرطبیعی شیارها، تغییررنگ یا نقاط براق متمرکز، خم شدن تیز و باقی‌ماندن آثار خوردگی شیمیایی.',
            en: 'Visual red flags mandating immediate disposal: stretched/compressed flute pitch, shiny localized stress marks, permanent tip kinks, or chemical pitting.',
          },
          {
            fa: 'پس از صاف شدن انحنای نوک فایل دستی با انبر، نقطه تاشدگی به شدت شکننده می‌شود و نباید دوباره وارد کانال گردد.',
            en: 'Straightening a sharply kinked hand file creates work-hardened fragility—always replace rather than bend back.',
          },
        ],
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-inst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. تست هم‌محوری چرخش و آماده‌سازی استند فایل‌ها', en: '4. Concentric Spin Check & Clean-Stand Staging' },
        body: {
          fa: 'پیش از تماس با عاج، آزمایش چرخش فایل در هد اندوموتور (نبود انحراف نوک) و تنظیم استاپ عمود بر محور فایل روی خط‌کش اندو ضروری است.',
          en: 'Check concentric chuck spin in the endomotor outside the mouth and align silicone depth stops perpendicular to the shaft on an endo gauge.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-inst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. اصول ارگونومیک کاربری و حرکات برشی مجاز', en: '5. Ergonomic Handling & Authorized Cutting Kinematics' },
        body: {
          fa: 'هماهنگی طراحی ابزار با حرکت دستی یا چرخشی مناسب، کارایی برش عاج را حفظ کرده و از گیر کردن ناگهانی نوک فایل پیشگیری می‌کند.',
          en: 'Matching each alloy and cross-section to its intended motion prevents screw-in forces and premature instrument binding.',
        },
        bullets: [
          {
            fa: 'در فایل‌های K-type از حرکت Watch-Winding ملایم استفاده کنید؛ در تکنیک Balanced Force (روان ۱۹۸۵ با فایل‌های نوک‌ایمن) پس از ورود و درگیری یک‌چهارم تا نیم‌دور ساعتگرد با فشار خفیف اپیکال، چرخش پادساعتگرد همراه فشار کنترل‌شده اپیکال برای برش عاج و سپس چرخش ساعتگرد نهایی بدون فشار برای تخلیه دبریس انجام می‌شود.',
            en: 'Operate standard K-files with gentle watch-winding; in Roane’s Balanced Force technique (using safe-tip files), engage dentin with 90–180° clockwise rotation under light apical pressure, shear dentin via counterclockwise rotation with controlled apical pressure, and clear debris with a passive clockwise stroke.',
          },
          {
            fa: 'در فایل هدستروم فقط حرکت کششی خطی روی دیواره‌ها مجاز است و فایل‌های NiTi باید با حرکت پمپی کوتاه (Pecking) در کانال مرطوب به کار روند.',
            en: 'Restrict Hedstrom files strictly to passive pull-strokes and advance NiTi rotary files with brief pecking motions inside flooded canals.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'roane-1985-balanced-force'],
      },
      {
        id: 'endo-inst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت پاکسازی، استریلیزاسیون و جلوگیری از خوردگی', en: '6. Reprocessing Quality Control & Corrosion Prevention' },
        body: {
          fa: 'تمیز کردن شیارهای عاجی بلافاصله حین کار، پیش‌شستشوی آنزیمی و اولتراسونیک، خشک‌کردن و اتوکلاو بخار استاندارد مطابق IFU برای ابزارهای قابل استفاده مجدد ضروری است.',
          en: 'Immediate chairside flute wiping, enzymatic ultrasonic cleaning, drying, and validated steam sterilization per IFU safeguard reusable tools.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-inst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول کاربری ابزارهای اندو', en: '7. Common Endodontic Instrument Errors' },
        body: {
          fa: 'استفاده نادرست از حرکت فایل‌ها یا نادیده گرفتن خمیدگی‌های ریز، عمر ابزار را به سرعت به صفر می‌رساند.',
          en: 'Applying incorrect file kinematics or reusing subtly deformed fine tips causes sudden intra-canal failure.',
        },
        bullets: [
          {
            fa: 'چرخاندن فایل H-File درون کانال تنگ یا پرش از روی یک سایز ISO در کانال‌های کلسیفیه.',
            en: 'Rotating Hedstrom files inside constricted canals or skipping sequential ISO scouting sizes in calcified canals.',
          },
          {
            fa: 'غوطه‌وری طولانی فایل‌های فولادی یا NiTi در هیپوکلریت، یا استفاده از گیتس گلیدن به سمت دیواره فورکیشن.',
            en: 'Soaking files in NaOCl or directing Gates-Glidden burs toward furcal danger zones.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-inst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی گیر کردن، کج‌شدن یا کاهش کارایی برشی', en: '8. Troubleshooting Binding, Distortion & Dullness' },
        body: {
          fa: 'شناخت علامت هشدار در دست (افزایش گشتاور دستی، شنیدن صدای تیک یا لق زدن نوک) باید فوری به خروج و بازرسی ابزار منجر شود.',
          en: 'Any tactile bind, clicking, or loss of smooth cutting dictates immediate withdrawal and magnified inspection.',
        },
        bullets: [
          {
            fa: 'فایل در حین چرخش گیر کرد: بدون ادامه گشتاور، به آرامی پادساعتگرد بچرخانید و بیرون بکشید؛ پس از خروج، شیارها را با بزرگنمایی بازرسی و در صورت تردید جایگزین کنید.',
            en: 'Instrument engages tightly: stop apical advance, gently counter-rotate to disengage, withdraw, and replace if flutes show any twist.',
          },
          {
            fa: 'کندشدن تیغه یا افت راندمان برشی: فشار را زیاد نکنید—یک فایل تازه جایگزین کنید تا خستگی پیچشی رخ ندهد.',
            en: 'Reduced cutting efficiency: do not compensate with higher axial force—switch to a fresh instrument immediately.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-inst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ملاحظات ایمنی شارپ و پیشگیری از شکستگی و آسپیراسیون', en: '9. Sharps Handling, Aspiration & Breakage Safety' },
        body: {
          fa: 'رابردم در تمام زمان کار با ابزارهای دستی کوچک و ایمن‌سازی کمان ابزارهای شکننده پیش‌شرط قانونی ایمنی بیمار است.',
          en: 'Mandatory rubber dam isolation, prompt sharps segregation, and disciplined disposal of fatigued fine files protect patients and staff.',
        },
        sourceIds: ['cdc-infection', 'aae-endo'],
      },
      {
        id: 'endo-inst-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی سیاست تک‌مصرف یا سیکل‌های مصرف', en: '10. Single-Use Policy & Reprocessing Cycle Documentation' },
        body: {
          fa: 'پایش دقیق سیکل‌های اتوکلاو ابزارهای چندمصرفی، ثبت لُت استریلیزاسیون و گزارش فوری هر ابزار شکسته بخش ضروری مدیریت کیفیت است.',
          en: 'Log sterilization load batches, track any permissible multi-use NiTi cycles per IFU/clinic protocol, and record instrument failures immediately.',
        },
        sourceIds: ['cdc-2003', 'manufacturer-ifu-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-inst-p1',
        text: { fa: 'بررسی کدگذاری رنگی و شماره ISO روی دسته فایل‌ها (سفید ۱۵، زرد ۲۰، قرمز ۲۵، آبی ۳۰، سبز ۳۵، سیاه ۴۰)', en: 'Verify ISO color coding and tip diameters (15 white, 20 yellow, 25 red, 30 blue, 35 green, 40 black)' },
      },
      {
        id: 'endo-inst-p2',
        text: { fa: 'بازرسی زیر نور و بزرگنمایی از نظر بازشدگی شیار، لکه براق یا خمیدگی نوک فایل پیش از هر مصرف', en: 'Inspect flutes under magnification for unwinding, shiny spots, or bent tips prior to use' },
        instrumentRef: 'inst-endo-files',
        critical: true,
        sourceRef: 'cohen-endo',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-inst-s1',
        text: { fa: 'بکارگیری K-File و C-Pilot با حرکت Watch-Winding ملایم برای کاوش اولیه و عبور از تنگی‌ها', en: 'Use K-files and stiffer C-pilot files with gentle watch-winding for initial scouting' },
        detail: { fa: 'حرکت چرخشی جزئی رفت‌وبرگشتی ۳۰ تا ۶۰ درجه همراه فشار خفیف اپیکال ایمن‌ترین روش نفوذ است.', en: 'Gentle 30–60° reciprocal watch-winding prevents buckling and canal ledging.' },
        instrumentRef: 'inst-endo-files',
      },
      {
        id: 'endo-inst-s2',
        text: { fa: 'بکارگیری فایل Hedstrom منحصراً با حرکت کششی خطی (Pull-stroke) در خروج گوتاپرکا یا عاج دیواره', en: 'Use Hedstrom (H-files) strictly with coronal pull-strokes along walls or gutta-percha removal' },
        detail: { fa: 'چرخاندن H-File در کانال تنگ باعث قفل شدن لبه مارپیچی عمیق و شکستن سریع فایل می‌شود.', en: 'Rotating H-files binds deep helical flutes and causes immediate torsional fracture.' },
        warning: { fa: 'هرگز H-File را نچرخانید؛ این ابزار فقط در مسیر خروج برش دارد.', en: 'Never rotate Hedstrom files; cut strictly on withdrawal stroke.' },
        critical: true,
      },
      {
        id: 'endo-inst-s3',
        text: { fa: 'پاکسازی مداوم دبریس از شیارهای فایل با اسفنج استریل یا گاز مرطوب حین کار', en: 'Wipe debris cleanly from file flutes between canal insertions using sterile sponge or gauze' },
        detail: { fa: 'باقی ماندن دبریس عاجی در شیارها راندمان برش را کم کرده و فشار پیچشی را بالا می‌برد.', en: 'Packed dentin mud increases torsional friction and raises separation risk.' },
      },
      {
        id: 'endo-inst-s4',
        text: { fa: 'دور انداختن فوری فایل‌های تک‌مصرف یا انجام شستشوی اولتراسونیک و استریلیزاسیون طبق IFU سازنده', en: 'Discard single-use scouting files or perform ultrasonic cleaning and autoclaving strictly per manufacturer IFU' },
        sourceRef: 'cdc-infection',
      },
    ],
    qualityControl: [
      { fa: 'جدا کردن فایل‌های مستعمل از نو در جافایلی مجزا و دور انداختن فایل‌های کاوش ظریف (#06 تا #10، و فایل‌های #15 خم‌شده) پس از یک بیمار', en: 'Segregate used fine files (#06–#10 and any stressed #15 files) for single-patient disposal and track NiTi cycle or single-use limits per policy' },
      { fa: 'حفظ تیزی نوک اکسپلورر DG-16 (عدم شعله‌زدن مستقیم نوک تا آلیاژ آن نرم نشود)', en: 'Preserve fine tactile sharpness of DG-16 explorer (never flame-heat tip)' },
    ],
    safetyNotes: [
      {
        fa: 'فایل‌های سایز بسیار ظریف (#06، #08، #10) یک‌بارمصرف محسوب می‌شوند و هر فایل #15 یا NiTi دارای تغییر فرم نیز باید فوراً در باکس شارپ دور انداخته شود.',
        en: 'Treat fine scouting files (#06–#10) as single-use and immediately discard any stressed #15 or NiTi instrument showing flute distortion into sharps.',
      },
      {
        fa: 'برای جلوگیری از آسیب نوک ظریف اکسپلورر DG-16 هنگام اتوکلاو، از محافظ نوک سیلیکونی یا کاست استفاده کنید.',
        en: 'Protect delicate DG-16 tips inside slotted cassettes or tip guards during ultrasonic cleaning and autoclaving.',
      },
    ],
    warnings: [
      { fa: 'تماس فایل‌های استنلس استیل با هیپوکلریت طولانی‌مدت در جافایلی باعث خوردگی حفره‌ای (Pitting) و تضعیف شدید فلز می‌شود.', en: 'Prolonged soaking of files in NaOCl causes pitting corrosion and increases breakage risk.' },
    ],
    commonMistakes: [
      {
        fa: 'استفاده از فایل Hedstrom با حرکت چرخشی یا ورود فایل‌های بدون بازرسی شیار به کانال خمیده.',
        en: 'Rotating Hedstrom files inside tight canals or inserting uninspected rotary files into curved roots.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت خم شدن جزئی نوک فایل دستی برای عبور از لج، بعد از خروج هرگز آن را با انبر صاف و دوباره استفاده نکنید؛ فایل را تعویض کنید.', en: 'Do not straighten and reuse a severely kinked scouting file; discard and replace with a fresh file.' },
    ],
    documentation: [
      { fa: 'ثبت استفاده از ابزارهای یک‌بارمصرف، تعداد سیکل ابزارهای چندمصرفی (در صورت سیاست کلینیک) و گزارش شکست احتمالی ابزار همراه با موقعیت کانال', en: 'Log single-use disposal, validated NiTi reuse cycle counts if applicable, and any instrument fracture fragment location' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'roane-1985-balanced-force', 'cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
    tags: ['endo instruments', 'k-file', 'hedstrom', 'iso', 'niti', 'ابزار اندو'],
  }),

  buildGuide({
    id: 'endo-materials',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-materials',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع مواد مصرفی اندودانتیکس',
      en: 'Endodontic Materials Reference',
    },
    englishTerminology: 'Irrigants, Medicaments, Sealers & Bioceramics',
    summary: {
      fa: 'مرجع جامع شیمی، کاربردها، تداخلات و نگهداری مواد اندودانتیکس شامل محلول‌های شستشو (NaOCl، EDTA، CHX)، داروی داخل کانالی هیدروکسید کلسیم، انواع سیلرها و سمان‌های هیدرولیک کلسیم سیلیکات (MTA/بایوسرامیک).',
      en: 'Comprehensive chemistry, clinical indication, compatibility, and storage guide covering endodontic irrigants (NaOCl, EDTA, CHX), calcium hydroxide medicaments, sealers, and hydraulic calcium-silicate bioceramics (MTA).',
    },
    description: {
      fa: 'طبقه‌بندی ساختار شیمیایی، مکانیسم سخت‌شدن، مزایا و محدودیت‌ها، ریسک تغییر رنگ تاجی، ناسازگاری‌های شیمیایی، شرایط نگهداری و الزام تطبیق با IFU و SDS.',
      en: 'Detailed material classification covering setting chemistry, chemical incompatibilities, discoloration risks, moisture rules, cold/dark storage, and IFU/SDS compliance.',
    },
    purpose: {
      fa: 'انتخاب علمی ماده متناسب با نیاز بیولوژیک دندان (کانال نکروتیک، رطوبت عاجی، ترمیم پرفوراسیون یا باندینگ بعدی) و حفظ کارایی شیمیایی و ایمنی مواد کنار یونیت.',
      en: 'Match endodontic materials accurately to biologic and restorative requirements while preserving chemical stability and safety chairside.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 15,
    icon: 'Activity',
    indications: [
      { fa: 'پاکسازی شیمیایی (NaOCl / EDTA / CHX)، ضدعفونی بین جلسات (هیدروکسید کلسیم)، آبچوریشن (گوتاپرکا + سیلر) و ترمیم پرفوراسیون/اپکسیفیکاسیون/پالپ‌کپینگ (MTA و بایوسرامیک)', en: 'Canal disinfection (NaOCl/EDTA/CHX), inter-visit medication (Ca(OH)2), obturation (gutta-percha + sealer), and perforation/apexification/pulp capping (MTA/bioceramics)' },
    ],
    contraindications: [
      { fa: 'ترکیب مستقیم NaOCl با کلرهگزیدین (ایجاد رسوب سمی PCA) یا خنثی‌سازی با EDTA؛ کاربرد سمان اوژنول‌دار قبل از باندینگ رزینی فوری بدون تمیزکاری عمیق', en: 'Mixing NaOCl directly with CHX (toxic PCA precipitate) or EDTA; using ZOE sealers prior to immediate resin adhesive bonding' },
      { fa: 'کاربرد خمیرهای حاوی پارافرمالدئید، سرب یا کورتیکواستروئیدهای غیراستاندارد سمی (به‌دلیل نوروتوکسیسیتی و نکروز استخوانی)', en: 'Avoidance of cytotoxic paraformaldehyde- or heavy-metal-containing pastes due to severe neurotoxicity and bone necrosis risks' },
    ],
    requiredInstruments: [
      { fa: 'اسلب شیشه‌ای استریل، پد کاغذی مخصوص سیلر و اسپاتول فلزی/پلاستیکی اختلاط', en: 'Sterile glass slab, sealed mixing pad, and cement spatula' },
      { fa: 'کریر مخصوص MTA (MTA Gun/Carrier)، پلاگرهای میکرو و پیپرپوینت برای متراکم‌سازی هیدرولیک', en: 'Dedicated MTA carrier, micro-pluggers, and paper points for compaction' },
      { fa: 'لنتولو اسپیرال یا فایل دستی با چرخش معکوس برای انتقال کنترل‌شده داروی داخل کانالی', en: 'Endo syringe tip or reverse-spun hand file for controlled intracanal medicament placement' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-endo-files'],
    materials: [
      { fa: 'هیپوکلریت سدیم تازه، محلول EDTA ۱۷٪، کلرهگزیدین ۲٪ و نرمال سالین استریل', en: 'Fresh NaOCl, 17% EDTA, 2% Chlorhexidine, and sterile normal saline' },
      { fa: 'خمیر هیدروکسید کلسیم داخل کانالی (آبی یا با حلال غیرآبی رادیواپک)', en: 'Radiopaque calcium hydroxide intracanal paste' },
      { fa: 'گوتاپرکا (فاز بتا/آلفا) + سیلر اپوکسی رزین، بایوسرامیک یا ZOE', en: 'Gutta-percha cones + epoxy resin, calcium-silicate bioceramic, or ZOE sealer' },
      { fa: 'سمان‌های هیدرولیک کلسیم سیلیکات (MTA کلاسیک/سفید با اکسید بیسموت یا بایوسرامیک بدون بیسموت)', en: 'Hydraulic calcium-silicate cements (MTA or bismuth-free bioceramic putty)' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta', 'mat-mta'],
    equipmentPreparation: [
      { fa: 'کنترل تاریخ انقضا، نبود تغییر رنگ در بطری‌های NaOCl (نگهداری‌شده در ظرف مات دور از گرما) و بسته‌بندی وکیوم پودر MTA', en: 'Check expiration, light-shielded NaOCl storage, and moisture-tight MTA foil/syringe packaging' },
      { fa: 'بازرسی برگه دستورالعمل کارخانه (IFU) برای نسبت اختلاط دقیق، زمان کار (Working Time) و نیاز یا عدم نیاز به رطوبت', en: 'Review product IFU for exact powder-to-liquid ratio, working/setting time, and canal moisture needs' },
    ],
    contentSections: [
      {
        id: 'endo-mat-sec-overview',
        domain: 'overview',
        title: { fa: '۱. طبقه‌بندی پنج خانواده اصلی مواد در اندودانتیکس', en: '1. Five Core Families of Endodontic Materials' },
        body: {
          fa: 'مواد مصرفی اندودانتیکس به پنج گروه عملکردی تقسیم می‌شوند: محلول‌های شستشو و کیلیت‌کننده‌ها، داروهای داخل کانالی بین جلسات، سیلرهای پرکردن کانال، هسته‌های جامد (گوتاپرکا)، و سمان‌های هیدرولیک ترمیمی/پالپ (MTA و بایوسرامیک‌ها). انتخاب هر ماده باید بر اساس واکنش شیمیایی سخت‌شدن و سازگاری با بافت و ترمیم بعدی صورت گیرد.',
          en: 'Endodontic consumables span five functional classes: irrigants/chelators, inter-appointment medicaments, root canal sealers, solid core cones (gutta-percha), and bioactive hydraulic calcium-silicate cements (MTA/bioceramics). Selection depends on setting chemistry, moisture tolerance, and restorative compatibility.',
        },
        sourceIds: ['phillips-materials', 'cohen-endo'],
      },
      {
        id: 'endo-mat-sec-medicaments',
        domain: 'indications',
        title: { fa: '۲. شیمی داروی داخل کانالی هیدروکسید کلسیم، سیلرها و MTA/بایوسرامیک', en: '2. Medicaments, Sealers & Hydraulic Bioceramics Chemistry' },
        body: {
          fa: 'خواص فیزیکوشیمیایی هر گروه تعیین‌کننده اندیکاسیون و محدودیت آن در محیط کلینیکی است.',
          en: 'Physicochemical setting behavior dictates where each material excels and where failures occur.',
        },
        bullets: [
          {
            fa: 'هیدروکسید کلسیم (Ca(OH)2): با pH بسیار قلیایی (حدود ۱۲.۵)، موجب تخریب غشای باکتری‌ها، دناتوره شدن پروتئین‌ها و خنثی‌سازی اندوتوکسین لیپوپلی‌ساکارید (LPS) می‌شود؛ در کانال‌های نکروتیک با ترشح مداوم یا بین جلسات کاربرد دارد. پاکسازی کامل آن پیش از آبچوریشن با شستشوی EDTA/NaOCl و فایل نهایی ضروری است تا سیل سیلر مختل نشود.',
            en: 'Calcium Hydroxide (Ca(OH)2): high alkaline pH (~12.5) disrupts bacterial membranes and detoxifies LPS endotoxins in necrotic/weeping multi-visit cases. Must be thoroughly flushed out with EDTA + NaOCl + agitation before obturation so residual paste does not block sealer sealing.',
          },
          {
            fa: 'سیلرهای اپوکسی رزین (مانند AH Plus): استحکام باند مکانیکی به عاج، حلالیت بسیار پایین و ثبات ابعادی عالی در تکنیک‌های سرد و گرم؛ نیازمند کانال کاملاً خشک است.',
            en: 'Epoxy resin sealers: low solubility, strong mechanical adaptation, and compatibility with both cold and warm techniques; demand thorough paper-point drying.',
          },
          {
            fa: 'سیلرها و خمیرهای کلسیم سیلیکات (Bioceramics / MTA): هیدروفیلیک بوده و در حضور رطوبت بافتی با تشکیل هیدروکسی‌آپاتیت و pH قلیایی واکنش می‌دهند و پیوند زیست‌فعال ایجاد می‌کنند؛ در ترمیم پرفوراسیون، آپکسیفیکاسیون، پالپ‌کپینگ و آبچوریشن کاربرد دارند. نوع حاوی اکسید بیسموت در حضور NaOCl یا نور می‌تواند موجب تغییر رنگ خاکستری تاج شود؛ در نواحی زیبایی از فرمول‌های جایگزین (اکسید زیرکونیوم/تانتالوم) طبق IFU بهره ببرید.',
            en: 'Calcium-silicate bioceramics & MTA: hydrophilic, bioactive hydration cements ideal for perforation repair, apexification, pulp capping, and hydraulic obturation. Bismuth-oxide MTA variants risk gray crown staining upon NaOCl/light contact—prefer non-bismuth radiopacifiers (zirconia/tantalum oxide) in esthetic zones.',
          },
          {
            fa: 'گوتاپرکا (ماتریکس ~۲۰٪ ترانس-پلی‌ایزوپرن همراه ~۶۰–۷۵٪ اکسید روی و مواد رادیواپک): کن‌های استاندارد در دمای اتاق در فاز جامد بتا هستند و با حرارت کنترل‌شده نرم شده و نیاز به تراکم پیوسته حین سرد شدن برای جبران انقباض حرارتی دارند.',
            en: 'Gutta-percha (~20% trans-polyisoprene matrix with ~60–75% zinc oxide and radiopacifiers): conventional cones are in the solid beta-phase at room temperature, soften under controlled heat, and require sustained compaction during cooling to offset thermal shrinkage.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-mat-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ناسازگاری‌های شیمیایی و محدودیت‌های بالینی', en: '3. Chemical Incompatibilities & Clinical Limitations' },
        body: {
          fa: 'بسیاری از شکست‌های مواد ناشی از ترکیب اشتباه دو ماده متوالی یا عدم رعایت شرایط خشک/مرطوب مورد نیاز همان ماده است.',
          en: 'Preventable material failures frequently result from mixing incompatible chemical agents or violating moisture sensitivity rules.',
        },
        bullets: [
          {
            fa: 'تماس مستقیم NaOCl + کلرهگزیدین = رسوب سمی پاراکلروآنیلین (PCA) که دیواره‌های عاجی را مسدود و لکه‌دار می‌کند.',
            en: 'NaOCl + CHX contact forms insoluble toxic para-chloroaniline (PCA) precipitate occluding dentinal tubules.',
          },
          {
            fa: 'باقیمانده خمیر هیدروکسید کلسیم یا سیلر اوژنول‌دار روی دیواره تاجی: رزین باندینگ کامپوزیت بعدی را تضعیف می‌کند.',
            en: 'Residual Ca(OH)2 paste or ZOE sealer on chamber walls impairs subsequent adhesive composite build-up bond strength.',
          },
          {
            fa: 'عدم استفاده از سرنگ‌های بایوسرامیک آماده در مجاورت هوا یا بدون بستن فوری درپوش: رطوبت محیط سر تیپ را سفت می‌کند.',
            en: 'Leaving premixed calcium-silicate syringes uncapped absorbs ambient humidity and cures the dispensing tip.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-mat-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. آماده‌سازی پد اختلاط، ظروف مات و ابزار حمل مواد', en: '4. Mixing Pads, Light-Shielding Bottles & Carrier Preparation' },
        body: {
          fa: 'پایداری مواد اندو به ابزار اختلاط تمیز (اسپاتول خشک/غیرواکنشی، پد شیشه‌ای)، نگه‌داری هیپوکلریت در ظرف مات و بررسی بازبودن سر تیپ بایوسرامیک‌ها بستگی دارد.',
          en: 'Material stability requires clean dry mixing slabs, opaque NaOCl reservoirs, and unclogged dispensing tips on premixed syringes.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-mat-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. اصول اختلاط، رطوبت بهینه و حمل ایمن به کانال', en: '5. Proportioning, Moisture Control & Intra-Canal Delivery' },
        body: {
          fa: 'رعایت دقیق نسبت پودر به مایع MTA، جلوگیری از حبس هوا در سیلر دو جزئی اپوکسی و رعایت رطوبت مجاز برای هر سیلر، خواص نهایی سخت‌شدن را تعیین می‌کند.',
          en: 'Accurate MTA liquid-powder ratios, void-free epoxy mixing, and matching canal moisture to sealer chemistry govern final set properties.',
        },
        bullets: [
          {
            fa: 'در اختلاط MTA، آب مقطر استریل را طبق IFU به‌تدریج ترکیب کنید تا قوام شبیه «ماسه مرطوب قابل شکل‌دهی» حاصل شود بدون آنکه آب اضافی روی سطح بنشیند.',
            en: 'Hydrate MTA gradually per IFU to a cohesive wet-sand consistency without free standing water.',
          },
          {
            fa: 'در سرنگ‌های دوتایی یا تک‌جزیی، مقدار اولیه خارج‌شده را تست کرده و سر تیپ را پس از کار فوراً با درپوش محکم مسدود نمایید.',
            en: 'Purge initial mixer tip flow onto pad before use and immediately recap premixed bioceramics tightly after dispensing.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-mat-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. معیارهای کنترل کیفیت مواد اندو', en: '6. Endodontic Material Quality Control' },
        body: {
          fa: 'یکنواختی رنگ و بافت ماده مخلوط‌شده، نبود ذرات کلوخه‌ای، سخت‌شدن قابل پیش‌بینی و پاک شدن کامل دیواره‌های تاج از آثار ماده پیش‌نیاز کنترل کیفی هستند.',
          en: 'Confirm homogeneous paste texture, absence of dry clumps, expected set behavior, and clean coronal chamber walls prior to temporization.',
        },
        sourceIds: ['phillips-materials', 'cohen-endo'],
      },
      {
        id: 'endo-mat-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای متداول در انتخاب و اختلاط مواد', en: '7. Common Material Selection & Handling Errors' },
        body: {
          fa: 'تغییر خودسرانه نسبت پودر به مایع یا بی‌توجهی به تغییر رنگ اکسید بیسموت در دندان‌های قدامی از خطاهای رایج کلینیکی است.',
          en: 'Altering manufacturer water ratios or placing bismuth-oxide MTA coronally in esthetic anterior teeth causes avoidable failures.',
        },
        bullets: [
          {
            fa: 'استفاده از سرنگ NaOCl رقیق‌شده تاریخ‌گذشته یا اختلاط مستقیم آن با کلرهگزیدین.',
            en: 'Dispensing expired diluted NaOCl or allowing direct NaOCl-CHX contact in the chamber.',
          },
          {
            fa: 'کاربرد سیلر اوژنول‌دار قبل از ترمیم فوری کامپوزیتی/پست فایبر، یا رها کردن سرنگ بایوسرامیک بدون درپوش.',
            en: 'Using eugenol sealers before immediate adhesive fiber post bonding or leaving bioceramic syringes uncapped.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo'],
      },
      {
        id: 'endo-mat-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی سخت‌نشدن، تغییر رنگ یا خراب‌شدن قوام ماده', en: '8. Troubleshooting Unset Paste, Discoloration & Viscosity Faults' },
        body: {
          fa: 'در صورت مشاهده جداشدن فاز مایع، قوام شنی خشک یا پدیدار شدن رسوب شیمیایی، ماده را کنار گذاشته و سطح عاج را پیش از جایگزینی تمیز نمایید.',
          en: 'If phase separation, crumbly paste, or chemical precipitate occurs, discard the dispensed batch and scrub dentin surfaces before re-applying.',
        },
        bullets: [
          {
            fa: 'تغییر قوام MTA هنگام کار: در صورت تبخیر آب در حین جایگذاری، خمیر جدید مخلوط کنید و با آب اضافی خمیر قدیمی را دوباره رقیق نکنید.',
            en: 'Premature MTA drying on slab: mix a fresh batch rather than re-wetting setting cement.',
          },
          {
            fa: 'شکل‌گیری رسوب نارنجی PCA در تماس ناخواسته NaOCl و CHX: اولویت با پیشگیری از طریق شستشوی سالین بین دو محلول است؛ در صورت تشکیل تصادفی، با سالین استریل/EDTA و اکتیواسیون و پاکسازی مکانیکی ملایم دیواره تاج، سطح عاج را تمیز کنید (بدون کاربرد حلال‌های آلی تاییدنشده داخل کانال).',
            en: 'Accidental PCA precipitate: prevention via intermediate saline flushing is paramount; if formed, flush thoroughly with sterile saline/EDTA, scrub accessible chamber walls mechanically, and apply gentle agitation (avoiding unverified organic solvents inside canals).',
          },
        ],
        sourceIds: ['phillips-materials', 'ingle-endo'],
      },
      {
        id: 'endo-mat-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. نگهداری، برگه ایمنی شیمیایی (SDS) و حفاظت بافتی', en: '9. Storage, SDS Chemical Safety & Tissue Protection' },
        body: {
          fa: 'حفظ غلظت کلر فعال هیپوکلریت، حفاظت از رطوبت برای پودر MTA، و دسترسی سریع کلینیک به برگه‌های ایمنی مواد (SDS) برای مواد قلیایی/سوزاننده الزامی است.',
          en: 'Maintaining active chlorine potency in NaOCl, humidity-tight sealing of MTA/bioceramics, and immediate access to SDS eye/skin decontamination instructions ensure safe material governance.',
        },
        sourceIds: ['phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-mat-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی مشخصات مواد و پیگیری IFU', en: '10. Material Lot, Formulation & IFU Documentation' },
        body: {
          fa: 'ثبت برند و نوع دقیق سیلر، داروی داخل کانالی، ماده ترمیم پرفوراسیون و تاریخ انقضای بررسی‌شده شفافیت بالینی و پزشکی-قانونی پرونده را تضمین می‌کند.',
          en: 'Recording exact sealer/bioceramic formulation, intracanal medicament, and verified IFU/expiration compliance completes clinical accountability.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-mat-p1',
        text: { fa: 'بررسی بروشور سازنده (IFU) برای نسبت پودر به مایع MTA، زمان کار و رطوبت مورد نیاز سیلر انتخابی', en: 'Review manufacturer IFU for exact MTA powder-to-liquid ratio, working time, and sealer moisture rules' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'endo-mat-p2',
        text: { fa: 'اطمینان از خشک، تمیز و استریل بودن اسلب شیشه‌ای، اسپاتول و کریر پیش از برداشت سیلر یا MTA', en: 'Ensure glass slab, spatula, and carrier are clean, dry, and sterile before dispensing' },
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-mat-s1',
        text: { fa: 'نگهداری محلول‌های شستشو در ظروف مات و درپوش بسته با برچسب واضح نوع، غلظت و تاریخ باز شدن', en: 'Store irrigants in opaque sealed bottles labeled with concentration and open date' },
        detail: { fa: 'NaOCl در برابر نور، اکسیژن و گرما سریعاً کلر فعال خود را از دست می‌دهد؛ محلول‌های باز مانده یا رقیق‌شده را دوره‌ای تعویض کنید.', en: 'Light, air, and heat rapidly deplete free chlorine in NaOCl—refresh open/diluted bottles routinely.' },
        materialRef: 'mat-naocl',
      },
      {
        id: 'endo-mat-s2',
        text: { fa: 'تعیین توالی شیمیایی صحیح و اجتناب مطلق از تماس مستقیم NaOCl با CHX یا EDTA', en: 'Separate incompatible irrigants (NaOCl vs. CHX vs. EDTA) with intermediate sterile saline rinse' },
        warning: { fa: 'مخلوط مستقیم NaOCl و کلرهگزیدین رسوب سمی قهوه‌ای-نارنجی پاراکلروآنیلین ایجاد می‌کند.', en: 'Direct NaOCl + CHX contact produces toxic orange-brown para-chloroaniline precipitate.' },
        critical: true,
      },
      {
        id: 'endo-mat-s3',
        text: { fa: 'آماده‌سازی MTA یا بایوسرامیک با قوام منسجم شن مرطوب مطابق IFU و انتقال فوری با کریر استریل', en: 'Mix MTA/bioceramic per IFU to cohesive wet-sand consistency and deliver promptly with dedicated carrier' },
        detail: { fa: 'پودر MTA به سرعت رطوبت هوا را جذب می‌کند؛ پاکت تک‌مصرف را بلافاصله مصرف کرده و در نواحی زیبایی فرمول بدون اکسید بیسموت ترجیح دارد.', en: 'Protect unmixed MTA powder from humidity; prefer bismuth-free bioceramics in anterior esthetic zones.' },
        materialRef: 'mat-mta',
      },
      {
        id: 'endo-mat-s4',
        text: { fa: 'بستن سریع درپوش سرنگ سیلر بایوسرامیک آماده و ثبت لات/تاریخ انقضا و نگهداری برگه SDS در دسترس', en: 'Recap premixed bioceramic syringes immediately after dispensing and keep SDS sheets accessible' },
        sourceRef: 'phillips-materials',
      },
    ],
    qualityControl: [
      { fa: 'یکنواختی قوام سیلر مخلوط‌شده بدون رگه دوگانه و نبود ذرات خشک‌شده در نوک سرنگ', en: 'Uniform streak-free mixed sealer consistency without dried nozzle plug' },
      { fa: 'عدم گذشتن تاریخ انقضای سمان‌های بایوسرامیک/MTA و وضوح برچسب غلظت NaOCl', en: 'Verified non-expired bioceramics/MTA and legible NaOCl bottle concentration/date labels' },
    ],
    safetyNotes: [
      {
        fa: 'محلول هیپوکلریت سدیم باید در ظروف مات و در دمای خنک نگهداری شود تا هم ایمنی ظرف حفظ گردد و هم غلظت کلر فعال افت نکند.',
        en: 'Store NaOCl in cool, opaque containers to preserve active chlorine and prevent container pressure buildup.',
      },
      {
        fa: 'هیدروکسید کلسیم، MTA و هیپوکلریت همگی قلیایی قوی هستند و در تماس با چشم آسیب قرنیه ایجاد می‌کنند؛ عینک محافظ الزامی است.',
        en: 'Ca(OH)2, MTA, and NaOCl are strongly alkaline and caustic to corneal tissue; enforce eye protection.',
      },
    ],
    warnings: [
      { fa: 'در صورت تماس تصادفی مواد قلیایی یا NaOCl با چشم، شستشوی فوری با ایستگاه چشم‌شوی به مدت پیوسته و ارزیابی چشم‌پزشکی ضروری است.', en: 'In ocular exposure to NaOCl or alkaline pastes, irrigate immediately with eyewash station and obtain urgent ophthalmic care.' },
    ],
    commonMistakes: [
      {
        fa: 'خارج کردن سرنگ سیلر بایوسرامیک در معرض رطوبت بدون بستن سریع درپوش، یا استفاده از اکسید بیسموت MTA در تاج دندان‌های قدامی بدون پوشاندن.',
        en: 'Leaving premixed bioceramic syringes uncapped or placing bismuth-oxide MTA coronally in esthetic anterior teeth.',
      },
      {
        fa: 'تغییر نسبت پودر به مایع MTA به صورت چشمی که زمان سخت شدن را طولانی کرده و استحکام فشاری سمان را کاهش می‌دهد.',
        en: 'Guessing MTA water-to-powder ratio visually, which delays setting and weakens compressive strength.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت سفت شدن خمیر در سر تیپ سرنگ بایوسرامیک، تیپ یک‌بارمصرف را تعویض و چند میلی‌متر خمیر اولیه را روی گاز تخلیه کنید تا به خمیر تازه برسید.', en: 'If premixed bioceramic hardens in the nozzle tip, mount a fresh disposable tip and purge a small bead until smooth paste extrudes.' },
      { fa: 'در صورت باقی ماندن سخت خمیر هیدروکسید کلسیم روی دیواره‌ها پیش از پرکردن، با EDTA ۱۷٪ همراه اکتیواسیون اولتراسونیک یا دستی آن را کاملاً خارج کنید.', en: 'To remove stubborn residual Ca(OH)2 before obturation, combine 17% EDTA with gentle ultrasonic/manual agitation.' },
    ],
    documentation: [
      { fa: 'ثبت نام دقیق و تاریخ انقضا/لات محلول‌های شستشو، داروی داخل کانالی، سیلر و یا MTA/بایوسرامیک مصرفی در پرونده بیمار', en: 'Document specific irrigants, intracanal medicaments, sealers, and MTA/bioceramics (with product name) in the chart' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'phillips-materials', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['endo materials', 'mta', 'bioceramic', 'caoh2', 'sealer', 'مواد اندو'],
  }),

  buildGuide({
    id: 'endo-access-cavity',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-access-cavity',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی حفره دسترسی (Access Cavity)',
      en: 'Access Cavity Preparation',
    },
    englishTerminology: 'Straight-Line Endodontic Access',
    summary: {
      fa: 'مرجع جامع آناتومی اتاق پالپ و قوانین آناتومی کف پالپ کراسنر-رنکو (۲۰۰۴)، طرح حفره دسترسی بر اساس گروه دندانی (قدامی، پرمولر، مولر)، حفاظت از عاج پری‌سرویکال، توالی فرزها (روند تا Endo-Z) و پیشگیری از پرفوراسیون کف و دیواره.',
      en: 'Comprehensive access cavity guide covering pulp chamber morphology, Krasner-Rankow floor anatomy laws, tooth-specific outline forms, pericervical dentin conservation, round-to-Endo-Z bur sequencing, and perforation prevention.',
    },
    description: {
      fa: 'اصول علمی برداشت کامل پوسیدگی و سقف اتاق پالپ بدون آسیب به کف تیره اتاق پالپ، شناخت لندمارک‌های رشد برای کشف کانال‌های پنهان و تامین مسیر خط مستقیم فایل‌ها بدون تضعیف بیش‌ازحد ساختار تاج.',
      en: 'Protocol for complete caries clearance and chamber unroofing while preserving dark developmental floor landmarks, achieving straight-line canal entry, and protecting pericervical dentin.',
    },
    purpose: {
      fa: 'فراهم آوردن دید مستقیم به کف اتاق پالپ و تمام دهانه‌ها، امکان شستشو و حذف بافت شاخک‌های پالپی (پیشگیری از تغییر رنگ و نکروز باقیمانده) و ورود فایل‌ها بدون انحراف و تنش تاجی.',
      en: 'Ensure unobstructed visualization of all orifices, remove pulp horn tissue completely to prevent coronal staining/reinfection, and provide straight-line entry minimizing file deflection.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Activity',
    indications: [
      { fa: 'آغاز تمام درمان‌های ریشه اولیه، درمان مجدد، پالپوتومی/پالپکتومی اورژانس یا یافتن کانال کلسیفیه', en: 'Initiation of primary RCT, retreatment, emergency pulpotomy/pulpectomy, or calcified orifice location' },
    ],
    contraindications: [
      { fa: 'تراش عمیق کورکورانه در اتاق پالپ به‌شدت کلسیفیه بدون رادیوگرافی با زاویه عمود (Bitewing/Periapical)، بزرگنمایی و چک مداوم محور طولی ریشه', en: 'Blind high-speed bur penetration in severely calcified pulp chambers without calibrated pre-op imaging, magnification, and axial orientation checks' },
    ],
    patientFactors: [
      { fa: 'بررسی چرخش تاج، کج‌شدگی محور دندان (Tilting در مولرهای فاقد دندان مجاور) یا وجود روکش سرامیکی/فلزی که محور اصلی ریشه را پنهان می‌کند', en: 'Check tooth rotation, mesial tilting, or full-coverage crowns that alter perceived crown-to-root long axis' },
      { fa: 'اندازه‌گیری عمق فاصله از سطح اکلوزال/انسیزال تا سقف و کف اتاق پالپ در رادیوگرافی بایت‌وینگ یا پری‌اپیکال پارالل', en: 'Measure distance from occlusal table to chamber roof and furcation floor on paralleling/bitewing radiographs before drilling' },
    ],
    requiredInstruments: [
      { fa: 'توربین پرسرعت با اسپری آب، هندپیس کم‌سرعت و فرزهای الماسی/کارباید روند (#2 و #4)', en: 'High-speed air-water handpiece, low-speed handpiece, and #2/#4 round diamond or carbide burs' },
      { fa: 'فرز غیربرنده سرصاف Endo-Z یا الماسی سرتخت ایمن (Safe-Ended Bur) برای دیواره‌های محوری', en: 'Safe-ended non-end-cutting Endo-Z bur for refining axial access walls' },
      { fa: 'فرز الماسی/ترکیبی برنده فلز و پرسلن (در صورت تراش از میان روکش موجود)', en: 'Transmetal carbide / diamond burs when penetrating through existing crowns' },
      { fa: 'اکسپلورر اندودانتیکس DG-16، قاشقک ساق‌بلند اندو و لوپ بزرگنمایی (حداقل ۲.۵x–۳.۵x یا میکروسکوپ)', en: 'DG-16 explorer, long-shank endo spoon excavator, and coaxial magnification loupes/microscope' },
      { fa: 'پروب پریودنتال جهت اندازه‌گیری عمق تراش فرز (مقایسه با عدد اندازه‌گیری‌شده روی گرافی)', en: 'Millimeter probe to gauge bur penetration depth against radiographic chamber depth' },
    ],
    instrumentRefs: ['inst-dg16', 'inst-mirror-pliers', 'inst-unc15'],
    materials: [
      { fa: 'محلول هیپوکلریت سدیم و سالین برای شستشوی مداوم براده عاجی و خون از اتاق پالپ', en: 'NaOCl and saline rinses to flush dentin shavings and blood for clear floor visualization' },
      { fa: 'آشکارساز رنگ (Methylene Blue 1% در موارد مشکوک به ترک) و ژل EDTA برای دهانه‌های کلسیفیه', en: 'Optional dye/transillumination for crack check and EDTA gel for scouting calcified orifices' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta'],
    equipmentPreparation: [
      { fa: 'تعیین عمق سقف اتاق پالپ و فاصله تا فورکیشن روی رادیوگرافی و علامت‌گذاری روی شفت فرز یا با خط‌کش قبل از تراش', en: 'Measure occlusal-to-roof and occlusal-to-floor depths on radiograph and benchmark against bur length' },
      { fa: 'در دندان‌های دارای روکش کلّی یا چرخیده، بررسی محور ریشه و علامت‌گذاری نقطه شروع روی تاج پیش از پوشاندن لثه با رابردم', en: 'In crowned or rotated teeth, inspect root eminence clinically before rubber dam hides gingival contour' },
    ],
    contentSections: [
      {
        id: 'endo-acc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تعریف دسترسی ایده‌آل و تعادل میان دید مستقیم و حفظ عاج', en: '1. Straight-Line Access vs. Pericervical Dentin Conservation' },
        body: {
          fa: 'یک حفره دسترسی موفق دو هدف متعادل را دنبال می‌کند: از یک سو حذف کامل سقف اتاق پالپ و ایجاد مسیر خط مستقیم (Straight-Line Access) تا فایل بدون گیر بر دیواره وارد یک‌سوم میانی شود، و از سوی دیگر پرهیز از تراش بیش‌ازحد دیواره‌های طوقی (Pericervical Dentin) تا استحکام شکست دندان حفظ گردد. دسترسی بیش‌ازحد تنگ و محافظه‌کارانه که به قیمت جا ماندن کانال‌ها یا خستگی فایل تمام شود نیز زیان‌بار است.',
          en: 'Ideal access balances two objectives: complete pulp chamber unroofing and straight-line instrument entry without wall deflection, versus conserving pericervical dentin to maintain fracture strength. Overly restricted access that leaves necrotic horns or hides MB2 undermines biologic success.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-acc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های بازنگری دسترسی و اصلاح مسیر اولیه', en: '2. Indications for Access Outline & Straight-Line Modification' },
        body: {
          fa: 'نوع طرح حفره دسترسی بر اساس شمار ریشه‌ها، موقعیت خمیدگی کانال و ساختار سالم تاجی در هر گروه دندانی تنظیم می‌گردد.',
          en: 'Access cavity shape adapts to root count, canal divergence angles, and remaining sound crown structure.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-acc-sec-laws',
        domain: 'patientAssessment',
        title: { fa: '۳. قوانین آناتومی اتاق پالپ کراسنر-رنکو و طرح دسترسی گروه‌های دندانی', en: '3. Krasner-Rankow Chamber Anatomy Laws & Tooth-Specific Outlines' },
        body: {
          fa: 'قوانین کراسنر و رنکو نقشه راه عینی برای یافتن دهانه تمام کانال‌ها بر اساس نسبت‌های ثابت به پیوستگاه سمنتوم-مینا (CEJ) و تغییر رنگ کف پالپ ارائه می‌دهند.',
          en: 'Krasner and Rankow’s anatomical laws provide reliable CEJ-referenced rules and color transitions to locate orifices without floor perforation.',
        },
        bullets: [
          {
            fa: 'قانون مرکزیت و پیوستگاه CEJ: در سطح CEJ، کف اتاق پالپ همیشه در مرکز دندان قرار دارد و دیواره‌های خارجی دندان هم‌مرکز با سقف اتاق پالپ هستند (بنابراین با رابردم هم، لبه تاج در سطح طوق جهت صحیح را نشان می‌دهد، نه کاسپ ترمیم‌شده یا روکش!).',
            en: 'Laws of Centrality, Concentricity & CEJ: at the CEJ level, the pulp chamber always sits centrally and concentrically with external root contour—the CEJ is the truest landmark when crowns/restorations distort occlusal cusps.',
          },
          {
            fa: 'قانون تغییر رنگ و خطوط نقشه رشد: کف اتاق پالپ همواره تیره‌تر از دیواره‌های سفیدتر-زردتر عاجی اطراف است و دهانه کانال‌ها دقیقاً در انتهای خطوط تیره رشد (Developmental Root Fusion Lines) و در زاویه تلاقی دیواره با کف قرار می‌گیرند.',
            en: 'Laws of Color Change & Orifice Location: the pulp floor is consistently darker than surrounding walls; orifices always sit at the termini of dark developmental floor lines at floor-wall junctions.',
          },
          {
            fa: 'قوانین تقارن (به جز مولرهای بالا): دهانه کانال‌ها هم‌فاصله از خط فرضی مزیودیستال میانی کف پالپ و بر خطی عمود بر آن خط قرار دارند (وجود کانال MB2 در مولر بالا این تقارن هندسی را تغییر می‌دهد).',
            en: 'Laws of Symmetry (except maxillary molars): canal orifices lie equidistant from and along a line perpendicular to a central mesiodistal line across the pulp floor (modified in maxillary molars by MB2 geometry).',
          },
          {
            fa: 'طرح‌های رایج دسترسی: در قدامی بالا/پایین از لینگوال (پرهیز از شانه لینگوال Cingulum برای دیدن کانال لینگوال دوم در انسیزور پایین!)؛ در پرمولرها بیضی باکولینگوال؛ در مولر بالا مثلثی-لوزی‌شکل در نیمه مزیال با حفظ ریدج مایل تاج (Oblique Ridge)؛ و در مولر پایین ذوزنقه‌ای در نیمه مزیال تاج.',
            en: 'Outline geometry: anterior lingual entry removing the lingual shoulder (critical to uncover second lingual canals in mandibular incisors); buccolingual oval in premolars; mesial triangular/rhomboidal in maxillary molars preserving the oblique ridge; and mesially biased trapezoidal in mandibular molars.',
          },
        ],
        sourceIds: ['cohen-endo', 'krasner-rankow-2004'],
      },
      {
        id: 'endo-acc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۴. محدودیت‌های آناتومیک و پیشگیری از پرفوراسیون حفره دسترسی', en: '4. Anatomic Hazards & Perforation Prevention' },
        body: {
          fa: 'شایع‌ترین علت پرفوراسیون در حین دسترسی، ندیدن زاویه واقعی دندان در دهان (به ویژه زاویه پالاتال-لینگوال دندان‌های قدامی و کج‌شدن مولرهای فاقد دندان مجاور) و یا استفاده از فرز برنده روی کف اتاق پالپ است.',
          en: 'Most access perforations stem from misjudging root inclination—particularly labial perforations in tilted incisors and furcal perforations from round burs on the chamber floor.',
        },
        bullets: [
          {
            fa: 'تفاوت فرز روند و Endo-Z: فرز روند فقط برای ورود اولیه تا «احساس افتادن (Drop-in)» و برداشت سقف با حرکت رو به بیرون به کار می‌رود؛ به محض رسیدن به اتاق پالپ، تمام اصلاح دیواره‌ها را با فرز سرصاف غیربرنده Endo-Z انجام دهید تا کف پالپ دست‌نخورده بماند.',
            en: 'Bur discipline: use round burs strictly until chamber drop-in and outward unroofing strokes; switch immediately to a safe-ended Endo-Z bur for axial wall divergence so the dark floor cannot be gouged.',
          },
          {
            fa: 'در اتاق پالپ کلسیفیه که افتادن فرز حس نمی‌شود، اگر عمق از فاصله اندازه‌گیری‌شده روی رادیوگرافی گذشت، فوراً تراش را متوقف و با سنسور رادیوگرافی جهت فرز (با یک پنبه یا گوتا داخل حفره) زاویه را چک کنید.',
            en: 'In obliterated chambers lacking a drop-in feel, stop immediately upon reaching pre-measured radiographic floor depth and expose an angled radiograph with a small reference marker to verify trajectory.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-acc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. انتخاب فرز دسترسی، ساکشن و بزرگنمایی هم‌محور', en: '5. Access Bur Selection, Illumination & Magnification Setup' },
        body: {
          fa: 'آماده‌سازی فرزهای اختصاصی سرامیک/فلز برای ورود از میان روکش، فرز Endo-Z و لوپ دارای نور هم‌محور امکان تشخیص دقیق تغییر رنگ کف پالپ را فراهم می‌سازد.',
          en: 'Preparing transmetal/diamond crown-entry burs, safe-ended Endo-Z burs, and coaxial magnification reveals subtle pulp floor map coloration.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-acc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس اجرایی تراش دسترسی از حذف پوسیدگی تا کشف دهانه‌ها', en: '6. Access Execution: Caries Excavation to Orifice Mapping' },
        body: {
          fa: 'حذف پوسیدگی و بازسازی دیواره پیش از ورود به پالپ، ورود از مرکز آناتومیک تا سقف، هموارسازی رو به بیرون و شستشوی NaOCl برای شفاف‌سازی نقشه کف مراحل اصلی هستند.',
          en: 'Excavate peripheral caries first, unroof outward upon chamber entry, refine walls with safe-ended burs, and irrigate with NaOCl to read floor lines clearly.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-acc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت حفره دسترسی', en: '7. Access Quality Verification Criteria' },
        body: {
          fa: 'حفره دسترسی کامل زمانی تایید می‌شود که با سوند شیاردار تمام دیواره‌ها از نظر باقی‌مانده سقف پالپ چک شوند (لبه گیر نیفتد)، تمام دهانه‌ها زیر بزرگنمایی دیده شوند و فایل دستی بدون خمیدگی وارد کانال گردد.',
          en: 'Verify complete unroofing by running an explorer up every axial wall (zero catch under overhanging roof), inspect dark floor lines under magnification, and confirm unbent entry of scouting files.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-acc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول حین دسترسی', en: '8. Common Access Cavity Errors' },
        body: {
          fa: 'تکیه بر طرح کلاسیک روی تاج‌های کج یا چرخیده و تراش کورکورانه در اتاق پالپ کلسیفیه، ریشه اصلی خطاهای دسترسی هستند.',
          en: 'Following crown cusp landmarks blindly on rotated/crowned teeth or continuing apical drilling past measured chamber depth cause critical mistakes.',
        },
        bullets: [
          {
            fa: 'تراش ناکافی دیواره مزیال در مولرها یا باقی گذاشتن شاخک پالپی که در دندان قدامی موجب تغییر رنگ تاجی بعدی می‌شود.',
            en: 'Leaving mesial dentin shelves or pulp-horn overhangs that trap necrotic tissue and stain anterior crowns.',
          },
          {
            fa: 'عدم حذف شانه لینگوال در دندان‌های قدامی پایین که دسترسی به کانال لینگوال دوم را غیرممکن می‌سازد.',
            en: 'Failing to remove the lingual shoulder in mandibular incisors, concealing the second lingual canal.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-acc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی اتاق کلسیفیه، کانال مخفی و پرفوراسیون احتمالی', en: '9. Troubleshooting Calcified Chambers, Missed Canals & Perforation' },
        body: {
          fa: 'هنگام شک به پرفوراسیون یا یافت‌نشدن دهانه، توقف فرز توربین، کنترل رادیوگرافیک زاویه‌دار و بررسی خونریزی نقطه‌ای راه نجات دندان است.',
          en: 'When orifice hunting stalls or pinpoint bleeding suggests deviation, pause high-speed cutting and confirm anatomy with radiographs and magnification.',
        },
        bullets: [
          {
            fa: 'کف خونریزی‌دهنده و یافت‌نشدن کانال: تست با NaOCl (حباب‌سازی بافت زنده/آلی در دهانه واقعی = تست شامپاین) یا رنگ‌آمیزی متیلن بلو و بازبینی رادیوگرافی با فایل/مارکر.',
            en: 'Elusive orifice: inspect NaOCl bubbling over subtle canal orifices, follow dark developmental floor lines, and capture an angled check radiograph if needed.',
          },
          {
            fa: 'پرفوراسیون احتمالی کف یا دیواره: شستشو با سالین (نه NaOCl پرفشار در بافت)، هموستاز و سیل فوری با ماده زیست‌فعال هیدرولیک (MTA/بایوسرامیک) یا ارزیابی ارجاع.',
            en: 'Suspected perforation: irrigate gently with saline, achieve hemostasis, and seal promptly with hydraulic calcium-silicate cement or refer urgently.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-acc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی فرزهای سرعت‌بالا و محافظت کف پالپ', en: '10. High-Speed Bur Safety & Pulpal Floor Protection' },
        body: {
          fa: 'استفاده اجباری از خنک‌کننده آبی کافی برای جلوگیری از سوختگی عاج و تاج، همراه با تفکیک دقیق فرز برنده و غیربرنده پس از افتادن داخل اتاق پالپ ایمنی ساختاری را تضمین می‌کند.',
          en: 'Continuous handpiece water coolant prevents thermal dentin/periodontal injury, while immediate transition to safe-ended Endo-Z protects furcal dentin.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-acc-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی نقشه کانال‌ها و ساختار تاجی', en: '11. Orifice Mapping & Structural Access Documentation' },
        body: {
          fa: 'ثبت تعداد و موقعیت دقیق دهانه کانال‌های پیداشده، میزان ساختار باقیمانده تاج و هرگونه یافته کلسیفیه یا پرفوراسیون در پرونده ضروری است.',
          en: 'Chart exact orifice locations/count, remaining axial walls, and any calcified anatomy or perforation management steps.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-acc-p1',
        text: { fa: 'حذف کامل پوسیدگی محیطی و ترمیم‌های ترک‌خورده/نشت‌دار پیش از ورود به اتاق پالپ', en: 'Remove all peripheral caries and leaking restorations prior to entering pulp chamber' },
        detail: { fa: 'ورود به پالپ از میان پوسیدگی باکتری‌ها را مستقیم به کانال می‌راند و دید کف را مختل می‌کند.', en: 'Entering through active caries pushes bacteria apically and obscures chamber landmarks.' },
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-acc-p2',
        text: { fa: 'اندازه‌گیری عمق اتاق پالپ روی رادیوگرافی و لمس محور طولی ریشه در باکال و لینگوال پیش از قرار دادن فرز', en: 'Measure radiographic chamber depth and palpate buccal/lingual root contour before bur penetration' },
        detail: { fa: 'در دندان‌های روکش‌دار، این لمس کلینیکی محور واقعی ریشه را پیش از بستن رابردم مشخص می‌کند.', en: 'Clinical palpation confirms root axis beneath full crowns before rubber dam obscures gingival contours.' },
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-acc-s1',
        text: { fa: 'نفوذ اولیه با فرز روند متناسب در محور طولی ریشه تا احساس افتادن (Drop-in) داخل اتاق پالپ', en: 'Penetrate initial access aligned with root axis toward largest canal until encountering chamber drop-in' },
        detail: { fa: 'در مولرهای کلسیفیه که افتادگی حس نمی‌شود، عمق تراش را مرتباً با پروب مدرج و رادیوگرافی کنترل کنید.', en: 'In calcified chambers without drop-in feel, verify depth incrementally with a probe and radiographs.' },
      },
      {
        id: 'endo-acc-s2',
        text: { fa: 'برداشت کامل سقف اتاق پالپ و شاخک‌های پالپی با حرکت کششی به سمت بیرون (Pull-stroke)', en: 'Unroof chamber completely and clear pulp horns using outward pull-strokes' },
        detail: { fa: 'باقیمانده سقف اتاق پالپ باعث سایه انداختن روی دهانه کانال‌ها، باقی‌ماندن بافت نکروتیک و تغییر رنگ تاج در آینده می‌شود.', en: 'Overhanging pulp-horn roof hides orifices, traps necrotic pulp, and stains the crown.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-acc-s3',
        text: { fa: 'تراش و هموارسازی دیواره‌های محوری با فرز غیربرنده Endo-Z بدون تماس با کف تیره اتاق پالپ', en: 'Refine axial walls with safe-ended Endo-Z bur while keeping the dark pulp floor intact' },
        detail: { fa: 'همواره از رنگ تیره‌تر کف و خطوط رشد روی کف برای ردیابی دهانه کانال‌ها طبق قوانین کراسنر-رنکو پیروی کنید.', en: 'Follow darker developmental floor lines leading to lighter orifices per Krasner-Rankow laws.' },
        warning: { fa: 'هرگز با فرز الماسی یا کارباید روند برنده روی کف اتاق پالپ تراش ندهید.', en: 'Never run end-cutting round burs along the pulp chamber floor.' },
        critical: true,
      },
      {
        id: 'endo-acc-s4',
        text: { fa: 'جستجو و تایید دهانه تمام کانال‌ها با DG-16 و بررسی ورود خط مستقیم فایل بدون خمیدگی', en: 'Locate all canal orifices with DG-16 and confirm straight-line entry without file deflection' },
        detail: { fa: 'در قدامی‌های پایین، شانه عاجی لینگوال را با Endo-Z/اولتراسونیک اصلاح کنید تا کانال دوم لینگوال پنهان نماند.', en: 'Remove the lingual dentin shoulder in incisors to expose potential second lingual canals.' },
        instrumentRef: 'inst-dg16',
      },
    ],
    qualityControl: [
      { fa: 'عدم گیر کردن نوک سوند هنگام بالا کشیدن از هر چهار دیواره (برداشت کامل سقف پالپ)', en: 'Explorer glides smoothly out along all axial walls without catching roof overhangs' },
      { fa: 'دید کامل به کف تیره اتاق پالپ و تمام دهانه‌ها همراه با ورود مستقیم فایل بدون کمان برداشتن تاجی', en: 'Unobstructed dark floor visualization and straight-line file insertion without coronal deflection' },
    ],
    safetyNotes: [
      {
        fa: 'جهت محور طولی دندان را پیش از ورود به اتاق پالپ روی رادیوگرافی و لثه لمس کنید تا از پرفوراسیون باکال، لینگوال یا فورکیشن جلوگیری شود.',
        en: 'Verify crown-root angulation clinically and radiographically prior to bur entry to avoid labial gouging or furcation perforation.',
      },
    ],
    warnings: [
      { fa: 'در دندان‌های دارای روکش، سرامیک یا فلز می‌تواند محور واقعی ریشه را پنهان کند؛ پیش از نصب رابردم محور CEJ و ریشه را بررسی کنید.', en: 'Full crowns mask root orientation; verify CEJ/root contour before rubber dam placement obscures landmarks.' },
    ],
    commonMistakes: [
      {
        fa: 'تراش کف اتاق پالپ با فرز روند به جای استفاده از فرز Endo-Z و در نتیجه تخریب نقشه کف یا پرفوراسیون فورکیشن.',
        en: 'Running active round burs on the pulp floor instead of switching to safe-ended Endo-Z burs.',
      },
      {
        fa: 'عدم برداشت شانه لینگوال در دندان‌های قدامی یا دیواره مزیال در مولرها که موجب جا افتادن کانال دوم و تغییر رنگ تاج می‌شود.',
        en: 'Leaving the lingual shoulder in incisors or mesial shelf in molars, concealing extra canals and trapping necrotic tissue.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت خونریزی غیرمنتظره نقطه‌ای از دیواره یا کف، حفره را با سالین شسته و زیر بزرگنمایی پرفوراسیون احتمالی را از دهانه کانال متمایز کنید؛ در صورت تایید پرفوراسیون تازه، با MTA/بایوسرامیک مهروموم کنید.', en: 'If localized bleeding appears unexpectedly, rinse gently and inspect under magnification to differentiate a canal orifice from a fresh perforation (seal true perforations promptly with MTA/bioceramic).' },
      { fa: 'اگر مسیر کانال در دندان کلسیفیه پیدا نشد، عمق تراش را متوقف کرده، گرافی زاویه‌دار بگیرید و با تیپ اولتراسونیک ظریف زیر بزرگنمایی پیش بروید.', en: 'When calcified orifices cannot be located, pause drilling, expose an angled confirmation radiograph, and advance cautiously with fine ultrasonic troughing under magnification.' },
    ],
    documentation: [
      { fa: 'ثبت تعداد و موقعیت دقیق دهانه کانال‌های یافت‌شده (شامل MB2، کانال دوم پرمولر/قدامی یا دیستولینگوال)، وجود کلسیفیکاسیون یا ترک کف در پرونده', en: 'Document number and position of located orifices (including MB2/extra canals), calcification, and any floor crack findings' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'krasner-rankow-2004'],
    tags: ['access cavity', 'endo-z', 'krasner-rankow', 'pericervical dentin', 'حفره دسترسی'],
  }),

  buildGuide({
    id: 'endo-emergency-pulpotomy',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-emergency-ref',
    guideType: 'emergency',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع اورژانس‌های اندودانتیکس (پالپیت حاد و آبسه)',
      en: 'Endodontic Emergency Reference',
    },
    englishTerminology: 'Acute Pulpitis & Apical Abscess Management',
    summary: {
      fa: 'پروتکل کامل تریاژ اورژانس درد و تورم اندودانتیکس شامل تفکیک تشخیصی پالپیت حاد، پریودنتیت اپیکال و آبسه، غربالگری علائم قرمز تهدیدکننده راه هوایی، استراتژی بی‌حسی در دندان حاد (Hot Tooth)، پالپوتومی/پالپکتومی، معیار برش و درناژ (I&D) و اصول پرهیز از آنتی‌بیوتیک غیرضروری.',
      en: 'Comprehensive endodontic emergency protocol covering differential diagnosis (irreversible pulpitis vs. apical abscess), systemic red-flag triage, hot-tooth supplemental anesthesia, pulpotomy/pulpectomy decompression, I&D criteria, and antibiotic stewardship.',
    },
    description: {
      fa: 'راهنمای سریع و ایمن کنترل مراجعات اورژانسی با درد شدید دندانی یا تورم فاسیال، تمرکز بر تشخیص دقیق دندان مسبب، تخلیه فوری فشار، بستن پانسمان با PTFE و پرهیز از خطاهای رایج مثل باز گذاشتن کانال یا تجویز بی‌رویه آنتی‌بیوتیک.',
      en: 'Structured urgent-care protocol emphasizing objective tooth localization, safe intrapulpal/periapical decompression, closed PTFE temporary sealing, avoiding open-drainage mistakes, and evidence-based antibiotic stewardship.',
    },
    purpose: {
      fa: 'کاهش فوری درد بیمار و پیشگیری از پیشرفت عفونت‌های اودنتوژنیک به فضاهای عمیق گردنی یا سپسیس از طریق مداخله موضعی استاندارد و ارجاع به‌موقع موارد پرخطر.',
      en: 'Deliver rapid pain/pressure relief through localized endodontic intervention while immediately escalating systemic or airway-threatening fascial space infections.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 30,
    icon: 'Activity',
    indications: [
      { fa: 'درد شدید ضربانی یا شبانه ناشی از پالپیت غیرقابل برگشت علامت‌دار (پالپ زنده)', en: 'Severe spontaneous/lingering thermal pain from symptomatic irreversible pulpitis (vital pulp)' },
      { fa: 'پریودنتیت اپیکال علامت‌دار حاد، آبسه اپیکال حاد لوکالیزه (دارای تورم مواج یا بدون تورم فاسیال) و Flare-Up بین جلسات', en: 'Symptomatic apical periodontitis, localized acute apical abscess (with or without fluctuant swelling), and inter-appointment flare-ups' },
    ],
    contraindications: [
      { fa: 'رها کردن حفره دسترسی باز به محیط دهان بین جلسات («Open for drainage» موجب ورود میکروب‌های دهانی و تشدید عارضه می‌شود)', en: 'Leaving an endodontic access cavity open to oral flora between appointments (causes polymicrobial contamination and recurrent flare-ups)' },
      { fa: 'شروع درمان موضعی سرپایی بدون ارجاع فوری در بیمار با علائم درگیری راه هوایی، دیسفاژی، تریسموس پیشرونده یا سلولیت منتشر گردنی', en: 'Delaying hospital/OMS referral when airway threat, dysphagia, severe trismus, or rapidly spreading fascial cellulitis is present' },
    ],
    patientFactors: [
      { fa: 'اندازه‌گیری تب، ضربان قلب، بررسی تورم غیرقرینه صورت/گردن، بالا رفتن کف دهان، تریسموس، دیسفاژی یا تورم پلک تحتانی', en: 'Measure temperature/vitals and inspect for facial/neck asymmetry, floor-of-mouth elevation, trismus, dysphagia, or periorbital spread' },
      { fa: 'بررسی سابقه بیماری‌های سیستمیک، نقص ایمنی، دیابت کنترل‌نشده، حساسیت دارویی و مصرف داروهای فعلی پیش از بی‌حسی یا تجویز مسکن', en: 'Screen immunocompromised status, uncontrolled diabetes, drug allergies, and concomitant medications prior to anesthesia or prescribing' },
      { fa: 'ثبت آزمون‌های عینی روی دندان مشکوک و دندان‌های مجاور/مقابل (درد ارجاعی در پالپیت حاد بسیار شایع است)', en: 'Test target plus adjacent/opposing teeth objectively since referred pain is common in acute pulpitis' },
    ],
    requiredInstruments: [
      { fa: 'ست معاینه، پروب پریودنتال و تجهیزات تست حیات (اسپری سرما/تستر برقی)', en: 'Exam kit, periodontal probe, and pulp sensibility testing tools (cold spray / EPT)' },
      { fa: 'ست رابردم با نخ ایمنی، فرزهای دسترسی (روند و Endo-Z) و اکسکاویتور قاشقی اندو', en: 'Rubber dam kit with floss tie, access burs (round + Endo-Z), and endo spoon excavator' },
      { fa: 'فایل‌های دستی #10 تا #25، سرسوزن شستشوی دریچه جانبی ۳۰G و خط‌کش اندو', en: 'Hand K-files #10–#25, 30G side-vented irrigation needles, and endo gauge' },
      { fa: 'در صورت آبسه مواج داخل دهانی: دسته بیستوری، تیغ استریل #11/#15، هموستات خمیده و ساکشن جراحی', en: 'If fluctuant intraoral abscess: scalpel handle, sterile #11/#15 blade, curved hemostat, and surgical suction' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-dg16', 'inst-endo-files', 'inst-rubber-dam-forceps'],
    materials: [
      { fa: 'کارپول‌های بی‌حسی موضعی (دارای اپی‌نفرین در صورت نبود منع پزشکی و گزینه تزریق مکمل)', en: 'Local anesthetic cartridges (epinephrine-containing unless medically contraindicated, plus supplemental syringes)' },
      { fa: 'هیپوکلریت سدیم، نرمال سالین استریل و خمیر هیدروکسید کلسیم', en: 'NaOCl irrigant, sterile saline, and calcium hydroxide intracanal dressing' },
      { fa: 'نوار PTFE استریل و ماده پانسمان موقت مقاوم (Cavit یا RMGI)', en: 'Sterile PTFE spacer and dense temporary seal (Cavit or RMGI)' },
    ],
    materialRefs: ['mat-naocl', 'mat-rmgi'],
    equipmentPreparation: [
      { fa: 'آماده کردن سرنگ‌های تزریق کمکی (بلاک + اینفیلیتراسیون + PDL) پیش از ورود به دندان حاد', en: 'Prepare primary and supplemental local anesthetic syringes before initiating hot-tooth access' },
      { fa: 'تایید ساکشن پرقدرت و گاز استریل در صورت نیاز به کنترل خونریزی پالپی حاد یا تخلیه چرک (I&D)', en: 'Stage high-volume suction and sterile gauze for profuse pulpal bleeding or purulent abscess drainage' },
    ],
    contentSections: [
      {
        id: 'endo-em-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تریاژ فوری: تفکیک موارد اورژانس واقعی و علائم خطر سیستمیک', en: '1. Rapid Triage: Differential Diagnosis & Systemic Red Flags' },
        body: {
          fa: 'نخستین گام در هر مراجعه اورژانس، جداسازی عفونت دندانی لوکالیزه از سلولیت پیشرونده فضاهای فاسیال است. بیمار دارای تب، تورم منتشر سفت، تریسموس (محدودیت باز شدن دهان)، سختی بلع (دیسفاژی)، تنگی نفس یا تورم پلک باید فوراً به اورژانس جراحی فک و صورت/بیمارستانی ارجاع شود و درمان تنها به پانسمان مطبی محدود نماند.',
          en: 'Immediate triage separates localized odontogenic emergencies from life-threatening fascial space infections. Fever, spreading indurated cellulitis, progressive trismus, dysphagia, floor-of-mouth elevation, dyspnea, or periorbital edema necessitate urgent OMS/hospital escalation.',
        },
        clinicalNote: {
          fa: 'در بیمار با درد شدید بدون تورم یا در آبسه لوکالیزه قابل تخلیه، اقدام فیزیکی داخل کانال (پالپوتومی/پالپکتومی + درناژ) درمان اصلی و قطعی تسکین درد است—نه تجویز مسکن یا آنتی‌بیوتیک به تنهایی.',
          en: 'In localized pulpitis or drainable abscess, mechanical source removal (pulpotomy/pulpectomy ± I&D) is the definitive pain-relieving treatment—not prescriptions alone.',
        },
        sourceIds: ['ingle-endo', 'cohen-endo', 'little-falace'],
      },
      {
        id: 'endo-em-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های پالپوتومی اورژانس، پالپکتومی و برش تخلیه', en: '2. Indications for Emergency Pulpotomy, Pulpectomy & I&D' },
        body: {
          fa: 'مداخله اورژانسی زمانی مؤثر است که با تشخیص واقعی زنده یا نکروتیک بودن پالپ و محدودیت زمانی ویزیت هماهنگ باشد.',
          en: 'Emergency interventions relieve pain rapidly when matched to vital vs. necrotic pulpal status and localized fluctuant drainage needs.',
        },
        sourceIds: ['ingle-endo', 'cohen-endo'],
      },
      {
        id: 'endo-em-sec-diagnosis',
        domain: 'patientAssessment',
        title: { fa: '۳. استراتژی مداخله بر اساس تشخیص و بی‌حسی دندان حاد', en: '3. Diagnosis-Driven Assessment & Hot-Tooth Anesthesia' },
        body: {
          fa: 'نوع اقدام اورژانسی به زنده بودن یا نکروتیک بودن پالپ و محدودیت زمانی مطب بستگی دارد، و موفقیت آن به بی‌حسی عمیق پیش‌شرطی گره خورده است.',
          en: 'Emergency step selection differs sharply between vital hyperalgesic pulps and necrotic abscessed canals, anchored by effective pain control.',
        },
        bullets: [
          {
            fa: 'پالپیت غیرقابل برگشت حاد (زنده): اگر زمان محدود است، پالپوتومی کامل تاجی (برداشت کامل سقف و بافت اتاق پالپ تا دهانه کانال‌ها با شستشوی ملایم و پانسمان استریل + PTFE) درد را با کارایی بالایی کاهش می‌دهد؛ در صورت امکان زمانی، پاکسازی کامل ریشه (پالپکتومی) همراه داروگذاری ارجح است.',
            en: 'Vital acute irreversible pulpitis: when time is severely constrained, complete coronal pulpotomy (removing chamber tissue cleanly to orifices, hemostasis, PTFE + tight seal) rapidly relieves intrapulpal pain; full pulpectomy is performed if time permits.',
          },
          {
            fa: 'نکروز و آبسه حاد اپیکال: پاکسازی شیمیایی-مکانیکی کامل با شستشوی فراوان NaOCl تا طول کارکرد، برقراری تخلیه کنترل‌شده ترشح داخل کانالی، داروگذاری هیدروکسید کلسیم و بستن کامل حفره با پانسمان موقت.',
            en: 'Necrotic acute apical abscess: debride canals thoroughly to working length with copious NaOCl, allow controlled canal drainage under dam/suction, medicate with calcium hydroxide, and seal tightly.',
          },
          {
            fa: 'برش و درناژ (Incision & Drainage): تنها در تورم نرم و مواج (Fluctuant) که با دسترسی کانالی تخلیه نشود؛ در تورم سفت و منتشر اولیه (Cellulitis غیرمواج)، تخلیه کانال همراه ارجاع/پیگیری دقیق مدنظر است.',
            en: 'Incision & drainage (I&D): indicated for localized fluctuant mucosal swellings that do not decompress adequately through the root canal.',
          },
          {
            fa: 'مدیریت دندان حاد («Hot Tooth»): کاهش آستانه تحریک‌پذیری در التهاب حاد، بی‌حسی بلاک عصب آلوئولار تحتانی را تضعیف می‌کند؛ ترکیب بلاک با اینفیلیتراسیون باکال، PDL یا تزریق داخل پالپی (فوری پس از ورود ظریف به اتاق پالپ) را آماده داشته باشید.',
            en: 'Hot tooth analgesia: inflammatory hyperalgesia frequently defeats single IANB blocks; combine supplemental buccal infiltration, PDL, or brief intrapulpal pressure anesthesia.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'malamed-anesthesia', 'aae-vpt-2021', 'ese-2023-s3'],
      },
      {
        id: 'endo-em-sec-stewardship',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۴. اصول پرهیز از مصرف بی‌رویه آنتی‌بیوتیک و بستن کامل حفره', en: '4. Antibiotic Stewardship & Closed-Seal Mandate' },
        body: {
          fa: 'تجویز نادرست آنتی‌بیوتیک در دندانپزشکی یکی از علل مهم مقاومت میکروبی بدون نفع بالینی است. راهنماهای بالینی ADA (۲۰۱۹)، ESE S3 (۲۰۲۳) و AAE تاکید می‌کنند که در بزرگسالان دارای ایمنی سالم، آنتی‌بیوتیک سیستمیک برای پالپیت زنده یا پریودنتیت اپیکال لوکالیزه در صورت امکان درمان موضعی دندانی اندیکاسیون ندارد.',
          en: 'The 2019 ADA clinical practice guideline (Lockhart et al., JADA), ESE S3-level guideline (2023), and AAE guidance recommend against systemic antibiotics for immunocompetent adults with vital irreversible pulpitis, symptomatic apical periodontitis, or localized acute apical abscess when definitive conservative dental treatment (DCDT) is available.',
        },
        bullets: [
          {
            fa: 'چه زمانی آنتی‌بیوتیک اندیکاسیون ندارد: پالپیت غیرقابل برگشت حاد، نکروز با پریودنتیت اپیکال لوکالیزه و آبسه اپیکال حاد لوکالیزه همراه با درمان موضعی فوری (پالپوتومی/پالپکتومی/درناژ) در بیمار فاقد تب یا درگیری سیستمیک.',
            en: 'Not indicated: acute irreversible pulpitis, symptomatic apical periodontitis, or localized acute apical abscess managed with immediate DCDT/drainage in immunocompetent patients without systemic signs.',
          },
          {
            fa: 'چه زمانی آنتی‌بیوتیک کمکی بررسی می‌شود: درگیری سیستمیک (تب، لنفادنوپاتی، کسالت)، تورم فاسیال منتشر (Cellulitis)، ضعف سیستم ایمنی، یا زمانی که در آبسه حاد لوکالیزه دسترسی فوری به درمان موضعی دندانی ممکن نباشد (مطابق راهنمای ADA ۲۰۱۹)—همواره نوع دارو و دوز بر اساس راهنمای دارویی معتبر و پروتکل موسسه تنظیم شود.',
            en: 'Consider systemic antibiotics when systemic involvement (fever, malaise, lymphadenopathy), progressive cellulitis, or immunocompromise exists—or conditionally in localized acute apical abscess only if immediate DCDT is unavailable (ADA 2019)—always verifying drug regimen and dosing against verified institutional guidelines.',
          },
          {
            fa: 'ممنوعیت باز گذاشتن حفره: رها کردن حفره باز برای «تنفس یا تخلیه» موجب ورود فلور میکروبی مختلط، تشدید التهاب بعدی و افزایش شکست درمان می‌شود.',
            en: 'Never leave access open between visits; maintain a sterile PTFE barrier and dense temporary seal.',
          },
        ],
        sourceIds: ['aae-endo', 'ada-endo-antibiotics-2019', 'ese-2023-s3', 'ingle-endo', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'endo-em-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی تزریق‌های کمکی، رابردم و تجهیزات درناژ', en: '5. Supplemental Anesthesia, Dam & Drainage Readiness' },
        body: {
          fa: 'آماده‌باش سرنگ‌های بی‌حسی کمکی (PDL/اینترالیگامنتری)، ساکشن پرقدرت برای خونریزی حاد و گاز استریل قبل از شروع کار اضطراب بیمار و زمان ویزیت اورژانس را کاهش می‌دهد.',
          en: 'Staging primary plus supplemental anesthetic cartridges, high-volume suction, and sterile gauze streamlines chaotic emergency visits.',
        },
        sourceIds: ['malamed-anesthesia', 'cohen-endo'],
      },
      {
        id: 'endo-em-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. جریان اجرایی کاهش فشار داخل پالپی و درناژ', en: '6. Stepwise Emergency Decompression & Drainage Workflow' },
        body: {
          fa: 'به‌محض حصول بی‌حسی و نصب رابردم، برداشت کامل بافت تاجی (یا پاکسازی کل کانال در نکروز)، کنترل خونریزی و بستن سیل تاجی به صورت هدفمند اجرا می‌شود.',
          en: 'Once anesthetized and isolated under rubber dam, complete unroofing/pulpotomy (or full canal debridement in necrosis), secure hemostasis, and place a sealed temporary.',
        },
        sourceIds: ['ingle-endo', 'cohen-endo'],
      },
      {
        id: 'endo-em-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت پایان ویزیت اورژانس', en: '7. Emergency Visit Quality Control' },
        body: {
          fa: 'توقف کامل خونریزی فعال، بستن کامل حفره با پانسمان متراکم (یا تایید درناژ کنترل‌شده و عدم تداخل اکلوژنی) و تنظیم نوبت تکمیل درمان ریشه قطعی معیار پایان کار است.',
          en: 'Confirm hemostasis, dense closed temporary seal without premature occlusal contact, and scheduled definitive root canal completion.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-em-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در اورژانس اندو', en: '8. Common Emergency Endodontic Errors' },
        body: {
          fa: 'درمان علامتی صرف یا باز گذاشتن حفره باعث تشدید درد و طولانی شدن سیر عفونت می‌شود.',
          en: 'Prescribing medications without local canal entry or leaving chambers open between visits prolongs morbidity and microbial superinfection.',
        },
        bullets: [
          {
            fa: 'تجویز آنتی‌بیوتیک بدون مداخله دندانی برای پالپیت زنده، یا باز گذاشتن حفره به امید تخلیه پیوسته.',
            en: 'Prescribing antibiotics without pulpal intervention for vital pulpitis, or leaving teeth open to saliva.',
          },
          {
            fa: 'رها کردن تکه‌های بافت ملتهب یا شاخک پالپی دست‌نخورده در پالپوتومی اورژانس که موجب ادامه درد شدید شبانه می‌شود.',
            en: 'Performing incomplete chamber tissue removal during emergency pulpotomy, leaving hyperalgesic tags.',
          },
        ],
        sourceIds: ['ingle-endo', 'aae-endo'],
      },
      {
        id: 'endo-em-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی درد مقاوم حین دسترسی و ترشح مداوم', en: '9. Troubleshooting Hot-Tooth Pain & Persistent Exudate' },
        body: {
          fa: 'وقتی بیمار حین ورود به اتاق پالپ درد تند حس می‌کند یا ترشح از کانال قطع نمی‌شود، اقدام دقیق کنار یونیت شرایط را تثبیت می‌کند.',
          en: 'Addressing breakthrough sensitivity or persistent canal drainage calmly restores patient comfort and aseptic control.',
        },
        bullets: [
          {
            fa: 'درد ناگهانی حین ورود به پالپ: توقف فوری، تزریق کمکی اینفیلیتراسیون باکال/PDL یا تزریق سریع داخل پالپی تحت فشار مستقیم با هشدار قبلی چندثانیه‌ای به بیمار.',
            en: 'Breakthrough pain on chamber entry: pause, administer supplemental buccal/PDL infiltration or brief pressurized intrapulpal injection after warning the patient.',
          },
          {
            fa: 'ادامه ترشح از کانال نکروتیک: حفظ رابردم و تخلیه کنترل‌شده با ساکشن و شستشوی متناوب NaOCl به مدت ۱۰–۱۵ دقیقه تا کاهش جریان، سپس داروگذاری Ca(OH)2 و سیل کامل.',
            en: 'Active canal weeping: maintain rubber dam and gently aspirate/irrigate over 10–15 minutes until exudation subsides, medicate with Ca(OH)2, and seal.',
          },
        ],
        sourceIds: ['ingle-endo', 'malamed-anesthesia'],
      },
      {
        id: 'endo-em-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی و آموزش علائم هشدار بازگشت بیمار', en: '10. Airway Vigilance & Red-Flag Return Instructions' },
        body: {
          fa: 'بیمار اورژانس پیش از ترخیص باید بداند چه علائمی (افزایش تورم طی ۲۴–۴۸ ساعت، تب جدید، دشواری در بلع یا باز کردن دهان) نیازمند مراجعه فوری یا ارجاع بیمارستانی است.',
          en: 'Deliver explicit written and verbal red-flag instructions—worsening swelling within 24–48 h, new fever, dysphagia, or trismus—requiring immediate urgent/hospital re-evaluation.',
        },
        sourceIds: ['little-falace', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'endo-em-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی علائم حیاتی، اقدام اورژانس و پیگیری', en: '11. Emergency Triage, Treatment & Escalation Documentation' },
        body: {
          fa: 'ثبت تشخیص اولیه، وضعیت علائم سیستمیک (دمای بدن/عدم وجود تریسموس یا دیسفاژی)، دوز بی‌حسی مصرفی، درمان موضعی انجام‌شده و ارجاع/دستورالعمل هشدار برای پیگیری ایمن ضروری است.',
          en: 'Chart pulpal/periapical diagnosis, absence/presence of systemic flags, local anesthetic doses, decompression performed, and return warning guidance.',
        },
        sourceIds: ['ingle-endo', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-em-p1',
        text: { fa: 'غربالگری علائم قرمز سیستمیک (تب، تورم منتشر صورت/گردن، سختی بلع/تنفس یا تریسموس پیشرونده)', en: 'Screen immediately for systemic red flags (fever, spreading cellulitis, dysphagia, dyspnea, trismus)' },
        warning: { fa: 'در صورت درگیری راه‌های هوایی، بالا رفتن کف دهان یا فضاهای عمیق گردنی، ارجاع فوری به اورژانس بیمارستانی ضروری است.', en: 'Urgent hospital/OMS escalation is mandatory for airway threat, floor-of-mouth elevation, or deep fascial space cellulitis.' },
        critical: true,
        sourceRef: 'ingle-endo',
      },
      {
        id: 'endo-em-p2',
        text: { fa: 'تشخیص قطعی دندان عامل با حداقل دو تست عینی (سرما/برقی + ضربه/لمس + رادیوگرافی)', en: 'Localize offending tooth objectively using sensibility tests, percussion, palpation, and radiograph' },
        detail: { fa: 'درد شدید فکی اغلب به دندان مجاور یا فک مقابل ارجاع داده می‌شود؛ بدون تایید عینی دندان را باز نکنید.', en: 'Acute odontogenic pain frequently refers across arches; confirm objective test mismatch before drilling.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-em-s1',
        text: { fa: 'تزریق بی‌حسی عمقی (همراه بلاک یا تزریق مکمل PDL/باکال در دندان حاد) و نصب رابردم', en: 'Achieve profound anesthesia (with supplemental block/infiltration if hot tooth) and place rubber dam' },
        detail: { fa: 'در دندان زنده با التهاب حاد، سرسوزن تزریق داخل پالپی را پیش از رسیدن به پالپ آماده داشته باشید.', en: 'Prepare supplemental buccal, PDL, or intrapulpal backup prior to unroofing hyperalgesic pulp.' },
        instrumentRef: 'inst-rubber-dam-forceps',
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'endo-em-s2',
        text: { fa: 'ایجاد دسترسی، پالپوتومی/پالپکتومی (در موارد زنده) یا پاکسازی کامل کانال و کنترل درناژ در آبسه حاد', en: 'Establish access and perform vital pulpotomy/pulpectomy or complete canal debridement/drainage per diagnosis' },
        detail: { fa: 'در آبسه حاد با تورم مواج داخل دهانی که از کانال تخلیه نشود، برش و درناژ (I&D) انجام دهید و با NaOCl بشویید.', en: 'Flush copiously with NaOCl; if localized fluctuant mucosal swelling persists after canal entry, perform intraoral I&D.' },
        materialRef: 'mat-naocl',
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-em-s3',
        text: { fa: 'خشک کردن ملایم، داروگذاری هیدروکسید کلسیم و برقراری سیل تاجی محکم با PTFE و پانسمان ۳.۵–۴ میلی‌متری', en: 'Place calcium hydroxide dressing, sterile PTFE spacer, and tight 3.5–4 mm temporary coronal seal' },
        detail: { fa: 'هرگز حفره دسترسی را باز نگذارید؛ در دندان دارای درد ضربه‌ای شدید، تماس اکلوژن پیش‌رس را با دقت آزاد کنید.', en: 'Never leave access cavities open; selectively relieve premature occlusal contact in acute percussion tenderness.' },
        materialRef: 'mat-rmgi',
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-em-s4',
        text: { fa: 'تعیین زمان پیگیری و درمان ریشه کامل، کنترل منطقی دارودرمانی و ابلاغ علائم هشدار بازگشت فوری به بیمار', en: 'Schedule definitive RCT follow-up, apply antibiotic stewardship, and give red-flag return warnings' },
        detail: { fa: 'آنتی‌بیوتیک تنها در صورت علائم سیستمیک یا عفونت منتشر (و طبق پروتکل رسمی کلینیک/تداخلات) تجویز گردد.', en: 'Reserve systemic antimicrobials for spreading/systemic infection per verified institutional protocol.' },
        sourceRef: 'local-clinic-protocol-unverified',
      },
    ],
    qualityControl: [
      { fa: 'شناسایی قطعی دندان مسبب با تست عینی، کاهش فشار/درد و بسته شدن کامل حفره دسترسی پیش از ترخیص', en: 'Objective source tooth confirmation, decompression/debridement, and sealed access cavity prior to dismissal' },
      { fa: 'عدم تجویز آنتی‌بیوتیک غیراستاندارد برای پالپیت زنده یا درد لوکالیزه بدون نشانه سیستمیک', en: 'Confirmed antibiotic stewardship avoiding routine antimicrobials for localized vital pulpitis' },
    ],
    safetyNotes: [
      {
        fa: 'در صورت وجود تورم منتشر فاسیال، تب، تریسموس پیشرونده یا مشکل بلع/تنفس، ارجاع فوری به اورژانس جراحی فک و صورت الزامی است.',
        en: 'Screen immediately for systemic involvement (fever, progressive trismus, dysphagia, spreading cellulitis) requiring urgent OMS escalation.',
      },
      {
        fa: 'بستن کامل حفره با پانسمان موقت حتی در آبسه حاد (پس از توقف تخلیه اولیه زیر ساکشن) از عفونت ثانویه شدید جلوگیری می‌کند.',
        en: 'Even after draining an acute abscess chairside, dry and seal the access cavity rather than leaving it open to oral bacteria.',
      },
    ],
    warnings: [
      { fa: 'بدون شناسایی دقیق دندان مسبب و ثبت تست حیات، هرگز حفره دسترسی اورژانسی باز نکنید.', en: 'Never initiate emergency pulp entry without objective sensibility testing and radiographic confirmation of the culprit tooth.' },
    ],
    commonMistakes: [
      {
        fa: 'تجویز بی‌رویه آنتی‌بیوتیک برای پالپیت برگشت‌ناپذیر بدون علائم سیستمیک یا بدون مداخله موضعی در کانال.',
        en: 'Prescribing antibiotics for localized irreversible pulpitis where local debridement is the actual treatment.',
      },
      {
        fa: 'باز گذاشتن حفره دسترسی بین جلسات که باعث ورود باکتری‌های جدید، پرشدن کانال با خوراکی و افزایش ریسک شکست درمان ریشه می‌شود.',
        en: 'Leaving the tooth open to drain between visits, introducing poly-microbial oral contamination and recurrent flare-ups.',
      },
    ],
    troubleshooting: [
      { fa: 'در پالپیت حاد مقاوم به بلاک معمولی، تزریق مکمل اینفیلیتراسیون باکال، PDL یا داخل پالپی سریع با فشار کوتاه پس از تماس با پالپ را به کار ببرید.', en: 'For hot teeth refractory to primary nerve block, employ supplemental buccal/PDL or brief high-pressure intrapulpal anesthesia.' },
      { fa: 'در صورت ادامه ترشح چرک فراوان داخل کانال حین جلسه، زیر رابردم حدود ۱۰–۱۵ دقیقه فرصت تخلیه با شستشوی متناوب بدهید و سپس پس از خشک کردن نسبی با کلسیم هیدروکساید و پانسمان محکم ببندید.', en: 'If active canal purulence drains continuously, allow monitored chairside drainage under rubber dam with alternating NaOCl rinses, then medicate and seal tightly.' },
    ],
    documentation: [
      { fa: 'ثبت علائم حیاتی/سیستمیک، نتایج تست‌های تشخیصی دندان عامل و مجاور، نوع اقدام اورژانس (پالپوتومی/پالپکتومی/I&D)، پانسمان و دستورالعمل علائم هشدار به بیمار', en: 'Document vitals/systemic screen, objective sensibility findings, emergency procedure (pulpotomy/pulpectomy/I&D), temporary seal, and written return precautions' },
    ],
    sourceIds: ['ingle-endo', 'cohen-endo', 'aae-endo', 'aae-vpt-2021', 'ese-2023-s3', 'ada-endo-antibiotics-2019', 'malamed-anesthesia', 'little-falace', 'local-clinic-protocol-unverified'],
    tags: ['emergency', 'pulpitis', 'abscess', 'hot tooth', 'antibiotic stewardship', 'اورژانس اندو'],
  }),
];
