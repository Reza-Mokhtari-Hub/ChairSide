import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const PERIODONTICS_GUIDES_PART3: ClinicalGuide[] = [
  // =========================================================================
  // 6. perio-maintenance (procedure)
  // =========================================================================
  buildGuide({
    id: 'perio-maintenance',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-maintenance',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مراقبت نگهدارنده پریودنتال (SPC/SPT) و مراقبت پری‌ایمپلنت (SPIC)',
      en: 'Supportive Periodontal Care (SPC/SPT) & Supportive Peri-Implant Care (SPIC)',
    },
    englishTerminology: 'Supportive Periodontal Therapy, Recall Risk Stratification & Implant Maintenance',
    summary: {
      fa: 'راهنمای آموزشی پایش طولانی‌مدت پس از درمان فعال پریودنتال و کاشت ایمپلنت مطابق دستورالعمل EFP S3 (۲۰۲۰ و ۲۰۲۳) و اجماع ۲۰۱۷/۲۰۱۸: تفاوت پروفیلاکسی پیشگیرانه با SPC مادام‌العمر در پریودنشیوم کاهش‌یافته، شخصی‌سازی فواصل ویزیت بر اساس پروفایل ریسک (نه بازه ثابت)، تمایز سلامت، موکوزیت و پری‌ایمپلنتیت، ابزارگذاری ایمن روی تیتانیوم و سرامیک، کنترل سیمان باقیمانده، و معیارهای مداخله مجدد یا ارجاع.',
      en: 'Educational guide to long-term periodontal and peri-implant maintenance per EFP S3 (2020, 2023) and the 2017/2018 World Workshop: distinguishing preventive prophylaxis from lifelong SPC on a reduced periodontium, risk-stratified recall scheduling, peri-implant health vs. mucositis vs. peri-implantitis, titanium-safe biofilm decontamination, excess cement surveillance, and criteria for retreatment or referral.',
    },
    description: {
      fa: 'پایش دوره‌ای چسبندگی و BOP، تنظیم فواصل بازبینی بر مبنای ریسک فردی، تقویت بهداشت بین‌دندانی، پاکسازی بیوفیلم با حفظ سطح ریشه و ایمپلنت و پیشگیری از عود بیماری.',
      en: 'Periodic attachment/BOP surveillance, individualized risk-based recall intervals, targeted interdental hygiene reinforcement, tooth- and implant-safe biofilm removal, and recurrence prevention.',
    },
    purpose: {
      fa: 'حفظ ثبات بافت‌های نگهدارنده و جلوگیری از عود تخریب پریودنتال در پریودنشیوم کاهش‌یافته و پیشگیری از موکوزیت و پری‌ایمپلنتیت در بیماران دارای ایمپلنت.',
      en: 'Maintain stability and prevent disease recurrence in patients with a reduced periodontium while preventing peri-implant mucositis and peri-implantitis.',
    },
    difficulty: 'basic',
    estimatedMinutes: 30,
    icon: 'HeartPulse',
    indications: [
      {
        fa: 'تمامی بیمارانی که درمان فعال غیرجراحی یا جراحی پریودنتیت را با موفقیت به پایان رسانده‌اند و به دلیل پریودنشیوم کاهش‌یافته تا پایان عمر در معرض خطر عود بیماری هستند (گام ۴ درمان EFP S3).',
        en: 'All patients who have completed active non-surgical or surgical periodontitis therapy and require lifelong Supportive Periodontal Care (Step 4) due to persistent recurrence risk on a reduced periodontium.',
      },
      {
        fa: 'بیماران دارای ایمپلنت‌های دندانی جهت پایش مخاط و استخوان کرستال و اجرای مراقبت نگهدارنده پری‌ایمپلنت (SPIC) پس از تحویل پروتز.',
        en: 'Patients restored with dental implants requiring scheduled Supportive Peri-Implant Care (SPIC) to prevent peri-implant mucositis and progression to peri-implantitis.',
      },
    ],
    contraindications: [
      {
        fa: 'جایگزینی ویزیت SPC با جرم‌گیری سطحی تاجی (پروفیلاکسی ساده) بدون ارزیابی عمق پاکت، BOP و نقاط باقیمانده در بیمار دارای سابقه پریودنتیت.',
        en: 'Substituting superficial coronal prophylaxis for comprehensive SPC probing and subgingival monitoring in patients with a documented history of periodontitis.',
      },
      {
        fa: 'کاربرد تیپ‌های فلزی استاندارد فولاد ضدزنگ، پودرهای ایرپالیشینگ ساینده (مانند بی‌کربنات سدیم) یا پاست‌های زبر روی سطح تیتانیوم ایمپلنت، روکش‌های سرامیکی یا ریشه‌های عاجی اکسپوزشده.',
        en: 'Using standard stainless-steel tips, coarse sodium bicarbonate air-polishing powder, or abrasive prophy pastes directly on titanium implant surfaces, ceramic margins, or exposed root dentin.',
      },
    ],
    patientFactors: [
      {
        fa: 'تغییرات سلامت عمومی از ویزیت قبل: کنترل دیابت (HbA1c)، تغییر وضعیت دخانیات، داروهای جدید (ضدانعقادها، داروهای خشکی دهان یا بزرگ‌شدگی لثه) و غربالگری اندیکاسیون پروفیلاکسی قلبی AHA 2021.',
        en: 'Interval medical/risk updates: glycemic control (HbA1c), smoking changes, new medications (antithrombotics, xerogenic or gingival-overgrowth drugs), and AHA (2021) endocarditis prophylaxis screening.',
      },
      {
        fa: 'تعیین فاصله ویزیت بعدی بر پایه ریسک واقعی فردی (تعداد و درصد BOP، پاکت‌های باقیمانده ≥۴–۵ میلی‌متر، درجه تخریب قبلی، کنترل پلاک فردی، سیگار و دیابت) به جای جدول زمانی یکسان برای همه.',
        en: 'Tailor recall intervals to individual risk profile (BOP %, residual pockets ≥4–5 mm, prior bone loss severity, home plaque control, smoking, diabetes) rather than applying a rigid universal interval.',
      },
      {
        fa: 'بررسی مهارت حرکتی بیمار، وجود بریج، اسپلینت پریودنتال یا پروتز متکی بر ایمپلنت جهت انتخاب ابزار بهداشت بین‌دندانی (برس بین‌دندانی سایزبندی‌شده، سوپرفلاس، ایرگاتور).',
        en: 'Evaluate manual dexterity, bridges, splints, or implant prostheses to customize interdental cleaning aids (properly sized interdental brushes, floss threaders, or water flossers).',
      },
    ],
    requiredInstruments: [
      { fa: 'آینه دهانی، پنس، اکسپلورر و پروب مدرج UNC-15 (با نیروی بسیار ملایم در اطراف ایمپلنت‌ها)', en: 'Mouth mirror, pliers, explorer & UNC-15 probe (ultra-gentle probing around implants)' },
      { fa: 'اسکیلر اولتراسونیک با تیپ باریک پریودنتال و کورت‌های گریسی برای دندان‌های طبیعی', en: 'Ultrasonic scaler with slim periodontal tip & Gracey curettes for natural teeth' },
      { fa: 'ابزارهای ایمن ایمپلنت (تیپ‌های PEEK/پلیمری/تیتانیومی تاییدشده، کورت‌های غیرخراشنده) و هندپیس ایرپالیشینگ کم‌سایندگی در صورت در دسترس بودن', en: 'Implant-safe instruments (manufacturer-approved PEEK/polymer/titanium tips or non-scratch curettes) and low-abrasive air-polishing unit if available' },
    ],
    instrumentRefs: ['inst-unc15', 'inst-gracey-11-12', 'inst-mirror-pliers'],
    materials: [
      { fa: 'مسواک‌های بین‌دندانی در سایزهای مختلف برای نمایش و تطبیق عملی، نخ دندان/سوپرفلاس و آشکارساز پلاک', en: 'Assorted interdental brushes for chairside sizing, floss threaders & plaque disclosing agent' },
      { fa: 'خمیر پالیش کم‌سایندگی (Low-RDA) یا پودر ایرپالیشینگ گلایسین/اریتریتول مطابق بروشور دستگاه، کاپ لاستیکی و گاز استریل', en: 'Low-abrasion polishing paste or glycine/erythritol air-polishing powder per device IFU, rubber cup & sterile gauze' },
    ],
    equipmentPreparation: [
      {
        fa: 'نمایش هم‌زمان چارت دوره قبل و رادیوگرافی‌های پایه (به‌ویژه سطح استخوان کرستال ایمپلنت‌ها) برای مقایسه دقیق تغییرات؛ آماده‌سازی مجزای تیپ‌های غیرفلزی برای ایمپلنت و بررسی فلاشینگ خط آب اولتراسونیک.',
        en: 'Display prior SPC charts and baseline radiographs (including implant crestal bone) for longitudinal comparison; segregate non-metallic implant tips and flush ultrasonic waterlines.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-spt-p1',
        text: {
          fa: 'به‌روزرسانی شرح حال پزشکی (دیابت/HbA1c، دخانیات، داروهای ضدانعقاد یا جدید و غربالگری AHA 2021) و بررسی شکایات جدید (حساسیت، خونریزی، بوی بد، لق شدن روکش یا ایمپلنت)',
          en: 'Update medical/risk history (diabetes/HbA1c, smoking, antithrombotics, AHA 2021 screening) and assess new symptoms (sensitivity, bleeding, halitosis, crown/prosthesis mobility)',
        },
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-spt-p2',
        text: {
          fa: 'مرور چارت پریودنتال و رادیوگرافی‌های قبلی جهت شناسایی دندان‌ها و ایمپلنت‌های پرخطر، پاکت‌های باقیمانده و نقاط عودکننده پیش از پروبینگ',
          en: 'Review prior periodontal/implant charts and radiographs to flag high-risk teeth, residual pockets, and recurrent bleeding sites prior to probing',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'chapple-2018-gingival',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-spt-p3',
        text: {
          fa: 'چیدمان جداگانه ابزارهای دندان طبیعی و ابزارهای ایمن ایمپلنت (PEEK/تیتانیوم/پودر گلایسین-اریتریتول تاییدشده IFU) و بررسی فلاشینگ خطوط آب',
          en: 'Segregate natural-tooth scalers from implant-safe armamentarium (PEEK/titanium tips or IFU-approved glycine/erythritol powder) and verify waterline flushing',
        },
        sourceRef: 'efp-s3-periimplant-2023',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-spt-s1',
        text: {
          fa: 'پایش بالینی ۶ نقطه‌ای و ارزیابی BOP، چرک، تحلیل لثه، فورکیشن و لقی (و بررسی ملایم مخاط اطراف ایمپلنت از نظر BOP/چرک، افزایش PD نسبت به خط مبنا یا سیمان باقیمانده)',
          en: 'Perform 6-site surveillance (BOP %, suppuration, recession, furcation, mobility) plus gentle peri-implant probing for BOP/pus, PD drift from baseline, or subgingival excess cement',
        },
        detail: {
          fa: 'بیمار با سابقه پریودنتیت حتی در صورت داشتن کمتر از ۱۰٪ BOP و پاکت‌های کم‌عمق، همچنان در وضعیت «پریودنشیوم کاهش‌یافته» و نیازمند مراقبت مادام‌العمر است. در ایمپلنت نیز عدد واحد جهانی برای عمق شیار سالم وجود ندارد و مقایسه با خط مبنا ملاک است.',
          en: 'Even with <10% BOP and shallow pockets, a periodontitis-treated patient remains a stable reduced-periodontium case requiring lifelong SPC. Around implants, evaluate PD changes against baseline rather than a single universal cutoff.',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'berglundh-2018-periimplant',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-spt-s2',
        text: {
          fa: 'ارزیابی شاخص پلاک و آموزش هدفمند بهداشت (تطبیق سایز برس بین‌دندانی برای فواصل باز، تکنیک تمیزکردن ایمپلنت/بریج و مدیریت حساسیت ریشه)',
          en: 'Score plaque distribution and deliver site-specific OHI (chairside sizing of interdental brushes for open embrasures, implant/pontic hygiene techniques, and root-desensitizing guidance)',
        },
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-spt-s3',
        text: {
          fa: 'حذف انتخابی بیوفیلم و جرم (دبریدمان موضعی در نقاط BOP+/جرم با کورت یا تیپ اولتراسونیک روی دندان طبیعی، و پاکسازی غیراسترسی با ابزار ایمن ایمپلنت یا ایرپالیش کم‌سایندگی روی ایمپلنت با رعایت پرهیز از دمیدن هوا به عمق پاکت)',
          en: 'Perform selective PMPR on plaque/calculus/BOP-positive natural teeth and atraumatic biofilm/cement removal around implants using implant-safe tips or IFU-approved low-abrasive air-polishing (never directing pressurized air deep into open pockets)',
        },
        detail: {
          fa: 'ابزارگذاری غیرضروری و مکرر روی سطوح ریشه سالم بدون جرم یا التهاب می‌تواند باعث تحلیل سمنتوم و حساسیت شود؛ در نقاط بدون پلاک و خونریزی تنها پاکسازی سطحی ملایم کفایت می‌کند.',
          en: 'Avoid repetitive aggressive root planing on healthy, non-bleeding shallow sites to prevent unnecessary cementum loss and dentin hypersensitivity.',
        },
        instrumentRef: 'inst-gracey-11-12',
        sourceRef: 'efp-s3-periimplant-2023',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-spt-s4',
        text: {
          fa: 'تعیین فاصله ویزیت بعدی SPC/SPIC بر اساس ماتریس ریسک فردی، و برنامه‌ریزی دبریدمان موضعی مجدد، رادیوگرافی یا ارجاع در صورت عود پاکت یا تخریب پیشرونده استخوان',
          en: 'Assign individualized next SPC/SPIC recall interval based on risk matrix, and schedule localized re-instrumentation, follow-up radiographs, or specialist referral if recurrent pockets or progressive bone loss appear',
        },
        sourceRef: 'efp-s3-perio-2020',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'تطبیق داده‌های جلسه با چارت پایه، کنترل ایمن بیوفیلم بدون آسیب به تیتانیوم، سرامیک یا سمنتوم سالم، و ثبت صریح فاصله بازبینی بعدی بر مبنای ریسک.',
        en: 'Longitudinal comparison completed against baseline chart, biofilm cleared without scratching titanium, ceramics, or sound cementum, and risk-adjusted recall interval clearly recorded.',
      },
      {
        fa: 'تایید اینکه بیمار تکنیک و سایز صحیح ابزارهای بین‌دندانی را روی آینه دهانی به درستی اجرا کرده است.',
        en: 'Patient demonstrates correct technique and sizing of prescribed interdental cleaning aids chairside.',
      },
    ],
    safetyNotes: [
      {
        fa: 'روی سطوح تیتانیوم ایمپلنت از کورت‌های فولادی معمولی یا تیپ‌های فلزی استاندارد استفاده نکنید؛ خراش میکروسکوپی سطح تیتانیوم تجمع بیوفیلم بعدی را تسهیل می‌کند.',
        en: 'Avoid standard stainless-steel curettes or bare metal ultrasonic tips on titanium implant surfaces to prevent micro-grooving that promotes plaque retention.',
      },
      {
        fa: 'در بیماران با تحلیل لثه و سطوح ریشه اکسپوزشده، پالیش را با کمترین سایندگی (Rubber cup با پاست Low-RDA یا پودر گلایسین/اریتریتول مطابق IFU) انجام دهید و از حذف بیش‌ازحد سمنتوم بپرهیزید.',
        en: 'On exposed root dentin/cementum, use minimal-abrasion polishing (low-RDA paste or IFU-compliant glycine/erythritol) and avoid unnecessary heavy root planing.',
      },
    ],
    warnings: [
      {
        fa: 'هشدار ایرپالیشینگ (Air-polishing): دمیدن مستقیم پودر تحت فشار به داخل شیارهای عمیق یا لثه خونریزی‌دهنده/زخمی خطر نفوذ هوا به بافت نرم و ایجاد آمفیزم زیرجلدی (Subcutaneous emphysema) را به همراه دارد؛ زاویه نازل و فشار دستگاه باید دقیقاً مطابق IFU سازنده رعایت شود.',
        en: 'Air-polishing safety warning: directing pressurized air-powder jets straight into deep pockets or ulcerated/bleeding sulci risks soft-tissue air dissection and subcutaneous emphysema; adhere strictly to manufacturer nozzle angle and pressure IFUs.',
      },
      {
        fa: 'چرک اطراف ایمپلنت یا افزایش پیشرونده عمق پاکت همراه با خونریزی، نیازمند رادیوگرافی فوری برای افتراق موکوزیت قابل برگشت از پری‌ایمپلنتیت و ارزیابی سیمان باقیمانده است.',
        en: 'Peri-implant suppuration or progressive probing depth increase with BOP warrants prompt radiographic bone comparison to distinguish reversible mucositis from peri-implantitis and inspect for residual cement.',
      },
    ],
    commonMistakes: [
      {
        fa: 'تبدیل ویزیت SPC به جرم‌گیری سطحی سریع و فراموش کردن پروبینگ ۶ نقطه‌ای یا بررسی فورکیشن و ایمپلنت‌ها.',
        en: 'Treating SPC as a rushed coronal prophy while skipping 6-site probing, furcation checks, or peri-implant assessment.',
      },
      {
        fa: 'تجویز نخ دندان ساده به عنوان تنها ابزار برای فضاهای بین‌دندانی باز و تقعرهای ریشه‌ای پس از تحلیل لثه؛ طبق دستورالعمل EFP S3، برس بین‌دندانی سایز مناسب کارایی بالاتری در این نواحی دارد.',
        en: 'Prescribing only dental floss in wide open embrasures and root concavities after recession, where properly sized interdental brushes are superior per EFP S3 guidance.',
      },
      {
        fa: 'تعیین یکسان بازه مراجعه (مثلاً برای همه هر ۶ ماه) بدون تعدیل برای سیگار، کنترل ضعیف قند، BOP بالا یا پاکت‌های باقیمانده.',
        en: 'Applying a blanket recall interval to all patients regardless of residual pockets, BOP %, smoking, or glycemic instability.',
      },
    ],
    troubleshooting: [
      {
        fa: 'در صورت مشاهده یک پاکت عودکننده منفرد با BOP/چرک، پیش از قضاوت درباره شکست عمومی درمان، عوامل موضعی شامل جرم باقیمانده، اورهنگ ترمیم، ترومای اکلوزال، آسیب اندودنتیک یا شکستگی عمودی ریشه را بررسی کنید.',
        en: 'When a single isolated site shows recurrent deep probing or suppuration, inspect for retained calculus, restorative overhang, occlusal trauma, endodontic pathology, or vertical root fracture before diagnosing generalized failure.',
      },
      {
        fa: 'اگر اطراف روکش ایمپلنت سیمانی التهاب مقاوم دیده شود، به کمک گرافی بایت‌وینگ و معاینه ملایم زیرلثه‌ای وجود سیمان باقیمانده را بررسی و مطابق پروتکل کلینیک برای پاکسازی یا ارجاع اقدام کنید.',
        en: 'For persistent inflammation around cemented implant crowns, check bitewing radiographs and gentle subgingival tactile feedback for residual cement and coordinate prompt removal or specialist care.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت به‌روزرسانی پزشکی/دخانیات، درصد پلاک و BOP، پاکت‌های فعال باقیمانده، وضعیت ایمپلنت‌ها، ابزار بهداشت تجویزشده، دبریدمان موضعی انجام‌شده و فاصله ریسک‌محور ویزیت بعدی SPC/SPIC.',
        en: 'Document medical/smoking updates, plaque %, BOP %, residual deep sites, implant mucosal/radiographic status, prescribed OHI aids, localized debridement sites, and the risk-stratified next SPC/SPIC recall date.',
      },
    ],
    contentSections: [
      {
        id: 'perio-mnt-overview',
        domain: 'overview',
        title: { fa: 'مرور کلی: جایگاه SPC و SPIC در حفظ نتایج درمان', en: 'Overview: Role of SPC & SPIC in Long-Term Stability' },
        body: {
          fa: 'تکمیل فاز فعال درمان پریودنتال (غیرجراحی یا جراحی) به معنای پایان مراقبت نیست. بر اساس اجماع ۲۰۱۷/۲۰۱۸ AAP/EFP (Chapple و همکاران، ۲۰۱۸)، بیماری که سابقه پریودنتیت داشته حتی پس از دستیابی به لثه بدون التهاب (<۱۰٪ BOP و عدم وجود پاکت خونریزی‌دهنده ≥۴ میلی‌متر)، دارای «سلامت پریودنتال روی پریودنشیوم کاهش‌یافته» است و تا پایان عمر در معرض خطر بالای عود تخریب بافتی قرار دارد. بر همین اساس، دستورالعمل سطح S3 فدراسیون پریودنتولوژی اروپا (EFP، ۲۰۲۰) «مراقبت نگهدارنده پریودنتال (SPC)» را به عنوان گام چهارم الزامی درمان تعریف می‌کند که با پایش منظم، تقویت بهداشت و پاکسازی هدفمند بیوفیلم (PMPR) از پیشرفت مجدد بیماری جلوگیری می‌نماید. در کنار دندان‌های طبیعی، برای بیماران دارای ایمپلنت نیز دستورالعمل ۲۰۲۳ EFP S3 «مراقبت نگهدارنده پری‌ایمپلنت (SPIC)» را برای کنترل موکوزیت و پیشگیری از پری‌ایمپلنتیت الزامی می‌داند.',
          en: 'Completion of active non-surgical or surgical periodontitis therapy does not mark the end of care. Per the 2017/2018 AAP/EFP World Workshop (Chapple et al., 2018), a successfully treated periodontitis patient with <10% bleeding on probing and no bleeding pockets ≥4 mm achieves clinical stability on a "reduced periodontium" and remains at lifelong elevated risk for disease recurrence. Accordingly, the EFP S3 Clinical Practice Guideline (2020) designates Supportive Periodontal Care (SPC) as mandatory Step 4 therapy combining structured surveillance, behavioral/OHI reinforcement, risk-factor control, and Professional Mechanical Plaque Removal (PMPR). For patients with dental implants, the 2023 EFP S3 Peri-Implant Guideline likewise mandates organized Supportive Peri-Implant Care (SPIC) to prevent peri-implant mucositis and progression to peri-implantitis.',
        },
      },
      {
        id: 'perio-mnt-indications',
        domain: 'indications',
        title: { fa: 'اندیکاسیون‌ها: تفکیک پروفیلاکسی پیشگیرانه از SPC و SPIC', en: 'Indications: Preventive Prophylaxis vs. SPC & SPIC' },
        body: {
          fa: 'پروفیلاکسی معمول (جرم‌گیری فوق‌لثه‌ای و پالیش پیشگیرانه) مناسب افرادی است که سابقه تخریب پریودنتال (از دست رفتن چسبندگی بالینی و تحلیل استخوان پریودنتیتی) ندارند و دارای پریودنشیوم دست‌نخورده با ژنژیویت خفیف یا سلامت لثه هستند. در مقابل، تمام بیمارانی که وارد تشخیص پریودنتیت (Stage I تا IV) شده‌اند پس از کنترل التهاب در گام‌های ۱ تا ۳، باید در برنامه مادام‌العمر SPC قرار گیرند؛ جایی که پروبینگ ۶ نقطه‌ای، رصد پاکت‌های باقیمانده و دبریدمان زیرلثه‌ای هدفمند جزو اصول ثابت ویزیت است. علاوه بر این، هر بیمار دارای رستوریشن متکی بر ایمپلنت (تک‌واحدی یا فول‌آرچ) باید تحت برنامه منظم SPIC قرار گیرد تا التهاب مخاط پری‌ایمپلنت در مرحله موکوزیت قابل برگشت شناسایی و کنترل شود.',
          en: 'Routine preventive prophylaxis applies to patients with an intact periodontium (periodontal health or uncomplicated gingivitis) without periodontitis-related attachment or bone loss. In contrast, every patient diagnosed with Stage I–IV periodontitis who completes active therapy requires lifelong SPC, where full 6-site probing surveillance, residual pocket tracking, and targeted subgingival biofilm disruption are core components rather than optional extras. Additionally, all patients with dental implants require scheduled SPIC follow-up after prosthetic delivery to detect reversible peri-implant mucositis early and halt progression to bone-destructive peri-implantitis.',
        },
      },
      {
        id: 'perio-mnt-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: 'محدودیت‌ها و موارد منع: ابزارگذاری نامناسب و پروفیلاکسی کورکورانه', en: 'Contraindications & Limitations: Inappropriate Instrumentation & Prophy Substitution' },
        body: {
          fa: 'اکتفا به پروفیلاکسی سطحی بدون ثبت یا مقایسه چارت پاکت‌ها در بیمار با سابقه پریودنتیت خطای بالینی مهمی است، زیرا تخریب زیرلثه‌ای می‌تواند بدون تغییر شدید ظاهری لبه لثه (به‌ویژه در افراد سیگاری) پیشرفت کند. از نظر ابزارشناسی، تماس مستقیم کورت‌های فولادی ضدزنگ یا تیپ‌های فلزی استاندارد با سطوح تیتانیوم ایمپلنت و یا به‌کارگیری پودر ایرپالیشینگ بی‌کربنات سدیم زبر روی ریشه‌های عاجی اکسپوزشده و ترمیم‌های کامپوزیتی/سرامیکی ممنوع است؛ زیرا زبری و خراش سطحی ایجادشده پلاک‌پذیری را افزایش می‌دهد. همچنین دبریدمان مکانیکی خشن و مکرر روی ریشه‌های سالمِ بدون جرم و بدون خونریزی، منجر به سایش تدریجی سمنتوم و حساسیت پایدار عاجی می‌شود.',
          en: 'Substituting superficial coronal prophylaxis for formal probing surveillance in a periodontitis-history patient is a major diagnostic limitation because deep recurrence can progress silently beneath fibrotic gingiva, especially in smokers. Instrumentally, bare stainless-steel curettes and standard metallic ultrasonic tips must not abrade titanium implant surfaces, and coarse sodium bicarbonate air-polishing powders must be avoided on exposed root dentin, cementum, and resin/ceramic margins. Furthermore, aggressive repetitive root instrumentation at clinically healthy, non-bleeding shallow sites strips sound cementum and exacerbates cervical dentin hypersensitivity.',
        },
      },
      {
        id: 'perio-mnt-patient',
        domain: 'patientAssessment',
        title: { fa: 'ارزیابی بیمار و تعیین فواصل مراجعه مبتنی بر ریسک', en: 'Patient Assessment & Risk-Stratified Recall Scheduling' },
        body: {
          fa: 'تعیین زمان مراجعه بعدی نباید بر اساس یک عدد ثابت و یکسان (مثلاً برای همه ۳ یا ۶ ماه) انجام شود. راهنمای EFP S3 (۲۰۲۰) توصیه می‌کند فواصل SPC بین ۳ تا حداکثر ۱۲ ماه بر اساس پروفایل ریسک فردی تنظیم شود: بیمارانی با پاکت‌های باقیمانده، درصد بالای BOP، سابقه پریودنتیت Stage III/IV، مصرف دخانیات، دیابت کنترل‌نشده (HbA1c بالا) یا بهداشت بین‌دندانی ناکافی نیازمند فواصل کوتاه‌تر هستند، در حالی که بیماران با ثبات طولانی‌مدت، BOP پایین و کنترل پلاک عالی می‌توانند با پایش دقیق‌تر به فواصل طولانی‌تر منتقل شوند. در هر جلسه باید شرح حال دارویی (ضدانعقادها)، ریسک اندوکاردیت AHA 2021 و تغییرات سبک زندگی مجدداً بررسی شود.',
          en: 'Recall scheduling must be individualized rather than assigned as an arbitrary fixed interval for all patients. The EFP S3 Guideline (2020) advises tailoring SPC intervals—typically ranging from 3 months up to a maximum of 12 months—according to the patient’s multidimensional risk profile: residual deep pockets, elevated BOP %, prior Stage III/IV complexity, active smoking, suboptimal glycemic control (HbA1c), and home plaque control efficacy dictate shorter intervals, whereas sustained multi-visit stability and minimal BOP may allow carefully monitored extension. Every recall also requires interval updates for antithrombotic medications, systemic diagnoses, and AHA (2021) endocarditis prophylaxis screening.',
        },
      },
      {
        id: 'perio-mnt-equipment',
        domain: 'equipmentPreparation',
        title: { fa: 'آماده‌سازی تجهیزات و تفکیک ابزار دندان از ایمپلنت', en: 'Equipment Preparation & Natural-Tooth vs. Implant Armamentarium' },
        body: {
          fa: 'پیش از نشستن بیمار، پرونده شامل آخرین چارت ۶ نقطه‌ای و رادیوگرافی‌های مقایسه استخوان (برای دندان‌ها و ایمپلنت‌ها) روی نمایشگر آماده می‌شود. کست معاینه شامل پروب مدرج UNC-15 (با خطوط سالم) و آینه دهانی چیده شده و در صورت حضور ایمپلنت، تیپ‌های پلیمری/PEEK یا کورت‌های سازگار با تیتانیوم مطابق IFU در پک مجزا قرار می‌گیرند. در صورت استفاده از اولتراسونیک یا ایرپالیشر کم‌سایندگی (گلایسین یا اریتریتول)، خط آب یونیت طبق دستورالعمل CDC فلاش شده، ساکشن HVE آماده و فشار نازل و تاریخ مصرف پودر مطابق بروشور سازنده بررسی می‌گردد.',
          en: 'Prior to seating, display the previous 6-site periodontal chart and baseline/comparison radiographs for both teeth and implants. Stage a calibrated UNC-15 probe with legible markings alongside two blunt handles; if implants are present, segregate manufacturer-compatible PEEK/polymer/titanium tips or low-abrasive air-polishing nozzles (glycine or erythritol powder) from standard stainless instruments. Flush ultrasonic/air-polishing waterlines per CDC practice, verify HVE suction, and confirm powder expiration and operating pressure limits against the unit IFU.',
        },
      },
      {
        id: 'perio-mnt-procedure',
        domain: 'procedureOrWorkflow',
        title: { fa: 'گام‌های اجرایی ویزیت: پایش، آموزش بهداشت، PMPR و پایش ایمپلنت', en: 'Clinical Workflow: Surveillance, OHI, Selective PMPR & Peri-Implant Care' },
        body: {
          fa: 'جلسه با مرور تغییرات سلامت و معاینه مخاط و چارتینگ دقیق (PD، تحلیل، BOP، چرک، فورکیشن و لقی) آغاز می‌شود. سپس بر پایه نقشه پلاک، آموزش بهداشت فردی به صورت عملی ارائه می‌شود؛ مطابق راهنمای EFP S3 (۲۰۲۰)، در فضاهای بین‌دندانی باز پس از تحلیل لثه، برس‌های بین‌دندانی سایزبندی‌شده نسبت به نخ دندان ترجیح دارند و در موارد خاص ابزارهایی مانند سوپرفلاس یا واترفلاسر آموزش داده می‌شود. در مرحله پاکسازی (PMPR)، تنها نواحی دارای بیوفیلم، جرم یا خونریزی با کورت گریسی یا تیپ اولتراسونیک باریک دبرید می‌شوند و از تراش غیرضروری سمنتوم سالم پرهیز می‌گردد. اطراف ایمپلنت‌ها (Berglundh و همکاران، ۲۰۱۸؛ EFP S3 2023) مخاط از نظر قرمزی، ادم، خونریزی/چرک حین کاوش ملایم، تغییرات PD نسبت به پایه و وجود سیمان اضافی زیرلثه‌ای (Wilson، ۲۰۰۹: در مطالعه اندوسکوپیک بر ۳۹ بیمار متوالی، سیمان باقیمانده در ۳۴ از ۴۲ ایمپلنت تست [۸۱٪] با بیماری پری‌ایمپلنت مشاهده شد) ارزیابی و با روش‌های ایمن تیتانیوم پاکسازی می‌گردد.',
          en: 'The recall appointment begins with medical updates and updated 6-site probing (PD, recession/CAL, BOP, suppuration, furcation, mobility). Using plaque mapping, targeted chairside OHI is reinforced—per EFP S3 (2020), anatomically sized interdental brushes outperform floss in open embrasures and root concavities, supplemented by floss threaders or water flossers around splints and pontics. Selective PMPR removes biofilm and calculus at deposit- or BOP-positive natural teeth using slim ultrasonic tips or sharp Gracey curettes while sparing healthy cementum. Around implants (Berglundh et al., 2018; EFP S3 2023), inspect gently for mucosal erythema, BOP/pus, PD progression relative to baseline, and retained subgingival cement (in Wilson’s 2009 endoscopic cohort of 39 consecutive patients, excess cement was associated with 34 of 42 test implants [81%] with peri-implant disease), decontaminating with titanium-safe PEEK/titanium instruments or low-abrasive air-polishing.',
        },
      },
      {
        id: 'perio-mnt-qc',
        domain: 'qualityControl',
        title: { fa: 'کنترل کیفیت و معیارهای کفایت مراقبت نگهدارنده', en: 'Quality Control & Benchmarks of Effective Maintenance' },
        body: {
          fa: 'شاخص‌های موفقیت ویزیت نگهدارنده شامل ثبت کامل داده‌های ۶ نقطه‌ای قابل مقایسه با ویزیت‌های پیشین، پاکسازی تمام نواحی پلاک و جرم قابل رویت و زیرلثه‌ای فعال، حفظ کامل سلامت سطوح تیتانیوم ایمپلنت و مارجین‌های سرامیکی، و تایید مهارت عملی بیمار با مسواک بین‌دندانی است. در پایان جلسه، ثبات کلی پریودنتال با معیارهای هدف (عدم افزایش عمق پاکت، کنترل BOP در سطوح پایین، نبود چرک یا لقی پیشرونده) سنجیده شده و تاریخ بازبینی بعدی در سیستم کلینیک نهایی می‌شود.',
          en: 'Quality benchmarks for SPC/SPIC include complete 6-site charting comparable longitudinally against prior visits, clearance of visible supragingival and active subgingival deposits, unmarred titanium/ceramic/root surfaces, and verified patient demonstration of interdental brush sizing and technique. Before dismissal, overall stability (absence of progressive CAL/bone loss, minimal BOP, absence of suppuration or worsening mobility) is verified and the next individualized recall interval is booked.',
        },
      },
      {
        id: 'perio-mnt-errors',
        domain: 'commonErrors',
        title: { fa: 'خطاهای رایج در نگهداری پریودنتال و ایمپلنت', en: 'Common Maintenance Errors Around Teeth & Implants' },
        body: {
          fa: 'شایع‌ترین خطاهای بالینی شامل تقلیل دادن جلسه SPT به جرم‌گیری سطحی بدون پروبینگ مجدد، به‌کارگیری ابزار فلزی فولادی روی ایمپلنت‌ها که موجب خراشیدگی سطح اکسیدی تیتانیوم می‌شود، استفاده از پودر ایرپالیشینگ بی‌کربنات روی عاج ریشه، تحمیل فواصل ثابت بدون توجه به عوامل خطر جدید بیمار (مانند شروع مجدد سیگار یا افت کنترل دیابت)، و بی‌توجهی به بررسی سیمان زیرلثه‌ای باقیمانده در پروتزهای ایمپلنت سیمانی است.',
          en: 'Frequent clinical pitfalls include reducing SPC visits to quick coronal polishing without probing, contacting titanium implants with bare stainless-steel scalers, blasting exposed root dentin with coarse sodium bicarbonate powder, locking patients into fixed recall intervals despite newly worsening smoking or glycemic risk, and overlooking retained subgingival cement as an easily missed cause of localized peri-implant inflammation.',
        },
      },
      {
        id: 'perio-mnt-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: 'رفع اشکال بالینی، عود موضعی و معیارهای ارجاع', en: 'Troubleshooting: Localized Recurrence, Peri-Implant Disease & Referral Criteria' },
        body: {
          fa: 'اگر در یک ویزیت SPC عمق پاکت موضعی ≥۵ میلی‌متر همراه با BOP یا چرک عود کرده باشد، ابتدا با پروبینگ و گرافی بایت‌وینگ وجود جرم باقیمانده، اورهنگ ترمیم، تداخل اکلوزال، پاتولوژی اندودنتیک یا شکستگی عمودی ریشه را بررسی کنید. در عود موضعی بدون عامل غیرپریودنتال، دبریدمان زیرلثه‌ای هدفمند تحت بی‌حسی و کوتاه‌کردن فاصله بازبینی برنامه‌ریزی می‌شود؛ در صورت پاکت‌های عمقی مقاوم، ضایعات فورکیشن پیشرفته یا تحلیل استخوان پیشرونده در رادیوگرافی متوالی، ارجاع به متخصص پریودانتیکس برای ارزیابی گام ۳ یا درمان پری‌ایمپلنتیت ضروری است.',
          en: 'If an isolated site exhibits recurrent deep probing (≥5 mm) with BOP or suppuration during SPC, evaluate systematically with radiographs and tactile probing for retained calculus, restorative overhangs, occlusal trauma, endodontic pathology, or vertical root fracture. Localized non-refractory periodontal recurrence warrants anesthetized subgingival re-instrumentation and a shortened recall interval. Persistent deep pockets, advancing furcations, progressive crestal bone loss on sequential radiographs, or progressive peri-implantitis (bleeding/pus with bone loss beyond initial remodeling) require specialist referral for Step 3 surgical evaluation or structured peri-implantitis management.',
        },
      },
      {
        id: 'perio-mnt-safety',
        domain: 'safetyConsiderations',
        title: { fa: 'ملاحظات ایمنی، پیشگیری از آمفیزم هوا و حفاظت از بافت‌ها', en: 'Safety Considerations: Air-Polishing Emphysema Risk & Tissue Protection' },
        body: {
          fa: 'ایمنی در مراقبت نگهدارنده بر سه محور استوار است: کنترل عفونت و خط آب یونیت (CDC)، حفاظت مکانیکی از ریشه‌ها و ایمپلنت‌ها، و ایمنی دستگاه‌های پرفشار. هنگام به‌کارگیری ایرپالیشر با پودر گلایسین یا اریتریتول، هرگز نازل را عمود بر شیار لثه یا داخل پاکت‌های عمقی خونریزی‌دهنده و زخم‌دار نگیرید؛ گزارش‌های بالینی نشان داده‌اند که هوای پرفشار می‌تواند وارد صفحات بافت نرم شده و آمفیزم زیرجلدی ایجاد کند (McKenzie و Rosenberg، ۲۰۰۹). همچنین حساسیت شدید طوق دندانی با کنترل فشار آب ولرم، ابزارگذاری سبک و ترکیبات ضدحساسیت مورد تایید بالینی مدیریت می‌شود.',
          en: 'Maintenance safety centers on CDC waterline/infection prevention, non-destructive root/implant surface protection, and pressurized-device discipline. When utilizing glycine or erythritol air-polishing units, follow IFU nozzle angulation and never direct pressurized air-powder jets directly into deep pockets or ulcerated/bleeding mucosal defects, as compressed air can dissect into fascial planes causing subcutaneous emphysema (McKenzie & Rosenberg, 2009). Manage root hypersensitivity using warm-water lavage, light tactile strokes, and appropriate desensitizing agents.',
        },
      },
      {
        id: 'perio-mnt-documentation',
        domain: 'documentation',
        title: { fa: 'مستندسازی و ثبت برنامه بازبینی فردی', en: 'Clinical Documentation & Individualized Recall Plan' },
        body: {
          fa: 'پرونده ویزیت SPC/SPIC باید شامل تغییرات شرح حال پزشکی/دارویی و دخانیات، درصد شاخص پلاک و BOP، فهرست سایت‌های با پاکت عودکننده یا چرک، وضعیت مخاط و مقایسه رادیوگرافیک ایمپلنت‌ها، ابزار بهداشت بین‌دندانی آموزش‌داده‌شده، نوع ابزار/پودر به‌کاررفته روی ایمپلنت (منطبق با IFU)، نواحی دبریدمان مجدد و استدلال بالینی برای فاصله مراجعه بعدی یا ارجاع تخصصی باشد.',
          en: 'Each SPC/SPIC record must document medical/medication and smoking updates, plaque % and BOP %, specific sites showing pocket recurrence or suppuration, peri-implant mucosal and radiographic comparisons, specific interdental aids sized and practiced, IFU-compliant implant cleaning modality used, any localized re-debridement performed, and the clinical rationale supporting the assigned recall interval or specialist referral.',
        },
      },
    ],
    checklistSections: [
      {
        id: 'perio-mnt-chk-1',
        title: { fa: 'بخش ۱: بازبینی شرح حال، مقایسه چارت و تفکیک SPC از SPIC', en: 'Section 1: Interval History, Baseline Chart Review & Risk Triage' },
        items: [
          {
            id: 'perio-mnt-c1-1',
            text: {
              fa: 'به‌روزرسانی وضعیت دیابت (HbA1c)، مصرف دخانیات، داروهای جدید (به‌ویژه ضدانعقادها) و غربالگری شرایط قلبی پرخطر AHA 2021 پیش از پروبینگ',
              en: 'Update diabetes/HbA1c status, tobacco exposure, new medications (including antithrombotics), and AHA (2021) endocarditis prophylaxis criteria prior to probing',
            },
            sourceRef: 'aha-2021-ie',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c1-2',
            text: {
              fa: 'بازبینی چارت ۶ نقطه‌ای دوره قبل و رادیوگرافی‌های پایه دندان‌ها و ایمپلنت‌ها جهت شناسایی نقاط باقیمانده پرخطر',
              en: 'Review prior 6-site periodontal chart and baseline tooth/implant radiographs to flag high-risk residual sites',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'chapple-2018-gingival',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c1-3',
            text: {
              fa: 'تفکیک کامل بیمار دارای سابقه پریودنتیت (نیازمند SPC مادام‌العمر) از بیمار نیازمند پروفیلاکسی ساده و ثبت حضور ایمپلنت‌ها برای برنامه SPIC',
              en: 'Distinguish reduced-periodontium periodontitis history (requiring lifelong SPC) from routine prophy and flag implants for SPIC',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-mnt-chk-2',
        title: { fa: 'بخش ۲: آماده‌سازی ابزار دندان، ایمپلنت و خطوط آب', en: 'Section 2: Tooth vs. Implant Armamentarium & Waterline Setup' },
        items: [
          {
            id: 'perio-mnt-c2-1',
            text: {
              fa: 'فلاشینگ خط آب اولتراسونیک/ایرپالیشر پیش از کار، آماده‌سازی ساکشن HVE و بررسی تیزی کورت‌های گریسی و کارت سایش تیپ',
              en: 'Flush ultrasonic/air-polishing waterlines, ready HVE suction, and verify Gracey curette sharpness and ultrasonic tip wear gauge',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c2-2',
            text: {
              fa: 'جداسازی تیپ‌های ایمن ایمپلنت (PEEK/پلیمر/تیتانیوم) و یا پودر کم‌سایندگی گلایسین/اریتریتول مطابق IFU دستگاه، و حذف کامل ابزار فولادی از سینی ایمپلنت',
              en: 'Segregate implant-safe tips (PEEK/polymer/titanium) or IFU-approved glycine/erythritol powder and exclude bare steel scalers from implant surfaces',
            },
            sourceRef: 'efp-s3-periimplant-2023',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c2-3',
            text: {
              fa: 'آماده‌سازی مجموعه سایزهای مسواک بین‌دندانی، سوپرفلاس و پاست کم‌سایندگی (Low-RDA) برای نمایش بهداشت فردی',
              en: 'Stage assorted interdental brush sizes, floss threaders, and low-RDA polishing paste for chairside OHI',
            },
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-mnt-chk-3',
        title: { fa: 'بخش ۳: پایش ۶ نقطه‌ای، پاکسازی انتخابی و مراقبت ایمپلنت', en: 'Section 3: 6-Site Surveillance, Selective PMPR & Implant Care' },
        items: [
          {
            id: 'perio-mnt-c3-1',
            text: {
              fa: 'ثبت کامل عمق پاکت، تحلیل لثه، BOP، چرک، فورکیشن و لقی، به همراه پروبینگ ملایم اطراف ایمپلنت و بررسی علائم سیمان باقیمانده',
              en: 'Record 6-site PD, recession/CAL, BOP, suppuration, furcation, and mobility, plus gentle implant probing for BOP/pus or excess cement signs',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'berglundh-2018-periimplant',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c3-2',
            text: {
              fa: 'آموزش عملی بهداشت دهان با تمرکز بر نواحی پلاک/BOP مثبت و تطبیق دقیق سایز برس بین‌دندانی در فواصل باز',
              en: 'Deliver site-focused OHI targeting plaque/BOP-positive zones and fit appropriately sized interdental brushes for open embrasures',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-mnt-c3-3',
            text: {
              fa: 'پاکسازی انتخابی جرم و بیوفیلم با حفظ سمنتوم سالم دندان و استفاده از روش ایمن ایمپلنت بدون دمیدن مستقیم هوای پرفشار به عمق شیار خونریزی‌دهنده',
              en: 'Perform selective PMPR sparing sound root cementum and decontaminate implants with titanium-safe tools without directing pressurized air deep into bleeding pockets',
            },
            instrumentRef: 'inst-gracey-11-12',
            sourceRef: 'mckenzie-2009-emphysema',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
        ],
      },
      {
        id: 'perio-mnt-chk-4',
        title: { fa: 'بخش ۴: بررسی عود موضعی، تعیین فاصله بازبینی و مستندسازی', en: 'Section 4: Recurrence Triage, Recall Interval & Documentation' },
        items: [
          {
            id: 'perio-mnt-c4-1',
            text: {
              fa: 'ارزیابی هر نقطه عودکننده (پاکت ≥۵ میلی‌متر، چرک، تحلیل استخوان یا تغییرات پری‌ایمپلنت) از نظر نیاز به دبریدمان موضعی، رادیوگرافی یا ارجاع تخصصی',
              en: 'Triage any recurrent deep site (≥5 mm, suppuration, bone loss, or peri-implant drift) for localized retreatment, radiograph, or specialist referral',
            },
            sourceRef: 'efp-s3-periimplant-2023',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-mnt-c4-2',
            text: {
              fa: 'تنظیم فاصله مراجعه بعدی SPC/SPIC بر اساس پروفایل ریسک فردی (BOP، پاکت باقیمانده، سیگار و کنترل قند) نه بازه کورکورانه ثابت',
              en: 'Assign next SPC/SPIC recall interval based on individual risk profile (BOP %, residual pockets, smoking, glycemic control) rather than a fixed blanket schedule',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
          },
          {
            id: 'perio-mnt-c4-3',
            text: {
              fa: 'ثبت کامل شاخص‌های پلاک/BOP، یافته‌های ایمپلنت، ابزار بهداشت، ابزارهای مصرفی و تاریخ قطعی پیگیری در پرونده بیمار',
              en: 'Document plaque/BOP scores, implant findings, prescribed OHI tools, instrumentation used, and confirmed follow-up interval in the chart',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    sourceIds: [
      'efp-s3-perio-2020',
      'chapple-2018-gingival',
      'berglundh-2018-periimplant',
      'efp-s3-periimplant-2023',
      'wilson-2009-cement',
      'carranza-perio',
      'aha-2021-ie',
      'mckenzie-2009-emphysema',
      'cdc-infection',
      'manufacturer-ifu-unverified',
      'local-clinic-protocol-unverified',
    ],
    tags: ['maintenance', 'spc', 'spt', 'spic', 'peri-implant', 'نگهدارنده'],
  }),

  // =========================================================================
  // 7. perio-surgery-prep (procedure)
  // =========================================================================
  buildGuide({
    id: 'perio-surgery-prep',
    specialtyId: 'periodontics',
    subcategoryId: 'perio-surgery-prep',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'آماده‌سازی پیش از جراحی پریودنتال، چسبندگی سوپراکرستال و آسپسی',
      en: 'Periodontal Surgery Preparation, Supracrestal Attachment & Aseptic Setup',
    },
    englishTerminology: 'Pre-Surgical Periodontal Readiness, Supracrestal Tissue Attachment & Asepsis',
    summary: {
      fa: 'راهنمای آموزشی آماده‌سازی بیمار، میدان جراحی استریل و سینی ابزار پیش از جراحی پریودنتال (افزایش طول تاج، فلپ دسترسی یا ارزیابی موکوژنژیوال). این بخش جایگزین آموزش بالینی یا دستورالعمل مستقل برش و تراش استخوان نیست؛ بلکه تکمیل الزامی فاز I، بهینه‌سازی پزشکی، مفهوم «چسبندگی بافتی سوپراکرستال» (جایگزین عرض بیولوژیک در ۲۰۱۷)، الزام سرم سالین استریل (CDC 2003)، ممنوعیت توربین بادی زیر فلپ و علائم هشدار پس از عمل را پوشش می‌دهد.',
      en: 'Educational guide for pre-surgical patient optimization, aseptic surgical readiness, and periodontal tray preparation (crown lengthening, access flap, or mucogingival evaluation). This module does NOT serve as a standalone operative flap-cutting or osseous resection recipe; it details mandatory Phase I completion, medical optimization, supracrestal tissue attachment (2017/2018 AAP/EFP update), CDC sterile saline irrigation, air-turbine bans, and postoperative red flags.',
    },
    description: {
      fa: 'تایید آمادگی فاز I و پزشکی بیمار، ملاحظات چسبندگی بافتی سوپراکرستال و فرول پروتزی، چیدمان استریل کاست میکروجراحی، سرم سالین استریل مجزا از DUWL و پایش ایمنی پیش و پس از جراحی.',
      en: 'Verifying Phase I and systemic readiness, supracrestal tissue attachment and prosthetic ferrule coordination, sterile microsurgical cassette staging, dedicated sterile saline bypassing DUWLs, and perioperative safety.',
    },
    purpose: {
      fa: 'تضمین شرایط بهینه بافت نرم، ثبات سیستمیک بیمار، آمادگی میدان آسپتیک و پیشگیری از عوارض عفونی، تروماتیک یا پروتزی در جراحی‌های پریودنتال.',
      en: 'Ensure optimal Phase I soft-tissue health, systemic clearance, strict surgical asepsis, and accurate tray/prosthodontic readiness prior to supervised periodontal surgery.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 30,
    icon: 'HeartPulse',
    indications: [
      {
        fa: 'آماده‌سازی برای جراحی‌های الکتیو پریودنتال پس از ارزیابی مجدد فاز I (مانند جراحی دسترسی پاکت‌های عمقی مقاوم، افزایش طول تاج کلینیکی برای تامین فرول و حفاظت از چسبندگی سوپراکرستال، یا ارزیابی کمبود لثه کراتینیزه).',
        en: 'Perioperative readiness for elective periodontal procedures following Phase I re-evaluation (residual pocket access flaps, clinical crown lengthening for ferrule and supracrestal clearance, or mucogingival evaluation).',
      },
    ],
    contraindications: [
      {
        fa: 'ورود به جراحی الکتیو پریودنتال در حضور بهداشت دهان ضعیف، التهاب فعال گسترده و جرم زیرلثه‌ای درمان‌نشده پیش از تکمیل فاز I.',
        en: 'Proceeding with elective periodontal surgery despite inadequate plaque control, active marginal inflammation, or incomplete Phase I non-surgical debridement.',
      },
      {
        fa: 'جراحی در شرایط سیستمیک ناپایدار، عدم شفافیت وضعیت داروهای ضدانعقاد/آنتی‌رزورپتیو، یا نبود پوشش پروفیلاکسی تاییدشده در گروه پرخطر AHA 2021.',
        en: 'Proceeding with elective surgery amid unstable systemic health, unresolved antithrombotic/antiresorptive risk coordination, or missing prophylaxis in AHA (2021) highest-risk patients.',
      },
      {
        fa: 'استفاده از آب غیر استریل یونیت دندان‌پزشکی (DUWL) یا توربین بادی با اگزوز هوا هنگام کنار زدن فلپ و اکسپوز شدن استخوان (خطر عفونت و آمفیزم زیرجلدی).',
        en: 'Using conventional dental unit waterline water or air-exhaust high-speed turbines during open-flap/bone-exposure procedures (infection and subcutaneous emphysema hazards).',
      },
    ],
    patientFactors: [
      {
        fa: 'تایید کنترل التهاب و پلاک در ویزیت ارزیابی مجدد فاز I مطابق پروتکل کلینیک، و آگاهی‌بخشی درباره تاثیر منفی سیگار بر ترمیم لثه و بازسازی استخوان/فلپ.',
        en: 'Confirm satisfactory Phase I plaque and inflammation control at re-evaluation per clinic standard, and counsel smokers on impaired post-surgical healing.',
      },
      {
        fa: 'بررسی کامل پزشکی: هموگلوبین گلیکوزیله و کنترل قند خون، فشار خون روز جراحی، مرور داروهای ضدانعقاد/ضدپلاکت (ADA 2022) جهت هماهنگی هموستاز موضعی، داروهای آنتی‌رزورپتیو، و نیاز به پروفیلاکسی AHA 2021.',
        en: 'Verify medical readiness: glycemic stability/HbA1c, day-of-surgery vitals, antithrombotic review (ADA 2022) for local hemostasis planning, antiresorptive medication history, and AHA (2021) IE screening.',
      },
      {
        fa: 'هماهنگی بین‌رشته‌ای پیش از افزایش طول تاج: تعیین موقعیت نهایی مارجین ترمیم، تامین هم‌زمان ارتفاع کافی «چسبندگی بافتی سوپراکرستال» و ارتفاع فرول عاجی، و برنامه زمان‌بندی بلوغ بافتی پیش از قالب‌گیری نهایی.',
        en: 'Interdisciplinary coordination before crown lengthening: confirm planned restoration margin, dual need for supracrestal tissue attachment allowance plus dentin ferrule, and soft-tissue maturation waiting time prior to final impressions.',
      },
    ],
    requiredInstruments: [
      { fa: 'پروب مدرج UNC-15 (و پروب فورکیشن نایبرز در خلفی) برای ارزیابی استخوانی و اندازه‌گیری حاشیه سوپراکرستال روی سینی جراحی', en: 'UNC-15 periodontal probe (& Nabers probe) on the sterile tray for bone sounding and supracrestal clearance checks' },
      { fa: 'دسته بیستوری استریل، تیغ جراحی ظریف (مانند #15c)، الواتور پریوستئال ظریف و پریوتوم/سیندسموتوم در صورت نیاز', en: 'Sterile scalpel handle, fine blade (e.g., #15c), delicate periosteal elevator & periotome as indicated' },
      { fa: 'کورت‌های جراحی پریو، فایل/چیزل استخوان و هندپیس جراحی با موتور و سرم سالین استریل مستقل از یونیت', en: 'Surgical curettes, bone chisels/files & surgical motor handpiece fed exclusively by sterile saline' },
      { fa: 'سوزن‌گیر ظریف (مانند کاستروویخو)، پنس بافتی ظریف غیرتروماتیک، قیچی میکروجراحی و سرساکشن جراحی ظریف (Frazier)', en: 'Microsurgical needle holder (e.g., Castroviejo), atraumatic tissue forceps, micro-scissors & fine Frazier suction tip' },
    ],
    instrumentRefs: ['inst-unc15', 'inst-periotome', 'inst-mirror-pliers'],
    materials: [
      { fa: 'سرم سالین استریل و ست انتقال استریل مجزا از خطوط آب یونیت (CDC 2003)، گاز استریل و شان استریل', en: 'Sterile normal saline with dedicated sterile delivery tubing bypassing DUWLs (CDC 2003), sterile gauze & surgical drapes' },
      { fa: 'دهانشویه ضدعفونی‌کننده پیش از عمل و نخ بخیه/پانسمان جراحی انتخاب‌شده توسط جراح مطابق پروتکل کلینیک و بروشور (IFU) محصول', en: 'Clinician-selected pre-op antiseptic rinse, sterile sutures, and periodontal dressing if indicated per clinic protocol and product IFU' },
      { fa: 'عوامل هموستاتیک موضعی استریل و محلول بی‌حسی موضعی مطابق ارزیابی بیمار', en: 'Sterile local hemostatic adjuncts & clinician-selected local anesthetic cartridges' },
    ],
    equipmentPreparation: [
      {
        fa: 'چیدمان میز جراحی استریل با کاست میکروجراحی دارای اندیکاتور اتوکلاو تاییدشده (Class 5)، جداسازی کامل شلنگ سرم سالین استریل موتور جراحی از آب یونیت، آزمون ساکشن ظریف جراحی (غیرتروماتیک) و نمایش رادیوگرافی‌ها و چارت پریودنتال.',
        en: 'Drape surgical table aseptically, inspect passed autoclave chemical indicators on sterile cassettes, connect dedicated sterile saline tubing to the surgical motor (completely isolated from DUWL), verify fine surgical suction, and display radiographs/charts.',
      },
    ],
    preparationChecklist: [
      {
        id: 'perio-sg-p1',
        text: {
          fa: 'تایید تکمیل فاز I (ارزیابی مجدد، کاهش التهاب و کنترل پلاک رضایت‌بخش)، هماهنگی طرح پروتز/فرول و ثبت رضایت آگاهانه جراحی زیر نظر درمانگر/سوپروایزر',
          en: 'Verify Phase I completion (re-evaluation confirming low plaque/inflammation), prosthodontic ferrule/margin alignment, and documented surgical informed consent under clinician supervision',
        },
        sourceRef: 'jepsen-2018-supracrestal',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-sg-p2',
        text: {
          fa: 'بررسی شرح حال پزشکی، قند خون، فشار خون پایه، داروهای ضدانعقاد (ADA 2022) و اندیکاسیون پروفیلاکسی AHA 2021 پیش از شروع بی‌حسی',
          en: 'Review systemic clearance, HbA1c/glycemic control, baseline vitals, antithrombotic plan (ADA 2022), and AHA (2021) prophylaxis criteria prior to anesthesia',
        },
        sourceRef: 'ada-antithrombotics',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-sg-p3',
        text: {
          fa: 'اجرای پروتکل ضدعفونی پیش از عمل بیمار مطابق دستورالعمل کلینیک، آماده‌سازی دریپ استریل و تایید اندیکاتورهای استریلیزاسیون کاست‌های جراحی',
          en: 'Perform pre-surgical antiseptic oral prep per institutional protocol, drape patient aseptically, and verify passed sterilization indicators on surgical cassettes',
        },
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
      },
    ],
    procedureChecklist: [
      {
        id: 'perio-sg-s1',
        text: {
          fa: 'تایید تایم‌اوت (Time-out) جراحی (هویت بیمار، ربع/دندان‌های هدف، نوع جراحی) و شمارش/سلامت اجزای سینی جراحی (تیغ بیستوری، الواتور ظریف، کورت جراحی، چیزل، پروب UNC-15)',
          en: 'Complete surgical time-out (patient identity, target sextant/teeth, planned procedure) and verify intact blade seating, delicate elevators, curettes, chisels, and UNC-15 probe',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'local-clinic-protocol-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-sg-s2',
        text: {
          fa: 'اتصال انحصاری هندپیس جراحی به سرم سالین استریل با لوله استریل مجزا از خطوط آب یونیت (CDC 2003) و حذف کامل توربین بادی با اگزوز هوا از دسترسی جراحی زیر فلپ',
          en: 'Confirm surgical handpiece receives sterile normal saline exclusively via dedicated sterile tubing bypassing DUWLs (CDC 2003) and keep air-exhaust turbines off the open-flap surgical field',
        },
        warning: {
          fa: 'استفاده از آب یونیت یا توربین بادی در تماس با استخوان و زیر فلپ موکوپریوستئال می‌تواند موجب عفونت شدید یا آمفیزم زیرجلدی شود.',
          en: 'Never use dental unit waterlines or air-exhaust high-speed turbines beneath mucoperiosteal flaps due to infection and subcutaneous emphysema hazards.',
        },
        sourceRef: 'cdc-2003',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
      {
        id: 'perio-sg-s3',
        text: {
          fa: 'آماده‌سازی ابزار اندازه‌گیری برای ارزیابی «چسبندگی بافتی سوپراکرستال» (جایگزین عرض بیولوژیک) و پهنای لثه کراتینیزه حین طرح‌ریزی و کنترل مارجین پروتزی زیر نظر جراح',
          en: 'Stage calibrated measurement probes for surgeon evaluation of supracrestal tissue attachment allowance (replacing "biologic width") and keratinized tissue dimensions relative to planned restorative margins',
        },
        instrumentRef: 'inst-unc15',
        sourceRef: 'jepsen-2018-supracrestal',
        verificationStatus: 'needs-clinical-review',
      },
      {
        id: 'perio-sg-s4',
        text: {
          fa: 'آماده‌سازی عوامل هموستاتیک موضعی، نخ بخیه و پانسمان پریودنتال (در صورت اندیکاسیون و مطابق IFU)، تایید شمارش تیغ و گاز پیش از پایان و ارائه دستورالعمل کتبی علائم هشدار پس از عمل',
          en: 'Stage local hemostatics, clinician-selected sutures, and IFU-verified periodontal dressing (if indicated); verify sharps/gauze accountability and deliver written post-op red-flag instructions',
        },
        instrumentRef: 'inst-periotome',
        sourceRef: 'manufacturer-ifu-unverified',
        verificationStatus: 'needs-clinical-review',
        critical: true,
      },
    ],
    qualityControl: [
      {
        fa: 'تایید آسپسی کامل میدان عمل و اندیکاتورهای استریل، اطمینان از جریان پیوسته سالین استریل مستقل از DUWL، حفظ دید و ساکشن ظریف روی فلپ، و شمارش کامل تیغ‌ها و گازهای مصرفی.',
        en: 'Unbroken aseptic field and passed sterilization indicators, verified continuous sterile saline independent of DUWL, atraumatic fine suction control, and verified final sharps/gauze count.',
      },
      {
        fa: 'هماهنگی مکتوب زمان ویزیت کشیدن بخیه و بازه انتظار بلوغ بافت لثه پیش از شروع قالب‌گیری نهایی پروتز.',
        en: 'Written post-op suture-removal date and prosthodontic coordination timeline for soft-tissue maturation before final impressions.',
      },
    ],
    safetyNotes: [
      {
        fa: 'این راهنما صرفاً یک مرجع آموزشی برای آماده‌سازی پیش‌جراحی، چسبندگی سوپراکرستال و کنترل آسپسی است و دستورالعمل مستقل جراحی برای برش، بالا بردن فلپ یا تراش استخوان محسوب نمی‌شود.',
        en: 'Educational scope notice: this reference guides pre-surgical preparation, supracrestal tissue concepts, and asepsis only—it does NOT serve as a standalone operative manual for flap incision or osseous surgery.',
      },
      {
        fa: 'همیشه از ساکشن ظریف جراحی (Frazier) با تماس غیرتروماتیک روی لبه استخوان یا گاز مرطوب به جای کشیدن مستقیم فلپ ظریف با ساکشن پرحجم استفاده کنید.',
        en: 'Use fine Frazier surgical suction tips stabilized against bone or moist gauze rather than applying direct high-volume suction onto delicate flap margins.',
      },
    ],
    warnings: [
      {
        fa: 'تجاوز مارجین ترمیم نهایی به فضای «چسبندگی بافتی سوپراکرستال» (اپیتلیوم اتصالی + اتصال همبندی سوپراکرستال) باعث التهاب مزمن لثه و از دست رفتن پیشرونده بافت نگهدارنده می‌شود.',
        en: 'Violating the supracrestal tissue attachment (junctional epithelium plus supracrestal connective tissue attachment) with restorative margins precipitates chronic gingival inflammation and progressive loss of supporting tissue.',
      },
      {
        fa: 'علائم هشدار اورژانسی پس از جراحی شامل خونریزی فعال غیرقابل کنترل با فشار مستقیم گاز، هماتوم یا تورم پیشرونده گردن و کف دهان، تنگی نفس یا بلع دردناک، تب و کریپتاسیون زیرجلدی نیازمند ارزیابی فوری اورژانس/جراح است.',
        en: 'Postoperative red flags—uncontrolled brisk hemorrhage despite firm gauze pressure, expanding floor-of-mouth/neck swelling or hematoma, airway/swallowing compromise, fever, or subcutaneous crepitus—require immediate surgeon or emergency evaluation.',
      },
    ],
    commonMistakes: [
      {
        fa: 'برنامه‌ریزی جراحی پریودنتال پیش از تکمیل و ارزیابی مجدد فاز I؛ جراحی روی بافت متورم و پرخون علاوه بر خونریزی شدید حین کار، پیش‌آگهی بسته‌شدن فلپ را تخریب می‌کند.',
        en: 'Proceeding to periodontal surgery before completing Phase I re-evaluation; operating on edematous, hyperemic tissue impairs hemostasis, flap adaptation, and wound stability.',
      },
      {
        fa: 'انجام افزایش طول تاج بدون در نظر گرفتن هم‌زمان ارتفاع فرول دندانی و فضای چسبندگی سوپراکرستال، یا قالب‌گیری زودهنگام پیش از تثبیت مارجین لثه.',
        en: 'Planning crown lengthening without accounting concurrently for both dentin ferrule height and supracrestal tissue attachment, or taking final crown impressions before tissue maturation stabilizes.',
      },
      {
        fa: 'رعایت نکردن تفکیک خط آب استریل (CDC 2003) یا به‌کارگیری هندپیس هوا-توربین بادی هنگام تراش استخوان یا ریشه زیر فلپ.',
        en: 'Failing to isolate sterile saline delivery from conventional DUWLs (CDC 2003) or bringing air-driven high-speed handpieces into open-flap surgery.',
      },
    ],
    troubleshooting: [
      {
        fa: 'اگر در روز جراحی لثه همچنان متورم، خونریزی‌دهنده یا دارای جرم باقیمانده بود، یا فشار خون/قند خون بیمار در محدوده ایمن قرار نداشت، جراحی الکتیو را به تعویق انداخته و ابتدا کنترل التهاب یا مشاوره پزشکی را تکمیل کنید.',
        en: 'If surgery-day examination reveals persistent gingival edema/bleeding, retained calculus, or unoptimized blood pressure/glycemic status, defer elective surgery until Phase I inflammation and medical clearance are achieved.',
      },
      {
        fa: 'در صورت خونریزی مویرگی یا استخوانی مداوم حین یا پس از آماده‌سازی، تکیه‌گاه فشار با گاز مرطوب سالین، عوامل هموستاتیک موضعی استریل و ارزیابی دقیق توسط جراح مسئول انجام شود.',
        en: 'Manage persistent mucosal or osseous oozing using moist sterile saline gauze compression, appropriate local hemostatic agents, and direct assessment by the supervising surgeon.',
      },
    ],
    documentation: [
      {
        fa: 'ثبت تاییدیه ارزیابی مجدد فاز I، علائم حیاتی و ارزیابی پزشکی/ضدانعقاد روز عمل، رضایت آگاهانه، تایم‌اوت جراحی، اندیکاتورهای استریلیزاسیون کاست‌ها، شماره سری نخ بخیه/مواد مصرفی، شمارش نهایی ابزار و گاز، و تحویل آموزش‌های کتبی مراقبت و علائم هشدار پس از جراحی.',
        en: 'Document Phase I clearance, day-of-surgery vitals and medical/antithrombotic review, informed consent, surgical time-out, cassette sterilization indicators, suture/material lot details, final sharps/gauze count, and written post-op red-flag instructions.',
      },
    ],
    contentSections: [
      {
        id: 'perio-sg-overview',
        domain: 'overview',
        title: { fa: 'مرور کلی: اصول آماده‌سازی جراحی و محدوده آموزشی راهنما', en: 'Overview: Pre-Surgical Readiness & Educational Scope Boundary' },
        body: {
          fa: 'جراحی پریودنتال بخشی از گام سوم درمان (در صورت باقی‌ماندن پاکت‌های عمقی پس از درمان غیرجراحی) یا گام پیش‌پروتزی (افزایش طول تاج کلینیکی و ارزیابی بافت نرم) محسوب می‌شود. این راهنمای آموزشی بر آماده‌سازی ایمن بیمار، ارزیابی پزشکی، طراحی چسبندگی سوپراکرستال، استاندارد آسپسی، تجهیز کاست میکروجراحی و دستورالعمل‌های ایمنی پیش و پس از عمل تمرکز دارد و هرگز به عنوان کتابچه دستورالعمل مستقل برای طراحی برش، بالا بردن فلپ یا استئکتومی عمل نمی‌کند. بر اساس دستورالعمل EFP S3 (۲۰۲۰)، مداخله جراحی تنها زمانی بیشترین موفقیت و کمترین عارضه را دارد که بیمار پیش‌تر پاسخ مثبت به فاز I و کنترل پلاک نشان داده باشد.',
          en: 'Periodontal surgery serves either as Step 3 therapy for persistent deep pockets after non-surgical instrumentation or as pre-prosthodontic/mucogingival intervention (such as clinical crown lengthening or keratinized tissue evaluation). This educational guide focuses strictly on patient optimization, medical clearance, supracrestal tissue concepts, strict surgical asepsis, microsurgical tray staging, and perioperative safety boundaries—and does NOT operate as a standalone cutting manual for flap incisions or osseous resection. In alignment with the EFP S3 Guideline (2020), predictable periodontal surgery depends on prior completion of non-surgical debridement and demonstrated patient plaque control.',
        },
      },
      {
        id: 'perio-sg-indications',
        domain: 'indications',
        title: { fa: 'اندیکاسیون‌ها: چه زمانی آماده‌سازی جراحی پریو آغاز می‌شود؟', en: 'Indications: When Pre-Surgical Preparation Is Initiated' },
        body: {
          fa: 'آماده‌سازی جراحی پریودنتال در سه محور اصلی کاربرد دارد: ۱) پاکت‌های پریودنتال عمیق باقیمانده (به‌ویژه ضایعات عمودی استخوانی یا فورکیشن‌های پیشرفته) که پس از SRP و ارزیابی مجدد همچنان خونریزی و عمق نیازمند دسترسی مستقیم دارند؛ ۲) افزایش طول تاج کلینیکی پیش از روکش یا ترمیم‌های ساب‌ژنژیوال، زمانی که شکستگی یا پوسیدگی زیرلثه‌ای مانع تامین هم‌زمان ارتفاع فرول عاجی و فضای «چسبندگی بافتی سوپراکرستال» است؛ و ۳) آماده‌سازی برای مداخلات موکوژنژیوال (مانند تحلیل لثه پیشرونده یا کمبود لثه کراتینیزه). در تمام این موارد، تایم‌لاین هماهنگ با درمان‌های پروتزی یا اندودنتیک پیش از جراحی قطعی می‌شود.',
          en: 'Pre-surgical periodontal readiness applies across three primary clinical pathways: (1) residual deep pockets—especially intrabony defects or complex furcations—persisting after non-surgical SRP re-evaluation; (2) clinical crown lengthening prior to indirect restorations when subgingival caries or fracture compromises adequate dentin ferrule and supracrestal tissue attachment space; and (3) mucogingival evaluation for progressive gingival recession or inadequate keratinized tissue around teeth or restorations. In every pathway, endodontic and prosthodontic sequencing is confirmed before scheduling the surgical tray.',
        },
      },
      {
        id: 'perio-sg-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: 'محدودیت‌ها و موارد منع ورود به جراحی الکتیو', en: 'Contraindications & Deferral Criteria for Elective Surgery' },
        body: {
          fa: 'شایع‌ترین منع موقت برای جراحی پریودنتال الکتیو، پلاک بالای بیمار، خونریزی گسترده حین کاوش در بافت‌های مجاور یا وجود جرم زیرلثه‌ای باقی‌مانده است؛ چرا که التهاب فعال به معنی بافت شکننده، خونریزی حین برش و تحلیل پیش‌بینی‌ناپذیر پس از بخیه است. سایر موارد منع شامل بیماری سیستمیک ناپایدار (قند خون به شدت کنترل‌نشده، فشار خون بالا، اختلالات انعقادی مدیریت‌نشده)، مصرف نامشخص داروهای آنتی‌رزورپتیو بدون ارزیابی ریسک استئونکروز فک و نبود پوشش پروفیلاکسی اندوکاردیت AHA در بیماران گروه پرخطر است. همچنین در صورت نبود تجهیزات استریل سالین مجزا از خط آب یونیت، جراحی باز استخوانی نباید آغاز شود.',
          en: 'The foremost temporary contraindication to elective periodontal surgery is poor plaque control, widespread marginal inflammation, or retained subgingival calculus from an incomplete Phase I, because edematous tissue tears easily, bleeds excessively, and heals unpredictably. Additional contraindications include unstable medical status (markedly uncontrolled glycemia, hypertensive crisis, uncoordinated bleeding disorders), unresolved antiresorptive medication risk assessment, and absent antibiotic prophylaxis in AHA (2021) highest-risk patients. Furthermore, open-flap bone-exposure surgery must not proceed without dedicated sterile saline irrigation bypassing conventional dental unit waterlines.',
        },
      },
      {
        id: 'perio-sg-patient',
        domain: 'patientAssessment',
        title: { fa: 'ارزیابی بیمار، بهینه‌سازی پزشکی و هماهنگی پروتزی', en: 'Patient Assessment, Medical Optimization & Prosthodontic Alignment' },
        body: {
          fa: 'در معاینه پیش‌جراحی، علاوه بر کنترل علائم حیاتی و ثبت رضایت آگاهانه (شامل تحلیل احتمالی لثه، حساسیت ریشه و فضاهای سیاه بین‌دندانی پس از جراحی)، سوابق دیابت، دخانیات، داروهای ضدانعقاد (ADA 2022: عدم قطع خودسرانه داروهای ضدانعقاد/ضدپلاکت و تکیه بر هموستاز موضعی در جراحی‌های دهانی روتین مگر در مشاوره تخصصی پزشکی)، داروهای استروئیدی/ایمونوساپرسیو و ریسک اندوکاردیت AHA 2021 مرور می‌شود. در بیماران افزایش طول تاج، طرح پروتزی شامل موم‌زدن تشخیصی (Diagnostic wax-up) یا راهنمای جراحی و لحاظ کردن ارتفاع «چسبندگی بافتی سوپراکرستال» (Jepsen و همکاران، ۲۰۱۸) و فرول دندانی به طور کامل بازبینی می‌گردد.',
          en: 'Pre-surgical evaluation confirms baseline vitals, documented informed consent (explicitly reviewing expected post-surgical recession, sensitivity, and open embrasures), diabetes control, tobacco exposure, antithrombotic status (per ADA 2022, routine continuation with local hemostasis rather than arbitrary discontinuation unless medically coordinated), immunosuppressants, and AHA (2021) endocarditis prophylaxis criteria. For crown lengthening, review prosthodontic guides/wax-ups alongside the dual dimensional requirement for dentin ferrule and supracrestal tissue attachment (Jepsen et al., 2018) and communicate healing intervals before definitive impressions.',
        },
      },
      {
        id: 'perio-sg-equipment',
        domain: 'equipmentPreparation',
        title: { fa: 'آماده‌سازی اتاق عمل، کاست میکروجراحی و جریان سرم استریل', en: 'Operatory Preparation, Microsurgical Cassette & Sterile Saline Setup' },
        body: {
          fa: 'میز جراحی با پوشش استریل چیده شده و کاست‌های اتوکلاوشده تنها پس از تایید اندیکاتور شیمیایی داخلی و خارجی با روش غیرتماسی باز می‌شوند. سینی شامل دسته بیستوری با تیغ ظریف (#15c)، الواتورهای پریوستئال ظریف، کورت‌های جراحی پریو، چیزل یا فایل استخوان، پروب مدرج UNC-15، سوزن‌گیر کاستروویخو و قیچی ظریف است. هندپیس جراحی موتور باید منحصراً به ست انتقال استریل و سرم نرمال سالین استریل متصل شود (CDC 2003) تا آب خطوط غیر استریل یونیت وارد زخم استخوانی نشود؛ همزمان سرساکشن جراحی ظریف (Frazier) روی شلنگ استریل نصب می‌شود.',
          en: 'The surgical instrument table is draped aseptically and autoclaved cassettes are opened without touch contamination only after verifying passed internal/external chemical indicators. Standard staging includes a scalpel handle with fine blade (#15c), delicate periosteal elevators, surgical curettes, bone chisels/files, a calibrated UNC-15 probe, Castroviejo needle holder, and micro-scissors. Per CDC (2003/2016), surgical motors must connect exclusively to sterile normal saline or sterile water via dedicated sterile tubing bypassing DUWLs, paired with a sterile fine surgical suction tip (Frazier).',
        },
      },
      {
        id: 'perio-sg-procedure',
        domain: 'procedureOrWorkflow',
        title: { fa: 'توالی ایمنی پیش‌جراحی، تایم‌اوت و مفاهیم چسبندگی سوپراکرستال', en: 'Perioperative Workflow, Time-Out & Supracrestal Attachment Concepts' },
        body: {
          fa: 'پیش از تزریق بی‌حسی، دهانشویه ضدعفونی‌کننده و پوشش استریل بیمار مطابق پروتکل کلینیک انجام شده و «تایم‌اوت» جراحی برای تایید هویت بیمار، ربع/دندان هدف و هماهنگی طرح درمان اجرا می‌شود. طی آماده‌سازی حین عمل، پروب UNC-15 جهت ارزیابی ابعاد «چسبندگی بافتی سوپراکرستال» (که طبق اجماع ۲۰۱۷/۲۰۱۸ جایگزین اصطلاح سنتی «عرض بیولوژیک» شده و شامل اپیتلیوم اتصالی و اتصال همبندی سوپراکرستال است؛ Jepsen و همکاران، ۲۰۱۸) در دسترس جراح قرار می‌گیرد. همچنین انتخاب نخ بخیه، نوع سوزن و استفاده یا عدم استفاده از پانسمان جراحی تابع تصمیم جراح، پروتکل کلینیک و دستورالعمل IFU تولیدکننده بوده و نسخه ثابتی برای همه بیماران تجویز نمی‌شود.',
          en: 'Before anesthesia, execute pre-surgical antiseptic oral rinsing and sterile draping per clinic protocol, followed by a formal surgical time-out confirming patient identity, exact target sites, and agreed plan. During the procedure, keep a calibrated UNC-15 probe on the tray so the supervising surgeon can measure supracrestal tissue attachment allowance (the 2017/2018 consensus term replacing "biologic width," denoting the junctional epithelium plus supracrestal connective tissue attachment; Jepsen et al., 2018). Choice of suture material/gauge, needle geometry, and whether to place a periodontal dressing rests with the surgeon according to flap mechanics, local clinic protocols, and product IFUs rather than a single universal prescription.',
        },
      },
      {
        id: 'perio-sg-qc',
        domain: 'qualityControl',
        title: { fa: 'کنترل کیفیت حین و پایان آماده‌سازی جراحی', en: 'Quality Control & End-of-Procedure Accountability' },
        body: {
          fa: 'در پایان مرحله آماده‌سازی و حمایت جراحی، موارد زیر کنترل می‌شود: حفظ زنجیره آسپسی در کل زمان عمل، جریان بدون وقفه سالین استریل مستقل از DUWL، تطابق شمارش نهایی تیغ‌های بیستوری، سوزن‌ها و گازهای استریل پیش از بستن و پایان عمل، بررسی هموستاز پایدار در لبه فلپ یا پانسمان، و تحویل مکتوب دستورالعمل‌های پس از جراحی، نوبت کشیدن بخیه و هماهنگی زمان بازبینی پروتزی.',
          en: 'Perioperative quality control verifies unbroken surgical asepsis throughout, uninterrupted sterile saline delivery independent of DUWLs, exact final reconciliation of scalpel blades, suture needles, and surgical gauze prior to closure, confirmed initial hemostasis before dismissal, and clear written post-operative instructions specifying suture-removal timing and restorative re-evaluation dates.',
        },
      },
      {
        id: 'perio-sg-errors',
        domain: 'commonErrors',
        title: { fa: 'خطاهای رایج در آماده‌سازی و هماهنگی جراحی پریودنتال', en: 'Common Preparation & Interdisciplinary Errors' },
        body: {
          fa: 'شایع‌ترین اشتباهات شامل ارجاع یا پذیرش بیمار برای جراحی در حالی که هنوز پلاک و خونریزی فاز I کنترل نشده است، کاربرد نام دقیق نشده یا منسوخ مفاهیم («عرض بیولوژیک» بدون توضیح اصطلاح معاصر «چسبندگی بافتی سوپراکرستال»)، قالب‌گیری سریع روکش بلافاصله پس از افزایش طول تاج پیش از بلوغ و تثبیت بافت نرم، استفاده از ساکشن پرحجم مستقیم روی فلپ ظریف، و به‌کارگیری آب یونیت به جای سرم استریل روی استخوان اکسپوزشده است.',
          en: 'Frequent errors include proceeding to surgery with unresolved Phase I plaque/bleeding, using outdated terminology without recognizing "supracrestal tissue attachment," rushing final prosthodontic impressions immediately after crown lengthening before gingival margin stabilization, dragging standard HVE tips directly across delicate flaps, and irrigating exposed bone with non-sterile DUWL water.',
        },
      },
      {
        id: 'perio-sg-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: 'رفع اشکال بالینی پیش و حین جراحی', en: 'Troubleshooting Pre-Surgical & Intraoperative Readiness Issues' },
        body: {
          fa: 'چنانچه در روز عمل معاینه اولیه نشان دهد التهاب حاد، خونریزی شدید لبه لثه یا فشار/قند خون خارج از محدوده ایمن وجود دارد، ایمن‌ترین اقدام تعویق جراحی الکتیو و اصلاح شرایط در فاز I یا مشاوره پزشکی است. در صورت نقص استریلیزاسیون کاست یا اختلال در لوله سرم استریل، کاست یا ست جدید استریل جایگزین می‌شود و هرگز از ابزار یا خط آب نامطمئن استفاده نمی‌گردد. خونریزی غیرمنتظره موضع با گاز مرطوب سالین، فشار کنترل‌شده و هموستاتیک‌های موضعی تاییدشده تحت نظر جراح مدیریت می‌شود.',
          en: 'If day-of-surgery assessment uncovers unexpected acute inflammation, heavy bleeding, or out-of-range vitals/glycemia, defer elective surgery to complete Phase I hygiene or medical clearance. If cassette indicators fail or sterile saline tubing is breached, immediately replace with a verified sterile pack rather than compromising asepsis. Unexpected localized intraoperative oozing is addressed with firm moist saline gauze compression, approved topical hemostatic agents, and direct surgical oversight.',
        },
      },
      {
        id: 'perio-sg-safety',
        domain: 'safetyConsiderations',
        title: { fa: 'ملاحظات ایمنی: CDC 2003، ممنوعیت توربین هوا و علائم هشدار پس از عمل', en: 'Safety Considerations: CDC Sterile Water, Air-Turbine Ban & Post-Op Red Flags' },
        body: {
          fa: 'مطابق دستورالعمل CDC (۲۰۰۳ و ۲۰۱۶)، هر مداخله جراحی دهان با اکسپوز استخوان یا فضاهای استریل نیازمند سرم سالین استریل یا آب استریل از طریق سیستم انتقال استریل مجزا از خطوط آب یونیت است. به علاوه، هندپیس‌های توربین هوایی که هوا را به داخل میدان می‌دمند نباید در زیر فلپ‌های موکوپریوستئال به کار روند، زیرا ورود هوای پرفشار به صفحات بافتی خطر آمفیزم زیرجلدی و مدیاستینال را ایجاد می‌کند (McKenzie و Rosenberg، ۲۰۰۹). همچنین بیمار باید پیش از ترخیص نسبت به علائم هشدار پس از عمل (خونریزی فعال مداوم، تورم پیشرونده کف دهان یا گردن، مشکل تنفسی/بلعی، تب یا کریپتاسیون پوستی) آگاه شده و شماره تماس اضطراری کلینیک را دریافت کند.',
          en: 'Per CDC guidelines (2003, 2016), any oral surgical procedure exposing bone or normally sterile tissues requires sterile saline or sterile water delivered via dedicated sterile devices bypassing dental unit waterlines. In addition, air-driven high-speed turbines with forward air exhaust must never be operated beneath open mucoperiosteal flaps because pressurized air can dissect tissue planes, causing subcutaneous and potentially mediastinal emphysema (McKenzie & Rosenberg, 2009). Prior to discharge, equip the patient with written post-op red flags (persistent uncontrolled bleeding, progressive floor-of-mouth/neck swelling, airway/swallowing difficulty, fever, or subcutaneous crepitus) and urgent contact pathways.',
        },
      },
      {
        id: 'perio-sg-documentation',
        domain: 'documentation',
        title: { fa: 'مستندسازی کامل پرونده جراحی', en: 'Perioperative Clinical Documentation' },
        body: {
          fa: 'پرونده جراحی باید شامل گزارش ارزیابی مجدد فاز I، علائم حیاتی روز جراحی و بررسی ضدانعقاد/AHA، فرم امضاشده رضایت آگاهانه، چک‌لیست تایم‌اوت، شماره لات و تاییدیه اندیکاتور استریلیزاسیون کاست‌ها و مواد هموستاتیک/بخیه، ثبت سالین استریل مستقل از DUWL، شمارش نهایی ابزارهای تیز و گازها، و کپی دستورالعمل کتبی مراقبت‌های پس از عمل و نوبت پیگیری باشد.',
          en: 'The surgical record must capture Phase I re-evaluation clearance, day-of-surgery vitals and antithrombotic/IE review, signed informed consent, surgical time-out verification, sterilization indicator and material/suture lot records, confirmation of dedicated sterile saline irrigation, final sharps/gauze accountability, and documentation of written post-op instructions and follow-up scheduling.',
        },
      },
    ],
    checklistSections: [
      {
        id: 'perio-sg-chk-1',
        title: { fa: 'بخش ۱: تایید فاز I، آمادگی پزشکی و هماهنگی پروتزی', en: 'Section 1: Phase I Clearance, Medical Review & Prosthodontic Alignment' },
        items: [
          {
            id: 'perio-sg-c1-1',
            text: {
              fa: 'تایید تکمیل فاز I (بهداشت و کاهش التهاب در ارزیابی مجدد)، مشاوره ترک دخانیات و امضای رضایت آگاهانه جراحی زیر نظر درمانگر',
              en: 'Verify Phase I completion (plaque and inflammation resolved at re-evaluation), smoking counseling, and signed surgical informed consent',
            },
            sourceRef: 'efp-s3-perio-2020',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c1-2',
            text: {
              fa: 'ثبت علائم حیاتی روز عمل، بررسی کنترل دیابت، داروهای ضدانعقاد (ADA 2022) و غربالگری اندیکاسیون پروفیلاکسی AHA 2021',
              en: 'Record day-of-surgery vitals and confirm glycemic status, antithrombotic plan (ADA 2022), and AHA (2021) prophylaxis criteria',
            },
            sourceRef: 'ada-antithrombotics',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c1-3',
            text: {
              fa: 'تطبیق طرح افزایش طول تاج/جراحی با نیاز هم‌زمان فرول پروتزی و ابعاد چسبندگی بافتی سوپراکرستال (Supracrestal tissue attachment)',
              en: 'Confirm surgical plan integrates concurrent dentin ferrule and supracrestal tissue attachment space for planned restorations',
            },
            sourceRef: 'jepsen-2018-supracrestal',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-sg-chk-2',
        title: { fa: 'بخش ۲: چیدمان آسپتیک، کاست میکروجراحی و سرم استریل', en: 'Section 2: Aseptic Staging, Microsurgical Tray & Sterile Saline' },
        items: [
          {
            id: 'perio-sg-c2-1',
            text: {
              fa: 'پوشش استریل میز، بازکردن غیرتماسی کاست میکروجراحی پس از کنترل اندیکاتور اتوکلاو و بررسی سلامت تیغ #15c و ابزارهای ظریف',
              en: 'Drape surgical tray aseptically, verify passed autoclave indicators on microsurgical cassettes, and check #15c blade and delicate instruments',
            },
            sourceRef: 'cdc-infection',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c2-2',
            text: {
              fa: 'اتصال انحصاری موتور جراحی به سرم نرمال سالین استریل با ست لوله مجزا از آب یونیت (CDC 2003) و خارج کردن توربین بادی از میز جراحی',
              en: 'Connect surgical motor exclusively to sterile normal saline via dedicated sterile tubing bypassing DUWLs (CDC 2003) and keep air-exhaust turbines off the surgical tray',
            },
            sourceRef: 'cdc-2003',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c2-3',
            text: {
              fa: 'استقرار پروب UNC-15 استریل، ساکشن جراحی ظریف (Frazier)، گاز استریل، هموستاتیک موضعی و نخ بخیه/پانسمان مطابق پروتکل و IFU',
              en: 'Stage sterile UNC-15 probe, fine Frazier suction, sterile gauze, local hemostatics, and protocol/IFU-selected sutures and dressing if indicated',
            },
            instrumentRef: 'inst-unc15',
            sourceRef: 'manufacturer-ifu-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-sg-chk-3',
        title: { fa: 'بخش ۳: تایم‌اوت، ضدعفونی و کنترل‌های حین آماده‌سازی', en: 'Section 3: Surgical Time-Out, Prep & Intraoperative Safety Controls' },
        items: [
          {
            id: 'perio-sg-c3-1',
            text: {
              fa: 'اجرای تایم‌اوت جراحی (هویت بیمار، ناحیه/دندان‌های هدف، موافقت‌نامه) و آماده‌سازی دهانی و دریپینگ استریل طبق پروتکل کلینیک',
              en: 'Execute surgical time-out (patient, exact target site, procedure) and perform pre-op antiseptic rinse and sterile draping per clinic protocol',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c3-2',
            text: {
              fa: 'حفظ جریان سالین استریل حین هرگونه تماس با استخوان و مراقبت از لبه فلپ با ساکشن ظریف غیرتروماتیک و پرهیز از دمیدن هوا به زیر فلپ',
              en: 'Maintain continuous sterile saline during any bone exposure, protect flap edges with atraumatic suction, and strictly avoid pressurized air beneath flaps',
            },
            sourceRef: 'mckenzie-2009-emphysema',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c3-3',
            text: {
              fa: 'دسترسی آسان به پروب UNC-15 برای اندازه‌گیری حاشیه سوپراکرستال و ابزارهای بخیه/پانسمان زیر نظر جراح مسئول',
              en: 'Keep UNC-15 probe accessible for supracrestal clearance measurement alongside suture/dressing materials under supervising surgeon direction',
            },
            instrumentRef: 'inst-periotome',
            sourceRef: 'jepsen-2018-supracrestal',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
      {
        id: 'perio-sg-chk-4',
        title: { fa: 'بخش ۴: شمارش نهایی، علائم هشدار و مستندسازی', en: 'Section 4: Final Accountability, Red-Flag Briefing & Documentation' },
        items: [
          {
            id: 'perio-sg-c4-1',
            text: {
              fa: 'شمارش کامل تیغ‌های بیستوری، سوزن‌ها و گازهای مصرفی پیش از اتمام کار و تایید هموستاز پایدار پیش از ترخیص بیمار',
              en: 'Complete final accountability count of blades, needles, and gauze prior to closure and verify stable hemostasis before patient dismissal',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c4-2',
            text: {
              fa: 'تحویل دستورالعمل کتبی مراقبت پس از جراحی شامل علائم هشدار اورژانسی (خونریزی کنترل‌نشده، تورم گردن/کف دهان، تنگی نفس، تب، کریپتاسیون) و تاریخ کشیدن بخیه',
              en: 'Provide written post-op instructions detailing emergency red flags (uncontrolled bleeding, neck/floor-of-mouth swelling, dyspnea, fever, crepitus) and suture-removal date',
            },
            sourceRef: 'little-falace',
            verificationStatus: 'needs-clinical-review',
            critical: true,
          },
          {
            id: 'perio-sg-c4-3',
            text: {
              fa: 'ثبت کامل پرونده جراحی شامل اندیکاتورهای استریل، شماره سری بخیه/هموستاتیک، زمان انتظار قالب‌گیری پروتز و تاییدیه مرجع آموزشی بودن راهنما',
              en: 'Complete perioperative documentation including sterilization indicators, suture/material lot details, prosthodontic maturation interval, and educational oversight record',
            },
            sourceRef: 'local-clinic-protocol-unverified',
            verificationStatus: 'needs-clinical-review',
          },
        ],
      },
    ],
    sourceIds: [
      'jepsen-2018-supracrestal',
      'efp-s3-perio-2020',
      'cdc-2003',
      'cdc-infection',
      'ada-antithrombotics',
      'aha-2021-ie',
      'mckenzie-2009-emphysema',
      'carranza-perio',
      'little-falace',
      'manufacturer-ifu-unverified',
      'local-clinic-protocol-unverified',
    ],
    tags: ['periodontal surgery', 'supracrestal', '15c', 'prep', 'جراحی لثه'],
  }),
];
