import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ENDODONTICS_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'endo-canal-shaping',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-canal-shaping',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'شکل‌دهی مکانیکی کانال ریشه',
      en: 'Canal Shaping & Glide Path',
    },
    englishTerminology: 'Glide Path & Rotary NiTi Shaping',
    summary: {
      fa: 'راهنمای جامع آماده‌سازی مسیر لغزش (Glide Path)، بیومکانیک فایل‌های NiTi (خستگی پیچشی در مقابل خمشی چرخشی)، پیش‌گشادی تاجی، تکنیک Anticurvature در نواحی خطر فورکیشن، Apical Gauging و مدیریت لج یا شکستگی ابزار.',
      en: 'Comprehensive guide to manual/rotary glide path establishment, NiTi torsional vs. cyclic fatigue biomechanics, anticurvature danger-zone protection, apical gauging, and ledge/separation troubleshooting.',
    },
    description: {
      fa: 'اصول علمی شکل‌دهی تدریجی کانال ریشه از برداشت مثلث‌های عاجی تاجی و ایجاد Glide Path قابل تکرار (#10–#15) تا شکل‌دهی مخروطی با NiTi و حفظ مسیر اصلی بدون انحراف اپیکال یا پرفوراسیون.',
      en: 'Stepwise mechanical canal enlargement protocol—from coronal dentin triangle removal and reproducible #10–#15 glide path creation to continuous tapered NiTi shaping while preserving original canal curvature.',
    },
    purpose: {
      fa: 'ایجاد یک مخروط پیوسته از دهانه تا تنگی اپیکال که ضمن حفظ دیواره عاجی پری‌سرویکال و احترام به آناتومی ریشه، نفوذ کافی محلول شستشو و تطابق آبچوریشن را میسر کند.',
      en: 'Achieve a continuous tapered preparation from orifice to apical constriction that preserves pericervical dentin and original anatomy while enabling deep irrigant exchange and predictable obturation.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 25,
    icon: 'Activity',
    indications: [
      { fa: 'کانال‌های ریشه دارای دسترسی خط مستقیم و طول کارکرد تاییدشده آماده برای پاکسازی شیمیایی-مکانیکی', en: 'Negotiated root canals with straight-line access and verified working length ready for shaping' },
      { fa: 'کانال‌های خمیده، بیضی یا کلسیفیه نیازمند آماده‌سازی محافظه‌کارانه با فایل‌های NiTi انعطاف‌پذیر', en: 'Curved, oval, or constricted canals requiring controlled flexible NiTi instrumentation' },
    ],
    contraindications: [
      { fa: 'ورود فایل روتاری شکل‌دهنده پیش از ایجاد مسیر لغزش باز و قابل تکرار (حداقل تا فایل دستی #10/#15)', en: 'Advancing rotary NiTi shaping files before confirming an open, reproducible manual glide path (#10/#15)' },
      { fa: 'کاربرد فایل‌های تیپر زیاد در کانال‌های با انحنای دوگانه (S-Curve) شدید یا ریشه‌های نازک مستعد Strip Perforation', en: 'Using aggressive large-taper files in sharp S-curves or thin roots prone to strip perforation' },
    ],
    patientFactors: [
      { fa: 'ارزیابی شدت و شعاع انحنای ریشه (روش اشنایدر)، انحنای باکولینگوال پنهان، و کلسیفیکاسیون در گرافی اولیه', en: 'Assess degree and radius of curvature, hidden buccolingual curves, and calcification on pre-op radiographs' },
      { fa: 'بررسی میزان باز شدن دهان بیمار در مولرهای دوم برای جلوگیری از اعمال گشتاور خمشی ناخواسته به دسته فایل', en: 'Verify posterior vertical opening in second molars so handpiece tilt does not induce coronal file stress' },
    ],
    requiredInstruments: [
      { fa: 'فایل‌های دستی C-Pilot و K-File سایز #08، #10، #15 و #20 برای Glide Path و Apical Gauging', en: 'Hand C-Pilot and K-files (#08, #10, #15, #20) for glide path and apical gauging' },
      { fa: 'اندوموتور دارای کنترل دقیق گشتاور (Torque-Controlled) و قابلیت معکوس خودکار (Auto-Reverse)', en: 'Torque-controlled endomotor with calibrated auto-reverse safety function' },
      { fa: 'ست فایل‌های روتاری یا رسیپروکال NiTi (شامل اوریفیس اوپنر و فایل‌های شکل‌دهنده انعطاف‌پذیر)', en: 'NiTi rotary or reciprocating shaping sequence (orifice opener + flexible heat-treated shaping files)' },
      { fa: 'اسفنج استریل تمیزکننده شیار فایل، خط‌کش میلی‌متری اندو و پنس قفل‌دار', en: 'Sterile endo clean-stand, precision endo gauge, and locking pliers' },
    ],
    instrumentRefs: ['inst-endo-files', 'inst-dg16'],
    materials: [
      { fa: 'محلول هیپوکلریت سدیم فراوان برای پر بودن اتاق پالپ حین کار (شستشو بین هر پاس فایل)', en: 'Copious NaOCl maintained inside pulp chamber and flushed between every file pass' },
      { fa: 'ژل EDTA جهت روان‌کاری فایل‌های دستی اولیه در کاوش کانال‌های تنگ', en: 'EDTA gel lubricant for initial hand negotiation of narrow canals' },
      { fa: 'نرمال سالین استریل و پیپرپوینت برای کنترل مسیر پیش از پایان', en: 'Sterile saline and paper points for final debris checks' },
    ],
    materialRefs: ['mat-naocl', 'mat-edta'],
    equipmentPreparation: [
      { fa: 'تنظیم برنامه سرعت (RPM) و حد گشتاور (Ncm) اندوموتور دقیقاً مطابق برگه راهنمای (IFU) سیستم فایل منتخب', en: 'Set endomotor RPM and torque limit strictly according to the selected NiTi file system IFU' },
      { fa: 'بررسی سلامت هد هندپیس (نبود لرزش و چرخش هم‌مرکز فایل)، اتصال استاپ‌های صاف و بازرسی میکروسکوپی شیار فایل‌ها', en: 'Verify concentric handpiece chuck rotation, perpendicular depth stops, and unblemished file flutes' },
    ],
    contentSections: [
      {
        id: 'endo-shape-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهداف بیومکانیکی شکل‌دهی و حفاظت از عاج پری‌سرویکال', en: '1. Biomechanical Objectives & Pericervical Dentin Preservation' },
        body: {
          fa: 'شکل‌دهی کانال صرفاً «تراش و گشادکردن» نیست؛ هدف آن ایجاد یک فضای مخروطی پیوسته و هم‌مرکز با مسیر آناتومیک اصلی است که ضمن تبادل موثر محلول شستشو در یک‌سوم اپیکال، دیواره عاجی طوق دندان (Pericervical Dentin) را برای دوام مکانیکی درازمدت حفظ کند.',
          en: 'Mechanical shaping creates a continuously tapering funnel following the original canal trajectory so irrigants reach the apical third and obturation materials adapt cleanly—without needlessly sacrificing pericervical dentin essential for tooth fracture resistance.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-shape-sec-mechanics',
        domain: 'indications',
        title: { fa: '۲. اصول پیش‌گشادی تاجی، Glide Path و پیشگیری از خستگی فایل', en: '2. Coronal Pre-Flaring, Glide Path & NiTi Fatigue Mechanics' },
        body: {
          fa: 'فایل‌های نیکل-تیتانیوم تحت دو نوع تنش متمایز قرار می‌گیرند: شکستگی پیچشی (Torsional Failure هنگام گیر کردن نوک فایل در کانال تنگ‌تر از قطر نوک) و خستگی خمشی چرخشی (Cyclic Fatigue هنگام چرخش مداوم در انحنای تند). هر دو خطا با رعایت پروتکل پیش‌گشادی و Glide Path به شدت قابل پیشگیری‌اند.',
          en: 'NiTi instruments fail through two distinct mechanisms: torsional overload (tip binds while shank keeps rotating) and cyclic flexural fatigue (repeated tension-compression cycles around a curve). Pre-flaring and glide path management prevent both.',
        },
        bullets: [
          {
            fa: 'پیش‌گشادی تاجی (Coronal Pre-Flaring): حذف مثلث‌های عاجی روی دهانه با اوریفیس اپنر و حرکت برسینگ دور از فورکیشن، اصطکاک یک‌سوم تاجی را حذف کرده و مسیر مستقیم تا انحنای میانی می‌سازد.',
            en: 'Coronal pre-flaring removes coronal dentin interferences via brushing strokes away from the furcation, reducing coronal binding on shaping files.',
          },
          {
            fa: 'ایجاد مسیر لغزش (Glide Path): عبور نرم و قابل تکرار فایل دستی #10 و #15 تا طول کارکرد به فایل NiTi بعدی فضا می‌دهد تا نوک آن در دیواره گیر نکند (جلوگیری از Taper-Lock و شکستگی پیچشی).',
            en: 'A reproducible #10–#15 glide path ensures the rotary tip rides freely inside a pre-cleared pathway, dramatically reducing torsional taper-lock.',
          },
          {
            fa: 'روش حرکت کوتاه بدون فشار (Pecking Motion): فایل چرخان را با پیشروی ۱–۲ میلی‌متری در پاس‌های کوتاه بدون فشار (معمولاً ۲–۳ بار یا مطابق IFU سیستم منتخب) وارد کنید، خارج کرده شیارها را پاک و کانال را شستشو دهید؛ هرگز فایل را در یک طول ثابت نگه ندارید (کاهش خستگی چرخشی).',
            en: 'Advance in 1–2 mm passive pecking increments (typically 2–3 passes or per the specific NiTi IFU) before wiping flutes and irrigating; never dwell statically at working length inside a curve.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-shape-sec-anatomy',
        domain: 'patientAssessment',
        title: { fa: '۳. منطقه خطر فورکیشن، تکنیک Anticurvature و Apical Gauging', en: '3. Furcal Danger Zone, Anticurvature Filing & Apical Gauging' },
        body: {
          fa: 'در ریشه‌های خمیده (مانند ریشه مزیال مولر پایین و مزیوباکال مولر بالا)، دیواره داخلی رو به سمت فورکیشن («منطقه خطر») ضخامت بسیار کمی دارد و با تراش بی‌احتیاط دچار سوراخ‌شدگی نواری (Strip Perforation) می‌شود.',
          en: 'Inside curved molar roots, dentin thickness along the inner furcal wall ("danger zone") can be under 1 mm; intentional anticurvature direction keeps shaping centered safely toward bulkier outer walls.',
        },
        bullets: [
          {
            fa: 'برسینگ ضد-انحنا (Anticurvature Brushing): در یک‌سوم تاجی و میانی، حرکت برسینگ فایل را به سمت دیواره ضخیم‌تر بیرونی (مثلاً مزیال در ریشه مزیال مولر پایین) هدایت کنید و از فشار به دیواره رو به فورکیشن پرهیز نمایید.',
            en: 'Direct coronal/mid-root brushing strokes toward the thicker outer wall (away from the furcation) to avoid strip perforation.',
          },
          {
            fa: 'تفاوت پاتنسی اپیکال (Patency) و سنجش قطر اپیکال (Apical Gauging): پاتنسی به معنای عبور بسیار ملایم و غیرگیرنده فایل ظریف (#08 یا #10) به اندازه حدود ۰.۵–۱ میلی‌متر فراتر از طول کارکرد / تنگی اپیکال جهت پاک ماندن فورامن از دبریس است؛ در حالی که Apical Gauging با فایل دستی متناسب بررسی می‌کند آیا انتهای کانال به قطر نهایی مطلوب درآمده است یا خیر.',
            en: 'Apical patency gently passes a small flexible file (#08 or #10) ~0.5–1.0 mm past working length/constriction without binding to clear dentin mud, whereas apical gauging verifies the final prepared apical diameter with snug hand files seated at working length.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-shape-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۴. محدودیت‌های شکل‌دهی بیش از حد و ملاحظات سیستم‌های رسیپروکال در مقابل چرخشی', en: '4. Limits of Over-Enlargement & Motion Considerations' },
        body: {
          fa: 'تراش بیش‌ازحد قطر یا تیپر اپیکال در کانال‌های خمیده باعث جابه‌جایی مسیر اپیکال (Transportation)، ایجاد شکل ساعت شنی (Zipping) یا میکروکرک عاجی می‌شود. انتخاب سایز نهایی باید بین امکان شستشوی کافی و حفظ استحکام ریشه تعادل برقرار کند.',
          en: 'Excessive apical size or rigid large tapers in curved canals cause apical transportation, elbow/zip defects, and structural weakening; balance irrigant access against dentin preservation.',
        },
        bullets: [
          {
            fa: 'در کانال‌های بیضی‌شکل (مانند دیستال مولر پایین یا پرمولر تک‌ریشه)، فایل چرخشی مقطع دایره‌ای ایجاد می‌کند و قطب‌های باکال/لینگوال را دست‌نخورده می‌گذارد؛ شستشو و اکتیواسیون یا برسینگ ملایم جانبی مکمل ضروری است.',
            en: 'Rotary files cut circular cross-sections that leave buccal/lingual poles of oval canals uninstrumented—combine with cautious lateral brushing and active irrigation.',
          },
          {
            fa: 'از ژل EDTA برای فایل‌های روتاری در کانال خشک پرهیز کنید؛ حین چرخش فایل NiTi، کانال باید مملو از محلول مایع NaOCl باشد تا خنک‌کاری و تعلیق دبریس انجام شود.',
            en: 'During rotary shaping, keep canals flooded with liquid NaOCl (not thick pastes alone) to cool alloy, lubricate flutes, and suspend shavings.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-shape-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. کالیبراسیون اندوموتور، هندپیس و بازرسی فایل‌ها', en: '5. Endomotor Calibration, Chuck Concentricity & File Inspection' },
        body: {
          fa: 'تفاوت میان گشتاور استاندارد و حرکت چرخشی خارج از محور (Run-out) مستقیماً ریسک شکستگی ناگهانی فایل NiTi را بالا می‌برد.',
          en: 'Verified endomotor torque ceilings, concentric chuck rotation, and pre-insertion flute inspection eliminate preventable mechanical fractures.',
        },
        bullets: [
          {
            fa: 'تنظیم دقیق سرعت (RPM) و حد گشتاور هر فایل دقیقاً مطابق بروشور سازنده (IFU) پیش از ورود به کانال.',
            en: 'Set RPM and torque limit strictly per the selected NiTi file manufacturer IFU before touching dentin.',
          },
          {
            fa: 'بررسی چرخش هم‌مرکز نوک فایل در هندپیس و تعویض فوری فایل در صورت مشاهده بازشدگی شیار یا خمیدگی نوک.',
            en: 'Spin-check rotary concentricity outside the mouth and discard any file showing unwound flutes or tip kinks.',
          },
        ],
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-shape-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس اجرایی شکل‌دهی از پیش‌گشادی تا Apical Gauging', en: '6. Stepwise Shaping Sequence: Pre-Flaring to Apical Gauging' },
        body: {
          fa: 'پیروی از سکانس توصیه‌شده در IFU سیستم منتخب (که معمولاً با پیش‌گشادی تاجی پیش از شکل‌دهی کامل طول کارکرد آغاز می‌شود) تنش برش را میان طول‌های مختلف تقسیم کرده و تخلیه دبریس را تسهیل می‌نماید.',
          en: 'Following the selected file system’s IFU sequence—typically beginning with coronal pre-flaring prior to full-length apical shaping—relieves mid-root stress and maintains debris evacuation.',
        },
        bullets: [
          {
            fa: 'پیش‌گشادی تاجی، تثبیت Glide Path (#10/#15)، بازبینی طول کارکرد پس از صاف‌شدن انحنای تاجی، سپس پیشروی پیوسته فایل‌های شکل‌دهنده همراه شستشو و پاتنسی.',
            en: 'Sequence: coronal pre-flaring, reproducible #10/#15 glide path, working-length recheck, progressive NiTi passes with frequent NaOCl flushing, and gentle patency.',
          },
          {
            fa: 'تایید قطر نهایی با Apical Gauging دستی؛ فایل دستی متناظر باید به نرمی در طول کارکرد مقاومت ملموس نشان دهد.',
            en: 'Verify final apical diameter by gauging passively at working length with matched ISO hand files.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-shape-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای حین شکل‌دهی (لج، ترانسپورتیشن، استریپ پرفوراسیون)', en: '7. Shaping Errors & Prevention (Ledging, Transportation, Strip)' },
        body: {
          fa: 'کاربرد فایل روتاری با فشار اپیکال در کانال تنگ بدون Glide Path یا ادامه فایلینگ با شیار پر از براده عاج، عامل اصلی ایجاد پله، زیپ اپیکال و شکستگی است.',
          en: 'Forcing rotary files against resistance without a glide path or rotating with debris-clogged flutes drives ledging, apical zipping, and torsional failure.',
        },
        bullets: [
          {
            fa: 'عبور نکردن مکرر با فایل سفت یا روتاری در کانال خمیده بدون شستشو، موجب انحراف مرکز کانال (Transportation) و Strip Perforation می‌شود.',
            en: 'Over-enlarging curves with stiff instruments or neglecting anticurvature strokes transports the apex and thins the furcal danger zone.',
          },
          {
            fa: 'چشم‌پوشی از تمیز کردن مداوم شیار فایل یا فراموش کردن بازبینی طول کارکرد پس از حذف انحنای تاجی.',
            en: 'Omitting mid-sequence flute cleaning or failing to re-confirm working length after coronal curve straightening.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-shape-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی پله (Ledge)، انسداد دبریس و شکستگی ابزار', en: '8. Troubleshooting Ledge Formation, Blockage & File Separation' },
        body: {
          fa: 'به محض احساس مقاومت سخت ناگهانی یا تغییر طول، پیشروی را متوقف کرده و طبق الگوریتم اصلاحی عمل کنید.',
          en: 'Stop advancement immediately at the first tactile stop or loss of length and apply targeted corrective intervention.',
        },
        bullets: [
          {
            fa: 'مدیریت پله (Ledge Bypass): توقف فوری فایل روتاری، شستشوی فراوان با NaOCl، ایجاد خم ملایم ۲–۳ میلی‌متری در نوک فایل #08 یا #10 (Pre-curving)، چرخش جهت‌دار تا افتادن داخل مسیر اصلی و کوتاه‌کردن حرکت‌های رفت‌وبرگشتی چندمیلی‌متری تا باز شدن مجدد Glide Path.',
            en: 'Ledge bypass: halt rotary instrumentation, irrigate copiously, pre-curve tip of a #08/#10 hand file, orient tip away from the ledge to regain the true lumen, and file short strokes until smooth.',
          },
          {
            fa: 'در صورت شکستگی فایل داخل کانال: ثبت دقیق رادیوگرافی برای موقعیت قطعه، پرهیز از تخریب کورکورانه عاج و اطلاع‌رسانی شفاف به بیمار جهت تصمیم‌گیری بای‌پس، خارج‌سازی یا ارجاع تخصصی.',
            en: 'Separated instrument: capture an angled radiograph to map fragment location relative to curvature, avoid blind dentin gouging, inform patient openly, and plan bypass/retrieval/referral.',
          },
        ],
        sourceIds: ['ingle-endo', 'cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-shape-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۹. معیارهای کنترل کیفیت شکل‌دهی', en: '9. Shaping Quality Control Criteria' },
        body: {
          fa: 'شکل‌دهی زمانی موفق است که فایل دستی متناظر با قطر پایانی بدون فشار تا طول کارکرد بنشیند، جریان شستشو آزادانه تا نزدیک اپکس برسد و مسیر کانال بدون جابه‌جایی باقی بماند.',
          en: 'Shaping is complete when a matched hand file seats passively to working length, irrigation flows freely into the apical third, and original canal curvature remains centered.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-shape-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی ابزارها و محافظت بافتی', en: '10. Mechanical & Alloy Safety Considerations' },
        body: {
          fa: 'حفظ رابردم ایمن در سراسر فایلینگ، استفاده مداوم از کنترل گشتاور و جایگزینی به‌موقع فایل‌های ظریف از حوادث پرهزینه‌ پیشگیری می‌کند.',
          en: 'Continuous rubber dam protection, active torque-limit safety, and disciplined fine-file disposal safeguard both tooth and patient.',
        },
        bullets: [
          {
            fa: 'فایل‌های دستی ظریف (#06 تا #10 یا هر فایل #15 خم‌شده) که دچار تاشدگی شده‌اند فوراً از سینی خارج شوند و برای پیشگیری از شکستگی چرخشی در کانال‌های با انحنای شدید از فایل جدید مطابق IFU و سیاست کنترل عفونت موسسه استفاده گردد.',
            en: 'Immediately discard single-use fine scouting files (#06–#10) or any bent #15/kinked instruments, and dedicate fresh NiTi files for severe curves per IFU and institutional policy.',
          },
          {
            fa: 'همواره حین ورود فایل‌های چرخشی، کانال را پر از محلول NaOCl نگه دارید و هرگز بدون تایید Glide Path از سرعت/گشتاور بالا استفاده نکنید.',
            en: 'Maintain continuous chamber NaOCl lubrication during rotary instrumentation and never exceed IFU torque limits.',
          },
        ],
        sourceIds: ['aae-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-shape-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی مشخصات شکل‌دهی کانال', en: '11. Shaping Chart Documentation' },
        body: {
          fa: 'ثبت مشخصات فایل پایانی هر کانال برای انتخاب دقیق کن گوتاپرکا و ارزیابی سیکل عمر فایل‌های کلینیک ضروری است.',
          en: 'Charting final canal dimensions guides master-cone selection and tracks instrument usage history.',
        },
        bullets: [
          {
            fa: 'ثبت Master Apical File (MAF)، تیپر پایانی و سیستم NiTi مورد استفاده برای هر کانال، همراه بازبینی نهایی WL و وضعیت پاتنسی.',
            en: 'Record Master Apical File (MAF), final taper, NiTi system used per canal, confirmed final WL, and apical patency status.',
          },
          {
            fa: 'گزارش هرگونه مانع کلسیفیه، پله اصلاح‌شده یا جداشدن ابزار با تصویر رادیوگرافیک.',
            en: 'Log any encountered calcifications, corrected ledges, or separated fragments with supporting radiographs.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-shape-p1',
        text: { fa: 'تایید دسترسی خط مستقیم (Straight-line access) و حذف مثلث‌های عاجی تاجی', en: 'Confirm straight-line access and remove coronal dentin triangles' },
        detail: { fa: 'فایل #10 باید بدون کمان‌برداشتن روی دیواره حفره دسترسی به داخل کانال وارد شود.', en: 'Verify a #10 file enters the canal without deflecting off overhanging coronal access walls.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-shape-p2',
        text: { fa: 'تنظیم دقیق طول کارکرد و برنامه سرعت/گشتاور اندوموتور مطابق IFU فایل انتخابی', en: 'Verify working lengths and configure endomotor torque/RPM per file IFU' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-shape-s1',
        text: { fa: 'بازگشایی اولیه یک‌سوم تاجی با اوریفیس اپنر همراه با حرکت برسینگ دور از فورکیشن', en: 'Perform cautious coronal flaring with orifice opener directed away from furcation danger zone' },
        detail: { fa: 'در ریشه مزیال مولر پایین، فشار برسینگ به سمت دیواره مزیال و دور از منطقه خطر دیستال باشد.', en: 'Brush away from the thin furcal danger zone in molar roots to prevent strip perforation.' },
        instrumentRef: 'inst-endo-files',
      },
      {
        id: 'endo-shape-s2',
        text: { fa: 'ایجاد Glide Path قابل تکرار با فایل‌های دستی #10 و #15 تا طول کارکرد کامل', en: 'Establish reproducible glide path with #10 and #15 hand files to full working length' },
        detail: { fa: 'پیش از آوردن اولین فایل شکل‌دهنده روتاری، فایل #15 باید به نرمی و بدون گیر تاجی به طول کارکرد برسد.', en: 'Confirm a #15 hand file reaches full WL passively before introducing shaping NiTi instruments.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-shape-s3',
        text: { fa: 'شکل‌دهی تدریجی با فایل‌های NiTi با حرکت کوتاه بدون فشار، پاک کردن شیار و شستشو پس از هر چند پاس (مطابق IFU)', en: 'Advance NiTi files in gentle pecking strokes, cleaning flutes and irrigating frequently per file IFU' },
        detail: { fa: 'فایل روتاری نباید هرگز در یک نقطه ثابت بچرخد و کانال همواره باید مملو از محلول NaOCl باشد.', en: 'Never hold a rotating NiTi file stationary at length; keep the canal flooded with liquid NaOCl.' },
        warning: { fa: 'شیارهای فایل را پس از هر بار خروج بازرسی کنید و فایل دارای بازشدگی پیچش یا لکه براق را فوراً کنار بگذارید.', en: 'Inspect flutes after every withdrawal and immediately discard any file with unwinding or shiny stress spots.' },
        instrumentRef: 'inst-endo-files',
        materialRef: 'mat-naocl',
        critical: true,
      },
      {
        id: 'endo-shape-s4',
        text: { fa: 'بازبینی مجدد طول کارکرد، انجام Apical Gauging و حفظ پاتنسی ملایم با فایل #08/#10', en: 'Re-verify working length, perform apical gauging with hand file, and confirm gentle patency' },
        detail: { fa: 'حصول نشست دقیق و مقاومت ملایم با فایل دستی هم‌سایز MAF در طول کارکرد (و توقف فایل یک سایز بزرگ‌تر پیش از WL) قطر نهایی اپیکال آماده شده را تایید می‌کند.', en: 'Verify snug apical seating of the matched MAF hand file at full working length (with the next larger ISO size stopping short) to confirm prepared apical diameter.' },
      },
    ],
    qualityControl: [
      { fa: 'رسیدن غیرتهاجمی مستر اپیکال فایل دستی به طول کارکرد بدون گیر کردن میانی', en: 'Master apical hand file seats passively to working length without coronal binding' },
      { fa: 'حفظ مسیر آناتومیک کانال بدون جابه‌جایی اپیکال (Zip/Transportation) یا تشکیل لج', en: 'Preserved original canal trajectory free of apical transportation or ledges' },
      { fa: 'بررسی سلامت تمام فایل‌های روتاری خارج‌شده بدون شکستگی یا تغییر فرم شیار', en: 'All retrieved rotary instruments intact with zero tip loss or unwinding' },
    ],
    safetyNotes: [
      {
        fa: 'پس از هر بار خروج فایل NiTi، شیارهای فایل را پاک کرده و بازرسی کنید تا پیچ‌خوردگی (Unwinding) ایجاد نشده باشد.',
        en: 'Clean and inspect NiTi flutes after every pass for unwinding or distortion to prevent separation.',
      },
      {
        fa: 'فایل‌های با سایز کوچک (#08 و #10) یا هر فایلی که در انحنای شدید کار کرده است را پس از پایان همان دندان دور بیندازید.',
        en: 'Discard fine #08/#10 files and instruments stressed in severe curvatures immediately after single-tooth use.',
      },
    ],
    warnings: [
      { fa: 'فشار دادن فایل روتاری در کانال خشک یا بدون Glide Path مهم‌ترین عامل شکستگی پیچشی فایل است.', en: 'Forcing rotary files inside dry canals or unnegotiated paths causes torsional file separation.' },
    ],
    commonMistakes: [
      {
        fa: 'ورود فایل روتاری بدون ایجاد مسیر لغزش دستی (#10/#15) و تایید طول کارکرد.',
        en: 'Introducing rotary NiTi shaping files before establishing a manual #10/#15 glide path.',
      },
      {
        fa: 'بزرگ کردن بیش از حد ناحیه اپیکال یا تراش دیواره فورکیشن (Strip Perforation) در ریشه‌های مزیال مولرها.',
        en: 'Over-enlarging curved apical thirds or over-flaring the pericervical/furcal danger zone.',
      },
    ],
    troubleshooting: [
      { fa: 'در صورت احساس لج، فایل روتاری را متوقف کرده و با فایل #08 یا #10 دارای خم ملایم در نوک (Pre-curved) و ژل EDTA مسیر اصلی را با حرکات کوتاه و جهت‌دار بازیابی کنید.', en: 'If a ledge is felt, stop rotary instrumentation immediately and bypass gently using a pre-curved #08/#10 hand file with EDTA lubrication.' },
      { fa: 'در صورت به صدا درآمدن آلارم گشتاور یا معکوس شدن خودکار اندوموتور، فایل را فوراً بیرون آورده شیارها را پاک و کانال را شستشو دهید؛ مجدداً فشار نیاورید.', en: 'If endomotor auto-reverse triggers, withdraw immediately, clean flutes, irrigate debris, and check glide path before re-entering.' },
    ],
    documentation: [
      { fa: 'ثبت سیستم فایل مورد استفاده، مستر اپیکال سایز (MAF)، تیپر نهایی و تایید پاتنسی در پرونده', en: 'Record file system used, master apical file size/taper, and patency status in chart' },
      { fa: 'ثبت هرگونه لج، انسداد یا حادثه شکستگی ابزار همراه موقعیت دقیق و برنامه اطلاع‌رسانی/ارجاع', en: 'Document any ledge, blockage, or instrument separation location and specialist consultation plan' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'manufacturer-ifu-unverified'],
    tags: ['canal shaping', 'glide path', 'niti', 'apical gauging', 'شکل دهی کانال'],
  }),

  buildGuide({
    id: 'endo-obturation-prep',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-obturation-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی پرکردن کانال (آبچوریشن)',
      en: 'Obturation Preparation',
    },
    englishTerminology: 'Master Cone Selection & Canal Drying',
    summary: {
      fa: 'راهنمای کامل کنترل معیارهای آماده بودن کانال برای پرکردن، انتخاب و کالیبراسیون مستر کن (Tug-Back واقعی در مقابل گیر کاذب)، رادیوگرافی تاییدی، ضدعفونی کن‌ها، مقایسه شیمیایی سیلرها و پیشگیری از اکستروژن.',
      en: 'Comprehensive pre-obturation guide covering readiness criteria, master cone calibration and true apical tug-back, radiographic fit check, NaOCl cone disinfection, sealer moisture chemistry (epoxy vs. bioceramic vs. ZOE), and extrusion control.',
    },
    description: {
      fa: 'مراحل تضمین خشک بودن کانال و تطابق دقیق مستر کن گوتاپرکا با تنگی اپیکال پیش از به‌کارگیری سیلر و پرکردن سه‌بعدی، شامل نکات انتخاب سیلر و تمیز کردن اتاق پالپ زیر سطح CEJ.',
      en: 'Protocol verifying dry clean canal readiness, calibrated master gutta-percha cone tug-back, radiographic verification, cone disinfection, sealer compatibility, and sub-CEJ coronal clearance.',
    },
    purpose: {
      fa: 'برقراری سیل پایدار اپیکال و جانبی بدون حفره و بدون عبور مواد پرکردنی به بافت پریاپیکال یا ایجاد تغییر رنگ تاجی پس از درمان.',
      en: 'Establish a dense, void-free apical and lateral seal without extruding core/sealer materials periapically or causing post-treatment crown discoloration.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Activity',
    indications: [
      { fa: 'کانال شکل‌دهی و شستشوشده در بیمار فاقد درد خودبه‌خودی حاد، فاقد تورم فعال و با دیواره عاجی تمیز و بدون ترشح چرکی/خونریزی', en: 'Cleaned and shaped canals in a clinically stable tooth free of acute fluctuant swelling, active hemorrhage, or purulent exudate' },
    ],
    contraindications: [
      { fa: 'ادامه خونریزی، ترشح سرسخت یا اگزودای مداوم که با پیپرپوینت خشک نشود (نیازمند داروگذاری هیدروکسید کلسیم و جلسه بعد است)', en: 'Persistent canal weeping, hemorrhage, or exudate preventing clean canal drying (defer and place calcium hydroxide)' },
      { fa: 'قرار دادن سیلر اوژنول‌دار (ZOE) هنگام برنامه‌ریزی برای چسباندن فوری پست فایبر با سمان رزینی در همان جلسه', en: 'Selecting eugenol-based sealer (ZOE) when immediate resin-bonded fiber post cementation is planned' },
    ],
    patientFactors: [
      { fa: 'تایید برطرف شدن علائم ضربانی یا حساسیت شدید به ضربه بین جلسات و کنترل سلامت پانسمان موقت قبلی', en: 'Confirm symptom quiescence between appointments and verify integrity of prior temporary seal' },
      { fa: 'بررسی مجاورت آناتومیک اپکس دندان با عصب آلوئولار تحتانی/منتال یا کف سینوس ماگزیلاری برای اعمال دقت مضاعف در کنترل اکستروژن', en: 'Assess proximity to the inferior alveolar/mental nerve canal or maxillary sinus floor on imaging for strict extrusion precautions' },
    ],
    requiredInstruments: [
      { fa: 'پنس قفل‌دار اندودانتیکس، خط‌کش میلی‌متری اندو و قیچی/تیغ بیستوری استریل', en: 'Endo locking pliers, endo ruler, and sterile scissors/scalpel blade' },
      { fa: 'اپکس گیج / بلوک کالیبراسیون کن گوتاپرکا (Gutta-Percha Sizing Block)', en: 'Endodontic gutta-percha calibration sizing gauge' },
      { fa: 'اسپریدرها و پلاگرهای عمودی مدرج دارای استاپ سیلیکونی (تنظیم‌شده ۵ میلی‌متر کوتاه‌تر از طول کارکرد برای تراکم عمودی)', en: 'Graduated finger spreaders and vertical pluggers with silicone stops' },
      { fa: 'اسلب شیشه‌ای استریل، اسپاتول مخلوط سیلر و سیستم گرم‌کننده یا حامل سیلر در صورت نیاز', en: 'Sterile glass mixing slab, spatula, and heat-carrier/plugger tips if using warm obturation' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-endo-files'],
    materials: [
      { fa: 'کن‌های گوتاپرکا و پیپرپوینت استریل هم‌تیپر و هم‌سایز با مستر اپیکال فایل', en: 'Matched-taper sterile gutta-percha cones and absorbent paper points' },
      { fa: 'سیلر اندودانتیکس (اپوکسی رزین، کلسیم سیلیکات/بایوسرامیک یا ZOE بر اساس تکنیک و طرح ترمیم)', en: 'Endodontic sealer (epoxy resin, calcium-silicate bioceramic, or ZOE matched to technique)' },
      { fa: 'ظرف کوچک NaOCl و الکل ۷۰٪ یا سالین برای ضدعفونی و شستشوی سطحی کن‌های گوتاپرکا', en: 'Small dish of NaOCl plus sterile gauze with alcohol/saline for cone disinfection and rinse' },
      { fa: 'پنبه/گاز استریل آغشته به الکل برای پاک کردن اتاق پالپ و مواد سیل تاجی فوری', en: 'Alcohol-dampened sterile pellets for chamber cleanup and immediate orifice seal' },
    ],
    materialRefs: ['mat-naocl'],
    equipmentPreparation: [
      { fa: 'آماده کردن اپکس گیج استریل و ظرف ضدعفونی NaOCl کنار یونیت پیش از آزمایش کن‌ها', en: 'Stage sterile gutta-percha gauge and cone-disinfection well chairside' },
      { fa: 'بررسی تاریخ انقضا و قوام سیلر؛ در سیلر بایوسرامیک آماده از باز بودن مسیر نوک تیپ مطمئن شوید و در سیستم گرم‌کننده حرارت را مطابق IFU تنظیم کنید', en: 'Check sealer expiration and tip flow; calibrate thermal obturation unit settings strictly per IFU' },
    ],
    contentSections: [
      {
        id: 'endo-obt-sec-overview',
        domain: 'overview',
        title: { fa: '۱. معیارهای آمادگی بیولوژیک و هدف آبچوریشن', en: '1. Biological Readiness Criteria & Obturation Objectives' },
        body: {
          fa: 'آبچوریشن زمانی مجاز است که محیط کانال به تعادل بالینی رسیده باشد (عدم ترشح فعال، نبود بوی تعفن شدید، نبود تورم مواج و تحمل دندانی قابل قبول) و پاکسازی شیمیایی-مکانیکی کامل شده باشد. هدف پرکردن، محصور کردن باکتری‌های باقیمانده احتمالی و بستن کامل راه نفوذ مجدد از اپکس، کانال‌های جانبی و تاج است.',
          en: 'Obturation should only proceed once cleaning and shaping are complete and the tooth is clinically stable without active weeping, purulence, or acute swelling. The objective is entombing residual microbes and sealing apical, lateral, and coronal pathways against reinfection.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-obt-sec-tugback',
        domain: 'indications',
        title: { fa: '۲. انتخاب مستر کن، بیومکانیک Tug-Back واقعی و تایید رادیوگرافیک', en: '2. Master Cone Calibration, True Tug-Back vs. False Binding & Fit Check' },
        body: {
          fa: '«تاگ‌بک» (Tug-Back) به معنای مقاومت ملایم و کنترل‌شده در برابر خارج کردن کن دقیقاً در ۱ تا ۲ میلی‌متر اپیکال هنگام رسیدن به طول کارکرد است؛ نه گیر کردن کن در دیواره یک‌سوم تاجی یا میانی که «گیر کاذب» ایجاد می‌کند.',
          en: 'True apical tug-back denotes slight withdrawal resistance at working length resulting from accurate adaptation in the apical 1–2 mm—distinct from false coronal/mid-root binding.',
        },
        bullets: [
          {
            fa: 'تست تطبیق با اپکس گیج: اگر کن متناسب کمی شل بود یا از طول کارکرد فراتر رفت، هر بار با تیغ استریل و خط‌کش کالیبراسیون ۰.۵ میلی‌متر از نوک کن کوتاه کنید تا به توقف دقیق برسد.',
            en: 'Gauge customization: if a cone advances loose or long, trim 0.5 mm increments sharply on a sterile sizing gauge until firm tug-back occurs at working length.',
          },
          {
            fa: 'تایید رادیوگرافیک با رابردم و فریم رادیولوسنت: گرافی مستر کن پیش از هرگونه سیلرگذاری لازم است تا مطمئن شوید کن کوتاه‌تر از اپکس یا عبورکرده به بافت پریاپیکال نیست.',
            en: 'Master-cone radiograph: capture with the rubber dam and radiolucent frame in place prior to sealer dispensing to confirm apical seat without under- or over-extension.',
          },
          {
            fa: 'ضدعفونی سطحی کن گوتاپرکا: غوطه‌وری کوتاه کن انتخابی در NaOCl ۵.۲۵٪ (حدود ۱ دقیقه طبق پروتکل استاندارد؛ در غلظت‌های کمتر زمان تماس مطابق پروتکل/IFU بررسی شود) و سپس آبکشی با الکل ۷۰٪ یا سالین روی گاز استریل تا کریستال‌های نمک هیپوکلریت روی سطح کن باقی نمانند.',
            en: 'Cone disinfection: immerse fitted cones in 5.25% NaOCl for ~1 minute per classic disinfection guidance (verify contact duration for lower strengths per clinic/IFU protocol), then wipe/rinse with 70% alcohol or sterile saline so NaOCl crystals do not degrade the sealer interface.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo', 'senia-1975-gp'],
      },
      {
        id: 'endo-obt-sec-sealer',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. شیمی سیلرها، رطوبت کانال و انتخاب تکنیک آبچوریشن', en: '3. Sealer Chemistry, Dentin Moisture & Technique Limitations' },
        body: {
          fa: 'نوع خشک کردن کانال پیش از سیلرگذاری به شیمی سیلر وابسته است و رعایت نکردن آن مستقیماً سیل لبه‌ای را مختل می‌کند.',
          en: 'Optimal canal dryness depends directly on the chosen sealer chemistry; mismatches undermine setting reactions and interfacial sealing.',
        },
        bullets: [
          {
            fa: 'سیلرهای اپوکسی رزین: نیازمند عاج کاملاً خشک با پیپرپوینت است؛ آب اضافی داخل کانال پلیمریزاسیون اپوکسی را مختل و فضاهای خالی ایجاد می‌کند. در تراکم عمودی گرم از گرمای کنترل‌شده طبق IFU استفاده کنید.',
            en: 'Epoxy resin sealers require completely dried canal walls via paper points; pooled water impairs resin adaptation.',
          },
          {
            fa: 'سیلرهای کلسیم سیلیکات / بایوسرامیک: برای واکنش هیدراتاسیون به رطوبت طبیعی عاج نیاز دارند؛ بنابراین با پیپرپوینت خشک می‌شوند تا آب آزاد خارج گردد ولی از خشک کردن افراطی (Desiccation با الکل زیاد یا هوای پرفشار) پرهیز شود (تکنیک تک‌کن هیدرولیک مطابق IFU؛ گرمای شدید می‌تواند برخی سیلرهای بایوسرامیک را زود خشک کند).',
            en: 'Calcium-silicate bioceramic sealers rely on residual dentinal tubule moisture for hydration—blot standing irrigant cleanly without over-desiccating dentin, and verify thermal compatibility in the product IFU.',
          },
          {
            fa: 'سیلرهای پایه اوژنول (ZOE): اوژنول آزاد در دیواره‌های تاجی می‌تواند پلیمریزاسیون سمان رزینی و باندینگ کامپوزیت را مهار کند؛ لذا پاکسازی دقیق مکانیکی/الکلی اتاق پالپ و یا اجتناب از آن در موارد پست فایبر فوری مهم است.',
            en: 'ZOE sealers inhibit free-radical polymerization of adhesive resins; avoid or thoroughly decontaminate chamber walls before immediate resin bonding.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-obt-sec-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی علائم بیمار و وضعیت اپکس پیش از پرکردن', en: '4. Pre-Obturation Patient & Apical Readiness Check' },
        body: {
          fa: 'خشک ماندن واقعی کانال بدون ترشح خون یا چرک و نبود درد شدید خودبه‌خودی یا تورم مواج، پیش‌نیاز تصمیم به تکمیل آبچوریشن در همان جلسه است.',
          en: 'Confirm dry canal walls free of weeping exudate or purulence and clinical stability without acute fluctuant swelling before committing to obturation.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-obt-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی خط‌کش، پلاگرها و ضدعفونی کن گوتاپرکا', en: '5. Cone Sizing, Plugger Calibration & Obturation Unit Setup' },
        body: {
          fa: 'پیش‌تست پلاگرهای تراکم عمودی تا ۴–۵ میلی‌متری اپکس بدون تماس با دیواره و کالیبراسیون دمای ابزار حرارتی طبق IFU از گیرکردن و گرمای بیش‌ازحد جلوگیری می‌کند.',
          en: 'Pre-fit pluggers passively 4–5 mm short of WL and check thermal heat settings against IFU before introducing sealer.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-obt-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. سکانس مرحله‌به‌مرحله آبچوریشن و پاکسازی اتاق پالپ', en: '6. Stepwise Obturation & Coronal Orifice Finishing' },
        body: {
          fa: 'پس از تایید رادیوگرافیک مستر کن و انتخاب روش خشک‌کردن متناسب با نوع سیلر، پرکردن با کنترل طول و تراکم پیوسته انجام شده و دهانه تاج تمیز می‌گردد.',
          en: 'Proceed smoothly from verified master cone and sealer-specific canal drying to controlled compaction and meticulous chamber cleansing.',
        },
        bullets: [
          {
            fa: 'آغشته‌سازی یکنواخت کن با لایه نازک سیلر و نشاندن آرام آن تا رفرنس تاجی (جلوگیری از اثر پیستونی و فشار هوا/سیلر به اپکس).',
            en: 'Coat master cone sparingly and insert slowly with slight vertical pumping so air and excess sealer vent coronally rather than periapically.',
          },
          {
            fa: 'برش گوتاپرکا در سطح دهانه کانال یا زیر CEJ، تراکم عمودی تاجی و تمیزکاری الکلی تمام آثار سیلر پیش از سیل تاجی.',
            en: 'Sear gutta-percha cleanly at orifice/sub-CEJ level, compact coronally, and wipe chamber walls completely clean with alcohol before placing orifice seal.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-obt-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت رادیوگرافیک و سیل تاجی', en: '7. Post-Obturation Radiographic Quality Control' },
        body: {
          fa: 'رادیوگرافی نهایی با زاویه مناسب باید تراکم یکنواخت در کل طول کارکرد، نبود فضاهای خالی آشکار و برقراری سیل فوری تاجی را نشان دهد.',
          en: 'Post-obturation radiographs must demonstrate homogeneous density to working length, absence of gross voids, and immediate coronal protection.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-obt-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در آبچوریشن و پیشگیری', en: '8. Common Obturation Errors & Prevention' },
        body: {
          fa: 'اکثر نواقص آبچوریشن ریشه در پرکردن کانال خیس یا اکتفا به گیر کاذب تاجی بدون رادیوگرافی مستر کن دارد.',
          en: 'Most obturation defects stem from sealing wet weeping canals or accepting false coronal binding without a master-cone film.',
        },
        bullets: [
          {
            fa: 'سیل کردن کانال مرطوب با خون/اگزودا یا خشک کردن افراطی هنگام کاربرد سیلر بایوسرامیک.',
            en: 'Obturating persistently weeping canals or over-desiccating dentin against hydraulic bioceramic hydration rules.',
          },
          {
            fa: 'رها کردن گوتاپرکا یا سیلر حاوی بیسموت/اوژنول بالای CEJ که باعث تغییر رنگ خاکستری تاج یا تضعیف کامپوزیت بعدی می‌شود.',
            en: 'Leaving gutta-percha or eugenol/bismuth-containing sealer coronal to CEJ, risking tooth discoloration or composite bond inhibition.',
          },
        ],
        sourceIds: ['phillips-materials', 'cohen-endo'],
      },
      {
        id: 'endo-obt-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی مستر کن کوتاه، بلند یا فضای خالی رادیوگرافیک', en: '9. Troubleshooting Short/Long Cones & Obturation Voids' },
        body: {
          fa: 'اصلاح دقیق قبل از سخت شدن سیلر یا در پایان آبچوریشن، نیاز به درمان مجدد زودرس را برطرف می‌سازد.',
          en: 'Targeted correction before sealer set prevents early failure or secondary microleakage.',
        },
        bullets: [
          {
            fa: 'مستر کن کوتاه از طول کارکرد: بررسی بلوکه شدن اپیکال با فایل دستی MAF، شستشوی EDTA/NaOCl و حصول اطمینان از عدم وجود دبریس فشرده یا کن بیش‌ازحد ضخیم.',
            en: 'Short master cone: re-check apical patency with MAF hand file, flush debris, and verify matched canal taper rather than coronal binding.',
          },
          {
            fa: 'مشاهده فضای خالی (Void) در بخش تاجی/میانی گرافی: در حالی که سیلر تازه است، حرارت‌دهی کنترل‌شده و تراکم مجدد انجام داده و بخش تاجی را بازتراکم کنید.',
            en: 'Mid-root/coronal void on check film: re-condense promptly while sealer remains workable before final coronal seal.',
          },
        ],
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'endo-obt-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. کنترل اکستروژن عصبی/سینوسی و ایمنی حرارتی', en: '10. Nerve/Sinus Extrusion Safety & Thermal Caution' },
        body: {
          fa: 'ورود گوتاپرکا یا سیلر به ویژه مواد قلیایی یا رزین سفت‌شونده به داخل کانال عصب آلوئولار تحتانی یا منتال می‌تواند عوارض عصبی (پارستزی) ایجاد کند. از طرفی در تکنیک‌های گرم باید از سوختن رباط پریاپیکال جلوگیری نمود.',
          en: 'Over-extruding sealer or gutta-percha near neurovascular bundles risks persistent paresthesia, while excessive heat activation can damage periodontal tissues.',
        },
        bullets: [
          {
            fa: 'عدم تزریق مستقیم سرنگ سیلر تحت فشار در اپکس باز یا نزدیک کانال عصب فکی؛ مقدار کمی سیلر را با کن یا پیپرپوینت کنترل‌شده روی دیواره‌ها بنشانید.',
            en: 'Never inject sealer pressurized through syringe tips near open apices or the mandibular canal; deliver sparingly via cone or gentle coating.',
          },
          {
            fa: 'عدم استفاده از ابزار حرارتی در لب بیمار بدون سپر/ایزولاسیون؛ در تکنیک گرم از چرخه گرمای کوتاه مطابق IFU پیروی کنید.',
            en: 'Keep heated plugger shanks clear of lips/dam and limit heat activation duration strictly per IFU.',
          },
        ],
        sourceIds: ['aae-endo', 'ingle-endo'],
      },
      {
        id: 'endo-obt-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی آبچوریشن و ارجاع برای بازسازی تاجی', en: '11. Obturation Documentation & Definitive Restoration Timeline' },
        body: {
          fa: 'ثبت مشخصات کامل آبچوریشن و دستورالعمل زمان‌بندی روکش نهایی یا ترمیم چسبنده تضمین‌کننده حفظ سیل است.',
          en: 'Record obturation specifics and clear restorative timing instructions to guard long-term coronal integrity.',
        },
        bullets: [
          {
            fa: 'ثبت تکنیک آبچوریشن (سرد، تک‌کن هیدرولیک، یا گرم عمودی)، نام سیلر و اندازه گوتاپرکا، وضعیت تطابق رادیوگرافیک نهایی و نوع سیل تاجی.',
            en: 'Record obturation method, sealer identity, master cone size/taper, final radiographic check status, and orifice/coronal barrier.',
          },
          {
            fa: 'تاکید مکتوب به بیمار و همکار پروتز/ترمیمی برای تکمیل بازسازی قطعی یا محافظ کاسپ در اولین فرصت.',
            en: 'Advise patient clearly in writing on timely definitive restoration and cuspal protection.',
          },
        ],
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-obt-p1',
        text: { fa: 'تایید خشک شدن کامل کانال با آخرین پیپرپوینت بدون لکه خون، چرک یا اگزودای فعال', en: 'Confirm canals dry cleanly without blood, purulence, or active exudate on final paper point' },
        detail: { fa: 'نوک آخرین پیپرپوینت را کنار گاز یا دستکش خشک بررسی کنید تا رطوبت مخفی اپیکال جا نماند.', en: 'Inspect the last paper point tip visually for crisp dryness before bringing sealer.' },
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-obt-p2',
        text: { fa: 'انتخاب و کالیبراسیون مستر کن گوتاپرکا با تیپر و سایز اپیکال متناظر فایل پایانی', en: 'Select and size master gutta-percha cone to match prepared apical diameter and taper' },
        detail: { fa: 'طول هر کن روی خط‌کش اندو دقیقاً برابر طول کارکرد تاییدشده تنظیم و با پنس پینچ شود.', en: 'Pinch the coronal reference indentation clearly on each cone using locking pliers at WL.' },
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-obt-s1',
        text: { fa: 'کنترل حس گیر اپیکال (Tug-back) مستر کن در طول کارکرد و تمایز آن از گیر تاجی', en: 'Verify true apical tug-back of master cone at working length without coronal false binding' },
        detail: { fa: 'اگر کن تا انتها شل بود، نوک آن را به کمک اپکس گیج با تیغ تیز به تدریج ۰.۵ میلی‌متر کوتاه و تنظیم کنید.', en: 'If loose at length, incrementally trim 0.5 mm from tip with sterile gauge/blade until true tug-back is felt.' },
        instrumentRef: 'inst-mirror-pliers',
      },
      {
        id: 'endo-obt-s2',
        text: { fa: 'ثبت رادیوگرافی تایید مستر کن پیش از سیلرگذاری و اصلاح طول در صورت کوتاه یا بلند بودن', en: 'Capture master-cone confirmation radiograph prior to sealer placement and adjust if needed' },
        detail: { fa: 'تطبیق موقعیت مستر کن با تنگی اپیکال در رادیوگرافی از پرشدن کوتاه یا اورفیل غیرقابل برگشت جلوگیری می‌کند.', en: 'Radiographic fit check prevents underfilling or irreversible sealer/core extrusion.' },
        critical: true,
        sourceRef: 'aae-endo',
      },
      {
        id: 'endo-obt-s3',
        text: { fa: 'ضدعفونی سطح کن‌های گوتاپرکا در NaOCl و آبکشی/خشک کردن با الکل یا سالین روی گاز استریل', en: 'Disinfect gutta-percha cones in NaOCl and rinse/dry thoroughly with alcohol or saline on sterile gauze' },
        detail: { fa: 'شستن کریستال‌های NaOCl مانع اختلال در تطابق سطحی کن و سیلر می‌شود.', en: 'Rinsing off NaOCl crystal residue preserves smooth gutta-percha/sealer adaptation.' },
        materialRef: 'mat-naocl',
      },
      {
        id: 'endo-obt-s4',
        text: { fa: 'آغشته کردن دیواره‌های کانال به میزان کنترل‌شده سیلر متناسب با شیمی محصول و نشاندن آرام مستر کن با حرکت پمپی ملایم', en: 'Coat canal walls sparingly with chemistry-matched sealer and seat master cone slowly to length' },
        detail: { fa: 'خشکی کامل برای اپوکسی رزین در مقابل رطوبت طبیعی عاج (بدون آب آزاد) برای بایوسرامیک را مطابق IFU رعایت کنید.', en: 'Follow IFU canal moisture target: completely dry for epoxy resin vs. moist (non-flooded) dentin for bioceramics.' },
        warning: { fa: 'تزریق بیش از حد سیلر یا فشار ناگهانی کن خطر اکستروژن به کانال عصبی یا سینوس ماگزیلاری را بالا می‌برد.', en: 'Over-dispensing sealer or rapid cone seating elevates extrusion risk into nerve canals or maxillary sinus.' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'endo-obt-s5',
        text: { fa: 'تکمیل تراکم کن‌ها، قطع گوتاپرکا تا سطح دهانه/زیر CEJ، پاک کردن اتاق پالپ با الکل و ثبت رادیوگرافی نهایی', en: 'Complete compaction, trim gutta-percha below CEJ/orifice level, scrub chamber with alcohol, and take final radiograph' },
        sourceRef: 'cohen-endo',
      },
    ],
    qualityControl: [
      { fa: 'حذف کامل گوتاپرکا و سیلر اضافی از تاج و شاخک‌های پالپی (حداقل زیر خط CEJ در قدامی) با الکل برای پیشگیری از تغییر رنگ', en: 'Complete removal of sealer and gutta-percha below CEJ to prevent coronal tooth staining' },
      { fa: 'رادیوگرافی نهایی با پرشدگی متراکم، هم‌طول با تنگی اپیکال، بدون حفره و همراه سیل فوری تاجی', en: 'Final radiograph confirming void-free apical seal to working length and immediate coronal seal' },
    ],
    safetyNotes: [
      {
        fa: 'در صورت ادامه اگزودا یا خونریزی اپیکال که با پیپرپوینت خشک نمی‌شود، آبچوریشن را به جلسه بعد با داروگذاری هیدروکسید کلسیم موکول کنید.',
        en: 'Defer obturation and place intracanal calcium hydroxide if weeping canal fluid cannot be dried cleanly.',
      },
      {
        fa: 'در صورت استفاده از سیستم‌های گرم‌کننده (Warm Vertical)، هرگز جریان حرارت مداوم بیش از چند ثانیه روی ریشه نازک اعمال نکنید.',
        en: 'Keep thermoplastic heat activation cycles brief per IFU to avoid transferring harmful heat to the PDL.',
      },
    ],
    warnings: [
      { fa: 'در نزدیکی عصب آلوئولار تحتانی یا سینوس ماگزیلاری، مراقبت مضاعف برای جلوگیری از اورفیل سیلر و گوتا الزامی است.', en: 'Exercise heightened extrusion control near the inferior alveolar nerve canal or maxillary sinus floor.' },
    ],
    commonMistakes: [
      {
        fa: 'عدم گرفتن رادیوگرافی تست مستر کن پیش از سیلرگذاری یا پرکردن کانال مرطوب/خون‌آلود.',
        en: 'Skipping the master-cone confirmation radiograph or obturating wet/hemorrhagic canals.',
      },
      {
        fa: 'باقی گذاشتن گوتاپرکا و سیلر داخل اتاق پالپ که موجب تغییر رنگ خاکستری-صورتی تاج و اختلال در باندینگ تاجی می‌شود.',
        en: 'Leaving gutta-percha and sealer remnants inside the coronal chamber, causing tooth discoloration and reduced bond strength.',
      },
    ],
    troubleshooting: [
      { fa: 'اگر مستر کن هنگام نشاندن به طول کارکرد نمی‌رسد، فوراً طول را با فایل نهایی چک کرده، دبریس باقیمانده را با سالین بشویید و پله یا انسداد احتمالی را برطرف کنید.', en: 'If master cone stops short of WL, re-verify patency with the master apical hand file and flush residual shavings.' },
      { fa: 'در صورت چسبیدن پیپرپوینت یا شکستن کن حین نشستن، با حلال یا هداستروم به آرامی بدون هل دادن به سمت اپکس خارج کنید.', en: 'If a cone buckles, remove intact gently with forceps/Hedstrom without compacting apically.' },
    ],
    documentation: [
      { fa: 'ثبت تکنیک آبچوریشن (سرد/گرما/تک‌کن بایوسرامیک)، نام و نوع سیلر، کیفیت رادیوگرافیک نهایی و برنامه ترمیم تاجی', en: 'Document obturation technique, sealer chemistry/brand, radiographic fit result, and definitive coronal restoration plan' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'aae-endo', 'phillips-materials', 'senia-1975-gp', 'manufacturer-ifu-unverified'],
    tags: ['obturation', 'master cone', 'tug back', 'bioceramic sealer', 'پرکردن کانال'],
  }),

  buildGuide({
    id: 'endo-temp-restoration',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-temp-restoration',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ترمیم موقت بین جلسات و پس از درمان ریشه',
      en: 'Temporary Restoration in Endodontics',
    },
    englishTerminology: 'Coronal Microleakage Prevention Seal',
    summary: {
      fa: 'مبانی میکروبیولوژی نشت تاجی (Coronal Microleakage)، مقایسه Cavit، IRM و گلاس آینومر/RMGI، برتری نوار استریل PTFE بر پنبه الیاف‌دار، ضخامت حداقل ۳.۵–۴ میلی‌متری و حفاظت اکلوزالی بین جلسات.',
      en: 'Coronal microleakage microbiology, material comparison (Cavit vs. IRM vs. GIC/RMGI), sterile PTFE spacer superiority over cotton fibers, minimum 3.5–4 mm depth requirement, and inter-appointment occlusal fracture protection.',
    },
    description: {
      fa: 'اصول علمی برقراری سیل موقت تاجی مقاوم در حین درمان ریشه چندجلسه‌ای یا بلافاصله پس از آبچوریشن تا تحویل ترمیم قطعی یا روکش، همراه نکات پیشگیری از آلودگی و تداخل شیمیایی مواد.',
      en: 'Protocol for durable inter-appointment and post-obturation coronal temporary seals emphasizing sterile PTFE orifice barriers, adequate bulk thickness, wall cleanliness, and occlusion relief.',
    },
    purpose: {
      fa: 'جلوگیری از نفوذ بزاق و باکتری‌های دهانی به درون سیستم کانال ریشه پاکسازی‌شده و کاهش خطر شکستن دیواره‌های تضعیف‌شده دندان بین مراجعات.',
      en: 'Prevent salivary bacterial recontamination of disinfected root canals and protect weakened coronal walls from fracture prior to definitive restoration.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'Activity',
    indications: [
      { fa: 'پانسمان بین جلسات درمان ریشه چندجلسه‌ای (پس از داروگذاری کلسیم هیدروکساید)', en: 'Inter-appointment coronal seal in multi-visit endodontics following intracanal medication' },
      { fa: 'حفاظت موقت پس از اتمام آبچوریشن در مواردی که بیلدآپ یا پست و روکش قطعی به جلسه جداگانه موکول می‌شود', en: 'Short-term post-obturation coronal seal when definitive bonded core/crown is scheduled separately' },
    ],
    contraindications: [
      { fa: 'تکیه بر خمیرهای نرم موقت (مثل Cavit) برای دوره‌های طولانی‌مدت یا در حفرات عریض فاقد دیواره (نیاز به RMGI یا کامپوزیت دارد)', en: 'Relying on soft premixed temporary pastes for prolonged periods or multi-wall missing cavities (requires RMGI/bonded core)' },
      { fa: 'گذاشتن سمان اوژنول‌دار (IRM) بدون تمیزکاری عمیق بعدی در دندانی که قرار است بلافاصله ترمیم چسبنده رزینی بگیرد', en: 'Placing eugenol-rich IRM immediately prior to planned adhesive resin buildup without thorough mechanical clearance' },
    ],
    patientFactors: [
      { fa: 'ارزیابی تعداد دیواره‌های سالم باقیمانده تاج؛ از دست رفتن مارجینال ریج‌ها خطر شکستگی زیر فشار جویدن را چند برابر می‌کند', en: 'Assess remaining axial walls and marginal ridges; missing walls demand bonded or reinforced GI sealing plus occlusal relief' },
      { fa: 'پرس‌وجو از سابقه براکسیسم یا جویدن اجسام سخت جهت تنظیم دقیق اکلوژن و توصیه‌های غذایی شفاف', en: 'Screen for bruxism or heavy parafunction and adjust occlusal contacts carefully prior to dismissal' },
    ],
    requiredInstruments: [
      { fa: 'اسپاتول یا قلم جایگذاری پلاستیکی و کندانسور پهن استریل', en: 'Plastic placement instrument and flat-ended sterile condenser' },
      { fa: 'پنس قفل‌دار، پنبه‌رول/گاز مرطوب، تیغ اسکلر یا پروب جهت تمیز کردن دیواره‌ها', en: 'Locking pliers, damp cotton/gauze, and excavator/probe for wall cleaning' },
      { fa: 'میکروبراش و لایت‌کیور (در صورت استفاده از RMGI یا رزین موقت نوری)', en: 'Microbrush and curing light (if placing RMGI/light-cured barrier)' },
      { fa: 'کاغذ کاربنی (Articulating Paper) جهت کنترل ارتفاع اکلوزال', en: 'Articulating paper for post-seal occlusal inspection' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-composite-instrument'],
    materials: [
      { fa: 'نوار تفلون استریل (PTFE) اتوکلاوشده به جای پنبه الیاف‌دار روی دهانه کانال‌ها', en: 'Autoclaved sterile PTFE tape spacer (preferred over fibrous cotton pellets)' },
      { fa: 'ماده پانسمان هیدروسکوپیک از پیش مخلوط‌شده (Cavit) یا ZOE تقویت‌شده (IRM) برای حفره‌های محصور ۴ دیواره', en: 'Premixed hygroscopic paste (Cavit) or reinforced ZOE (IRM) for bounded 4-wall cavities' },
      { fa: 'گلاس آینومر متعارف یا تقویت‌شده با رزین (RMGI) برای حفرات با تخریب وسیع دیواره یا نگهداری میان‌مدت', en: 'Conventional GIC or Resin-Modified Glass Ionomer (RMGI) for missing walls or extended interim periods' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'کنترل نرم بودن و خشک نشدن خمیر Cavit در ظرف درپوش بسته یا بررسی تاریخ مصرف کپسول/پودر RMGI و IRM', en: 'Confirm fresh Cavit paste consistency or unexpired IRM/RMGI prior to sealing' },
      { fa: 'آماده‌سازی نوار PTFE استریل بریده‌شده و متراکم در بسته استریل اندو', en: 'Prepare pre-cut autoclaved PTFE tape pellets inside sterile endo pack' },
    ],
    contentSections: [
      {
        id: 'endo-temp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهمیت بیولوژیک سیل تاجی و پیشگیری از ریزنشت باکتریایی', en: '1. Coronal Microleakage Microbiology & Seal Rationale' },
        body: {
          fa: 'پژوهش‌های آزمایشگاهی و بالینی نشان داده‌اند که در صورت افتادن پانسمان یا ضخامت ناکافی، بزاق و باکتری‌های دهانی می‌توانند ظرف چند روز تا چند هفته از طریق فاصله بین ماده موقت و دیواره حفره به انتهای کانال پرشده نفوذ کنند. بنابراین پانسمان موقت بخشی حیاتی از درمان ریشه است و نه یک مرحله فرعی.',
          en: 'Microleakage studies show salivary bacteria can penetrate an exposed or thinly sealed obturation within days to weeks. A thick, well-adapted coronal barrier is critical to treatment survival between appointments and prior to final restoration.',
        },
        clinicalNote: {
          fa: 'استاندارد ضخامت پانسمان موقت خمیری (مانند Cavit طبق پژوهش وبر ۱۹۷۸): حداقل ۳.۵ تا ۴ میلی‌متر ماده متراکم روی کف حفره لازم است؛ اگر عمق کافی وجود ندارد از جایگزین چسبنده‌ای مانند RMGI/کامپوزیت استفاده کنید.',
          en: 'Minimum paste-temporary seal thickness benchmark (Webber et al., 1978 for Cavit): >= 3.5–4.0 mm of dense material against clean walls—switch to bonded RMGI/composite when cavity depth is limited.',
        },
        sourceIds: ['cohen-endo', 'aae-endo', 'webber-1978-cavit'],
      },
      {
        id: 'endo-temp-sec-materials',
        domain: 'indications',
        title: { fa: '۲. انتخاب ماده موقت، مقایسه PTFE با پنبه و کاربردهای بالینی', en: '2. Material Selection Guide & PTFE vs. Cotton Spacer' },
        body: {
          fa: 'مواد موقت خواص مکانیکی و مکانیسم سیل متفاوتی دارند؛ انتخاب غلط ماده یا استفاده از گلوله پنبه بزرگ شایع‌ترین علت شسته‌شدن پانسمان و شکستگی دیواره است.',
          en: 'Selecting the temporary material based on cavity walls, planned interim duration, and next-visit restoration avoids washout and resin bonding interference.',
        },
        bullets: [
          {
            fa: 'Cavit (سولفات کلسیم/زینک اکساید هیدروسکوپیک): با جذب رطوبت کمی منبسط شده و سیل حاشیه‌ای عالی در حفره دارای ۴ دیواره محصور ایجاد می‌کند، اما استحکام فشاری پایینی دارد و برای حفرات کلاس II بزرگ به تنهایی مناسب نیست.',
            en: 'Cavit (hygroscopic CaSO4/ZnO paste): expands slightly upon moisture uptake to provide excellent marginal seal in 4-wall cavities, but low compressive strength limits use in large Class II defects.',
          },
          {
            fa: 'IRM (زینک اکساید-اوژنول تقویت‌شده با رزین): مقاوم‌تر در برابر سایش جویدن بین جلسات نسبت به خمیر نرم، ولی باقیمانده اوژنول می‌تواند پلیمریزاسیون کامپوزیت بعدی را مهار کند.',
            en: 'IRM (polymer-reinforced ZOE): superior occlusal wear resistance for interim load-bearing cavities, though residual eugenol requires mechanical wall refreshing prior to composite bonding.',
          },
          {
            fa: 'گلاس آینومر / RMGI: چسبندگی شیمیایی به عاج و مینا، استحکام بهتر در فقدان یک یا چند دیواره محوری و کاهش خطر ریزنشت هنگام تاخیر کوتاه تا تحویل روکش.',
            en: 'GIC / RMGI: bonds chemically to dentin/enamel, reinforces weakened walls when proximal walls are missing, and resists washout if final restoration is delayed briefly.',
          },
          {
            fa: 'برتری نوار PTFE بر گلوله پنبه: الیاف پنبه به سمت مارجین کشیده شده و مثل فتیله بزاق را به داخل اتاق پالپ هدایت می‌کنند (Wicking effect)، در حالی که تکه کوچک فشرده PTFE کاملاً بی‌اثر و بدون پرز است.',
            en: 'PTFE vs. cotton pellets: stray cotton fibers wick saliva directly to margins and reduce temporary bulk; sterile compressed PTFE leaves zero fibers and retrieves cleanly.',
          },
        ],
        sourceIds: ['cohen-endo', 'phillips-materials', 'sturdevant-operative'],
      },
      {
        id: 'endo-temp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های درمان موقت و ضرورت ترمیم قطعی سریع', en: '3. Interim Limitations & Cuspal Fracture Risk' },
        body: {
          fa: 'هیچ ماده پانسمان موقتی جایگزین بیلدآپ چسبنده یا روکش محافظ کاسپ نمی‌شود. دندان‌های خلفی درمان‌ریشه‌شده با حفره MOD بدون پوشش کاسپ در معرض شکستگی عمودی غیرقابل جبران قرار دارند.',
          en: 'No temporary seal provides structural cuspal reinforcement; posterior endodontically treated teeth lacking marginal ridges carry high risk of non-restorable fracture until restored definitively.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-temp-sec-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی دیواره باقیمانده، اکلوژن و فاصله بین جلسات', en: '4. Remaining Wall, Occlusion & Interim Duration Assessment' },
        body: {
          fa: 'تعداد دیواره‌های محوری سالم، وجود پارافانکشن (دندان‌قروچه) و طول زمان احتمالی تا جلسه بعدی تعیین می‌کنند آیا خمیر موقت ساده کافی است یا نیاز به بیلدآپ چسبنده/باند حفاظتی وجود دارد.',
          en: 'Evaluate intact axial wall count, occlusal loading/bruxism habits, and anticipated interim time before choosing soft pastes versus bonded RMGI.',
        },
        sourceIds: ['cohen-endo', 'sturdevant-operative'],
      },
      {
        id: 'endo-temp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی ماتریکس، نوار PTFE استریل و ابزار متراکم‌سازی', en: '5. Matrix, Sterile PTFE & Condenser Preparation' },
        body: {
          fa: 'تضمین عدم خشکی ماده موقت، آماده بودن نوار PTFE بدون پرز و استفاده از کاندنسر تخت با سر صاف، سیل بدون حباب را ممکن می‌کند.',
          en: 'Verify fresh moist temporary material consistency, sterile non-fibrous PTFE tape, and clean flat-faced condensers before seating.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-temp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. مراحل اجرای سیل چندلایه تاجی', en: '6. Layered Coronal Temporization Workflow' },
        body: {
          fa: 'پاکسازی شیمیایی-مکانیکی دیواره‌های تاج، جداسازی دهانه کانال با PTFE متراکم و پرکردن افزایشی حفره از کف به سمت سطح، مسیر ریزنشت حاشیه‌ای را می‌بندد.',
          en: 'Thorough axial wall cleansing, compact PTFE orifice protection, and incremental condensation create a uniform leak-resistant coronal plug.',
        },
        bullets: [
          {
            fa: 'شستشو و خشک کردن کامل دیواره‌های حفره دسترسی از هرگونه آثار دارو یا سیلر، سپس قرار دادن تکه کوچک PTFE روی دهانه کانال‌ها با حداقل ۳.۵–۴ میلی‌متر فضای عمودی خالی روی آن.',
            en: 'Scrub chamber walls clean of medicament/sealer residue, place compressed PTFE over orifices leaving >= 3.5–4 mm vertical depth above it.',
          },
          {
            fa: 'تراکم افزایشی ماده با کاندنسر مرطوب/تمیز، صاف کردن لبه‌ها به سمت مارجین دندان و تنظیم دقیق اکلوژن.',
            en: 'Condense material in cohesive increments, burnish flush against cavosurface walls, and check occlusal contacts thoroughly.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-temp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت پانسمان موقت', en: '7. Temporary Restoration Quality Control' },
        body: {
          fa: 'حفره عاری از سیلر/دارو روی دیواره، ضخامت حداقل ۳.۵–۴ میلی‌متری، نبود پله حاشیه‌ای و آزادی کامل در حرکات مرکزی و جانبی اکلوژن معیار تایید کار است.',
          en: 'Verify debris-free enamel/dentin margins, >= 3.5–4 mm bulk depth, smooth cavosurface adaptation, and zero premature occlusal interference.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'endo-temp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در پانسمان موقت', en: '8. Common Temporary Sealing Errors' },
        body: {
          fa: 'بسیاری از شکست‌های بین جلسات به جای خطای شکل‌دهی کانال، از نشت پانسمان تاجی نازک یا آغشته به پنبه نشات می‌گیرند.',
          en: 'Inter-appointment flare-ups and re-infection often trace back to wicking cotton fibers or ultra-thin temporary layers.',
        },
        bullets: [
          {
            fa: 'قرار دادن گلوله پنبه حجیم که ضخامت ماده موقت را به ۱–۲ میلی‌متر کاهش می‌دهد یا رشته‌های پنبه در مارجین گیر می‌افتند.',
            en: 'Packing bulky cotton balls that reduce temporary bulk to <2 mm and wick saliva through marginal cotton wisps.',
          },
          {
            fa: 'پاک نکردن آثار اوژنول یا هیدروکسید کلسیم از دیواره‌ها، یا رها کردن نقاط بلند اکلوژن روی خمیر نرم.',
            en: 'Leaving medicament film on walls or discharging the patient with high occlusion that fractures the temporary.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-temp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی حفره کم‌عمق، نبود دیواره و شسته‌شدن پانسمان', en: '9. Troubleshooting Shallow Cavities, Missing Walls & Washout' },
        body: {
          fa: 'وقتی فضای کافی برای پانسمان متعارف وجود ندارد، تغییر به متریال باندشونده یا بازسازی دیواره تاج مانع شکست مکرر پانسمان می‌شود.',
          en: 'When cavity height or wall integrity cannot support paste temporaries, immediately switch to bonded barrier alternatives.',
        },
        bullets: [
          {
            fa: 'عمق کمتر از ۳.۵ میلی‌متر: کاهش حجم جداکننده PTFE به لایه بسیار نازک یا استفاده از RMGI/کامپوزیت باندشونده (یا تکنیک ساندویچ).',
            en: 'Depth under 3.5 mm: flatten PTFE spacer to an ultra-thin film or bond an RMGI/composite barrier.',
          },
          {
            fa: 'کنده شدن مکرر پانسمان بین جلسات: قبل از ادامه پاکسازی بعدی، علت (اکلوژن بالا، فقدان دیواره یا تاخیر بیش‌ازحد) را با بیلدآپ چسبنده پیش‌اندو برطرف کنید.',
            en: 'Recurrent washout/loss: perform pre-endodontic adhesive wall buildup and check occlusal clearance before resuming canal therapy.',
          },
        ],
        sourceIds: ['cohen-endo', 'sturdevant-operative'],
      },
      {
        id: 'endo-temp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ملاحظات ایمنی اکلوژنی و پیشگیری از شکستگی تاج', en: '10. Occlusal & Structural Fracture Prevention' },
        body: {
          fa: 'تجویز حفاظت از دندان‌های بدون پوشش کاسپ و آموزش بیمار در مورد پرهیز از جویدن غذاهای سفت تا زمان ترمیم نهایی الزامی است.',
          en: 'Explicitly instruct patients to avoid heavy chewing on temporary-sealed teeth lacking cuspal coverage until definitive restoration is seated.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-temp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی ماده، جداکننده و زمان‌بندی ترمیم نهایی', en: '11. Documentation of Sealant, Spacer & Definitive Restorative Deadline' },
        body: {
          fa: 'ثبت نوع جداکننده (PTFE) و ماده موقت و اطلاع‌رسانی بازه زمانی مجاز تا بازسازی قطعی، خطای حذف ناقص جداکننده در جلسه بعدی را منتفی می‌سازد.',
          en: 'Charting the exact spacer (PTFE), temporary restorative type, and explicit follow-up deadline guides safe retrieval and timely crown/onlay placement.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-temp-p1',
        text: { fa: 'تمیز کردن کامل خمیر دارو یا سیلر از دیواره‌های محوری حفره دسترسی و زیر خط لثه', en: 'Clean all residual medicament or sealer off axial cavity walls' },
        detail: { fa: 'باقیمانده کلسیم هیدروکساید یا سیلر روی دیواره‌های مینایی/عاجی باعث ریزنشت فوری حاشیه‌ای می‌شود.', en: 'Medicament or sealer residue along enamel/dentin walls breaks marginal seal immediately.' },
        critical: true,
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-temp-p2',
        text: { fa: 'اندازه‌گیری عمق حفره دسترسی با پروب مدرج برای اطمینان از فضای حداقل ۳.۵ تا ۴ میلی‌متر', en: 'Measure cavity depth to verify at least 3.5–4.0 mm vertical space above spacer' },
        detail: { fa: 'در صورت کمبود عمق، از RMGI یا پانسمان چسبنده به جای خمیر نرم استفاده کنید.', en: 'If depth is <3.5 mm, choose bonded RMGI/composite rather than soft premixed paste.' },
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-temp-s1',
        text: { fa: 'قرار دادن یک لایه نازک و فشرده نوار تفلون استریل (PTFE) فقط روی کف اتاق پالپ و دهانه‌ها', en: 'Place a compact sterile PTFE barrier strictly over canal orifices' },
        detail: { fa: 'PTFE بر خلاف پنبه الیاف‌دار مسیر فتیله‌ای باکتری به مارجین نمی‌سازد و خروج آن در جلسه بعد بسیار تمیزتر است.', en: 'PTFE prevents wicking pathways along margins and retrieves cleanly without leaving debris.' },
        sourceRef: 'cohen-endo',
      },
      {
        id: 'endo-temp-s2',
        text: { fa: 'متراکم‌سازی لایه‌ای ماده موقت از کف به سمت بالا و تطبیق محکم با دیواره‌ها بدون حباب هوا', en: 'Incrementally condense temporary material from floor up against clean cavity walls without voids' },
        detail: { fa: 'در صورت استفاده از Cavit، سطح آن را با پنبه‌گاز کمی مرطوب تطبیق دهید تا سخت‌شدن هیدروسکوپیک منظم انجام شود.', en: 'Adapt firmly toward all axial walls and wipe surface gently with damp cotton to initiate hygroscopic set.' },
        critical: true,
      },
      {
        id: 'endo-temp-s3',
        text: { fa: 'پاکسازی تمام ذرات اضافی و بازبینی دقیق ارتفاع اکلوزال در حرکات مرکزی و جانبی با کاغذ کاربنی', en: 'Smooth margins and verify centric and excursive occlusion with articulating paper after dam removal' },
        detail: { fa: 'تماس زودرس روی پانسمان نرم باعث شکستن سریع پانسمان یا التهاب رباط پریاپیکال می‌شود.', en: 'Premature occlusal contacts fracture temporaries and trigger acute percussion pain.' },
        critical: true,
      },
      {
        id: 'endo-temp-s4',
        text: { fa: 'ارائه دستورالعمل مراقبتی بیمار (پرهیز از جویدن تا زمان سخت شدن طبق IFU و مراجعه فوری در صورت پریدن پانسمان)', en: 'Provide post-visit instructions (avoid chewing per IFU setting window and return promptly if seal loosens)' },
        sourceRef: 'manufacturer-ifu-unverified',
      },
    ],
    qualityControl: [
      { fa: 'ضخامت حداقل ۳.۵–۴ میلی‌متری پانسمان موقت و نداشتن پله، ترک یا حفره در مارجین اکلوزال', en: 'Verified 3.5–4.0 mm temporary thickness and void-free axial margin adaptation' },
      { fa: 'آزاد بودن اکلوژن از فشار متمرکز و عدم وجود تداخل در حرکات جانبی فک', en: 'Absence of heavy centric or excursive occlusal prematurity on the temporary seal' },
    ],
    safetyNotes: [
      {
        fa: 'حداقل ۳.۵ تا ۴ میلی‌متر ضخامت ماده موقت برای جلوگیری از ریزنشت الزامی است؛ استفاده از نوار PTFE به جای پنبه الیاف‌دار ارجح است.',
        en: 'Maintain at least 3.5–4.0 mm temporary seal thickness; prefer sterile PTFE tape over fibrous cotton spacers.',
      },
    ],
    warnings: [
      { fa: 'پانسمان‌های اوژنول‌دار (IRM) در صورت برنامه‌ریزی برای ترمیم فوری کامپوزیتی ممکن است باعث مهار پلیمریزاسیون سطحی شوند؛ سطوح حفره را پیش از اچ و باند بتراشید.', en: 'Eugenol-containing temporaries (IRM) require thorough mechanical dentin refreshing before planned adhesive resin bonding.' },
    ],
    commonMistakes: [
      {
        fa: 'قرار دادن گلوله پنبه بزرگ که ضخامت ماده موقت را به کمتر از ۲ میلی‌متر کاهش داده و الیاف آن با بزاق خیس می‌شود.',
        en: 'Using oversized cotton pellets that leave <2 mm seal depth and wick oral fluids inward.',
      },
      {
        fa: 'چک نکردن اکلوژن پس از برداشتن رابردم که موجب خوردگی یا شکستن پانسمان ظرف چند ساعت اول می‌شود.',
        en: 'Omitting post-dam occlusal check, leading to rapid washout or fracture of soft temporary material.',
      },
    ],
    troubleshooting: [
      { fa: 'در حفرات کم‌عمق یا فاقد دیواره (کلاس II وسیع یا MOD)، از گلاس آینومر، RMGI یا تکنیک ساندویچ دابل‌سیل (Cavit در عمق + RMGI/کامپوزیت در سطح) استفاده کنید.', en: 'In shallow or multi-surface cavities, use RMGI or a double-seal technique (deep Cavit capped with bonded RMGI/composite).' },
    ],
    documentation: [
      { fa: 'ثبت نوع جداکننده (PTFE)، ماده پانسمان، داروی داخل کانال و توصیه زمان قطعی بازگشت برای تکمیل یا ترمیم دائمی', en: 'Document spacer type (PTFE), temporary material, intracanal medicament, and scheduled return date for final restoration' },
    ],
    sourceIds: ['cohen-endo', 'aae-endo', 'phillips-materials', 'sturdevant-operative', 'webber-1978-cavit', 'manufacturer-ifu-unverified'],
    tags: ['temporary', 'cavit', 'ptfe', 'rmgi', 'coronal seal', 'پانسمان موقت'],
  }),

  buildGuide({
    id: 'endo-rubber-dam',
    specialtyId: 'endodontics',
    subcategoryId: 'endo-rubber-dam',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ایزولاسیون با رابردم در درمان ریشه',
      en: 'Rubber Dam Isolation in Endodontics',
    },
    englishTerminology: 'Endodontic Single-Tooth Isolation',
    summary: {
      fa: 'پروتکل جامع استاندارد الزامی رابردم شامل انتخاب کلمپ‌های بالدار/بدون بال (تماس چهارنقطه‌ای)، ایمنی نخ دندان علیه آسپیراسیون، گزینه بدون لاتکس، مدیریت دندان‌های بسیار تخریب‌شده (تکنیک Split-Dam و بیلدآپ پیش‌اندو) و سیل لثوی.',
      en: 'Comprehensive mandatory endodontic isolation guide covering winged vs. wingless clamps, 4-point jaw contact, floss safety ligatures, non-latex sheets, broken-down tooth buildup/split-dam methods, and liquid-dam sealing.',
    },
    description: {
      fa: 'مراحل نصب سریع، ایمن و بدون نشت رابردم با فریم رادیولوسنت، تست پایداری کلمپ و روش‌های تثبیت روی تاج‌های کوتاه یا با دیواره ازدست‌رفته.',
      en: 'Protocol for rapid, leak-free single-tooth rubber dam placement with radiolucent frames, four-point clamp stability checks, and techniques for compromised coronal walls.',
    },
    purpose: {
      fa: 'محافظت قطعی از راه هوایی و مری بیمار در برابر بلع یا آسپیراسیون ابزارهای ظریف، جلوگیری از آسیب شیمیایی هیپوکلریت به مخاط و ایجاد میدان آسپتیک عاری از بزاق و آئروسل.',
      en: 'Protect patient airway and esophagus from file aspiration/ingestion, shield mucosa from caustic irrigants, and ensure a dry, saliva-free aseptic canal field.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'Activity',
    indications: [
      { fa: 'الزام قانونی و بالینی در تمام درمان‌های غیرجراحی ریشه، پالپوتومی، پالپکتومی، داروگذاری و پرکردن کانال', en: 'Mandatory standard of care for all nonsurgical root canal treatments, pulpotomies, and intracanal procedures' },
    ],
    contraindications: [
      { fa: 'کاربرد شیت لاتکس طبیعی در بیماران دارای حساسیت یا آلرژی به لاتکس (باید از ورق بدون لاتکس Nitrile/Polyisoprene استفاده شود)', en: 'Natural rubber latex sheet use in latex-allergic patients (substitute non-latex nitrile/polyisoprene sheet)' },
      { fa: 'بسته بودن کامل راه‌های هوایی بینی یا نفس‌تنگی شدید بدون تمهید دریچه تنفسی ایمن یا ارزیابی پزشکی', en: 'Severe nasal airway obstruction or acute dyspnea unless safe breathing relief or medical clearance is assured' },
    ],
    patientFactors: [
      { fa: 'پرس‌وجو درباره حساسیت به لاتکس (یا واکنش متقاطع میوه‌ها مثل کیوی/موز/آووکادو)، تنگی نفس، گرفتگی بینی یا اضطراب خفگی', en: 'Screen specifically for latex allergy, severe nasal congestion, respiratory conditions, and claustrophobia' },
      { fa: 'بررسی نیاز به بی‌حسی موضعی بافت نرم لثه در سمت لینگوال/پالاتال پیش از نشاندن کلمپ‌هایی که به مارجین لثه نزدیک می‌شوند', en: 'Verify palatal/lingual gingival anesthesia if clamp jaws approach or gently retract the gingival sulcus' },
    ],
    requiredInstruments: [
      { fa: 'فریم رابردم پلاستیکی رادیولوسنت (U-شکل یا تاشو جهت رادیوگرافی حین کار)', en: 'Radiolucent plastic rubber dam frame (enables intra-op radiographs without removal)' },
      { fa: 'فورسپس کلمپ رابردم (Ivory/Brewer) و پانچ تیز Ainsworth', en: 'Rubber dam clamp forceps and sharp multi-hole Ainsworth punch' },
      { fa: 'کلمپ‌های استاندارد بالدار و بدون بال متناسب با شکل تاج (نمونه رایج: قدامی #9/#212، پرمولر #00/#2، مولر بالدار #7/#8/#14/#14A و بدون بال #W8A/#26N)', en: 'Standard winged and wingless clamps matched to crown contour (common examples: anterior #9/#212, premolar #00/#2, winged molar #7/#8/#14/#14A, and wingless #W8A/#26N)' },
      { fa: 'آینه دهانی و اسپاتول/قلم بلانت جهت برگرداندن لبه شیت داخل شیار لثوی (Inversion)', en: 'Mouth mirror and blunt plastic instrument for dam cuff inversion' },
    ],
    instrumentRefs: ['inst-rubber-dam-forceps', 'inst-mirror-pliers'],
    materials: [
      { fa: 'شیت رابردم ضخامت متوسط یا سنگین (مدل بدون لاتکس در بیماران حساس)', en: 'Medium or heavy gauge rubber dam sheet (non-latex option required for sensitive patients)' },
      { fa: 'نخ دندان بلند جهت بستن گره ایمنی به کمان کلمپ و بررسی تماس‌های پروگزیمال', en: 'Long dental floss for safety tether and interproximal contact check' },
      { fa: 'رزین لیکوئید دام نوری (Block-out Barrier) یا خمیر پک/Cavit موقت برای بستن درزهای ریز', en: 'Light-cured liquid dam block-out resin for sealing minor cervical gaps' },
      { fa: 'کامپوزیت سیال یا RMGI جهت بازسازی دیواره مفقود پیش از کلمپ (Pre-Endodontic Buildup)', en: 'Flowable composite or RMGI for pre-endodontic wall buildup when axial walls are missing' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'بررسی تیزی پین پانچ جهت برش دایره‌ای کاملاً گرد بدون لبه‌های دندانه‌دار (دندانه باعث پارگی شیت حین کشش می‌شود)', en: 'Inspect punch pin centering so holes cut crisply without ragged nicks that tear under stretch' },
      { fa: 'تست ارتجاعی کلمپ خارج از دهان و بررسی نبود ترک ریز یا زنگ‌زدگی در کمان (Bow) پیش از سوار کردن روی فورسپس', en: 'Test clamp bow spring tension and inspect for hairline fatigue cracks before loading onto forceps' },
    ],
    contentSections: [
      {
        id: 'endo-rd-sec-overview',
        domain: 'overview',
        title: { fa: '۱. الزام استاندارد ایمنی، قانونی و بیولوژیک رابردم', en: '1. Medicolegal Standard & Biological Purpose of Rubber Dam' },
        body: {
          fa: 'طبق بیانیه رسمی انجمن اندودانتیست‌های آمریکا (AAE)، ایزولاسیون دندان با رابردم استاندارد مراقبت غیرقابل چشم‌پوشی در درمان غیرجراحی ریشه است. این وسیله از آسپیراسیون یا بلع فایل‌های اندودانتیکس (که یک اورژانس تهدیدکننده حیات است)، سوختگی شیمیایی مخاط با هیپوکلریت و آلودگی مداوم بزاق جلوگیری می‌کند.',
          en: 'Per AAE position guidelines, rubber dam isolation is the mandatory standard of care for nonsurgical endodontics. It protects patients from life-threatening file aspiration or ingestion, shields mucosa from caustic irrigants, and prevents continuous salivary contamination.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-rd-sec-selection',
        domain: 'indications',
        title: { fa: '۲. انتخاب کلمپ، تکنیک‌های نصب و تماس چهارنقطه‌ای', en: '2. Clamp Selection, Four-Point Stability & Placement Methods' },
        body: {
          fa: 'انتخاب کلمپ نامناسب باعث لق شدن حین کار یا آسیب سمنتوم و لثه می‌شود. کلمپ باید منحصراً با نوک‌های چهارگانه روی ساختار سخت دندان زیر برجستگی کانتور (Height of Contour) بنشیند.',
          en: 'Proper clamp retention requires all four jaw points seated firmly on sound tooth structure below the height of contour without rocking.',
        },
        bullets: [
          {
            fa: 'تکنیک نصب بالدار (Winged Single-Step): کلمپ داخل سوراخ شیت قرار گرفته و فریم، شیت و کلمپ هم‌زمان با فورسپس منتقل می‌شوند (سریع در تاج‌های سالم خلفی).',
            en: 'Single-step winged placement: pre-mount clamp wings into the punched sheet and carry frame, dam, and clamp together onto posterior teeth.',
          },
          {
            fa: 'تکنیک کلمپ اول بدون بال (Wingless Clamp-First): ابتدا کلمپ بدون بال روی دندان امتحان و محکم شده، سپس شیت روی کمان و فک‌های کلمپ کشیده می‌شود (دید بهتر در مولرهای عقبی یا تاج‌های کج).',
            en: 'Clamp-first wingless method: seat and test stability of a wingless clamp under direct vision first, then stretch the dam sheet over the bow and jaws.',
          },
          {
            fa: 'اصول نخ ایمنی کلمپ: همیشه یک قطعه نخ دندان به طول کافی به کمان کلمپ گره زده شود و انتهای آن بیرون لب بیمار باقی بماند تا در صورت شکستن یا پریدن ناگهانی کلمپ، بلعیده نشود.',
            en: 'Safety tether rule: always tie a long dental floss ligature securely around the clamp bow trailing outside the lips to recover the clamp immediately if it snaps or dislodges.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها، جایگزین‌های بدون لاتکس و ملاحظات تنفسی', en: '3. Limitations, Non-Latex Alternatives & Airway Notes' },
        body: {
          fa: 'حساسیت به لاتکس، گرفتگی شدید بینی یا اضطراب حاد تنفسی به جای حذف رابردم، نیازمند تطبیق ماده و تکنیک است.',
          en: 'Latex allergy, nasal congestion, or severe claustrophobia require material and venting adaptations—not omission of endodontic isolation.',
        },
        bullets: [
          {
            fa: 'در هرگونه سابقه یا شک به آلرژی لاتکس از شیت‌های نیتریل یا غیرلاتکس (Latex-free) و دستکش غیرلاتکس استفاده کنید.',
            en: 'Use nitrile or polyisoprene latex-free dam sheets whenever latex sensitivity or allergy is documented or suspected.',
          },
          {
            fa: 'در بیماران دارای اضطراب بسته بودن دهان یا گرفتگی بینی، لبه بالایی شیت را زیر سوراخ‌های بینی تا بزنید (و در صورت نیاز گوشه کنار فریم و ساکشن زیرشیت را برای جریان هوا تنظیم کنید) یا ابتدا کاهش اضطراب انجام دهید بدون آنکه ایزولاسیون دندان نقض شود.',
            en: 'In patients with nasal obstruction or claustrophobia, fold the upper sheet border cleanly below the nostrils (adding corner airway clearance and under-dam saliva suction as needed) rather than omitting tooth isolation.',
          },
        ],
        sourceIds: ['aae-endo', 'little-falace'],
      },
      {
        id: 'endo-rd-sec-assessment',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی پیش‌از‌نصب تاج، کانتور لثه و تماس‌های پروگزیمال', en: '4. Pre-Isolation Crown, Gingival & Contact Assessment' },
        body: {
          fa: 'ارزیابی کانتکت پروگزیمال با نخ دندان، وجود جرم یا اورهنگ آمالگام و تعیین اینکه دندان برای گرفتن کلمپ به بیلدآپ پیش‌اندو نیاز دارد یا خیر پیش از پانچ شیت انجام می‌شود.',
          en: 'Verify floss passage, inspect subgingival margins/overhangs, and determine whether pre-endo buildup is required prior to punching the sheet.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی پانچ، فریم رادیولوسنت و کنترل ارتجاع کلمپ', en: '5. Punch, Radiolucent Frame & Clamp Elasticity Setup' },
        body: {
          fa: 'تست چشمی پین پانچ (جلوگیری از بریدگی دندانه‌دار)، فریم رادیولوسنت تاشو و گره‌زدن ایمن نخ دندان به کمان کلمپ مانع شکست ناگهانی ابزار در دهان می‌شود.',
          en: 'Inspect punch bevels for clean circular cuts, confirm radiolucent frame alignment for check films, and pre-tie floss to the clamp bow.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. روند نصب استاندارد، معکوس‌کردن طوق و آب‌بندی لثه‌ای', en: '6. Placement Workflow, Cuff Inversion & Gingival Sealing' },
        body: {
          fa: 'عبور تمیز لبه‌های شیت از نقاط تماس با نخ دندان و معکوس کردن (Invert) لبه لاستیک داخل شیار لثه‌ای یا مسدودسازی ریزدرزها با لیکوئید دام، سیل کامل ایجاد می‌کند.',
          en: 'Floss interproximal contacts smoothly, invert dam cuffs gingivally, and apply light-cured liquid block-out where contour irregularities leave tiny gaps.',
        },
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-quality',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت ایزولاسیون', en: '7. Isolation Quality Control Verification' },
        body: {
          fa: 'ثبات کامل کلمپ بدون لقی هنگام فشار ملایم، نبود نشت بزاق به اتاق پالپ و عدم مشاهده حباب نشت هنگام ریختن محلول شستشو یا مکش ساکشن تاییدکننده آمادگی ایزولاسیون است.',
          en: 'Confirm rock-solid four-point clamp stability, zero salivary pooling, and dry gingival seal under mirror and air inspection.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-rd-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای متداول در نصب رابردم', en: '8. Common Rubber Dam Errors & Prevention' },
        body: {
          fa: 'سوراخ کردن نامتناسب شیت، حذف نخ ایمنی کلمپ یا فشار کلمپ روی مخاط لثه بدون بی‌حسی موضعی از اشتباهات پرتکرار است.',
          en: 'Misplaced punch holes, missing clamp safety floss, and pinching attached gingiva on unanesthetized teeth are common avoidable errors.',
        },
        bullets: [
          {
            fa: 'سوراخ‌های بیش‌ازحد نزدیک (کشیدگی و پارگی بین سوراخ‌ها) یا بیش‌ازحد دور (جمع‌شدگی چروک‌دار شیت در دهان).',
            en: 'Punching holes too close (tearing interproximal septa) or too far apart (bunching folds inside the arch).',
          },
          {
            fa: 'عدم استفاده از نخ ایمنی کلمپ یا نصب کلمپ صرفاً دو نقطه‌ای که حین کار می‌چرخد و مخاط را زخم می‌کند.',
            en: 'Omitting the floss safety tie or accepting two-point clamp contact that rocks mid-procedure.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-compromised',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی و مدیریت دندان‌های با تاج تخریب‌شده و نشت مداوم', en: '9. Troubleshooting Severely Broken-Down Crowns & Persistent Leakage' },
        body: {
          fa: 'دشواری در نصب رابردم هرگز بهانه حذف آن نیست؛ با چند روش بالینی ساده حتی دندان‌های فاقد دیواره یا زیرلثه‌ای نیز قابل ایزولاسیون ایمن هستند.',
          en: 'Difficulty isolating structurally compromised teeth is never an indication to omit the rubber dam; proven adjuncts restore secure clamping.',
        },
        bullets: [
          {
            fa: 'بیلدآپ پیش‌اندو (Pre-Endodontic Wall Buildup): در نبود یک یا دو دیواره محوری، پوسیدگی را کامل پاک کرده، نوار ماتریکس بگذارید و دیواره را با کامپوزیت یا RMGI بازسازی کنید؛ این کار علاوه بر نگهداری کلمپ، مخزن شستشوی اتاق پالپ را می‌سازد.',
            en: 'Pre-endodontic buildup: excavate caries and restore missing axial walls with bonded composite/RMGI before clamping so both retention and irrigant reservoir depth are restored.',
          },
          {
            fa: 'کلمپ‌های چنگکی عمیق (Subgingival Retentive Clamps مثل 14A، 8A یا Tiger Clamps): فک‌های شیبدار رو به آپیکال برای دندان‌های نیمه‌رویش‌یافته یا کوتاه کاربرد دارند.',
            en: 'Deep-reaching apically inclined clamps (e.g., #14A, #8A, or serrated clamps) engage cervical root structure on short or partially erupted crowns.',
          },
          {
            fa: 'تکنیک Split-Dam (ایزولاسیون دو دندانه با اتصال سوراخ‌ها) یا کلمپ کردن دندان مجاور سالم و سیل کامل شیار لثه اطراف دندان هدف با رزین لیکوئید دام، تنها در مواردی که نصب مستقیم کلمپ روی دندان هدف غیرممکن است.',
            en: 'Split-dam or adjacent-tooth clamping reinforced thoroughly with light-cured liquid dam block-out when direct clamping is unachievable.',
          },
        ],
        sourceIds: ['cohen-endo', 'aae-endo'],
      },
      {
        id: 'endo-rd-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی بیمار، ضدعفونی میدان کار و حفاظت لثه', en: '10. Patient Safety, Field Disinfection & Soft-Tissue Protection' },
        body: {
          fa: 'ضدعفونی سطح تاج ایزوله‌شده و حاشیه شیت پیش از ورود به پالپ و بازبینی نبود نیشگون لب/زبان زیر کلمپ، ایمنی و آسپسی را کامل می‌کند.',
          en: 'Disinfecting the isolated tooth and adjacent dam before chamber entry and checking lips/tongue clear of clamp jaws ensure patient safety and asepsis.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
      {
        id: 'endo-rd-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی ایزولاسیون و بیلدآپ پیش‌اندو', en: '11. Isolation & Pre-Endo Buildup Documentation' },
        body: {
          fa: 'ثبت نوع کلمپ، شیت (لاتکس یا غیرلاتکس)، مواد مسدودکننده نشت (لیکوئید دام) و انجام بیلدآپ موقت پیش‌اندو در پرونده برای جلسات بعدی مفید است.',
          en: 'Record clamp number, sheet type (latex vs. latex-free), barrier sealants, and pre-endo buildup materials to expedite subsequent visits.',
        },
        sourceIds: ['aae-endo', 'cohen-endo'],
      },
    ],
    preparationChecklist: [
      {
        id: 'endo-rd-p1',
        text: { fa: 'بررسی تماس‌های پروگزیمال با نخ دندان و جرم‌گیری پلاک/کالکولوس یا لبه تیز ترمیم در صورت وجود', en: 'Check proximal contacts with floss and remove interfering calculus or sharp restoration ledges' },
      },
      {
        id: 'endo-rd-p2',
        text: { fa: 'بستن گره محکم نخ دندان بلند به کمان کلمپ پیش از انتقال به داخل دهان', en: 'Tie a long dental floss safety ligature securely around the clamp bow before intraoral placement' },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
        sourceRef: 'aae-endo',
      },
    ],
    procedureChecklist: [
      {
        id: 'endo-rd-s1',
        text: { fa: 'انتخاب کلمپ با تماس چهارنقطه‌ای روی طوق دندان و تست ثبات با فشار ملایم انگشت', en: 'Select clamp achieving four-point tooth contact and confirm stability with gentle finger pressure' },
        detail: { fa: 'کلمپ نباید روی بافت نرم فشار وارد کند یا با لمس زبان/فشار ملایم تکان بخورد.', en: 'Clamp jaws must rest stably below height of contour on sound tooth structure without rocking.' },
        instrumentRef: 'inst-rubber-dam-forceps',
        critical: true,
      },
      {
        id: 'endo-rd-s2',
        text: { fa: 'ایجاد سوراخ گرد متناسب با اندازه دندان و نصب شیت روی کلمپ و فریم پلاستیکی رادیولوسنت', en: 'Punch clean circular hole and mount sheet over clamp and radiolucent plastic frame' },
        detail: { fa: 'فریم پلاستیکی رادیولوسنت امکان گرفتن رادیوگرافی حین کار را بدون خارج کردن فریم و شکستن ایزولاسیون فراهم می‌کند.', en: 'Radiolucent plastic frames permit intra-op radiographs while maintaining uninterrupted isolation.' },
      },
      {
        id: 'endo-rd-s3',
        text: { fa: 'برگرداندن لبه‌های شیت داخل شیار لثوی (Inversion) و سیل درزهای باقیمانده با رزین لیکوئید دام', en: 'Invert dam cuff into sulcus and seal micro-leakage gaps with light-cured liquid barrier' },
        detail: { fa: 'در دندان‌های فاقد دیواره، پیش از کلمپ‌گذاری حتماً دیواره موقت با کامپوزیت یا RMGI بسازید.', en: 'On broken-down teeth lacking axial walls, complete a pre-endodontic buildup before clamping.' },
        materialRef: 'mat-rmgi',
      },
      {
        id: 'endo-rd-s4',
        text: { fa: 'ضدعفونی سطح تاج دندان ایزوله‌شده و حاشیه شیت اطراف با هیپوکلریت یا کلرهگزیدین پیش از تراش دسترسی', en: 'Scrub isolated crown and adjacent dam surface with NaOCl or chlorhexidine prior to access entry' },
        sourceRef: 'aae-endo',
      },
    ],
    qualityControl: [
      { fa: 'چهار نقطه تماس پایدار کلمپ، معکوس شدن لبه شیت، نبود نشت بزاق به سمت اتاق پالپ و راحتی تنفس بیمار', en: 'Four-point clamp stability, inverted sulcus cuff, zero salivary seepage, and unimpeded patient breathing' },
    ],
    safetyNotes: [
      {
        fa: 'پیش از قرار دادن کلمپ در دهان، نخ دندان را به کمان کلمپ ببندید و از عدم حساسیت بیمار به لاتکس مطمئن شوید.',
        en: 'Always tie dental floss around the clamp bow and screen for latex allergy prior to placement.',
      },
      {
        fa: 'در بیماران دارای تنفس دهانی یا اضطراب، لبه بالایی را زیر بینی تا بزنید، گوشه کناری شیت را برای تنفس راحت‌تر آزاد نگه دارید و ساکشن بزاق زیرشیت بگذارید.',
        en: 'Fold upper margin clear of nostrils, maintain a corner airway vent if needed, and place a saliva ejector beneath the sheet for comfort.',
      },
    ],
    warnings: [
      { fa: 'شکسته شدن کلمپ فرسوده داخل دهان می‌تواند خطر آسپیراسیون یا بلع ایجاد کند؛ همواره نخ ایمنی متصل به بیرون دهان نگه دارید و کلمپ ترک‌دار را دور بیندازید.', en: 'Fatigued clamps can fracture intraorally; always trail floss tether outside the lips and discard cracked clamps.' },
    ],
    commonMistakes: [
      {
        fa: 'عدم بازسازی دیواره مفقود پیش از نصب رابردم که منجر به نشت مداوم بزاق به کانال و نشت هیپوکلریت به دهان می‌شود.',
        en: 'Skipping pre-endodontic wall buildup on broken-down teeth, causing continuous salivary and NaOCl leakage.',
      },
      {
        fa: 'پانچ کردن سوراخ با تیغه کند که سبب پارگی ناگهانی شیت هنگام کشش روی بال‌های کلمپ می‌شود.',
        en: 'Using a dull punch leaving micro-notches that rip open when stretched over clamp wings.',
      },
    ],
    troubleshooting: [
      { fa: 'در دندان‌های بسیار تخریب‌شده می‌توان از کلمپ‌های چنگکی عمیق (مثل 14A/8A)، بیلدآپ فوری دیواره با کامپوزیت/RMGI یا تکنیک Split-dam همراه لیکوئید دام استفاده کرد.', en: 'For severely broken-down teeth, perform a bonded pre-endo wall buildup, select #14A/#8A retentive clamps, or apply split-dam + liquid barrier.' },
    ],
    documentation: [
      { fa: 'ثبت استفاده از رابردم، شماره کلمپ، وضعیت بدون لاتکس (در صورت نیاز) و انجام بیلدآپ پیش‌اندو در پرونده بیمار', en: 'Record rubber dam placement, clamp number, non-latex status if applicable, and any pre-endo buildup' },
    ],
    sourceIds: ['aae-endo', 'cohen-endo'],
    tags: ['rubber dam', 'isolation', 'clamp', 'non-latex', 'رابردم'],
  }),
];
