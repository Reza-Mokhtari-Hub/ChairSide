import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ORAL_SURGERY_GUIDES_PART2: ClinicalGuide[] = [
  // =========================================================================
  // 5. surg-suturing-instruments
  // =========================================================================
  buildGuide({
    id: 'surg-suturing-instruments',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-suturing-instruments',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'شناخت، بازرسی و ایمنی ابزارهای بخیه‌زدن',
      en: 'Suturing Instruments Reference & Maintenance',
    },
    englishTerminology: 'Needle Holders, Atraumatic Tissue Forceps & Stitch Scissors',
    summary: {
      fa: 'مرجع ابزارشناسی آموزشی برای شناخت ساختار سوزن‌گیرها (Mayo-Hegar، Crile-Wood، Castroviejo) و تفاوت مکانیکی آن‌ها با هموستات، پنس‌های بافتی غیرتخریب‌گر، قیچی‌های نخ و کشیدن بخیه (Spencer)، بازرسی فک و لولا، و اصول ایمنی سوزن (ناحیه خنثی) و کشیدن تمیز بخیه.',
      en: 'Educational instrument reference covering needle holders (Mayo-Hegar, Crile-Wood, Castroviejo) vs. hemostats, atraumatic tissue forceps, suture and Spencer stitch-removal scissors, jaw/ratchet inspection, neutral-zone sharps safety, and clean suture-removal hygiene principles.',
    },
    description: {
      fa: 'راهنمای آموزشی برای ارزیابی سلامت مکانیکی ابزارهای بستن زخم، انتخاب سوزن‌گیر متناسب با گیج سوزن، پیشگیری از آسیب بافتی ناشی از ابزار نامناسب و استانداردهای کنترل عفونت و دفع اجسام تیز، بدون آموزش عملی بخیه‌زدن.',
      en: 'Instrument-focused educational guide addressing mechanical inspection, hemostat-vs-needle-holder differentiation, tissue-sparing forceps design, sharps-safety protocols, and sterile maintenance rather than operative suturing instruction.',
    },
    purpose: {
      fa: 'حفظ یکپارچگی بافت نرم و سلامت سوزن، پیشگیری از چرخش یا شکستن سوزن در اثر ابزار فرسوده، کاهش حوادث نیدل‌استیک و استانداردسازی بازرسی و پردازش استریل ابزارهای بخیه.',
      en: 'Protect mucosal edges and needle integrity, prevent jaw slippage from worn instruments, reduce sharps injuries, and standardize inspection and sterile reprocessing.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Scissors',
    indications: [
      {
        fa: 'چیدمان، بازرسی پیش از عمل، نگهداری حین کار و پردازش استریل ابزارهای بستن زخم و نیز تجهیزات کشیدن ایمن بخیه‌های غیرجذبی در ویزیت پیگیری توسط فرد واجد صلاحیت.',
        en: 'Staging, pre-use mechanical inspection, sterile care, and follow-up stitch-removal readiness for oral soft-tissue closure procedures by credentialed clinicians.',
      },
    ],
    contraindications: [
      {
        fa: 'به‌کارگیری هموستات (دارای شیار موازی و فک بلندتر) به جای سوزن‌گیر، استفاده از سوزن‌گیر با فک ساییده‌شده یا شکاف نوری در نوک، و گرفتن لبه ظریف مخاط با پنس‌های پهن/فاقد کنترل فشار.',
        en: 'Substituting parallel-serrated hemostats for cross-hatched needle holders, using worn jaws showing a light gap, or crushing delicate mucosa with locking instruments.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'سوزن‌گیر استاندارد (Mayo-Hegar یا Crile-Wood) یا میکروسرجری (Castroviejo) دارای فک کارباید تنگستن متناسب با گیج سوزن',
        en: 'Cross-hatched tungsten-carbide needle holder (Mayo-Hegar, Crile-Wood, or Castroviejo microsurgical) matched to needle size',
      },
      {
        fa: 'پنس بافتی ظریف اتروماتیک (Adson 1x2 دنده‌دار ظریف یا میکروپنس دنده‌دار/بی‌دندانه متناسب با ضخامت بافت)',
        en: 'Atraumatic fine tissue forceps (e.g., Adson 1x2 or microsurgical forceps matched to tissue delicacy)',
      },
      {
        fa: 'قیچی برش نخ (Iris/Dean) و قیچی قلاب‌دار کشیدن بخیه (Spencer) به همراه پنس معاینه',
        en: 'Sharp suture-trimming scissors (Iris/Dean) and hook-tipped Spencer stitch-removal scissors',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'گاز استریل مرطوب، سرم نرمال سالین استریل (یا آنتی‌سپتیک موضعی طبق پروتکل پیش از کشیدن بخیه)، روانکار محلول در آب ابزار و ظرف دفع اجسام تیز',
        en: 'Damp sterile gauze, sterile saline (or clinic-approved antiseptic swab prior to removal), water-soluble instrument lubricant, and sharps container',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'آزمایش انطباق فک‌های سوزن‌گیر در برابر نور، بررسی عملکرد روان ضامن (Ratchet) یا فنر دسته میکروسرجری، تایید تیزی قیچی نخ، و استقرار ظرف ایمن اجسام تیز و ناحیه خنثی (Neutral zone) پیش از چیدمان سینی.',
        en: 'Inspect closed needle-holder jaws against light for gaps, verify smooth ratchet or spring lock action, check scissor sharpness, and designate a neutral sharps zone before staging.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-sutinst-p1',
        text: {
          fa: 'بررسی سلامت بسته‌بندی استریل، انطباق دقیق فک‌های سوزن‌گیر (عدم وجود فاصله نوری یا ساییدگی کارباید) و روان بودن ضامن',
          en: 'Verify sterile pack indicators, needle-holder jaw alignment (no light gap or worn carbide), and smooth ratchet action',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sutinst-p2',
        text: {
          fa: 'تایید انتخاب سوزن‌گیر اختصاصی متقاطع-شیار (نه هموستات) و تطابق ابعاد فک ابزار با گیج سوزن بخیه',
          en: 'Confirm true cross-hatched needle holder (never a hemostat) matched in jaw size to the planned suture needle caliber',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sutinst-p3',
        text: {
          fa: 'بررسی سلامت نوک دنده‌دار پنس بافتی آدسون و تیزی قیچی برش نخ/اسپنسر و آماده‌سازی ظرف اجسام تیز',
          en: 'Inspect Adson forceps tips for alignment, verify suture/Spencer scissor sharpness, and stage sharps container nearby',
        },
        sourceRef: 'cdc-infection',
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-sutinst-s1',
        text: {
          fa: 'جابه‌جایی ایمن سوزن‌گیر مسلح با استفاده از ناحیه خنثی (Neutral zone) و پرهیز از تبادل مستقیم دست‌به‌دست در حین کار',
          en: 'Transfer loaded needle holders using a designated neutral zone rather than hand-to-hand passing to prevent needlesticks',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sutinst-s2',
        text: {
          fa: 'نگهداری محافظت‌شده از بافت ظریف با پنس بافتی ظریف (عدم استفاده از سوزن‌گیر قفل‌شونده روی لبه لثه) و شناخت ناحیه استاندارد گیرایی بدنه سوزن',
          en: 'Handle mucosal margins with atraumatic tissue forceps (never clamping gingiva with a needle holder) and understand proper needle-body grip zones',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sutinst-s3',
        text: {
          fa: 'پاکسازی بخش سطحی نخ پیش از کشیدن بخیه و برش یک پایه نخ نزدیک مخاط تا بخش آلوده داخل دهان از مسیر بافت عبور نکند',
          en: 'Cleanse exposed intraoral suture before removal and cut one strand flush at the mucosa so contaminated external thread is not pulled through tissue',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-sutinst-s4',
        text: {
          fa: 'تحویل ابزارها با ضامن باز پس از دفع فوری سوزن و رعایت زنجیره پردازش استریل ابزارهای قفل‌دار',
          en: 'Dispose of suture needles immediately into sharps box and unlock ratchets prior to enzymatic soaking and sterilization',
        },
        sourceRef: 'cdc-infection',
      },
    ],
    contentSections: [
      {
        id: 'surg-sutinst-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی نقش ابزارهای بخیه و صلاحیت بالینی', en: '1. Overview of Suturing Armamentarium & Clinical Scope' },
        body: {
          fa: 'مجموعه ابزارهای بخیه در جراحی دهان شامل سوزن‌گیرها، پنس‌های بافتی اتروماتیک، قیچی‌های برش نخ و قیچی قلاب‌دار کشیدن بخیه است. طراحی دقیق هر ابزار برای انتقال ایمن سوزن، محافظت از عروق ظریف لبه فلپ و پیشگیری از جراحت شغلی تیم درمان ضروری است. اجرای عملی بخیه‌زدن مستلزم آموزش رسمی، صلاحیت بالینی و نظارت تخصصی بوده و این بخش جایگزین آموزش عملی تحت نظارت نیست. (ارزیابی اختصاصی بیمار برای این راهنمای ابزارشناسی موضوعیت ندارد.)',
          en: 'Oral surgical suturing instruments encompass needle holders, atraumatic tissue forceps, suture-cutting scissors, and hook-tipped removal scissors. Correct tool selection preserves delicate flap microcirculation, maintains needle stability, and reduces occupational sharps risk. Actual surgical suturing requires formal dental education, clinical privileges, and supervision rather than relying on reference summaries alone. (Patient-specific assessment is not applicable to this instrument guide.)',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-infection'],
      },
      {
        id: 'surg-sutinst-sec-indications',
        domain: 'indications',
        title: { fa: '۲. طراحی و کاربرد آموزشی انواع سوزن‌گیر، پنس و قیچی', en: '2. Instrument Design Classes & Educational Applications' },
        body: {
          fa: 'سوزن‌گیرهای Mayo-Hegar و Crile-Wood دارای فک کوتاه، پهن و شیارهای متقاطع (معمولاً با روکش تنگستن کارباید با دسته طلایی) هستند تا سوزن خمیده را بدون چرخش مهار کنند. در جراحی‌های ظریف پریودنتال یا ایمپلنت از سوزن‌گیر فنری Castroviejo و میکروپنس استفاده می‌شود، در حالی که پنس آدسون ۱×۲ دنده‌دار امکان نگهداری لبه مخاط را با حداقل لهیدگی فراهم می‌کند و قیچی اسپنسر با شیار هلالی زیر نخ لغزیده و برش ایمن هنگام کشیدن بخیه را میسر می‌سازد.',
          en: 'Mayo-Hegar and Crile-Wood needle holders feature short, rigid, cross-hatched jaws (often tungsten-carbide inserts with gold rings) engineered to hold curved needles stably. Castroviejo spring-handled holders and micro-forceps support delicate periodontal/implant microsurgery, fine Adson 1x2 toothed forceps stabilize margins with minimal crushing pressure, and notched Spencer scissors slide cleanly beneath suture loops during follow-up removal.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-sutinst-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌ها و عدم استفاده از ابزارهای جایگزین نامناسب', en: '3. Limitations & Improper Instrument Substitution Risks' },
        body: {
          fa: 'هموستات‌ها دارای فک بلندتر، انعطاف‌پذیرتر و شیارهای موازی برای انسداد عروق یا گرفتن قطعات نرم هستند و استفاده از آن‌ها به جای سوزن‌گیر باعث صاف شدن انحنای سوزن، چرخش غیرقابل کنترل سوزن، افتادن سوزن در دهان و آسیب سریع به فک هموستات می‌شود. همچنین به‌کارگیری سوزن‌گیر ظریف میکروسرجری برای سوزن‌های ضخیم یا قفل کردن فک روی بافت زنده ممنوع است.',
          en: 'Hemostats possess longer, more flexible jaws with parallel serrations designed to clamp soft tissues/vessels; using a hemostat to hold suture needles bends the needle, causes dangerous intraoral slippage or loss, and ruins the hemostat ratchet. Conversely, loading heavy needles onto microsurgical Castroviejo holders damages spring alignment, and needle holders must never clamp living mucosa.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-sutinst-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. بازرسی پیش از مصرف، کالیبراسیون فک و ناحیه خنثی', en: '4. Pre-Use Jaw Inspection, Calibration & Neutral-Zone Setup' },
        body: {
          fa: 'پیش از هر جراحی یا ویزیت کشیدن بخیه، فک‌های سوزن‌گیر در حالت قفل در برابر نور بررسی می‌شوند؛ مشاهده هرگونه نور بین سطح داخلی فک‌ها یا صاف شدن دندانه‌های کارباید نشانه فرسودگی و نیاز به تعمیر یا خروج ابزار است. همچنین مکانیسم ضامن، نبود تیزی یا ناهم‌ترازی در دندانه‌های پنس آدسون، و ایجاد ناحیه خنثی ثابت روی سینی برای گذاشتن سوزن‌گیر مسلح بررسی می‌گردد.',
          en: 'Before staging, close the needle holder to the first ratchet and inspect the jaws against light—any visible light gap or smoothed carbide serrations requires instrument repair or retirement. Confirm clean Adson tooth alignment, sharp scissor tips that cut smoothly at the distal blades, and a dedicated neutral zone on the tray so loaded needle holders are never passed hand-to-hand.',
        },
        sourceIds: ['hupp-oral-surgery', 'cdc-infection'],
      },
      {
        id: 'surg-sutinst-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. اصول مکانیکی گیرایی سوزن و مفاهیم پاک‌زیستی کشیدن بخیه', en: '5. Mechanical Needle-Grip Concepts & Clean Suture-Removal Principles' },
        body: {
          fa: 'از نظر مهندسی مکانیک ابزار، فک سوزن‌گیر برای ثبات و جلوگیری از شکستن سوزن، بدنه سوزن را در ناحیه پشتی-میانی (حدود یک‌سوم تا دوسوم فاصله از محل اتصال نخ/Swage) و نزدیک به بخش قدامی فک ابزار مهار می‌کند؛ گرفتن قسمت توخالی اتصال نخ (Swage) یا نوک تیز سوزن موجب ضعف ساختاری یا کندشدن نوک می‌شود. در ویزیت پیگیری کشیدن بخیه پس از تایید التیام توسط دندانپزشک، پاکسازی سطح دهانی نخ و بریدن تنها یک شاخه نزدیک مخاط از کشیده شدن بیوفیلم سطحی به عمق تونل بافتی جلوگیری می‌کند.',
          en: 'Mechanically, needle holders achieve stable control by gripping the flattened body of the needle approximately one-third to two-thirds from the swaged end near the jaw tip—avoiding the hollow swage (fracture risk) and sharp point (blunting). At clinician-confirmed stitch removal, swabbing exposed intraoral thread and cutting one strand flush near the mucosal surface prevents dragging surface plaque through the healing suture track.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-sutinst-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت پس از کار، شمارش سوزن و حفظ تیزی ابزار', en: '6. Post-Use Quality Control, Needle Accounting & Edge Care' },
        body: {
          fa: 'پس از اتمام بستن زخم، تعداد سوزن‌های مصرف‌شده با تعداد بسته‌های بازشده تطبیق داده شده و سوزن‌ها فوراً به ظرف ایمن اجسام تیز منتقل می‌شوند. ابزارهای لولادار پیش از انتقال به اتاق استریل از نظر نبود بقایای خون خشک‌شده یا انحراف نوک پنس بررسی شده و در صورت لقی یا کندی، برای سرویس تخصصی یا تعویض کارباید نشانه‌گذاری می‌شوند.',
          en: 'At closure completion, reconcile all used needles against opened suture foils and discard sharps immediately. Inspect hinged forceps, scissors, and holders for residue, bent Adson teeth, or hinge play prior to decontamination, tagging worn tungsten-carbide inserts or dull blades for maintenance or replacement.',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-sutinst-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای شایع ابزارشناختی در مدیریت سوزن و بافت', en: '7. Common Instrument-Handling Errors' },
        body: {
          fa: 'استفاده از هموستات به جای سوزن‌گیر، گرفتن مستقیم لبه نازک لثه با سوزن‌گیر یا با پنس‌های پنس‌مانند غیرظریف که موجب نکروز فشاری لبه زخم می‌شود، برش نخ با قیچی نامناسب یا کند، رها کردن سوزن‌گیر دارای سوزن بدون پوشش روی سینی و عبور بخش رویی پوشیده از پلاک نخ از درون بافت هنگام کشیدن بخیه از خطاهای متداول هستند.',
          en: 'Using hemostats on curved needles, pinching gingival edges with needle holders or overly broad forceps (causing crush ischemia), cutting sutures with dull or tissue-only scissors, leaving armed needles loose outside the neutral zone, and pulling contaminated supramucosal thread through the wound during removal are classic preventable errors.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-sutinst-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی مشکلات مکانیکی ابزارهای بخیه', en: '8. Troubleshooting Mechanical Instrument Malfunctions' },
        body: {
          fa: 'چرخیدن سوزن در فک سوزن‌گیر حین عبور از بافت کراتینیزه یا پالاتال معمولاً ناشی از ساییدگی شیارهای کارباید تنگستن، عدم تناسب سوزن‌گیر ظریف با سوزن سنگین، یا قفل نشدن کافی ضامن است که باید با تعویض سوزن‌گیر سالم و بررسی انطباق فک اصلاح شود. گیر کردن یا کشیده‌شدن نخ هنگام برش نشانه شل بودن پیچ محوری قیچی یا کندشدن تیغه است که نیازمند تعویض ابزار پیش از آسیب به گره است.',
          en: 'Needle spinning inside jaws during passage through dense keratinized/palatal mucosa usually signals worn carbide inserts, an undersized needle holder for the needle gauge, or inadequate ratchet closure—correct by switching to an intact calibrated holder and inspecting jaw alignment. Snagging or pulling suture tails when trimming indicates loose scissor pivot tension or dull blades requiring replacement.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-sutinst-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی اجسام تیز، حفاظت حلق و پردازش استریل لولاها', en: '9. Sharps Safety, Airway Guarding & Hinged Sterilization Care' },
        body: {
          fa: 'نیدل‌استیک با سوزن آلوده به خون و بزاق یکی از اصلی‌ترین خطرات شغلی در کلینیک است؛ لذا استفاده از ناحیه خنثی، باز کردن سوزن با پنس یا در جهت ایمن به دور از انگشتان دست آزاد، و عدم رهاکردن سوزن آزاد روی شان الزامی است. همچنین از سقوط سوزن در دهان باید با قفل سالم ضامن و پایش بصری محافظت کرد و هنگام استریل، ضامن ابزار لولادار را باز گذاشت و با روانکار محلول در آب (طبق IFU اتوکلاو و ابزار) سرویس نمود.',
          en: 'Occupational needlestick exposure demands strict neutral-zone discipline, never recapping or detaching needles toward bare fingers, and immediate sharps disposal. Intact ratchets prevent accidental needle drop toward the oropharynx. For reprocessing, ultrasonic-clean with box-locks open, apply water-soluble steam-permeable lubricant per instrument IFU, and autoclave with ratchets unlocked to avoid thermal box-lock cracking.',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-sutinst-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی سلامت ابزار، ایمنی سوزن و کشیدن بخیه', en: '10. Documenting Tool Integrity, Sharps Accounting & Removal' },
        body: {
          fa: 'در پرونده بالینی باید خروج کامل تمام سوزن‌ها/بخیه در پایان عمل یا تایید شمارش صحیح بخیه‌های خارج‌شده در ویزیت پیگیری (همراه با گزارش سلامت و التیام بافت توسط دندانپزشک) ثبت شود. همچنین در بخش نگهداری کلینیک، ابزارهای نیازمند تعمیر لولا، تعویض اینسرت کارباید یا تیزکاری قیچی به صورت مکتوب ثبت و از چرخه خارج می‌گردند.',
          en: 'Record intact needle accounting at surgery completion, or the exact number of sutures removed alongside clinician-verified wound healing at follow-up. Internally, log any faulty holders, sprung forceps, or dull scissors removed from service for repair or replacement.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-sutinst-sec-1',
        title: { fa: 'بخش ۱: شناسایی و بازرسی مکانیکی پیش از کار', en: 'Section 1: Identification & Pre-Use Mechanical Inspection' },
        items: [
          {
            id: 'surg-sutinst-c1',
            text: {
              fa: 'بررسی انطباق فک‌های سوزن‌گیر تنگستن‌کارباید در برابر نور (نبود شکاف یا لغزش) و سلامت ضامن قفل‌شونده',
              en: 'Inspect closed tungsten-carbide needle-holder jaws against light (no gap/wear) and verify secure ratchet lock',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sutinst-c2',
            text: {
              fa: 'اطمینان از به‌کارگیری سوزن‌گیر دارای شیار متقاطع (و نه هموستات شیارموازی) متناسب با سایز سوزن و ظرافت بافت',
              en: 'Confirm cross-hatched needle holder (not parallel-serrated hemostat) matched to needle gauge and tissue delicacy',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sutinst-c3',
            text: {
              fa: 'بررسی هم‌ترازی دندانه‌های پنس بافتی آدسون ۱×۲ و تیزی قیچی نخ و اسپنسر پیش از چیدمان استریل',
              en: 'Verify aligned Adson 1x2 forceps tips and sharp suture/Spencer scissors prior to surgical staging',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-sutinst-sec-2',
        title: { fa: 'بخش ۲: کاربرد آموزشی اتروماتیک و ناحیه خنثی', en: 'Section 2: Atraumatic Tissue Handling & Neutral-Zone Safety' },
        items: [
          {
            id: 'surg-sutinst-c4',
            text: {
              fa: 'استفاده از ناحیه خنثی ثابت روی سینی برای گذاشتن و برداشتن سوزن‌گیر مسلح به جای دست‌به‌دست کردن',
              en: 'Place and retrieve armed needle holders via a fixed tray neutral zone rather than direct hand-to-hand transfer',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sutinst-c5',
            text: {
              fa: 'آشنایی با ناحیه ایمن گیرایی بدنه سوزن (بخش پشتی-میانی؛ اجتناب از Swage و نوک) و پرهیز از گرفتن مخاط با سوزن‌گیر',
              en: 'Maintain safe needle-body grip awareness (middle-to-posterior third, avoiding swage/tip) and avoid clamping mucosa with holders',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-sutinst-c6',
            text: {
              fa: 'در صورت کشیدن بخیه در پیگیری: پاکسازی بخش بیرونی نخ و برش یک پایه نزدیک مخاط برای جلوگیری از ورود پلاک به بافت',
              en: 'At stitch removal: cleanse exposed thread and cut one strand flush at the mucosa to prevent dragging plaque into tissue',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-sutinst-sec-3',
        title: { fa: 'بخش ۳: دفع اجسام تیز، پردازش استریل و مستندسازی', en: 'Section 3: Sharps Disposal, Sterile Care & Documentation' },
        items: [
          {
            id: 'surg-sutinst-c7',
            text: {
              fa: 'شمارش و دفع فوری سوزن مصرف‌شده درون ظرف مقاوم به سوراخ‌شدگی (Sharps box) بلافاصله پس از پایان بخیه',
              en: 'Reconcile needle count and discard used suture needles immediately into a puncture-resistant sharps container',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-sutinst-c8',
            text: {
              fa: 'شستشوی آنزیمی با لولای باز، روانکاری محلول در آب طبق IFU و بسته‌بندی استریل با ضامن باز (بدون قفل فشارنده)',
              en: 'Enzymatic-clean with hinges open, apply water-soluble lubricant per IFU, and package/autoclave with ratchets unlocked',
            },
            sourceRef: 'cdc-infection',
          },
          {
            id: 'surg-sutinst-c9',
            text: {
              fa: 'خارج کردن ابزارهای دارای فک ساییده‌شده یا تیغه کند از چرخه و ثبت گزارش شمارش سوزن یا تعداد بخیه خارج‌شده در پرونده',
              en: 'Retire worn carbide jaws or dull scissors from service and log needle accounting or removed stitch counts in the chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید انطباق کامل فک سوزن‌گیر بدون شکاف نوری و شمارش ۱۰۰٪ سوزن‌ها پیش از انتقال ابزار به اتاق استریل.',
        en: 'Confirm light-tight needle-holder jaw alignment before use and 100% needle reconciliation prior to decontamination.',
      },
    ],
    troubleshooting: [
      {
        fa: 'چرخش سوزن در فک سوزن‌گیر هنگام عبور از مخاط ضخیم پالاتال: بررسی انطباق فک و گیرایی ناحیه استاندارد بدنه سوزن با سوزن‌گیر تنگستن‌کارباید سالم و تعویض ابزار فرسوده.',
        en: 'Needle spinning inside jaws in dense palatal tissue: inspect jaw alignment, confirm proper posterior-third body grip with an intact tungsten-carbide holder, and retire worn tools.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت دفع ایمن و شمارش سوزن‌های بخیه در پایان جراحی، ثبت تعداد بخیه خارج‌شده در پیگیری، و گزارش ابزارهای نیازمند تعمیر.',
        en: 'Document sharps accounting at closure, exact suture count removed at follow-up, and maintenance tags for worn instruments.',
      },
    ],
    safetyNotes: [
      {
        fa: 'هرگز از دست برهنه برای تنظیم یا کشیدن سوزن استفاده نکنید؛ ابزارهای قفل‌دار را حین اتوکلاو باز بگذارید تا لولا دچار ترک حرارتی نشود.',
        en: 'Never manipulate suture needles with bare fingers; autoclave ratcheted instruments unlocked to prevent stress cracking at box locks.',
      },
    ],
    warnings: [
      {
        fa: 'به‌کارگیری هموستات برای نگه داشتن سوزن بخیه خطر شکستن یا رها شدن سوزن در حفره دهان و حلق را افزایش می‌دهد و ممنوع است.',
        en: 'Never clamp suture needles with hemostats due to risks of needle distortion, intraoral slippage/loss, and instrument damage.',
      },
    ],
    commonMistakes: [
      {
        fa: 'گرفتن مستقیم لبه لثه با سوزن‌گیر به جای پنس بافتی ظریف، قفل کردن کامل ضامن در اتوکلاو، یا عبور دادن نخ آلوده سطحی از درون بافت هنگام کشیدن بخیه.',
        en: 'Crushing gingiva with needle holders instead of tissue forceps, autoclaving fully locked ratchets, or pulling plaque-coated thread through tissue at removal.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'carranza-perio', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['suturing instruments', 'needle holder', 'adson', 'spencer scissors', 'ابزار بخیه'],
  }),

  // =========================================================================
  // 6. surg-flap-prep
  // =========================================================================
  buildGuide({
    id: 'surg-flap-prep',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-flap-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مبانی آموزشی، اصول آناتومیک و آماده‌سازی فلپ جراحی دهان',
      en: 'Mucoperiosteal Flap Principles, Anatomy & Surgical Readiness',
    },
    englishTerminology: 'Flap Vascularity, Anatomical Danger Zones & Wound Healing Readiness',
    summary: {
      fa: 'مرجع آموزشی غیرعملکردی درباره اصول بیولوژیک و عروقی فلپ‌های موکوپریوستئال (قاعده پهن‌تر از راس، تکیه خط برش روی استخوان سالم و بستن بدون کشش)، خطرات عصبی-عروقی (عصب منتال، عروق پالاتال بزرگ، عصب لینگوال)، عوامل سیستمیک تاثیرگذار بر ترمیم زخم، و تشخیص نکروز و بازشدن زخم.',
      en: 'Non-instructional educational reference covering mucoperiosteal flap vascularity (broad base, margins over sound bone, tension-free closure principles), neurovascular danger zones (mental nerve, greater palatine vessels, lingual nerve), systemic healing modifiers, and ischemia/dehiscence recognition. Requires formal surgical training, privileges, and supervision.',
    },
    description: {
      fa: 'راهنمای آموزشی برای آماده‌سازی ابزارهای ظریف بافت نرم و درک مفاهیم طراحی فلپ، حفظ خون‌رسانی، محافظت از ساختارهای آناتومیک پرخطر و معیارهای ارجاع تخصصی، بدون ارائه دستورالعمل اجرایی برش یا آزادسازی عملی فلپ.',
      en: 'Educational readiness reference explaining flap biology, vascular preservation, anatomical danger zones, soft-tissue instrument staging, and complication escalation without providing step-by-step surgical cutting recipes.',
    },
    purpose: {
      fa: 'ارتقای درک بالینی از مبانی فیزیولوژیک ترمیم فلپ جراحی دهان، پیشگیری از آسیب یاتروژنیک به عروق و اعصاب و تضمین آمادگی کامل تجهیزات و نظارت واجد صلاحیت پیش از هر اقدام جراحی.',
      en: 'Reinforce physiological principles of mucosal healing, prevent iatrogenic neurovascular trauma, and verify sterile instrumentation and qualified supervision prior to oral surgical flap procedures.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 30,
    icon: 'Scissors',
    indications: [
      {
        fa: 'آماده‌سازی مفهومی و تجهیزاتی برای مواردی که دندانپزشک یا جراح واجد صلاحیت جهت دید مستقیم در کشیدن جراحی، جراحی پری‌اپیکال، بازسازی استخوان (GBR) یا جایگذاری ایمپلنت نیاز به کنارزدن بافت نرم تشخیص داده است.',
        en: 'Educational and armamentarium readiness where a credentialed clinician indicates surgical soft-tissue reflection for transalveolar extraction, endodontic surgery, GBR, or implant placement.',
      },
    ],
    contraindications: [
      {
        fa: 'اقدام بدون آموزش تخصصی، صلاحیت بالینی یا نظارت مناسب؛ طرح‌ریزی خط برش روی حفره یا نقص استخوانی فاقد حمایت استخوان سالم؛ یا بی‌توجهی به مسیر عصب منتال، شریان پالاتال بزرگ و عصب لینگوال.',
        en: 'Proceeding without formal surgical training/privileges or supervision; resting incision margins over unsupported bony defects; or failing to protect mental, greater palatine, or lingual neurovascular structures.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی عوامل سیستمیک و عادتی موثر بر عروق و ترمیم زخم: مصرف سیگار/نیکوتین (انقباض عروقی و خطر بازشدن زخم)، دیابت کنترل‌نشده، نقص ایمنی، پرتودرمانی سر و گردن و داروهای مرتبط با استئونکروز فک (AAOMS 2022).',
        en: 'Evaluate systemic and behavioral healing modifiers: smoking/nicotine vasoconstriction, uncontrolled diabetes, immunosuppression, head-and-neck radiation, and MRONJ-associated drugs (AAOMS 2022).',
      },
      {
        fa: 'ارزیابی موضعی بیوتایپ لثه (نازک در برابر ضخیم)، پهنای لثه کراتینیزه، عمق وستیبول، حضور فرنوم و موقعیت لبخند/تاج‌های زیبایی در قدام.',
        en: 'Assess local gingival biotype (thin vs. thick), keratinized tissue width, vestibular depth, frenum attachments, and esthetic crown margins.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'دسته بیستوری جراحی و تیغ استریل متناسب، الواتورهای پریوستئال (مانند Molt #9) و رترکتورهای محافظ بافت نرم (Minnesota / Austin)',
        en: 'Sterile scalpel handle/blade, periosteal elevators (e.g., Molt #9), and smooth tissue retractors (Minnesota/Austin)',
      },
      {
        fa: 'پنس بافتی اتروماتیک (Adson ظریف)، ابزارهای بخیه استریل و ساکشن جراحی کم‌تروما',
        en: 'Atraumatic tissue forceps, suturing instruments, and controlled surgical suction tip',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-periotome'],
    materials: [
      {
        fa: 'کارپول بی‌حسی موضعی تاییدشده، نرمال سالین استریل برای شستشو (طبق الزام CDC روی استخوان باز)، گاز استریل و نخ بخیه متناسب',
        en: 'Approved local anesthetic, sterile normal saline irrigation (per CDC sterile surgical mandate), sterile gauze, and selected suture',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'چیدمان استریل ابزارهای بافت نرم، بررسی یکپارچگی تیغ و رترکتورها (نبود لبه‌های تیز آسیب‌رسان)، تست ساکشن و نور متمرکز، و بازبینی رادیوگرافی/CBCT برای ترسیم دقیق حدود نقص و موقعیت اعصاب پیش از شروع.',
        en: 'Stage sterile soft-tissue tray, inspect retractor smoothness and blade mounts, verify suction/lighting, and review imaging to map anatomical danger zones prior to surgery.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-flap-p1',
        text: {
          fa: 'تایید صلاحیت جراحی/نظارت بالینی و مرور عوامل خطر سیستمیک ترمیم زخم (سیگار، دیابت، داروهای MRONJ و رادیوتراپی)',
          en: 'Verify surgical privileges/supervision and review systemic wound-healing modifiers (smoking, diabetes, MRONJ drugs, radiation)',
        },
        sourceRef: 'aaoms-mronj-2022',
        critical: true,
      },
      {
        id: 'surg-flap-p2',
        text: {
          fa: 'نقشه‌برداری رادیوگرافیک از حدود ضایعه و مناطق پرخطر عصبی-عروقی (سوراخ منتال، کانال IAN، مسیر شریان پالاتال بزرگ و قوس لینگوال)',
          en: 'Map bony defect boundaries and neurovascular danger zones (mental foramen, IAN, greater palatine path, lingual aspect) on imaging',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-flap-p3',
        text: {
          fa: 'آماده‌سازی استریل دسته/تیغ، الواتور پریوستئال، رترکتورها، پنس بافتی ظریف، سالین استریل بای‌پس‌شده (CDC) و ابزار بخیه',
          en: 'Stage sterile soft-tissue tray, smooth retractors, atraumatic forceps, sterile saline irrigation (CDC), and suturing set',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-flap-s1',
        text: {
          fa: 'درک اصل هندسی قاعده پهن‌تر از راس برای حفظ پرفیوژن عروقی و پرهیز از زاویه‌های حاد آسیب‌پذیر در راس فلپ',
          en: 'Verify vascular-base geometry principles (base broader than apex) to maintain perfusion and avoid ischemic sharp corners',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-flap-s2',
        text: {
          fa: 'درک اصل تکیه نهایی تمامی لبه‌های برش روی استخوان سالم و پرهیز از برش مستقیم روی برجستگی‌های نازک ریشه یا وسط پاپیلا',
          en: 'Ensure conceptual margin design rests over sound alveolar bone, avoiding thin root eminences and bisecting interdental papillae',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-flap-s3',
        text: {
          fa: 'توجه به حفاظت مداوم لبه فلپ و پریوست (استقرار رترکتور روی استخوان سالم، نه له کردن بافت نرم) و مرطوب نگه داشتن بافت با سالین استریل',
          en: 'Confirm atraumatic retraction principles (resting retractor on bone rather than compressing soft tissue) and sterile saline moisture maintenance',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-flap-s4',
        text: {
          fa: 'درک اصل بستن بدون کشش (Tension-free closure) و پایش علائم ایسکمی بافتی یا بازشدن احتمالی زخم (Dehiscence) در پیگیری',
          en: 'Verify tension-free closure rationale and establish follow-up monitoring for mucosal ischemia or wound dehiscence',
        },
        sourceRef: 'misch-implant',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surg-flap-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی، فیزیولوژی فلپ و مرزهای صلاحیت', en: '1. Educational Overview, Flap Physiology & Supervision Boundaries' },
        body: {
          fa: 'فلپ موکوپریوستئال (تمام‌ضخامت) شامل مخاط، ساب‌مکوزا و پریوست است که برای دسترسی ایمن به استخوان و ریشه، به‌صورت یکپارچه از سطح استخوان کنار زده می‌شود. بقای این بافت و التیام اولیه بدون اسکار یا اکسپوز استخوان، تابع حفظ شبکه عروقی پایه، جابه‌جایی اتروماتیک بافت و بستن بدون کشش است. انجام عملی طراحی فلپ، برش جراحی و بلند کردن پریوست نیازمند آموزش رسمی جراحی دهان، صلاحیت بالینی و نظارت تخصصی است.',
          en: 'A full-thickness mucoperiosteal flap elevates mucosa, submucosa, and periosteum together to expose underlying bone safely. Flap survival and primary wound healing depend on axial blood supply, atraumatic handling, and passive tension-free approximation. Actually incising, reflecting, or advancing surgical flaps requires formal dental/surgical education, clinical privileges, and qualified supervision rather than reference-only study.',
        },
        clinicalNote: {
          fa: 'این بخش مفاهیم آناتومیک، خون‌رسانی و آماده‌سازی ایمنی را آموزش می‌دهد و به‌عنوان دستورالعمل برش جراحی غیرتخصصی عمل نمی‌کند.',
          en: 'This section teaches anatomical, vascular, and safety concepts and does not serve as a standalone operative cutting manual.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-flap-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌های مفهومی انواع فلپ‌های جراحی دهان', en: '2. Conceptual Indications of Envelope, Triangular & Trapezoidal Flaps' },
        body: {
          fa: 'فلپ پاکتی (Envelope) با برش سولکولار بدون برش آزادکننده، خون‌رسانی جانبی را به‌خوبی حفظ می‌کند اما دسترسی آپیکال محدودی دارد؛ افزودن یک برش آزادکننده در نوع سه‌گوش (Triangular) دسترسی عمیق‌تر در جراحی ریشه یا دندان نهفته را می‌دهد و فلپ ذوزنقه‌ای با دو برش آزادکننده برای دسترسی وسیع‌تر کاربرد دارد. فلپ‌های نیمه‌هلالی یا زیرحاشیه‌ای گاهی برای حفظ مارجین روکش‌های زیبایی در جراحی پری‌اپیکال مطرح می‌شوند، مشروط به ارزیابی دقیق پهنای لثه چسبنده.',
          en: 'Envelope (sulcular) flaps preserve broad collateral vascularity without vertical releases when modest crestal access suffices; adding one vertical release forms a triangular flap for deeper apical visibility, whereas two divergent releases create a trapezoidal flap for wider exposure. Submarginal designs may be considered by specialists around esthetic crowns only when sufficient attached gingiva exists.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-flap-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها، نواحی ممنوعه برش و محدودیت‌های بافتی', en: '3. Contraindications, Prohibited Incision Zones & Tissue Limits' },
        body: {
          fa: 'طراحی فلپ با راس پهن‌تر از قاعده، قرار دادن خط برش روی حفره یا نقص استخوانی پس از عمل (بدون تکیه‌گاه استخوانی سالم)، و عبور برش عمودی از وسط پاپیلای بین‌دندانی، برجستگی نازک کانین، فرنوم‌های کششی یا روی سوراخ منتال و مسیر شریان پالاتال بزرگ کنتراندیکه است. در فلپ‌های لینگوال مندیبل نیز خطر بالای آسیب عصب لینگوال و عروق کف دهان وجود دارد که معمولاً ارجاع تخصصی را می‌طلبد.',
          en: 'Flaps narrower at the base than the apex, incision margins left unsupported over bony cavities, and vertical releases placed across papillae, prominent canine root eminences, frena, the mental foramen, or the greater palatine neurovascular bundle are contraindicated. Mandibular lingual flap elevation carries heightened risk to the lingual nerve and floor-of-mouth vessels, generally warranting advanced surgical expertise.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-flap-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، عوامل عروقی سیستمیک و بیوتایپ بافتی', en: '4. Patient Assessment, Vascular Modifiers & Gingival Biotype' },
        body: {
          fa: 'بیوتایپ نازک لثه و کمبود بافت کراتینیزه خطر پارگی فلپ، تحلیل مارجینال و بازشدن زخم را افزایش می‌دهند. عوامل سیستمیک مانند مصرف تنباکو/نیکوتین (کاهش میکروسیرکولاسیون بافتی)، دیابت کنترل‌نشده، سابقه پرتودرمانی فکین و داروهای مرتبط با استئونکروز فک (AAOMS 2022) باید پیش از طرح درمان بررسی شوند و بیمار از خطر تاخیر ترمیم و عوارض آگاه گردد.',
          en: 'Thin gingival biotypes and narrow keratinized zones increase risks of flap tearing, recession, and dehiscence. Systemic/behavioral modifiers—including smoking/nicotine vasoconstriction, poor glycemic control, jaw irradiation, and MRONJ-associated agents (AAOMS 2022)—must be screened preoperatively with transparent patient counseling on delayed healing.',
        },
        sourceIds: ['hupp-oral-surgery', 'aaoms-mronj-2022', 'little-falace'],
      },
      {
        id: 'surg-flap-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی استریل ابزارهای بافت نرم و سالین جراحی', en: '5. Sterile Soft-Tissue Armamentarium & Surgical Irrigation Readiness' },
        body: {
          fa: 'چیدمان استریل شامل دسته بیستوری با تیغ نو بدون لقی، الواتور پریوستئال سالم بدون لبه‌پریدگی (جهت پیشگیری از خراش یا پارگی پریوست)، رترکتورهای صاف برای استقرار بدون فشار روی استخوان، پنس بافتی ظریف، نخ بخیه مناسب و تجهیزات شستشوی سالین استریل (بای‌پس‌شده از یونیت طبق توصیه CDC برای مواجهه با استخوان باز) است.',
          en: 'Sterile staging includes securely mounted surgical blades, unnicked periosteal elevators, smooth retractors designed to rest on cortical bone, atraumatic tissue forceps, selected sutures, and sterile saline delivery bypassing dental unit waterlines per CDC surgical guidance whenever bone is exposed.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-flap-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. مفاهیم کلیدی طراحی، حفاظت پریوستئال و بستن بدون کشش', en: '6. Core Design Principles, Periosteal Preservation & Tension-Free Concepts' },
        body: {
          fa: 'سه رکن علمی در ادبیات جراحی دهان شامل (۱) حفظ قاعده پهن‌تر از راس جهت خون‌رسانی کافی (یا حفظ قاعده عروقی طولی مناسب در فلپ پاکتی)، (۲) بلند کردن یکپارچه در سطح ساب‌پریوستئال جهت جلوگیری از آسیب به شبکه مویرگی زیرمخاط و کاهش خونریزی، و (۳) استقرار آرام و بدون کشش لبه‌های فلپ روی استخوان سالم است. درک علت نیاز به آزادسازی کشش در جراحی‌های پیوند و ارجاع موارد پیچیده به فرد واجد صلاحیت از اصول کلیدی آموزشی است.',
          en: 'Three foundational concepts govern flap biology: (1) broad base geometry (or extended envelope length) preserving vascular supply, (2) clean subperiosteal integrity avoiding submucosal shredding and oozing, and (3) passive, tension-free margin adaptation over sound bone. Complex bone-augmentation releases or deep anatomical reflections should be performed only by appropriately trained surgeons.',
        },
        sourceIds: ['hupp-oral-surgery', 'misch-implant'],
      },
      {
        id: 'surg-flap-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت سلامت فلپ پیش از پایان جراحی', en: '7. Intraoperative Flap Viability & Margin Quality Control' },
        body: {
          fa: 'معیارهای کنترل کیفیت آموزشی پس از بازگرداندن فلپ عبارتند از: رنگ صورتی طبیعی بافت بدون رنگ‌پریدگی ناشی از کشش بیش‌ازحد (Blanching)، هم‌ترازی دقیق پاپیلاها و گوشه‌های برش، پوشش کامل بستر استخوانی یا ممبرین بدون فضای مرده زیرفلپی، و نبود هماتوم فعال پیش از ترخیص.',
          en: 'Quality verification indicators at closure include pink tissue perfusion without tension-induced blanching, accurate re-approximation of papillae and vertical corners, stable bony support beneath incision lines, and absence of expanding subperiosteal hematoma.',
        },
        sourceIds: ['hupp-oral-surgery', 'misch-implant'],
      },
      {
        id: 'surg-flap-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع و پیامدهای بیولوژیک آن‌ها', en: '8. Common Flap-Design Errors & Biological Consequences' },
        body: {
          fa: 'خطاهای متداول شامل برش ناکافی (عدم عبور از پریوست که منجر به پارگی مخاط حین بلند کردن می‌شود)، قاعده باریک‌تر از راس (ایسکمی و نکروز لبه آزاد)، بستن تحت کشش (بازشدن زخم و اکسپوز استخوان یا پیوند)، تکیه‌گذاری رترکتور روی بافت نرم یا عصب منتال، و استقرار خط برش روی حفره کشیدن دندان یا نقص استخوانی است.',
          en: 'Common pitfalls include partial-depth incisions (shredding mucosa during reflection), apex-wider-than-base geometry (tip necrosis), suturing under tension (dehiscence and graft/bone exposure), resting retractors directly against the mental nerve or soft tissue, and positioning suture lines over empty bone defects.',
        },
        sourceIds: ['hupp-oral-surgery', 'misch-implant'],
      },
      {
        id: 'surg-flap-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. شناخت عوارض (پارگی، خونریزی، بازشدن زخم) و معیارهای ارجاع', en: '9. Recognizing Tearing, Bleeding & Dehiscence — Escalation Criteria' },
        body: {
          fa: 'پارگی حین عمل، خونریزی فعال شریانی (به‌ویژه در نواحی پالاتال یا کف دهان)، آسیب احتمالی به شاخه‌های عصب منتال/لینگوال یا بازشدن زودرس زخم پس از عمل نیازمند ارزیابی فوری توسط جراح واجد صلاحیت است. دستکاری غیرضروری یا کشیدن مجدد بافت ملتهب و شکننده بدون ارزیابی تخصصی می‌تواند عفونت و نکروز بافت را تشدید کند.',
          en: 'Intraoperative mucosal laceration, brisk arterial bleeding (e.g., palatal or floor-of-mouth vessels), suspected mental/lingual nerve trauma, or early postoperative wound dehiscence warrants prompt evaluation by a credentialed surgeon; premature blind re-manipulation of friable inflamed edges worsens necrosis.',
        },
        sourceIds: ['hupp-oral-surgery', 'carranza-perio'],
      },
      {
        id: 'surg-flap-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. مناطق پرخطر آناتومیک و ایمنی عروقی-عصبی', en: '10. Anatomical Danger Zones & Neurovascular Safety' },
        body: {
          fa: 'ناحیه پرمولرهای مندیبل محل خروج عصب و عروق منتال است که باید در رادیوگرافی و معاینه بالینی پیش‌بینی و از فشار مستقیم رترکتور محافظت شود. در کام، مسیر شریان پالاتال بزرگ (حدفاصل خط لثه و درز میانی کام) در صورت آسیب می‌تواند خونریزی قابل‌توجه ایجاد کند؛ همچنین سمت لینگوال مولرهای پایین به دلیل سطحی بودن عصب لینگوال منطقه بسیار حساسی محسوب می‌شود.',
          en: 'The mandibular premolar buccal region houses the mental foramen and neurovascular bundle, requiring clear imaging review and bone-supported retraction away from the nerve exit. Palatally, the greater palatine neurovascular bundle carries severe hemorrhage risk if transected, and the mandibular lingual plate lies adjacent to the superficial lingual nerve.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-flap-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی هندسه فلپ، حفاظت آناتومیک و پیگیری', en: '11. Documenting Flap Geometry, Neurovascular Protection & Follow-Up' },
        body: {
          fa: 'ثبت نوع فلپ، محل برش‌ها، تایید سلامت ساختارهای عصبی مجاور پیش و پس از کار، استفاده از سالین استریل جراحی، وضعیت خون‌رسانی لبه فلپ هنگام بستن، نوع/تعداد بخیه‌ها و برنامه ویزیت ارزیابی التیام در پرونده بیمار ضروری است.',
          en: 'Document flap classification, neurovascular assessment before and after intervention, sterile saline irrigation use, passive vascularized closure status, suture details, and the scheduled healing-check visit.',
        },
        sourceIds: ['hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-flap-sec-1',
        title: { fa: 'بخش ۱: ارزیابی بیمار، آناتومی عصبی و صلاحیت بالینی', en: 'Section 1: Patient Risk, Neurovascular Anatomy & Privileges' },
        items: [
          {
            id: 'surg-flap-c1',
            text: {
              fa: 'تایید آموزش و صلاحیت/نظارت جراحی و بررسی عوامل سیستمیک ترمیم زخم (سیگار، دیابت، داروهای MRONJ و پرتودرمانی)',
              en: 'Confirm surgical training/supervision and screen healing risk modifiers (smoking, glycemic control, MRONJ drugs, radiation)',
            },
            sourceRef: 'aaoms-mronj-2022',
            critical: true,
          },
          {
            id: 'surg-flap-c2',
            text: {
              fa: 'بازبینی رادیوگرافی/CBCT جهت تعیین حدود نقص استخوانی و فاصله ایمنی از عصب منتال، شریان پالاتال بزرگ و قوس لینگوال',
              en: 'Map defect borders and danger zones (mental foramen, greater palatine bundle, lingual cortex) on radiographs/CBCT',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-flap-c3',
            text: {
              fa: 'ارزیابی بیوتایپ لثه، پهنای بافت کراتینیزه، فرنوم و موقعیت تاج‌های زیبایی در ناحیه مداخله',
              en: 'Assess gingival biotype, keratinized tissue band, frenum tension, and esthetic restoration margins',
            },
            sourceRef: 'carranza-perio',
          },
        ],
      },
      {
        id: 'surg-flap-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی استریل ابزار و سالین جراحی', en: 'Section 2: Sterile Armamentarium & Surgical Saline Readiness' },
        items: [
          {
            id: 'surg-flap-c4',
            text: {
              fa: 'بررسی استریلیتی و سلامت تیغ بیستوری، الواتورهای پریوستئال (بدون لبه‌پریدگی)، رترکتور صاف و پنس بافتی ظریف',
              en: 'Verify sterile surgical blades, unnicked periosteal elevators, smooth retractors, and fine tissue forceps',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-flap-c5',
            text: {
              fa: 'آماده‌سازی نرمال سالین استریل با تحویل اختصاصی بای‌پس‌شده از خطوط آب یونیت برای شستشوی استخوان باز (CDC)',
              en: 'Stage sterile normal saline via dedicated sterile delivery bypassing dental unit waterlines for open-bone irrigation (CDC)',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-flap-c6',
            text: {
              fa: 'آماده کردن نخ بخیه و ابزارهای بخیه استاندارد پیش از شروع تا زمان باز ماندن بافت به حداقل برسد',
              en: 'Pre-stage calibrated suturing instruments and selected sutures to minimize tissue exposure duration',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-flap-sec-3',
        title: { fa: 'بخش ۳: پایش اصول بیولوژیک فلپ و حفاظت بافتی', en: 'Section 3: Flap Vascularity & Tissue-Protection Principles' },
        items: [
          {
            id: 'surg-flap-c7',
            text: {
              fa: 'تایید اصول طراحی عروقی (قاعده پهن‌تر از راس، پرهیز از برش روی پاپیلا و برجستگی نازک ریشه، تکیه خط برش روی استخوان سالم)',
              en: 'Confirm vascular design principles (broad base, avoiding papilla bisection/thin root eminences, sound-bone margin support)',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-flap-c8',
            text: {
              fa: 'تکیه رترکتور بر سطح استخوان سالم (پرهیز از فشردن بافت نرم یا تنه عصب منتال) و مرطوب‌نگه‌داشتن بافت با سالین استریل',
              en: 'Verify bone-supported retraction (avoiding soft-tissue/mental-nerve compression) and sterile saline tissue hydration',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-flap-c9',
            text: {
              fa: 'درخواست ارزیابی یا اقدام تخصصی در صورت نیاز به آزادسازی‌های پیشرفته فلپ یا خونریزی/پارگی پیش‌بینی‌نشده',
              en: 'Escalate to specialist/supervising surgeon when advanced tension-free advancement, brisk bleeding, or tearing occurs',
            },
            sourceRef: 'misch-implant',
          },
        ],
      },
      {
        id: 'surg-flap-sec-4',
        title: { fa: 'بخش ۴: کنترل بستن بدون کشش، آموزش و مستندسازی', en: 'Section 4: Passive Closure QC, Discharge Care & Charting' },
        items: [
          {
            id: 'surg-flap-c10',
            text: {
              fa: 'بررسی رنگ طبیعی بافت بدون رنگ‌پریدگی ناشی از کشش (Blanching) و هم‌ترازی دقیق لبه‌های فلپ پیش از ترخیص',
              en: 'Inspect flap margins for healthy pink perfusion without tension blanching and accurate edge adaptation prior to dismissal',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-flap-c11',
            text: {
              fa: 'آموزش پرهیز بیمار از کشیدن لب/گونه برای دیدن محل جراحی، پرهیز از دخانیات و اعلام علائم بازشدن زخم یا عفونت',
              en: 'Counsel patient against pulling lips/cheeks to inspect the flap, smoking/vaping, and return red flags for dehiscence/infection',
            },
            sourceRef: 'hupp-oral-surgery',
          },
          {
            id: 'surg-flap-c12',
            text: {
              fa: 'ثبت هندسه فلپ، سلامت ساختارهای عصبی، نحوه بستن زخم و برنامه ویزیت پیگیری التیام در پرونده',
              en: 'Document flap type, neurovascular status, closure summary, and healing-evaluation appointment in the clinical record',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید رنگ طبیعی مخاط بدون کشش و استقرار تمامی خطوط برش روی استخوان سالم پیش از خروج بیمار.',
        en: 'Verify tension-free pink flap adaptation over sound bone margins prior to patient discharge.',
      },
    ],
    troubleshooting: [
      {
        fa: 'مشاهده رنگ‌پریدگی بافت یا خونریزی زیرفلپی در پایان کار: بررسی فوری توسط جراح واجد صلاحیت جهت اصلاح کشش، هموستاز و جلوگیری از هماتوم یا بازشدن زخم.',
        en: 'Persistent margin blanching or expanding subperiosteal oozing: prompt evaluation by credentialed surgeon to prevent ischemia, hematoma, or dehiscence.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت نوع فلپ، تایید ارزیابی اعصاب مجاور، کاربرد سالین استریل جراحی، تعداد بخیه‌ها و زمان پیگیری التیام.',
        en: 'Chart flap type, adjacent nerve checks, sterile surgical irrigation use, suture details, and healing follow-up schedule.',
      },
    ],
    safetyNotes: [
      {
        fa: 'اجرای جراحی فلپ نیازمند آموزش تخصصی، صلاحیت بالینی و نظارت معتبر است؛ در نزدیکی عصب منتال، لینگوال یا شریان پالاتال بزرگ احتیاط حداکثری و ارجاع تخصصی الزامی است.',
        en: 'Mucoperiosteal flap surgery requires credentialed training and supervision; exercise heightened caution or refer when approaching mental, lingual, or greater palatine vessels.',
      },
    ],
    warnings: [
      {
        fa: 'هرگز خط برش را روی نقص استخوانی فاقد حمایت قرار ندهید و مصرف سیگار را پیش و پس از جراحی به عنوان عامل خطر شدید بازشدن زخم با بیمار در میان بگذارید.',
        en: 'Never leave flap margins unsupported over bony defects, and counsel smokers explicitly regarding elevated dehiscence and ischemia risks.',
      },
    ],
    commonMistakes: [
      {
        fa: 'قاعده باریک‌تر از راس، کشیدن رترکتور روی بافت نرم یا عصب منتال، و بستن فلپ با کشش زیاد روی محل پیوند یا حفره.',
        en: 'Apex-wider-than-base design, soft-tissue/nerve compression with retractors, and closing margins under tension.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'carranza-perio', 'misch-implant', 'aaoms-mronj-2022', 'little-falace', 'cdc-2003', 'cdc-infection', 'local-clinic-protocol-unverified'],
    tags: ['flap', 'mucoperiosteal', 'vascularity', 'mental nerve', 'فلپ جراحی'],
  }),

  // =========================================================================
  // 7. surg-bone-graft
  // =========================================================================
  buildGuide({
    id: 'surg-bone-graft',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-bone-graft',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع مواد پیوند استخوان، ممبرین‌های GBR و نگهداری آسپتیک',
      en: 'Bone Graft Materials & GBR Membranes Educational Reference',
    },
    englishTerminology: 'Autograft, Allograft, Xenograft, Alloplast & Barrier Membranes',
    summary: {
      fa: 'مرجع علمی-متریال درباره طبقه‌بندی پیوندهای استخوانی (اتوگرافت، آلوگرافت FDBA/DFDBA، زنوگرافت و آلوپلاست)، مکانیسم‌های استئوژنز/استئوایندکشن/استئوکانداکشن، نقش ممبرین‌های جذبی و غیرجذبی در بازسازی هدایت‌شده استخوان (GBR)، آماده‌سازی استریل مطابق IFU، شفافیت منشأ ماده و ردیابی کد لات.',
      en: 'Educational material reference detailing bone graft classes (autograft, FDBA/DFDBA allograft, xenograft, synthetic alloplast), osteogenic/osteoinductive/osteoconductive biology, resorbable vs. PTFE GBR membranes, IFU-based sterile hydration, source-disclosure ethics, and lot traceability.',
    },
    description: {
      fa: 'راهنمای آموزشی غیرعملکردی برای شناخت خواص بیولوژیک و محدودیت‌های ذرات پیوند استخوان و ممبرین‌ها، شرایط استریل آماده‌سازی و جلوگیری از آلودگی بزاقی، بدون ارائه دستورالعمل جراحی یا ادعای بازه‌های زمانی ثابت بازسازی برای همه برندها.',
      en: 'Material-focused educational guide detailing biological graft mechanisms, barrier membrane properties, aseptic hydration, contamination prevention, and lot traceability without providing operative surgical recipes or generalized brand timelines.',
    },
    purpose: {
      fa: 'انتخاب آگاهانه و نگهداری استاندارد مواد پیوند استخوان و ممبرین‌ها، حفظ زنجیره استریل و سازگاری IFU، اطمینان از رضایت آگاهانه درباره منشأ بیولوژیک ماده و ثبت دقیق ردیابی محصول.',
      en: 'Support informed material handling, strict aseptic/IFU compliance, transparent biologic-source disclosure, and rigorous lot-number documentation in ridge preservation and GBR.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 25,
    icon: 'Scissors',
    indications: [
      {
        fa: 'آشنایی با کاربرد مواد پیوند استخوان و ممبرین در حفظ ابعاد ریج پس از کشیدن دندان (Socket preservation)، بازسازی نقص‌های استخوانی پیرامون ایمپلنت و بازسازی ریج آلوئولار تحت طرح درمان جراح واجد صلاحیت.',
        en: 'Material readiness for alveolar ridge preservation, peri-implant GBR defects, and ridge augmentation planned by a credentialed clinician.',
      },
    ],
    contraindications: [
      {
        fa: 'بسته‌های بازشده، مرطوب یا منقضی؛ کاربرد در بستر دارای عفونت فعال یا بافت گرانولیشن کنترل‌نشده؛ عدم امکان پوشش و ثبات بدون کشش یا نبود رضایت آگاهانه بیمار نسبت به منشأ ماده پیوندی (انسانی/حیوانی).',
        en: 'Expired, damp, or compromised sterile packaging; placement into active purulent defects; inability to stabilize or protect from oral contamination; or lack of documented informed consent regarding biologic graft origin.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'ظرف استیل/تیتانیوم استریل (Dappen dish) ویژه هیدراتاسیون پیوند، کریر استخوان استریل (Bone syringe/spoon) و پکر ظریف بدون فشار لهینده',
        en: 'Sterile metal dappen dish for graft hydration, sterile bone carrier/syringe, and non-crushing condenser',
      },
      {
        fa: 'قیچی ظریف استریل مخصوص شکل‌دهی ممبرین و در صورت طرح درمان، کیت پین یا تک تثبیت ممبرین',
        en: 'Dedicated sterile trimming scissors for barrier shaping and membrane fixation tacks/pins if planned',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'پودر پیوند استخوان استریل (آلوگرافت معدنی‌شده یا دمینرالیزه، زنوگرافت، آلوپلاست سنتتیک یا استخوان اتوژن جمع‌آوری‌شده)',
        en: 'Sterile bone graft particulate (mineralized/demineralized allograft, xenograft, synthetic alloplast, or harvested autogenous bone)',
      },
      {
        fa: 'ممبرین سدکننده جذبی (کلاژن/پلیمری) یا غیرجذبی (PTFE متراکم یا تقویت‌شده با تیتانیوم)',
        en: 'Resorbable collagen/polymer or non-resorbable (dPTFE/titanium-reinforced) barrier membrane',
      },
      {
        fa: 'نرمال سالین استریل (یا مایع بیولوژیک تمیز تاییدشده طبق دستورالعمل رسمی برند IFU)',
        en: 'Sterile normal saline (or approved hydration medium per brand IFU)',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'بازرسی سلامت بسته دوگانه استریل و تاریخ انقضا پیش از باز کردن، آماده‌سازی ظرف هیدراتاسیون استریل، ساکشن جراحی با محافظت در برابر مکش تصادفی ذرات و تایید دسترس‌پذیری برچسب‌های ردیابی Lot/REF.',
        en: 'Verify double-sterile barrier integrity and expiry before opening, stage sterile hydration bowl, control suction to prevent particulate loss, and prepare patient-chart Lot/REF traceability labels.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-graft-p1',
        text: {
          fa: 'کنترل سلامت بسته‌بندی استریل، تاریخ انقضا و درج کدهای ردیابی (Lot / REF) و بررسی کامل برگه IFU برند',
          en: 'Inspect sterile package integrity, expiration date, Lot/REF traceability labels, and product-specific IFU requirements',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'surg-graft-p2',
        text: {
          fa: 'تایید رضایت آگاهانه مکتوب بیمار شامل آگاهی شفاف از منشأ ماده پیوندی (اتوژن، انسانی، حیوانی یا سنتتیک) و گزینه‌های جایگزین',
          en: 'Verify documented informed consent explicitly disclosing graft origin (autogenous, human allograft, animal xenograft, or synthetic)',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
      {
        id: 'surg-graft-p3',
        text: {
          fa: 'آماده‌سازی ابزار و ظرف استریل هیدراتاسیون و کنترل ساکشن جراحی جهت جلوگیری از مکش تصادفی ذرات یا آلودگی بزاقی',
          en: 'Stage sterile hydration vessel and controlled surgical suction setup to prevent particulate aspiration or salivary contamination',
        },
        sourceRef: 'cdc-infection',
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-graft-s1',
        text: {
          fa: 'هیدراتاسیون دقیق پودر استخوان با سالین استریل (یا محیط تاییدشده) طبق نسبت و زمان خیساندن ذکرشده در IFU محصول',
          en: 'Hydrate particulate graft using sterile saline (or approved medium) strictly per manufacturer IFU volume and soak guidance',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'surg-graft-s2',
        text: {
          fa: 'درک اصل اجتناب از تراکم بیش‌ازحد ذرات (Over-packing) جهت حفظ تخلخل، عبور عروق خونی جدید و فضای استخوان‌سازی',
          en: 'Apply porosity-preservation principles—avoiding over-packing particulates so interparticulate space supports angiogenesis',
        },
        sourceRef: 'misch-implant',
        critical: true,
      },
      {
        id: 'surg-graft-s3',
        text: {
          fa: 'درک نقش ممبرین در جداسازی اپی‌تلیوم، شکل‌دهی با گوشه‌های گرد بدون تماس با شیار لثوی مجاور و ثبات مکانیکی پیش از بستن',
          en: 'Maintain barrier membrane concepts: smooth rounded corners, separation from adjacent periodontal sulci, and mechanical immobility',
        },
        sourceRef: 'carranza-perio',
        critical: true,
      },
      {
        id: 'surg-graft-s4',
        text: {
          fa: 'حفاظت اکید از تماس پیوند و ممبرین با بزاق حین انتقال و ثبت برچسب رسمی منشأ، برند و Lot در پرونده',
          en: 'Maintain strict salivary exclusion throughout material handling and affix official brand/Lot traceability stickers to the chart',
        },
        sourceRef: 'cdc-infection',
      },
    ],
    contentSections: [
      {
        id: 'surg-bone-graft-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی بیولوژیک مواد پیوند استخوان و GBR', en: '1. Overview of Bone Graft Biology & Guided Bone Regeneration' },
        body: {
          fa: 'بازسازی هدایت‌شده استخوان (GBR) بر دو محور استوار است: فراهم کردن داربست یا پتانسیل استخوان‌سازی در نقص آلوئولار، و استقرار یک ممبرین سدکننده برای ممانعت از مهاجرت سریع سلول‌های اپی‌تلیال و فیبروبلاست لثه تا استئوبلاست‌های آهسته‌تر فرصت پر کردن نقص را بیابند. کاربرد بالینی این مواد در عمل‌های جراحی نیازمند آموزش تخصصی، صلاحیت و نظارت معتبر است. (ارزیابی اختصاصی بیمار برای این راهنمای متریال موضوعیت ندارد و در طرح جراحی بیمار بررسی می‌شود.)',
          en: 'Guided bone regeneration (GBR) relies on pairing an osteoconductive/osteoinductive/osteogenic matrix with a barrier membrane that excludes rapidly migrating gingival epithelium and connective-tissue fibroblasts, preserving space for slower osteogenesis. Surgical placement requires credentialed training and supervision. (Patient-specific assessment is not applicable to this material guide.)',
        },
        sourceIds: ['misch-implant', 'carranza-perio'],
      },
      {
        id: 'surg-bone-graft-sec-indications',
        domain: 'indications',
        title: { fa: '۲. طبقه‌بندی منشأ و مکانیسم عمل (اتوگرافت، آلوگرافت، زنوگرافت، آلوپلاست)', en: '2. Graft Classes & Biologic Mechanisms' },
        body: {
          fa: 'اتوگرافت (از خود بیمار) تنها ماده‌ای است که هر سه خاصیت استئوژنز (انتقال سلول‌های استخوان‌ساز زنده)، استئوایندکشن (تحریک سلول‌های مزانشیمی با پروتئین‌هایی مانند BMPها) و استئوکانداکشن (داربست سه‌بعدی برای رشد عروق و استخوان) را دارد. آلوگرافت (انسانی فرآوری‌شده؛ FDBA عمدتاً استئوکانداکتیو و DFDBA دارای پتانسیل اینداکتیو متغیر)، زنوگرافت (منشأ غیرانسانی مانند معدنی گاوی با نرخ جذب بسیار آهسته برای حفظ حجم طولانی‌مدت) و آلوپلاست‌های سنتتیک (بتا-تری‌کلسیم فسفات، هیدروکسی‌آپاتیت یا بایوگلس) هر یک سرعت جایگزینی متفاوتی دارند.',
          en: 'Autogenous bone is uniquely osteogenic (viable osteoblastic cells), osteoinductive (growth factors/BMP signaling), and osteoconductive (3D scaffold). Human allografts (mineralized FDBA providing an osteoconductive scaffold; demineralized DFDBA offering variable osteoinductive potential), xenografts (slow-resorbing deproteinized animal mineral supporting long-term ridge volume), and synthetic alloplasts (beta-TCP, HA, bioactive glass) vary in porosity and turnover rate.',
        },
        sourceIds: ['misch-implant', 'carranza-perio'],
      },
      {
        id: 'surg-bone-graft-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های ممبرین‌ها، بسترهای نامناسب و مخالفت بیمار با منشأ', en: '3. Membrane Limitations, Bed Contraindications & Source Refusal' },
        body: {
          fa: 'ممبرین‌های جذبی کلاژنی در برابر اکسپوز شدن در محیط دهان به سرعت توسط آنزیم‌های باکتریایی و میزبان تخریب می‌شوند، در حالی که ممبرین‌های غیرجذبی PTFE (و تیتانیوم-تقویت‌شده) پایداری فضایی بیشتری دارند اما نیازمند جراحی دوم برای خارج کردن هستند و در صورت آلودگی لبه یا عفونت زیرممبرین باید طبق نظر جراح مدیریت یا خارج شوند. به‌کارگیری ماده پیوندی انسانی یا حیوانی بدون رضایت آگاهانه شفاف بیمار و یا در حضور چرک فعال ممنوع است.',
          en: 'Resorbable collagen membranes degrade rapidly via collagenases if exposed intraorally, whereas non-resorbable dPTFE or titanium-reinforced membranes maintain rigid space yet require planned removal and vigilant infection monitoring. Placing biologic grafts into active purulent defects or without explicit patient consent to human/animal tissue origin is contraindicated.',
        },
        sourceIds: ['misch-implant', 'carranza-perio', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-bone-graft-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. نگهداری، کنترل بسته دوگانه استریل و آماده‌سازی هیدراتاسیون', en: '4. Storage, Double-Sterile Inspection & Hydration Staging' },
        body: {
          fa: 'مواد پیوندی و ممبرین‌ها باید در دمای کنترل‌شده و مطابق شرایط انبارش IFU نگهداری شوند. پیش از باز کردن در اتاق عمل، سلامت فویل/ویال، تاریخ انقضا، نوع و اندازه ذرات، و محیط مایع توصیه‌شده برای هیدراتاسیون (نرمال سالین استریل یا خون اتوژن تمیز طبق IFU) چک می‌شود و ظرف استریل و ساکشن ملایم (یا مکش از پشت گاز مرطوب) در اختیار قرار می‌گیرد.',
          en: 'Store grafts and membranes strictly under manufacturer temperature/humidity specifications. Before opening, inspect outer/inner sterile barriers, expiry date, particle size, and IFU-approved hydration fluid (typically sterile normal saline), while preparing a sterile dish and controlled-suction strategy.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'surg-bone-graft-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. اصول آماده‌سازی آسپتیک ذرات، تخلخل و جداسازی ممبرین', en: '5. Aseptic Hydration, Porosity Preservation & Barrier Concepts' },
        body: {
          fa: 'پس از اطمینان از پاکسازی بستر گیرنده و تامین خونریزی استخوانی توسط جراح، ذرات پیوند بدون خیس‌کردن بیش‌ازحد (که موجب شسته‌شدن ذرات می‌شود) مرطوب شده و به صورت لایه‌ای بدون کوبیدن شدید منتقل می‌گردند تا فضای بین ذرات برای رگ‌زایی باقی بماند. ممبرین نیز با گوشه‌های گرد برش داده می‌شود تا بافت نرم را پاره نکند و از شیار لثوی دندان‌های مجاور فاصله ایمن داشته باشد (معمولاً با فاصله کافی طبق تشخیص جراح از ریشه‌های مجاور برای جلوگیری از ورود باکتری سولکولار به زیر ممبرین).',
          en: 'Once the recipient bed is prepared with healthy osseous bleeding by the credentialed surgeon, particulate graft is conservatively hydrated per IFU (avoiding soupy washout) and adapted gently without crushing interparticulate spaces needed for revascularization. Barrier membranes are trimmed with rounded corners and positioned clear of adjacent periodontal sulci to prevent bacterial wicking under the barrier.',
        },
        sourceIds: ['misch-implant', 'carranza-perio', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-bone-graft-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت ثبات مکانیکی و ردیابی کامل محصول (Lot / UDI)', en: '6. Mechanical Stability QC & Product Traceability' },
        body: {
          fa: 'حفظ فضا و بی‌حرکتی کامل لخته و ذرات پیوند زیر ممبرین (از طریق پین، تک، تطابق دقیق زیرفلپی یا بخیه تثبیت‌کننده طبق طرح جراح) عامل کلیدی موفقیت GBR است، زیرا جابه‌جایی کوچک موجب تشکیل بافت فیبروز به جای استخوان می‌شود. همچنین الصاق برچسب رسمی کد لات، REF و تاریخ انقضای پیوند و ممبرین در پرونده برای ردیابی قانونی و ایمنی الزامی است.',
          en: 'Micromotion disrupts angiogenesis and induces fibrous encapsulation instead of bone formation; therefore, confirmed membrane stability and graft containment prior to passive closure are core quality endpoints. Permanent attachment of manufacturer Lot/REF/UDI labels for both graft and barrier into the patient record is mandatory.',
        },
        sourceIds: ['misch-implant', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-bone-graft-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای شایع در آماده‌سازی و کاربرد پیوند و ممبرین', en: '7. Common Bone-Graft & Membrane Handling Errors' },
        body: {
          fa: 'آلودگی ذرات یا ممبرین با بزاق دهان، کوبیدن بیش‌ازحد پودر استخوان (انسداد مسیر عروق)، قراردادن لبه تیز ممبرین در تماس با زیر مخاط نازک یا داخل شیار لثوی دندان مجاور، باز کردن ویال پیوند پیش از آماده‌شدن بستر و کنترل خونریزی، و برآورد کردن زمان بلوغ استخوان به‌جای پیروی از IFU و ارزیابی رادیوگرافیک از خطاهای رایج محسوب می‌شوند.',
          en: 'Salivary contamination of graft or membrane, over-condensing particulates (blocking vascular ingrowth), leaving sharp membrane corners or contacting adjacent periodontal sulci, opening vials prematurely before bed preparation, and assuming uniform healing timelines rather than verifying brand IFU and radiographic maturation are common errors.',
        },
        sourceIds: ['misch-implant', 'carranza-perio'],
      },
      {
        id: 'surg-bone-graft-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. مدیریت چالش‌های حین آماده‌سازی و اکسپوز شدن ممبرین', en: '8. Troubleshooting Particulate Loss & Membrane Exposure' },
        body: {
          fa: 'در صورت مکش تصادفی ذرات در محیط خونریزی‌دهنده، مکش با نوک مکنده از پشت گاز مرطوب استریل یا تعدیل هیدراتاسیون پودر کمک‌کننده است. پس از عمل، اکسپوز شدن ممبرین، خروج ذرات از محل برش یا علائم چرک و التهاب پیشرونده مستلزم معاینه فوری جراح واجد صلاحیت جهت تصمیم‌گیری درباره مراقبت ضدمیکروبی موضعی یا خروج ممبرین آلوده است.',
          en: 'During placement, prevent particulate suction loss by aspirating gently through damp sterile gauze rather than directly over loose granules. Postoperatively, barrier exposure, granule exfoliation, or purulent exudate requires prompt evaluation by the treating surgeon to determine local antiseptic care vs. barrier removal.',
        },
        sourceIds: ['misch-implant', 'carranza-perio'],
      },
      {
        id: 'surg-bone-graft-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی استریل، شفافیت اخلاقی منشأ بافت و عوارض عفونی', en: '9. Aseptic Safety, Biologic Source Transparency & Infection Vigilance' },
        body: {
          fa: 'مواد آلوگرافت و زنوگرافت از اهداکنندگان انسانی یا منابع حیوانی فرآوری‌شده تهیه می‌شوند؛ برخی بیماران به دلایل فرهنگی، مذهبی یا شخصی ممکن است مصرف یک منشأ خاص را نپذیرند و باید پیش از جراحی رضایت صریح اخذ گردد. هرگونه آلودگی میکروبی ذرات حین کار خطر شکست پیوند و عفونت استخوانی را بالا می‌برد؛ بنابراین زنجیره استریل مطلق و شستشو با سالین استریل (CDC) ضروری است.',
          en: 'Allografts (human donor) and xenografts (bovine/porcine) carry religious, cultural, or personal considerations requiring explicit pre-surgical disclosure and alternative options (such as synthetic alloplasts). Because grafted particulates lack initial vascularity, strict asepsis and sterile saline (CDC) handling are critical to prevent graft sequestration or infection.',
        },
        sourceIds: ['cdc-2003', 'misch-implant', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-bone-graft-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی کامل ردیابی، منشأ و برنامه ارزیابی پیگیری', en: '10. Documenting Traceability, Biologic Source & Re-Evaluation' },
        body: {
          fa: 'ثبت برند دقیق، منشأ ماده (اتوگرافت/آلوگرافت/زنوگرافت/آلوپلاست)، اندازه ذرات یا حجم مصرفی، نوع ممبرین (جذبی یا غیرجذبی و نیاز یا عدم نیاز به خارج‌سازی)، الصاق برچسب‌های Lot/REF و تاریخ انقضا، تایید رضایت آگاهانه منشأ ماده و زمان‌بندی بازبینی بالینی-رادیوگرافیک الزامی است.',
          en: 'Record exact manufacturer, graft origin/type, particulate volume, barrier membrane class (including whether a non-resorbable barrier requires future removal), Lot/REF and expiry stickers, documented source consent, and clinician-scheduled healing/radiographic re-evaluation.',
        },
        sourceIds: ['misch-implant', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-graft-sec-1',
        title: { fa: 'بخش ۱: بازرسی بسته، IFU و رضایت آگاهانه منشأ پیوند', en: 'Section 1: Package Inspection, IFU & Source Consent' },
        items: [
          {
            id: 'surg-graft-c1',
            text: {
              fa: 'بررسی سلامت مهروموم دوگانه استریل، تاریخ انقضا، نوع ماده/ممبرین و مطالعه دستورالعمل رسمی برند (IFU)',
              en: 'Verify double-sterile seal integrity, expiration date, graft/membrane specification, and brand-specific IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'surg-graft-c2',
            text: {
              fa: 'تایید اخذ رضایت آگاهانه بیمار با افشای شفاف منشأ بیولوژیک ماده پیوندی (اتوژن، انسانی، حیوانی یا سنتتیک)',
              en: 'Confirm documented informed consent disclosing exact biologic/synthetic graft origin and alternatives',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            critical: true,
          },
          {
            id: 'surg-graft-c3',
            text: {
              fa: 'تایید شرایط انبارش استاندارد محصول و در دسترس بودن برچسب‌های Lot/REF جهت الصاق در پرونده',
              en: 'Verify controlled storage compliance and stage official Lot/REF traceability labels for chart attachment',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'surg-graft-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی استریل و هیدراتاسیون کنترل‌شده', en: 'Section 2: Sterile Staging & Controlled Hydration' },
        items: [
          {
            id: 'surg-graft-c4',
            text: {
              fa: 'تحویل آسپتیک پودر و ممبرین روی سینی استریل تنها پس از آماده‌شدن کامل بستر و کنترل عفونت توسط جراح',
              en: 'Open and deliver graft/membrane aseptically only after the credentialed surgeon confirms clean, bleeding osseous bed readiness',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-graft-c5',
            text: {
              fa: 'هیدراتاسیون با نرمال سالین استریل (بای‌پس‌شده از یونیت طبق CDC) یا محیط تاییدشده مطابق نسبت و زمان IFU',
              en: 'Hydrate with sterile normal saline (CDC sterile surgical delivery) or approved medium strictly per IFU guidelines',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-graft-c6',
            text: {
              fa: 'تنظیم روش ساکشن محافظه‌کارانه (مانند مکش از پشت گاز مرطوب استریل) جهت پیشگیری از اتلاف ذرات پیوند',
              en: 'Arrange controlled suction protection (e.g., suctioning through damp sterile gauze) to prevent particulate washout',
            },
            sourceRef: 'misch-implant',
          },
        ],
      },
      {
        id: 'surg-graft-sec-3',
        title: { fa: 'بخش ۳: حفظ تخلخل، جلوگیری از آلودگی بزاقی و اصول ممبرین', en: 'Section 3: Porosity, Contamination Exclusion & Barrier Principles' },
        items: [
          {
            id: 'surg-graft-c7',
            text: {
              fa: 'رعایت اصل پرهیز از تراکم کوبنده ذرات برای حفظ تخلخل و امکان رگ‌زایی میان‌ذره‌ای در نقص استخوانی',
              en: 'Maintain uncrushed interparticulate porosity principles—avoiding excessive packing that impedes angiogenesis',
            },
            sourceRef: 'misch-implant',
            critical: true,
          },
          {
            id: 'surg-graft-c8',
            text: {
              fa: 'جداسازی مطلق ذرات و ممبرین از تماس با بزاق دهان یا شیار لثوی دندان‌های مجاور در تمام مراحل آماده‌سازی',
              en: 'Enforce strict salivary exclusion and keep barrier margins clear of adjacent gingival sulci throughout handling',
            },
            sourceRef: 'carranza-perio',
            critical: true,
          },
          {
            id: 'surg-graft-c9',
            text: {
              fa: 'تایید اصول ثبات مکانیکی ممبرین (شکل‌دهی با لبه‌های گرد و بی‌حرکت‌سازی توسط جراح) پیش از بستن بدون کشش',
              en: 'Confirm rounded barrier trimming and mechanical immobility principles prior to tension-free soft-tissue closure',
            },
            sourceRef: 'misch-implant',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-graft-sec-4',
        title: { fa: 'بخش ۴: ردیابی قانونی، آموزش بیمار و مستندسازی', en: 'Section 4: Lot Traceability, Patient Guidance & Charting' },
        items: [
          {
            id: 'surg-graft-c10',
            text: {
              fa: 'ثبت کدهای Lot/REF، برند، منشأ، حجم پودر و نوع ممبرین (شامل لزوم خروج آتی در ممبرین غیرجذبی) در پرونده',
              en: 'Attach Lot/REF stickers and chart manufacturer, graft origin, volume, and barrier type (noting removal plans if non-resorbable)',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'surg-graft-c11',
            text: {
              fa: 'آموزش بیمار درباره طبیعی بودن خروج گاه‌به‌گاه چند دانه سطحی یا ضرورت مراجعه فوری در صورت بازشدن ممبرین و عفونت',
              en: 'Inform patient regarding minor occasional superficial granule shedding vs. urgent red flags (membrane exposure, purulence)',
            },
            sourceRef: 'misch-implant',
          },
          {
            id: 'surg-graft-c12',
            text: {
              fa: 'ثبت برنامه پیگیری بالینی و رادیوگرافیک جهت ارزیابی بلوغ استخوان پیش از مراحل ایمپلنت یا پروتز',
              en: 'Document clinician-scheduled clinical and radiographic follow-up prior to implant or prosthetic phases',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید ثبات مکانیکی ممبرین و عدم آلودگی بزاقی ذرات، و الصاق ۱۰۰٪ برچسب‌های ردیابی Lot/REF در پرونده بیمار.',
        en: 'Confirm barrier immobility, salivary exclusion, and complete Lot/REF sticker archiving in the clinical chart.',
      },
    ],
    troubleshooting: [
      {
        fa: 'اکسپوز شدن زودرس ممبرین یا خروج قابل‌توجه ذرات در پیگیری: ارزیابی فوری توسط جراح جهت کنترل عفونت موضعی، پایش ممبرین جذبی در برابر غیرجذبی و پیشگیری از شکست پیوند.',
        en: 'Early barrier exposure or significant particulate exfoliation at follow-up: prompt surgeon evaluation for local antimicrobial care or barrier management.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت منشأ پیوند، برند، حجم، نوع ممبرین، کدهای Lot/REF، تایید رضایت آگاهانه منشأ و نوبت بازبینی.',
        en: 'Record graft source, brand, volume, membrane class, Lot/REF stickers, source-disclosure consent, and review schedule.',
      },
    ],
    safetyNotes: [
      {
        fa: 'مدت زمان بلوغ پیوند استخوان و شرایط هیدراتاسیون بین محصولات مختلف متفاوت است؛ همیشه از بروشور رسمی (IFU) و ارزیابی بالینی-رادیوگرافیک جراح پیروی کنید.',
        en: 'Graft maturation timelines and hydration protocols vary by product; follow specific manufacturer IFUs and clinician radiographic assessment.',
      },
    ],
    warnings: [
      {
        fa: 'استفاده از مواد پیوندی انسانی یا حیوانی بدون رضایت آگاهانه مکتوب بیمار یا قرارگیری در بستر چرکی فعال ممنوع است.',
        en: 'Never use human or animal-derived graft materials without transparent written informed consent or inside actively purulent sites.',
      },
    ],
    commonMistakes: [
      {
        fa: 'فشرده‌سازی بیش‌ازحد پودر پیوند (کاهش فضای رگ‌زایی)، تماس ممبرین با شیار لثوی مجاور یا ثبت نکردن برچسب‌های Lot/REF در پرونده.',
        en: 'Over-packing graft granules (blocking angiogenesis), overlapping adjacent sulci with membranes, or omitting Lot/REF traceability records.',
      },
    ],
    sourceIds: ['misch-implant', 'carranza-perio', 'cdc-2003', 'cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['bone graft', 'gbr', 'membrane', 'allograft', 'xenograft', 'پیوند استخوان'],
  }),
];
