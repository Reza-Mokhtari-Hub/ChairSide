import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const INFECTION_GUIDES_PART1: ClinicalGuide[] = [
  buildGuide({
    id: 'inf-ppe-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-ppe',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تجهیزات حفاظت فردی (PPE) و ترتیب پوشیدن و درآوردن',
      en: 'Personal Protective Equipment (PPE) Protocol',
    },
    englishTerminology: 'Donning & Doffing Clinical PPE',
    description: {
      fa: 'استانداردهای CDC برای انتخاب PPE متناسب با نوع ریسک مواجهه (پاشش خون، آئروسل، شستشوی ابزار تیز) همراه ترتیب صحیح پوشیدن (Donning) و درآوردن ایمن (Doffing) بدون خودآلودگی.',
      en: 'CDC guidance for task-specific PPE selection (surgical masks, N95 respirators, eye/face shields, fluid-resistant gowns, exam/utility gloves) and safe donning/doffing sequence.',
    },
    summary: {
      fa: 'اثربخشی PPE به رعایت توالی پوشیدن پیش از تماس بیمار و درآوردن در جهت از آلوده‌ترین بخش‌ها (دستکش -> گان/شیلد -> ماسک) همراه بهداشت فوری دست وابسته است.',
      en: 'PPE protects staff and patients only when donned properly prior to care and doffed cleanly from most-contaminated items outward followed immediately by hand hygiene.',
    },
    purpose: {
      fa: 'حفاظت تیم دندانپزشکی و بیماران در برابر پاشش خون، بزاق، مواد شیمیایی و آئروسل‌های بالینی.',
      en: 'Protect dental healthcare personnel and patients from bloodborne, droplet, and aerosol exposures.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'تمامی اقدامات بالینی دارای احتمال پاشش خون/بزاق یا آئروسل و مراحل جمع‌آوری و شستشوی ابزار آلوده', en: 'All clinical procedures with splash, splatter, or aerosol potential and soiled instrument reprocessing' },
    ],
    contraindications: [
      { fa: 'استفاده از دستکش لاتکس در کارکنان یا بیماران دارای آلرژی شناخته‌شده به لاتکس، یا کاربرد دستکش معاینه نازک برای شستشوی ابزار تیز', en: 'Latex gloves during latex allergy precautions, or thin exam gloves during sharp instrument cleaning' },
    ],
    requiredInstruments: [
      { fa: 'عینک محافظ با حفاظ جانبی یا شیلد تمام‌صورت قابل ضدعفونی', en: 'Protective eyewear with side shields or cleanable full face shield' },
    ],
    materials: [
      { fa: 'دستکش معاینه/جراحی استریل و دستکش کار ضخیم مقاوم به سوراخ‌شدگی (Utility gloves)', en: 'Exam/sterile surgical gloves & puncture-resistant utility gloves' },
      { fa: 'ماسک جراحی ASTM سطح ۱–۳ یا رسپیراتور تناسب‌سنجی‌شده (N95) در ریسک آئروسل خاص', en: 'ASTM surgical mask or fit-tested N95 respirator when indicated' },
      { fa: 'گان محافظ مقاوم در برابر نفوذ مایعات و محلول بهداشت دست الکلی/صابون پزشکی', en: 'Fluid-resistant protective gown & alcohol hand rub / soap' },
    ],
    equipmentPreparation: [
      { fa: 'چیدمان استند PPE در ورودی زون درمان (گان، ماسک/N95، عینک/شیلد، دستکش سایزهای مختلف) و سطل درب‌دار دفع در مسیر خروج', en: 'Stock size-sorted PPE station at operatory entry and lined doffing receptacle near exit' },
    ],
    contentSections: [
      {
        id: 'inf-ppe-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق کنترل عفونت در تجهیزات حفاظت فردی (CDC)', en: '1. Infection Prevention Rationale for Clinical PPE' },
        body: {
          fa: 'تجهیزات حفاظت فردی سد فیزیکی میان غشاهای مخاطی، پوست و لباس پرسنل با ترشحات خونی، بزاقی و آئروسل‌های تولیدشده توسط هندپیس‌ها و اسکیلرها ایجاد می‌کنند.',
          en: 'Personal protective equipment establishes a continuous physical barrier shielding skin, eyes, oral/nasal mucosa, and clinical attire from bloodborne splashes, spatter, and procedural aerosols.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-ppe-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب PPE متناسب با سطح مواجهه وظیفه', en: '2. Task-Based PPE Selection by Exposure Risk' },
        body: {
          fa: 'معاینه و درمان روتین نیازمند ماسک جراحی، عینک با حفاظ جانبی/شیلد، گان محافظ و دستکش معاینه است؛ جراحی نیازمند دستکش جراحی استریل است؛ و پاکسازی اتاق استریل مستلزم دستکش کار ضخیم مقاوم به سوراخ‌شدگی و شیلد صورت است.',
          en: 'Routine care requires ASTM surgical masks, side-shielded eyewear/face shields, protective gowns, and exam gloves; surgical procedures require sterile surgeon gloves; reprocessing requires puncture-resistant utility gloves and face shields.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-ppe-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های دستکش معاینه و جایگزین‌های بدون لاتکس', en: '3. Limitations of Exam Gloves & Latex-Free Alternatives' },
        body: {
          fa: 'دستکش معاینه نازک مقاومت مکانیکی در برابر فایل اندو یا تیغ جراحی ندارد و هرگز نباید در اتاق استریل برای شستشو استفاده شود؛ همچنین شستن یا الکل‌زدن دستکش برای استفاده مجدد بین بیماران اکیداً ممنوع است.',
          en: 'Thin exam gloves provide negligible puncture protection during decontamination; additionally, never wash, sanitize, or reuse single-use clinical gloves across patients.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-ppe-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. حفاظت چشم و صورت قابل استفاده مجدد', en: '4. Reusable Eye & Face Shield Protection' },
        body: {
          fa: 'عینک‌های محافظ با حفاظ جانبی (یا شیلدهای تمام‌صورت و لوپ‌های چشمی) باید در صورت آلودگی ظاهری و بین بیماران با آب و شوینده تمیز و سپس ضدعفونی شوند.',
          en: 'Side-shielded protective eyewear, clinician loupes, and face shields must be cleaned and disinfected between patients or whenever visibly soiled.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-ppe-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. استاندارد ماسک جراحی، رسپیراتور N95 و گان', en: '5. Surgical Mask Filtration, Respirators & Fluid-Resistant Gowns' },
        body: {
          fa: 'ماسک باید همزمان بینی و دهان را بپوشاند و بلافاصله پس از مرطوب شدن یا بین بیماران تعویض شود. رسپیراتورهای ذره‌ای (N95) نیازمند تست تناسب (Fit test) و Seal check در هر بار پوشیدن هستند.',
          en: 'Change surgical masks between every patient or whenever damp; particulate N95 respirators require prior fit-testing and user seal checks per respiratory protection protocol.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-ppe-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی ایستگاه PPE در ورودی و خروجی اتاق', en: '6. Point-of-Care Donning & Doffing Station Layout' },
        body: {
          fa: 'قرارگیری هندراب الکلی و جعبه‌های دستکش/ماسک دور از ناحیه پاشش یونیت از آلوده شدن بسته‌های ذخیره جلوگیری می‌کند.',
          en: 'Position alcohol hand rub and supply dispensers outside the active splash zone to keep unopened stock uncontaminated.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-ppe-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی دقیق پوشیدن (Donning) و درآوردن (Doffing)', en: '7. Standardized Donning & Doffing Workflow' },
        body: {
          fa: 'پوشیدن: ۱) بهداشت دست -> ۲) گان -> ۳) ماسک/N95 -> ۴) عینک/شیلد -> ۵) دستکش روی سرآستین. درآوردن (قبل از خروج از اتاق درمان): ۱) دستکش‌ها -> ۲) عینک/شیلد -> ۳) گان از داخل -> ۴) ماسک از بندها -> ۵) بهداشت فوری دست.',
          en: 'Donning: 1) Hand hygiene -> 2) Gown -> 3) Mask/N95 -> 4) Eyewear/face shield -> 5) Gloves over cuffs. Doffing before exiting clinical space: 1) Gloves -> 2) Eyewear/shield -> 3) Gown inside-out -> 4) Mask via earloops/ties -> 5) Immediate hand hygiene.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-ppe-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. معیارهای کنترل کیفی رعایت PPE و بهداشت دست', en: '8. Compliance Audits & Glove Integrity QC' },
        body: {
          fa: 'تعویض فوری دستکش پاره یا سوراخ‌شده همراه بهداشت دست، تعویض گان در صورت آلودگی واضح، و ممنوعیت خروج از بخش درمان با گان یا دستکش بالینی.',
          en: 'Prompt glove changes upon tears (with hand hygiene), gown replacement when soiled, and strict prohibition against wearing clinical PPE in breakrooms or reception areas.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-ppe-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول خودآلودگی با PPE', en: '9. Common PPE Self-Contamination Pitfalls' },
        body: {
          fa: 'پایین کشیدن ماسک زیر چانه بین بیماران، لمس جلوی ماسک هنگام درآوردن، شستشوی ابزار تیز با دستکش نازک معاینه و لمس گوشی/کیبورد پذیرش با دستکش کار.',
          en: 'Pulling masks down under the chin, touching contaminated mask fronts during doffing, scrubbing sharps in exam gloves, and touching phones/keyboards while gloved.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-ppe-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع بخارگرفتگی عینک و پارگی ناگهانی دستکش', en: '10. Resolving Eyewear Fogging & Intraoperative Glove Tears' },
        body: {
          fa: 'برای بخارگرفتگی، نوار فلزی پل بینی ماسک کاملاً منطبق شده و لبه عینک کمی روی لبه بالای ماسک قرار گیرد؛ در پارگی دستکش حین کار، بلافاصله کار متوقف، دستکش خارج، بهداشت دست اجرا و جفت جدید پوشیده شود.',
          en: 'Mold the mask nose bridge snugly beneath eyewear rims to prevent fogging; upon glove tear mid-procedure, pause safely, doff torn glove, perform hand hygiene, and re-glove.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-ppe-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. الزام بهداشت دست بلافاصله پس از درآوردن دستکش', en: '11. Immediate Post-Doffing Hand Hygiene Safety' },
        body: {
          fa: 'سوراخ‌های میکروسکوپی یا آلودگی حین درآوردن دستکش می‌تواند دست را آلوده کند؛ بنابراین بهداشت دست با هندراب الکلی یا آب و صابون پس از هر بار درآوردن دستکش اجباری است.',
          en: 'Microscopic pinholes and doffing contact make immediate hand hygiene after every glove removal mandatory.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-ppe-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی آموزش PPE، تست تناسب N95 و آلرژی لاتکس', en: '12. Recording Staff Fit-Testing, Training & Exposure Logs' },
        body: {
          fa: 'ثبت سوابق آموزش سالانه PPE کارکنان، گزارش تست تناسب رسپیراتور، موارد حساسیت به لاتکس و حوادث مواجهه شغلی طبق ضوابط مرکز.',
          en: 'Maintain staff annual PPE training logs, respirator fit-test records, latex allergy accommodations, and exposure incident files per clinic SOP.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-ppe-p1',
        text: { fa: 'برداشتن ساعت، انگشتر و زیورآلات دست و انجام بهداشت دست پیش از پوشیدن PPE', en: 'Remove hand jewelry/watches and perform hand hygiene prior to donning PPE' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-ppe-s1',
        text: { fa: 'پوشیدن گان، ماسک فیت‌شده روی پل بینی/چانه، شیلد/عینک جانبی و دستکش متناسب روی سرآستین', en: 'Don gown, well-fitted mask, protective eyewear/face shield, and gloves over gown cuffs' },
        sourceRef: 'cdc-infection',
      },
      {
        id: 'inf-ppe-s2',
        text: { fa: 'خارج کردن PPE پیش از خروج از اتاق درمان بدون لمس بخش بیرونی و شستشوی فوری دست‌ها پس از پایان کار', en: 'Doff PPE prior to exiting treatment area without touching exterior fronts, followed immediately by hand hygiene' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-ppe-s3',
        text: { fa: 'استفاده اجباری از دستکش کار ضخیم (Utility gloves) و شیلد صورت هنگام جمع‌آوری و شستشوی ابزار تیز آلوده', en: 'Wear puncture-resistant utility gloves and face shield whenever handling or cleaning soiled sharps/instruments' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'تعویض فوری ماسک در صورت خیس/آلوده شدن یا پس از هر بیمار، و تعویض فوری دستکش همراه بهداشت دست در صورت پارگی', en: 'Replace masks between patients/when damp, and change torn gloves immediately with hand hygiene' },
    ],
    troubleshooting: [
      { fa: 'بخارگرفتگی عینک/لوپ: تنظیم دقیق نوار فلزی روی پل بینی و قرار دادن لبه پایین عینک روی لبه بالای ماسک', en: 'Eyewear fogging: mold nosepiece tightly over nasal bridge and seat eyewear slightly over top mask edge' },
    ],
    documentation: [
      { fa: 'ثبت موارد آلرژی به لاتکس، تست تناسب N95 و گزارش مواجهه‌های شغلی در پرونده ایمنی کلینیک', en: 'Document latex allergy accommodations, N95 fit-testing, and occupational exposure events per clinic policy' },
    ],
    safetyNotes: [
      { fa: 'بلافاصله پس از درآوردن دستکش‌ها و پیش از لمس سطوح عمومی، بهداشت دست را با آب و صابون یا محلول الکلی انجام دهید.', en: 'Perform hand hygiene immediately after glove removal and before touching non-clinical surfaces.' },
    ],
    commonMistakes: [
      { fa: 'شستن ابزارهای تیز آلوده با دستکش معاینه نازک، یا لمس گوشی/کیبورد پذیرش با دستکش بالینی.', en: 'Handling sharp contaminated instruments in thin exam gloves or touching phones/keyboards while wearing clinical gloves.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ppe', 'gloves', 'mask', 'infection control', 'حفاظت فردی'],
  }),

  buildGuide({
    id: 'inf-surface-disinfection-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-surface-disinfection',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ضدعفونی سطوح بالینی و مدیریت پوشش‌های محافظ',
      en: 'Clinical Surface Disinfection & Barriers',
    },
    englishTerminology: 'Environmental Infection Control',
    description: {
      fa: 'پروتکل کنترل عفونت محیطی بر اساس طبقه‌بندی سطوح تماس بالینی (Clinical contact surfaces) و سطوح خانه‌داری، تکنیک دو مرحله‌ای پاکسازی سپس ضدعفونی با رعایت زمان تماس مرطوب (Wet contact time) برچسب محصول و تعویض کاورها.',
      en: 'Environmental infection control workflow distinguishing clinical contact vs. housekeeping surfaces, mandatory two-step clean-then-disinfect process honoring product wet contact time, and impervious barrier turnover.',
    },
    summary: {
      fa: 'برای سطوح شیاردار و دشوار برای تمیزکاری (مثل دکمه‌های یونیت و دستگیره چراغ)، کاور یک‌بارمصرف بهترین محافظ است و برای سطوح بدون کاور تکنیک دو مرحله‌ای پاکسازی سپس ضدعفونی الزامی است.',
      en: 'Impervious barriers protect switches and handpiece hoses, while uncovered clinical contact surfaces require a strict two-step clean-then-disinfect process honoring manufacturer wet contact time.',
    },
    purpose: {
      fa: 'حذف آلودگی‌های زیستی و پیشگیری از انتقال متقاطع پاتوژن‌ها روی سطوح اتاق درمان بین بیماران.',
      en: 'Eliminate cross-contamination across clinical contact surfaces between patient appointments.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'آماده‌سازی و پاکسازی تمامی سطوح تماس بالینی اتاق درمان بین بیماران و در آغاز و پایان روز کاری', en: 'Operatory clinical contact surface turnover between every patient and at start/end of day' },
    ],
    contraindications: [
      { fa: 'استفاده از محلول‌های الکلی یا حلال‌های نامناسب روی روکش چرم صندلی، صفحه نمایشگر یا سنسورهای دیجیتال حساس به ناسازگاری شیمیایی طبق IFU', en: 'Applying incompatible harsh solvents/alcohol onto chair upholstery, screens, or digital sensors contrary to manufacturer IFU' },
    ],
    requiredInstruments: [
      { fa: 'دستکش کار ضخیم (Utility gloves) و PPE محافظ در زمان پاکسازی بین بیماران', en: 'Heavy-duty utility gloves & protective eyewear/mask during operatory turnover' },
    ],
    materials: [
      { fa: 'دستمال/محلول ضدعفونی‌کننده سطوح مورد تایید با اثر توبرکلوسیدال (Intermediate-level disinfectant)', en: 'Hospital-grade tuberculocidal intermediate-level surface disinfectant wipes/solution' },
      { fa: 'کاورهای یک‌بارمصرف نفوذناپذیر (دستگیره چراغ، پنل کلیدها، شیلنگ‌های پوآر و ساکشن، هدست)', en: 'Impervious single-use barriers for light handles, switches, hoses & headrest' },
    ],
    equipmentPreparation: [
      { fa: 'بسته نگه داشتن درب قوطی دستمال ضدعفونی‌کننده جهت جلوگیری از تبخیر حلال و در دسترس بودن رول کاورهای یونیت', en: 'Keep disinfectant wipe canisters sealed against solvent evaporation and stage clean single-use barrier rolls' },
    ],
    contentSections: [
      {
        id: 'inf-surf-sec-overview',
        domain: 'overview',
        title: { fa: '۱. طبقه‌بندی سطوح بالینی در برابر سطوح غیربالینی (CDC)', en: '1. Clinical Contact vs. Housekeeping Surface Classification' },
        body: {
          fa: 'CDC سطوح محیطی را به دو دسته «تماس بالینی» (دستگیره چراغ، شیلنگ‌ها، سینی، دسته کابینت کشوها و کلیدها) و «خانه‌داری» (کف، دیوار، سینک) تقسیم می‌کند. سطوح تماس بالینی میان هر بیمار نیازمند تعویض کاور یا ضدعفونی سطح متوسط هستند.',
          en: 'CDC classifies environmental surfaces into clinical contact surfaces (handles, switches, trays, hoses, x-ray heads) requiring barriers or intermediate-level disinfection between patients, versus housekeeping surfaces (floors, walls, sinks).',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-surf-sec-indications',
        domain: 'indications',
        title: { fa: '۲. چه زمانی کاور محافظ بر ضدعفونی شیمیایی ارجح است؟', en: '2. When Impervious Barriers Outperform Liquid Wiping' },
        body: {
          fa: 'برای کنترل‌های الکتریکی، صفحه‌کلید، سنسورهای دیجیتال رادیوگرافی و دستگیره‌های شیاردار که تمیز کردن کامل آن‌ها دشوار است یا ممکن است رطوبت به مدار آسیب بزند، کاور یک‌بارمصرف استاندارد طلایی است.',
          en: 'Impervious single-use barriers are ideal for recessed switches, digital sensors, x-ray cones, and light handles that resist thorough wiping or suffer fluid ingress.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-surf-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ناسازگاری‌های شیمیایی با چرم یونیت و تجهیزات نوری', en: '3. Material Compatibility & Chemical Restrictions' },
        body: {
          fa: 'غلظت بالای الکل، فنول یا سفیدکننده می‌تواند روکش وینیل صندلی یونیت را ترک‌خورده و کدر کرده یا پوشش لنز لایت‌کیور را خراب کند؛ همواره برچسب سازنده یونیت و ضدعفونی‌کننده (IFU/SDS) چک شود.',
          en: 'Harsh phenolics, concentrated bleach, or incompatible alcohols degrade chair upholstery and curing-light optics; always verify chemical compatibility on both unit and wipe IFUs.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-surf-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. حفاظت فردی لازم هنگام پاکسازی اتاق درمان', en: '4. Required Turnover PPE & Safety Gear' },
        body: {
          fa: 'حذف کاورهای آلوده به خون/بزاق و کار با ضدعفونی‌کننده‌های شیمیایی نیازمند پوشیدن دستکش کار ضخیم، ماسک و عینک محافظ است.',
          en: 'Wear puncture-resistant utility gloves, mask, and protective eyewear during barrier stripping and chemical surface disinfection.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-surf-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. انتخاب ضدعفونی‌کننده سطح متوسط (Tuberculocidal)', en: '5. Selecting Registered Intermediate-Level Disinfectants' },
        body: {
          fa: 'برای سطوح آغشته به خون یا بزاق در دندانپزشکی، محصول ثبت‌شده بیمارستانی دارای ادعای نابودی مایکوباکتریوم توبرکلوزیس (اثر سطح متوسط)، HBV و HIV طبق استاندارد مرکز انتخاب می‌شود.',
          en: 'Select an EPA/health-authority-registered hospital disinfectant with a tuberculocidal (intermediate-level) claim whenever blood contamination is possible.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-surf-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. بررسی زمان تماس مرطوب (Wet Contact Time) محصول', en: '6. Verifying Labeled Wet Contact Time & Wipe Hydration' },
        body: {
          fa: 'دستمال‌های نیمه‌خشک در قوطی بازمانده یا رقیق‌سازی غیردقیق اسپری‌ها اثر ضدعفونی را از بین می‌برد؛ زمان تماس دقیق روی برچسب محصول (IFU) باید مشخص و قابل رؤیت باشد.',
          en: 'Evaporated wipe canisters or improperly diluted sprays fail microbial kill claims; verify wet contact minutes explicitly from the stocked product label.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-surf-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. تکنیک دو مرحله‌ای پاکسازی و سپس ضدعفونی (Clean-Then-Disinfect)', en: '7. Mandatory Two-Step Clean-Then-Disinfect Workflow' },
        body: {
          fa: 'گام ۱: ابتدا با یک دستمال آلودگی‌های آلی و بزاق/خون پاک شوند (مواد آلی ضدعفونی‌کننده را خنثی می‌کنند). گام ۲: با دستمال تازه سطح خیس شده و در کل مدت زمان تماس مرطوب مندرج در IFU مرطوب نگه داشته شود.',
          en: 'Step 1 (Pre-clean): Use a wipe to remove visible blood/saliva bioburden that inactivates disinfectants. Step 2 (Disinfect): Wipe with a fresh wet cloth keeping surfaces visibly wet for the full IFU contact duration.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-surf-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. ممیزی نقاط تماس پرخطر پیش از پذیرش بیمار بعدی', en: '8. High-Touch Surface Inspection QC' },
        body: {
          fa: 'کنترل دستی و بصری سطوح پرتکرار (دستگیره کابینت کشوها، چراغ، دکمه‌های یونیت، کیبورد/موس کاورشده و سرساکشن) و تعویض کاورهای تمیز صرفاً پس از درآوردن دستکش کار و بهداشت دست.',
          en: 'Inspect high-touch zones (drawer pulls, overhead handle, keyboards, switches, vacuum arms) and apply fresh clean barriers only after doffing utility gloves and completing hand hygiene.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-surf-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در ضدعفونی سطوح', en: '9. Common Surface Disinfection Mistakes' },
        body: {
          fa: 'یک‌بار کشیدن دستمال روی خون خشک‌نشده بدون پاکسازی اولیه، خشک کردن سریع سطح با دستمال کاغذی قبل از تکمیل Contact Time، یا جابه‌جا کردن کاور با همان دستکش کثیف.',
          en: 'One-wipe pass over gross debris without pre-cleaning, wiping surfaces dry early, or installing clean barriers while wearing contaminated utility gloves.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-surf-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. عیب‌یابی خشک شدن زودهنگام محلول یا پاره شدن کاور حین کار', en: '10. Addressing Rapid Evaporation or Torn Barriers' },
        body: {
          fa: 'اگر سطح پیش از رسیدن به زمان تماس برچسب خشک شد، بلافاصله با دستمال تازه مجدد خیس شود؛ اگر کاور پلاستیکی حین کار پاره شد، پس از اتمام جلسه کل سطح زیرین با تکنیک دو مرحله‌ای پاکسازی و ضدعفونی شود.',
          en: 'Re-wet surfaces with a fresh wipe if drying occurs before labeled contact time; whenever a barrier tears mid-visit, clean and disinfect the underlying surface thoroughly at turnover.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-surf-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ایمنی استنشاقی اسپری در برابر دستمال و دسترسی SDS', en: '11. Wipe-Over-Spray Safety & Clinic SDS Compliance' },
        body: {
          fa: 'ترجیح دستمال آماده (Spray-wipe-spray یا Wipe) نسبت به پاشش مستقیم اسپری در هوا باعث کاهش آئروسل شیمیایی و تحریک تنفسی کارکنان می‌شود؛ برگه SDS باید در دسترس باشد.',
          en: 'Using pre-saturated wipes instead of aerosolized spraying reduces respiratory chemical exposure; keep product Safety Data Sheets (SDS) accessible.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-surf-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت چک‌لیست‌های نظافت یونیت و جایگزینی کاورها', en: '12. Recording Operatory Turnover & Product Approvals' },
        body: {
          fa: 'ثبت روزانه نظافت اتاق درمان و پایش تاریخ مصرف و برچسب زمان تماس محلول‌های ضدعفونی تاییدشده کلینیک.',
          en: 'Maintain daily operatory turnover checklists and confirm clinic-approved disinfectant contact-time postings.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-surf-p1',
        text: { fa: 'پوشیدن دستکش کار ضخیم (Utility gloves)، ماسک و عینک محافظ پس از خروج بیمار و تخلیه سینی آلوده', en: 'Wear utility gloves, mask, and eyewear after patient departure and contaminated tray removal' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-surf-s1',
        text: { fa: 'جدا کردن تمام کاورهای یک‌بارمصرف به سمت داخل بدون آلوده کردن سطح زیرین و دفع در سطل زباله', en: 'Strip all single-use barriers inside-out without touching clean underlying surfaces' },
        sourceRef: 'cdc-infection',
      },
      {
        id: 'inf-surf-s2',
        text: { fa: 'اجرای تکنیک دومرحله‌ای (پاکسازی دبریس، سپس ضدعفونی با دستمال تازه) و حفظ رطوبت سطح به مدت کامل IFU', en: 'Perform two-step clean-then-disinfect on uncovered clinical surfaces honoring full IFU wet contact time' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-surf-s3',
        text: { fa: 'درآوردن دستکش کار، انجام بهداشت دست و نصب کاورهای محافظ تمیز برای بیمار بعدی', en: 'Doff utility gloves, perform hand hygiene, and install fresh clean barriers for next patient' },
        sourceRef: 'cdc-infection',
      },
    ],
    qualityControl: [
      { fa: 'بازرسی نقاط تماس پرخطر (دستگیره کشوها، دستگیره چراغ، کیبورد/موس کاورشده و ساکشن) پیش از پذیرش بیمار', en: 'Inspect high-touch surfaces (cabinet pulls, light handles, wrapped keyboard/mouse, vacuum hoses) before seating' },
    ],
    troubleshooting: [
      { fa: 'خشک شدن سریع ضدعفونی‌کننده پیش از تکمیل زمان تماس برچسب: اعمال مجدد دستمال تازه و پرهیز از خشک کردن با دستمال کاغذی', en: 'Premature surface drying before labeled contact time: reapply fresh wet wipe without wiping dry' },
    ],
    documentation: [
      { fa: 'ثبت چک‌لیست روزانه نظافت اتاق درمان و نگهداری برگه SDS محلول ضدعفونی تاییدشده کلینیک', en: 'Log daily operatory turnover audits and maintain current SDS sheets for clinic surface disinfectants' },
    ],
    safetyNotes: [
      { fa: 'برای اثربخشی ضدعفونی، سطح باید پیش از ضدعفونی پاکسازی شده و در کل مدت Wet Contact Time مندرج در IFU مرطوب بماند.', en: 'Pre-clean organic soil and keep surfaces visibly wet for the entire IFU-specified wet contact time.' },
    ],
    commonMistakes: [
      { fa: 'اسپری یا کشیدن مستقیم دستمال روی آلودگی خونی بدون پاکسازی اولیه، یا پاک کردن سریع سطح پیش از پایان زمان تماس.', en: 'Wiping over blood/saliva without pre-cleaning or drying surfaces prematurely before contact time expires.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['surface disinfection', 'barriers', 'cdc', 'ضدعفونی سطوح'],
  }),

  buildGuide({
    id: 'inf-instrument-cleaning-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-instrument-cleaning',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'شستشو و پاکسازی اولیه ابزارهای آلوده',
      en: 'Instrument Cleaning & Ultrasonic Decontamination',
    },
    englishTerminology: 'Automated Instrument Pre-Cleaning',
    description: {
      fa: 'مراحل حیاتی انتقال ایمن ابزارها در جعبه درب‌دار ضدنشت، پیش‌خیساندن در محلول آنزیمی، شستشوی مکانیکی با درب بسته (اولتراسونیک/واشر-دیزاینفکتور)، آبکشی کامل و خشک‌کردن بی‌نقص پیش از بسته‌بندی.',
      en: 'Critical reprocessing steps: leak-proof covered container transport, enzymatic holding/pre-soak, automated covered ultrasonic/washer cleaning, rinsing, inspection, and complete drying before packaging.',
    },
    summary: {
      fa: 'استریل کردن ابزار کثیف غیرممکن است؛ بقایای خون یا سمان مانع نفوذ بخار می‌شوند. شستشوی مکانیکی با درب بسته (به جای برس دستی پرخطر) ایمن‌ترین استاندارد CDC است.',
      en: 'Bioburden and cement block steam contact; CDC strongly prefers covered automated ultrasonic or washer cleaning in perforated cassettes over hazardous manual hand scrubbing.',
    },
    purpose: {
      fa: 'حذف کامل مواد آلی، خون و سمان پیش از بسته‌بندی بدون بروز جراحت نیدل‌استیک در اتاق استریل.',
      en: 'Remove organic debris and cement safely prior to packaging while preventing staff sharps injuries.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'پاکسازی تمام ابزارهای چندبارمصرف بحرانی و نیمه‌بحرانی پیش از بسته‌بندی و استریلیزاسیون حرارتی', en: 'Pre-sterilization decontamination of all reusable critical and semi-critical dental instruments' },
    ],
    contraindications: [
      { fa: 'قرار دادن هندپیس‌ها، آینه‌های چسبی یا ابزارهای غیرقابل غوطه‌وری در اولتراسونیک برخلاف دستورالعمل سازنده (IFU)', en: 'Immersing non-immersible handpieces or sensitive instruments in ultrasonic baths contrary to manufacturer IFU' },
    ],
    requiredInstruments: [
      { fa: 'حمام شستشوی التراسونیک درب‌دار یا واشر-دیزاینفکتور (Washer-disinfector)', en: 'Covered ultrasonic cleaner or dental washer-disinfector' },
      { fa: 'کست ابزار مشبک، جعبه انتقال درب‌دار ضدنشت، و برس دسته‌بلند (در موارد استثنای محدود)', en: 'Perforated cassettes, rigid leak-proof transport bin & long-handled brush' },
    ],
    materials: [
      { fa: 'محلول دترجنت آنزیماتیک پزشکی با pH خنثی و دستکش کار ضخیم + شیلد صورت', en: 'Medical-grade neutral-pH enzymatic detergent, utility gloves & face shield' },
      { fa: 'حوله بدون پرز یا هوای فیلترشده برای خشک کردن کامل ابزارها', en: 'Lint-free towels or filtered air for thorough drying' },
    ],
    equipmentPreparation: [
      { fa: 'تعویض روزانه محلول اولتراسونیک (یا زودتر در صورت کدر شدن)، گاززدایی محلول تازه (Degas) و اجرای تست فویل طبق IFU دستگاه', en: 'Replace ultrasonic solution daily (or when turbid), degas fresh bath, and run periodic foil test per unit IFU' },
    ],
    contentSections: [
      {
        id: 'inf-clean-sec-overview',
        domain: 'overview',
        title: { fa: '۱. چرا پاکسازی مکانیکی رکن استریلیزاسیون است؟', en: '1. Why Decontamination Precedes Sterilization' },
        body: {
          fa: '«ابزاری که تمیز نباشد استریل نمی‌شود»؛ خون خشک‌شده، بافت و سمان دندانپزشکی لایه‌ای محافظ روی میکروارگانیسم‌ها ایجاد کرده و مانع نفوذ بخار در اتوکلاو می‌شوند.',
          en: 'Items cannot be reliably sterilized unless first cleaned; dried blood, tissue, and dental cements insulate microbes from direct steam contact.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-clean-sec-indications',
        domain: 'indications',
        title: { fa: '۲. شمول در تمام ابزارهای بحرانی و نیمه‌بحرانی چندبارمصرف', en: '2. Scope Across Critical & Semi-Critical Instruments' },
        body: {
          fa: 'تمامی ابزارهای جراحی (فورسپس، الواتور، پریوتوم)، پریودنتال (کورت و اسکیلر)، ترمیمی و تشخیصی پیش از ورود به منطقه تمیز بسته‌بندی باید در بخش کثیف پاکسازی شوند.',
          en: 'All surgical, periodontal, restorative, and diagnostic reusable instruments must undergo standardized cleaning in the receiving/decontamination zone before moving to clean packaging.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-clean-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت شوینده‌های خورنده (وایتکس) و هندپیس در حمام', en: '3. Prohibited Corrosive Chemicals & Handpiece Submersion' },
        body: {
          fa: 'هرگز از هیپوکلریت سدیم (وایتکس) یا صابون‌های خانگی در اولتراسونیک استفاده نکنید (باعث زنگ‌زدگی و خوردگی استیل و کارباید می‌شوند). همچنین هندپیس‌های هوایی/توربین بدون تایید صریح IFU نباید غوطه‌ور شوند.',
          en: 'Never run household soaps or corrosive bleach in ultrasonic baths (causes stainless pitting); never submerge handpieces in ultrasonic baths unless explicitly permitted by manufacturer IFU.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-clean-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. مزیت کست‌های مشبک و واشرهای خودکار (CDC)', en: '4. Safety Advantage of Cassettes & Automated Washers' },
        body: {
          fa: 'شستشوی مکانیکی (اولتراسونیک یا واشر-دیزاینفکتور) همراه کست‌های مشبک تماس دست کارشناس با لبه‌های تیز را به حداقل می‌رساند و راندمان کاویتاسیون یکنواخت ایجاد می‌کند.',
          en: 'Perforated cassettes processed inside automated washers or ultrasonic baths sharply reduce percutaneous staff injuries compared with loose-instrument hand scrubbing.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-clean-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. دترجنت آنزیماتیک پزشکی و نگهداری مرطوب (Holding Solution)', en: '5. Enzymatic Detergents & Pre-Soak Holding Solutions' },
        body: {
          fa: 'در صورت تاخیر شستشو، قرار دادن ابزارها در ژل/اسپری یا محلول آنزیماتیک نگه‌دارنده مانع خشک شدن خون و چسبیدن پروتئین به مفاصل ابزار می‌شود.',
          en: 'When cleaning is delayed, keep soiled trays moist using a holding spray/enzymatic soak so blood does not dry inside hinges and serrations.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-clean-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. گاززدایی محلول تازه (Degas) و تست کاویتاسیون فویل', en: '6. Fresh-Bath Degassing & Aluminum-Foil Cavitation Check' },
        body: {
          fa: 'محلول تازه ریخته‌شده حاوی حباب‌های گاز است که کاویتاسیون اولتراسونیک را خنثی می‌کند؛ پیش از اولین لود، سیکل Degas طبق IFU اجرا و دوره‌ای تست کاویتاسیون انجام شود.',
          en: 'Freshly mixed ultrasonic fluid traps dissolved air that dampens cavitation; run a degas cycle per unit IFU before loading instruments and run periodic cavitation checks.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-clean-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی ایمن انتقال، اولتراسونیک درب‌بسته، آبکشی و خشک‌کردن', en: '7. Covered Transport, Ultrasonic Cycle, Rinse & Dry Sequence' },
        body: {
          fa: '۱) انتقال در باکس سخت درب‌دار؛ ۲) دفع اشیاء تیز یک‌بارمصرف با دستکش ضخیم و شیلد؛ ۳) باز گذاشتن لولای ابزار داخل سبد مشبک؛ ۴) اجرای کامل سیکل اولتراسونیک با درب بسته طبق IFU؛ ۵) آبکشی و خشک‌کردن ۱۰۰٪ با حوله بدون پرز پیش از بازرسی بصری.',
          en: '1) Transport in rigid leak-proof covered box; 2) clear single-use sharps in utility gloves + face shield; 3) open instrument hinges in cassette/basket; 4) run covered ultrasonic cycle per IFU; 5) rinse cleanly and dry 100% with lint-free towels before visual inspection.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-clean-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. بازرسی بصری با نور کافی و رد ابزار دارای باقی‌مانده', en: '8. Illuminated Visual Inspection & Re-Clean Criterion' },
        body: {
          fa: 'بررسی لولاها، شیارها و سر کاربایدهای ابزار زیر نور مستقیم در بخش تمیز؛ هر ابزار دارای لکه خون، سمان یا کامپوزیت باید مجدداً برای تمیزکاری برگردانده شود.',
          en: 'Inspect box locks, serrations, and tips under bright illumination; return any instrument showing retained cement, composite, or organic soil for repeat cleaning.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-clean-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در بخش کثیف اتاق استریل', en: '9. Common Decontamination Mistakes' },
        body: {
          fa: 'انتقال ابزار روی سینی باز در راهرو، بستن قفل فورسپس در حمام، روشن کردن اولتراسونیک بدون درب (پخش آئروسل آلوده)، و بسته‌بندی ابزار نمدار.',
          en: 'Carrying loose soiled trays down corridors, ratcheting hinges shut in baskets, operating ultrasonic cleaners lid-off (aerosol plume), and pouching damp tools.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-clean-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع لکه سمان سخت‌شده و کدری زودرس محلول', en: '10. Handling Hardened Cement & Rapid Bath Turbidity' },
        body: {
          fa: 'سمان یا رزین سفت‌شده که در اولتراسونیک پاک نشده است باید با برس دسته‌بلند زیر سطح مایع (برای جلوگیری از پاشش آئروسل) و با دستکش کار ضخیم پاک شود؛ محلول کدر بلافاصله تعویض می‌گردد.',
          en: 'Scrub persistent cement using a long-handled brush held below the fluid surface while wearing utility gloves/face shield to suppress splatter; drain and refill cloudy baths immediately.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-clean-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از نیدل‌استیک و کنترل آئروسل اولتراسونیک', en: '11. Sharps-Injury Prevention & Aerosol Containment' },
        body: {
          fa: 'باز نگه داشتن درب اولتراسونیک هنگام کار دستگاه آئروسل حاوی باکتری پخش می‌کند؛ همچنین هرگز دست برهنه یا با دستکش معاینه نازک داخل مخزن پر از ابزار تیز فرو نبرید.',
          en: 'Keep ultrasonic lids closed during operation to contain bioaerosols and never reach bare-handed or in exam gloves into baskets of sharp instruments.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-clean-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت تعویض روزانه محلول و تست کاویتاسیون', en: '12. Logging Bath Changes & Ultrasonic Foil Tests' },
        body: {
          fa: 'ثبت تعویض روزانه دترجنت آنزیماتیک و نتایج تست دوره‌ای فویل آلومینیوم (بررسی یکنواختی حفره‌دار شدن) در دفتر اتاق استریل.',
          en: 'Log daily enzymatic bath changes and periodic aluminum-foil cavitation checks in the sterilization room QA binder.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-clean-p1',
        text: { fa: 'پوشیدن دستکش ضخیم کار، عینک/شیلد، ماسک و گان مقاوم به مایعات در بخش دریافت/شستشوی اتاق استریل', en: 'Don puncture-resistant utility gloves, face shield, mask, and fluid-resistant gown in cleaning zone' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-clean-s1',
        text: { fa: 'انتقال با جعبه درب‌دار، دفع اجسام تیز یک‌بارمصرف در سیفتی باکس و خیساندن آنزیمی در صورت تاخیر شستشو', en: 'Transport in rigid covered bin, clear disposables into sharps box, and pre-soak enzymatically if delayed' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-clean-s2',
        text: { fa: 'باز کردن لولاهای ابزار داخل سبد مشبک و اجرای کامل سیکل اولتراسونیک با درب بسته طبق IFU', en: 'Open instrument hinges inside perforated cassette/basket and run covered ultrasonic cycle per IFU' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
      {
        id: 'inf-clean-s3',
        text: { fa: 'آبکشی کامل بقایای شوینده، خشک‌کردن ۱۰۰٪ با حوله بدون پرز و بازرسی بصری نبود خون یا سمان', en: 'Rinse detergent thoroughly, dry 100% with lint-free towels, and inspect visually for residual debris' },
        sourceRef: 'cdc-infection',
      },
    ],
    qualityControl: [
      { fa: 'برگرداندن هر ابزار دارای سمان یا لکه خشک‌شده برای پاکسازی مجدد پیش از ورود به مرحله بسته‌بندی', en: 'Return any instrument retaining cement or organic soil for repeat cleaning prior to packaging' },
    ],
    troubleshooting: [
      { fa: 'سمان سخت‌شده باقی‌مانده بعد از اولتراسونیک: پاکسازی زیر سطح مایع با برس دسته‌بلند و دستکش کار ضخیم', en: 'Hardened cement post-ultrasonic: brush gently below liquid surface with long-handled brush and utility gloves' },
    ],
    documentation: [
      { fa: 'ثبت تعویض روزانه محلول اولتراسونیک و نتایج تست دوره‌ای کاویتاسیون/فویل آلومینیوم در دفتر اتاق استریل', en: 'Log daily ultrasonic solution changes and periodic foil cavitation tests in sterilization room log' },
    ],
    safetyNotes: [
      { fa: 'شستشوی مکانیکی (اولتراسونیک/واشر) بر شستشوی دستی ارجح است و درب دستگاه هنگام روشن بودن باید بسته بماند.', en: 'Prefer automated ultrasonic/washer cleaning over hand scrubbing and keep the lid closed during cycles.' },
    ],
    commonMistakes: [
      { fa: 'قرار دادن ابزار لولادار بسته درون سبد، روشن کردن دستگاه بدون درب، یا پوچ‌گذاری ابزار مرطوب.', en: 'Loading closed hinged tools, running uncovered ultrasonic baths, or packaging damp instruments.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['ultrasonic cleaning', 'enzymatic', 'decontamination', 'شستشوی ابزار'],
  }),

  buildGuide({
    id: 'inf-instrument-packaging-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-instrument-packaging',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'بسته‌بندی، پوچ‌گذاری و برچسب‌زنی ابزارها',
      en: 'Instrument Packaging & Pouch Sealing',
    },
    englishTerminology: 'Sterilization Pouching & Labeling',
    description: {
      fa: 'استانداردهای بسته‌بندی و پوچ‌گذاری ابزارهای خشک و تمیز: انتخاب سایز مناسب پوچ، قراردادن اندیکاتور شیمیایی داخلی، سیل حرارتی یا تا زدن دقیق خط پرفراژ، باز گذاشتن ابزار لولادار و درج اطلاعات ردیابی لود.',
      en: 'Standards for wrapping and pouching clean dry instruments: proper pouch sizing, internal Class 4/5 chemical indicators, wrinkle-free sealing along perforation, open hinges, and load-tracking labels.',
    },
    summary: {
      fa: 'پوچ بیش از حد پر یا مرطوب، مهروموم چروک‌دار یا ابزار لولادار قفل‌شده باعث پاره شدن پوچ در اتوکلاو و شکست سد استریل پس از خروج از دستگاه می‌شود.',
      en: 'Overstuffed pouches, wet tools, creased seals, or locked ratchets block steam penetration and breach sterile barrier integrity post-autoclaving.',
    },
    purpose: {
      fa: 'حفظ استریل بودن ابزارها پس از اتوکلاو تا لحظه باز شدن بسته در حضور بیمار (Event-related sterility).',
      en: 'Maintain sterile barrier integrity from autoclave unloading until chairside opening (event-related sterility).',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'بسته‌بندی کلیه ابزارها و کست‌های تمیز و خشک پیش از استریلیزاسیون در اتوکلاو بخار برای نگهداری استریل تا زمان مصرف', en: 'Wrapping and pouching clean dry instruments and cassettes prior to steam sterilization and sterile storage' },
    ],
    contraindications: [
      { fa: 'پوچ‌گذاری ابزارهای خیس، زنگ‌زده یا دارای بقایای سمان و خون، یا استفاده مجدد از پوچ یک‌بارمصرف اتوکلاوشده', en: 'Packaging wet/soiled tools or reusing single-use sterilization pouches' },
    ],
    requiredInstruments: [
      { fa: 'دستگاه سیلر حرارتی کالیبره‌شده (Heat sealer) یا میز کار تمیز برای پوچ‌های خودچسب', en: 'Heat-sealing unit or clean packaging bench for self-seal pouches' },
    ],
    materials: [
      { fa: 'پوچ استریل مدیکال گرید در سایزهای متناسب، محافظ نوک ابزارهای تیز و رپ (Wrap) مخصوص کست', en: 'Medical-grade pouches, vented tip guards & cassette sterilization wraps' },
      { fa: 'اندیکاتورهای شیمیایی داخلی (کلاس ۴ یا ۵) و خارجی در هر بسته/پوچ', en: 'Internal (Type 4/5) and external chemical indicators inside every package' },
      { fa: 'برچسب‌زن یا ماژیک غیرمحلول بدون نفوذ جوهر برای درج تاریخ، شماره اتوکلاو و شماره لود', en: 'Sterilization load labeler or non-bleeding marker (date, unit #, load #)' },
    ],
    equipmentPreparation: [
      { fa: 'تمیز بودن سطح میز بخش بسته‌بندی (Clean zone) و آماده بودن دمای دستگاه سیلر حرارتی پیش از کار', en: 'Verify clean dry packaging bench surface and heated sealer readiness before pouching' },
    ],
    contentSections: [
      {
        id: 'inf-pack-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اصل سترونی مبتنی بر رویداد (Event-Related Sterility)', en: '1. Event-Related Sterility & Barrier Function' },
        body: {
          fa: 'بسته‌بندی صحیح پس از پاکسازی و خشک‌شدن، اجازه نفوذ بخار را در اتوکلاو داده و پس از آن تا لحظه پارگی، رطوبت، افتادن یا باز شدن در کنار یونیت، ابزار را استریل نگه می‌دارد.',
          en: 'Properly sealed medical-grade packaging admits steam during autoclaving and preserves sterility until an integrity event (tear, moisture, drop) or chairside opening occurs.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-pack-sec-indications',
        domain: 'indications',
        title: { fa: '۲. تطابق بسته‌بندی با نوع ابزار و زمان نگهداری', en: '2. Matching Packaging Modality to Clinical Storage' },
        body: {
          fa: 'کلیه ابزارهای بحرانی و نیمه‌بحرانی که بلافاصله مصرف نمی‌شوند باید در پوچ یا رپ تاییدشده بسته‌بندی و استریل شوند (از استریل باز بدون بسته برای ابزارهای نگهداری‌شونده خودداری کنید).',
          en: 'Package all critical and semi-critical instruments intended for storage in cleared pouches, wraps, or wrapped cassettes rather than autoclaving unwrapped for shelf storage.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت دوپوچ‌کردن غیراستاندارد و بازمصرف پوچ', en: '3. Prohibited Pouch Reuse & Unvalidated Double-Pouching' },
        body: {
          fa: 'پوچ کاغذی-پلاستیکی فقط برای یک چرخه طراحی شده و الیاف کاغذ پس از بخار توان سدی خود را از دست می‌دهند. همچنین دوپوچ‌کردن فقط با پوچ‌های هم‌تاییدیه سازنده و جهت هم‌راستای کاغذ-به-کاغذ و پلاستیک-به-پلاستیک مجاز است.',
          en: 'Never reuse pouches (paper fibers degrade after one steam cycle); only double-pouch using manufacturer-validated sizes aligned paper-to-paper and plastic-to-plastic without folding.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-pack-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. باز کردن لولاها و محافظت نوک ابزارهای تیز', en: '4. Hinge Opening & Sharp-Tip Guarding' },
        body: {
          fa: 'فورسپس، قیچی و هموستات‌ها باید کاملاً باز در پوچ گذاشته شوند تا بخار به مفصل برسد؛ ابزارهای نوک‌تیز (اکسپلورر، اسکیلر) با گارد سیلیکونی سوراخ‌دار محافظت شوند تا کاغذ پاره نشود.',
          en: 'Leave hinged forceps and hemostats unlatched so steam reaches joint crevices, and fit vented tip protectors over sharp explorers or scalers to prevent pouch perforation.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. اندیکاتورهای شیمیایی داخلی و برچسب ردیابی غیرمحلول', en: '5. Internal Chemical Indicators & Safe Ink Labeling' },
        body: {
          fa: 'هر پوچ یا کست نیازمند اندیکاتور شیمیایی داخلی است تا رسیدن شرایط استریل به مرکز بسته تایید شود. نوشتن اطلاعات لود باید روی بخش پلاستیکی، خارج از خط سیل یا با لیبل مخصوص انجام شود (نه روی کاغذ منفذدار).',
          en: 'Place a Type 4/5 internal chemical indicator inside every pouch or cassette; label load/date info strictly on the plastic film, outside the seal seam, or via sterilization labels—never ink porous paper.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. تنظیم سیلر حرارتی و تمیزی میز بخش بسته‌بندی', en: '6. Heat-Sealer Inspection & Clean-Bench Readiness' },
        body: {
          fa: 'تمیز بودن میز بسته‌بندی در منطقه تمیز (جدا از سینک شستشو) و تست یکنواختی خط دوخت سیلر حرارتی از نشت هوا پس از خروج از اتوکلاو پیشگیری می‌کند.',
          en: 'Stage packaging on a clean dry bench separated from decontamination sinks and confirm uniform heat-sealer seams free of burn marks.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-pack-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. مراحل استاندارد پوچ‌گذاری و بستن بدون چروک', en: '7. Standard Pouch Loading & Wrinkle-Free Sealing Workflow' },
        body: {
          fa: '۱) اطمینان از خشکی کامل ابزار؛ ۲) قرار دادن دسته به سمت انتهای بازشو (Peel end) و پر کردن حداکثر تا سه‌چهارم؛ ۳) قرار دادن اندیکاتور داخلی در مرکز؛ ۴) خارج کردن هوای اضافه و تا زدن دقیق روی خط پرفراژ یا سیل حرارتی بدون چروک؛ ۵) درج شماره اتوکلاو، لود و تاریخ.',
          en: '1) Confirm 100% dry tools; 2) load handles toward peel-open chevron filling <=3/4 capacity; 3) insert internal indicator; 4) expel excess air and seal cleanly on the perforation line without creases; 5) label sterilizer #, load #, and date.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل دستی لبه‌های دوخت و حاشیه ایمن', en: '8. Seal-Seam Integrity & Margin Clearance QC' },
        body: {
          fa: 'لمس و مشاهده تمام عرض خط سیل پیش از قرارگیری در سبد اتوکلاو جهت حصول اطمینان از نبود چین، تونل هوا یا تماس ابزار با نوار چسب.',
          en: 'Visually inspect the entire seal width for wrinkles, gaps, or trapped instruments prior to autoclave rack loading.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در پوچ‌گذاری و برچسب‌زنی', en: '9. Common Packaging & Labeling Mistakes' },
        body: {
          fa: 'پر کردن بیش‌ازحد پوچ (ترکیدن در سیکل وکیوم)، نوشتن با خودکار جوهری روی سمت کاغذی (نفوذ جوهر)، فراموش کردن اندیکاتور داخلی و چسباندن پوچ خودچسب خارج از خط پرفراژ.',
          en: 'Overstuffing pouches (bursting under vacuum), writing with ink directly on porous paper, omitting internal indicators, and folding adhesive flaps crookedly off the score line.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. برخورد با سوراخ‌شدن کاغذ یا چروک‌شدن خط سیل', en: '10. Resolving Punctured Paper or Creased Seals' },
        body: {
          fa: 'در صورت مشاهده سوراخ ریز یا چروک در نوار چسب، پوچ باطل است و باید با گارد نوک و پوچ جدید مجدداً بسته‌بندی شود؛ هرگز روی پوچ چسب کاغذی نزنید.',
          en: 'Discard any punctured or creased pouch immediately, add vented tip guards, and repackage fresh—never patch holes with tape.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. جهت قرارگیری دسته ابزار برای بازکردن اسپتیک کنار یونیت', en: '11. Handle-First Orientation for Aseptic Chairside Presentation' },
        body: {
          fa: 'قرار دادن دسته ابزار به سمت علامت بازشو (Chevron) اجازه می‌دهد تیم درمان بسته را بدون تماس دستکش آلوده یا دست برهنه با قسمت کاری استریل ابزار باز و ارائه کند.',
          en: 'Orienting instrument handles toward the peel chevron allows clinicians to retrieve tools cleanly by the handle without contaminating working tips.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-pack-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت اطلاعات ردیابی روی هر بسته پیش از اتوکلاو', en: '12. Pre-Sterilization Load Traceability Labeling' },
        body: {
          fa: 'درج کد دستگاه اتوکلاو، شماره لود متوالی و تاریخ استریلیزاسیون روی لیبل هر بسته برای اتصال مستقیم به دفتر کنترل کیفی و پرونده جراحی.',
          en: 'Label every package with sterilizer ID, sequential load number, and date to link shelf inventory to QA logs and surgical patient records.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-pack-p1',
        text: { fa: 'اطمینان از خشکی ۱۰۰٪ تمام ابزارها، روانکاری لولای ابزارهای جراحی و باز کردن ضامن/قفل‌ها', en: 'Confirm instruments are 100% dry, hinges lubricated per IFU, and ratchets unlocked' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-pack-s1',
        text: { fa: 'قرار دادن ابزار با دسته به سمت بازشو، نصب محافظ نوک تیز، و افزودن اندیکاتور شیمیایی داخلی در پوچ (پرشدگی <=۳/۴)', en: 'Load handles toward peel end, guard sharp tips, insert internal indicator, and fill <=3/4 capacity' },
        sourceRef: 'cdc-infection',
      },
      {
        id: 'inf-pack-s2',
        text: { fa: 'خروج هوای اضافه، تا زدن دقیق روی خط پرفراژ (یا سیل حرارتی) بدون چروک و درج شماره لود و تاریخ روی بخش ایمن', en: 'Expel excess air, seal wrinkle-free along score line or heat-sealer, and apply load/date label safely' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'کنترل دستی نوار سیل هر پوچ جهت نبود کانال باز یا پارگی کاغذ پیش از چیدمان روی سینی اتوکلاو', en: 'Inspect every seal seam for creases, gaps, or tip punctures before loading sterilizer trays' },
    ],
    troubleshooting: [
      { fa: 'سوراخ‌شدن کاغذ پوچ توسط نوک تیز یا چروک خط چسب: تعویض کامل پوچ با نصب محافظ سیلیکونی نوک ابزار', en: 'Tip puncture or creased adhesive flap: discard pouch, add vented tip guard, and repackage cleanly' },
    ],
    documentation: [
      { fa: 'درج کد اتوکلاو، تاریخ استریل و شماره لود متوالی روی لیبل هر بسته یا حاشیه بیرونی پوچ جهت ردیابی', en: 'Record sterilizer ID, date, and sequential load number on every package label for traceability' },
    ],
    safetyNotes: [
      { fa: 'ابزارهای لولادار باید در حالت باز درون پوچ قرار گیرند و پوچ بیش از سه‌چهارم پر نشود تا بخار نفوذ کرده و درز بسته پاره نشود.', en: 'Leave hinged instruments unlocked inside pouches and fill <=3/4 so steam penetrates without bursting seals.' },
    ],
    commonMistakes: [
      { fa: 'تا زدن نوار چسب بیرون از خط پرفراژ با چروک یا نوشتن جوهر مستقیم روی بخش کاغذی پوچ.', en: 'Creasing self-seal adhesive edges or writing with bleed-prone ink directly onto porous pouch paper.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['packaging', 'pouch', 'labeling', 'بسته بندی ابزار'],
  }),

  buildGuide({
    id: 'infection-turnover',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-sterilization-workflow',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'چرخه کامل استریلیزاسیون و آماده‌سازی یونیت بین بیماران',
      en: 'Sterilization Workflow & Operatory Turnover',
    },
    englishTerminology: 'Instrument Reprocessing & Autoclave Cycle',
    description: {
      fa: 'جریان استاندارد یک‌طرفه (کثیف به تمیز) در اتاق استریل مرکزی و عملیات آماده‌سازی یونیت بین بیماران؛ از دفع ایمن اجسام تیز و فلاش هندپیس‌ها تا چیدمان تک‌لایه کاغذ-به-پلاستیک، انتخاب سیکل از دفترچه سازنده و خشک‌شدن کامل لود.',
      en: 'End-to-end unidirectional dirty-to-clean sterilization room workflow and chairside turnover: sharps disposal, 20–30s handpiece flush, ultrasonic cleaning, single-layer paper-to-plastic loading, IFU cycle verification, and dry-pack inspection.',
    },
    summary: {
      fa: 'مهم‌ترین اصل ایمنی اتاق استریل حفظ مسیر یک‌طرفه بدون بازگشت است: دریافت و شستشو -> خشک و بسته‌بندی -> استریل با سیکل IFU -> سرد شدن و انبارش خشک؛ بسته‌های مرطوب (Wet pack) نامعتبر محسوب می‌شوند.',
      en: 'Strict dirty-to-clean unidirectional separation prevents recontamination; run validated sterilizer cycles strictly per device IFU, avoid stacking pouches, and reject any damp wet packs.',
    },
    purpose: {
      fa: 'تضمین جریان یک‌طرفه (کثیف به تمیز) در اتاق استریل و اطمینان از استریل بودن و خشکی کامل همه بسته‌ها بین بیماران.',
      en: 'Enforce strict dirty-to-clean workflow in central sterilization and validate dry sterile pack readiness.',
    },
    difficulty: 'basic',
    estimatedMinutes: 15,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'پردازش مجدد کلیه سینی‌های ابزار آلوده و آماده‌سازی کامل اتاق درمان بین بیماران متوالی', en: 'Full instrument reprocessing and operatory turnover between consecutive patients' },
    ],
    contraindications: [
      { fa: 'استفاده بالینی از بسته‌های مرطوب (Wet pack)، پوچ‌های پاره یا استریل‌کردن ابزارهای حساس به حرارت برخلاف IFU', en: 'Releasing wet packs or torn pouches clinically, or autoclaving heat-sensitive items contrary to manufacturer IFU' },
    ],
    requiredInstruments: [
      { fa: 'دستکش ضخیم کار (Utility gloves) و PPE کامل', en: 'Heavy-duty utility gloves & full PPE' },
      { fa: 'حمام اولتراسونیک/واشر و اتوکلاو بخار کالیبره‌شده دارای چرخه خشک‌کن', en: 'Ultrasonic/washer cleaner & calibrated steam autoclave with validated drying cycle' },
      { fa: 'رک عمودی یا سینی مشبک برای چیدمان کاغذ کنار پلاستیک در اتوکلاو', en: 'Vertical pouch rack / perforated trays enabling paper-to-plastic spacing' },
    ],
    materials: [
      { fa: 'دستمال ضدعفونی‌کننده سطوح مورد تایید (Tuberculocidal)', en: 'Hospital-grade tuberculocidal surface wipes' },
      { fa: 'پوچ استریل، اندیکاتورهای شیمیایی داخلی کلاس ۴ یا ۵، و کاورهای محافظ یونیت', en: 'Sterilization pouches, Class 4/5 integrators & fresh surface barriers' },
      { fa: 'آب مقطر تازه (Distilled/deionized) برای مخزن اتوکلاو طبق IFU دستگاه', en: 'Fresh distilled/deionized water for autoclave reservoir per manufacturer IFU' },
    ],
    equipmentPreparation: [
      { fa: 'بررسی سطح آب مقطر تازه مخزن تمیز، تمیزی واشر درب اتوکلاو و اجرای تست روزانه هوازدایی (Bowie-Dick) در اتوکلاوهای وکیوم طبق IFU', en: 'Verify clean distilled water reservoir, wipe door gasket, and run daily air-removal test (Bowie-Dick) on prevacuum units per IFU' },
    ],
    contentSections: [
      {
        id: 'inf-turn-sec-overview',
        domain: 'overview',
        title: { fa: '۱. معماری جریان یک‌طرفه کثیف به تمیز (CDC)', en: '1. Unidirectional Dirty-to-Clean Reprocessing Architecture' },
        body: {
          fa: 'اتاق استریل مرکزی باید به ۴ زون مجزا بدون تداخل مسیر تقسیم شود: ۱) دریافت، پاکسازی و ضدعفونی؛ ۲) خشک‌کردن و بسته‌بندی؛ ۳) استریلیزاسیون؛ ۴) سرد شدن و انبارش استریل بسته. هرگونه حرکت معکوس از زون تمیز به کثیف خطر آلودگی متقاطع ایجاد می‌کند.',
          en: 'Central sterilization requires four sequential zones without cross-traffic: 1) Receiving & Decontamination, 2) Drying & Packaging, 3) Sterilization, and 4) Cooling & Closed Clean Storage.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-turn-sec-indications',
        domain: 'indications',
        title: { fa: '۲. هماهنگی همزمان اتاق درمان و اتاق استریل بین بیماران', en: '2. Coordinating Chairside Turnover with Central Reprocessing' },
        body: {
          fa: 'همزمان با انتقال ابزارهای کثیف داخل باکس درب‌دار به اتاق استریل، توربین‌ها فلاشینگ ۲۰-۳۰ ثانیه‌ای شده، استریل حرارتی هندپیس‌ها انجام و سطوح یونیت کاورگذاری و ضدعفونی می‌شوند.',
          en: 'While covered trays transfer to sterilization, chairside teams flush handpieces 20–30 seconds, remove handpieces for heat sterilization, and perform two-step surface turnover.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-turn-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت استریل شیمیایی غوطه‌وری برای ابزار قابل اتوکلاو', en: '3. Prohibition of Cold Sterilants for Heat-Tolerant Tools' },
        body: {
          fa: 'استفاده از محلول‌های ضدعفونی مایع به جای اتوکلاو برای ابزارهای قابل تحمل حرارت مجاز نیست زیرا قابلیت پایش بیولوژیک ندارند؛ و هندپیس‌های متصل به شیلنگ حتماً باید بین هر بیمار با حرارت (نه صرفاً دستمال الکلی) استریل شوند.',
          en: 'Never substitute cold liquid sterilants for heat-tolerant dental instruments, and always heat-sterilize dental handpieces and prophy angles between patients rather than surface-wiping.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-turn-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اتوکلاو بخار، رک عمودی پوچ و نگهداری هندپیس‌ها', en: '4. Steam Autoclaves, Pouch Racks & Handpiece Reprocessing' },
        body: {
          fa: 'چیدن پوچ‌ها روی رک عمودی (لبه کاغذی کنار لبه پلاستیکی) گردش آزاد بخار و خشک‌شدن یکنواخت را تضمین می‌کند؛ روغن‌کاری و پاکسازی هندپیس‌ها قبل یا بعد از اتوکلاو دقیقاً مطابق دستور سازنده هندپیس انجام می‌شود.',
          en: 'Vertical pouch racks (paper-to-plastic orientation) ensure free steam circulation and drying; clean, lubricate, and pouch handpieces strictly per handpiece manufacturer IFU.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'inf-turn-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. آب مقطر تمیز، پوچ استاندارد و اندیکاتور داخلی', en: '5. Fresh Distilled Water, Pouches & Internal Integrators' },
        body: {
          fa: 'استفاده از آب شهری پر املاح به سوپاپ‌ها و هیتر اتوکلاو آسیب می‌زند و رسوب روی ابزار می‌گذارد؛ همیشه از آب مقطر/دیونیزه مطابق مشخصات سازنده اتوکلاو استفاده کنید.',
          en: 'Hard tap water leaves scale deposits on instruments and clogs sterilizer valves; fill reservoirs strictly with fresh distilled/deionized water meeting autoclave IFU specs.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-turn-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. پارامترهای سیکل اتوکلاو بر اساس بروشور رسمی دستگاه (IFU)', en: '6. Cycle Parameters Governed by Sterilizer Manufacturer IFU' },
        body: {
          fa: 'دما، فشار، زمان نگهداری (Exposure time) و زمان خشک‌کن بسته به نوع دستگاه (کلاس B پیش‌خلاء در برابر گراویتی) و بار (بسته‌بندی‌شده در برابر کست سنگین) متفاوت است؛ انتخاب برنامه همیشه از روی دفترچه رسمی دستگاه و برچسب بسته‌بندی انجام می‌شود.',
          en: 'Exact holding temperatures, pressures, exposure minutes, and drying phases vary by sterilizer model (prevacuum Class-B vs. gravity) and pack density; select cycles strictly from validated sterilizer IFU charts.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'inf-turn-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی بارگذاری تک‌لایه، چرخه کامل و سردشدن در اتاق استریل', en: '7. Single-Layer Loading, Validated Cycle & Cooling Sequence' },
        body: {
          fa: '۱) فلاش خطوط آب ۲۰–۳۰ ثانیه؛ ۲) دفع تیزها، شستشو، خشک‌کردن و پوچ‌گذاری؛ ۳) چیدمان تک‌لایه بدون روی‌هم‌انباشتن یا مسدود کردن سنسورها؛ ۴) اجرای کامل سیکل استریل + فاز خشک‌کن؛ ۵) باز نکردن درب تا پایان خشک‌کن و قرار دادن سینی برای خنک شدن روی سطح خشک و تمیز بدون تماس با دست مرطوب.',
          en: '1) Flush handpieces/syringes 20–30s; 2) dispose sharps, clean, dry, and pouch; 3) load single layer without stacking or touching chamber walls; 4) complete full sterilization + drying cycle; 5) allow packs to cool undisturbed on clean dry surfaces before handling or closed-cabinet storage.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-turn-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. معیارهای تایید لود: پرینت، اندیکاتور و خشک‌بودن ۱۰۰٪', en: '8. Unloading QC: Printout, Indicators & 100% Dry Packs' },
        body: {
          fa: 'پیش از تایید و قفسه‌چینی بسته‌ها سه مورد بررسی می‌شود: ۱) تایید پارامترهای مکانیکی روی پرینت/نمایشگر، ۲) تغییر رنگ اندیکاتور خارجی (و داخلی حین باز کردن)، ۳) خشکی کامل کاغذ پوچ بدون کوچک‌ترین رطوبت.',
          en: 'Verify three criteria before releasing packages: 1) cycle printout achieved target parameters, 2) chemical indicator color change, and 3) 100% dry pouch paper.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-turn-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول بارگذاری بیش‌ازحد و بازکردن زودهنگام درب', en: '9. Common Overloading & Early-Door-Opening Errors' },
        body: {
          fa: 'چیدن چندلایه پوچ‌ها روی هم (جلوگیری از خروج هوا و خشک‌شدن)، بازکردن درب اتوکلاو پیش از پایان فاز خشک‌کن (ایجاد Wet pack)، و انبارش بسته‌های گرم روی سطوح سرد فلزی (ایجاد میعان رطوبت).',
          en: 'Stacking flat pouches multi-deep, opening the door mid-drying, and placing hot pouches onto cold metal countertops (causing condensation wicking).',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-turn-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. مدیریت بسته مرطوب (Wet Pack) و خطای سیکل', en: '10. Resolving Wet Packs & Aborted Sterilization Cycles' },
        body: {
          fa: 'اگر بسته‌ای پس از خروج مرطوب باشد (Wet pack) یا سیکل وسط کار خطا دهد، به هیچ عنوان برای بیمار استفاده نشود؛ علت بارگذاری/تراکم یا خرابی واشر بررسی شده و تمام بسته‌ها در پوچ جدید از ابتدا استریل شوند.',
          en: 'Never deploy damp wet packs or aborted loads; diagnose overloading/gasket issues, discard compromised paper pouches, re-pouch dry tools, and run a fresh cycle.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-turn-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ایمنی حرارتی هنگام تخلیه اتوکلاو و خطر Wicking باکتریایی', en: '11. Burn Safety & Bacterial Wicking Through Damp Paper' },
        body: {
          fa: 'رطوبت روی کاغذ پوچ مثل فتیله باکتری‌ها را از هوا یا دستکش به داخل بسته منتقل می‌کند (Wicking)؛ همچنین هنگام خروج سینی داغ از دستکش مقاوم حرارتی استفاده و تا سردشدن کامل از لمس کاغذ پرهیز شود.',
          en: 'Damp pouch paper wicks environmental bacteria directly onto instruments; use heat-resistant mitts when pulling trays and avoid touching hot pouches until completely dry and cool.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-turn-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت تاییدیه سیکل و انبارش استریل بسته (First-In First-Out)', en: '12. Cycle Log Verification & Closed-Cabinet Storage' },
        body: {
          fa: 'ثبت شماره لود، سیکل IFU انتخابی، خشکی بسته‌ها و وضعیت اندیکاتورها در دفتر اتوکلاو و نگهداری بسته‌های استریل در کابینت درب‌دار خشک به ترتیب تاریخ قدیمی‌تر (FIFO).',
          en: 'Log load number, selected IFU cycle, dry-pack check, and indicator pass in the sterilizer logbook, then store packs in clean dry closed cabinets using FIFO rotation.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-p1',
        text: { fa: 'پوشیدن دستکش کار ضخیم، ماسک و عینک محافظ قبل از جمع‌آوری ابزار و تخلیه یونیت', en: 'Don heavy utility gloves, mask, and eyewear before handling soiled trays and operatory turnover' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-s1',
        text: { fa: 'دفع ایمن اجسام تیز در سیفتی باکس و فلاش کردن توربین‌ها و پوآر آب/هوا به مدت ۲۰ تا ۳۰ ثانیه پیش از جداسازی', en: 'Dispose sharps in safety box and flush handpieces/air-water syringes 20–30s before disconnecting' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-s2',
        text: { fa: 'پاکسازی اولتراسونیک، آبکشی، خشک‌کردن کامل و بسته‌بندی با اندیکاتور داخلی و پردازش هندپیس مطابق IFU', en: 'Ultrasonic clean, rinse, dry completely, pouch with internal indicator, and process handpieces per IFU' },
        sourceRef: 'cdc-infection',
      },
      {
        id: 'inf-s3',
        text: { fa: 'چینش تک‌لایه کاغذ-به-پلاستیک (بدون روی‌هم‌چینی)، انتخاب سیکل اتوکلاو از روی IFU دستگاه و اجرای کامل فاز خشک‌کن', en: 'Load single-layer paper-to-plastic without stacking and run sterilizer + full drying cycle strictly per unit IFU' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'بررسی پرینت پارامترهای سیکل، تغییر رنگ اندیکاتور خارجی و خشک بودن ۱۰۰٪ بسته‌ها پیش از لمس یا انبارش در کابینت بسته', en: 'Verify cycle printout parameters, chemical indicator change, and 100% dry packs prior to cooling and closed storage' },
    ],
    troubleshooting: [
      { fa: 'خروج بسته مرطوب (Wet pack): برای درمان باز نکنید؛ خطای بارگذاری/خشک‌کن را بررسی و کل اقلام را در پوچ جدید استریل مجدد کنید.', en: 'Wet pack on unloading: do not use clinically; inspect loading/drying settings and repackage/reprocess affected tools.' },
    ],
    documentation: [
      { fa: 'ثبت شماره لود، سیکل IFU انتخابی، تاییدیه خشکی و وضعیت اندیکاتورها در دفتر کنترل کیفی اتوکلاو', en: 'Record load #, selected IFU cycle, dry-pack check, and chemical indicator pass in sterilizer QA log' },
    ],
    safetyNotes: [
      { fa: 'بسته مرطوب (Wet pack) به دلیل نفوذ رطوبت و باکتری از کاغذ (Wicking) غیرقابل استفاده بوده و نیازمند استریل مجدد است.', en: 'Wet packs compromise sterile barrier integrity via bacterial wicking and must be repackaged and reprocessed.' },
    ],
    commonMistakes: [
      { fa: 'روی‌هم انباشتن پوچ‌ها در سینی اتوکلاو، یا باز کردن درب اتوکلاو پیش از اتمام فاز خشک‌کن.', en: 'Stacking pouches multi-deep on autoclave trays or opening the sterilizer door before drying completes.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['sterilization workflow', 'autoclave', 'turnover', 'استریلیزاسیون'],
  }),
];
