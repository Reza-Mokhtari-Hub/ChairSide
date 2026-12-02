import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ORAL_SURGERY_GUIDES_PART3: ClinicalGuide[] = [
  // =========================================================================
  // 8. surg-implant-prep
  // =========================================================================
  buildGuide({
    id: 'surg-implant-prep',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-implant-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی جراحی ایمپلنت دندانی، تصویربرداری و ایمنی استریل',
      en: 'Dental Implant Surgery Preparation & Aseptic Readiness',
    },
    englishTerminology: 'CBCT Planning, Sterile Room Readiness & Thermal Protection',
    summary: {
      fa: 'مرجع آموزشی آماده‌سازی اتاق استریل جراحی ایمپلنت، کالیبراسیون موتور (Physiodispenser) و هندپیس ۲۰:۱، شستشوی سالین استریل خنک بای‌پس‌شده از یونیت (CDC)، ارزیابی سه‌بعدی CBCT (توصیه AAOMR 2012) برای محافظت از عصب IAN/منتیال و سینوس، پیشگیری از آسیب حرارتی استخوان، آزمایش گاید جراحی و ثبت کارت ردیابی Lot/REF ایمپلنت.',
      en: 'Educational reference covering aseptic implant room staging, physiodispenser and 20:1 handpiece readiness, CDC sterile chilled-saline delivery bypassing unit waterlines, AAOMR 2012 CBCT site assessment for neurovascular/sinus safety, thermal bone protection principles, guide verification, and implant Lot/REF traceability. Does not replace supervised implant surgery training.',
    },
    description: {
      fa: 'راهنمای آموزشی غیرعملکردی برای آماده‌سازی کامل سخت‌افزاری، استریل و تشخیصی پیش از جراحی جایگذاری ایمپلنت دندانی، تبیین اصول حفاظت حرارتی و آناتومیک و معیارهای ارجاع تخصصی بدون ارائه دستورالعمل اجرایی دریل‌کردن استئوتومی.',
      en: 'Non-instructional educational and readiness guide for implant operatory asepsis, CBCT anatomical review, thermal bone protection, inventory verification, and complication escalation without providing step-by-step osteotomy drilling execution recipes.',
    },
    purpose: {
      fa: 'تضمین زنجیره استریل، خنک‌کنندگی مطمئن استخوان با سالین استریل، تایید انطباق پلان سه‌بعدی CBCT و موجودی کامل فیکسچر/قطعات رزرو پیش از شروع مداخله توسط جراح واجد صلاحیت.',
      en: 'Ensure surgical asepsis, reliable sterile saline cooling, verified 3D CBCT safety planning, and complete primary/backup fixture inventory before intervention by a credentialed clinician.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 35,
    icon: 'Scissors',
    indications: [
      {
        fa: 'آماده‌سازی اتاق، تجهیزات و مدارک تشخیصی برای جراحی جایگذاری ایمپلنت دندانی تک‌واحدی، چندواحدی یا هدایت‌شده دیجیتال پس از تایید طرح پروتزی-جراحی و حجم استخوان در تصویربرداری مقطعی (CBCT) توسط تیم واجد صلاحیت.',
        en: 'Operatory, hardware, and diagnostic staging for single-unit, multi-unit, or computer-guided implant placement following prosthetically driven planning and cross-sectional CBCT confirmation by credentialed clinicians.',
      },
    ],
    contraindications: [
      {
        fa: 'کمبود حجم استخوانی یا مجاورت پرخطر با کانال عصب آلوئولار تحتانی، لوپ قدامی منتال، کف سینوس ماگزیلا یا ریشه‌های مجاور بدون بازسازی/طرح تخصصی؛ اختلال در استریلیتی، قطع یا نقص خط شستشوی سالین استریل؛ یا شرایط سیستمیک کنترل‌نشده (دیابت کنترل‌نشده، داروهای پرخطر MRONJ مطابق AAOMS 2022، پرتودرمانی اخیر سر و گردن).',
        en: 'Inadequate bone volume or unsafe proximity to IAN, mental loop, maxillary sinus, or adjacent roots without specialist planning; compromised asepsis or unprimed sterile cooling; or unaddressed systemic risks (uncontrolled diabetes, high-risk MRONJ agents per AAOMS 2022, prior jaw radiation).',
      },
    ],
    patientFactors: [
      {
        fa: 'مرور شرح حال پزشکی و عوامل خطر شکست یا عارضه ایمپلنت: دیابت و کنترل قند خون، مصرف دخانیات/سیگار، سابقه بیماری پریودنتال فعال (نیازمند کنترل پیش از جراحی)، داروهای ضدانعقاد، داروهای مرتبط با MRONJ (AAOMS 2022) و پرتودرمانی سر و گردن.',
        en: 'Screen medical/implant risk modifiers: glycemic control, tobacco use, untreated periodontal disease (stabilize prior to surgery), antithrombotics, MRONJ-associated medications (AAOMS 2022), and head-and-neck irradiation.',
      },
      {
        fa: 'بررسی میزان بازشدن دهان (Interarch space) متناسب با طول دریل‌ها، سر هندپیس ریداکشن ۲۰:۱ و آستین گاید جراحی به‌ویژه در نواحی مولر خلفی.',
        en: 'Verify adequate interarch vertical clearance for surgical drills, 20:1 contra-angle head, and guided-surgery sleeves, especially in posterior molar regions.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'موتور ایمپلنت (Physiodispenser) کالیبره‌شده و هندپیس جراحی ریداکشن ۲۰:۱ استریل بدون دمیدن هوا به میدان عمل',
        en: 'Calibrated implant motor (physiodispenser) and sterile 20:1 reduction surgical contra-angle handpiece',
      },
      {
        fa: 'کیت جراحی اختصاصی برند ایمپلنت (دریل‌های نشانگر/گشادکننده تیز در حد مجاز IFU، پین‌های موازی، گیج عمق، رچت تورک کالیبره‌شده)',
        en: 'Brand-specific sterile surgical kit (sharp drills within IFU reuse limit, paralleling pins, depth gauge, calibrated torque wrench)',
      },
      {
        fa: 'ست جراحی فلپ/بخیه استریل، شان جراحی کامل بیمار و کاور استریل شیلنگ و هندپیس',
        en: 'Sterile flap/suturing cassette, full surgical patient drapes, and sterile motor/hose sleeves',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-periotome'],
    materials: [
      {
        fa: 'تیوبنگ شستشوی استریل یک‌بارمصرف و نرمال سالین استریل خنک (تحویل اختصاصی بای‌پس‌شده از یونیت طبق CDC)',
        en: 'Single-use sterile irrigation tubing set and chilled sterile normal saline (dedicated sterile delivery bypassing unit waterlines per CDC)',
      },
      {
        fa: 'فیکسچرهای استریل با قطر/طول پلن‌شده + سایزهای جایگزین رزرو، کاور اسکرو / هیلینگ اباتمنت و گاید جراحی ضدعفونی/استریل‌شده متناسب با IFU',
        en: 'Planned sterile implant fixtures plus backup sizes, cover screws/healing abutments, and surgical guide processed per IFU',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'نصب ست سرم استریل روی پمپ فیزیودیسپنسر، پوشاندن شیلنگ موتور با کاور استریل، پرایم کردن کامل لوله با سالین استریل خنک، تست جریان پاشش خروجی از هد ۲۰:۱ و بررسی آزمایشی نشست کامل گاید جراحی پیش از شروع.',
        en: 'Mount single-use sterile tubing on the physiodispenser pump, apply sterile motor sleeve, prime with chilled sterile saline, test coolant flow at the 20:1 head, and verify surgical guide seating prior to surgery.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-imp-p1',
        text: {
          fa: 'بازخوانی تصویربرداری مقطعی CBCT (مطابق AAOMR 2012) جهت تایید حجم استخوان، ابعاد ایمپلنت و حاشیه ایمنی لحاظ‌کننده طول نوک دریل از عصب IAN/لوپ منتال و کف سینوس',
          en: 'Review cross-sectional CBCT plan (per AAOMR 2012) confirming bone volume, fixture sizing, and clinician-verified safety buffers accounting for drill-tip length above IAN/mental loop/sinus',
        },
        sourceRef: 'aaomr-2012-cbct',
        critical: true,
      },
      {
        id: 'surg-imp-p2',
        text: {
          fa: 'بررسی تاریخ انقضا و سلامت بسته استریل فیکسچر هدف، آماده‌بودن سایزهای رزرو و امتحان نشست کامل گاید جراحی در دهان پیش از برش',
          en: 'Inspect fixture sterile seals/expiry, confirm backup fixture sizes, and verify passive intraoral surgical guide seating via inspection windows',
        },
        sourceRef: 'misch-implant',
        critical: true,
      },
      {
        id: 'surg-imp-p3',
        text: {
          fa: 'تجهیز میدان استریل (شان بیمار، کاور موتور، پوشش تیم جراحی) و پرایم سالین استریل خنک روی موتور ایمپلنت با تست پاشش خروجی (CDC)',
          en: 'Establish full surgical asepsis (drapes, motor sleeves) and prime chilled sterile saline through the physiodispenser verifying coolant flow (CDC)',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-imp-s1',
        text: {
          fa: 'اجرای تایم‌اوت بالینی (بیمار، ناحیه دندانی، شماره/سایز فیکسچر و رضایت آگاهانه) و تایید نظارت یا صلاحیت جراحی پیش از بی‌حسی',
          en: 'Complete clinical time-out (patient, site, planned fixture specs, consent) and confirm surgical privileges/supervision',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
      {
        id: 'surg-imp-s2',
        text: {
          fa: 'رعایت اصول حفاظت حرارتی استخوان (جریان مداوم سالین استریل خنک، دریل‌های تیز در محدوده مصرف مجاز IFU، تنظیم RPM و گشتاور مطابق سیستم ایمپلنت)',
          en: 'Enforce osseous thermal protection (continuous chilled sterile saline, sharp drills within IFU cycle limits, and brand-IFU RPM/torque limits)',
        },
        sourceRef: 'eriksson-1983-thermal-bone',
        critical: true,
      },
      {
        id: 'surg-imp-s3',
        text: {
          fa: 'انتقال تمام‌آسپتیک فیکسچر بدون تماس با بزاق، پوست یا دستکش غیراستریل و پایش گشتاور ثبات اولیه در محدوده تعریف‌شده IFU سیستم',
          en: 'Maintain strict aseptic fixture transfer avoiding saliva/skin contact and monitor primary stability torque against system IFU bounds',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'surg-imp-s4',
        text: {
          fa: 'تایید کنترل کیفی موقعیت سه‌بعدی با تصویربرداری پس از جایگذاری طبق طرح بالینی و الصاق برچسب‌های Lot/REF در پرونده و کارت ایمپلنت',
          en: 'Obtain clinician-indicated postoperative radiograph confirming fixture position/seating and archive official Lot/REF labels in chart and implant passport',
        },
        sourceRef: 'misch-implant',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surg-implant-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی و مرزهای صلاحیت در جراحی ایمپلنت', en: '1. Educational Overview & Scope of Credentialed Training' },
        body: {
          fa: 'جراحی کاشت ایمپلنت دندانی یک اقدام تهاجمی دقیق متکی بر طرح درمان پروتزی-محور، ارزیابی تصویربرداری مقطعی، استریلیزاسیون سطح جراحی و حفاظت بیولوژیک از استخوان و ساختارهای عصبی-سینوسی است. انجام عملی استئوتومی و جایگذاری فیکسچر مستلزم آموزش تخصصی معتبر، صلاحیت بالینی و نظارت حرفه‌ای بوده و این مرجع صرفاً برای آماده‌سازی ایمن و شناخت اصول علمی طراحی شده است.',
          en: 'Dental implant placement combines prosthetically driven diagnosis, cross-sectional imaging analysis, strict surgical asepsis, and biologic bone protection. Actually performing osteotomies and placing fixtures requires formal surgical/implant training, clinical privileges, and supervision; this guide provides educational and readiness standards rather than an unsupervised operative manual.',
        },
        sourceIds: ['misch-implant', 'aaomr-2012-cbct'],
      },
      {
        id: 'surg-implant-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. مبانی تشخیصی و تصویربرداری مقطعی CBCT (بیانیه AAOMR 2012)', en: '2. Diagnostic Planning & AAOMR 2012 Cross-Sectional Imaging' },
        body: {
          fa: 'بر اساس بیانیه موضعی انجمن رادیولوژی دهان و فک و صورت آمریکا (AAOMR 2012)، تصویربرداری مقطعی (Cross-sectional) برای ارزیابی دقیق تمام نواحی نامزد ایمپلنت توصیه می‌شود و CBCT روش انتخابی تصویربرداری سه‌بعدی است. CBCT ابعاد واقعی باکولینگوال و عمودی ریج، تقعرهای آناتومیک (مانند حفره ساب‌مندیبولار) و موقعیت عصب IAN و سینوس ماگزیلا را آشکار می‌سازد.',
          en: 'Per the 2012 AAOMR position statement, cross-sectional imaging is recommended for implant site assessment, with CBCT serving as the imaging method of choice. Three-dimensional CBCT clarifies buccolingual ridge width, lingual undercuts, bone quality contours, and spatial relationships to neurovascular canals and the maxillary sinus.',
        },
        sourceIds: ['aaomr-2012-cbct', 'white-pharoah-rad', 'misch-implant'],
      },
      {
        id: 'surg-implant-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. کنتراندیکاسیون‌ها، خطرات سیستمیک و موانع آناتومیک', en: '3. Systemic Risks, Anatomical Barriers & Contraindications' },
        body: {
          fa: 'شرایط سیستمیک کنترل‌نشده مانند دیابت تنظیم‌نشده، مصرف سیگار سنگین، عفونت فعال پریودنتال/اندودانتیک در دندان‌های مجاور، سابقه پرتودرمانی فکین و مصرف دوزهای پرخطر داروهای ضدتحلیل استخوان/ضدآنژیوژنز (خطر MRONJ طبق AAOMS 2022) نیازمند ارزیابی دقیق بین‌رشته‌ای یا تعویق درمان هستند. همچنین کمبود استخوان با ریسک آسیب به عصب یا سینوس بدون بازسازی و طرح تخصصی، یا نقص زنجیره استریل/خنک‌کنندگی مانع ادامه اقدام است.',
          en: 'Uncontrolled diabetes, heavy smoking, untreated adjacent periodontal/endodontic infection, prior therapeutic jaw irradiation, and high-risk MRONJ pharmacotherapy (AAOMS 2022) carry elevated complication risks requiring interprofessional review or deferral. Proceeding despite insufficient bone near vital structures without specialist augmentation planning, or with compromised asepsis/coolant flow, is contraindicated.',
        },
        sourceIds: ['aaoms-mronj-2022', 'misch-implant', 'little-falace'],
      },
      {
        id: 'surg-implant-prep-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ارزیابی بیمار، فاصله دسترسی خلفی و هماهنگی پروتزی', en: '4. Patient Assessment, Interarch Clearance & Prosthetic Alignment' },
        body: {
          fa: 'ارزیابی پیش از عمل شامل بررسی فضای افقی و عمودی رستوریشن، هماهنگی اکلوژن مقابل، سلامت مخاط کراتینیزه، فضای بازشدن دهان جهت جایگیری هندپیس ۲۰:۱ و طول دریل‌ها (و به‌خصوص آستین‌های بلندتر در جراحی با گاید)، و اطمینان از عدم ابتلا به بیماری فعال لثه است. در بیماران دارای ریسک خونریزی، پروتکل هموستاز و مشورت پزشکی مطابق راهنمای ADA پیش‌بینی می‌شود.',
          en: 'Preoperative evaluation verifies interarch restorative space, opposing occlusion, keratinized mucosa, periodontal stability, and vertical mouth opening sufficient for 20:1 handpieces, surgical drills, and guided-surgery sleeves posteriorly. Antithrombotic risks are reviewed per ADA guidance.',
        },
        sourceIds: ['misch-implant', 'ada-antithrombotics'],
      },
      {
        id: 'surg-implant-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی اتاق استریل، فیزیودیسپنسر و سالین استریل (CDC)', en: '5. Aseptic Room Setup, Physiodispenser & CDC Sterile Cooling' },
        body: {
          fa: 'کلیه اقدامات جراحی درگیرکننده استخوان باز نیازمند محیط استریل و کاربرد نرمال سالین یا آب استریل از طریق سیستم تحویل استریل مجزا از خطوط آب عادی یونیت هستند (CDC 2003 / 2016). تیوبنگ یک‌بارمصرف پمپ فیزیودیسپنسر با سالین استریل خنک پرایم شده و خروجی آن روی هد ۲۰:۱ تست می‌شود؛ شیلنگ و میکروموتور با کاور استریل پوشانده شده و عملکرد رچت تورک و فیکسچرهای رزرو تایید می‌گردد.',
          en: 'Oral surgical procedures exposing bone require sterile surgical saline or sterile water delivered via a dedicated sterile delivery system bypassing conventional dental unit waterlines (CDC 2003/2016). Prime single-use irrigation tubing with chilled sterile saline, confirm flow through the sterile 20:1 contra-angle, sleeve the micromotor hose, and verify calibrated torque instruments and backup fixtures.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection', 'misch-implant'],
      },
      {
        id: 'surg-implant-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. مفاهیم حفاظت حرارتی استخوان و اصول آماده‌سازی استئوتومی', en: '6. Thermal Bone Protection Rationale & Preparation Concepts' },
        body: {
          fa: 'در پژوهش کلاسیک حیوانی اریکسون و آلبرکتسون (۱۹۸۳، میکروسکوپ حیاتی استخوان خرگوش)، دمای ۴۷ درجه سانتی‌گراد به مدت یک دقیقه به عنوان آستانه آزمایشگاهی آسیب حرارتی به بازسازی استخوان گزارش شد (رکورد کتابشناختی تاییدشده). از نظر مفهومی، جراحی ایمپلنت برای پیشگیری از نکروز حرارتی بر دریل‌های تیز (تعویض به‌موقع طبق تعداد چرخه مجاز در IFU برند)، سرعت چرخش و گشتاور مطابق بروشور هر سیستم، شستشوی پیوسته سالین خنک و اجتناب از فشار پیوسته استفاده می‌کند؛ توالی دقیق دریل‌کردن منحصراً در حیطه جراح آموزش‌دیده و بر اساس کاتالوگ همان برند است.',
          en: 'In Eriksson & Albrektsson (1983, rabbit vital-microscopic study; bibliographic record verified), heating cortical bone to 47°C for 1 minute marked an experimental threshold for thermal osseous injury. Conceptually, implant preparation protects osteogenic bone viability through sharp drills retired within brand IFU cycle limits, copious continuous chilled sterile irrigation, intermittent drill motion, and brand-IFU RPM/torque settings; operative drilling must only be executed by formally trained clinicians.',
        },
        sourceIds: ['eriksson-1983-thermal-bone', 'misch-implant', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-implant-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. کنترل کیفیت حین و پس از کاشت و ردیابی ایمپلنت', en: '7. Intra/Post-Placement Quality Control & Implant Traceability' },
        body: {
          fa: 'کنترل کیفیت در آماده‌سازی و ارزیابی پس از کاشت شامل تایید نشست بی‌لقی گاید جراحی پیش از برش، حفظ پاکیزگی سطح فیکسچر بدون تماس با بزاق یا مخاط، پایش ثبات اولیه (Primary stability) مطابق حدود اعلام‌شده در IFU برند، بررسی توازی/فاصله ایمنی با ساختارهای مجاور در رادیوگرافی کنترلی و ثبت برچسب‌های Lot/REF در کارت ایمپلنت بیمار است.',
          en: 'Quality verification comprises confirming passive surgical guide seating prior to incision, zero salivary contamination of the sterile implant surface, assessing primary insertion torque against system IFU bounds, verifying radiographically safe alignment post-placement, and recording Lot/REF labels in both chart and patient implant passport.',
        },
        sourceIds: ['misch-implant', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-implant-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای شایع آماده‌سازی، حرارتی و تصویربرداری', en: '8. Common Preparation, Thermal & Imaging Errors' },
        body: {
          fa: 'شروع کار بدون تست جریان شستشوی سالین روی هندپیس ۲۰:۱، استفاده از دریل‌های کندشده خارج از محدوده مصرف مجاز IFU، تکیه بر فاصله‌گذاری فرضی یا نادیده گرفتن طول نوک Y دریل (Drill tip length) فراتر از طول اسمی فیکسچر و حاشیه خطای CBCT، استفاده از سرم غیراستریل یونیت، و نداشتن سایزهای رزرو ایمپلنت از خطاهای بحرانی محسوب می‌شوند.',
          en: 'Beginning without verifying coolant flow through the 20:1 head, reusing dull drills beyond brand IFU cycle limits, ignoring drill-tip length beyond nominal implant depth or CBCT error buffers, irrigating with non-sterile dental unit water, and lacking backup fixture sizes are critical preventable errors.',
        },
        sourceIds: ['misch-implant', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-implant-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. تشخیص عوارض و معیارهای ارجاع (قطع جریان، کمبود ثبات، حس عصبی)', en: '9. Complication Recognition & Escalation Criteria' },
        body: {
          fa: 'قطع جریان سالین، برخورد یا سوراخ‌شدگی احتمالی دیواره استخوانی یا کف سینوس، ثبات اولیه ناکافی در استخوان بسیار نرم یا گشتاور بیش‌ازحد فشارنده نیازمند توقف و تصمیم‌گیری تخصصی توسط جراح واجد صلاحیت (طبق گزینه‌های پروتکل IFU سیستم یا پیوند/تاخیر بارگذاری) هستند. پس از جراحی، هرگونه بی‌حسی یا پارستزی جدید در لب، چانه یا زبان یا علائم عفونت حاد نیازمند ارزیابی فوری و ارجاع تخصصی است.',
          en: 'Coolant interruption, unexpected cortical/sinus perforation, insufficient primary stability, or excessive insertion torque requires immediate pause and credentialed surgical management per system IFU (e.g., submerged healing or staging). Postoperatively, any new lip/chin/tongue paresthesia or acute infection demands urgent clinician/OMS reassessment.',
        },
        sourceIds: ['misch-implant', 'hupp-oral-surgery', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-implant-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. حفاظت عصب آلوئولار تحتانی، لوپ منتال و ایمنی استریل', en: '10. IAN/Mental Loop Protection & Surgical Asepsis Safety' },
        body: {
          fa: 'حاشیه ایمنی جراحی بالای کانال عصب آلوئولار تحتانی، لوپ قدامی عصب منتال و کف سینوس باید توسط جراح روی CBCT محاسبه شود و همواره عدم قطعیت اندازه‌گیری مقطعی و اضافه-طول نوک برنده دریل (که در IFU هر کیت متفاوت است) لحاظ گردد؛ هیچ عدد ثابتی جایگزین محاسبه اختصاصی بیمار و کاتالوگ کیت نمی‌شود. همچنین زنجیره آسپتیک کامل سطح ایمپلنت برای پیشگیری از شکست زودرس اُستئواینتگریشن حیاتی است.',
          en: 'Surgical safety margins above the IAN, anterior mental loop, and sinus floor must be calculated individually on CBCT by the credentialed clinician, accounting for imaging measurement tolerance and the specific drill kit’s apical tip offset (per IFU)—no single fixed millimeter rule substitutes for kit-specific planning. Strict surface asepsis prevents early microbial contamination and osseointegration failure.',
        },
        sourceIds: ['aaomr-2012-cbct', 'misch-implant', 'manufacturer-ifu-unverified', 'cdc-2003'],
      },
      {
        id: 'surg-implant-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی سیستم ایمپلنت، برچسب‌های Lot/REF و پیگیری', en: '11. Documenting Implant Specs, Lot/REF Traceability & Follow-Up' },
        body: {
          fa: 'ثبت کامل برند، سری محصول، قطر، طول، موقعیت دندانی، شماره لات و REF فیکسچر و کاور اسکرو یا هیلینگ اباتمنت (هم در پرونده و هم در کارت ایمپلنت بیمار)، گشتاور نهایی گزارش‌شده، پیوند همزمان در صورت انجام، رادیوگرافی پایانی و زمان‌بندی پیگیری الزامی است.',
          en: 'Record manufacturer, system line, diameter, length, tooth site, Lot/REF stickers for both fixture and cover screw/healing cap (chart plus patient implant passport), insertion torque, concomitant grafting, postoperative imaging, and clinician follow-up dates.',
        },
        sourceIds: ['misch-implant', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-imp-sec-1',
        title: { fa: 'بخش ۱: ارزیابی پزشکی، CBCT و تایم‌اوت بالینی', en: 'Section 1: Medical Risk, CBCT Plan & Clinical Time-Out' },
        items: [
          {
            id: 'surg-imp-c1',
            text: {
              fa: 'بررسی عوامل خطر سیستمیک و دهانی (دیابت، سیگار، پریودنتال، ضدانعقادها، داروهای MRONJ طبق AAOMS 2022) و تایید فضای بازشدن دهان',
              en: 'Review systemic/oral risk modifiers (diabetes, smoking, periodontal health, antithrombotics, MRONJ per AAOMS 2022) and vertical clearance',
            },
            sourceRef: 'aaoms-mronj-2022',
            critical: true,
          },
          {
            id: 'surg-imp-c2',
            text: {
              fa: 'بازبینی CBCT (AAOMR 2012) جهت تایید حجم استخوان و محاسبه حاشیه ایمنی جراح بالای IAN، لوپ منتال و سینوس با لحاظ طول نوک دریل',
              en: 'Review CBCT (AAOMR 2012) confirming bone volume and clinician-calculated buffers above IAN/mental loop/sinus including drill-tip offset',
            },
            sourceRef: 'aaomr-2012-cbct',
            critical: true,
          },
          {
            id: 'surg-imp-c3',
            text: {
              fa: 'اجرای تایم‌اوت بالینی (هویت بیمار، ناحیه جراحی، ابعاد فیکسچر هدف، رضایت آگاهانه مکتوب و تایید نظارت/صلاحیت جراحی)',
              en: 'Execute clinical time-out (patient identity, surgical site, planned fixture specs, signed consent, and surgical privileges/supervision)',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-imp-sec-2',
        title: { fa: 'بخش ۲: آماده‌سازی استریل فیزیودیسپنسر، سالین و قطعات', en: 'Section 2: Sterile Physiodispenser, Saline & Fixture Readiness' },
        items: [
          {
            id: 'surg-imp-c4',
            text: {
              fa: 'ایجاد زنجیره استریل جراحی (شان بیمار، کاور استریل شیلنگ موتور) و پرایم سالین استریل خنک بای‌پس‌شده از یونیت روی هندپیس ۲۰:۱ (CDC)',
              en: 'Establish surgical draping/motor sleeves and prime chilled sterile saline bypassing dental unit waterlines through the 20:1 head (CDC)',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-imp-c5',
            text: {
              fa: 'بررسی تیز بودن و تعداد دفعات مجاز مصرف دریل‌ها، تنظیم RPM و حداکثر تورک موتور مطابق IFU سیستم ایمپلنت',
              en: 'Verify drill sharpness/reuse limits and set motor RPM and torque parameters strictly per the implant system IFU',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
          {
            id: 'surg-imp-c6',
            text: {
              fa: 'بررسی سلامت و انقضای فیکسچر اصلی + سایزهای رزرو و امتحان نشست کامل گاید جراحی در دهان پیش از شروع',
              en: 'Verify sterile expiry of primary plus backup fixtures and confirm passive intraoral surgical guide seating prior to incision',
            },
            sourceRef: 'misch-implant',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-imp-sec-3',
        title: { fa: 'بخش ۳: پایش حفاظت حرارتی، آسپسی و عوارض حین عمل', en: 'Section 3: Thermal Protection, Asepsis & Intra-Op Escalation' },
        items: [
          {
            id: 'surg-imp-c7',
            text: {
              fa: 'تداوم جریان آزاد سالین استریل خنک برای پیشگیری از آسیب حرارتی استخوان (توقف فوری در صورت انسداد جریان)',
              en: 'Maintain continuous chilled sterile saline flow to prevent osseous thermal injury (halt immediately if coolant flow drops)',
            },
            sourceRef: 'eriksson-1983-thermal-bone',
            critical: true,
          },
          {
            id: 'surg-imp-c8',
            text: {
              fa: 'حفظ تماس‌نداشتن سطح فیکسچر استریل با بزاق، پوست یا دستکش غیراستریل هنگام انتقال به محل استئوتومی',
              en: 'Enforce zero contact between sterile implant fixture surface and saliva, skin, or unsterile gloves during delivery',
            },
            sourceRef: 'misch-implant',
            critical: true,
          },
          {
            id: 'surg-imp-c9',
            text: {
              fa: 'ارزیابی تخصصی یا اصلاح پروتکل طبق IFU سیستم در صورت ثبات اولیه ناکافی، تورک بیش‌ازحد یا شک به پرفوراسیون دیواره/سینوس',
              en: 'Escalate or apply system-IFU fallback if primary stability is inadequate, torque is excessive, or wall/sinus perforation is suspected',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'surg-imp-sec-4',
        title: { fa: 'بخش ۴: کنترل کیفیت پایانی، کارت ایمپلنت و ترخیص ایمن', en: 'Section 4: Post-Placement QC, Implant Passport & Discharge' },
        items: [
          {
            id: 'surg-imp-c10',
            text: {
              fa: 'اخذ رادیوگرافی کنترلی پس از جایگذاری (در صورت تجویز بالینی) برای تایید زاویه، عمق و نشست کامل کاور اسکرو یا هیلینگ',
              en: 'Capture clinician-ordered postoperative radiograph confirming fixture alignment, depth, and cover screw/healing abutment seating',
            },
            sourceRef: 'misch-implant',
            critical: true,
          },
          {
            id: 'surg-imp-c11',
            text: {
              fa: 'ثبت مشخصات فیکسچر، گشتاور گزارش‌شده و الصاق برچسب‌های Lot/REF در پرونده بالینی و کارت ایمپلنت بیمار',
              en: 'Document fixture specs, insertion torque, and attach official Lot/REF stickers to the clinical record and patient implant card',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            critical: true,
          },
          {
            id: 'surg-imp-c12',
            text: {
              fa: 'تحویل دستورالعمل مکتوب پس از عمل شامل هشدار مراجعه فوری در صورت بی‌حسی ماندگار/جدید لب و چانه یا تورم پیشرونده',
              en: 'Deliver written post-op guidance highlighting urgent return signs including new/persistent lip/chin numbness or progressive swelling',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید جریان پیوسته سالین استریل خنک، ثبات اولیه در محدوده IFU برند، رادیوگرافی کنترلی پس از جایگذاری و ثبت ۱۰۰٪ برچسب‌های Lot/REF.',
        en: 'Verify continuous chilled sterile coolant, primary stability within IFU limits, post-placement radiographic seating, and complete Lot/REF records.',
      },
    ],
    troubleshooting: [
      {
        fa: 'قطع ناگهانی شستشوی سالین یا کاهش ثبات اولیه: توقف فوری دریل‌کردن و بررسی لوله/پمپ؛ در ثبات ناکافی، بازبینی پروتکل دو مرحله‌ای (Submerged) یا تغییر سایز طبق کاتالوگ برند و قضاوت جراح.',
        en: 'Sudden irrigation loss or low primary stability: halt immediately to restore coolant flow; for low stability, follow system IFU submerged/backup protocols under surgeon judgment.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت برند، مدل، قطر، طول، موقعیت دندانی، شماره Lot/REF فیکسچر و اباتمنت، گشتاور جایگذاری، رادیوگرافی و برنامه پیگیری.',
        en: 'Log brand, diameter, length, site, Lot/REF labels for fixture/component, torque, post-op radiograph, and follow-up plan.',
      },
    ],
    safetyNotes: [
      {
        fa: 'جراحی ایمپلنت نیازمند آموزش معتبر و صلاحیت بالینی است؛ از سالین استریل بای‌پس‌شده از یونیت استفاده کنید و حاشیه ایمنی عصبی را با لحاظ عدم قطعیت CBCT و طول نوک دریل تعیین نمایید.',
        en: 'Implant surgery requires credentialed training; use sterile surgical saline bypassing unit waterlines and calculate nerve buffers on CBCT accounting for drill-tip length.',
      },
    ],
    warnings: [
      {
        fa: 'هرگز از آب غیراستریل یونیت دندانپزشکی روی استخوان استئوتومی استفاده نکنید و در صورت بروز پارستزی جدید یا پیشرونده پس از جراحی، ارزیابی فوری جراح ضروری است.',
        en: 'Never irrigate implant osteotomies with dental unit waterline water; any new or worsening postoperative paresthesia requires urgent surgical reassessment.',
      },
    ],
    commonMistakes: [
      {
        fa: 'نادیده گرفتن طول نوک دریل فراتر از طول فیکسچر، استفاده از دریل فرسوده بدون ردیابی تعداد مصرف IFU، یا ناتوانی در تست جریان سالین پیش از جراحی.',
        en: 'Overlooking apical drill-tip offset beyond nominal fixture length, reusing worn drills past IFU limits, or failing to test sterile saline flow preoperatively.',
      },
    ],
    sourceIds: ['aaomr-2012-cbct', 'misch-implant', 'hupp-oral-surgery', 'eriksson-1983-thermal-bone', 'aaoms-mronj-2022', 'ada-antithrombotics', 'cdc-2003', 'cdc-infection', 'white-pharoah-rad', 'little-falace', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['implant', 'cbct', 'physiodispenser', 'thermal bone', 'ایمپلنت'],
  }),

  // =========================================================================
  // 9. surg-postop-instructions
  // =========================================================================
  buildGuide({
    id: 'surg-postop-instructions',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-postop-instructions',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مراقبت‌های پس از جراحی دهان، آموزش بیمار و علائم هشدار فوری',
      en: 'Postoperative Oral Surgery Care & Red-Flag Counseling',
    },
    englishTerminology: 'Clot Protection, Alveolar Osteitis Evidence & Urgent Escalation',
    summary: {
      fa: 'مرجع آموزشی ساختاریافته برای ترخیص ایمن و آموزش بیمار پس از کشیدن دندان و جراحی دهان؛ شامل اصول حفاظت لخته خون، فشار موضعی گاز، مدیریت تورم و تغذیه، جمع‌بندی شواهد کاکرین ۲۰۲۲ درباره کلرهگزیدین و حفره خشک (Alveolar osteitis)، پرهیز از تجویز یا دوز خودسرانه دارو، و تفکیک شفاف سیر طبیعی ترمیم از علائم هشدار اورژانسی (تنفسی، بلع، تورم کف دهان/گردن، خونریزی فعال، تب، پارستزی و ارتباط دهانی-سینوسی).',
      en: 'Structured educational discharge reference for post-extraction and oral surgical counseling covering blood clot protection, gauze compression principles, swelling/hygiene expectations, Cochrane 2022 chlorhexidine evidence for alveolar osteitis, non-prescriptive medication adherence framing, and clear differentiation between expected recovery and urgent red flags (airway/dysphagia, floor-of-mouth swelling, fever, active hemorrhage, new paresthesia, suspected OAC).',
    },
    description: {
      fa: 'راهنمای آموزشی ترخیص بیمار پس از جراحی دهان بدون ارائه دوز دارویی یا بازه‌های زمانی تعمیم‌یافته غیرمستند، با تاکید بر تحویل نسخه و برگه مکتوب اختصاصی توسط دندانپزشک/جراح و شناسایی فوری عوارض تهدیدکننده.',
      en: 'Educational discharge-counseling framework avoiding arbitrary universal dosing regimens or unverified rigid day-counts, emphasizing clinician-tailored written instructions and prompt recognition of urgent postoperative complications.',
    },
    purpose: {
      fa: 'کاهش عوارض قابل پیشگیری پس از جراحی (از دست رفتن لخته، حفره خشک، خونریزی تاخیری و آسیب گزش حین بی‌حسی) و توانمندسازی بیمار و همراه برای مراجعه فوری هنگام بروز علائم هشدار.',
      en: 'Minimize preventable post-surgical complications (clot dislodgement, alveolar osteitis, delayed oozing, soft-tissue biting during anesthesia) and ensure patients/escorts recognize urgent warning signs.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'Scissors',
    indications: [
      {
        fa: 'ترخیص تمامی بیماران پس از کشیدن ساده یا جراحی دندان، جراحی فلپ، پیوند استخوان، بیوپسی یا کاشت ایمپلنت پس از تایید هموستاز اولیه و پایداری وضعیت عمومی.',
        en: 'Routine discharge preparation following simple/surgical extractions, flap procedures, bone grafting, biopsies, or implant surgery once baseline hemostasis and systemic stability are confirmed.',
      },
    ],
    contraindications: [
      {
        fa: 'ترخیص بیمار با خونریزی فعال کنترل‌نشده، علائم افت فشار ارتوستاتیک یا اختلال هوشیاری بدون همراه مسئول، یا بدون تحویل دستورالعمل مکتوب واضح و اطلاعات تماس اورژانسی.',
        en: 'Discharging a patient with active uncontrolled hemorrhage, orthostatic dizziness, sedation without a responsible escort, or without clear written instructions and urgent clinic contact details.',
      },
    ],
    patientFactors: [
      {
        fa: 'بررسی سطح هوشیاری (سالمندان، بیماران مضطرب یا پس از آرام‌بخشی)، نیاز به حضور همراه جهت دریافت آموزش‌ها، رژیم دارویی فعلی (از جمله ضدانعقادها)، محدودیت‌های تغذیه‌ای/دیابت و توانایی سواد خواندن یا درک زبان برگه ترخیص.',
        en: 'Evaluate alertness (elderly, anxious, or sedated patients), escort presence to receive instructions, active medications (e.g., antithrombotics), glycemic/dietary constraints, and language/literacy clarity of written handouts.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'آینه معاینه (در صورت نیاز به نمایش موقعیت صحیح گاز روی حفره یا بخیه‌ها) و پنس استریل جهت جاگذاری اولیه گاز',
        en: 'Exam mirror (if demonstrating gauze positioning or suture site) and sterile pliers for initial damp gauze placement',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      {
        fa: 'پک‌های گاز استریل اضافه، برگه مکتوب اختصاصی مراقبت‌های پس از عمل با شماره تماس اورژانسی و در صورت تجویز دندانپزشک، دستور مکتوب دهانشویه/داروها',
        en: 'Spare sterile gauze packets, clinic-approved written postoperative handout with emergency contact info, and clinician-prescribed medication/rinse directions if indicated',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'تایید پایداری وضعیت همودینامیک و نبود سرگیجه در وضعیت نشسته، بررسی هموستاز پایدار در محل عمل و آماده‌سازی پک گاز اضافه و برگه مکتوب پیش از خروج بیمار از یونیت.',
        en: 'Confirm upright hemodynamic stability without dizziness, inspect socket/wound hemostasis, and stage spare sterile gauze and written discharge instructions before dismissal.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-post-p1',
        text: {
          fa: 'تایید تشکیل لخته پایدار، نبود خونریزی فعال شریانی و هوشیاری کامل/حضور همراه پیش از برخاستن بیمار',
          en: 'Verify stable initial clot formation, absence of active bleeding, and full alertness or escort readiness prior to sitting upright',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-post-p2',
        text: {
          fa: 'آماده‌سازی پک گاز استریل اضافه و برگه مکتوب دستورالعمل‌های اختصاصی بیمار (به‌همراه تاریخ پیگیری و شماره تماس اورژانسی)',
          en: 'Prepare spare sterile gauze packets and tailored written post-op handout including follow-up date and emergency contact details',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
      {
        id: 'surg-post-p3',
        text: {
          fa: 'انطباق کامل توصیه‌های ترخیص با داروهای تجویزشده توسط دندانپزشک و پرهیز از تغییر خودسرانه ضدانعقادهای بیمار (ADA)',
          en: 'Align discharge guidance strictly with the clinician’s prescriptions and reinforce never stopping prescribed antithrombotics independently (ADA)',
        },
        sourceRef: 'ada-antithrombotics',
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-post-s1',
        text: {
          fa: 'آموزش نحوه قرارگیری صحیح گاز مرطوب تاشده مستقیم روی محل جراحی با فشار ملایم فک و زمان‌بندی تعویض طبق دستور مکتوب کلینیک',
          en: 'Demonstrate firm biting pressure on damp folded gauze directly over the surgical site per clinic-written reassessment intervals',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-post-s2',
        text: {
          fa: 'تاکید بر حفاظت از لخته (پرهیز از تف کردن مکرر، شستشوی شدید، نی، نوشیدنی‌های داغ، دخانیات/ویپ و جویدن تا رفع کامل بی‌حسی لب و زبان)',
          en: 'Counsel clot preservation (avoid spitting, vigorous rinsing, straws, hot/crunchy foods, smoking/vaping, and chewing while numb)',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-post-s3',
        text: {
          fa: 'توضیح مراقبت بهداشت دهان ملایم، تغذیه نرم/خنک و پیروی دقیق از دستورات دارویی یا دهانشویه تجویزشده (بدون ارائه دوز خودسرانه در راهنما)',
          en: 'Explain gentle oral hygiene progression, soft cool nutrition, and adherence strictly to clinician-prescribed analgesics/rinses',
        },
        sourceRef: 'daly-2022-alveolar-osteitis',
      },
      {
        id: 'surg-post-s4',
        text: {
          fa: 'مرور صریح علائم هشدار فوری نیازمند تماس یا مراجعه اورژانسی (اختلال تنفس/بلع، تورم کف دهان یا گردن، تب، خونریزی مقاوم، پارستزی جدید، نشت مایع از بینی)',
          en: 'Explicitly review urgent red flags requiring immediate care (dyspnea/dysphagia, floor-of-mouth/neck swelling, fever, refractory bleeding, new paresthesia, nasal fluid reflux)',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surg-postop-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی آموزشی مراقبت پس از جراحی و اهمیت تحویل مکتوب', en: '1. Educational Overview & Written Discharge Communication' },
        body: {
          fa: 'بسیاری از بیماران بلافاصله پس از کشیدن دندان یا جراحی دهان به دلیل اضطراب، خستگی یا تاثیر بی‌حسی، توضیحات شفاهی را به‌طور کامل به خاطر نمی‌سپارند. ترکیب آموزش شفاهی واضح (ترجیحاً در حضور همراه) با برگه مکتوب اختصاصی، شانس از دست رفتن لخته خون، خونریزی تاخیری و مراجعات سردرگم پس از عمل را به‌شکل چشمگیری کاهش می‌دهد.',
          en: 'Anxiety, fatigue, and lingering anesthesia frequently impair recall of verbal instructions right after oral surgery. Combining clear verbal coaching (with a responsible escort when present) and a structured written discharge sheet markedly lowers preventable clot loss, late oozing, and postoperative complications.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-postop-sec-indications',
        domain: 'indications',
        title: { fa: '۲. اصول فیزیولوژیک حفاظت از لخته خون و هموستاز موضعی', en: '2. Physiological Clot Protection & Local Hemostasis Principles' },
        body: {
          fa: 'لخته خون اولیه در ساکت کشیده‌شده هم‌زمان نقش سد فیزیکی هموستاتیک و داربست بیولوژیک برای مهاجرت فیبروبلاست‌ها و بازسازی استخوان را دارد. فشار مستقیم و یکنواخت گاز مرطوب تاشده دقیقاً روی دهانه ساکت (نه بین دندان‌های مجاور) از هموستاز حمایت می‌کند؛ در مقابل، مکش منفی ناشی از نی، تف کردن مکرر، شستشوی شدید زودهنگام و انقباض عروقی ناشی از دخانیات/ویپ می‌تواند لخته را کنده یا تشکیل آن را مختل کند.',
          en: 'The initial alveolar blood clot serves both as a hemostatic plug and the biological scaffold for granulation and osseous healing. Direct, steady biting compression on damp folded gauze seated squarely over the socket supports clot stabilization, whereas negative intraoral pressure from straws, repeated spitting, forceful early rinsing, and nicotine vasoconstriction/smoking risk dislodging or impairing the clot.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-postop-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های راهنمای عمومی در تجویز دارو و آنتی‌بیوتیک', en: '3. Non-Prescriptive Medication Boundaries & Stewardship Limits' },
        body: {
          fa: 'این مرجع آموزشی به‌طور عمدی دوز داروها، رژیم‌های مسکن یا آنتی‌بیوتیک ارائه نمی‌دهد؛ انتخاب نوع و دوز مسکن و تصمیم درباره نیاز یا عدم نیاز به آنتی‌بیوتیک بر پایه اصول antimicrobial stewardship منحصراً بر عهده دندانپزشک یا پزشک معالج و بر اساس شرح حال، آلرژی‌ها، عملکرد کبدی-کلیوی و تداخلات دارویی بیمار است. بیماران هرگز نباید داروهای ضدانعقاد تجویزشده را خودسرانه قطع کنند یا آنتی‌بیوتیک باقی‌مانده مصرف نمایند.',
          en: 'This educational reference intentionally omits drug doses and antibiotic regimens; analgesic selection, dosing, and whether antibiotics are warranted rest exclusively with the treating prescriber based on patient allergies, organ function, drug interactions, and antimicrobial stewardship. Patients must never stop prescribed antithrombotics or self-prescribe leftover antibiotics.',
        },
        sourceIds: ['ada-antithrombotics', 'hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-postop-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. تطبیق آموزش با وضعیت خاص بیمار و عوامل خطر حفره خشک', en: '4. Patient-Specific Tailoring & Alveolar Osteitis Risk Screening' },
        body: {
          fa: 'آموزش‌های ترخیص باید بر اساس وضعیت بیمار شخصی‌سازی شوند: بیماران مصرف‌کننده ضدانعقاد ممکن است به زمان پایش فشار گاز طولانی‌تر یا بخیه/عوامل هموستاتیک نیاز داشته باشند (ADA)، بیماران دیابتی نیازمند حفظ برنامه تغذیه متعادل و کنترل قند هستند، و در جراحی مولرهای سوم یا بیماران دارای عوامل خطر حفره خشک (دخانیات، سابقه قبلی درای ساکت)، توضیح علائم هشدار حفره خشک و رعایت دقیق بهداشت مطابق نظر جراح اهمیت ویژه دارد.',
          en: 'Tailor counseling to patient factors: antithrombotic users may need extended monitored gauze compression or follow-up (ADA), diabetic patients need safe soft-diet guidance aligned with glycemic timing, and third-molar or smoker cohorts warrant focused dry-socket prevention education and attentive follow-up.',
        },
        sourceIds: ['ada-antithrombotics', 'hupp-oral-surgery', 'daly-2022-alveolar-osteitis'],
      },
      {
        id: 'surg-postop-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۵. آماده‌سازی اقلام ترخیص و مدارک ارتباط اورژانسی', en: '5. Discharge Supplies & Emergency Communication Readiness' },
        body: {
          fa: 'اقلام استاندارد ترخیص شامل گاز استریل اضافه در بسته‌بندی تمیز، برگه مکتوب ساده به زبان قابل‌فهم بیمار با زمان‌بندی پیگیری یا کشیدن بخیه (تعیین‌شده توسط دندانپزشک)، نسخه مکتوب یا برنامه دارویی تاییدشده، و شماره تماس مستقیم کلینیک یا مسیر مراجعه اورژانسی خارج از ساعت اداری است.',
          en: 'Discharge staging includes spare sterile gauze packets in clean packaging, a plain-language written instruction sheet specifying clinician-determined follow-up/suture-removal dates, confirmed prescription guidance if applicable, and after-hours urgent contact or emergency referral numbers.',
        },
        sourceIds: ['hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-postop-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۶. محورهای آموزشی دوره نقاهت و شواهد علمی پیشگیری از حفره خشک', en: '6. Recovery Pillars & Cochrane 2022 Dry-Socket Evidence' },
        body: {
          fa: 'آموزش ساختاریافته شامل: (۱) فشار مستقیم گاز مرطوب طبق دستور کلینیک تا توقف خونریزی فعال (وجود رگه صورتی خفیف در بزاق در ساعات اولیه غیرمعمول نیست)، (۲) محافظت از بافت بی‌حس در برابر گازگرفتگی لب/زبان، (۳) تغذیه نرم و خنک و پرهیز از دخانیات/نی/تف کردن، (۴) کمپرس سرد متناوب در صورت توصیه جراح برای کنترل ادم، و (۵) بهداشت دهان ملایم با احتیاط در مجاورت زخم. طبق مرور سیستماتیک کاکرین (Daly و همکاران، ۲۰۲۲)، شواهد با قطعیت متوسط نشان می‌دهد که شستشو یا ژل کلرهگزیدین (۰/۱۲٪ و ۰/۲٪ دهانشویه یا ۰/۲٪ ژل) خطر بروز حفره خشک پس از کشیدن را کاهش می‌دهد (عمدتاً در مطالعات مولر سوم جراحی دهان)، در حالی که برای درمان حفره خشک ایجادشده شواهد با قطعیت بسیار پایین و محدود است و نیاز به معاینه دندانپزشک دارد.',
          en: 'Core recovery education covers: (1) direct damp-gauze compression per clinic protocol until active bleeding stops (mild pink-tinged saliva early on can be normal), (2) guarding numb lips/tongue against biting injury, (3) soft cool diet and avoiding smoking/vaping, straws, and spitting, (4) clinician-advised intermittent cold packs and gentle hygiene avoiding trauma to the socket, and (5) evidence-based adjuncts where prescribed. Per the 2022 Cochrane review (Daly et al.), moderate-certainty evidence shows chlorhexidine mouthrinse (0.12% and 0.2%) or 0.2% CHX gel reduces alveolar osteitis risk (predominantly in third-molar extraction studies), whereas evidence for treating established dry socket remains limited and very low certainty—requiring clinician assessment rather than self-care.',
        },
        sourceIds: ['daly-2022-alveolar-osteitis', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-postop-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۷. معیارهای تایید درک بیمار و ترخیص ایمن', en: '7. Comprehension Verification & Safe Dismissal Criteria' },
        body: {
          fa: 'پیش از ترخیص، بیمار (یا همراه) باید بتواند تفاوت نشت خفیف قابل‌کنترل با فشار گاز از خونریزی فعال نیازمند مراجعه، زمان‌بندی تقریبی برگشت حس بی‌حسی، نحوه مصرف داروهای تجویزی و حداقل سه علامت هشدار اورژانسی را با زبان خود بازگو کند (Teach-back) و در ایستادن دچار سرگیجه یا ناپایداری نباشد.',
          en: 'Before dismissal, confirm via brief teach-back that the patient or escort understands localized gauze pressure vs. active hemorrhage, protecting numb tissues, clinician-prescribed medication schedules, and urgent red-flag symptoms, alongside stable upright ambulation.',
        },
        sourceIds: ['hupp-oral-surgery', 'malamed-emergencies'],
      },
      {
        id: 'surg-postop-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۸. خطاهای رایج در آموزش ترخیص و مراقبت منزل', en: '8. Common Discharge-Counseling & Home-Care Mistakes' },
        body: {
          fa: 'اکتفا به توضیح شفاهی در حالت استرس یا بی‌حسی، قرار ندادن گاز مستقیم روی سوکت (فشار افتاده روی دندان‌های مجاور)، شستشوی شدید دهان در ساعات اولیه، جویدن غذا پیش از رفع کامل بی‌حسی، استفاده از نی یا سیگار و نادیده گرفتن افزایش درد پیشرونده یا تورم رو به گسترش به جای مراجعه حضوری از اشتباهات شایع هستند.',
          en: 'Relying solely on verbal instructions while stressed or numb, letting patients bite gauze on adjacent crowns rather than over the socket, vigorous early rinsing, chewing before numbness wears off, smoking or using straws, and delaying in-person review despite escalating pain or progressive swelling are frequent pitfalls.',
        },
        sourceIds: ['hupp-oral-surgery'],
      },
      {
        id: 'surg-postop-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۹. تشخیص عوارض و علائم هشدار نیازمند مراجعه فوری یا اورژانس', en: '9. Recognizing Expected Recovery vs. Urgent Red Flags' },
        body: {
          fa: 'باید بین سیر معمول (تورم خفیف تا متوسط که معمولاً پس از چند روز رو به کاهش می‌گذارد، درد قابل‌کنترل با مسکن تجویزی و نشت بزاق صورتی خفیف) و علائم هشدار تفکیک قاطع قائل شد. علائم هشدار نیازمند تماس یا مراجعه فوری/اورژانسی شامل: (۱) مشکل در تنفس، بلع، گرفتگی صدا یا بالا آمدن/تورم کف دهان و گردن (اورژانس راه هوایی!)، (۲) تب، لرز یا عفونت رو به گسترش، (۳) خونریزی فعال روشن و پرحجم مقاوم به فشار صحیح گاز، (۴) درد شدید و ضربان‌دار تاخیری یا بوی/طعم نامطبوع (شک به حفره خشک نیازمند معاینه دندانپزشک)، (۵) بی‌حسی جدید یا پیشرونده در لب/چانه/زبان پس از زوال بی‌حسی، و (۶) خروج مایعات از بینی یا عبور هوا هنگام دم/بازدم در کشیدن‌های مولر بالا (شک به ارتباط دهانی-سینوسی).',
          en: 'Clearly distinguish expected recovery (mild-to-moderate post-op swelling that peaks early and recedes, clinician-controlled soreness, minor pink saliva tint) from urgent red flags requiring immediate clinic or emergency-department evaluation: (1) difficulty breathing or swallowing, muffled voice, or floor-of-mouth/neck swelling (airway emergency!), (2) fever, chills, or rapidly spreading facial swelling/trismus, (3) bright brisk bleeding refractory to proper direct gauze pressure, (4) severe escalating throbbing pain or foul taste/odor suggestive of alveolar osteitis requiring dentist evaluation, (5) persistent/new lip, chin, or tongue numbness after anesthetic should have worn off, and (6) fluid reflux into the nose or air passage during maxillary posterior healing (suspected oroantral communication).',
        },
        sourceIds: ['hupp-oral-surgery', 'malamed-emergencies', 'daly-2022-alveolar-osteitis'],
      },
      {
        id: 'surg-postop-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۰. ایمنی راه هوایی، حفاظت بافت بی‌حس و پیشگیری از سینوسی‌شدن', en: '10. Airway Vigilance, Numb-Tissue Safety & Sinus Precautions' },
        body: {
          fa: 'در صورت مشاهده تورم دوطرفه یا پیشرونده کف دهان/زیرفکی، آبریزش دهان یا تنگی نفس، بیمار باید فوراً به اورژانس بیمارستانی ارجاع شود. همچنین در کشیدن دندان‌های خلفی ماگزیلای نزدیک به کف سینوس، رعایت احتیاط‌های سینوسی اعلام‌شده توسط جراح (مانند پرهیز از فین شدید، دمیدن در آلات بادی، و عطسه با دهان باز در صورت توصیه جراح) از آسیب به غشای سینوس جلوگیری می‌کند.',
          en: 'Progressive floor-of-mouth/submandibular swelling, drooling, dysphagia, or dyspnea constitutes an airway emergency requiring immediate hospital emergency-department escalation. Following maxillary posterior extractions near the sinus floor, follow surgeon-directed sinus precautions (e.g., avoiding forceful nose blowing, sneezing with closed mouth, or negative suction) to protect the sinus barrier.',
        },
        sourceIds: ['hupp-oral-surgery', 'malamed-emergencies'],
      },
      {
        id: 'surg-postop-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۱. مستندسازی آموزش ترخیص، داروها و نوبت پیگیری', en: '11. Documenting Discharge Education, Prescriptions & Follow-Up' },
        body: {
          fa: 'ثبت وضعیت هموستاز هنگام ترخیص، هوشیاری بیمار و حضور همراه (در صورت وجود)، تحویل برگه مکتوب مراقبت‌های پس از جراحی، هرگونه نسخه یا توصیه دهانشویه صادرشده توسط دندانپزشک، تایید آگاهی بیمار از علائم هشدار اورژانسی و تاریخ نوبت پیگیری در پرونده بالینی الزامی است.',
          en: 'Document discharge hemostasis status, patient alertness/escort presence, handoff of written postoperative instructions, any clinician-issued prescriptions or rinse orders, verbalized understanding of emergency red flags, and scheduled follow-up or suture-removal date.',
        },
        sourceIds: ['hupp-oral-surgery', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-post-sec-1',
        title: { fa: 'بخش ۱: تایید هموستاز، پایداری و آمادگی اقلام ترخیص', en: 'Section 1: Hemostasis, Stability & Discharge Packet Check' },
        items: [
          {
            id: 'surg-post-c1',
            text: {
              fa: 'تایید تشکیل لخته پایدار، نبود خونریزی فعال و ثبات وضعیت بیمار در حالت نشسته/حضور همراه مسئول پیش از ترخیص',
              en: 'Verify stable clot formation, absence of active bleeding, upright stability, and responsible escort presence when indicated',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-post-c2',
            text: {
              fa: 'آماده کردن پک گاز استریل اضافه و برگه مکتوب مراقبت‌های پس از عمل همراه با شماره تماس اضطراری و زمان پیگیری',
              en: 'Stage spare sterile gauze packets and written post-op handout displaying emergency contact details and follow-up date',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            critical: true,
          },
          {
            id: 'surg-post-c3',
            text: {
              fa: 'تطبیق آموزش ترخیص با نسخه و توصیه‌های اختصاصی دندانپزشک (بدون تغییر خودسرانه ضدانعقادها طبق راهنمای ADA)',
              en: 'Align guidance with clinician-prescribed orders and reinforce never altering prescribed antithrombotics independently (ADA)',
            },
            sourceRef: 'ada-antithrombotics',
          },
        ],
      },
      {
        id: 'surg-post-sec-2',
        title: { fa: 'بخش ۲: آموزش فشار گاز و اصول حفاظت از لخته خون', en: 'Section 2: Gauze Compression & Clot Preservation Counseling' },
        items: [
          {
            id: 'surg-post-c4',
            text: {
              fa: 'قرار دادن گاز مرطوب تاشده مستقیم روی محل جراحی و آموزش فشار ملایم فک طبق بازه‌های اعلام‌شده در برگه کلینیک',
              en: 'Seat damp folded gauze squarely over the socket/wound and demonstrate steady biting pressure per clinic-written reassessment schedule',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-post-c5',
            text: {
              fa: 'هشدار صریح درباره پرهیز از تف کردن مکرر، شستشوی شدید، مکیدن با نی، غذای داغ/ترد و سیگار یا ویپ در دوره اولیه ترمیم',
              en: 'Instruct patient to avoid spitting, forceful rinsing, straws, hot/crunchy foods, and smoking/vaping during early healing',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-post-c6',
            text: {
              fa: 'تذکر اکید جهت خودداری از جویدن غذا تا برطرف شدن کامل بی‌حسی لب، گونه و زبان برای پیشگیری از آسیب گزش',
              en: 'Warn explicitly against chewing until lip, cheek, and tongue numbness resolves completely to prevent soft-tissue biting trauma',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-post-sec-3',
        title: { fa: 'بخش ۳: تورم، بهداشت ملایم، داروها و پیشگیری حفره خشک', en: 'Section 3: Swelling, Hygiene, Prescriptions & Dry-Socket Context' },
        items: [
          {
            id: 'surg-post-c7',
            text: {
              fa: 'آموزش کاربرد متناوب کمپرس سرد در صورت توصیه جراح، تغذیه نرم و خنک، و ازسرگیری ملایم بهداشت دهان به دور از زخم',
              en: 'Explain clinician-advised intermittent cold packs, soft cool diet, and gentle oral hygiene avoiding direct wound trauma',
            },
            sourceRef: 'hupp-oral-surgery',
          },
          {
            id: 'surg-post-c8',
            text: {
              fa: 'توضیح پیروی دقیق از مسکن، آنتی‌بیوتیک (در صورت اندیکاسیون بالینی) یا ژل/دهانشویه کلرهگزیدین تجویزشده (مطابق شواهد کاکرین ۲۰۲۲)',
              en: 'Review strict adherence to clinician-prescribed analgesics, antibiotics (only if indicated), or CHX rinse/gel where ordered (Cochrane 2022)',
            },
            sourceRef: 'daly-2022-alveolar-osteitis',
            critical: true,
          },
          {
            id: 'surg-post-c9',
            text: {
              fa: 'توضیح احتیاط‌های سینوسی در موارد نزدیک به سینوس ماگزیلا (در صورت اعلام جراح، مانند پرهیز از فین شدید)',
              en: 'Deliver surgeon-directed sinus precautions when indicated near the maxillary sinus (e.g., avoiding forceful nose blowing)',
            },
            sourceRef: 'hupp-oral-surgery',
          },
        ],
      },
      {
        id: 'surg-post-sec-4',
        title: { fa: 'بخش ۴: علائم هشدار فوری و مستندسازی ترخیص', en: 'Section 4: Urgent Red Flags & Discharge Charting' },
        items: [
          {
            id: 'surg-post-c10',
            text: {
              fa: 'بررسی علائم اورژانسی نیازمند مراجعه فوری (مشکل تنفس/بلع، تورم کف دهان یا گردن، تب، خونریزی فعال مقاوم، پارستزی جدید یا نشت مایع از بینی)',
              en: 'Confirm awareness of urgent return signs (dyspnea/dysphagia, floor-of-mouth/neck swelling, fever, active bleeding, new numbness, nasal reflux)',
            },
            sourceRef: 'malamed-emergencies',
            critical: true,
          },
          {
            id: 'surg-post-c11',
            text: {
              fa: 'تایید درک بیمار/همراه (Teach-back) در مورد اقدامات کنترل نشت خفیف و زمان مراجعه فوری برای درد شدید رو به افزایش (شک به حفره خشک)',
              en: 'Confirm teach-back understanding of minor oozing pressure steps and timely dentist review for escalating severe pain (dry-socket suspect)',
            },
            sourceRef: 'daly-2022-alveolar-osteitis',
          },
          {
            id: 'surg-post-c12',
            text: {
              fa: 'ثبت وضعیت هموستاز، تحویل برگه مکتوب، مرور علائم هشدار و تاریخ پیگیری/کشیدن بخیه در پرونده بالینی',
              en: 'Document discharge hemostasis, written handout delivery, red-flag counseling, and follow-up/suture-removal date in the chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید درک بیمار یا همراه از مراقبت لخته و علائم هشدار (Teach-back)، پایداری هموستاز و خروج ایمن بدون سرگیجه.',
        en: 'Confirm patient/escort teach-back comprehension of clot protection and red flags, verified hemostasis, and stable departure.',
      },
    ],
    troubleshooting: [
      {
        fa: 'تماس بیمار به دلیل نشت خفیف خون در منزل: بررسی نحوه جاگذاری گاز مستقیم روی سوکت با فشار پیوسته بدون تف کردن یا شستشو؛ در صورت خونریزی فعال روشن، سرگیجه یا تداوم، مراجعه حضوری فوری برای معاینه.',
        en: 'Home phone call for mild oozing: coach proper damp gauze placement squarely over the socket with steady biting and zero spitting/rinsing; instruct immediate clinical re-evaluation for active bleeding or dizziness.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت وضعیت هموستاز هنگام ترخیص، همراه بیمار، تحویل برگه مکتوب، داروهای تجویزشده توسط پزشک و نوبت پیگیری.',
        en: 'Record discharge hemostasis, escort status, written instruction handoff, clinician-prescribed orders, and follow-up appointment.',
      },
    ],
    safetyNotes: [
      {
        fa: 'مشکل تنفس، دشواری بلع، تورم کف دهان یا گردن علائم اورژانس راه هوایی محسوب می‌شوند و نیازمند اعزام فوری به بخش اورژانس بیمارستان هستند.',
        en: 'Dyspnea, dysphagia, or progressive floor-of-mouth/neck swelling signals an airway emergency requiring immediate hospital emergency escalation.',
      },
    ],
    warnings: [
      {
        fa: 'این راهنما جایگزین نسخه یا دستورالعمل اختصاصی دندانپزشک نیست؛ بیماران نباید دوز مسکن یا آنتی‌بیوتیک خودسرانه مصرف کرده یا داروهای ضدانعقاد را قطع کنند.',
        en: 'This educational reference does not replace individualized clinician prescriptions; patients must never self-dose antibiotics or halt prescribed antithrombotics.',
      },
    ],
    commonMistakes: [
      {
        fa: 'اکتفا به توضیح شفاهی در حالت بی‌حسی، شستشوی شدید یا تف کردن در ساعات اول، مصرف نی/سیگار و تاخیر در مراجعه هنگام بروز علائم عفونت یا حفره خشک.',
        en: 'Relying only on verbal guidance while numb, premature vigorous rinsing/spitting, using straws/smoking, and delaying review despite infection or severe pain signs.',
      },
    ],
    sourceIds: ['hupp-oral-surgery', 'daly-2022-alveolar-osteitis', 'ada-antithrombotics', 'malamed-emergencies', 'local-clinic-protocol-unverified'],
    tags: ['post-op', 'alveolar osteitis', 'chlorhexidine', 'red flags', 'مراقبت پس از جراحی'],
  }),

  // =========================================================================
  // 10. surg-instrument-prep
  // =========================================================================
  buildGuide({
    id: 'surg-instrument-prep',
    specialtyId: 'oral-surgery',
    subcategoryId: 'surg-instrument-prep',
    guideType: 'instrument',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پردازش مجدد، نگهداری و استریلیزاسیون ابزارهای جراحی دهان',
      en: 'Surgical Instrument Reprocessing, Maintenance & Sterilization',
    },
    englishTerminology: 'Critical Instrument Decontamination, Hinge Care & Sterilization QC',
    summary: {
      fa: 'مرجع استاندارد کنترل عفونت و نگهداری ابزارهای بحرانی جراحی دهان منطبق با راهنمای CDC (۲۰۰۳ و ۲۰۱۶) و بروشور سازندگان (IFU)؛ شامل ایمنی انتقال و جداسازی مکانیکی تیغ/سوزن، پیش‌شستشوی آنزیمی علیه خوردگی حفره‌ای خون، باز کردن ضامن ابزارهای لولادار، روانکار محلول در آب قابل نفوذ بخار، بازبینی هندپیس جراحی طبق IFU، پایش اندیکاتورهای فیزیکی/شیمیایی/بیولوژیک و پروتکل مواجهه شغلی.',
      en: 'Infection-prevention and maintenance reference for critical oral surgical instruments aligned with CDC guidelines (2003 & 2016) and manufacturer IFUs—covering mechanical sharps removal, enzymatic moistening against blood pitting, unlocking box-locks, steam-permeable hinge lubrication, IFU-based surgical handpiece care, validated sterilizer monitoring, and occupational exposure logging.',
    },
    description: {
      fa: 'راهنمای آموزشی غیرعملکردی برای زنجیره یک‌طرفه پردازش مجدد ابزارهای بحرانی جراحی، پیشگیری از خوردگی و خرابی لولا، پرهیز از اعداد ثابت دما/زمان اتوکلاو خارج از کاتالوگ دستگاه، و ثبت سوابق ایمنی شغلی و استریلیزاسیون.',
      en: 'Comprehensive critical-instrument reprocessing guide addressing safe sharps separation, enzymatic cleaning, hinged maintenance, IFU-governed handpiece and autoclave cycles (avoiding rigid hardcoded temperature claims), and sterilization/exposure logging.',
    },
    purpose: {
      fa: 'تضمین استریلیتی ابزارهای بحرانی جراحی دهان پیش از تماس با بافت استریل یا استخوان، محافظت از لولاها و لبه‌های برنده در برابر خوردگی و پیشگیری از حوادث نیدل‌استیک و جراحت در اتاق استریل.',
      en: 'Guarantee sterility of critical instruments entering sterile tissue/bone, preserve hinges and cutting edges against blood-induced pitting, and prevent occupational sharps injuries during reprocessing.',
    },
    difficulty: 'basic',
    estimatedMinutes: 20,
    icon: 'Scissors',
    indications: [
      {
        fa: 'تمامی ابزارهای بحرانی جراحی دهان (فورسپس، الواتورها، پریوتوم‌ها، رترکتورها، سوزن‌گیرها، قیچی‌های جراحی، کورت‌ها، کست‌ها و هندپیس‌های جراحی) بلافاصله پس از پایان هر عمل و پیش از استفاده برای بیمار بعدی.',
        en: 'All critical oral surgical instruments (forceps, elevators, periotomes, retractors, needle holders, scissors, curettes, cassettes, and surgical handpieces) immediately after each procedure prior to subsequent patient care.',
      },
    ],
    contraindications: [
      {
        fa: 'اتوکلاو کردن ابزار دارای خون یا دبریس خشک‌شده (مانع نفوذ بخار)، قفل کردن کامل ضامن سوزن‌گیر/هموستات در اتوکلاو، مصرف روانکارهای روغنی غیرمحلول در آب، جداسازی تیغ با دست برهنه، یا تکیه بر سیکل اتوکلاو بدون تطبیق IFU ابزار و اتوکلاو و پایش اندیکاتور.',
        en: 'Autoclaving visibly soiled instruments, locking box-lock ratchets tightly during sterilization, applying oil-based non-steam-permeable lubricants, bare-handed scalpel blade removal, or running unvalidated cycles outside device/instrument IFUs.',
      },
    ],
    requiredInstruments: [
      {
        fa: 'سینی یا ظرف درب‌دار مقاوم به سوراخ‌شدگی و ضدرشد برای حمل ابزار آلوده، کست‌های جراحی سوراخ‌دار، تیغ‌کش مکانیکی (Blade remover) یا پنس سنگین',
        en: 'Leak-proof puncture-resistant biohazard transport bin, perforated surgical cassettes, and mechanical blade remover or heavy hemostat',
      },
      {
        fa: 'برس دسته‌بلند غیرخراشنده، حمام اولتراسونیک یا واشر-دیزاینفکتور تاییدشده و درپوش یا آداپتور اختصاصی سرویس هندپیس جراحی',
        en: 'Long-handled non-abrasive cleaning brush, ultrasonic cleaner or validated washer-disinfector, and brand-specific handpiece maintenance adapters',
      },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-periotome', 'inst-elevator-forceps'],
    materials: [
      {
        fa: 'محلول یا فوم آنزیمی پیش‌شستشو با pH خنثی، روانکار محلول در آب قابل نفوذ بخار (Instrument milk)، پوچ یا رپ استریلیزاسیون دارای اندیکاتور و نشانگرهای شیمیایی/بیولوژیک (Spore test)',
        en: 'Neutral-pH enzymatic pre-soak/cleaner, steam-permeable water-soluble hinge lubricant, validated sterilization pouches/wraps, and chemical/biological (spore) indicators',
      },
    ],
    equipmentPreparation: [
      {
        fa: 'استقرار تجهیزات حفاظت فردی (دستکش ضخیم کارگاهی مقاوم به سوراخ‌شدگی، گان مقاوم مایعات، ماسک و محافظ چشم/صورت)، بررسی کارایی محلول تازه اولتراسونیک یا واشر، و تایید آمادگی و پایش روزانه اتوکلاو مطابق IFU دستگاه.',
        en: 'Don heavy-duty puncture-resistant utility gloves, fluid-resistant gown, mask, and eye/face protection; verify fresh enzymatic bath/ultrasonic function; and confirm sterilizer daily readiness per manufacturer IFU.',
      },
    ],
    preparationChecklist: [
      {
        id: 'surg-instp-p1',
        text: {
          fa: 'پوشیدن PPE کامل پردازش ابزار (دستکش کارگاهی ضخیم، محافظ چشم/صورت و گان) و آماده بودن ظرف اجسام تیز در نقطه مصرف',
          en: 'Don full reprocessing PPE (puncture-resistant utility gloves, face/eye shield, gown) and stage sharps container at point of use',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'surg-instp-p2',
        text: {
          fa: 'حذف مکانیکی تیغ بیستوری و سوزن بخیه با تیغ‌کش ایمن در کنار یونیت و حمل ابزار در محفظه درب‌دار و برچسب‌دار به منطقه آلوده اتاق استریل',
          en: 'Mechanically remove scalpel blades/needles at point of use and transport soiled tools in rigid, leak-proof labeled bins to decontamination zone',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
      {
        id: 'surg-instp-p3',
        text: {
          fa: 'مرطوب نگه‌داشتن فوری ابزارها با اسپری یا غوطه‌وری آنزیمی (مطابق زمان تماس و رقیق‌سازی IFU) در صورت تاخیر شستشو برای جلوگیری از خشک‌شدن خون',
          en: 'Keep soiled instruments moist immediately via enzymatic spray/pre-soak per IFU dilution/contact rules if cleaning is delayed to prevent dried-blood pitting',
        },
        sourceRef: 'manufacturer-ifu-unverified',
      },
    ],
    procedureChecklist: [
      {
        id: 'surg-instp-s1',
        text: {
          fa: 'شستشوی مکانیزه (اولتراسونیک دربسته یا واشر-دیزاینفکتور) با قفل‌های باز ابزارها، آبکشی کامل و خشک‌کردن تمام سطوح و مفاصل',
          en: 'Perform automated cleaning (covered ultrasonic or washer-disinfector) with hinges unlocked, followed by thorough rinsing and complete drying',
        },
        sourceRef: 'cdc-2003',
        critical: true,
      },
      {
        id: 'surg-instp-s2',
        text: {
          fa: 'بازرسی بصری زیر نور/بزرگ‌نمایی از نظر پاکیزگی کامل، خوردگی حفره‌ای (Pitting)، ترک لولا یا کندی تیغه و اعمال روانکار محلول در آب روی لولاها',
          en: 'Inspect under bright light/magnification for debris, pitting corrosion, hinge cracks, or dull edges, and apply water-soluble hinge milk',
        },
        sourceRef: 'hupp-oral-surgery',
        critical: true,
      },
      {
        id: 'surg-instp-s3',
        text: {
          fa: 'پاکسازی، روغن‌کاری و بسته‌بندی هندپیس‌های جراحی و دسته‌های ایمپلنت دقیقاً طبق دستورالعمل رسمی برند سازنده (IFU)',
          en: 'Clean, lubricate, and package surgical handpieces and 20:1 contra-angles strictly per brand-specific manufacturer IFU',
        },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'surg-instp-s4',
        text: {
          fa: 'بسته‌بندی با ضامن باز ابزارها همراه با اندیکاتور شیمیایی داخلی و اجرای چرخه استریل بخار تاییدشده بر اساس IFU اتوکلاو و ابزار',
          en: 'Pouch/wrap instruments with ratchets unlocked and internal chemical indicators, then process in validated steam cycle per sterilizer and instrument IFUs',
        },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    contentSections: [
      {
        id: 'surg-instrument-prep-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مرور کلی زنجیره کنترل عفونت و ابزارهای بحرانی جراحی', en: '1. Overview of Critical Surgical Instrument Reprocessing' },
        body: {
          fa: 'بر اساس طبقه‌بندی اسپالدینگ و دستورالعمل CDC (۲۰۰۳ و ۲۰۱۶)، تمامی ابزارهایی که وارد بافت نرم یا استخوان می‌شوند (از جمله فورسپس، الواتور، کورت، سوزن‌گیر و هندپیس‌های جراحی) در رده «ابزار بحرانی» (Critical) قرار دارند و پس از هر بیمار نیازمند پاکسازی دقیق و استریلیزاسیون معتبر هستند. هرگز نمی‌توان بر اتوکلاو به‌تنهایی بدون پاکسازی کامل آلی و تایید اندیکاتورها تکیه کرد.',
          en: 'Under Spaulding classification and CDC guidelines (2003 & 2016), surgical instruments penetrating soft tissue or bone (forceps, elevators, curettes, needle holders, surgical handpieces) are Critical devices requiring rigorous cleaning, packaging, and validated heat sterilization between every patient. Sterilization cannot succeed over residual organic blood or biofilm.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'surg-instrument-prep-sec-indications',
        domain: 'indications',
        title: { fa: '۲. جریان یک‌طرفه آلوده به تمیز و جداسازی مکانیکی اجسام تیز', en: '2. Unidirectional Dirty-to-Clean Flow & Point-of-Use Sharps Care' },
        body: {
          fa: 'پردازش استاندارد بر مسیر یک‌طرفه از دریافت/شستشو به بسته‌بندی/استریل و نگهداری تمیز استوار است تا آلودگی متقاطع به اقلام استریل منتقل نشود. در کنار یونیت و با دستکش ایمنی مناسب، تیغ بیستوری با تیغ‌کش مکانیکی یا پنس سنگین (به دور از بدن) جدا شده و سوزن بخیه در سیفتی‌باکس دفع می‌گردد؛ سپس ابزار برای جلوگیری از خشک‌شدن خون و خوردگی آلیاژ استیل مرطوب نگه داشته می‌شود.',
          en: 'Standard instrument processing enforces strict unidirectional dirty-to-clean workflow to prevent cross-contamination of sterile packs. At point of use, detach scalpel blades with a dedicated blade remover or heavy hemostat directed away from hands, discard needles into sharps boxes, and apply enzymatic moistening when immediate cleaning is delayed to prevent dried blood from pitting stainless steel.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-instrument-prep-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. موارد ممنوعه (روغن سیلیکونی، ضامن قفل، شستشوی خورنده)', en: '3. Prohibited Practices (Non-Steam Oils, Locked Ratchets & Harsh Chemicals)' },
        body: {
          fa: 'کاربرد روانکارهای نفتی یا سیلیکونی غیرمحلول در آب مانع نفوذ بخار به سطوح فلزی شده و استریل شدن ابزار را مختل می‌کند؛ تنها باید از روانکار محلول در آب قابل نفوذ بخار مطابق IFU استفاده شود. همچنین قفل کردن کامل ضامن سوزن‌گیر/هموستات در حرارت اتوکلاو باعث ترک‌خوردگی لولا (Box-lock) به علت انبساط حرارتی می‌شود، و خیساندن طولانی ابزار استیل در محلول‌های کلره یا سالین موجب زنگ‌زدگی و خوردگی حفره‌ای می‌گردد.',
          en: 'Oil- or silicone-based non-water-soluble lubricants insulate microorganisms from steam penetration and compromise sterility; use only steam-permeable water-soluble lubricants per IFU. Locking box-lock ratchets past the first notch (or closed tightly) induces thermal stress cracks during autoclaving, and soaking surgical steel in saline or bleach causes pitting corrosion.',
        },
        sourceIds: ['cdc-2003', 'hupp-oral-surgery', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-instrument-prep-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۴. تجهیزات اتاق استریل و سرویس هندپیس‌های جراحی (IFU)', en: '4. Sterilization-Room Equipment & Surgical Handpiece Care' },
        body: {
          fa: 'استفاده از پاکسازی مکانیزه (واشر-دیزاینفکتور یا حمام اولتراسونیک با درب بسته برای کاهش آئروسل و جراحت دست) بر سابیدن دستی مقدم است (CDC). هندپیس‌های جراحی ایمپلنت و اگزودنشیا (۲۰:۱ یا مستقیم ۴۵ درجه) دارای بلبرینگ‌ها و کانال‌های داخلی حساس هستند و نباید در محلول آنزیمی عادی غوطه‌ور شوند مگر آنکه در IFU برند صراحتاً مجاز شده باشد؛ پاکسازی، روانکاری و اتوکلاو هندپیس منحصراً تابع کاتالوگ سازنده همان هندپیس است.',
          en: 'Automated cleaning (closed-lid ultrasonic or washer-disinfector) minimizes hand injury and aerosol exposure compared with manual scrubbing (CDC). Surgical straight/45-degree and 20:1 implant contra-angles contain internal bearings and channels that must NEVER be submerged in ultrasonic baths unless explicitly permitted by the handpiece IFU; follow brand IFU exactly for flushing, lubrication, and cycle validation.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-instrument-prep-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۵. مراحل آموزشی پردازش، بازبینی تیغه‌ها و چرخه‌های معتبر اتوکلاو', en: '5. Reprocessing Stages, Edge Inspection & Validated Cycles' },
        body: {
          fa: 'زنجیره کامل شامل (۱) جداسازی ایمن اجسام تیز، (۲) پیش‌شستشو/پاکسازی آنزیمی و اولتراسونیک با مفاصل باز، (۳) آبکشی و خشک‌کردن کامل جهت جلوگیری از لک و مرطوب شدن پوچ، (۴) بازبینی چشمی زیر نور برای یافتن دبریس باقیمانده، زنگ‌زدگی یا کندی کورت/الواتور و روانکاری مفاصل، (۵) بسته‌بندی با اندیکاتور شیمیایی داخلی و تاریخ/سری اتوکلاو بدون پرکردن بیش‌ازحد قفسه، و (۶) اجرای چرخه استریل منطبق با دما، فشار و زمان خشک‌کردن ذکرشده در IFU اتوکلاو و ابزار است (از درج دمای واحد تعمیم‌یافته برای همه ابزارها خودداری می‌شود).',
          en: 'Complete reprocessing encompasses: (1) mechanical sharps removal, (2) enzymatic cleaning/ultrasonics with hinges opened, (3) thorough rinsing and complete drying before pouching, (4) illuminated inspection for soil, pitting, hinge looseness, or dull edges plus water-soluble hinge lubrication, (5) uncrowded pouch/cassette packaging with internal chemical indicators, and (6) validated steam cycle parameters (temperature, pressure, exposure, and drying) specified by both the sterilizer and instrument IFUs rather than generalized fixed numbers.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'surg-instrument-prep-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۶. کنترل کیفیت استریلیزاسیون (پایش فیزیکی، شیمیایی و بیولوژیک)', en: '6. Sterilization Quality Control (Mechanical, Chemical & Spore Monitoring)' },
        body: {
          fa: 'مطابق استاندارد CDC، پایش اثربخشی استریل با ترکیب سه لایه انجام می‌شود: پایش مکانیکی/فیزیکی هر سیکل (ثبت دما، فشار و زمان)، اندیکاتورهای شیمیایی داخل و خارج هر بسته (تایید نفوذ بخار پیش از باز کردن روی بیمار؛ بسته‌های خیس یا پاره استریل تلقی نمی‌شوند)، و آزمون بیولوژیک (Spore test) دوره‌ای دست‌کم هفتگی به همراه هر بار استریل اقلام ایمپلنت‌پذیر طبق توصیه CDC و نگهداری تا تایید نتیجه منفی اسپور در موارد ایمپلنتی در صورت امکان.',
          en: 'Per CDC guidance, sterilization monitoring requires mechanical cycle logs (time, temperature, pressure) on every load, external plus internal chemical indicators on every pack (rejecting wet, torn, or unverified packs), and at least weekly biological spore testing—plus biological monitoring for every load containing implantable devices, quarantining implants until negative spore readout whenever feasible.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'surg-instrument-prep-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۷. خطاهای شایع در نگهداری و استریلیزاسیون ابزار جراحی', en: '7. Common Surgical Reprocessing & Maintenance Errors' },
        body: {
          fa: 'جاگذاشتن تیغ بیستوری در دسته هنگام تحویل به سینی شستشو، رها کردن خون خشک‌شده برای ساعت‌ها، روی‌هم چیدن پک‌های متراکم داخل اتوکلاو (مانع گردش بخار و خشک شدن)، باز کردن بسته‌های خیس/داغ که موجب خاصیت مویینگی آلودگی (Wicking) از محیط بیرون می‌شود، و تیز کردن غیراصولی کورت یا الواتور پس از استریل بدون استریلیزاسیون مجدد از خطاهای رایج و خطرناک است.',
          en: 'Leaving scalpel blades mounted into decontamination bins, letting blood dry for hours, overloading sterilizer chambers (blocking steam/drying), removing wet pouches (wicking microbial contamination through damp paper), and sharpening instruments after sterilization without re-sterilizing are serious preventable errors.',
        },
        sourceIds: ['cdc-infection', 'hupp-oral-surgery'],
      },
      {
        id: 'surg-instrument-prep-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۸. عیب‌یابی لک، سفتی لولا، پک مرطوب و شکست اندیکاتور', en: '8. Troubleshooting Staining, Stiff Hinges, Wet Packs & Failed Indicators' },
        body: {
          fa: 'در صورت سفتی مفاصل فورسپس یا سوزن‌گیر، پس از شستشوی مجدد در پاک‌کننده مخصوص استیل و حرکت‌دادن مفصل با روانکار محلول در آب بررسی شود؛ اگر ترک در لولا یا خوردگی عمیق وجود داشت ابزار از چرخه خارج می‌گردد. پک‌های مرطوب (Wet packs)، تغییر رنگ ندادن اندیکاتور شیمیایی یا مثبت‌شدن تست اسپور مستلزم قرنطینه فوری بار، عدم مصرف ابزار، بررسی دستگاه و تکرار چرخه طبق پروتکل CDC است.',
          en: 'For stiff box locks, re-clean with instrument-safe cleanser and flex hinges in water-soluble lubricant, retiring any cracked or pitted tools. Wet packs, failed internal chemical indicators, or a positive spore test require immediately quarantining the load, never using affected tools, notifying the infection-control coordinator, troubleshooting the sterilizer, and re-testing per CDC protocol.',
        },
        sourceIds: ['cdc-2003', 'cdc-infection'],
      },
      {
        id: 'surg-instrument-prep-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۹. ایمنی شغلی اجسام تیز و پروتکل مواجهه پس از حادثه', en: '9. Occupational Sharps Safety & Post-Exposure Protocol' },
        body: {
          fa: 'بیشترین حوادث نیدل‌استیک و بریدگی در دندانپزشکی هنگام جمع‌آوری و شستشوی ابزارهای آلوده رخ می‌دهد. استفاده اجباری از دستکش ضخیم کارگاهی (نه دستکش معاینه نازک لاتکس/نیتریل)، عدم فروبردن دست در سینی پر از محلول کدر، و استفاده از سبد اولتراسونیک ضروری است. در صورت بروز هرگونه خراش یا فرورفتگی با ابزار آلوده، شستشوی فوری محل با آب و صابون و فعال‌سازی بلافاصله پروتکل ارجاع پزشکی مواجهه شغلی کلینیک برای ارزیابی پاتوژن‌های خونی الزامی است.',
          en: 'Instrument cleanup accounts for major occupational sharps injuries; wear puncture-resistant utility gloves (never thin exam gloves), never reach blindly into murky soak basins, and lift tools in ultrasonic baskets. Any percutaneous exposure with a contaminated surgical tool requires immediate soap-and-water washing and prompt activation of the clinic’s post-exposure medical evaluation protocol.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'surg-instrument-prep-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۰. مستندسازی سوابق استریلیزاسیون، نگهداری ابزار و حوادث شغلی', en: '10. Documenting Sterilization Logs, Repairs & Exposure Events' },
        body: {
          fa: 'ثبت شماره سری دستگاه اتوکلاو، تاریخ و شماره بار (Load ID) روی هر پک، نگهداری دفترچه سوابق دما/زمان و تست‌های اسپور بیولوژیک مطابق مقررات محلی، ثبت ابزارهای کند یا معیوب ارسالی به تعمیر/خارج‌شده از رده، و مستندسازی محرمانه گزارش‌های مواجهه شغلی در کلینیک الزامی است.',
          en: 'Label every sealed pack with sterilizer ID, date, and load number; maintain mechanical cycle, chemical indicator, and spore-test logs per institutional/regulatory policy; track instruments sent for sharpening or retired; and confidentially log occupational sharps incidents.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    checklistSections: [
      {
        id: 'surg-instp-sec-1',
        title: { fa: 'بخش ۱: ایمنی جمع‌آوری، جداسازی تیغ و پیش‌شستشوی آنزیمی', en: 'Section 1: Safe Retrieval, Blade Removal & Enzymatic Care' },
        items: [
          {
            id: 'surg-instp-c1',
            text: {
              fa: 'پوشیدن دستکش ضخیم کارگاهی (Utility gloves)، محافظ چشم/صورت و گان پیش از دست‌زدن به ابزارهای جراحی آلوده',
              en: 'Don heavy-duty puncture-resistant utility gloves, face/eye shield, and fluid-resistant gown before touching soiled tools',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-instp-c2',
            text: {
              fa: 'جداسازی تیغ بیستوری با تیغ‌کش مکانیکی/پنس سنگین و دفع سوزن بخیه در سیفتی‌باکس بدون لمس با دست برهنه',
              en: 'Remove scalpel blades mechanically with a blade remover/heavy hemostat and discard suture needles in sharps bin without bare-hand touch',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-instp-c3',
            text: {
              fa: 'حفظ رطوبت ابزار با اسپری یا محلول آنزیمی طبق IFU در صورت تاخیر در پاکسازی جهت پیشگیری از خوردگی حفره‌ای خون',
              en: 'Apply enzymatic moistening spray or soak per IFU if cleaning is delayed to prevent dried blood from pitting stainless steel',
            },
            sourceRef: 'manufacturer-ifu-unverified',
          },
        ],
      },
      {
        id: 'surg-instp-sec-2',
        title: { fa: 'بخش ۲: پاکسازی، بازرسی، روغن‌کاری لولا و سرویس هندپیس', en: 'Section 2: Cleaning, Inspection, Hinge Milk & Handpiece Care' },
        items: [
          {
            id: 'surg-instp-c4',
            text: {
              fa: 'شستشو در اولتراسونیک دربسته یا واشر تاییدشده با مفاصل باز، آبکشی کامل و خشک‌کردن تمام ابزارها پیش از بازرسی',
              en: 'Run covered ultrasonic or validated washer-disinfector cycle with hinged tools open, then rinse and dry thoroughly',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-instp-c5',
            text: {
              fa: 'بازرسی چشمی از نظر پاکیزگی، سلامت لولا، تیزی کورت/الواتور و اعمال روانکار محلول در آب قابل نفوذ بخار روی مفاصل',
              en: 'Inspect visually for soil, box-lock cracks, or dull edges, and apply steam-permeable water-soluble hinge lubricant',
            },
            sourceRef: 'hupp-oral-surgery',
            critical: true,
          },
          {
            id: 'surg-instp-c6',
            text: {
              fa: 'پاکسازی، روغن‌کاری و بسته‌بندی هندپیس جراحی دقیقاً مطابق کاتالوگ سازنده (IFU) بدون غوطه‌وری غیرمجاز در اولتراسونیک',
              en: 'Flush, lubricate, and package surgical handpieces strictly per manufacturer IFU without unauthorized ultrasonic submersion',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            critical: true,
          },
        ],
      },
      {
        id: 'surg-instp-sec-3',
        title: { fa: 'بخش ۳: بسته‌بندی، چرخه اتوکلاو، پایش کیفیت و مستندسازی', en: 'Section 3: Packaging, Cycle Validation, QC & Logging' },
        items: [
          {
            id: 'surg-instp-c7',
            text: {
              fa: 'بسته‌بندی با ضامن باز ابزارهای لولادار، درج اندیکاتور شیمیایی داخلی و چیدمان بدون تراکم بیش‌ازحد در سینی اتوکلاو',
              en: 'Package ratcheted tools unlocked with internal chemical indicators and arrange uncrowded single-layer loads for steam flow',
            },
            sourceRef: 'cdc-2003',
            critical: true,
          },
          {
            id: 'surg-instp-c8',
            text: {
              fa: 'اجرای سیکل بخار و خشک‌کردن مطابق IFU اتوکلاو و ابزار، بررسی عدم رطوبت پک، پایش فیزیکی/شیمیایی و تست اسپور (CDC)',
              en: 'Run validated steam/dry cycles per sterilizer and tool IFUs; verify dry packs, indicator pass, and CDC spore-test compliance',
            },
            sourceRef: 'cdc-infection',
            critical: true,
          },
          {
            id: 'surg-instp-c9',
            text: {
              fa: 'ثبت تاریخ و کد بار روی پک‌ها، گزارش ابزارهای نیازمند تعمیر و فعال‌سازی فوری پروتکل مواجهه شغلی در صورت جراحت',
              en: 'Log batch/load IDs on packs, tag faulty/dull tools for maintenance, and trigger clinic post-exposure protocol for any sharps injury',
            },
            sourceRef: 'local-clinic-protocol-unverified',
          },
        ],
      },
    ],
    qualityControl: [
      {
        fa: 'تایید پاکیزگی بصری پیش از پک، خشکی کامل پوچ‌ها پس از چرخه خشک‌کردن و عبور موفق اندیکاتورهای مکانیکی، شیمیایی و اسپور بیولوژیک (به‌ویژه در بارهای ایمپلنتی).',
        en: 'Confirm clean visual inspection prior to pouching, bone-dry packs after drying, and passing mechanical, chemical, and biological spore monitors.',
      },
    ],
    troubleshooting: [
      {
        fa: 'پک مرطوب، شکست اندیکاتور یا سفتی لولا: ممنوعیت مصرف ابزار، قرنطینه کل بار استریل، بررسی علت (تراکم بار، خرابی درزگیر یا نقص اتوکلاو)، شستشوی مجدد مفصل با روانکار محلول در آب و خروج ابزار ترک‌خورده.',
        en: 'Wet pack, failed indicator, or stiff hinge: quarantine entire load immediately, investigate packing/sterilizer fault, clean/lubricate stiff joints with water-soluble milk, and retire cracked tools.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت سوابق چرخه استریل (شناسه بار، تاریخ، اندیکاتورهای شیمیایی/بیولوژیک)، گزارش ابزارهای نیازمند تیزکاری/خارج‌شده از رده و ثبت محرمانه هر حادثه مواجهه شغلی.',
        en: 'Archive sterilization batch logs (load ID, date, chemical/spore results), maintenance/retirement tags, and confidential occupational exposure records.',
      },
    ],
    safetyNotes: [
      {
        fa: 'هرگز تیغ بیستوری را با دست خالی جدا نکنید و در دستکش نازک معاینه اقدام به شستشوی ابزار جراحی نکنید؛ همواره از دستکش ضخیم کارگاهی و تیغ‌کش مکانیکی بهره ببرید.',
        en: 'Never detach scalpel blades bare-handed or reprocess surgical instruments in thin exam gloves; always wear heavy-duty utility gloves and use mechanical removers.',
      },
    ],
    warnings: [
      {
        fa: 'عدم قفل‌باز کردن ضامن سوزن‌گیر و فورسپس یا استفاده از روانکار غیراستاندارد غیرمحلول در آب هم سلامت ابزار را از بین می‌برد و هم استریلیتی را به خطر می‌اندازد.',
        en: 'Autoclaving tightly locked ratchets or applying oil-based lubricants risks instrument fracture and steam-sterilization failure.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تکیه بر دمای تعمیم‌یافته بدون چک کردن IFU ابزار/هندپیس، رها کردن خون خشک‌شده روی استیل، باز کردن پک خیس از اتوکلاو، یا غوطه‌وری هندپیس جراحی در حمام اولتراسونیک برخلاف IFU.',
        en: 'Assuming one universal temperature cycle without checking tool/handpiece IFUs, letting blood dry on steel, using damp packs, or immersing non-submersible handpieces in ultrasonics.',
      },
    ],
    sourceIds: ['cdc-2003', 'cdc-infection', 'hupp-oral-surgery', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['sterilization', 'reprocessing', 'surgical instruments', 'cdc', 'استریلیزاسیون ابزار جراحی'],
  }),
];
