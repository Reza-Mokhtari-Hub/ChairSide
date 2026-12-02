import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PROSTHODONTICS_GUIDES_PART3: ClinicalGuide[] = [
  // 8. Complete Denture
  buildGuide({
    id: 'prostho-complete-denture',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-complete-denture',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مراحل پروتز کامل متحرک (قالب‌گیری فشار انتخابی، ثبت فکی، امتحان و تحویل)',
      en: 'Complete Denture Clinical Sequence & Maintenance',
    },
    englishTerminology: 'Selective-Pressure Impressions, VDO/CR, Balanced Occlusion & ACP Care',
    summary: {
      fa: 'پروتکل کامل پنج‌مرحله‌ای پروتز کامل متحرک: قالب اولیه، بردرمولدینگ آناتومیک و قالب نهایی فشار انتخابی (مناطق تحمل‌کننده فشار اولیه در برابر مناطق تسکین‌یافته)، انتقال فیس‌بو، تعیین VDO و رابطه مرکزی (CR) با فضای آزاد و تست تکلم، طرح اکلوژن بالانس دوطرفه/لینگوالایزد، ریمونت لابراتواری/کلینیکی، تنظیم زخم فشاری با PIP و مراقبت مبتنی بر راهنمای ACP (۲۰۱۱).',
      en: 'Five-visit complete denture protocol covering anatomical primary/custom-tray border molding, selective-pressure master impressions, facebow transfer, VDO/CR records with closest speaking space, bilateral balanced or lingualized setup, lab/clinical remount, PIP adjustment, and ACP (2011) maintenance guidelines.',
    },
    description: {
      fa: 'توالی گام‌به‌گام بالینی و لابراتواری پروتز کامل متحرک برای دستیابی به گیر محیطی، ثبات اکلوزال، راحتی مخاط و پیگیری طولانی‌مدت بیمار.',
      en: 'Stepwise clinical-laboratory sequence for complete dentures optimizing peripheral seal, balanced stability, mucosal comfort, and long-term care.',
    },
    purpose: {
      fa: 'تامین گیر، ثبات و حمایت بافتی بدون تروما به ریج باقی‌مانده، و پیشگیری از استوماتیت ناشی از دست‌دندان و تحلیل شتاب‌یافته استخوان.',
      en: 'Achieve retention, stability, and stress-bearing support while preventing denture stomatitis and accelerated residual ridge resorption.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: 'Crown',
    indications: [
      {
        fa: 'بی‌دندانی کامل یک یا هر دو فک با مخاط التیام‌یافته و فاقد ضایعه فعال (یا پس از استراحت بافتی و درمان استوماتیت).',
        en: 'Completely edentulous maxillary and/or mandibular arches with healed, healthy mucosa free of active denture stomatitis.',
      },
    ],
    contraindications: [
      {
        fa: 'قالب‌گیری نهایی روی مخاط شدیداً ملتهب، اولسر فعال یا بافت متحرک ادماتوز بدون استراحت بافتی/تیوشوکاندیشنر؛ تحویل بدون پیگیری زخم فشاری.',
        en: 'Taking master impressions over acutely inflamed mucosa, active ulcers, or distorted tissues prior to tissue conditioning/rest.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی میزان تحلیل ریج (به‌ویژه مندیبل)، مخاط فلبی قدامی، تورس‌ها، جریان بزاق/خشکی دهان، هماهنگی عصبی-عضلانی و انتظارات واقعی از ثبات دست‌دندان پایین.',
        en: 'Assess ridge resorption, anterior flabby ridges, tori, xerostomia, neuromuscular control, and realistic expectations for lower denture stability.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'تری‌های بی‌دندانی، کاستوم تری، کاردک موم، بن‌ماری حرارتی با دماسنج، صفحه فاکس (Fox plane)، خط‌کش ویلیس و فیس‌بو',
        en: 'Edentulous stock trays, custom acrylic trays, wax knife, temperature-controlled water bath, Fox occlusal plate, Willis gauge, and facebow',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'آلژینات، کامپاند سبز (Green stick)، واش ZOE یا PVS/پلی‌اتر، ریم موم، ماده ثبت رابطه فکی و خمیر آشکارساز فشار (PIP)',
        en: 'Alginate, green-stick border compound, ZOE or PVS/polyether wash, wax occlusion rims, bite paste, and Pressure Indicating Paste (PIP)',
      },
    ],
    materialRefs: ['mat-alginate', 'mat-pvs'],
    equipmentPreparation: [
      {
        fa: 'تنظیم دمای بن‌ماری برای تمپرکردن کامپاند سبز طبق IFU، کنترل صلبیت بیس‌پلیت ثبت، و آماده‌داشتن براش و خمیر PIP با فرز آکریلی برای جلسه تحویل.',
        en: 'Calibrate water bath for compound tempering per IFU, inspect record-base stability, and stage PIP paste/brush with acrylic burs for delivery.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-cd-p1',
        text: {
          fa: 'معاینه کامل مخاط فک (تورس، ناحیه فلبی، استوماتیت)، استراحت بافتی در صورت التهاب و قالب اولیه بی‌دندانی',
          en: 'Examine edentulous mucosa (flabby ridge, tori, stomatitis), prescribe tissue rest if inflamed, and capture primary impressions',
        },
        materialRef: 'mat-alginate',
        sourceRef: 'zarb-dentures',
        critical: true,
      },
      {
        id: 'prostho-cd-p2',
        text: {
          fa: 'تنظیم کاستوم تری کوتاه‌تر از عمق وستیبول با آزادی تمام فرنوم‌ها و ایجاد سوراخ/اسپیسر تسکین روی ناحیه فلبی یا رافه کام',
          en: 'Relieve custom tray borders short of vestibular reflection with clear frenum notches and relief holes over flabby/torus zones',
        },
        sourceRef: 'zarb-dentures',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-cd-s1',
        text: {
          fa: 'بردرمولدینگ بخش‌به‌بخش (تمپرشده در آب ولرم) در تمام لندمارک‌ها تا هامولار ناچ و فضای رترومایلویوئید و ثبت خط پست‌دام (Vibrating line)',
          en: 'Perform sectional border molding (tempered in water bath) through hamular notches, retromylohyoid fossa & posterior palatal seal',
        },
        sourceRef: 'zarb-dentures',
        critical: true,
      },
      {
        id: 'prostho-cd-s2',
        text: {
          fa: 'قالب‌گیری نهایی فشار انتخابی (بارگذاری روی باکال شلف و کام افقی؛ تسکین روی پاپیلای ثنایایی/تورس) بدون تماس یا فشار روی بافت فلبی',
          en: 'Capture selective-pressure master impression directing load to mandibular buccal shelf & palate while relieving papilla/flabby ridges',
        },
        materialRef: 'mat-pvs',
        sourceRef: 'zarb-dentures',
        critical: true,
      },
      {
        id: 'prostho-cd-s3',
        text: {
          fa: 'تنظیم ریم موم بالا با صفحه فاکس، انتقال فیس‌بو، تعیین VDR/VDO با فضای آزاد و تست تکلم «S» و ثبت غیرفعال رابطه مرکزی (CR)',
          en: 'Align upper wax rim via Fox plane, record facebow, establish VDO with freeway & S-sound speaking space, and register passive CR',
        },
        sourceRef: 'gpt-10-2023',
        critical: true,
      },
      {
        id: 'prostho-cd-s4',
        text: {
          fa: 'امتحان مومی (خط وسط، حمایت لب، تکلم F/V/S، تایید CR)؛ پس از پخت و ریمونت: تنظیم فشار با PIP، اکلوژن بالانس، آموزش مراقبت ACP و نوبت ۲۴ ساعته',
          en: 'Verify wax try-in (midline, F/V/S phonetics, CR); post-processing remount, adjust pressure spots via PIP, teach ACP care & 24h recall',
        },
        sourceRef: 'acp-dentures-2011',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-complete-denture-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: آناتومی ساپورت، بردرمولدینگ و فلسفه فشار انتخابی', en: '1. Overview: Stress-Bearing Anatomy & Selective-Pressure Concept' },
        body: {
          fa: 'موفقیت دست‌دندان کامل بر بهره‌گیری از مناطق تحمل‌کننده فشار اولیه (باکال شلف در فک پایین، شیب افقی کام سخت و کرست ریج سالم در فک بالا) و تسکین مناطق آسیب‌پذیر (پاپیلای ثنایایی، رافه میانی کام، تورس، لبه تیز مایلوهیوئید و سوراخ چانه‌ای) استوار است (Zarb). همچنین بردرمولدینگ صحیح در لندمارک‌های محیطی تا ناچ هامولار و فوسای رترومایلویوئید سیل محیطی را می‌سازد.',
          en: 'Complete denture stability relies on selective-pressure impression design: loading primary stress-bearing zones (mandibular buccal shelf, maxillary horizontal palate/ridge crest) while relieving fragile zones (incisive papilla, midpalatal raphe, tori, sharp mylohyoid ridges, mental foramen) (Zarb). Precise border molding through hamular notches and retromylohyoid fossae establishes the peripheral seal.',
        },
        clinicalNote: {
          fa: 'علاوه بر خط لرزان (Vibrating line) برای مهروموم کامی خلفی، در امتحان مومی باید تماس تکلمی حروف F/V (لبه دندان بالا با مرز خشک-مرطوب لب پایین) و S (حفظ فضای تکلمی بدون برخورد دندان‌ها) تایید شود.',
          en: 'Verify both the posterior palatal seal along the vibrating line and functional phonetics at wax try-in (F/V contacting wet-dry lower lip line; S maintaining closest speaking space without tooth clatter).',
        },
        sourceIds: ['zarb-dentures', 'gpt-10-2023'],
      },
      {
        id: 'prostho-complete-denture-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب طرح اکلوژن متحرک', en: '2. Indications & Occlusal Scheme Selection' },
        body: {
          fa: 'پروتز کامل برای بیماران بی‌دندان کامل در یک یا هر دو فک کاربرد دارد؛ برخلاف دندان‌های طبیعی، برای ثبات بیس دست‌دندان از اکلوژن بالانس دوطرفه (تماس همزمان سمت کار و غیرکار در حرکات جانبی) یا اکلوژن لینگوالایزد و در ریج‌های به شدت تحلیل‌رفته/ناهماهنگ از دندان‌های مونوپلن (تخت) استفاده می‌شود.',
          en: 'Indicated for edentulous arches; unlike natural dentitions, complete dentures employ bilateral balanced occlusion (simultaneous working and balancing contacts) or lingualized occlusion—or monoplane schemes for severely resorbed or uncoordinated jaws—to prevent denture tipping.',
        },
        bullets: [
          {
            fa: 'در بیماران بی‌دندان فک پایین با تحلیل شدید ریج، ارزیابی امکان پروتز متکی بر دو ایمپلنت (Overdenture) با رضایت بیمار به عنوان استاندارد مراقبت مدرن مطرح می‌شود.',
            en: 'For severely resorbed mandibles, inform patients of two-implant mandibular overdenture options where clinically appropriate.',
          },
        ],
        sourceIds: ['zarb-dentures', 'gpt-10-2023'],
      },
      {
        id: 'prostho-complete-denture-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌های قالب‌گیری فوری و محدودیت‌های بافتی', en: '3. Contraindications & Active Mucosal Inflammation' },
        body: {
          fa: 'قالب‌گیری نهایی روی مخاط ملتهب ناشی از دست‌دندان قدیمی کهنه (Denture stomatitis) یا هایپرپلازی اپولیس بدون قطع موقت استفاده شبانه، تیشوکاندیشنر و درمان قارچی/بهداشتی، باعث ساخت پروتز روی بافت متورم و لقی سریع آن پس از کاهش التهاب می‌شود.',
          en: 'Taking master impressions over active denture stomatitis or traumatized mucosa without tissue rest, hygiene correction, or soft tissue conditioning reproduces swollen contours that become loose once inflammation subsides.',
        },
        bullets: [
          {
            fa: 'در صورت وجود فلبی ریج قدامی متحرک، نبود سوراخ تسکین یا ماده کم‌ویسکوزیته بدون فشار، باعث جابه‌جایی بافت و بیس ناپایدار می‌شود.',
            en: 'Unrelieved custom trays over movable flabby ridges displace tissue, causing continuous rebound and unstable occlusion.',
          },
        ],
        sourceIds: ['zarb-dentures', 'acp-dentures-2011'],
      },
      {
        id: 'prostho-complete-denture-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی آناتومی فک، بزاق و وضعیت تغذیه/عصبی-عضلانی', en: '4. Ridge Anatomy, Saliva & Neuromuscular Assessment' },
        body: {
          fa: 'بررسی فرم قوس، عمق وستیبول، تورس کامی/مندیبولار، موقعیت فرنوم‌ها و کفایت بزاق برای چسبندگی فیزیکی فیلم نازک بزاقی ضروری است؛ همچنین باید توضیح داد دست‌دندان پایین سطح تماس بسیار کوچکتری نسبت به کام بالا دارد.',
          en: 'Examine arch form, vestibular depth, palatal/mandibular tori, frenum attachments, and salivary viscosity needed for physical interfacial surface tension, setting realistic expectations for lower denture retention.',
        },
        bullets: [
          {
            fa: 'خشکی شدید دهان (داروها یا رادیوتراپی) سایش مخاطی و کاهش شدید گیر را به همراه دارد و نیازمند مرطوب‌کننده‌های دهانی و پالیش کامل بیس است.',
            en: 'Severe xerostomia compromises retention and raises mucosal soreness risk, requiring saliva substitutes and meticulous polish.',
          },
        ],
        sourceIds: ['zarb-dentures', 'acp-dentures-2011'],
      },
      {
        id: 'prostho-complete-denture-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی بن‌ماری، صفحه فاکس، فیس‌بو و ریمونت آرتیکولاتور', en: '5. Water Bath, Fox Plane, Facebow & Remount Readiness' },
        body: {
          fa: 'تمپرکردن کامپاند سبز در حمام آب با دمای کنترل‌شده، آماده‌سازی صفحه فاکس (موازات خط بین‌پاپیلاری و خط کمپر-آلاتراگوس) و فیس‌بو برای مانت صحیح روی آرتیکولاتور نیمه‌تنظیم‌پذیر و آماده کردن ریمونت گچی پس از پخت آکریل برای تصحیح خطای پلیمریزاسیون کلیدی است.',
          en: 'Prepare a controlled water bath for compound tempering, Fox plane (aligning interpupillary and Camper ala-tragus lines), facebow for semi-adjustable mounting, and laboratory remount setup to correct acrylic processing dimensional shifts.',
        },
        bullets: [
          {
            fa: 'در جلسه تحویل، خمیر آشکارساز فشار (PIP) یکسان و کاغذ کاربنی دوطرفه همراه موم ثبت کلینیکی ریمونت آماده باشند.',
            en: 'Stage PIP paste, brush, and bilateral articulating paper/remount wax at delivery.',
          },
        ],
        sourceIds: ['zarb-dentures', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-complete-denture-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی پنج‌مرحله‌ای از قالب تا ریمونت و تحویل', en: '6. Five-Visit Clinical Sequence & Processing Remount' },
        body: {
          fa: 'مراحل شامل ۱) قالب اولیه و ساخت کاستوم تری تسکین‌یافته، ۲) بردرمولدینگ بخش‌به‌بخش + قالب نهایی فشار انتخابی و بوکسینگ دقیق، ۳) تنظیم ریم موم، فیس‌بو، VDO (با فضای آزاد و تست S) و CR غیرفعال، ۴) امتحان مومی زیبایی/تکلم/CR، و ۵) تحویل پس از ریمونت لابراتواری/کلینیکی، تست PIP در سطوح بافتی و پیگیری ۲۴–۴۸ ساعته است.',
          en: 'Sequence covers (1) primary impressions & relieved custom trays, (2) sectional border molding & selective-pressure wash impressions, (3) rim alignment, facebow, VDO (freeway + S-sound check) & passive CR record, (4) esthetic/phonetic/CR wax try-in, and (5) post-processing remount equilibration, PIP internal/border pressure relief, and 24–48h follow-up.',
        },
        bullets: [
          {
            fa: 'چسباندن دندان‌ها به ریم موم بدون لغزش بیس‌پلیت روی مخاط (تست فشار دوطرفه انگشتی در CR) شرط دقت رابطه فکی است.',
            en: 'Stabilize record bases passively without mucosal shift during CR recording.',
          },
        ],
        sourceIds: ['zarb-dentures', 'gpt-10-2023', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-complete-denture-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای کنترل کیفیت سیل، VDO، تکلم و PIP', en: '7. Retention, VDO, Phonetics & PIP Quality Control' },
        body: {
          fa: 'دست‌دندان باید با مقاومت خوب در کشش عمودی وبدون افتادن هنگام بازشدن متوسط دهان و لبخند پایدار باشد؛ خطوط PIP باید الگوی یکنواخت نشان دهند (نبود لکه سفید تراش‌خورده فشار نقطه‌ای)، اکلوژن مرکزی همزمان دوطرفه باشد و فضای آزاد تکلمی حفظ شود.',
          en: 'Verify peripheral seal retention during moderate function, uniform brushed PIP streaks free of high-pressure burn-through spots, bilateral simultaneous centric contacts, and clear F/V/S phonetics.',
        },
        bullets: [
          {
            fa: 'حذف نواحی تیز آکریل در شیار فرنوم‌ها و پالیش کامل بخش بیرونی اصلاح‌شده پیش از تحویل به بیمار.',
            en: 'Smooth and polish every adjusted acrylic border before patient dismissal.',
          },
        ],
        sourceIds: ['zarb-dentures', 'acp-dentures-2011'],
      },
      {
        id: 'prostho-complete-denture-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع پروتز کامل', en: '8. Common Complete Denture Errors' },
        body: {
          fa: 'تعیین VDO بیش‌ازحد بلند (برخورد دندان‌ها حین تکلم، درد عضلانی و تحلیل سریع استخوان) یا بیش‌ازحد کوتاه، لغزش بیس هنگام ثبت CR، نادیده‌گرفتن ریمونت لابراتواری بعد از پخت و اصلاح نکردن اکلوژن بالانس قبل از جستجوی زخم مخاطی خطاهای رایج‌اند.',
          en: 'Excessive VDO (tooth clatter, muscle fatigue, rapid bone resorption) or insufficient VDO, record-base shifting during CR registration, skipping post-processing remount equilibration, and grinding sore-spot flanges before fixing occlusal slides are classic errors.',
        },
        bullets: [
          {
            fa: 'بسیاری از زخم‌های یک‌طرفه ریج در حقیقت ناشی از تماس زودرس اکلوزال در سمت مقابل است که پروتز را می‌لغزاند، نه بلندی لبه.',
            en: 'Many unilateral ridge sore spots stem from premature occlusal contacts tipping the base rather than overextended flanges.',
          },
        ],
        sourceIds: ['zarb-dentures'],
      },
      {
        id: 'prostho-complete-denture-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی لقی، زخم فشاری، عق زدن و خطای CR در امتحان مومی', en: '9. Troubleshooting Sore Spots, Looseness, Gagging & Try-In Mismatch' },
        body: {
          fa: 'اگر در جلسه امتحان مومی خط وسط یا CR انحراف داشت، هرگز به تصحیح جزئی دندان روی آرتیکولاتور بسنده نکنید—ثبت بایت جدید و امتحان مجدد انجام دهید؛ در تحویل، ابتدا نقاط فشار داخلی را با PIP و سپس تداخلات اکلوژن را با کاغذ کاربنی اصلاح کنید.',
          en: 'If CR or midline mismatches at wax try-in, retake a new CR record and perform a second try-in rather than proceeding to processing; post-delivery, relieve focal PIP burn-through spots first and verify balanced occlusion.',
        },
        bullets: [
          {
            fa: 'ریفلاکس/عق‌زدن تازه پس از تحویل اغلب به علت بلندی لبه خلفی از خط لرزان، ضخامت زیاد کام خلفی یا VDO بیش‌ازحد است.',
            en: 'New post-delivery gagging typically signals overextension past the vibrating line, thick posterior palate, or excessive VDO.',
          },
        ],
        sourceIds: ['zarb-dentures'],
      },
      {
        id: 'prostho-complete-denture-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی حرارتی کامپاند و دستورالعمل مراقبتی ACP (۲۰۱۱)', en: '10. Thermal Compound Safety & ACP (2011) Maintenance Guidelines' },
        body: {
          fa: 'کامپاند سبز داغ‌شده با شعله پیش از دهان حتماً در بن‌ماری تمپر شود تا سوختگی مخاط ندهد؛ و طبق راهنمای شواهدبنیان ACP (Felton 2011)، بیمار باید شب‌ها دست‌دندان را خارج کند، روزانه با برس نرم و شوینده غیرساینده بشوید و خیساندن شیمیایی مناسب (هرگز آب جوش یا سفیدکننده خورنده) و معاینه سالانه دهان و بافت را انجام دهد.',
          en: 'Always temper flame-heated green-stick compound in a warm water bath to avoid mucosal burns; per ACP guidelines (Felton 2011), instruct patients against 24-hour wear (remove overnight), enforce daily non-abrasive brushing plus chemical soaking (never boiling water), warn against zinc adhesives, and schedule annual clinical exams.',
        },
        bullets: [
          {
            fa: 'استفاده روبه‌افزایش از چسب دست‌دندان یا چسب‌های حاوی روی (Zinc) ممنوع/هشدار است و نشانه نیاز فوری به ریلاین یا ساخت مجدد است (ACP 2011).',
            en: 'Escalating denture adhesive use signals poor fit requiring professional evaluation; avoid zinc-containing adhesives (ACP 2011).',
          },
        ],
        sourceIds: ['acp-dentures-2011', 'zarb-dentures'],
      },
      {
        id: 'prostho-complete-denture-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی VDO/CR، قالب دندان، تحویل و نوبت کنترل', en: '11. Documenting VDO/CR, Tooth Mold, Delivery & Recalls' },
        body: {
          fa: 'ثبت اندازه‌گیری VDR/VDO، نوع اکلوژن و قالب/شید دندان‌ها، تاییدیه بیمار در امتحان مومی، یافته‌های PIP/اکلوژن در تحویل، ارائه آموزش مکتوب مراقبت ACP و نوبت کنترل ۲۴ ساعته و سالانه ضروری است.',
          en: 'Record VDR/VDO values, occlusal scheme, tooth mold/shade, patient wax try-in approval, delivery PIP/occlusal adjustments, written ACP hygiene/nocturnal-removal instructions, and 24h + annual follow-up.',
        },
        bullets: [
          {
            fa: 'ثبت نواحی تسکین‌یافته و توصیه مصرف آب روی دست‌دندان قبل از هر نوبت بازبینی برای دیدن نقاط زخم بدون آسیب مضاعف.',
            en: 'Advise patient to wear denture cleanly for hours prior to sore-spot adjustment visits so exact irritation spots are visible.',
          },
        ],
        sourceIds: ['acp-dentures-2011', 'zarb-dentures'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-cd-sec-1',
        title: { fa: 'بخش ۱: ارزیابی مخاط و قالب‌گیری فشار انتخابی', en: 'Section 1: Mucosa Screen & Selective-Pressure Impressions' },
        items: [
          {
            id: 'prostho-cd-c1',
            text: {
              fa: 'معاینه سلامت مخاط؛ در صورت استوماتیت/هایپرپلازی، استراحت بافتی و تیشوکاندیشنر پیش از قالب نهایی الزامی است',
              en: 'Screen mucosal health; enforce tissue rest and tissue conditioning before master impressions if stomatitis exists',
            },
            sourceRef: 'zarb-dentures',
            critical: true,
          },
          {
            id: 'prostho-cd-c2',
            text: {
              fa: 'قالب اولیه آلژیناتی پوشاننده حدود آناتومیک و ساخت کاستوم تری با تسکین انتخابی ناحیه فلبی، تورس و پاپیل انسیزیو',
              en: 'Capture anatomical alginate primary cast and adjust custom tray with selective relief over flabby ridges/tori',
            },
            materialRef: 'mat-alginate',
            sourceRef: 'zarb-dentures',
            critical: true,
          },
          {
            id: 'prostho-cd-c3',
            text: {
              fa: 'بردرمولدینگ تمپرشده در بن‌ماری تا هامولار/رترومایلویوئید و قالب نهایی واش فشار انتخابی + تعیین خط پست‌دام',
              en: 'Border-mold tempered compound through hamular/retromylohyoid landmarks, capture selective-pressure wash & palatal seal',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'zarb-dentures',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cd-sec-2',
        title: { fa: 'بخش ۲: ثبت فیس‌بو و روابط فکی (VDO و CR)', en: 'Section 2: Facebow Transfer & Maxillomandibular Records' },
        items: [
          {
            id: 'prostho-cd-c4',
            text: {
              fa: 'کانتور ریم موم فک بالا برای حمایت لب، موازی‌سازی با صفحه فاکس و انتقال فیس‌بو به آرتیکولاتور نیمه‌تنظیم‌پذیر',
              en: 'Contour maxillary wax rim for lip support, align with Fox occlusal plane, and transfer facebow record',
            },
            sourceRef: 'zarb-dentures',
          },
          {
            id: 'prostho-cd-c5',
            text: {
              fa: 'تعیین VDO بر اساس چند شاخص همزمان (VDR منهای فضای آزاد ۲–۴ میلی‌متری، نسبت صورت و تست تکلم «S»)',
              en: 'Establish VDO via multiple indicators (VDR minus freeway space, facial harmony, and closest speaking space S)',
            },
            sourceRef: 'gpt-10-2023',
            critical: true,
          },
          {
            id: 'prostho-cd-c6',
            text: {
              fa: 'ثبت غیرفعال رابطه مرکزی (CR) بدون لغزش بیس‌پلیت روی مخاط و انتقال دقیق خطوط لبخند، خط وسط و کانین',
              en: 'Record passive Centric Relation without record-base skidding and scribe midline, high lip line, and canine lines',
            },
            sourceRef: 'gpt-10-2023',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cd-sec-3',
        title: { fa: 'بخش ۳: امتحان مومی و ریمونت تصحیح اکلوژن', en: 'Section 3: Wax Try-In & Post-Processing Remount' },
        items: [
          {
            id: 'prostho-cd-c7',
            text: {
              fa: 'امتحان مومی: ارزیابی تکلم F/V/S، زیبایی لبخند، ثبات غیرفشاری CR و اخذ تایید کتبی بیمار پیش از پخت آکریل',
              en: 'At wax try-in verify F/V/S phonetics, esthetics, and reproducible CR; obtain patient sign-off before curing',
            },
            sourceRef: 'zarb-dentures',
            critical: true,
          },
          {
            id: 'prostho-cd-c8',
            text: {
              fa: 'انجام ریمونت لابراتواری/کلینیکی پس از پخت آکریل برای اصلاح خطای ابعادی پخت و برقراری اکلوژن بالانس دوطرفه/لینگوالایزد',
              en: 'Perform post-cure remount equilibration to correct processing distortion into bilateral balanced or lingualized occlusion',
            },
            sourceRef: 'zarb-dentures',
            critical: true,
          },
          {
            id: 'prostho-cd-c9',
            text: {
              fa: 'بررسی سطح بافتی با خمیر آشکارساز فشار (PIP) و برداشتن نقاط سوختگی (پیش از کوتاه‌کردن بی‌دلیل لبه‌ها)',
              en: 'Disclose intaglio high spots with PIP and relieve acrylic burn-through areas prior to over-shortening flanges',
            },
            sourceRef: 'zarb-dentures',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-cd-sec-4',
        title: { fa: 'بخش ۴: آموزش مراقبت ACP (۲۰۱۱) و پیگیری', en: 'Section 4: ACP (2011) Maintenance Education & Recall' },
        items: [
          {
            id: 'prostho-cd-c10',
            text: {
              fa: 'آموزش پروتکل ACP: خروج شبانه مداوم پروتز (پیشگیری از استوماتیت)، شستشو با برس نرم و پاک‌کننده غیرساینده',
              en: 'Educate per ACP 2011: mandatory overnight removal, daily soft-brush cleaning with non-abrasive cleanser',
            },
            sourceRef: 'acp-dentures-2011',
            critical: true,
          },
          {
            id: 'prostho-cd-c11',
            text: {
              fa: 'منع استفاده از آب جوش، خمیردندان‌های ساینده و هشدار علیه مصرف بلندمدت چسب حاوی روی (خطر نوروپاتی)',
              en: 'Prohibit boiling water, abrasive toothpastes, and chronic zinc-containing denture adhesives (ACP 2011)',
            },
            sourceRef: 'acp-dentures-2011',
            critical: true,
          },
          {
            id: 'prostho-cd-c12',
            text: {
              fa: 'ثبت VDR/VDO، طرح اکلوژن، شید/قالب دندان و تنظیم قرار پیگیری ۲۴–۴۸ ساعته برای زخم فشاری و معاینه سالانه',
              en: 'Document VDR/VDO, tooth mold/shade, occlusal scheme, and schedule 24–48h sore-spot check plus annual recall',
            },
            sourceRef: 'acp-dentures-2011',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'سیل محیطی پایدار و آزاد بودن فرنوم‌ها، نگهداری فضای آزاد تکلمی (S)، نبود نقاط فشار سوختگی در PIP و اکلوژن بالانس دوطرفه.',
        en: 'Retentive peripheral seal with free frena, preserved closest speaking space, uniform PIP marks, and balanced occlusion.',
      },
    ],
    safetyNotes: [
      {
        fa: 'کامپاند سبز را پیش از تماس با دهان در آب ولرم تمپر کنید؛ از تحویل با استفاده ۲۴ ساعته مداوم یا چسب حاوی روی پرهیز دهید (ACP 2011).',
        en: 'Temper green-stick compound in water bath before oral insertion; counsel against 24-hour wear and zinc adhesives (ACP 2011).',
      },
    ],
    warnings: [
      {
        fa: 'تصحیح نکردن خطای اکلوژن و بالا بودن VDO عامل زخم‌های شدید مخاط و تحلیل شتاب‌یافته استخوان فک است.',
        en: 'Unresolved occlusal prematurities and excessive VDO cause mucosal ulceration and accelerated ridge resorption.',
      },
    ],
    commonMistakes: [
      {
        fa: 'قالب‌گیری روی بافت ملتهب، ثبت CR با لغزش بیس‌پلیت، و تراش لبه پیش از چک تماس زودرس اکلوزالی.',
        en: 'Impressions over stomatitis, shifting record bases during CR, and trimming borders before checking occlusal slides.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در عدم تطابق CR حین امتحان مومی بایت جدید بگیرید؛ در تحویل، نقاط فشار PIP را با فرز آکریل برطرف و لبه را کاملاً پالیش کنید.',
        en: 'Repeat CR and try-in whenever wax try-in mismatches; adjust PIP pressure spots and repolish acrylic cleanly at delivery.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت VDR/VDO، طرح اکلوژن، شید/شکل دندان، آموزش مکتوب ACP و نوبت پیگیری ۲۴ ساعته و سالانه.',
        en: 'Document VDR/VDO, occlusal scheme, tooth mold/shade, ACP home-care guidance, and 24h/annual recall.',
      },
    ],
    sourceIds: ['zarb-dentures', 'acp-dentures-2011', 'gpt-10-2023', 'phillips-materials', 'manufacturer-ifu-unverified'],
    tags: ['complete denture', 'selective pressure', 'vdo', 'cr', 'pip', 'acp', 'دست دندان'],
  }),

  // 9. Partial Denture (RPD)
  buildGuide({
    id: 'prostho-partial-denture',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-partial-denture',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پروتز پارسیل متحرک (طبقه‌بندی کندی، سورویینگ و آماده‌سازی دهان / RPD)',
      en: 'Removable Partial Denture (RPD) Design & Delivery',
    },
    englishTerminology: 'Kennedy Classification, Surveying, Guide Planes, Rest Seats & RPI/Clasps',
    summary: {
      fa: 'پروتکل علمی RPD مبتنی بر مک‌کراکن (McCracken): طبقه‌بندی کندی (Class I–IV و قوانین اپیل‌گیت)، تحلیل مدل روی سورویور برای مسیر نشست و خط معاینه، طراحی اجزا (کانکتور اصلی صلب، کانکتور فرعی، حفره رست قاشقی با زاویه < ۹۰ درجه درون مینا، سطوح راهنمای موازی، ریتینر مستقیم اکرز در برابر سیستم رهاکننده استرس RPI در کلاس I/II، ریتینر غیرمستقیم عمود بر خط فولکروم)، قالب اصلاح‌شده (Altered cast)، تحویل فیزیولوژیک فریم و مراقبت از فریم فلزی.',
      en: 'McCracken-based RPD workflow covering Kennedy Classification (I–IV + Applegate rules), surveyor path of insertion, component selection (rigid major/minor connectors, <90° spoon-shaped intra-enamel rest seats, parallel guide planes, circumferential vs. RPI stress-releasing clasps for distal extensions, indirect retainers perpendicular to fulcrum line), altered-cast concepts, framework try-in, and alloy-safe care.',
    },
    description: {
      fa: 'طراحی بیومکانیک RPD با حمایت دندانی و دندانی-بافتی، آماده‌سازی دهانی پیش از قالب نهایی، امتحان فریم فلزی و آموزش صحیح نشست و نگهداری.',
      en: 'Biomechanics of tooth- and tooth-tissue-supported RPDs, abutment mouth preparation, master impression, metal framework try-in, and insertion care.',
    },
    purpose: {
      fa: 'انتقال نیروهای جونده در محور طولی دندان‌های پایه بدون اعمال گشتاور مخرب در انتهای آزاد، ضمن حفظ بافت لثه و سلامت پریودنتال.',
      en: 'Direct functional loads axially down abutment teeth while controlling distal-extension torque and protecting gingival margins.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: 'Crown',
    indications: [
      {
        fa: 'بی‌دندانی پارسیل کلاس I تا IV کندی (با یا بدون مودیفیکیشن) با دندان‌های پایه دارای حمایت استخوانی، ریشه سالم و کنترل بهداشت دهان.',
        en: 'Kennedy Class I–IV partial edentulism with periodontally stable abutment teeth and reliable patient plaque control.',
      },
    ],
    contraindications: [
      {
        fa: 'شروع قالب نهایی RPD پیش از اتمام درمان پوسیدگی، اندو، جرم‌گیری/پریودنتال یا بدون طراحی سوروی‌شده مدل؛ عدم رعایت فاصله از حاشیه لثه در کانکتور اصلی.',
        en: 'Taking master impressions before completing restorative, endodontic, and periodontal therapy or without surveyed mouth-prep design.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی بهداشت و انگیزه بیمار (ریسک بالای پوسیدگی ریشه و ژنژیویت زیر کلاسپ/پلیت)، عمق کف دهان برای لینگوال بار در برابر پلیت، وضعیت ریج انتهای آزاد و مهارت دست برای خارج کردن پروتز.',
        en: 'Assess plaque control and caries risk, lingual sulcus depth (bar vs. plate major connector), distal-extension ridge resilience, and manual dexterity.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'سورویور لابراتواری کنار یونیت، فرزهای استوانه‌ای (سطوح راهنما) و روند/گلابی (رست اکلوزال)، آینه معاینه، پروب UNC-15 و فرز پرداخت فلز/پلیش',
        en: 'Dental surveyor with surveyed design cast, cylindrical & round diamond burs for guide planes/rest seats, UNC-15 probe, and metal finishing tools',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-unc15'],
    materials: [
      {
        fa: 'الاستومر دقیق یا آلژینات در کاستوم تری (و واش ZOE/PVS برای تکنیک Altered cast در کلاس I/II)، وارنیش فلوراید موضعی، و خمیر آشکارساز برای فریم فلزی',
        en: 'Precision elastomer or alginate in custom tray (plus altered-cast wash for Class I/II), topical fluoride varnish, and disclosing medium',
      },
    ],
    materialRefs: ['mat-pvs', 'mat-alginate', 'mat-fluoride-varnish'],
    equipmentPreparation: [
      {
        fa: 'همراه‌داشتن مدل تشخیصی سوروی‌شده و نقشه رنگی اجزای RPD (رست‌ها، سطوح راهنما، آندرکات ریتنشن و خط فولکروم) در تمام مراحل آماده‌سازی دهان.',
        en: 'Keep the surveyed diagnostic cast with color-coded RPD design (rests, guide planes, retentive tips, fulcrum line) chairside during mouth prep.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-rpd-p1',
        text: {
          fa: 'طبقه‌بندی کندی و تحلیل مدل روی سورویور (مسیر نشست، سطوح راهنما، آندرکات گیر، تداخلات و زیبایی) و تکمیل درمان‌های اولیه پایه‌ها',
          en: 'Classify Kennedy arch, survey diagnostic cast (guide planes, undercuts, interferences, esthetics), and finish caries/perio prep',
        },
        sourceRef: 'mccracken-rpd',
        critical: true,
      },
      {
        id: 'prostho-rpd-p2',
        text: {
          fa: 'اصلاح پلن اکلوزال (Enameloplasty دندان‌های اکسترودشده) پیش از تراش رست و قالب نهایی',
          en: 'Re-contour extruded cusps and uneven occlusal planes before rest-seat prep and master impression',
        },
        sourceRef: 'mccracken-rpd',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-rpd-s1',
        text: {
          fa: 'تراش سطوح راهنمای موازی (Guide planes) روی وجوه مجاور ناحیه بی‌دندانی در ضخامت مینا هم‌راستا با مسیر نشست',
          en: 'Prepare parallel proximal guide planes strictly within enamel along surveyed path of insertion',
        },
        sourceRef: 'mccracken-rpd',
        critical: true,
      },
      {
        id: 'prostho-rpd-s2',
        text: {
          fa: 'تراش حفره‌های رست اکلوزال (شکل قاشقی مثلثی گرد، زاویه کف < ۹۰ درجه با کانکتور فرعی، کاملاً داخل مینا/ترمیم) و رست سنگولوم/انسیزال و جایگاه ریتینر غیرمستقیم',
          en: 'Cut spoon-shaped occlusal rest seats (<90° floor inclination inside enamel/sound restoration), cingulum rests, and indirect retainer seats',
        },
        sourceRef: 'mccracken-rpd',
        critical: true,
      },
      {
        id: 'prostho-rpd-s3',
        text: {
          fa: 'پالیش تمام مینای تراش‌خورده و کاربرد وارنیش فلوراید، سپس گرفتن قالب نهایی دقیق در کاستوم تری بدون تداخل',
          en: 'Smooth polished enamel surfaces, apply topical fluoride, and take master impression cleanly',
        },
        materialRef: 'mat-fluoride-varnish',
        sourceRef: 'mccracken-rpd',
      },
      {
        id: 'prostho-rpd-s4',
        text: {
          fa: 'امتحان فریم فلزی (Physiologic relief سطوح راهنما و کانکتور فرعی)، چک اکلوژن روی رست‌ها، اصلاح نهایی بیس (یا Altered cast در انتهای آزاد) و آموزش نشست دستی',
          en: 'Try in metal framework with disclosing medium (physiologic relief), check occlusion over rests, finish delivery, and teach manual seating',
        },
        sourceRef: 'mccracken-rpd',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-partial-denture-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: طبقه‌بندی کندی، حمایت، ثبات، گیر و سورویینگ', en: '1. Overview: Kennedy Classification, Support/Retention/Stability & Surveying' },
        body: {
          fa: 'طراحی موفق پروتز پارسیل متحرک مبتنی بر تفکیک نوع حمایت (کلاس III متکی بر دندان در برابر کلاس I/II انتهای آزاد دندانی-بافتی) و تحلیل مدل تشخیصی روی سورویور است (McCracken 13th Ed.). رست‌ها حمایت عمودی می‌دهند، سطوح راهنما و کانکتورهای صلب ثبات جانبی می‌سازند و نوک انعطاف‌پذیر بازوی ریتینر در آندرکات زیر خط معاینه گیر را تامین می‌کند.',
          en: 'Effective RPD design distinguishes tooth-supported arches (Kennedy Class III) from distal-extension tooth-tissue-supported arches (Class I/II) via surveyor cast analysis (McCracken 13th Ed.). Rests provide vertical support, rigid minor connectors/guide planes give horizontal stability, and flexible clasp tips engage infrabulge/suprabulge undercuts for retention.',
        },
        clinicalNote: {
          fa: 'در بی‌دندانی انتهای آزاد (کلاس I و II)، هنگام فشار جویدن روی سدل انتهایی پروتز حول محور خط فولکروم چرخش می‌یابد؛ بنابراین سیستم رهاکننده استرس (مانند RPI: رست مزیال، صفحه راهنمای دیستال و بازوی I-bar) به همراه ریتینر غیرمستقیم عمود بر خط فولکروم برای جلوگیری از حرکت الاکلنگی و گشتاور دیستالی بر پایه ضروری است.',
          en: 'In Kennedy Class I/II distal extensions, tissue compression rotates the prosthesis around the fulcrum line—requiring stress-releasing designs (e.g., RPI: mesial rest, distal proximal plate, I-bar) paired with indirect retainers perpendicular to the fulcrum line.',
        },
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها، انتخاب کانکتور اصلی و طراحی اجزا', en: '2. Indications, Major Connector & Component Selection' },
        body: {
          fa: 'RPD زمانی انتخاب می‌شود که دهانه بی‌دندانی بسیار طویل، انتهای آزاد دوطرفه، نیاز به جایگزینی بافت تحلیل‌رفته لب/ریج یا محدودیت ایمپلنت وجود دارد. انتخاب کانکتور اصلی (لینگوال بار در کف دهان با فضای کافی در برابر لینگوال پلیت در کف دهان کم‌عمق یا نیاز به اسلپینینگ/اضافه‌کردن دندان؛ پالاتال استرپ پهن/یو در فک بالا) مستلزم صلبیت کامل و فاصله‌گذاری از حاشیه لثه است.',
          en: 'Indicated for long spans, bilateral distal extensions, ridge-contour defects, or patient preference over fixed/implant therapy. Rigid major connectors (mandibular lingual bar vs. lingual plate when floor-of-mouth space is limited; palatal strap/plate) must avoid compressing free gingival margins.',
        },
        bullets: [
          {
            fa: 'اصول کلی طبقه‌بندی کندی و قوانین اپیل‌گیت (ناحیه بی‌دندانی خلفی‌تر تعیین‌کننده کلاس اصلی است و نواحی اضافی به عنوان Modification شمارش می‌شوند).',
            en: 'Apply Applegate rules to classify by the most posterior edentulous area, counting additional spaces as modifications.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و خطرات طراحی بدون آماده‌سازی', en: '3. Contraindications & Unprepared-Mouth Pitfalls' },
        body: {
          fa: 'ساخت RPD بدون تراش حفره‌های رست و سطوح راهنما منجر به شکستگی تکیه‌گاه، تماس زودرس اکلوزالی روی کلاسپ و گشتاور مخرب روی پایه‌ها می‌شود؛ همچنین در بهداشت دهان به شدت ضعیف خطر پوسیدگی پایه‌ها و التهاب پریودنتال بالا می‌رود.',
          en: 'Fabricating an RPD directly onto unprepared teeth causes high occlusal clasp contacts, rest fracture, and destructive lateral torque on abutments; severe unaddressed plaque accumulation elevates abutment caries and attachment loss.',
        },
        bullets: [
          {
            fa: 'از قرار دادن کلاسپ اکرز با ریتنشن دیستالی روی پایه انتهای آزاد کلاس I/II که هنگام جویدن دندان پایه را به دیستال می‌کشد بپرهیزید.',
            en: 'Avoid rigid circumferential clasps engaging mesiobuccal undercuts from a distal rest on distal-extension abutments unless stress release is engineered.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی عمق کف دهان، آندرکات لثه و پایه‌ها', en: '4. Floor-of-Mouth Space, Tori & Abutment Assessment' },
        body: {
          fa: 'اندازه‌گیری عمق وستیبول لینگوال با پروب هنگام بالابودن زبان، بررسی تورس مندیبولار، بررسی آندرکات بافتی باکال در ناحیه I-bar و تایید استحکام مینای پایه‌ها برای تراش حفره رست الزامی است (در صورت ترمیم وسیع یا عاج باز، رست روی آمالگام/کامپوزیت مقاوم یا اینله/روکش سروده‌شده طراحی می‌شود).',
          en: 'Measure lingual sulcus depth during tongue elevation with a probe, screen mandibular tori and labial mucosal undercuts where infrabulge bars cross, and confirm enamel/restoration thickness for rest seats (use surveyed crowns if abutments are heavily broken down).',
        },
        bullets: [
          {
            fa: 'در دندان‌های پایه‌ای که قرار است روکش شوند، خط معاینه، سطح راهنما، آندرکات و حفره رست باید در موم‌آپ روکش قبل از پخت سرامیک/فلز (Surveyed crown) ایجاد گردد.',
            en: 'Design guide planes, retentive undercuts, and rest seats directly into full-coverage surveyed crowns before luting.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی مدل سوروی‌شده، ابزار تراش مینا و آشکارساز', en: '5. Surveyed Cast, Enamel-Prep Burs & Disclosing Setup' },
        body: {
          fa: 'داشتن مدل سوروی‌شده کنار یونیت، فرزهای الماسی استوانه‌ای و روند، فلوراید موضعی برای مینای تراش‌خورده و خمیر یا اسپری آشکارساز در جلسه امتحان فریم فلزی دقت هر دو مرحله را تضمین می‌کند.',
          en: 'Keep the surveyed cast chairside with cylindrical/round diamonds and topical fluoride for mouth prep, plus aerosol/paste disclosing media for framework try-in.',
        },
        bullets: [
          {
            fa: 'تیوب و باکس گچی و کست‌آکریل در موارد Altered cast (قالب فانکشنال ریج انتهای آزاد کلاس I و II مندیبل) مهیا می‌شود.',
            en: 'Plan altered-cast impression trays onto the fitted metal framework for mandibular Kennedy Class I/II distal extensions when mucosal mobility is significant.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی آماده‌سازی دهان، قالب، امتحان فریم و تحویل', en: '6. Stepwise Mouth Prep, Framework Try-In & Delivery' },
        body: {
          fa: 'ترتیب اجرا: ۱) تراش سطوح راهنما موازی مسیر نشست، ۲) تراش حفره رست قاشقی (< ۹۰ درجه) و ریتینر غیرمستقیم درون مینا و پالیش/فلوراید، ۳) قالب نهایی، ۴) امتحان فریم فلزی با آشکارساز در دو فاز نشست کامل و آزادسازی فیزیولوژیک روی بافت انتهای آزاد + کنترل اکلوژن روی رست‌ها، ۵) ثبت بایت، امتحان مومی دندان و ۶) تحویل با بررسی نقاط فشار و آموزش نشست دستی.',
          en: 'Execute in strict order: (1) enamel guide planes parallel to draw, (2) spoon-shaped <90° rest seats and indirect retainer seats + polish/fluoride, (3) master impression, (4) framework try-in using disclosing media for passive seating, physiologic relief in distal extensions, and opposing occlusal clearance over rests, (5) jaw records/try-in, and (6) delivery adjustments + manual insertion training.',
        },
        bullets: [
          {
            fa: 'در تمام بیماران کلاس I/II امتحان فریم زیر فشار انگشتی روی بیس انتهای آزاد انجام شود تا اطمینان یابیم کانکتور فرعی یا بازو باعث کشش جانبی مخرب بر پایه نمی‌شود (Physiologic relief).',
            en: 'Verify physiologic relief by pressing lightly on distal-extension framework bases during try-in to relieve guide-plate binding spots.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت نشست رست‌ها، اکلوژن و ریتنشن کلاسپ', en: '7. Framework Fit, Rest Seating & Clasp Retention QC' },
        body: {
          fa: 'تمام رست‌ها باید کاملاً بدون فاصله در کف حفره رست بنشینند، بازوهای کلاسپ به آرامی در مسیر نشست عبور کنند، فریم روی محور چرخش لق نزند، دندان‌های طبیعی در اکلوژن بدون فریم و با فریم تماس یکسان داشته باشند (تایید با شیم‌استاک) و لبه‌های فلزی تیز نباشند.',
          en: 'All rests must seat completely flush into seats, clasps must engage smoothly without snapping force, natural teeth must hold identical shimstock with or without the framework in place, and base/metal borders must be smooth.',
        },
        bullets: [
          {
            fa: 'کانتور حاشیه آکریلی اطراف پایه‌ها و روی سطوح راهنما بدون پله و حفره گیر غذا باشد.',
            en: 'Finish acrylic-to-metal finish lines cleanly without food-trapping ledges.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع در طراحی و تحویل RPD', en: '8. Common RPD Mouth-Prep & Delivery Errors' },
        body: {
          fa: 'تراش رست شیب‌دار به سمت فضای بی‌دندانی (> ۹۰ درجه) که باعث سر خوردن پروتز و هل‌دادن دندان پایه می‌شود، عمیق کردن ناکافی حفره رست (تماس زودرس اکلوژن و شکست رست)، رها کردن ریتینر غیرمستقیم در کلاس I/II، و خم‌کردن نادرست بازوهای کروم-کبالت شکننده خطاهای اصلی‌اند.',
          en: 'Sloping rest floors >90° toward the edentulous space (orthodontic tipping), under-reducing rest depth (occlusal interference or metal fracture), omitting indirect retainers in Class I/II cases, and over-bending brittle Co-Cr clasp arms are critical errors.',
        },
        bullets: [
          {
            fa: 'اجبار فریم فلزی به نشست بدون استفاده از آشکارساز تنها منجر به لق‌شدن و درد پایه‌ها می‌شود.',
            en: 'Forcing a binding metal framework to seat without disclosing paste traumatizes abutment PDLs.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی ننشستن فریم، لق‌زدن و شل‌شدن کلاسپ', en: '9. Troubleshooting Non-Seating Frameworks & Clasp Adjustments' },
        body: {
          fa: 'اگر فریم کامل نمی‌نشیند، ابتدا با یا بدون حضور حباب گچی روی کست کنترل شود، سپس با آشکارساز نقاط گیر در سطوح راهنما و کانکتورهای فرعی به آرامی اصلاح شوند؛ همچنین اگر RPD انتهای آزاد پس از مدتی دور از بافت حرکت می‌کند، با آزمایش فشار انگشتی روی رست‌ها نیاز به ریلاین بیس انتهای آزاد بررسی می‌شود.',
          en: 'Inspect framework fit with disclosing medium on guide planes and minor connectors first (also check opposing cast blebs if rocking); if an older distal-extension RPD rocks when pressing the distal base, evaluate for relining due to residual ridge resorption.',
        },
        bullets: [
          {
            fa: 'اصلاح سفتی کلاسپ فقط روی انحنای یکنواخت با پنس اختصاصی و به میزان بسیار جزئی انجام شود تا کار-سختی (Work hardening) و شکست بازوی Co-Cr رخ ندهد.',
            en: 'Adjust clasp tension gently with three-prong/bird-beak pliers avoiding sharp bends that fatigue and fracture Co-Cr alloy.',
          },
        ],
        sourceIds: ['mccracken-rpd'],
      },
      {
        id: 'prostho-partial-denture-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی تحویل (نشست دستی)، شستشو بدون وایتکس و مراقبت ACP', en: '10. Manual Insertion Safety & Bleach-Free Framework Care' },
        body: {
          fa: 'به بیمار آموزش داده شود هرگز پارسیل را با گاز گرفتن جا نیندازد (خطر شکستگی کلاسپ، ریشه پایه و بلع قطعات) و فریم فلزی کروم-کبالت را هرگز در محلول‌های حاوی سفیدکننده/هیپوکلریت غوطه‌ور نکند زیرا فلز را سیاه و خورده می‌کند؛ خارج‌کردن شبانه (ACP 2011) و بهداشت دقیق دندان‌های پایه با فلوراید ضروری است.',
          en: 'Teach patients never to bite RPDs to seat (fractures clasps and abutments) and never to soak metal frameworks in sodium hypochlorite/bleach (causes severe alloy corrosion); reinforce overnight removal (ACP 2011) and rigorous abutment hygiene.',
        },
        bullets: [
          {
            fa: 'پلیس کردن دقیق محل اتصال اکریل و فلز تا هیچ لبه تیز زخم‌کننده زبان یا گونه باقی نماند.',
            en: 'Check internal/external metal clasps and resin edges for sharp burrs before dismissal.',
          },
        ],
        sourceIds: ['mccracken-rpd', 'acp-dentures-2011'],
      },
      {
        id: 'prostho-partial-denture-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی نقشه کندی، اجزای فریم و آموزش بیمار', en: '11. Documenting Kennedy Class, Framework Rx & Care' },
        body: {
          fa: 'ثبت طبقه‌بندی کندی، لیست دندان‌های پایه و موقعیت تمام رست‌ها، سطوح راهنما، نوع کلاسپ (RPI/اکرز)، کانکتور اصلی، رنگ دندان/آکریل در فرم لابراتوار و ثبت آموزش نشست دستی و مراقبت بدون سفیدکننده در پرونده بیمار الزامی است.',
          en: 'Record Kennedy classification, abutment teeth, exact rest/guide-plane/clasp/major-connector diagram on lab Rx, and document patient insertion/bleach-free care training plus follow-up recall.',
        },
        bullets: [
          {
            fa: 'ثبت وضعیت پایه لثه و پایه‌ها جهت پایش پوسیدگی ریشه و نیاز احتمالی به ریلاین دوره‌ای در مراجعات بعدی.',
            en: 'Schedule periodic recalls to monitor abutment caries, clasp retention, and distal-extension reline needs.',
          },
        ],
        sourceIds: ['mccracken-rpd', 'acp-dentures-2011'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-rpd-sec-1',
        title: { fa: 'بخش ۱: طبقه‌بندی کندی، سورویینگ و طرح فریم', en: 'Section 1: Kennedy Classification, Surveying & Design' },
        items: [
          {
            id: 'prostho-rpd-c1',
            text: {
              fa: 'تکمیل درمان‌های پریودنتال، اندو و ترمیمی پایه‌ها و تعیین طبقه‌بندی کندی همراه با قواعد اپل‌گیت',
              en: 'Complete abutment periodontal/endodontic/restorative stability and assign Kennedy classification with Applegate rules',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c2',
            text: {
              fa: 'قراردادن مدل تشخیصی روی سورویور: تعیین مسیر نشست، ترسیم خط سرووی و اندازه‌گیری عمق آندرکات کلاسپ‌ها',
              en: 'Mount diagnostic cast on dental surveyor: select draw path, scribe height of contour, and measure clasp undercut depth',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c3',
            text: {
              fa: 'طراحی دقیق کانکتور اصلی (حفظ حاشیه امن از لثه)، خط فولکروم و ریتینرهای غیرمستقیم در کلاس I و II',
              en: 'Design major connector with gingival relief, map fulcrum line, and place indirect retainers for Class I/II extensions',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-rpd-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی دهانی (Guide Planes & Rest Seats)', en: 'Section 2: Mouth Preparation & Master Impression' },
        items: [
          {
            id: 'prostho-rpd-c4',
            text: {
              fa: 'تراش سطوح راهنمای موازی با مسیر نشست و اصلاح خطوط سرووی نامطلوب پیش از حفره‌گذاری رست‌ها',
              en: 'Prepare proximal guide planes parallel to draw path and recontour high survey lines before cutting rest seats',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c5',
            text: {
              fa: 'ایجاد حفره رست قاشقی با زاویه کف < ۹۰ درجه (به سمت مرکز دندان)، پالیش کامل و فلورایدتراپی سطوح تراش‌خورده',
              en: 'Prepare <90° spoon-shaped occlusal/cingulum rest seats in enamel, polish smoothly, and apply fluoride varnish',
            },
            materialRef: 'mat-fluoride-varnish',
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c6',
            text: {
              fa: 'قالب نهایی دقیق در کاستوم تری بدون حباب و برنامه‌ریزی تکنیک قالب اصلاح‌شده (Altered cast) در کلاس I/II مندیبل',
              en: 'Capture void-free custom-tray master impression and plan altered-cast impression for mandibular distal extensions',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'mccracken-rpd',
          },
        ],
      },
      {
        id: 'prostho-rpd-sec-3',
        title: { fa: 'بخش ۳: امتحان فریم فلزی و تنظیم فیزیولوژیک', en: 'Section 3: Metal Framework Try-In & Occlusal Check' },
        items: [
          {
            id: 'prostho-rpd-c7',
            text: {
              fa: 'امتحان فریم فلزی با خمیر آشکارساز برای شناسایی گیر در سطوح راهنما یا کانکتور فرعی و انجام آزادسازی فیزیولوژیک',
              en: 'Try in metal framework with disclosing medium to spot guide-plane/minor-connector binds and ensure physiologic relief',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c8',
            text: {
              fa: 'تایید نشست کامل ۱۰۰٪ رست‌ها در کف حفره‌ها بدون فاصله و نبود فشار کانکتور روی لثه آزاد یا فرنوم‌ها',
              en: 'Confirm 100% flush seating of every rest seat and unblanched clearance over free gingiva and frena',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c9',
            text: {
              fa: 'آزمایش تماس شیم‌استاک دندان‌های طبیعی با و بدون فریم فلزی تا هیچ تداخل اکلوزالی فریم باقیمانده نباشد',
              en: 'Verify identical natural-tooth shimstock holds with and without the metal framework seated before tooth setup',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-rpd-sec-4',
        title: { fa: 'بخش ۴: تحویل ایمن، مراقبت فریم فلزی و مستندسازی', en: 'Section 4: Safe Delivery, Framework Care & Charting' },
        items: [
          {
            id: 'prostho-rpd-c10',
            text: {
              fa: 'آموزش نشست و خروج کاملاً دستی با انگشتان (منع اکید جاانداختن با گاز گرفتن به خاطر خطر شکست فریم یا پایه)',
              en: 'Train patient in manual finger insertion/removal (strictly prohibit biting RPD to seat to prevent clasp/tooth fracture)',
            },
            sourceRef: 'mccracken-rpd',
            critical: true,
          },
          {
            id: 'prostho-rpd-c11',
            text: {
              fa: 'منع پاک‌کننده‌های سفیدکننده (هیپوکلریت) روی آلیاژ Co-Cr، تاکید بر بهداشت دقیق پایه‌ها و خروج شبانه (ACP)',
              en: 'Prohibit hypochlorite bleach cleansers on Co-Cr alloy, enforce meticulous abutment hygiene, and advise nocturnal removal',
            },
            sourceRef: 'acp-dentures-2011',
            critical: true,
          },
          {
            id: 'prostho-rpd-c12',
            text: {
              fa: 'ثبت طبقه‌بندی کندی، نقشه کامل اجزای RPD در پرونده و نسخه لابراتوار و تنظیم نوبت پیگیری پایه‌ها و سدل',
              en: 'Document Kennedy class, component map on chart/lab Rx, and schedule abutment caries and extension reline recall',
            },
            sourceRef: 'mccracken-rpd',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'نشست کامل تمام رست‌ها در کف حفره‌ها، آزادی حاشیه لثه از فشار کانکتور، شیم‌استاک یکسان دندان‌های طبیعی و نبود لغزش الاکلنگی در کلاس I/II.',
        en: 'Flush seating of all rests, unimpanged free gingiva, preserved natural shimstock stops, and zero distal-extension rocking.',
      },
    ],
    safetyNotes: [
      {
        fa: 'منع اکید جاانداختن RPD با فشار دندان‌ها، پرهیز از شستشوی فریم فلزی با هیپوکلریت/وایتکس و تاکید بر مسواک‌زدن دقیق پایه‌ها و خروج شبانه.',
        en: 'Never bite RPDs into place, avoid hypochlorite/bleach cleansers on metal frameworks, and enforce nocturnal removal.',
      },
    ],
    warnings: [
      {
        fa: 'قالب‌گیری RPD بدون آماده‌سازی سطوح راهنما و رست اکلوزال باعث نیروهای جانبی مخرب و لقی سریع دندان‌های پایه می‌شود.',
        en: 'Skip abutment guide-plane/rest prep and the RPD will exert destructive lateral torque on abutment teeth.',
      },
    ],
    commonMistakes: [
      {
        fa: 'زاویه > ۹۰ درجه کف رست، فراموش‌کردن ریتینر غیرمستقیم در انتهای آزاد و خم‌کردن شدید کلاسپ Co-Cr.',
        en: 'Rest floors sloped >90°, omitting indirect retainers in distal extensions, and sharply over-bending Co-Cr clasps.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در ننشستن فریم با خمیر آشکارساز سطوح راهنما/کانکتور فرعی را اصلاح کنید؛ در لقی قدیمی انتهای آزاد نیاز به ریلاین سدل را بسنجید.',
        en: 'Use disclosing paste on guide planes/minor connectors for binding frameworks; evaluate distal-extension reline if rocking develops.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت طبقه‌بندی کندی، نقشه کامل اجزای RPD در نسخه لابراتوار و ثبت آموزش بهداشت و تحویل.',
        en: 'Document Kennedy class, full component diagram on lab Rx, and patient hygiene/insertion sign-off.',
      },
    ],
    sourceIds: ['mccracken-rpd', 'acp-dentures-2011', 'rosenstiel-prostho', 'zarb-dentures'],
    tags: ['partial denture', 'rpd', 'kennedy', 'rpi', 'rest seat', 'surveying', 'پارسیل'],
  }),

  // 10. Bite Registration
  buildGuide({
    id: 'prostho-bite-registration',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-bite-registration',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ثبت بایت و رابطه فکی (MI در برابر CR، فیس‌بو و انواع آرتیکولاتور)',
      en: 'Interocclusal Bite Registration, Facebow & Articulation',
    },
    englishTerminology: 'MI vs. Centric Relation, Deprogramming, Facebow & Articulator Selection',
    summary: {
      fa: 'پروتکل علمی ثبت رابطه فکی شامل تمایز دقیق موارد انتخاب حداکثر تماس (MI) در برابر رابطه مرکزی (CR)، منطق انتقال فیس‌بو برای هم‌مرکزی قوس بسته شدن در آرتیکولاتور، انتخاب و محدودیت‌های انواع آرتیکولاتور (لولایی در برابر نیمه‌تنظیم‌پذیر)، دپروگرامر عضلانی (جیگ لوسیا/لیف گیج) و تراش اضافات بایت.',
      en: 'Interocclusal registration protocol contrasting MI vs. Centric Relation indications, facebow arc-of-closure logic, articulator types and limitations (simple hinge vs. semi-adjustable), anterior muscle deprogramming (Lucia jig/leaf gauge), and cusp-tip trimming.',
    },
    description: {
      fa: 'ثبت دقیق رابطه استاتیک و اکلوزالی فک بالا و پایین برای مانت بدون خطای عمودی یا چرخشی کست‌ها در لابراتوار.',
      en: 'Accurate maxillomandibular registration for stone or digital cast mounting without vertical, lateral, or arc-of-closure errors.',
    },
    purpose: {
      fa: 'انتقال بدون خطای موقعیت فک‌ها به آرتیکولاتور جهت طراحی پروتز با ارتفاع و اکلوژن صحیح و کمترین نیاز به سایش دهانی.',
      en: 'Mount casts accurately onto the articulator to minimize chairside occlusal equilibration at delivery.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Crown',
    indications: [
      {
        fa: 'تراش چند روکش متوالی/خلفی، نبود تکیه‌گاه سه‌پایه پایدار MI، تغییر بعد عمودی (VDO)، بازسازی کامل قوس یا پروتز متحرک.',
        en: 'Multiple adjacent posterior preps, unstable MI tripod stops, altered VDO, full-arch rehabilitation, or removable prostheses.',
      },
    ],
    contraindications: [
      {
        fa: 'ثبت بایت روی کست‌هایی با حباب گچ اکلوزال یا کاربرد مواد لاستیکی ارتجاعی (به جای سیلیکون صلب/موم سخت) روی کست‌های بی‌ثبات؛ هدایت اجباری فک در درد حاد مفصل TMJ.',
        en: 'Using compressible soft elastomers on unstable spans, mounting over occlusal stone blebs, or forceful mandibular manipulation during acute TMJ capsulitis.',
      },
    ],
    patientFactors: [
      {
        fa: 'ارزیابی اسپاسم عضلات جونده، کلیک یا درد مفصل TMJ پیش از هدایت فک و عادت جلوآوردن فک پایین هنگام درخواست بستن دهان.',
        en: 'Screen masticatory guarding, TMJ pain/effusion prior to bimanual guidance, and habitual protrusive posturing upon closure.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'لیف گیج (Leaf gauge) یا جیگ قدامی لوسیا، فیس‌بو (برای تغییر VDO/چندواحدی)، تیغ بیستوری یا کاتر تیز و تفنگ ثبت بایت',
        en: 'Leaf gauge or Lucia jig deprogrammer, facebow assembly, sharp scalpel blade for trimming, and registration dispenser',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'سیلیکون صلب ثبت بایت (PVS Bite Registration با سختی Shore بالا) یا موم سخت آلومینیومی/رزین اکلوزالی',
        en: 'High-durometer rigid PVS bite registration paste or Aluwax/pattern resin',
      },
    ],
    materialRefs: ['mat-pvs'],
    equipmentPreparation: [
      {
        fa: 'تست ست‌شدن و صلبیت سرنگ ثبت بایت طبق IFU، آماده‌سازی فیس‌بو با چنگال بایت پایدار و بررسی آماده بودن جیگ قدامی در موارد CR.',
        en: 'Check bite paste mixing/setting speed in product IFU, ready facebow bite-fork indexing, and prepare anterior deprogrammer for CR.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-brg-p1',
        text: {
          fa: 'انتخاب علمی MI (تکیه‌گاه سه‌پایه پایدار طبیعی) در برابر CR (تغییر VDO، بازسازی وسیع یا بی‌ثباتی MI) و غربالگری درد TMJ',
          en: 'Select MI (stable natural tripod stops) vs. CR (altered VDO, loss of posterior stops, or full arch) and screen TMJ symptoms',
        },
        sourceRef: 'okeson-occlusion',
        critical: true,
      },
      {
        id: 'prostho-brg-p2',
        text: {
          fa: 'انتخاب آرتیکولاتور متناسب (پرهیز از آرتیکولاتور لولایی ساده در تغییر VDO یا بازسازی حرکات جانبی) و اجرای انتقال فیس‌بو در موارد لازم',
          en: 'Select semi-adjustable articulator (avoid simple hinge when altering VDO or eccentric guidance) and perform facebow transfer',
        },
        sourceRef: 'rosenstiel-prostho',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-brg-s1',
        text: {
          fa: 'در CR: دپروگرام‌کردن عضلات با جیگ قدامی/لیف گیج و هدایت آرام دوطرفه (Bimanual manipulation) بدون فشار روی چانه',
          en: 'For CR: deprogram muscles with anterior jig/leaf gauge and apply gentle bimanual guidance (avoid chin-pushing)',
        },
        sourceRef: 'okeson-occlusion',
      },
      {
        id: 'prostho-brg-s2',
        text: {
          fa: 'تزریق سیلیکون صلب ثبت بایت صرفاً روی سطح اکلوزالی دندان‌های تراش‌خورده و دندان‌های راهنما در ضخامت حداقل مورد نیاز',
          en: 'Inject rigid PVS paste strictly across prepared occlusal tables and key stops without flooding buccal/lingual walls',
        },
        materialRef: 'mat-pvs',
        critical: true,
      },
      {
        id: 'prostho-brg-s3',
        text: {
          fa: 'ثابت نگه‌داشتن فک تا صلبیت کامل مطابق IFU، سپس خروج و برش تیز اضافات تا فقط فرورفتگی کم‌عمق نوک کاسپ‌ها باقی بماند',
          en: 'Hold mandible motionless until full IFU rigidity, remove, and trim cleanly down to shallow cusp-tip indentations only',
        },
        sourceRef: 'shillingburg-prostho',
        critical: true,
      },
      {
        id: 'prostho-brg-s4',
        text: {
          fa: 'بررسی نشست صلب و بدون لقی رکورد روی هر دو کست گچی و تایید تماس طبیعی سایر دندان‌ها بدون فاصله کاذب',
          en: 'Seat trimmed registration onto both stone casts confirming zero rocking and expected natural-tooth contact harmony',
        },
        sourceRef: 'shillingburg-prostho',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-bite-registration-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: منطق انتخاب MI در برابر CR و نقش فیس‌بو', en: '1. Overview: MI vs. CR Rationale & Facebow Arc-of-Closure Logic' },
        body: {
          fa: 'ثبت رابطه فکی یا در حداکثر تماس دندانی (MI، برای روکش‌های منفرد/محدود با تکیه‌گاه طبیعی پایدار) و یا در رابطه مرکزی (CR، موقعیت تکرارپذیر مفصلی-عضلانی برای بازسازی کل قوس، تغییر VDO یا فقدان تماس پایدار خلفی) انجام می‌شود (Okeson 8th Ed.). هرگاه ضخامت رکورد بین اکلوزالی وجود داشته باشد یا VDO روی آرتیکولاتور تغییر کند، انتقال فیس‌بو برای تطبیق محور لولایی فک بالا ضروری است (Rosenstiel).',
          en: 'Interocclusal records capture either Maximum Intercuspation (MI, when intact natural tripod stops preserve bite) or Centric Relation (CR, a repeatable musculoskeletal condylar position when VDO changes or posterior stops are lost) (Okeson 8th Ed.). Whenever bite records separate teeth or VDO changes on the articulator, facebow transfer matches the maxillary arc of closure to avoid premature occlusal errors (Rosenstiel).',
        },
        clinicalNote: {
          fa: 'آرتیکولاتورهای لولایی ساده (Simple hinge) شعاع قوس بسته شدن بسیار کوتاه‌تری از فک انسان دارند؛ لذا باز کردن یا بستن ارتفاع بایت در آن‌ها مستقیماً تماس زودرس خلفی ایجاد می‌کند.',
          en: 'Simple hinge articulators exhibit a radically shorter radius of closure than the mandible, introducing posterior premature contacts if record thickness varies.',
        },
        sourceIds: ['okeson-occlusion', 'rosenstiel-prostho', 'gpt-10-2023'],
      },
      {
        id: 'prostho-bite-registration-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و انتخاب بین دست‌مانت‌کردن، MI و CR', en: '2. Indications: Hand Articulation vs. MI Segmental vs. CR' },
        body: {
          fa: 'در یک تاج منفرد که تمام دندان‌های باقی‌مانده تماس سه‌پایه محکم دارند، دست‌مانت‌کردن مستقیم کست‌های دقیق بدون ماده بایت ضخیم بین دندان‌های سالم، یا ثبت سکشنال فقط در ناحیه تراش‌خورده، از افزایش ارتفاع کاذب جلوگیری می‌کند؛ در بریج‌های متعدد، انتهای آزاد و تغییر VDO، ثبت کامل با دپروگرامر CR و فیس‌بو الزامی است.',
          en: 'For single crowns bounded by solid natural MI tripod stops, hand-articulating accurate full-arch stone casts or capturing a strictly localized segmental record over the prep avoids full-arch spring distortion; multi-unit posterior preps, distal extensions, and VDO modifications mandate CR deprogramming and facebow mounting.',
        },
        bullets: [
          {
            fa: 'در آرتیکولاتورهای نیمه‌تنظیم‌پذیر (Arcon/Non-arcon)، ثبت حرکت پروتروژن/لترال برای تنظیم شیب کندیلی راهنمایی جانبی دقیق‌تر در موارد گسترده به کار می‌رود.',
            en: 'Semi-adjustable articulators allow protrusive/lateral checkbites to approximate condylar inclination in complex reconstructions.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های مواد و آرتیکولاتور', en: '3. Contraindications & Material/Articulator Limitations' },
        body: {
          fa: 'مواد ثبت بایت الاستیک نرم در حین بستن کشسانی در لابراتوار فشرده شده و ارتفاع کست را خطا می‌اندازند؛ همچنین در بیمار دارای درد حاد کپسولی مفصل TMJ یا اسپاسم شدید، ثبت CR قطعی تا کاهش التهاب و تثبیت اسپلینت به تعویق می‌افتد.',
          en: 'Soft compressible bite pastes rebound during stone mounting and cause open-bite errors; do not force bimanual CR manipulation in patients with acute TMJ effusion or severe muscle spasm until stabilized.',
        },
        bullets: [
          {
            fa: 'حذف نکردن دیواره‌های جانبی بایت ثبت، سبب تداخل با گچ نواحی آندرکات لثه و لقی کست می‌شود.',
            en: 'Failure to trim deep interproximal and axial walls leaves elastomeric ledges that bounce stone casts.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'shillingburg-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی مفصل TMJ، وضعیت نشستن بیمار و تمرین بستن', en: '4. TMJ Screen, Upright Posture & Closure Rehearsal' },
        body: {
          fa: 'پیش از تزریق ماده، بیمار باید در وضعیت نشسته یا نیمه‌نشسته (نه کاملاً خوابیده که فک به عقب می‌کشد) بستن تکراری و آرام دهان را تمرین کند و هرگونه انحراف یا درد TMJ بررسی شود.',
          en: 'Evaluate TMJ tenderness/deviation before manipulation and rehearse relaxed closure in an upright/semi-reclined posture (fully supine posture pulls the mandible posteriorly).',
        },
        bullets: [
          {
            fa: 'بسیاری از بیماران به محض احساس خمیر سرد روی دندان‌ها فک را به جلو می‌رانند (پروتروژن)؛ تمرین با آینه یا هدایت دست پیش از تزریق جلوی این خطا را می‌گیرد.',
            en: 'Rehearse passive closure prior to dispensing paste because patients reflexively protrude onto unfamiliar cold material.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی دپروگرامر، فیس‌بو و تیغ تراش بایت', en: '5. Deprogrammer, Facebow & Registration Trimming Setup' },
        body: {
          fa: 'آماده‌کردن لیف گیج یا جیگ لوسیا، تنظیم چنگال فیس‌بو با نقاط ارجاع آناتومیک ثابت (مانند پوینتر اربیتال یا نشانگر بینی) و داشتن تیغ شماره ۱۵/۱۱ یا کاتر تیز روی میز کار برای تراش فوری و دقیق اضافات بایت ضروری است.',
          en: 'Prepare leaf gauge or Lucia jig for anterior deprogramming, index the facebow fork cleanly without rocking, and stage a sharp scalpel blade for crisp extraoral trimming.',
        },
        bullets: [
          {
            fa: 'تست صلبیت و تایم ست سیلیکون ثبت بایت طبق IFU جهت خارج‌نکردن در فاز پلاستیک.',
            en: 'Follow manufacturer working/setting windows in IFU so bite paste reaches full shore hardness before removal.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-bite-registration-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی دپروگرام، تزریق انتخابی، تراش و تست روی کست', en: '6. Stepwise Deprogramming, Targeted Injection & Cast Fit' },
        body: {
          fa: 'در موارد CR پس از چند دقیقه دپروگرام با جیگ قدامی (تا لمس فقط دندان‌های قدامی روی جیگ و رهایی عضلات پتریگوئید جانبی)، بایت سیلیکونی صلب در نواحی خلفی تزریق شده و پس از سخت شدن کامل فقط اثر نوک کاسپ‌ها حفظ و دیواره‌های اضافی با تیغ بریده شده، سپس نشست بدون لقی روی کست‌های خشک (عاری از حباب گچ) تایید می‌شود.',
          en: 'In CR cases, deprogram muscles on an anterior jig/leaf gauge until only anterior contact occurs, guide condyles gently via bimanual manipulation, inject rigid paste across posterior stops, hold through full IFU hardness, trim down to shallow cusp-tip indices only, and verify stable non-rocking cast fit.',
        },
        bullets: [
          {
            fa: 'در روکش منفرد خلفی با تماس‌های پایدار مجاور، بایت تنها روی دندان تراش‌خورده و مقابل آن تزریق شود نه روی دندان‌های سالم دارای کانتکت کامل.',
            en: 'For isolated preps, place segmental registration over prepared teeth only so natural stops touch unhindered.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'shillingburg-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-bite-registration-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت اثر کاسپ، صلبیت و نشست کست', en: '7. Cusp-Tip Index, Rigidity & Stone Cast Seating QC' },
        body: {
          fa: 'رکورد ایده‌آل سوراخ‌شدگی بیش از حد در دندان‌های طبیعی ایجاد نمی‌کند (مگر تماس واضح نوک کاسپ)، کاملاً صلب است، هیچ اثری از لثه یا بافت نرم در آن نیست و روی هر دو مدل بدون هیچ لق‌خوردگی می‌نشیند.',
          en: 'Verify a rigid, brittle-clean record showing shallow cusp-tip indentations, zero mucosal/gingival flange contact, and rock-free passive seating across both stone casts.',
        },
        bullets: [
          {
            fa: 'بازرسی کست‌های گچی زیر نور برای پاک کردن حباب‌های ریز گچی از شیارهای اکلوزال پیش از امتحان بایت.',
            en: 'Inspect stone occlusal grooves and remove tiny plaster blebs before testing the trimmed registration.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع ثبت بایت و مانتینگ', en: '8. Common Bite Registration & Mounting Errors' },
        body: {
          fa: 'فرستادن رکورد کامل سیلیکونی تراش‌نخورده همراه با دیواره‌های عمیق به لابراتوار، ثبت پروتروژن به جای CR، استفاده از آرتیکولاتور لولایی ساده هنگام تغییر ارتفاع بایت و چک نکردن نشست رکورد روی کست‌ها خطاهای رایج‌اند.',
          en: 'Sending untrimmed full-wall bite records to the lab, capturing mandibular protrusion instead of CR, mounting altered-VDO cases on simple hinge articulators, and skipping cast-seating verification are widespread errors.',
        },
        bullets: [
          {
            fa: 'در موم آلومینیومی/باس‌موم، خروج بدون سردکردن یا فشار انگشتی هنگام برش باعث خمیدگی حرارتی غیرقابل مشاهده می‌شود.',
            en: 'Warm registration waxes distort invisibly if removed before chilling or pressed while trimming.',
          },
        ],
        sourceIds: ['shillingburg-prostho', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی لقی رکورد روی مدل و ناهماهنگی اکلوژن مانت‌شده', en: '9. Troubleshooting Rocking Casts & Mounted Mismatches' },
        body: {
          fa: 'اگر رکورد روی مدل لق می‌زند، ابتدا حباب گچ را روی کست چک کرده و دیواره‌های جانبی بایت را بیشتر کوتاه کنید؛ اگر با وجود تراش کافی کست‌ها با وضعیت بالینی دهان مطابقت ندارند، قالب مقابل (مثل آلژینات کشیده‌شده) یا ثبت بایت را تکرار کنید.',
          en: 'When a record rocks on stone casts, check for occlusal plaster blebs and trim axial walls further back to cusp tips; if discrepancy persists against intraoral shimstock checks, retake either the distorted opposing cast or the bite record.',
        },
        bullets: [
          {
            fa: 'در موارد چندواحدی یا بازسازی کامل، گرفتن دو رکورد CR مستقل و تست تطابق روی آرتیکولاتور (Split-cast verification) خطای مانت را به صفر نزدیک می‌کند.',
            en: 'For extensive rehabilitations, capture two independent CR records and verify repeatability via split-cast mounting.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-bite-registration-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی مفصل TMJ، برش تیز خارج دهانی و ضدعفونی CDC', en: '10. TMJ Safety, Extraoral Blade Care & CDC Disinfection' },
        body: {
          fa: 'هرگز فک را در بیمار دارای درد حاد مفصلی به زور به عقب نرانید؛ تراش بایت با تیغ بیستوری را روی سطح صلب خارج از دهان دور از انگشتان انجام دهید و رکورد بایت را مطابق پروتکل CDC پیش از ارسال به لابراتوار ضدعفونی کنید.',
          en: 'Never apply forceful posterior chin pressure in patients with acute TMJ pain; trim records strictly extraorally away from fingers on a stable pad, and disinfect records per CDC before lab dispatch.',
        },
        bullets: [
          {
            fa: 'توجه به حساسیت احتمالی و رعایت شستشوی جیگ‌های پیش‌ساخته/ساخته‌شده یا یک‌بارمصرف بودن لیف گیج‌ها طبق کنترل عفونت.',
            en: 'Use single-use disposable leaf gauges and properly disinfected/autoclavable registration accessories.',
          },
        ],
        sourceIds: ['cdc-infection', 'okeson-occlusion'],
      },
      {
        id: 'prostho-bite-registration-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی رابطه فکی، فیس‌بو و دستور آرتیکولاتور', en: '11. Documenting Jaw Record Type, Facebow & Articulator Rx' },
        body: {
          fa: 'ثبت نوع رابطه فکی (MI یا CR)، روش دپروگرام و ضخامت ثبت، ارسال رکورد فیس‌بو، نوع آرتیکولاتور درخواستی و تاییدیه ضدعفونی روی فرم لابراتوار و پرونده ضروری است.',
          en: 'Specify MI vs. CR record, deprogrammer method, facebow transfer included, requested articulator type, and CDC disinfection status on both lab Rx and patient chart.',
        },
        bullets: [
          {
            fa: 'ثبت تماس‌های طبیعی مرجع (مثلاً نگهداشتن شیم‌استاک در دندان‌های مقابل/مجاور) برای کنترل کیفیت کار لابراتوار پیش از تحویل.',
            en: 'Note reference natural-tooth shimstock contacts so the technician verifies accurate cast mounting.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'cdc-infection'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-brg-sec-1',
        title: { fa: 'بخش ۱: انتخاب MI یا CR و غربالگری TMJ', en: 'Section 1: MI vs. CR Decision & TMJ Screening' },
        items: [
          {
            id: 'prostho-brg-c1',
            text: {
              fa: 'انتخاب علمی وضعیت مرجع: MI در تکیه‌گاه خلفی سه‌پایه پایدار بدون تغییر VDO، یا CR در بازسازی وسیع/تغییر VDO',
              en: 'Select reference position: MI for stable tripod posterior stops without VDO change, vs. CR for extensive/VDO cases',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-brg-c2',
            text: {
              fa: 'معاینه مفصل گیجگاهی-فکی (TMJ) از نظر درد حاد یا اسپاسم عضلانی پیش از هدایت و اجتناب از فشار اجباری روی چانه',
              en: 'Screen TMJ and masticatory muscles for acute pain/spasm and avoid forceful chin manipulation',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-brg-c3',
            text: {
              fa: 'ثبت شیم‌استاک مرجع روی دندان‌های تراش‌نخورده و تمرین بستن تکرارپذیر با بیمار در وضعیت نشسته',
              en: 'Map baseline shimstock contacts on unprepared teeth and rehearse reproducible upright jaw closure with patient',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
      {
        id: 'prostho-brg-sec-2',
        title: { fa: 'بخش ۲: انتقال فیس‌بو و آماده‌سازی دپروگرام', en: 'Section 2: Facebow Transfer & Deprogramming Setup' },
        items: [
          {
            id: 'prostho-brg-c4',
            text: {
              fa: 'انجام انتقال فیس‌بو در موارد تغییر VDO، بازسازی قدامی یا نیاز به تطبیق حرکات جانبی روی آرتیکولاتور نیمه‌تنظیم‌پذیر',
              en: 'Record facebow transfer whenever altering VDO, restoring anterior guidance, or needing semi-adjustable articulator arcs',
            },
            sourceRef: 'rosenstiel-prostho',
            critical: true,
          },
          {
            id: 'prostho-brg-c5',
            text: {
              fa: 'اعمال ابزار دپروگرام عضلانی (لوسیا جیگ یا لیف گیج) و تایید تفکیک خلفی پیش از ثبت موقعیت CR',
              en: 'Seat anterior deprogrammer (Lucia jig or leaf gauge) to disengage posterior teeth before CR registration',
            },
            sourceRef: 'okeson-occlusion',
          },
          {
            id: 'prostho-brg-c6',
            text: {
              fa: 'خشک‌کردن سطوح اکلوزال، خونریزی نازل سیلیکون ثبت بایت صلب و تست نشست کست مقابل بدون گیر مخاطی',
              en: 'Dry occlusal tables, bleed rigid bite-registration cartridge tip, and ensure unimpeded closure arc',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'prostho-brg-sec-3',
        title: { fa: 'بخش ۳: ثبت بایت صلب و تراش نوک کاسپ‌ها', en: 'Section 3: Rigid Registration & Extraoral Trimming' },
        items: [
          {
            id: 'prostho-brg-c7',
            text: {
              fa: 'در CR: هدایت ملایم دوطرفه فک در مسیر قوسی ثابت؛ تزریق سیلیکون صلب فقط در ناحیه هدف و حفظ بی‌حرکتی تا ست IFU',
              en: 'Guide gentle bimanual CR hinge, inject rigid elastomer on target occlusal surfaces only, and hold steady for full IFU set',
            },
            materialRef: 'mat-pvs',
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-brg-c8',
            text: {
              fa: 'تایید اینکه سیلیکون از مخاط بافت نرم یا باکال پرنشده و در زمان خارج‌کردن بدون تغییر شکل جدا شود',
              en: 'Verify registration material does not engage soft-tissue undercuts or deflect mandible during polymerizing set',
            },
            sourceRef: 'rosenstiel-prostho',
          },
          {
            id: 'prostho-brg-c9',
            text: {
              fa: 'برش دقیق اضافات خارج از دهان (دور از انگشتان با تیغ تیز) تا تنها اثر کم‌عمق نوک کاسپ‌ها باقی بماند',
              en: 'Trim excess extraorally safely away from fingers using a sharp blade down to shallow cusp-tip indentations only',
            },
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-brg-sec-4',
        title: { fa: 'بخش ۴: کنترل روی کست گچی، ضدعفونی CDC و نسخه لابراتوار', en: 'Section 4: Stone Cast Audit, CDC Disinfection & Lab Rx' },
        items: [
          {
            id: 'prostho-brg-c10',
            text: {
              fa: 'پاک‌کردن حباب‌های ریز گچ روی شیارهای کست، قراردادن رکورد تراش‌خورده و تایید نشست ۱۰۰٪ بدون لقی (Rock-free)',
              en: 'Clear tiny occlusal plaster blebs on stone casts and confirm rock-free, flush passive seating of trimmed record',
            },
            sourceRef: 'shillingburg-prostho',
            critical: true,
          },
          {
            id: 'prostho-brg-c11',
            text: {
              fa: 'ضدعفونی رکورد و چنگال فیس‌بو مطابق پروتکل سازگار CDC بدون خیس‌کردن طولانی موم یا زینک‌اکسید',
              en: 'Disinfect bite record and facebow fork per CDC material compatibility without heat-warping or soaking wax',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'prostho-brg-c12',
            text: {
              fa: 'ثبت وضعیت مرجع (MI یا CR)، نوع دپروگرام، انتقال فیس‌بو و کانتکت شیم‌استاک مرجع در پرونده و فرم لابراتوار',
              en: 'Document MI vs. CR, deprogrammer used, facebow transfer, and reference shimstock stops on chart and lab Rx',
            },
            sourceRef: 'rosenstiel-prostho',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'رکورد صلب تنها با اثر کم‌عمق نوک کاسپ‌ها بدون تماس لثه، نشست بدون لقی روی هر دو کست گچی و همخوانی با تماس‌های طبیعی دهان.',
        en: 'Rigid registration trimmed to shallow cusp-tip indices, zero soft-tissue bounce, and rock-free passive fit on stone casts.',
      },
    ],
    safetyNotes: [
      {
        fa: 'از فشار اجباری روی چانه در درد حاد TMJ پرهیز کنید؛ تراش سیلیکون با تیغ تیز را خارج دهان و دور از انگشتان اجرا و طبق CDC ضدعفونی کنید.',
        en: 'Avoid forceful manipulation in acute TMJ pain; trim extraorally away from fingers and disinfect per CDC.',
      },
    ],
    warnings: [
      {
        fa: 'ارسال رکورد تراش‌نخورده با دیواره‌های عمیق یا مانت موارد تغییر VDO روی آرتیکولاتور لولایی ساده خطای مستقیم ارتفاع بایت می‌سازد.',
        en: 'Untrimmed deep-wall records and simple-hinge mounting for altered VDO directly introduce occlusal height errors.',
      },
    ],
    commonMistakes: [
      {
        fa: 'جلوآوردن فک پایین (پروتروژن) بیمار حین بستن، استفاده از خمیر لاستیکی نرم و حذف‌نکردن حباب گچ از مدل.',
        en: 'Mandibular protrusion on closure, compressible paste, and seating records over tiny occlusal plaster blebs.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در لقی روی مدل حباب گچ و دیواره‌های بایت را کوتاه کنید؛ در ناهماهنگی باقی‌مانده رکورد CR جدید یا قالب مقابل تازه بگیرید.',
        en: 'Inspect occlusal blebs and trim deep walls for rocking; repeat CR or distorted opposing impression if mismatch persists.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت MI یا CR، ابزار دپروگرام، انتقال فیس‌بو، شیم‌استاک مرجع و ضدعفونی CDC در پرونده و فرم لابراتوار.',
        en: 'Record MI vs. CR, deprogrammer, facebow inclusion, reference shimstock contacts, and CDC disinfection on lab Rx.',
      },
    ],
    sourceIds: ['okeson-occlusion', 'rosenstiel-prostho', 'shillingburg-prostho', 'gpt-10-2023', 'cdc-infection', 'manufacturer-ifu-unverified'],
    tags: ['bite registration', 'centric relation', 'facebow', 'articulator', 'deprogrammer', 'ثبت بایت'],
  }),

  // 11. Occlusal Adjustment
  buildGuide({
    id: 'prostho-occlusal-adjust',
    specialtyId: 'prosthodontics',
    subcategoryId: 'prostho-occlusal-adjust',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تنظیم اکلوژن و متعادل‌سازی (طرح‌های اکلوزالی، کاغذ دو رنگ، شیم‌استاک و پالیش)',
      en: 'Occlusal Equilibration & Adjustment',
    },
    englishTerminology: 'Mutually Protected vs. Balanced Occlusion, Articulating Paper & Ceramic Polishing',
    summary: {
      fa: 'پروتکل علمی تنظیم اکلوژن شامل تمایز طرح اکلوژن متقابل محافظت‌شده (دندان‌های طبیعی و روکش) در برابر گروه فانکشن و اکلوژن بالانس دوطرفه (دست‌دندان کامل)، تفکیک نقاط مرکزی (MI) از تداخلات حرکات جانبی/قدامی با کاغذ کاربنی دو رنگ و فویل شیم‌استاک، حفظ نوک کاسپ حمایتی، تراش آبی سرامیک/زیرکونیا و پالیش کامل.',
      en: 'Evidence-grounded occlusal adjustment protocol distinguishing mutually protected occlusion (natural/fixed teeth) from group function and bilateral balance (complete dentures), isolating static MI stops from excursive interferences via dual-color articulating paper and shimstock, preserving centric holding cusps, water-cooled diamond adjustment, and ceramic repolishing.',
    },
    description: {
      fa: 'تشخیص و حذف انتخابی تماس‌های زودرس مرکزی و تداخلات سمت کار و غیرکار در ترمیم‌ها و پروتزها همراه کنترل سایش مینای مقابل.',
      en: 'Selective diagnosis and relief of centric prematurities and working/non-working interferences in restorations and prostheses while protecting opposing enamel.',
    },
    purpose: {
      fa: 'پخش محوری نیروهای جویدن، پیشگیری از درد پریودنتال/عضلانی و شکست سرامیک، و حفظ صیقل سطحی بدون آسیب ساینده به دندان مقابل.',
      en: 'Direct functional loads axially, prevent PDL trauma and ceramic chipping, and maintain mirror-smooth surfaces that avoid opposing enamel wear.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'Crown',
    indications: [
      {
        fa: 'تحویل روکش/بریج ثابت، ترمیم‌های مستقیم اکلوزالی، پروتزهای متحرک یا بازبینی نقاط بلند پس از برطرف شدن بی‌حسی.',
        en: 'Delivery of crowns/FPDs, direct occlusal composites, removable prostheses, or post-anesthesia high-spot rechecks.',
      },
    ],
    contraindications: [
      {
        fa: 'سایش گسترده دندان‌های طبیعی سالم بدون مانت تشخیصی آرتیکولاتور و طرح جامع اکلوژن (تراش انتخابی کور)؛ یا تنظیم روی سرامیک نازک سمان‌نشده.',
        en: 'Non-selective grinding of natural dentition without diagnostic mounted occlusal analysis, or heavy adjustment on uncemented thin glass-ceramics.',
      },
    ],
    patientFactors: [
      {
        fa: 'در صورت عدم اطمینان بیمار زیر اثر بی‌حسی، قرار بازبینی کوتاه پس از رفع بی‌حسی ضروری است؛ ارزیابی تفاوت طرح اکلوژن در پروتز کامل در برابر دندان طبیعی/ثابت.',
        en: 'Verify subjective high-spot feedback once local anesthesia resolves if uncertain; tailor equilibration to fixed mutually protected vs. removable balanced schemes.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'پنس میلر نگهدارنده کاغذ کاربنی، فرز الماسی پرداخت بسیار ریز با توربین آب‌دار و کیت مرحله‌ای پالیش سرامیک/زیرکونیا یا کامپوزیت',
        en: 'Miller forceps, ultra-fine diamond finishing burs with copious water spray, and step-wise ceramic/zirconia/composite polishing kit',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'کاغذ/فویل کاربنی نازک دو رنگ (آبی/قرمز) و فویل شیم‌استاک (~۸–۱۲ میکرون)',
        en: 'Thin dual-color articulating paper/foil (blue/red) and ~8–12 µm shimstock foil',
      },
    ],
    materialRefs: ['mat-nanohybrid-comp'],
    equipmentPreparation: [
      {
        fa: 'خشک‌کردن دقیق سطوح با گاز و هوا پیش از علامت‌گذاری (زیرا رطوبت روی سرامیک صیقلی اثر جوهر کاذب می‌گذارد) و بررسی سرعت و کالیبراسیون رابرهای پالیش طبق IFU.',
        en: 'Dry occlusal surfaces thoroughly prior to marking (moisture smears false ink halos on glazed ceramic) and check polisher RPM ceiling in IFU.',
      },
    ],
    preparationChecklist: [
      {
        id: 'prostho-oa-p1',
        text: {
          fa: 'تایید طرح اکلوژن هدف (محافظت متقابل/گروه فانکشن در ثابت در برابر بالانس در دست‌دندان) و تست پایه شیم‌استاک روی دندان‌های مجاور',
          en: 'Confirm target occlusal scheme (mutually protected/group function vs. balanced denture) and test baseline adjacent shimstock hold',
        },
        sourceRef: 'okeson-occlusion',
        critical: true,
      },
      {
        id: 'prostho-oa-p2',
        text: {
          fa: 'خشک‌کردن کامل سطوح اکلوزالی و نصب کاغذ کاربنی دو رنگ در پنس میلر (رنگ اول برای MI، رنگ دوم برای حرکات جانبی/قدامی)',
          en: 'Dry teeth thoroughly and load dual-color articulating paper (color 1 for static MI, color 2 for excursive movements)',
        },
        instrumentRef: 'inst-mirror-pliers',
        sourceRef: 'okeson-occlusion',
      },
    ],
    procedureChecklist: [
      {
        id: 'prostho-oa-s1',
        text: {
          fa: 'علامت‌گذاری تماس استاتیک در وضعیت نشسته و کشف تماس‌های زودرس سنگین (نقطه مرکز سفید هاله‌دار یا علامت پهن منفرد)',
          en: 'Mark static MI taps in upright posture and locate premature bullseye marks or isolated broad ink smears',
        },
        sourceRef: 'okeson-occlusion',
      },
      {
        id: 'prostho-oa-s2',
        text: {
          fa: 'علامت‌گذاری حرکات جانبی راست/چپ و پروتروژن با رنگ دوم؛ شناسایی و حذف تداخلات سمت غیرکار و سمت کار بدون حذف نقاط MI لازم',
          en: 'Mark lateral and protrusive excursions in second color; eliminate non-working and working incline interferences while keeping MI stops',
        },
        sourceRef: 'okeson-occlusion',
        critical: true,
      },
      {
        id: 'prostho-oa-s3',
        text: {
          fa: 'اصلاح انتخابی شیب‌های تداخل‌کننده (نه صاف‌کردن نوک کاسپ حمایتی مگر در صورت پیش‌تماس در هر دو وضعیت) با فرز الماسی ریز و آب فراوان',
          en: 'Selectively adjust interfering inclines (preserve centric holding cusp tips unless high in both MI & excursions) under copious water cooling',
        },
        sourceRef: 'phillips-materials',
        critical: true,
      },
      {
        id: 'prostho-oa-s4',
        text: {
          fa: 'تایید تعادل شیم‌استاک بین ترمیم و دندان‌های مجاور، سپس پالیش مرحله‌ای سطح سایش‌خورده سرامیک/زیرکونیا تا صیقل آینه‌ای طبق IFU',
          en: 'Confirm balanced shimstock hold alongside adjacent natural teeth, then step-wise polish adjusted ceramic/zirconia per IFU',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'prostho-occlusal-adjust-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی: طرح‌های اکلوزالی و تفکیک تماس استاتیک از حرکات جانبی', en: '1. Overview: Occlusal Schemes & Static vs. Excursive Analysis' },
        body: {
          fa: 'تنظیم اکلوژن در پروتز ثابت و دندان طبیعی بر پایه اکلوژن متقابل محافظت‌شده (Mutually protected occlusion) است که در آن دندان‌های خلفی نیروهای محوری استاتیک MI را تحمل کرده و دندان‌های قدامی/کانین در حرکات جانبی و پروتروژن باعث دیسکلود شدن خلفی می‌شوند؛ در حالی که در دست‌دندان کامل از اکلوژن بالانس دوطرفه برای ممانعت از واژگونی بیس استفاده می‌شود (Okeson؛ GPT-10).',
          en: 'Equilibration of fixed restorations follows mutually protected occlusion—posterior teeth absorb axial centric stops while anterior/canine guidance discludes posterior teeth in excursions (or group function where indicated)—whereas complete dentures require bilateral balanced occlusion for base stability (Okeson 8th Ed.; GPT-10).',
        },
        clinicalNote: {
          fa: 'تست فویل شیم‌استاک (~۸ تا ۱۲ میکرون) روی دندان‌های طبیعی مجاور قبل و حین تنظیم تنها شاخص مطمئن است که نشان می‌دهد روکش جدید هنوز مانع بسته شدن کامل بقیه قوس می‌شود یا خیر.',
          en: 'Testing ~8–12 µm shimstock foil on adjacent natural teeth before and during equilibration objectively confirms whether the restoration prevents full arch closure.',
        },
        sourceIds: ['okeson-occlusion', 'gpt-10-2023', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اندیکاسیون‌ها و قوانین انتخابی تراش (حفظ کاسپ حمایتی)', en: '2. Indications & Selective Grinding Principles' },
        body: {
          fa: 'هر زمان ترمیم یا پروتزی مانع تماس همزمان دندان‌های مجاور در MI شده یا کشیدگی روی شیب‌های غیرکار (Balancing/Non-working) و کار ایجاد کند، تنظیم انتخابی لازم است؛ اصولاً به جای پهن‌کردن نوک کاسپ حمایتی، شیب‌های تداخل‌کننده یا عمق فوسا اصلاح می‌شوند (اگر نوک کاسپ فقط در MI یا فقط در حرکت جانبی بلند است).',
          en: 'Selective adjustment resolves premature centric stops and excursive interferences while preserving stable centric contacts: relieve interfering inclines or opposing fossae rather than flattening supporting cusp tips unless premature in both static MI and excursions.',
        },
        bullets: [
          {
            fa: 'در تداخلات سمت غیرکار (Non-working)، حذف کامل تماس روی شیب داخلی کاسپ باکال پایین / پالاتال بالا در پروتز ثابت اولویت فوری دارد زیرا گشتاور غیرمحوری مخربی بر روکش و مفصل وارد می‌کند.',
            en: 'Eliminate non-working interferences promptly in fixed restorations because they transmit destructive lateral torque.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'rosenstiel-prostho'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها و محدودیت‌های سایش خشک سرامیک', en: '3. Contraindications & Ceramic Dry-Grinding Risks' },
        body: {
          fa: 'سایش اکلوژن گسترده روی دندان‌های طبیعی سالم بدون کست مانت‌شده در آرتیکولاتور، یا سایش سنگین سرامیک زیرکونیا/پرسلن به صورت خشک و با فرز خشن ممنوع است، زیرا ریزترک حرارتی، افت استحکام خمشی و سطح زبر ساینده ایجاد می‌کند (Phillips).',
          en: 'Avoid unmounted equilibration of healthy natural dentitions and strictly prohibit dry coarse grinding of zirconia or porcelain, which induces thermal microcracks, phase stress, and abrasive surface roughness (Phillips).',
        },
        bullets: [
          {
            fa: 'اگر برای رفع ارتفاع بیش‌ازحد سرامیک مجبور به برداشت بیش از ضخامت ایمن دیواره‌اید (خطر سوراخ‌شدن متریال تا فلز یا کاهش زیر حد IFU)، روکش باید با لابراتوار تکرار شود.',
            en: 'If equilibration threatens minimum ceramic thickness in IFU or perforates the coping, remake the crown rather than risking catastrophic fracture.',
          },
        ],
        sourceIds: ['phillips-materials', 'okeson-occlusion', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، وضعیت نشسته و اثر بی‌حسی موضعی', en: '4. Upright Posture & Post-Anesthesia Verification' },
        body: {
          fa: 'بیمار در تمام زمان علامت‌گذاری باید در وضعیت عمودی نشسته باشد (وضعیت خوابیده فک پایین را به عقب می‌راند و تماس کاذب روی مارجین دیستال ایجاد می‌کند)؛ همچنین در صورت وجود بی‌حسی شدید و تردید بیمار، قرار بازبینی مجدد پس از برگشت حس در کلینیک برنامه‌ریزی می‌شود.',
          en: 'Seat the patient upright throughout marking (supine posture shifts closure posteriorly), and schedule a brief post-anesthesia occlusal recheck per clinic protocol whenever proprioception was numb.',
        },
        bullets: [
          {
            fa: 'از بیمار بخواهید به آرامی بدون فشار بیش‌ازحد دندان‌ها را روی هم بزند (Tap-tap) تا تغییر انحراف فک به علت درد یا فشار کشف شود.',
            en: 'Instruct gentle unforced tapping in MI to reveal initial prematurities before neuromuscular avoidance shifts the mandible.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی کاغذ کاربنی دو رنگ، شیم‌استاک و کیت پالیش', en: '5. Dual-Color Paper, Shimstock & Stepwise Polisher Prep' },
        body: {
          fa: 'استفاده از دو رنگ متمایز (مثلاً آبی برای MI و قرمز برای حرکات جانبی/قدامی)، نوار شیم‌استاک حدود ۸–۱۲ میکرون، فرز الماسی دانه‌بندی ریز/فوق‌ریز با آب فراوان و کیت پالیش مرحله‌ای زیرکونیا/پرسلن با سرعت مجاز در IFU ضروری است.',
          en: 'Prepare dual-color thin articulating films (static vs. excursive), ~8–12 µm shimstock foil, water-cooled fine diamond finishing burs, and multi-grit ceramic/zirconia polishers calibrated to IFU RPM limits.',
        },
        bullets: [
          {
            fa: 'روی سطوح براق زیرکونیا اگر جوهر کاغذ خشک اثر نگذاشت، دندان را کاملاً خشک کرده و از فویل کاربنی نازک با کیفیت بالا (مثل Bausch 40/12 µm یا فیلم سیلکی) استفاده کنید.',
            en: 'On glazed zirconia, dry surfaces meticulously and switch to fresh thin silk/film articulating foil for sharp ink transfer.',
          },
        ],
        sourceIds: ['rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. توالی تفکیک حرکات جانبی، تصحیح مرکزی و پالیش آینه‌ای', en: '6. Stepwise Excursive First / Static Check & Mirror Polish' },
        body: {
          fa: 'ابتدا نقاط تماس مرکزی با یک رنگ ثبت و سپس حرکات لغزشی چپ/راست و پروتروژن با رنگ دوم ثبت می‌شوند تا هر خط قرمز فراتر از نقطه آبی (تداخل جانبی/قدامی) شناسایی شود؛ پس از حذف تداخلات شیب‌دار و متعادل‌سازی نقاط مرکزی با تایید شیم‌استاک روی دندان‌های مجاور، سطح سایش‌خورده با چند گام رابر الماسه تا جلای آینه‌ای پالیش می‌شود.',
          en: 'Mark static MI in color 1, then excursive slides in color 2 so any non-MI excursive streak stands out clearly; selectively relieve interfering inclines and heavy centric bullseyes under water cooling until adjacent natural teeth hold shimstock evenly, then step-wise repolish every ground ceramic zone to mirror luster.',
        },
        bullets: [
          {
            fa: 'همواره بعد از سایش هر سطح، پیش از افزودن دوباره رنگ جدید، اثر رنگ قبلی را پاک کرده و خشک کنید تا علامت‌ها روی هم نریزند.',
            en: 'Wipe old ink off and dry surfaces between adjustment rounds so new marks remain unambiguous.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'phillips-materials'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت شیم‌استاک، نبود تداخل غیرکار و صیقل سطح', en: '7. Shimstock Hold, Excursive Freedom & Gloss QC' },
        body: {
          fa: 'دندان‌های مجاور در MI شیم‌استاک را محکم نگه دارند، در حرکات جانبی راهنمایی قدامی/کانین بدون کشیدگی روی روکش خلفی جدید عمل کند، بیمار احساس «بلندی» یا فشار یک‌طرفه نداشته باشد و زیر نور خشک هیچ نقطه زبر کدر روی سرامیک دیده نشود.',
          en: 'Adjacent teeth grip shimstock firmly in MI, anterior/canine guidance discludes posterior crowns cleanly (unless balanced denture), patient reports comfortable even contacts, and dry reflection shows zero matte ground ceramic zones.',
        },
        bullets: [
          {
            fa: 'در روکش سمانی یا پیچی متکی بر ایمپلنت، تماس مرکزی سبک در بستن ملایم و تماس متعادل فقط در فشار محکم به همراه حذف کامل تداخلات جانبی مدنظر قرار می‌گیرد.',
            en: 'For implant restorations, verify light centric clearance on gentle closure with balanced axial load only on firm clench and zero lateral interferences.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'phillips-materials'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع تنظیم اکلوژن', en: '8. Common Occlusal Adjustment Errors' },
        body: {
          fa: 'سایش یک‌جا و بی‌رویه کل تاج تا خروج کامل از اکلوژن (Infra-occlusion که باعث اکستروژن و اضافه بار همسایه‌ها می‌شود)، رها کردن سرامیک اصلاح‌شده بدون پالیش چندمرحله‌ای، سایش خشک زیرکونیا، و علامت‌گذاری در حالت خوابیده و خیس خطاهای شایع‌اند.',
          en: 'Grinding crowns completely out of centric contact (infra-occlusion), skipping multi-step ceramic repolishing (accelerating opposing enamel wear), dry grinding zirconia, and marking wet teeth supine are common errors.',
        },
        bullets: [
          {
            fa: 'اشتباه گرفتن اثر کاغذ کاربنی پهن ناشی از لغزش به جای نقطه واقعی تماس زودرس و سایش بخش اشتباه کاسپ.',
            en: 'Misinterpreting wide excursive ink smears on wet teeth and grinding stable centric holding cusps instead of inclines.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'phillips-materials'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. عیب‌یابی درد پس از تحویل، علامت‌ندادن زیرکونیا و بلندی دیررس', en: '9. Troubleshooting Post-Delivery PDL Pain & Non-Marking Zirconia' },
        body: {
          fa: 'اگر بیمار چند روز پس از تحویل با درد ضربه‌زدن (Percussion pain) مراجعه کرد، فوراً با کاغذ دو رنگ و وضعیت نشسته تداخلات جانبی پنهان و اکلوژن مرکزی را بررسی و اصلاح کنید (اغلب پس از رفع بی‌حسی انحراف مخفی خود را نشان می‌دهد)؛ روی زیرکونیای براق از خشک‌کردن کامل و کاغذ فیلمی نازک تازه استفاده کنید.',
          en: 'If post-delivery percussion tenderness develops, recheck upright MI and excursive streaks immediately using dry dual-color foil to clear subtle interferences masked earlier by anesthesia; dry glossy zirconia completely when ink fails to transfer.',
        },
        bullets: [
          {
            fa: 'در ترمیم کامپوزیتی تازه‌ای که پس از تنظیم هنوز احساس بلندی دارد، بررسی کنید آیا فلاش کامپوزیتی زیر شیار اکلوزالی یا کانتکت وجود دارد یا خیر.',
            en: 'On direct composites, inspect for subtle cured flash along marginal ridges before further occlusal grinding.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی چشم/گردوغبار سرامیک، خنک‌کننده آب و سایش مینای مقابل', en: '10. Ceramic Dust/Eye Safety, Coolant & Enamel Preservation' },
        body: {
          fa: 'سایش سرامیک و زیرکونیا باید همیشه با اسپری آب، ساکشن پرقدرت HVE، ماسک و عینک محافظ برای پرهیز از استنشاق ذرات سیلیکا/زیرکونیا و آسیب چشمی انجام شود؛ همچنین پالیش نهایی الزامی است تا مینای طبیعی مقابل ساییده نشود.',
          en: 'Adjust ceramics/zirconia solely with water coolant, HVE suction, eyewear, and masks to limit aerosolized silica/zirconia inhalation and thermal microcracks; mandatory repolishing protects opposing enamel from rapid abrasive wear.',
        },
        bullets: [
          {
            fa: 'تبعیت از حداکثر RPM رابرهای پالیش سرامیک در IFU برای جلوگیری از گرم‌شدن پالپ زیر روکش.',
            en: 'Respect polisher RPM limits in IFU to avoid frictional pulpal heating beneath crowns.',
          },
        ],
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'prostho-occlusal-adjust-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی تنظیم اکلوزالی، تست شیم‌استاک و بازبینی', en: '11. Documenting Equilibration, Shimstock & Follow-Up' },
        body: {
          fa: 'ثبت طرح اکلوژن برقرارشده، نواحی اصلاح‌شده در MI و حرکات جانبی، تایید نگهداری شیم‌استاک روی دندان‌های مجاور، تکمیل پالیش آینه‌ای سرامیک و برنامه بازبینی پس از بی‌حسی (در صورت لزوم) در پرونده بیمار الزامی است.',
          en: 'Record target occlusal scheme, adjusted static/excursive spots, adjacent natural-tooth shimstock confirmation, ceramic repolish completion, and any scheduled post-anesthesia occlusal recheck.',
        },
        bullets: [
          {
            fa: 'توصیه به بیمار برای تماس سریع در صورت احساس بلندی یا درد هنگام جویدن پس از رفع کامل بی‌حسی.',
            en: 'Instruct patient to return promptly if the bite feels high or tender once local anesthesia wears off.',
          },
        ],
        sourceIds: ['okeson-occlusion', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'prostho-oa-sec-1',
        title: { fa: 'بخش ۱: تعیین طرح اکلوژن، وضعیت نشسته و شیم‌استاک پایه', en: 'Section 1: Scheme Selection, Upright Posture & Baseline' },
        items: [
          {
            id: 'prostho-oa-c1',
            text: {
              fa: 'تایید طرح اکلوژن مناسب (اکلوژن محافظت‌شده متقابل در پروتز ثابت و دندان طبیعی در برابر بالانس در دست‌دندان کامل)',
              en: 'Confirm target occlusal scheme (mutually protected for natural/fixed vs. bilateral balanced for complete dentures)',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-oa-c2',
            text: {
              fa: 'نشاندن بیمار در وضعیت تقریباً عمودی (نه خوابیده) و ارزیابی وضعیت بی‌حسی یا نیاز به تعویق تنظیم ظریف',
              en: 'Seat patient upright (not supine) and confirm absence of profound numbness before definitive occlusal fine-tuning',
            },
            sourceRef: 'okeson-occlusion',
          },
          {
            id: 'prostho-oa-c3',
            text: {
              fa: 'ثبت نگهداری نوار نازک شیم‌استاک بین دندان‌های طبیعی مجاور در MI پیش از هرگونه سایش برای تعیین خط مبنا',
              en: 'Check baseline shimstock hold on adjacent natural teeth in MI prior to any adjustment to avoid infra-occlusion',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-oa-sec-2',
        title: { fa: 'بخش ۲: علامت‌گذاری دو رنگ و تراش انتخابی با آب فراوان', en: 'Section 2: Dual-Color Marking & Water-Cooled Relief' },
        items: [
          {
            id: 'prostho-oa-c4',
            text: {
              fa: 'خشک‌کردن کامل سطوح اکلوزال با هوا و رول پنبه/آیس‌ولیشن و ثبت تماس استاتیک MI با کاغذ نازک رنگ ۱ در پنس میلر',
              en: 'Dry occlusal surfaces thoroughly and record static MI stops with thin articulating paper (color 1) in Miller forceps',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-oa-c5',
            text: {
              fa: 'ثبت حرکات جانبی (کارگر و غیرکارگر) و پروتروژیف با رنگ ۲ برای تفکیک واضح نقاط مرکزی MI از شیب تداخل‌کننده',
              en: 'Mark lateral (working/nonworking) and protrusive excursions in color 2 to isolate interferences from centric stops',
            },
            instrumentRef: 'inst-mirror-pliers',
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-oa-c6',
            text: {
              fa: 'سایش محافظه‌کارانه شیب‌های تداخل‌کننده (نه حذف کاسپ حمایتی لازم) با فرز الماسی ریز، اسپری آب فراوان و HVE',
              en: 'Selectively reduce interfering inclines (preserve required centric stops) using fine diamond, copious water spray & HVE',
            },
            sourceRef: 'phillips-materials',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-oa-sec-3',
        title: { fa: 'بخش ۳: تایید تعادل شیم‌استاک و پالیش آینه‌ای سرامیک', en: 'Section 3: Shimstock Equilibrium & Mirror Ceramic Polish' },
        items: [
          {
            id: 'prostho-oa-c7',
            text: {
              fa: 'تایید تماس‌های همزمان، یکنواخت و بدون تداخل در سمت غیرکارگر و بازیابی نگهداری شیم‌استاک در دندان‌های مجاور',
              en: 'Verify even bilateral centric stops, absent nonworking/protrusive clashes, and restored shimstock hold across the arch',
            },
            sourceRef: 'okeson-occlusion',
            critical: true,
          },
          {
            id: 'prostho-oa-c8',
            text: {
              fa: 'پرسش دقیق از بیمار درباره احساس برخورد همزمان و راحتی بستن فک در حرکات جویدن طبیعی',
              en: 'Confirm patient tactile comfort and synchronous bilateral closure without awareness of a high spot',
            },
            sourceRef: 'okeson-occlusion',
          },
          {
            id: 'prostho-oa-c9',
            text: {
              fa: 'پالیش مرحله‌ای کامل تمام سطوح سرامیکی/زیرکونیا یا کامپوزیت سایش‌یافته با کیت الماسی مجاز و سرعت RPM مطابق IFU',
              en: 'Stepwise mirror-polish all ground ceramic, zirconia, or composite surfaces within diamond polisher IFU RPM limits',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'prostho-oa-sec-4',
        title: { fa: 'بخش ۴: ایمنی، بازبینی پیگیری و مستندسازی پرونده', en: 'Section 4: Safety, Post-Visit Check & Documentation' },
        items: [
          {
            id: 'prostho-oa-c10',
            text: {
              fa: 'بازرسی نبود زبری لبه، ترک ظاهری یا خروج روکش/ترمیم از اکلوژن (Infra-occlusion) و بررسی وضعیت پریودنتال لقی',
              en: 'Inspect ground surfaces for smoothness, rule out infra-occlusion, and note any baseline tooth fremitus/mobility',
            },
            sourceRef: 'okeson-occlusion',
          },
          {
            id: 'prostho-oa-c11',
            text: {
              fa: 'ارائه دستور بازبینی به بیمار در صورت احساس بلندی بایت یا حساسیت به ضربه پس از رفع کامل بی‌حسی',
              en: 'Instruct patient to return promptly if high bite or percussion tenderness is felt once anesthesia wears off',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
          {
            id: 'prostho-oa-c12',
            text: {
              fa: 'ثبت طرح اکلوژن، سطوح اصلاح‌شده، تایید شیم‌استاک، پالیش نهایی سرامیک و توصیه پیگیری در پرونده بیمار',
              en: 'Document occlusal scheme, adjusted inclines, shimstock confirmation, ceramic polishing, and follow-up plan in chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'نگهداری شیم‌استاک توسط دندان‌های طبیعی مجاور در MI، حذف تداخلات غیرکار/قدامی ناخواسته و صیقل کامل سطوح سرامیکی.',
        en: 'Adjacent teeth hold shimstock in MI, unwanted excursive interferences eliminated, and adjusted ceramic polished to mirror gloss.',
      },
    ],
    safetyNotes: [
      {
        fa: 'سایش سرامیک/زیرکونیا منحصراً با آب فراوان و HVE انجام شود و پس از تنظیم برای حفاظت مینای دندان مقابل کامل پالیش گردد.',
        en: 'Grind ceramics/zirconia only with water cooling and HVE, and always repolish to prevent opposing enamel wear.',
      },
    ],
    warnings: [
      {
        fa: 'حذف کامل تماس مرکزی تا Infra-occlusion یا سایش خشک زیرکونیا باعث اکستروژن، اضافه بار همسایه یا ترک سرامیک می‌شود.',
        en: 'Taking crowns out of centric contact or dry-grinding zirconia induces neighbor overload, extrusion, or ceramic microcracks.',
      },
    ],
    commonMistakes: [
      {
        fa: 'علامت‌گذاری در حالت خوابیده یا خیس، صاف‌کردن کاسپ حمایتی به جای شیب تداخل‌کننده و پالیش‌نکردن سرامیک.',
        en: 'Marking wet teeth supine, flattening centric holding cusps instead of inclines, and leaving adjusted ceramic rough.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در درد ضربه‌زدن پس از تحویل، مجدداً در وضعیت نشسته و بدون بی‌حسی با فویل نازک دو رنگ تداخل جانبی پنهان را کنترل کنید.',
        en: 'For post-delivery percussion pain, re-test upright without anesthesia using dry thin dual-color foil for subtle excursive hits.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت طرح اکلوژن، نقاط اصلاح‌شده، تایید شیم‌استاک، پالیش و آموزش پیگیری در پرونده.',
        en: 'Record occlusal scheme, adjusted zones, shimstock confirmation, polishing, and follow-up guidance.',
      },
    ],
    sourceIds: ['okeson-occlusion', 'gpt-10-2023', 'phillips-materials', 'rosenstiel-prostho', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['occlusion', 'equilibration', 'shimstock', 'articulating paper', 'mutually protected', 'تنظیم اکلوژن'],
  }),
];
