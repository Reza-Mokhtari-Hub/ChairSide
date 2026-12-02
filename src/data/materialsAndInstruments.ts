import { DentalInstrument, DentalMaterial, StandaloneChecklist } from '../types/clinical';

export const STANDALONE_CHECKLISTS: StandaloneChecklist[] = [
  {
    id: 'chk-emergency-kit',
    specialtyId: 'general',
    title: {
      fa: 'بازبینی روزانه کیت اورژانس و احیاء مطب',
      en: 'Daily Dental Emergency Kit Readiness Check',
    },
    description: {
      fa: 'چک‌لیست کنترل تاریخ انقضا، فشار اکسیژن و آماده‌باش داروهای حیاتی پیش از شروع شیفت کلینیک.',
      en: 'Pre-shift verification of emergency drugs, oxygen tank pressure, and resuscitation supplies.',
    },
    estimatedMinutes: 5,
    items: [
      {
        id: 'chk-em-1',
        text: {
          fa: 'بررسی فشار کپسول اکسیژن (حداقل ۱۰۰۰ PSI) و سلامت ماسک‌ها',
          en: 'Verify O2 cylinder pressure (>1000 PSI) and adult/pediatric masks',
        },
        critical: true,
      },
      {
        id: 'chk-em-2',
        text: {
          fa: 'کنترل تاریخ انقضای اپی‌نفرین ۱:۱۰۰۰، نیتروگلیسیرین و اسپری سالبوتامول',
          en: 'Inspect expiration dates on Epinephrine, Nitroglycerin, and Albuterol',
        },
        critical: true,
      },
      {
        id: 'chk-em-3',
        text: {
          fa: 'تست روشن بودن پالس اکسیمتر و باتری دستگاه فشارسنج',
          en: 'Test pulse oximeter and blood pressure monitor battery levels',
        },
      },
      {
        id: 'chk-em-4',
        text: {
          fa: 'اطمینان از در دسترس بودن ژل گلوکز و آسپرین جویدنی',
          en: 'Confirm availability of oral glucose and chewable aspirin (325 mg)',
        },
      },
    ],
  },
  {
    id: 'chk-rubber-dam',
    specialtyId: 'endodontics',
    title: {
      fa: 'چک‌لیست نصب سریع و بدون نشت رابردم',
      en: 'Leak-Free Rubber Dam Isolation Checklist',
    },
    description: {
      fa: 'مراحل تضمین ایزولاسیون مطمئن در درمان ریشه و ترمیم‌های چسبنده.',
      en: 'Rapid workflow to achieve moisture-tight isolation for endodontics and adhesive dentistry.',
    },
    estimatedMinutes: 4,
    items: [
      {
        id: 'chk-rd-1',
        text: {
          fa: 'بررسی باز بودن کانتکت‌های پروگزیمال با نخ دندان پیش از پانچ شیت',
          en: 'Floss interproximal contacts before punching rubber dam sheet',
        },
      },
      {
        id: 'chk-rd-2',
        text: {
          fa: 'بستن نخ دندان به کمان کلمپ جهت ایمنی در برابر آسپیراسیون',
          en: 'Tie floss safety ligature around clamp bow before intraoral try-in',
        },
        critical: true,
      },
      {
        id: 'chk-rd-3',
        text: {
          fa: 'وارونه کردن لبه‌های شیت به درون شیار لثوی (Inversion) و سیل با لیکوئید دام در صورت نشت',
          en: 'Invert dam margins into sulcus and seal minor gaps with block-out resin',
        },
      },
    ],
  },
  {
    id: 'chk-pre-surgery',
    specialtyId: 'oral-surgery',
    title: {
      fa: 'چک‌لیست ایمنی پیش از جراحی و کشیدن دندان (Time-Out)',
      en: 'Pre-Extraction Safety Time-Out Checklist',
    },
    description: {
      fa: 'تایید هویت بیمار، شماره دندان صحیح، وضعیت سیستمیک و رضایت آگاهانه پیش از بی‌حسی.',
      en: 'Final safety verification of patient identity, tooth number, medical alerts, and consent.',
    },
    estimatedMinutes: 3,
    items: [
      {
        id: 'chk-surg-1',
        text: {
          fa: 'تطبیق دقیق شماره دندان هدف روی چارت، گرافی و دهان بیمار',
          en: 'Cross-verify target tooth number against chart, radiograph, and patient',
        },
        critical: true,
      },
      {
        id: 'chk-surg-2',
        text: {
          fa: 'تایید مصرف نکردن یا تنظیم داروهای رقیق‌کننده خون طبق نظر پزشک معالج',
          en: 'Confirm anticoagulant status / INR if applicable',
        },
        critical: true,
      },
      {
        id: 'chk-surg-3',
        text: {
          fa: 'تایید ناشتا نبودن بیمار (جهت پیشگیری از سنکوپ و افت قند)',
          en: 'Verify patient has eaten a light meal prior to appointment',
        },
      },
    ],
  },
  {
    id: 'chk-autoclave-morning',
    specialtyId: 'infection-control',
    title: {
      fa: 'چک‌لیست شروع شیفت استریلیزاسیون و خطوط آب یونیت',
      en: 'Morning Operatory Waterline & Autoclave Startup',
    },
    description: {
      fa: 'آماده‌سازی ایمن یونیت‌ها و بررسی تجهیزات استریلیزاسیون پیش از پذیرش اولین بیمار.',
      en: 'Daily morning infection-control readiness before seating the first patient.',
    },
    estimatedMinutes: 6,
    items: [
      {
        id: 'chk-inf-1',
        text: {
          fa: 'فلاش کردن ۲ دقیقه‌ای خطوط آب پوآر و توربین‌ها در ابتدای روز',
          en: 'Purge air/water syringe and handpiece lines for 2 minutes at start of day',
        },
        critical: true,
      },
      {
        id: 'chk-inf-2',
        text: {
          fa: 'بررسی سطح آب مقطر مخزن اتوکلاو و اجرای تست Bowie-Dick در صورت نیاز',
          en: 'Check distilled water reservoir and run Bowie-Dick vacuum test if scheduled',
        },
      },
      {
        id: 'chk-inf-3',
        text: {
          fa: 'پاکسازی فیلتر ساکشن جراحی و افزودن محلول آنزیمی',
          en: 'Inspect suction trap and flush lines with enzymatic cleaner',
        },
      },
    ],
  },
];

export const DENTAL_MATERIALS: DentalMaterial[] = [
  {
    id: 'mat-nanohybrid-comp',
    name: { fa: 'کامپوزیت نانوهایبرید', en: 'Nanohybrid Composite Resin' },
    englishName: 'Universal Nanohybrid Resin Composite',
    category: 'restorative',
    composition: {
      fa: 'ماتریکس رزینی متاکریلاتی (Bis-GMA / UDMA / TEGDMA) همراه با ذرات فیلر شیشه و سیلیکا در مقیاس نانو و میکرومتر',
      en: 'Dimethacrylate resin matrix (Bis-GMA / UDMA / TEGDMA) reinforced with nano-silica and micro-glass fillers',
    },
    indications: {
      fa: 'ترمیم‌های مستقیم قدامی و خلفی (کلاس I تا V)، بازسازی تاج و بستن دیاستم',
      en: 'Direct anterior and posterior restorations (Class I–V), core build-ups, and diastema closure',
    },
    commonApplications: {
      fa: 'لایه‌گذاری افزایشی در حفرات ترمیمی مستقیم، ونیرهای مستقیم کامپوزیتی و اسپلینت‌های موقت',
      en: 'Incremental layering in direct cavity preparations, direct composite veneers, and conservative splints',
    },
    advantages: [
      {
        fa: 'پلیش‌پذیری مناسب همراه با حفظ درخشندگی سطح در گذر زمان',
        en: 'High polishability and sustained surface luster over time',
      },
      {
        fa: 'استحکام مکانیکی متعادل برای استفاده در نواحی تحت فشار اکلوزالی و زیبایی',
        en: 'Balanced mechanical strength suitable for both stress-bearing and esthetic zones',
      },
      {
        fa: 'تنوع شیدهای انامل، بادی و عاجی برای تطابق رنگی دقیق‌تر',
        en: 'Multiple enamel, body, and dentin opacities for natural shade matching',
      },
    ],
    limitations: [
      {
        fa: 'حساسیت بالا به رطوبت و آلودگی بزاق/خون در حین لایه‌گذاری',
        en: 'High technique sensitivity to moisture, saliva, or blood contamination during placement',
      },
      {
        fa: 'انقباض پلیمریزاسیون که در صورت عدم لایه‌گذاری اصولی می‌تواند موجب نشت لبه‌ای شود',
        en: 'Polymerization shrinkage stress if placed in overly thick increments',
      },
    ],
    settingTime: {
      fa: 'پلیمریزاسیون نوری مطابق شدت دستگاه لایت‌کیور و عمق هر لایه بر اساس بروشور محصول',
      en: 'Light-cured per increment; exact irradiance and curing duration depend on product IFU',
    },
    handlingNotes: {
      fa: 'برای کاهش حباب، هر لایه را با ضخامت محدود تطبیق دهید، از تماس با نور مستقیم چراغ یونیت پیش از کیورینگ بکاهید و از ایزولاسیون کامل اطمینان یابید.',
      en: 'Adapt thin increments with clean non-stick instruments, shield from operatory lamp glare, and maintain strict isolation.',
    },
    storageRequirements: {
      fa: 'نگهداری در جای خشک و خنک به دور از نور مستقیم و گرما؛ درپوش سرنگ یا کپسول بلافاصله پس از مصرف بسته شود.',
      en: 'Store in a cool, dry place away from direct light and heat; recap syringes or compules immediately after dispensing.',
    },
    manufacturerReference: {
      fa: 'پیش از کاربرد، حداکثر ضخامت هر لایه (Increment depth)، طول موج مورد نیاز (nm) و زمان کیورینگ را در برگه دستورالعمل سازنده (IFU) همان برند بررسی کنید.',
      en: 'Always verify maximum increment thickness, required light wavelength (nm), and curing schedule in the specific product Instructions for Use (IFU).',
    },
    productDocumentation: {
      fa: 'مستندات معتبر همراه محصول: بروشور راهنمای مصرف (IFU)، برگه اطلاعات ایمنی مواد (SDS) برای حساسیت به متاکریلات‌ها و برگه تطابق شید و تاریخ انقضا.',
      en: 'Essential documentation: Manufacturer IFU, Safety Data Sheet (SDS) for methacrylate allergens, shade guide chart, and lot/expiry label.',
    },
  },
  {
    id: 'mat-bulkfill-comp',
    name: { fa: 'کامپوزیت بالک‌فیل', en: 'Bulk-Fill Resin Composite' },
    englishName: 'Flowable & Sculptable Bulk-Fill Composite',
    category: 'restorative',
    composition: {
      fa: 'رزین‌های با استرس انقباضی کنترل‌شده همراه با سیستم‌های فوتواینیسیتور شفاف‌تر برای نفوذ عمیق‌تر نور',
      en: 'Low-stress methacrylate resin chemistry with translucent filler/photoinitiator system for deeper light transmission',
    },
    indications: {
      fa: 'بیس یا ترمیم حفرات عمیق خلفی کلاس I و II و بازسازی سریع تاج دندان',
      en: 'Base lining or full-body restoration of deep posterior Class I/II cavities and core build-ups',
    },
    commonApplications: {
      fa: 'پرکردن حفرات خلفی با کاهش تعداد لایه‌ها؛ در نوع سیال (Flowable) معمولاً لایه اکلوزالی با کامپوزیت متعارف پوشانده می‌شود',
      en: 'Bulk incremental placement in deep posterior preparations; flowable variants typically require an occlusal capping layer',
    },
    advantages: [
      {
        fa: 'کاهش زمان کار بالینی و احتمال به دام افتادن حباب بین لایه‌های متعدد',
        en: 'Reduced placement steps and lower risk of voids between multiple thin increments',
      },
      {
        fa: 'استرس انقباضی پایین‌تر در دیواره حفره در مقایسه با بسیاری از رزین‌های متداول',
        en: 'Engineered for lower polymerization shrinkage stress along cavity walls',
      },
    ],
    limitations: [
      {
        fa: 'شفافیت بالاتر در برخی برندها که ممکن است نمای خاکستری در نواحی زیبایی ایجاد کند',
        en: 'Higher translucency can produce a slightly grayish appearance in esthetically visible areas',
      },
      {
        fa: 'انواع سیال (Flowable) مقاومت سایش اکلوزالی کمتری دارند و نیازمند لایه پوشاننده هستند',
        en: 'Flowable bulk-fill formulations generally have lower wear resistance without a conventional cap',
      },
    ],
    settingTime: {
      fa: 'کیور نوری در ضخامت مجاز ذکرشده در بروشور محصول؛ از خروجی واقعی دستگاه لایت‌کیور اطمینان حاصل کنید.',
      en: 'Light-cured at the manufacturer-specified bulk depth; verify curing light output regularly.',
    },
    handlingNotes: {
      fa: 'از قرارگیری نوک سرنگ در کف حفره و بالا آوردن پیوسته آن هنگام تزریق نوع سیال استفاده کنید تا حفره هوا ایجاد نشود.',
      en: 'Dispense flowable bulk-fill from cavity floor upward while keeping the tip submerged to prevent air entrapment.',
    },
    storageRequirements: {
      fa: 'در دمای اتاق کنترل‌شده و به دور از تابش نور یونیت نگهداری شود؛ از یخ‌زدگی محافظت گردد.',
      en: 'Store at controlled room temperature away from ambient light; protect from freezing.',
    },
    manufacturerReference: {
      fa: 'حداکثر عمق مجاز کیورینگ (معمولاً ۴ تا ۵ میلی‌متر بسته به محصول) و نیاز به لایه اکلوزالی را منحصراً از IFU همان برند استخراج کنید.',
      en: 'Consult the specific brand IFU to confirm maximum cure depth and whether an occlusal capping layer is mandatory.',
    },
    productDocumentation: {
      fa: 'مستندات مرجع: IFU سازنده جهت نوع ویسکوزیته (Flowable یا Sculptable)، زمان تابش و سازگاری با سیستم باندینگ.',
      en: 'Reference documents: Product IFU for viscosity classification (flowable vs. sculptable), irradiance guidelines, and adhesive compatibility.',
    },
  },
  {
    id: 'mat-universal-adhesive',
    name: { fa: 'باندینگ یونیورسال دندانی', en: 'Universal Dental Adhesive' },
    englishName: 'Single-Bottle Universal Bonding Agent (10-MDP)',
    category: 'adhesive',
    composition: {
      fa: 'مونومرهای عملکردی مانند 10-MDP، رزین‌های آب‌دوست و آب‌گریز، حلال‌های اتانول/استون/آب و آغازگرهای نوری',
      en: 'Functional monomers (e.g., 10-MDP), hydrophilic/hydrophobic dimethacrylates, water/ethanol/acetone solvents, and photoinitiators',
    },
    indications: {
      fa: 'چسبندگی به مینا و عاج در روش‌های Total-Etch، Selective-Etch و Self-Etch و ترمیم‌های غیرمستقیم',
      en: 'Bonding to enamel and dentin across Total-Etch, Selective-Etch, and Self-Etch modes, plus indirect substrate priming',
    },
    commonApplications: {
      fa: 'اچ انتخابی مینا در ترمیم‌های کامپوزیت، آماده‌سازی سطوح ترمیم‌شده و سمان‌های رزینی سازگار',
      en: 'Selective enamel etching prior to composite placement and priming compatible tooth/restoration interfaces',
    },
    advantages: [
      {
        fa: 'انعطاف‌پذیری در انتخاب تکنیک اچینگ بر اساس نزدیکی حفره به پالپ و میزان مینای باقی‌مانده',
        en: 'Versatile across etching strategies depending on cavity depth and remaining enamel margin',
      },
      {
        fa: 'ایجاد پیوند شیمیایی با هیدروکسی‌آپاتیت عاج و مینا از طریق مونومرهای عملکردی',
        en: 'Provides chemical interaction with calcium in hydroxyapatite via functional monomers',
      },
    ],
    limitations: [
      {
        fa: 'تبخیر سریع حلال در صورت باز ماندن درب بطری، که کارایی باند را کاهش می‌دهد',
        en: 'Solvent evaporation if bottles are left uncapped degrades bond strength over time',
      },
      {
        fa: 'اسیدیته برخی باندینگ‌های یونیورسال با سمان‌های رزینی سلف‌کیور بدون اکتیواتور تداخل دارد',
        en: 'Acidic pH in certain universal adhesives may inhibit dual/self-cure resin cements unless a separate activator is used',
      },
    ],
    settingTime: {
      fa: 'شامل زمان مالش فعال روی عاج، تبخیر کامل حلال با هوای ملایم و سپس لایت‌کیور طبق دستورالعمل محصول',
      en: 'Requires active scrubbing, thorough gentle air-drying for solvent evaporation, and light curing per IFU',
    },
    handlingNotes: {
      fa: 'بلافاصله پیش از استفاده درون ولِ دربسته قرار دهید، به صورت فعال روی عاج ماساژ دهید و تا متوقف شدن موج مایع روی سطح، با هوای تمیز خشک کنید.',
      en: 'Dispense immediately before use, scrub actively onto dentin, and air-thin gently until liquid movement stops.',
    },
    storageRequirements: {
      fa: 'برخی محصولات نیازمند نگهداری در یخچال یا دمای خنک هستند؛ پس از هر قطره بلافاصله درب بطری را محکم ببندید.',
      en: 'Check label for refrigeration vs. room-temperature storage; close dropper cap immediately after dispensing.',
    },
    manufacturerReference: {
      fa: 'سازگاری با سمان‌های دوال‌کیور، نیاز به اکتیواتور جداگانه و زمان دقیق ماساژ و کیورینگ را طبق بروشور سازنده کنترل کنید.',
      en: 'Verify dual-cure activator requirements, scrubbing duration, and curing instructions in the official product IFU.',
    },
    productDocumentation: {
      fa: 'مستندات لازم: بروشور فنی (IFU)، جدول سازگاری با پرایمرهای سرامیک/فلز و برگه ایمنی مواد (SDS).',
      en: 'Documentation: Technical IFU, indirect substrate compatibility chart, and Safety Data Sheet (SDS).',
    },
  },
  {
    id: 'mat-mta',
    name: { fa: 'تری‌اکساید مینرال آگریگیت (MTA)', en: 'Mineral Trioxide Aggregate (MTA)' },
    englishName: 'Calcium Silicate Bioceramic Cement',
    category: 'endodontic',
    composition: {
      fa: 'تری‌کلسیم سیلیکات، دی‌کلسیم سیلیکات، تری‌کلسیم آلومینات و عامل رادیواپک (مانند اکسید بیسموت یا تانتالوم)',
      en: 'Tricalcium silicate, dicalcium silicate, tricalcium aluminate, and radiopacifier (e.g., bismuth or tantalum oxide)',
    },
    indications: {
      fa: 'پالپ‌کپ مستقیم، پالپوتومی، بستن پرفوراسیون، ترمیم تحلیل داخلی/خارجی و اپکسیفیکیشن',
      en: 'Direct pulp capping, pulpotomy, perforation repair, resorption repair, and apexification',
    },
    commonApplications: {
      fa: 'پوشش‌دهی پالپ بازشده بدون آلودگی، ایجاد پلاگ آپیکال در ریشه‌های باز و سیل رتروگرید جراحی',
      en: 'Vital pulp therapy capping, apical barrier plug in open apices, and root-end surgical filling',
    },
    advantages: [
      {
        fa: 'زیست‌سازگاری بسیار بالا، ایجاد محیط قلیایی و تحریک تشکیل پل عاجی یا سمنتوم',
        en: 'High biocompatibility, alkaline pH, and stimulation of hard-tissue dentin bridge or cementum healing',
      },
      {
        fa: 'توانایی سخت شدن و حفظ سیل لبه‌ای در حضور رطوبت کنترل‌شده بافتی',
        en: 'Hydraulic setting capability allowing sealing even in controlled moist clinical environments',
      },
    ],
    limitations: [
      {
        fa: 'بافت خمیری حساس به تکنیک و احتمال شسته‌شدن در تماس فوری با جریان شدید شستشو',
        en: 'Sandy/putty handling consistency and susceptibility to washout before initial set',
      },
      {
        fa: 'احتمال تغییر رنگ تاج دندان در فرمولاسیون‌های حاوی اکسید بیسموت (نیازمند دقت در نواحی قدامی)',
        en: 'Potential tooth discoloration with bismuth-oxide formulations in esthetic anterior teeth',
      },
    ],
    settingTime: {
      fa: 'سخت شدن بر پایه هیدراتاسیون؛ مدت زمان سخت شدن اولیه بین فرمولاسیون‌های متعارف و نسل سریع متفاوت است.',
      en: 'Hydraulic hydration set; initial setting time varies substantially between conventional and fast-set formulations.',
    },
    handlingNotes: {
      fa: 'پیش از جایگذاری، خونریزی را کنترل کنید. ماده را با کریر اختصاصی MTA و پلاگر مرطوب بدون فشار بیش‌ازحد تطبیق دهید.',
      en: 'Achieve hemostasis prior to placement; deliver with a dedicated MTA carrier and gently adapt without excessive pressure.',
    },
    storageRequirements: {
      fa: 'بسته‌بندی‌های ساشه یا سرنگ‌های از پیش مخلوط‌شده را کاملاً عایق رطوبت و در دمای توصیه‌شده نگهداری کنید.',
      en: 'Keep powder sachets or premixed syringes tightly sealed from ambient humidity.',
    },
    manufacturerReference: {
      fa: 'نسبت اختلاط پودر و مایع و زمان مجاز برای گذاشتن ترمیم نهایی روی MTA را از IFU همان محصول بررسی نمایید.',
      en: 'Check the product IFU for exact powder-to-liquid ratio and recommended waiting period before final restoration.',
    },
    productDocumentation: {
      fa: 'مستندات: بروشور بالینی سازنده (نوع معمولی یا غیرتغییررنگ‌دهنده)، گواهی رادیواپاسیتی و SDS.',
      en: 'Documentation: Manufacturer IFU (staining vs. non-staining radiopacifier specification) and SDS.',
    },
  },
  {
    id: 'mat-naocl',
    name: { fa: 'هیپوکلریت سدیم (NaOCl)', en: 'Sodium Hypochlorite Solution' },
    englishName: 'NaOCl Endodontic Irrigant Solution',
    category: 'endodontic',
    composition: {
      fa: 'محلول آبی قلیایی هیپوکلریت سدیم با غلظت‌های متداول بالینی (معمولاً در بازه ۰.۵٪ تا ۵.۲۵٪)',
      en: 'Alkaline aqueous sodium hypochlorite solution in standard endodontic concentrations',
    },
    indications: {
      fa: 'انحلال بقایای بافت زنده و نکروتیک پالپ و ضدعفونی طیف گسترده میکروارگانیسم‌های کانال ریشه',
      en: 'Dissolution of vital/necrotic organic pulp remnants and broad-spectrum root canal disinfection',
    },
    commonApplications: {
      fa: 'شستشوی مداوم حین شکل‌دهی کانال به همراه سوزن‌های ساید-ونت (Side-vented) و فعال‌سازی سونیک یا اولتراسونیک',
      en: 'Continuous irrigation during canal shaping using side-vented needles and sonic/ultrasonic activation',
    },
    advantages: [
      {
        fa: 'تنها شوینده رایج با قابلیت انحلال هم‌زمان بافت ارگانیک و بیوفیلم باکتریایی',
        en: 'Effective organic tissue dissolution paired with potent antimicrobial activity against biofilms',
      },
      {
        fa: 'در دسترس بودن و کارایی بالا در شستشوی مکانیکی دبریس کانال',
        en: 'Readily available and effective for flushing instrumentation debris',
      },
    ],
    limitations: [
      {
        fa: 'سمیت بافتی شدید در صورت خروج از اپکس (NaOCl Accident) و تحریک شدید چشم و مخاط',
        en: 'Severe tissue cytotoxicity if extruded past the apical foramen, and corrosive to eyes/mucosa',
      },
      {
        fa: 'ناتوانی در حذف لایه معدنی اسمیر (Smear Layer) به‌تنهایی (نیازمند کلاته‌کننده مانند EDTA)',
        en: 'Does not remove the inorganic smear layer alone (requires a chelating agent such as EDTA)',
      },
    ],
    settingTime: {
      fa: 'نیاز به تجدید پیوسته در طول درمان جهت حفظ یون کلر فعال در کانال ریشه',
      en: 'Requires frequent replenishment during instrumentation to maintain active chlorine efficacy',
    },
    handlingNotes: {
      fa: 'همیشه زیر رابردم کامل و عینک محافظ استفاده شود. از گیر افتادن سرسوزن در دیواره کانال خودداری کرده و هرگز مستقیماً با کلرهگزیدین ترکیب نشود (بین آن‌ها نرمال سالین بشویید).',
      en: 'Use strict rubber dam and eye protection; never wedge needle tips, and flush with saline before CHX to avoid toxic precipitate.',
    },
    storageRequirements: {
      fa: 'در بطری‌های مات و تیره، در جای خنک و با درب کاملاً بسته نگهداری شود زیرا نور و گرما غلظت فعال را کاهش می‌دهند.',
      en: 'Store in opaque, tightly sealed bottles in a cool dark area; light and heat rapidly degrade active chlorine.',
    },
    manufacturerReference: {
      fa: 'درصد غلظت، تاریخ انقضا و دستورالعمل رقیق‌سازی ایمن را بر اساس برچسب محصول دارویی/دندانی تاییدشده کنترل کنید.',
      en: 'Verify labeled concentration, expiration date, and dilution guidelines directly from the supplier product label.',
    },
    productDocumentation: {
      fa: 'مستندات: برچسب غلظت استاندارد محلول، برگه ایمنی شیمیایی (SDS) و پروتکل کمک‌های اولیه در تماس چشمی.',
      en: 'Documentation: Concentration verification label, Chemical SDS, and eye/mucosa splash emergency protocol.',
    },
  },
  {
    id: 'mat-edta',
    name: { fa: 'محلول و ژل EDTA', en: 'EDTA Chelating Solution & Gel' },
    englishName: 'Ethylenediaminetetraacetic Acid (17%)',
    category: 'endodontic',
    composition: {
      fa: 'اسید اتیلن‌دی‌آمین‌تترااستیک کلاته‌کننده کلسیم در فرم مایع یا ژل روان‌کننده',
      en: 'Calcium-chelating ethylenediaminetetraacetic acid formulated as aqueous solution or lubricating gel',
    },
    indications: {
      fa: 'حذف بخش معدنی لایه اسمیر (Smear Layer) و کمک به عبور فایل در کانال‌های تنگ یا کلسیفیه',
      en: 'Removal of inorganic smear layer and canal lubrication during negotiation of narrow/calcified canals',
    },
    commonApplications: {
      fa: 'شستشوی نهایی پس از شکل‌دهی کانال جهت باز کردن توبول‌های عاجی پیش از خشک کردن و آبچوریشن',
      en: 'Final irrigation rinse after shaping to open dentinal tubules prior to canal drying and obturation',
    },
    advantages: [
      {
        fa: 'باز کردن توبول‌های عاجی و بهبود نفوذ سیلر و اثرگذاری شوینده‌های ضدمیکروبی',
        en: 'Unblocks dentinal tubules to improve sealer penetration and antimicrobial contact',
      },
      {
        fa: 'فرم ژل موجب کاهش اصطکاک فایل‌های دستی در مراحل اولیه نفوذ کانال می‌شود',
        en: 'Gel vehicles reduce frictional resistance on initial hand files',
      },
    ],
    limitations: [
      {
        fa: 'تماس طولانی‌مدت بیش‌ازحد با عاج می‌تواند موجب اروژن بیش‌ازحد و تضعیف دیواره ریشه شود',
        en: 'Prolonged overexposure can cause excessive peritubular dentin erosion',
      },
      {
        fa: 'بلافاصله پس از اختلاط با NaOCl اثر حلالیت بافتی هیپوکلریت را خنثی می‌کند',
        en: 'Inactivates free chlorine immediately when mixed directly with sodium hypochlorite',
      },
    ],
    settingTime: {
      fa: 'اثر کلاته‌کنندگی شیمیایی کوتاه‌مدت در انتهای شکل‌دهی کانال طبق پروتکل اندودانتیکس',
      en: 'Short-contact chemical chelation rinse performed at completion of canal shaping',
    },
    handlingNotes: {
      fa: 'در شستشوی نهایی پس از EDTA می‌توان شستشوی تکمیلی کنترل‌شده انجام داد؛ باقی‌مانده ژل EDTA حین کار نباید با سیلر تداخل ایجاد کند.',
      en: 'Flush canal thoroughly after EDTA chelation; avoid leaving viscous gel residues before obturation.',
    },
    storageRequirements: {
      fa: 'در دمای محیط و ظروف اصلی دربسته، دور از اکسیدکننده‌های قوی نگهداری شود.',
      en: 'Store at room temperature in tightly closed original containers away from strong oxidizers.',
    },
    manufacturerReference: {
      fa: 'زمان تماس توصیه‌شده و ترکیب مواد همراه (مانند پراکسید اوره در ژل‌ها) را در برگه راهنمای محصول مطالعه کنید.',
      en: 'Confirm contact time and co-ingredients (such as urea peroxide in paste forms) in the product IFU.',
    },
    productDocumentation: {
      fa: 'مستندات: برگه مشخصات شیمیایی (SDS)، درصد غلظت و راهنمای مصرف اندودانتیکس.',
      en: 'Documentation: Safety Data Sheet (SDS), concentration label, and endodontic usage sheet.',
    },
  },
  {
    id: 'mat-pvs',
    name: { fa: 'سیلیکون افزایشی (PVS)', en: 'Polyvinyl Siloxane (PVS)' },
    englishName: 'Addition Silicone Elastomeric Impression Material',
    category: 'impression',
    composition: {
      fa: 'پلی‌مر وینیل‌پلی‌سیلوکسان (Base) به همراه هیدروژن‌سیلوکسان و کاتالیزور نمک پلاتینیوم (Catalyst)',
      en: 'Vinyl polysiloxane base with hydrogen siloxane cross-linker and platinum salt catalyst',
    },
    indications: {
      fa: 'قالب‌گیری دقیق روکش، بریج، اینله/آنله، ونیر و قالب‌گیری ایمپلنت',
      en: 'Precision impressions for crowns, bridges, inlays/onlays, veneers, and implant prosthetics',
    },
    commonApplications: {
      fa: 'تکنیک تک‌مرحله‌ای یا دومرحله‌ای با ویسکوزیته‌های پاتی، مدیوم‌بادی و لایت‌بادی',
      en: 'Single-step or two-step putty/wash and heavy/light-body impression techniques',
    },
    advantages: [
      {
        fa: 'ثبات ابعادی بسیار بالا و بازیابی الاستیک عالی بدون تولید محصول جانبی فرار',
        en: 'Excellent dimensional stability and elastic recovery with no volatile setting byproducts',
      },
      {
        fa: 'امکان ریختن مجدد قالب و نگهداری چندروزه پیش از ارسال به لابراتوار',
        en: 'Allows delayed pouring and multiple pours without significant distortion',
      },
    ],
    limitations: [
      {
        fa: 'آب‌گریزی ذاتی (در صورت وجود خون یا بزاق در شیار لثوی، ثبت مارجین دچار خطا می‌شود)',
        en: 'Naturally hydrophobic; moisture or crevicular fluid compromises margin detail',
      },
      {
        fa: 'مهار پلیمریزاسیون در تماس با ترکیبات گوگردی دستکش لاتکس و برخی مواد هموستاتیک',
        en: 'Setting inhibition upon contact with sulfur in latex gloves or certain hemostatic residues',
      },
    ],
    settingTime: {
      fa: 'دارای زمان کار (Working time) و زمان سخت شدن داخل دهانی مشخص در بسته‌بندی هر ویسکوزیته (Regular vs. Fast set)',
      en: 'Working and intraoral setting times vary by viscosity and regular vs. fast-set formulation per package IFU',
    },
    handlingNotes: {
      fa: 'حتماً از دستکش نیتریل یا وینیل استفاده کنید؛ پیش از تزریق لایت‌بادی، مواد هموستاتیک را کاملاً شستشو دهید و نوک سرنگ را هنگام تزریق در ماده مدفون نگه دارید.',
      en: 'Wear nitrile or vinyl gloves only, rinse hemostatic agents thoroughly, and keep mixing tips immersed to minimize voids.',
    },
    storageRequirements: {
      fa: 'در دمای خنک و یکنواخت نگهداری شود (دمای بالا زمان کار را به‌شدت کوتاه می‌کند)؛ از تماس ظروف پاتی با لاتکس بپرهیزید.',
      en: 'Store in a cool environment (heat accelerates setting); avoid storing putty jars near latex supplies.',
    },
    manufacturerReference: {
      fa: 'زمان دقیق کارکرد، مدت زمان ماندن در دهان و حداقل تاخیر پیش از ریختن گچ (جهت خروج گاز هیدروژن در برخی فرمول‌ها) را از IFU کنترل کنید.',
      en: 'Follow manufacturer IFU for exact working time, intraoral removal time, and pour delay.',
    },
    productDocumentation: {
      fa: 'مستندات: جدول زمان‌سنجی کارتریج/پاتی در IFU، پروتکل ضدعفونی سازگار قالب و SDS.',
      en: 'Documentation: Cartridge/putty timing chart in IFU, compatible impression disinfectant guide, and SDS.',
    },
  },
  {
    id: 'mat-alginate',
    name: { fa: 'آلژینات هیدروکلوئید برگشت‌ناپذیر', en: 'Irreversible Hydrocolloid (Alginate)' },
    englishName: 'Dental Alginate Impression Powder',
    category: 'impression',
    composition: {
      fa: 'نمک‌های آلژینات سدیم یا پتاسیم، سولفات کلسیم دی‌هیدرات، فسفات تری‌سدیم (کندکننده) و فیلر دیاتومه',
      en: 'Sodium/potassium alginate salts, calcium sulfate reactor, trisodium phosphate retarder, and diatomaceous earth filler',
    },
    indications: {
      fa: 'قالب‌گیری فک مقابل، کست‌های مطالعاتی، پروتز متحرک اولیه، تری بلیچینگ و نایت‌گارد',
      en: 'Opposing arch impressions, diagnostic study casts, preliminary removable prosthetics, and appliance fabrication',
    },
    commonApplications: {
      fa: 'اختلاط سریع پودر و آب با دمای کنترل‌شده برای ثبت آناتومی کلی قوس دندانی',
      en: 'Rapid water-powder mixing for preliminary anatomical arch registration',
    },
    advantages: [
      {
        fa: 'آب‌دوست بودن، سهولت کار، هزینه پایین و پذیرش راحت‌تر توسط بیمار',
        en: 'Hydrophilic behavior, low cost, ease of use, and good patient tolerance',
      },
      {
        fa: 'ضبط سریع جزئیات بدون نیاز به خشک‌کردن کامل بافت نرم',
        en: 'Captures broad anatomical detail quickly in a moist oral field',
      },
    ],
    limitations: [
      {
        fa: 'ثبات ابعادی پایین در اثر سینرزیس (از دست دادن آب) و ایمبیبیشن (جذب آب)',
        en: 'Low dimensional stability due to syneresis and imbibition if pouring is delayed',
      },
      {
        fa: 'استحکام پارگی کمتر نسبت به الاستومرها در آندرکات‌های عمیق',
        en: 'Lower tear strength in deep undercuts compared with elastomeric materials',
      },
    ],
    settingTime: {
      fa: 'بسته به نوع معمولی یا سریع و دمای آب مصرفی (آب گرم‌تر سرعت ژل‌شدن را افزایش می‌دهد).',
      en: 'Depends on regular vs. fast-set formulation and water temperature (warmer water accelerates setting).',
    },
    handlingNotes: {
      fa: 'پیش از برداشتن پیمانه، قوطی پودر را به‌آرامی تکان دهید تا تراکم یکنواخت شود. قالب را با فشار ملایم به تری بچسبانید و پس از ضدعفونی، در اسرع وقت بریزید.',
      en: 'Fluff powder gently before scooping, seat without over-compression, and pour promptly after compatible disinfection.',
    },
    storageRequirements: {
      fa: 'در ظروف هوابند به دور از رطوبت و حرارت نگهداری شود تا خواص واکنش شیمیایی تغییر نکند.',
      en: 'Store in airtight containers away from humidity and elevated temperatures.',
    },
    manufacturerReference: {
      fa: 'نسبت دقیق آب به پیمانه پودر، دمای آب و حداکثر زمان مجاز تا ریختن قالب (انواع Extended-pour) را در بروشور محصول بررسی کنید.',
      en: 'Verify water-to-powder ratio, water temperature guidance, and maximum pour delay in the brand IFU.',
    },
    productDocumentation: {
      fa: 'مستندات: راهنمای نسبت آب/پودر روی قوطی محصول، دستورالعمل ضدعفونی پیشنهادی و SDS بدون گردوغبار.',
      en: 'Documentation: Scoop-to-water ratio chart, compatible disinfection notice, and dust-free SDS.',
    },
  },
  {
    id: 'mat-rmgi',
    name: { fa: 'گلاس آینومر تقویت‌شده با رزین (RMGI)', en: 'Resin-Modified Glass Ionomer' },
    englishName: 'RMGI Luting & Liner Cement',
    category: 'cement',
    composition: {
      fa: 'پودر شیشه فلوروآلومینوسیلیکات به همراه مایع پلی‌اکریلیک اسید، مونومر HEMA و آغازگرهای نوری/شیمیایی',
      en: 'Fluoroaluminosilicate glass powder combined with polyacrylic acid, HEMA monomer, and dual-cure initiators',
    },
    indications: {
      fa: 'سمان کردن روکش‌های PFM، فلزی و زیرکونیا با گیر مناسب، بیس محافظ پالپ و ترمیم کودکان',
      en: 'Luting of PFM, metal, and retentive zirconia crowns, cavity lining, and selected pediatric restorations',
    },
    commonApplications: {
      fa: 'سمان‌گذاری روتین پروتزهای ثابت با آماده‌سازی دیواره دارای گیر مکانیکی مناسب',
      en: 'Routine cementation of fixed prostheses with adequate mechanical retention form',
    },
    advantages: [
      {
        fa: 'پیوند شیمیایی به ساختار دندان همراه با آزادسازی تدریجی فلوراید',
        en: 'Chemical adhesion to tooth structure with sustained fluoride release',
      },
      {
        fa: 'حساسیت تکنیکی کمتر نسبت به سمان‌های رزینی تمام‌چسبنده و پاکسازی آسان اضافات',
        en: 'Lower moisture sensitivity than total-etch resin cements with straightforward excess cleanup',
      },
    ],
    limitations: [
      {
        fa: 'انبساط هیدروسکوپیک پس از سخت شدن که در پرسلن‌های نازک فلدسپاتیک خطر ترک ایجاد می‌کند',
        en: 'Post-set hygroscopic expansion risks cracking thin feldspathic ceramics or veneers',
      },
      {
        fa: 'استحکام چسبندگی پایین‌تر در مقایسه با سمان‌های رزینی در تراش‌های کم‌گیر',
        en: 'Lower bond strength than adhesive resin cements in non-retentive preparations',
      },
    ],
    settingTime: {
      fa: 'واکنش دوگانه (اسید-باز + پلیمریزاسیون نوری) با مرحله ژله‌ای مناسب برای پاکسازی اضافات مارجینال',
      en: 'Dual-setting (acid-base + light-cure) with a defined tack/gel stage for excess margin cleanup',
    },
    handlingNotes: {
      fa: 'دندان را فقط مرطوب نگه دارید (بیش‌ازحد خشک یا خیس نشود). برای ترمیم‌های تمام‌سرامیک نازک، سمان رزینی اختصاصی انتخاب کنید.',
      en: 'Keep dentin slightly moist rather than desiccated; avoid using for thin translucent ceramic veneers.',
    },
    storageRequirements: {
      fa: 'کپسول‌ها و بطری‌های پودر/مایع را دور از گرما و رطوبت نگهداری کنید و درب مایع را سریع ببندید.',
      en: 'Store capsules and powder/liquid bottles away from heat and moisture; recap liquid promptly.',
    },
    manufacturerReference: {
      fa: 'مدت زمان اختلاط یا تریتوریشن کپسول، پنجره زمانی Tack-cure و زمان نهایی سخت شدن را از IFU برند کنترل کنید.',
      en: 'Consult the product IFU for capsule trituration duration, tack-cure window, and final set time.',
    },
    productDocumentation: {
      fa: 'مستندات: بروشور سمان‌گذاری سازنده (IFU)، راهنمای کاربرد روی زیرکونیا/فلز و برگه SDS.',
      en: 'Documentation: Manufacturer luting IFU, substrate compatibility guide, and SDS.',
    },
  },
  {
    id: 'mat-fluoride-varnish',
    name: { fa: 'وارنیش فلوراید سدیم ۵٪', en: '5% Sodium Fluoride Varnish' },
    englishName: '22,600 ppm NaF Topical Varnish',
    category: 'preventive',
    composition: {
      fa: 'فلوراید سدیم ۵٪ (معادل ۲۲۶۰۰ ppm فلوراید) در پایه رزین طبیعی الکلی',
      en: '5% NaF (22,600 ppm fluoride) suspended in a natural rosin/alcohol carrier',
    },
    indications: {
      fa: 'پیشگیری از پوسیدگی در کودکان و بزرگسالان پرخطر، متوقف‌سازی لکه‌های سفید اولیه و درمان حساسیت طوق',
      en: 'Caries prevention in moderate/high-risk patients, arrest of incipient white-spot lesions, and cervical sensitivity',
    },
    commonApplications: {
      fa: 'کاربرد موضعی سریع با میکروبراش روی سطوح دندان‌های خشک‌شده با گاز استریل در کلینیک',
      en: 'Rapid chairside brush application onto gauze-dried tooth surfaces',
    },
    advantages: [
      {
        fa: 'سخت شدن سریع در تماس با رطوبت بدون نیاز به تری و ریسک بلع پایین‌تر نسبت به ژل',
        en: 'Rapid moisture-activated set without trays, minimizing accidental ingestion risk',
      },
      {
        fa: 'پشتوانه علمی قوی در کاهش پوسیدگی ریشه و تاج',
        en: 'Strong clinical evidence for coronal and root caries prevention',
      },
    ],
    limitations: [
      {
        fa: 'تغییر رنگ زرد موقت سطح دندان تا زمان مسواک زدن بعدی',
        en: 'Temporary yellowish film appearance on teeth until first brushing',
      },
      {
        fa: 'حساسیت احتمالی به رزین کولوفونی (Colophony/Rosin) در بیماران دارای آلرژی شناخته‌شده',
        en: 'Contraindicated in patients with documented colophony (rosin) allergy or ulcerative gingivitis',
      },
    ],
    settingTime: {
      fa: 'تشکیل لایه چسبنده فوری در تماس با بزاق طی چند ثانیه؛ تداوم اثر سطحی برای چند ساعت',
      en: 'Forms a tacky film within seconds upon salivary contact; remains active on enamel for hours',
    },
    handlingNotes: {
      fa: 'پیش از اجرا، رطوبت اضافی دندان را با گاز یا هوا ملایم بگیرید. دوز واحد تک‌مصرف را برای یک بیمار استفاده کنید و دستورات غذایی پس از درمان را آموزش دهید.',
      en: 'Blot excess saliva with gauze prior to brushing thin layer; use single-unit doses and give post-application diet instructions.',
    },
    storageRequirements: {
      fa: 'در دمای اتاق و دور از شعله یا حرارت مستقیم (به دلیل وجود پایه الکلی در برخی فرمول‌ها) نگهداری شود.',
      en: 'Store at room temperature away from open flame or heat due to alcohol-based carriers.',
    },
    manufacturerReference: {
      fa: 'مدت زمان پرهیز از مسواک زدن و نوشیدنی‌های داغ پس از کاربرد و حداکثر دوز بر اساس سن را مطابق بروشور محصول کنترل کنید.',
      en: 'Verify post-application brushing restriction period and age-based unit dosing in the product IFU.',
    },
    productDocumentation: {
      fa: 'مستندات: راهنمای دوز تک‌مصرف (۰.۲۵ تا ۰.۵ میلی‌لیتر)، برگه هشدار آلرژی کولوفونی و SDS.',
      en: 'Documentation: Single-dose unit IFU, colophony allergy warning sheet, and SDS.',
    },
  },
];

export const DENTAL_INSTRUMENTS: DentalInstrument[] = [
  {
    id: 'inst-mirror-pliers',
    name: { fa: 'آینه دهانی و پنس معاینه (Cotton Pliers)', en: 'Mouth Mirror & Cotton Pliers' },
    englishName: 'Front-Surface Mirror & Locking Dressing Forceps',
    category: 'diagnostic',
    specialtyId: 'general',
    relatedSpecialties: ['restorative', 'endodontics', 'pediatric'],
    primaryUse: {
      fa: 'دید غیرمستقیم، بازتاب نور روی میدان کار، کنار زدن گونه/زبان و جابه‌جایی رول پنبه یا مپ‌های استریل',
      en: 'Indirect vision, field illumination, soft tissue retraction, and handling sterile cotton rolls/points',
    },
    usageNotes: {
      fa: 'آینه‌های Front-Surface تصویر بدون سایه دوگانه ایجاد می‌کنند؛ از پنس قفل‌دار برای جابه‌جایی ایمن کن کاغذی و گوتا استفاده کنید.',
      en: 'Front-surface mirrors prevent double ghost images; locking pliers provide secure grip on paper points and pellets.',
    },
    sterilization: {
      fa: 'شستشوی آنزیمی، بررسی سلامت سطح آینه از نظر خط‌افتادگی، پوچ‌بندی و اتوکلاو بخار کلاس B',
      en: 'Enzymatic clean, inspect mirror surface for scratches, pouch, and steam autoclave (Class B)',
    },
    clinicalTip: {
      fa: 'برای جلوگیری از بخارگرفتگی آینه در دهان، از اسپری آب/هوا یا تماس ملایم سطح آینه با مخاط گونه بیمار استفاده کنید.',
      en: 'Prevent mirror fogging by wiping lightly against the buccal mucosa or using anti-fog solution.',
    },
    associatedMaterials: ['رول پنبه', 'مواد ضدعفونی سطح', 'کن کاغذی'],
    imageKey: 'mirror-pliers',
    tags: ['diagnostic', 'exam', 'mirror', 'pliers', 'معاینه', 'آینه', 'پنس'],
  },
  {
    id: 'inst-unc15',
    name: { fa: 'پروب پریودنتال UNC-15', en: 'UNC-15 Periodontal Probe' },
    englishName: 'University of North Carolina 15mm Probe',
    category: 'diagnostic',
    specialtyId: 'periodontics',
    relatedSpecialties: ['general', 'prosthodontics'],
    primaryUse: {
      fa: 'اندازه‌گیری عمق پاکت‌های پریودنتال (۱ تا ۱۵ میلی‌متر)، تحلیل لثه و سطح چسبندگی بالینی',
      en: 'Measuring periodontal pocket depth (1–15 mm), gingival recession, and clinical attachment level',
    },
    usageNotes: {
      fa: 'شیارهای خط‌کشی در نقاط ۵، ۱۰ و ۱۵ میلی‌متر پهن‌تر هستند؛ ابزار را موازی محور طولی دندان در شش نقطه اطراف هر دندان حرکت دهید.',
      en: 'Black color-coded bands mark 5, 10, and 15 mm; walk probe gently around all six surfaces parallel to root axis.',
    },
    sterilization: {
      fa: 'پاکسازی فوری بقایای خون، شستشوی اولتراسونیک، بسته‌بندی در پوچ و اتوکلاو استاندارد',
      en: 'Immediate blood removal, ultrasonic bath, pouching, and steam autoclave',
    },
    clinicalTip: {
      fa: 'فشار کاوش باید ملایم و حدود ۲۰ تا ۲۵ گرم باشد تا از سوراخ شدن اپیتلیوم اتصالی و خوانش کاذب جلوگیری شود.',
      en: 'Apply light probing force (20–25 g) to avoid penetrating junctional epithelium and false deep readings.',
    },
    associatedMaterials: ['محلول آشکارساز پلاک', 'گاز استریل', 'نرمال سالین'],
    imageKey: 'probe',
    tags: ['probe', 'unc15', 'periodontal', 'diagnostic', 'پروب', 'پاکت', 'پریو'],
  },
  {
    id: 'inst-dg16',
    name: { fa: 'اکسپلورر اندودانتیکس DG-16', en: 'DG-16 Endodontic Explorer' },
    englishName: 'Double-Ended Endodontic Orifice Explorer',
    category: 'endodontic',
    specialtyId: 'endodontics',
    relatedSpecialties: ['general'],
    primaryUse: {
      fa: 'شناسایی دقیق دهانه کانال‌های ریشه، یافتن کانال‌های کلسیفیه و تشخیص ترک‌های کف اتاق پالپ',
      en: 'Locating root canal orifices, calcified entrances, and pulp floor fracture lines',
    },
    usageNotes: {
      fa: 'دو سر بلند و زاویه‌دار امکان دسترسی مستقیم به کف اتاق پالپ دندان‌های قدامی و خلفی را بدون انسداد دید فراهم می‌کند.',
      en: 'Long, sharply angled dual tips access the pulp chamber floor without obstructing line of sight.',
    },
    sterilization: {
      fa: 'شستشوی اولتراسونیک، بسته‌بندی با محافظ نوک در پوچ و اتوکلاو کلاس B در دمای ۱۳۴ درجه',
      en: 'Ultrasonic clean, pouch with tip protection, and steam autoclave at 134°C',
    },
    clinicalTip: {
      fa: 'هرگز نوک ظریف آن را با حرارت مستقیم گرم نکنید تا استحکام آلیاژ و تیزی آن برای ردیابی MB2 حفظ شود.',
      en: 'Never flame-heat the fine tips to preserve alloy temper and tactile sharpness for MB2 detection.',
    },
    associatedMaterials: ['محلول هیپوکلریت سدیم (NaOCl)', 'محلول و ژل EDTA'],
    imageKey: 'dg16',
    tags: ['dg16', 'explorer', 'endodontics', 'orifice', 'mb2', 'اکسپلورر', 'اندو'],
  },
  {
    id: 'inst-endo-files',
    name: { fa: 'فایل‌های دستی K-File و H-File', en: 'Endodontic K-Files & H-Files' },
    englishName: 'ISO Stainless Steel & NiTi Hand Files',
    category: 'endodontic',
    specialtyId: 'endodontics',
    relatedSpecialties: ['pediatric'],
    primaryUse: {
      fa: 'نفوذ اولیه (Glide Path)، تعیین طول کارکرد (Working Length)، شکل‌دهی دستی و تخلیه دبریس کانال',
      en: 'Initial canal negotiation, glide path creation, working length determination, and manual shaping',
    },
    usageNotes: {
      fa: 'با حرکت Watch-winding برای نفوذ و از سایزهای کوچک با استاپر لاستیکی دقیق استفاده کنید؛ پیش از هر ورود، شیارهای فایل را از نظر بازشدگی پیچش بررسی کنید.',
      en: 'Use gentle watch-winding motion with calibrated rubber stops; inspect flutes for unwinding before every reinsertion.',
    },
    sterilization: {
      fa: 'پاکسازی کامل دبریس با اسفنج اندو و شستشوی اولتراسونیک؛ فایل‌های سایز ریز پس از خمیدگی دائمی باید دور انداخته شوند.',
      en: 'Clean flutes thoroughly and autoclave; discard small or fatigued files immediately if permanent deformation appears.',
    },
    clinicalTip: {
      fa: 'فایل‌های شماره ۸ و ۱۰ را هرگز به زور به سمت اپکس نرانید؛ از شستشوی فراوان و ژل روان‌کننده بهره ببرید.',
      en: 'Never force #8 or #10 files apically; irrigate copiously and confirm patency gently.',
    },
    associatedMaterials: ['محلول هیپوکلریت سدیم (NaOCl)', 'محلول و ژل EDTA'],
    imageKey: 'endo-files',
    tags: ['files', 'k-file', 'endo', 'glide path', 'فایل', 'کانال', 'اندو'],
  },
  {
    id: 'inst-rubber-dam-forceps',
    name: { fa: 'فورسپس کلمپ رابردم و پانچ', en: 'Rubber Dam Clamp Forceps & Punch' },
    englishName: 'Ivory/Brewer Clamp Forceps & Ainsworth Punch',
    category: 'endodontic',
    specialtyId: 'endodontics',
    relatedSpecialties: ['restorative', 'pediatric'],
    primaryUse: {
      fa: 'ایجاد سوراخ تمیز در ورق رابردم و انتقال ایمن کلمپ روی طوق دندان جهت ایزولاسیون مطمئن',
      en: 'Punching clean rubber dam holes and safely seating isolation clamps onto the tooth cervix',
    },
    usageNotes: {
      fa: 'پین پانچ باید دقیقاً در مرکز حفره قرار گیرد تا لبه سوراخ پارگی ریز نداشته باشد؛ هنگام باز کردن کلمپ با فورسپس، قفل دسته را کنترل کنید.',
      en: 'Align punch pin cleanly to avoid micro-tears; test clamp stability on tooth before releasing forceps.',
    },
    sterilization: {
      fa: 'پاکسازی، روغن‌کاری لولا با اسپری مجاز ابزار، بسته‌بندی و اتوکلاو بخار استاندارد',
      en: 'Clean, lubricate hinges with autoclave-safe oil, pouch, and steam sterilize',
    },
    clinicalTip: {
      fa: 'همیشه پیش از قرار دادن کلمپ در دهان، نخ دندان ایمنی را به کمان (Bow) کلمپ گره بزنید.',
      en: 'Always tie a floss safety ligature around the clamp bow before intraoral placement.',
    },
    associatedMaterials: ['ورق رابردم بدون لاتکس', 'لیکوئید دام محافظ لثه'],
    imageKey: 'rubber-dam-forceps',
    tags: ['rubber dam', 'clamp', 'isolation', 'رابردم', 'کلمپ', 'ایزولاسیون'],
  },
  {
    id: 'inst-composite-instrument',
    name: { fa: 'قلم کامپوزیت نچسب و کندانسور', en: 'Non-Stick Composite Placement Instrument' },
    englishName: 'Titanium-Nitride Coated Composite Sculptor & Plugger',
    category: 'restorative',
    specialtyId: 'restorative',
    relatedSpecialties: ['pediatric'],
    primaryUse: {
      fa: 'حمل، تطبیق حاشیه‌ای و فرم‌دهی آناتومیک کاسپ‌ها و شیارهای کامپوزیت بدون چسبیدن رزین به قلم',
      en: 'Placing, adapting margins, and sculpting composite anatomy without resin pull-back',
    },
    usageNotes: {
      fa: 'تیغه پهن برای لایه‌گذاری دیواره باکال/لینگوال و سر مخروطی/بلانت برای فرم‌دهی فوسا و شیارهای اکلوزالی به کار می‌رود.',
      en: 'Flat bladed ends adapt axial walls while rounded condenser/acorn ends shape occlusal pits and ridges.',
    },
    sterilization: {
      fa: 'پاکسازی کامل رزین پیش از کیورینگ با گاز الکلی بدون آسیب به پوشش تیتانیوم نیترید، سپس اتوکلاو',
      en: 'Wipe uncured resin cleanly with alcohol gauze without scratching coating, then pouch and autoclave',
    },
    clinicalTip: {
      fa: 'از آغشته‌کردن نوک قلم به رزین باندینگ برای روان کردن بیش‌ازحد خودداری کنید تا خواص سطحی کامپوزیت تضعیف نشود.',
      en: 'Avoid dipping instruments excessively in adhesive resin to prevent diluting surface filler content.',
    },
    associatedMaterials: ['کامپوزیت نانوهایبرید', 'کامپوزیت بالک‌فیل', 'باندینگ یونیورسال دندانی'],
    imageKey: 'composite-instrument',
    tags: ['composite', 'sculptor', 'restorative', 'کامپوزیت', 'قلم', 'ترمیمی'],
  },
  {
    id: 'inst-sectional-ring',
    name: { fa: 'سیستم ماتریکس سکشنال و رینگ تفکیک‌کننده', en: 'Sectional Matrix & Separation Ring' },
    englishName: 'Anatomical Proximal Matrix System',
    category: 'restorative',
    specialtyId: 'restorative',
    relatedSpecialties: ['general'],
    primaryUse: {
      fa: 'ایجاد کانتکت پروگزیمال محکم و کانتور آناتومیک در ترمیم‌های کامپوزیت کلاس II',
      en: 'Creating tight anatomical proximal contacts in Class II composite restorations',
    },
    usageNotes: {
      fa: 'ابتدا نوار ماتریکس آناتومیک را قرار داده، سپس وج آناتومیک (Wedge) را جهت سیل جینجیوال جایگذاری و در نهایت رینگ تفکیک‌کننده را نصب کنید.',
      en: 'Seat contoured band first, secure gingival seal with anatomical wedge, then place separation ring.',
    },
    sterilization: {
      fa: 'نوار ماتریکس و وج یکبارمصرف هستند؛ رینگ‌های فلزی/سیلیکونی و فورسپس پنس‌پلاک اتوکلاو می‌شوند.',
      en: 'Bands and wedges are single-use; separation rings and ring forceps are steam-autoclavable.',
    },
    clinicalTip: {
      fa: 'پس از نصب وج و رینگ، نوار ماتریکس را با برنیشر به آرامی روی سطح تماس دندان مجاور تطبیق دهید.',
      en: 'Gently burnish the matrix band against the adjacent tooth contact area before etching.',
    },
    associatedMaterials: ['کامپوزیت نانوهایبرید', 'باندینگ یونیورسال دندانی'],
    imageKey: 'matrix-ring',
    tags: ['matrix', 'class ii', 'contact', 'restorative', 'ماتریکس', 'سکشنال', 'رینگ'],
  },
  {
    id: 'inst-gracey-11-12',
    name: { fa: 'کورت گریسی ۱۱/۱۲ و ۱۳/۱۴', en: 'Gracey Curettes 11/12 & 13/14' },
    englishName: 'Area-Specific Periodontal Curettes',
    category: 'periodontal',
    specialtyId: 'periodontics',
    relatedSpecialties: ['general'],
    primaryUse: {
      fa: 'جرم‌گیری زیرلثه‌ای و تسطیح سطح ریشه در سطوح مزیال (۱۱/۱۲) و دیستال (۱۳/۱۴) دندان‌های خلفی',
      en: 'Subgingival scaling & root planing on posterior mesial (11/12) and distal (13/14) surfaces',
    },
    usageNotes: {
      fa: 'تیغه در زاویه ۷۰ درجه با ساق ترمینال تراش خورده است (Self-angulated)؛ ساق ترمینال را موازی سطح ریشه نگه دارید تا زاویه برش بهینه برقرار شود.',
      en: 'Offset blade at 70° to terminal shank; maintain terminal shank parallel to tooth surface for proper angulation.',
    },
    sterilization: {
      fa: 'پاکسازی، بررسی تیزی و تیز کردن کنترل‌شده با سنگ آرکانزاس استریل در صورت نیاز، سپس اتوکلاو',
      en: 'Clean, inspect cutting edge, sharpen cleanly as needed, pouch, and steam autoclave',
    },
    clinicalTip: {
      fa: 'فقط لبه برنده پایینی (Lower cutting edge) فعال است؛ انگشت تکیه‌گاه (Finger rest) محکم داخل دهان کنترل ابزار را تضمین می‌کند.',
      en: 'Only the lower cutting edge is active; maintain a stable intraoral fulcrum during scaling strokes.',
    },
    associatedMaterials: ['ژل بی‌حسی موضعی', 'نرمال سالین'],
    imageKey: 'curette',
    tags: ['curette', 'gracey', 'srp', 'periodontal', 'کورت', 'گریسی', 'جرم‌گیری'],
  },
  {
    id: 'inst-periotome',
    name: { fa: 'پریوتوم جراحی مستقیم و زاویه‌دار', en: 'Straight & Angled Periotome' },
    englishName: 'Atraumatic PDL Severing Blade',
    category: 'surgical',
    specialtyId: 'oral-surgery',
    relatedSpecialties: ['periodontics'],
    primaryUse: {
      fa: 'برش دقیق الیاف PDL در کشیدن‌های اتروماتیک جهت حفظ صفحه استخوانی باکال برای ایمپلنت فوری',
      en: 'Severing PDL fibers during atraumatic extractions to preserve the thin buccal bone plate',
    },
    usageNotes: {
      fa: 'پریوتوم مستقیم برای قدامی و زاویه‌دار برای نواحی خلفی استفاده می‌شود؛ تیغه را در شیار لثوی موازی محور ریشه به سمت آپیکال پیش ببرید.',
      en: 'Use straight blade anteriorly and angled posteriorly; advance along root axis inside periodontal sulcus.',
    },
    sterilization: {
      fa: 'شستشوی دقیق، قرارگیری در کاست جراحی یا پوچ با محافظ نوک ظریف و اتوکلاو ۱۳۴ درجه',
      en: 'Clean thoroughly, place in surgical cassette or pouch with tip guard, and autoclave at 134°C',
    },
    clinicalTip: {
      fa: 'پریوتوم ابزار اهرم کردن (Elevation) نیست؛ حرکت چرخشی یا اهرمی شدید باعث شکستن تیغه ظریف آن می‌شود.',
      en: 'Never pry or elevate with a periotome; apply controlled vertical pressure along the root only.',
    },
    associatedMaterials: ['گاز استریل', 'نخ بخیه جراحی', 'سفنج هموستاتیک'],
    imageKey: 'periotome',
    tags: ['periotome', 'atraumatic', 'extraction', 'surgery', 'پریوتوم', 'جراحی'],
  },
  {
    id: 'inst-elevator-forceps',
    name: { fa: 'الواتور مستقیم و فورسپس کشیدن دندان', en: 'Straight Elevator & Extraction Forceps' },
    englishName: 'Luxating Elevator & Anatomical Extraction Forceps',
    category: 'surgical',
    specialtyId: 'oral-surgery',
    relatedSpecialties: ['pediatric'],
    primaryUse: {
      fa: 'شل‌کردن اولیه ریشه با الواتور و خروج کنترل‌شده دندان از ساکت آلوئولار با فورسپس متناسب فک',
      en: 'Initial root luxation with elevator and controlled tooth delivery using arch-specific forceps',
    },
    usageNotes: {
      fa: 'همیشه انگشت دست آزاد را جهت محافظت از بافت نرم و لمس صفحه کورتیکال روی آلوئول قرار دهید و الواتور را بین ریشه و استخوان بین‌دندانی تکیه دهید.',
      en: 'Guard alveolar plates with the opposite hand; apply elevator fulcrum on interdental bone rather than adjacent teeth.',
    },
    sterilization: {
      fa: 'باز کردن مفصل فورسپس حین شستشوی اولتراسونیک، خشک‌کردن کامل، روغن‌کاری لولا و اتوکلاو بخار',
      en: 'Open forceps hinge during ultrasonic cleaning, dry fully, lubricate hinge, and steam autoclave',
    },
    clinicalTip: {
      fa: 'نوک منقار فورسپس باید تا حد امکان آپیکالی روی سمنتوم زیر CEJ بنشیند تا از شکستن تاج جلوگیری شود.',
      en: 'Seat forceps beaks as apically as possible on root cementum below CEJ to avoid crown fracture.',
    },
    associatedMaterials: ['نرمال سالین استریل', 'گاز استریل', 'سفنج ژلاتینی هموستاتیک'],
    imageKey: 'elevator-forceps',
    tags: ['elevator', 'forceps', 'extraction', 'oral surgery', 'الواتور', 'فورسپس', 'کشیدن'],
  },
  {
    id: 'inst-cord-crown',
    name: { fa: 'قلم نخ زیرلثه (Cord Packer) و خارج‌کننده روکش', en: 'Gingival Cord Packer & Crown Remover' },
    englishName: 'Serrated Retraction Cord Packer & Crown Seating/Removal Tool',
    category: 'prosthodontic',
    specialtyId: 'prosthodontics',
    relatedSpecialties: ['restorative'],
    primaryUse: {
      fa: 'قرارگیری آرام نخ کنارزننده لثه در شیار لثوی پیش از قالب‌گیری دقیق و برداشت کنترل‌شده روکش موقت',
      en: 'Gentle gingival retraction cord placement prior to precision impressions and temporary crown removal',
    },
    usageNotes: {
      fa: 'لبه دندانه‌دار (Serrated) قلم کورد پکر از لغزش روی نخ جلوگیری می‌کند؛ زاویه قلم را کمی به سمت دندان متمایل کنید تا الیاف لثه آسیب نبینند.',
      en: 'Serrated tips prevent cord slippage; angle blade slightly toward tooth surface rather than sulcus floor.',
    },
    sterilization: {
      fa: 'تمیزکردن کامل باقی‌مانده مواد هموستاتیک یا سمان موقت، پوچ‌بندی و اتوکلاو بخار استاندارد',
      en: 'Remove all hemostatic or temporary cement residue, pouch, and steam autoclave',
    },
    clinicalTip: {
      fa: 'برای جلوگیری از نکروز فشاری لثه، از فشار بیش‌ازحد با کورد پکر پرهیز کنید و در نواحی باریک لثه از سایز نخ ظریف‌تر بهره ببرید.',
      en: 'Use minimal gentle pressure when packing cord to avoid traumatizing junctional epithelium.',
    },
    associatedMaterials: ['سیلیکون افزایشی (PVS)', 'گلاس آینومر تقویت‌شده با رزین (RMGI)'],
    imageKey: 'cord-crown',
    tags: ['prosthodontics', 'cord packer', 'crown', 'impression', 'کورد پکر', 'پروتز', 'روکش'],
  },
  {
    id: 'inst-ortho-tweezers',
    name: { fa: 'پنس براکت‌گذار و کاتر انتهای سیم ارتودنسی', en: 'Bracket Placing Tweezers & Distal End Cutter' },
    englishName: 'Reverse-Action Bracket Forceps & Safety Hold Distal Cutter',
    category: 'orthodontic',
    specialtyId: 'orthodontics',
    relatedSpecialties: ['general'],
    primaryUse: {
      fa: 'جایگذاری دقیق براکت روی سطح مینا و برش ایمن انتهای دیستال آرچ‌وایر همراه با نگهداشتن قطعه بریده‌شده',
      en: 'Accurate bracket positioning on etched enamel and flush distal archwire cutting with safety hold',
    },
    usageNotes: {
      fa: 'مکانیسم معکوس پنس براکت را محکم نگه می‌دارد تا زمان فشردن برای رهاسازی؛ کاتر دیستال قطعه بریده‌شده سیم را درون فک خود حفظ می‌کند.',
      en: 'Reverse-action tweezers grip the bracket securely until squeezed to release; safety cutter traps the cut wire segment.',
    },
    sterilization: {
      fa: 'بررسی تراز بودن فک‌های کاتر پس از هر بیمار، شستشو، خشک‌کردن و اتوکلاو در پوچ مجزا',
      en: 'Inspect cutter jaws for nicks, clean, dry thoroughly to protect tungsten inserts, and autoclave',
    },
    clinicalTip: {
      fa: 'پیش از برش انتهای سیم با کاتر دیستال، با یک تکه گاز یا انگشت از عملکرد صحیح مکانیسم نگهداشتن قطعه مطمئن شوید.',
      en: 'Verify the safety-hold insert on the distal end cutter grips clipped wire segments securely before intraoral use.',
    },
    associatedMaterials: ['باندینگ یونیورسال دندانی', 'کامپوزیت نانوهایبرید'],
    imageKey: 'ortho-tweezers',
    tags: ['orthodontics', 'bracket', 'distal cutter', 'ارتودنسی', 'براکت', 'پنس'],
  },
];
