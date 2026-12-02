import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const INFECTION_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'inf-sterilization-monitoring-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-sterilization-monitoring',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'پایش مکانیکی، شیمیایی و بیولوژیک استریلیزاسیون',
      en: 'Sterilization Monitoring (Mechanical, Chemical & Spore Tests)',
    },
    englishTerminology: 'Spore Testing & Chemical Indicators',
    description: {
      fa: 'سیستم سه‌لایه تضمین کیفیت استریلیزاسیون طبق استاندارد CDC: پایش مکانیکی در هر سیکل، پایش شیمیایی داخلی و خارجی در هر بسته، تست هفتگی اسپور بیولوژیک (و در هر لود ایمپلنت) به همراه پروتکل قرنطینه و بازفراخوان در تست اسپور مثبت.',
      en: 'Three-tier CDC sterilization assurance system: cycle-level mechanical verification, pack-level internal/external chemical indicators, weekly + every-implant biological spore testing, and positive-spore quarantine/recall protocol.',
    },
    summary: {
      fa: 'تغییر رنگ نوار خارجی پوچ فقط نشان‌دهنده تماس با حرارت است نه استریل شدن واقعی؛ اثبات قطعی نابودی اسپورهای مقاوم تنها با ترکیب پایش مکانیکی، اندیکاتور داخلی و تست بیولوژیک اسپور انجام می‌شود.',
      en: 'External tape change only confirms heat exposure—true sterilization assurance combines mechanical cycle verification, internal chemical indicators, and weekly biological spore tests.',
    },
    purpose: {
      fa: 'تایید عینی نابودی کامل میکروارگانیسم‌ها و اسپورهای باکتریایی مقاوم در هر چرخه اتوکلاو.',
      en: 'Provide objective verification that sterilization cycles successfully destroy resistant bacterial spores.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'تایید عملکرد روزانه و هفتگی تمام اتوکلاوهای کلینیک و پایش الزامی تمام لودهای حاوی ایمپلنت یا قطعات کاشتنی', en: 'Routine cycle and weekly QA monitoring of all dental sterilizers plus mandatory spore testing of every implantable load' },
    ],
    contraindications: [
      { fa: 'رهاسازی بسته‌های ایمپلنت پیش از مشاهده نتیجه منفی تست بیولوژیک اسپور (مگر در شرایط اضطراری مستندسازی‌شده با اندیکاتور داخلی کلاس ۵)', en: 'Releasing implantable items clinically prior to spore readout unless documented emergency quarantine rules with Type 5 integrator apply' },
    ],
    requiredInstruments: [
      { fa: 'انکوباتور کالیبره‌شده مخصوص ویال تست اسپور بیولوژیک', en: 'Calibrated biological indicator (spore test) incubator' },
    ],
    materials: [
      { fa: 'تست اسپور بیولوژیک Geobacillus stearothermophilus (اتوکلاو بخار) همراه ویال کنترل مثبت هم‌لات', en: 'Biological spore test ampoules (Geobacillus stearothermophilus) + matched-lot positive control vial' },
      { fa: 'تست روزانه هوازدایی Bowie-Dick (برای اتوکلاوهای وکیوم کلاس B طبق IFU)', en: 'Daily Bowie-Dick air-removal test pack (for prevacuum autoclaves per IFU)' },
      { fa: 'اندیکاتورهای شیمیایی خارجی و داخلی (ترجیحاً کلاس ۵ Integrator برای ایمپلنت/جراحی)', en: 'External & internal chemical indicators (Type 5 integrators for surgical/implant loads)' },
    ],
    equipmentPreparation: [
      { fa: 'بررسی رسیدن دمای انکوباتور به محدوده استاندارد توصیه‌شده سازنده پیش از شکستن ویال اسپور', en: 'Confirm biological indicator incubator reaches manufacturer target temperature before activating spore vials' },
    ],
    contentSections: [
      {
        id: 'inf-mon-sec-overview',
        domain: 'overview',
        title: { fa: '۱. سه ستون تضمین کیفیت استریلیزاسیون (CDC)', en: '1. Three Pillars of Sterilization Monitoring (CDC)' },
        body: {
          fa: 'بر اساس راهنمای CDC، هیچ‌یک از روش‌های پایش به تنهایی کافی نیست؛ اعتماد بالینی نیازمند هم‌زمانی پایش مکانیکی (هر سیکل)، پایش شیمیایی داخلی/خارجی (هر بسته) و پایش بیولوژیک با اسپور زنده (حداقل هفتگی و در هر لود ایمپلنت) است.',
          en: 'Per CDC guidelines, reliable sterilization assurance integrates mechanical cycle verification (every cycle), internal/external chemical indicators (every package), and live bacterial spore testing (at least weekly and with every implantable load).',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-mon-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد در تمام اتوکلاوها، پس از تعمیر و لودهای ایمپلنت', en: '2. Routine Weekly Schedules, Post-Repair & Implant Loads' },
        body: {
          fa: 'تست اسپور نه تنها به‌طور هفتگی بلکه پس از هرگونه تعمیر اتوکلاو، تعویض واشر، جابه‌جایی دستگاه و همراه تمام لودهای حاوی ایمپلنت یا قطعات کاشتنی اجباری است.',
          en: 'Perform biological spore testing weekly, after any sterilizer repair/relocation, during staff retraining, and in every single load containing implantable devices.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-mon-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت نوار خارجی و ممنوعیت استفاده از اتوکلاو با اسپور مثبت', en: '3. Limitations of External Tape & Positive-Spore Prohibition' },
        body: {
          fa: 'تغییر رنگ چسب اتوکلاو فقط نشانگر رسیدن حرارت سطحی است و شکست وکیوم، نفوذناپذیری بخار یا کوتاهی زمان سیکل را نشان نمی‌دهد. استفاده از اتوکلاوی که تست اسپور مثبت داده است تا تایید تست‌های منفی متوالی اکیداً ممنوع است.',
          en: 'External indicator tape merely shows heat exposure—it cannot detect trapped air pockets or inadequate hold time. Operating a sterilizer after a positive spore test before verified remediation is strictly prohibited.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-mon-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. انکوباتور داخلی کلینیک در برابر آزمایشگاه پستی تاییدشده', en: '4. In-Office Incubators vs. Third-Party Mail-In Spore Monitoring' },
        body: {
          fa: 'کلینیک می‌تواند از سیستم انکوباتور سریع داخلی (مطابق زمان قرائت IFU) یا نوارهای اسپور ارسالی به آزمایشگاه مرجع استفاده کند؛ در انکوباسیون داخلی کالیبراسیون حرارتی انکوباتور حیاتی است.',
          en: 'Clinics may utilize validated rapid in-office biological incubators or certified mail-in spore-strip laboratories; verify incubator cavity temperature stability before every test run.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'inf-mon-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. انتخاب گونه اسپور متناسب با روش استریل و کنترل مثبت', en: '5. Matching Spore Species & Same-Lot Positive Control Vials' },
        body: {
          fa: 'برای اتوکلاوهای بخار همیشه از اسپور Geobacillus stearothermophilus استفاده شود (Bacillus atrophaeus مخصوص حرارت خشک است). در هر نوبت تست باید یک ویال استریل‌نشده هم‌لات به عنوان کنترل مثبت انکوبه شود.',
          en: 'Steam sterilizers require Geobacillus stearothermophilus spores (whereas dry heat/EO uses Bacillus atrophaeus); always incubate one unprocessed same-lot positive control vial concurrently.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-mon-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. تست روزانه هوازدایی Bowie-Dick برای اتوکلاوهای وکیوم', en: '6. Daily Bowie-Dick Air-Removal Test (Class-B Autoclaves)' },
        body: {
          fa: 'در اتوکلاوهای دارای پیش‌خلاء (کلاس B)، اجرای تست Bowie-Dick پیش از اولین لود روزانه (در محفظه خالی طبق IFU دستگاه) نشت خلاء یا هوای باقی‌مانده را پیش از پردازش ابزارها کشف می‌کند.',
          en: 'On prevacuum Class-B sterilizers, run a daily Bowie-Dick test in an empty warm chamber per IFU to detect vacuum leaks or inadequate air removal before clinical loads.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-mon-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. قرارگیری پک آزمون در سخت‌ترین نقطه لود و پروتکل اسپور مثبت', en: '7. Challenging-Placement Spore Testing & Positive-Spore Quarantine' },
        body: {
          fa: 'ویال اسپور داخل یک پک/کست در سخت‌ترین نقطه ورود بخار (معمولاً کف جلو کنار تخلیه یا مرکز لود عادی) قرار داده می‌شود. در صورت مثبت شدن اسپور (رشد باکتری): ۱) قرنطینه فوری دستگاه، ۲) فراخوان و استریل مجدد کلیه بسته‌ها تا آخرین تست اسپور منفی، ۳) بررسی خطای بارگذاری یا تعمیر فنی و تایید با تست‌های اسپور منفی متوالی (۳ لود خالی یا طبق نظر سرویس فنی).',
          en: 'Place biological indicator inside a representative pack at the chamber cold spot (typically over the drain). Upon any positive spore test: 1) remove sterilizer from service immediately, 2) recall/reprocess all packs back to the last negative test, 3) correct operator error or repair unit and pass consecutive negative repeat spore tests before resuming use.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-mon-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. تفسیر همزمان کنترل مثبت و ویال تست‌شده', en: '8. Interpreting Test vs. Unprocessed Control Vials' },
        body: {
          fa: 'آزمون تنها زمانی «قبول» است که ویال کنترل مثبت رشد کند (زنده بودن اسپورها تایید شود) و ویال اتوکلاوشده منفی بماند و تمام اندیکاتورهای شیمیایی پاس شوند.',
          en: 'A valid pass requires visible positive growth in the control vial (confirming viable spores), zero growth in the processed test vial, and passing chemical/mechanical readouts.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-mon-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول در تست اسپور و اندیکاتورها', en: '9. Common Sterilization Monitoring Mistakes' },
        body: {
          fa: 'اجرای تست اسپور در دستگاه خالی (باید داخل پک آزمایشی در لود کامل یا طبق IFU قرار گیرد)، فراموش کردن ویال کنترل مثبت، یا رهاسازی ایمپلنت با تکیه صرف بر تغییر رنگ نوار خارجی.',
          en: 'Running spore vials bare inside an empty chamber rather than inside a challenge pack, omitting the positive control vial, or releasing implants before biological readout.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-mon-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. عیب‌یابی شکست کنترل مثبت یا ناموفق شدن Bowie-Dick', en: '10. Resolving Failed Positive Controls or Bowie-Dick Alerts' },
        body: {
          fa: 'اگر ویال کنترل مثبت تغییر رنگ نداد (رشد نکرد)، کل سری ویال‌ها نامعتبر یا منقضی هستند و تست باید با لات معتبر جدید تکرار شود. شکست Bowie-Dick مستلزم توقف فوری استفاده و بررسی نشت واشر یا پمپ وکیوم است.',
          en: 'If the unprocessed control fails to grow, invalidate the lot (likely expired or heat-damaged) and repeat with a fresh lot. A failed Bowie-Dick pack requires halting clinical loads until vacuum leaks/gaskets are serviced.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-mon-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. مدیریت ایزولاسیون ویال‌های زنده اسپور و بسته‌های ایمپلنت', en: '11. Quarantining Implants & Safe Disposal of Live Controls' },
        body: {
          fa: 'بسته‌های ایمپلنت تا آماده شدن نتیجه منفی تست بیولوژیک در قرنطینه نگه داشته می‌شوند. ویال‌های کنترل مثبت پس از قرائت دارای باکتری زنده غیربیماری‌زا هستند و باید پیش از دفع طبق دستورالعمل سازنده اتوکلاو شوند.',
          en: 'Quarantine all implantable loads until negative biological results post; autoclave used positive-control vials before disposal per IFU.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-mon-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. بایگانی نتایج تست بیولوژیک، شیمیایی و قرنطینه', en: '12. Archiving Weekly Spore Results & Recall Audits' },
        body: {
          fa: 'ثبت تاریخ، شماره دستگاه، شماره سری ساخت ویال اسپور، زمان انکوباسیون، نتیجه تست/کنترل مثبت و اقدامات انجام‌شده در صورت نتیجه مثبت یا تعمیرات فنی در دفتر کلینیک.',
          en: 'Archive test date, unit ID, spore lot number, incubation readout, control/test pass status, and any quarantine/recall corrective actions per statutory retention rules.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-mon-p1',
        text: { fa: 'بررسی تاریخ انقضا و گونه اسپور (Geobacillus stearothermophilus برای بخار) و آماده‌سازی ویال کنترل مثبت هم‌لات', en: 'Verify spore expiration, species match (Geobacillus stearothermophilus for steam), and same-lot positive control vial' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-mon-s1',
        text: { fa: 'بررسی پارامترهای مکانیکی هر سیکل و تغییر رنگ اندیکاتور داخلی و خارجی هر بسته پیش از مصرف کنار یونیت', en: 'Verify mechanical printout every cycle and external + internal chemical indicators before chairside use' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-mon-s2',
        text: { fa: 'قرار دادن تست اسپور بیولوژیک در سخت‌ترین نقطه محفظه حداقل هفتگی و در تمام لودهای حاوی ایمپلنت', en: 'Place biological spore pack in most challenging chamber zone at least weekly and with every implant load' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-mon-s3',
        text: { fa: 'انکوباسیون ویال تست همراه کنترل مثبت هم‌لات طبق IFU؛ و قرنطینه فوری اتوکلاو و فراخوان لودها در صورت مثبت شدن اسپور', en: 'Incubate test + positive control vials per IFU; immediately quarantine sterilizer and recall loads upon any positive result' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'تایید رشد در ویال کنترل مثبت، منفی ماندن ویال تست‌شده و مطابقت اندیکاتورهای کلاس ۵ در لودهای جراحی', en: 'Confirm positive control growth alongside negative test vial and passing Type 5 integrators on surgical packs' },
    ],
    troubleshooting: [
      { fa: 'عدم رشد ویال کنترل مثبت یا شکست Bowie-Dick: نامعتبر دانستن تست و تکرار با لات جدید؛ توقف دستگاه و تست وکیوم در شکست Bowie-Dick.', en: 'Failed positive control or Bowie-Dick pack: void batch and repeat with fresh lot; halt unit for vacuum inspection on Bowie-Dick failure.' },
    ],
    documentation: [
      { fa: 'ثبت تاریخ، شماره سری ساخت ویال اسپور، زمان قرائت، نتیجه ویال تست/کنترل مثبت و امضای مسئول در دفتر پایش بیولوژیک', en: 'Log test date, spore lot #, readout timestamp, test/control outcomes, and operator initials in biological QA binder' },
    ],
    safetyNotes: [
      { fa: 'تست بیولوژیک اسپور حداقل هفتگی و برای هر لود ایمپلنت الزامی است؛ در صورت مثبت شدن اسپور، استفاده از اتوکلاو تا رفع نقص و تست‌های منفی متوالی متوقف می‌شود.', en: 'Run biological spore tests at least weekly and with every implant load; quarantine unit immediately upon any positive spore result.' },
    ],
    commonMistakes: [
      { fa: 'انکوباسیون تست بدون کنترل مثبت هم‌لات یا بسنده کردن به تغییر رنگ نوار خارجی پوچ.', en: 'Incubating spore tests without a same-lot control vial or relying solely on external indicator tape.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['spore test', 'bowie-dick', 'monitoring', 'پایش استریل'],
  }),

  buildGuide({
    id: 'inf-autoclave-docs-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-autoclave-docs',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'ثبت و مستندسازی سیکل‌های اتوکلاو و ردیابی لود',
      en: 'Autoclave Documentation & Traceability Logs',
    },
    englishTerminology: 'Sterilization Logbook & Audit Trail',
    description: {
      fa: 'سیستم ثبت و بایگانی سوابق کنترل کیفی اتوکلاو شامل شماره‌گذاری متوالی لود، بایگانی پرینت‌های حرارتی یا فایل دیجیتال USB، نتایج تست Bowie-Dick و اسپور هفتگی، و اتصال شماره لود به پرونده بیماران جراحی و ایمپلنت.',
      en: 'Sterilization quality-assurance documentation system covering sequential load numbering, thermal/USB cycle archiving, Bowie-Dick and weekly spore logs, and patient-chart load traceability.',
    },
    summary: {
      fa: 'هدف از ثبت دقیق هر لود اتوکلاو، ایجاد زنجیره ردیابی کامل (Audit trail) برای فراخوان سریع ابزارهای مشکوک در صورت خطای دستگاه و اثبات انطباق قانونی کلینیک است.',
      en: 'Sequential load logging connects physical instrument packs to verified cycle readouts and biological spore results, enabling rapid patient-level recall if a sterilizer ever fails.',
    },
    purpose: {
      fa: 'امکان ردیابی سریع بسته‌های استفاده‌شده در صورت بروز نقص احتمالی دستگاه اتوکلاو.',
      en: 'Enable rapid recall and traceability of affected instrument loads if a sterilizer malfunction occurs.',
    },
    difficulty: 'basic',
    estimatedMinutes: 6,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'ثبت روزانه و لودبه‌لود تمامی سیکل‌های اتوکلاو کلینیک برای ایجاد زنجیره ردیابی (Audit Trail) قانونی و کنترل عفونت', en: 'Daily and per-load cycle logging across all clinic sterilizers to maintain full infection-control audit trails' },
    ],
    contraindications: [
      { fa: 'نگهداری انحصاری کاغذ پرینت حرارتی بدون ثبت دستی یا اسکن دیجیتال، که طی چند ماه محو و ناخوانا می‌شود', en: 'Relying solely on thermal paper strips without transcription or digital scan backup due to fading' },
    ],
    requiredInstruments: [
      { fa: 'پرینتر حرارتی یا حافظه USB ثبت دیجیتال داده‌های اتوکلاو', en: 'Autoclave thermal printout / digital USB data logger' },
    ],
    materials: [
      { fa: 'دفتر/فایل ثبت کنترل کیفی اتوکلاو، نوارهای اندیکاتور بایگانی و برچسب‌زن ردیابی لود', en: 'Sterilization QA logbook, indicator record sheets & load-tracking labels' },
    ],
    equipmentPreparation: [
      { fa: 'تطبیق ساعت، تاریخ و شماره شناسایی اتوکلاو روی پنل و آماده بودن سیستم بایگانی دفتر یا اسکنر دیجیتال', en: 'Verify autoclave internal date/time clock, unit ID, and QA logbook or digital backup system readiness' },
    ],
    contentSections: [
      {
        id: 'inf-doc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق ایجاد زنجیره ردیابی (Audit Trail) در اتاق استریل', en: '1. Rationale for Closed-Loop Sterilization Traceability' },
        body: {
          fa: 'اگر تست بیولوژیک اسپور در پایان هفته مثبت شود، تنها در صورتی می‌توان تشخیص داد کدام بیماران یا بسته‌ها در خطر بوده‌اند که هر بسته با کد دستگاه، تاریخ و شماره لود دقیقاً در دفتر و (برای جراحی/ایمپلنت) در پرونده بیمار ثبت شده باشد.',
          en: 'If a weekly spore test fails, clinics can only identify potentially affected packs and surgical patients when every pouch bears a sequential unit/load/date code cross-referenced in the QA logbook.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. شمول ثبت در تمام سیکل‌های بالینی، تست‌ها و تعمیرات', en: '2. Mandatory Scope: Every Cycle, Test & Maintenance Event' },
        body: {
          fa: 'ثبت شامل تک‌تک سیکل‌های بالینی، تست روزانه Bowie-Dick، تست هفتگی اسپور، تست لود ایمپلنت و سوابق تعویض واشر یا سرویس مهندسی دستگاه اتوکلاو است.',
          en: 'Log every clinical sterilization run, daily air-removal test, weekly spore assay, implant load, and preventative maintenance or gasket replacement.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-doc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. خطر اتکا به رول پرینت حرارتی محوشونده', en: '3. Limitations of Fading Thermal Paper Printouts' },
        body: {
          fa: 'کاغذهای پرینت حرارتی در مجاورت گرما و نور اتاق استریل طی چند ماه سفید و غیرقابل خواندن می‌شوند؛ نگهداری قانونی نیازمند ثبت دستی عدد پارامترها یا پشتیبان دیجیتال از فایل USB/اسکن است.',
          en: 'Thermal receipt rolls fade rapidly in warm sterilization rooms; defensible archiving requires transcribing key cycle metrics into a bound log or saving PDF/USB backups.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. استفاده از دیتالاگر USB، پرینتر و برچسب‌زن دولاینه', en: '4. USB Data Loggers, Printers & Dual-Sticker Labeling Guns' },
        body: {
          fa: 'برچسب‌زن‌های دولاینه با نوار قابل انتقال اجازه می‌دهند یک لایه برچسب پس از باز شدن بسته در کنار یونیت کنده شده و مستقیماً درون پرونده جراحی بیمار چسبانده شود.',
          en: 'Dual-ply indicator labelers allow clinicians opening a surgical pouch chairside to peel off the tracking sticker and affix it straight onto the patient’s surgical note.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-doc-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. اقلام اجباری دفتر کنترل کیفی اتوکلاو', en: '5. Mandatory Fields in the Sterilization QA Logbook' },
        body: {
          fa: 'تاریخ، شماره اتوکلاو، شماره لود متوالی، برنامه سیکل انتخابی، دما/فشار/زمان واقعی ثبت‌شده، وضعیت خشکی لود (Pass/Wet)، نتیجه اندیکاتورها و امضای اپراتور.',
          en: 'Date, sterilizer ID, sequential load #, selected cycle, recorded hold temp/pressure/time, dry-pack verification, chemical/biological test pass, and operator initials.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. تطابق ساعت داخلی دستگاه و رول پرینتر پیش از شیفت', en: '6. Pre-Shift Clock Sync & Printer/USB Check' },
        body: {
          fa: 'ساعت و تاریخ سیستم اتوکلاو باید با تاریخ روز منطبق باشد (به‌ویژه پس از تغییر ساعت یا قطع برق) و فضای آزاد USB یا رول کاغذ پرینتر چک شود.',
          en: 'Synchronize sterilizer date/time clocks (especially after power outages) and verify printer paper or USB logging space before running morning loads.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-doc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. جریان گام‌به‌گام ثبت قبل و بعد از پایان سیکل', en: '7. Pre-Cycle Labeling & Post-Cycle Verification Workflow' },
        body: {
          fa: 'پیش از لود: اختصاص شماره لود جدید و چسباندن لیبل روی هر بسته. پس از پایان سیکل و خنک شدن: خواندن دما/فشار/زمان پرینت یا نمایشگر، تایید خشکی ۱۰۰٪ و اندیکاتور شیمیایی، ثبت کامل در دفتر و بایگانی فایل/برگ پرینت.',
          en: 'Pre-cycle: assign sequential load # and label every pouch. Post-cycle: read printed/displayed hold metrics, verify 100% dryness and indicator pass, record in QA log, and archive digital/scanned record.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. ممیزی ماهانه تطابق دفتر، تست‌های اسپور و سوابق سرویس', en: '8. Monthly QA Audit by Infection-Control Coordinator' },
        body: {
          fa: 'مسئول کنترل عفونت کلینیک ماهیانه پیوستگی شماره لودها، ثبت تمام تست‌های هفتگی اسپور منفی و تاییدیه‌های سرویس فنی را بازبینی و امضا می‌کند.',
          en: 'Monthly coordinator review confirms uninterrupted sequential load logs, verified negative weekly spore records, and preventive maintenance files.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول بایگانی و ردیابی استریل', en: '9. Common Autoclave Documentation Errors' },
        body: {
          fa: 'ثبت نکردن لودهای تکراری پس از خطا، نوشتن علامت تیک کلی بدون ثبت شماره لود یا پارامترهای چرخه، و انتقال ندادن شماره لود ایمپلنت به پرونده بیمار.',
          en: 'Omitting aborted/reprocessed runs, logging generic checkmarks without load # or cycle parameters, and failing to transfer implant load stickers into patient charts.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-doc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. مدیریت تمام شدن کاغذ پرینتر یا خطای حافظه USB', en: '10. Handling Out-of-Paper or USB Logging Failures' },
        body: {
          fa: 'در صورت اتمام کاغذ حین سیکل، بلافاصله پارامترهای نمایشگر حافظه داخلی دستگاه را در دفتر رونویسی کرده و پیش از لود بعدی رول کاغذ یا USB سالم را جایگزین کنید.',
          en: 'If paper runs out mid-cycle, transcribe exact hold temperature, pressure, and time from unit display history immediately and reload paper/USB before the next load.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-doc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. حفاظت از خطای ردیابی در حوادث فراخوان (Recall)', en: '11. Recall Readiness & Patient Safety Protection' },
        body: {
          fa: 'برچسب‌زنی دقیق شماره لود روی هر پوچ باعث می‌شود در صورت کشف نقص فنی در یک دستگاه خاص، صرفاً بسته‌های همان دستگاه و لود به سرعت شناسایی و جمع‌آوری شوند.',
          en: 'Accurate package load labeling enables surgical precision during a recall—isolating only packs from the implicated unit and timeframe rather than halting entire inventory.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-doc-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. بایگانی اسناد طبق ضوابط ملی نگهداری سوابق کلینیک', en: '12. Statutory Retention & Surgical Chart Integration' },
        body: {
          fa: 'اتصال برچسب ردیابی شماره لود به پرونده بیماران جراحی/ایمپلنت و نگهداری آرشیو دفتر و تست‌های اسپور مطابق مدت قانونی مقرر در ضوابط بهداشتی کشور.',
          en: 'Affix sterilization load labels to implant/surgical patient charts and retain logbooks and spore records for the legally mandated regional period.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-doc-p1',
        text: { fa: 'تنظیم ساعت و تاریخ داخلی اتوکلاو پیش از شروع کار و بررسی کاغذ پرینتر یا حافظه USB', en: 'Verify sterilizer internal date/time clock and printer paper or USB storage readiness' },
        sourceRef: 'local-clinic-protocol-unverified',
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-doc-s1',
        text: { fa: 'ثبت شماره دستگاه، شماره لود متوالی، تاریخ، سیکل، دما/فشار/زمان واقعی، خشکی لود و نام اپراتور در دفتر', en: 'Log unit ID, sequential load #, date, cycle, recorded temp/pressure/hold time, dry-pack status, and operator initials' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-doc-s2',
        text: { fa: 'بایگانی نسخه اسکن/دیجیتال پرینت سیکل (جلوگیری از محوشدن چاپ حرارتی) همراه نتیجه اندیکاتور و تست اسپور', en: 'Archive digital/scanned cycle logs (preventing thermal fade) paired with chemical and spore test records' },
        sourceRef: 'local-clinic-protocol-unverified',
      },
      {
        id: 'inf-doc-s3',
        text: { fa: 'انتقال برچسب شماره لود بسته‌های جراحی و ایمپلنت به پرونده بیمار هنگام بازکردن بسته کنار یونیت', en: 'Transfer surgical/implant package load-tracking stickers into patient charts at chairside opening' },
        sourceRef: 'local-clinic-protocol-unverified',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'ممیزی ماهانه تطابق دفتر ثبت اتوکلاو، تست‌های اسپور منفی و تعمیرات دوره‌ای توسط مسئول کنترل عفونت', en: 'Monthly infection-control coordinator audit reconciling cycle logs, weekly spore tests, and maintenance records' },
    ],
    troubleshooting: [
      { fa: 'اتمام کاغذ پرینتر یا خطای USB حین سیکل: خواندن دما/فشار نگهداری از حافظه نمایشگر، ثبت دستی فوری و رفع نقص پیش از لود بعدی', en: 'Paper/USB interruption: transcribe hold parameters from sterilizer display memory immediately and restock before next run' },
    ],
    documentation: [
      { fa: 'اتصال برچسب شماره لود به پرونده جراحی/ایمپلنت بیمار و نگهداری آرشیو کنترل کیفی طبق ضوابط ملی', en: 'Attach load labels to implant/surgical charts and retain QA logs per statutory retention schedules' },
    ],
    safetyNotes: [
      { fa: 'شماره لود و تاریخ هر بسته باید دقیقاً با شماره ثبت‌شده در دفتر روزانه اتوکلاو و پرونده جراحی بیمار مطابقت داشته باشد.', en: 'Match package load numbers exactly with daily autoclave logs and surgical/implant patient charts.' },
    ],
    commonMistakes: [
      { fa: 'نگهداری صرف چاپ حرارتی که به مرور محو می‌شود یا ثبت نکردن شماره لود در پرونده جراحی.', en: 'Allowing thermal strips to fade without digital backup or omitting load IDs from surgical patient records.' },
    ],
    sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['autoclave documentation', 'logbook', 'traceability', 'ثبت اتوکلاو'],
  }),

  buildGuide({
    id: 'inf-waste-management-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-waste-management',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تفکیک و مدیریت پسماندهای پزشکی، اجسام تیز و آمالگام',
      en: 'Clinical Waste, Sharps & Amalgam Management',
    },
    englishTerminology: 'Regulated Medical Waste, Sharps & Amalgam Safety',
    description: {
      fa: 'اصول تفکیک در مبدا پسماندهای دندانپزشکی: زباله‌های عمومی، پسماندهای عفونی آغشته به خون/بزاق (Biohazard)، اجسام تیز و برنده (Safety Box با سقف سه‌چهارم ظرفیت)، و مدیریت ایمن پسماند آمالگام و جداکننده آمالگام مطابق توصیه‌های FDA و CDC.',
      en: 'Point-of-use dental waste segregation: general trash, regulated infectious waste, puncture-resistant sharps boxes (3/4 rule), and compliant amalgam separator / scrap amalgam recycling per FDA (2020) and CDC rules.',
    },
    summary: {
      fa: 'تفکیک صحیح کنار یونیت مانع بروز جراحت نیدل‌استیک پرسنل خدماتی، جلوگیری از آلودگی زیست‌محیطی جیوه/سرب (دفع غیرمجاز آمالگام در فاضلاب یا زباله‌سوز عفونی) و رعایت کامل قوانین بهداشتی می‌شود.',
      en: 'Disciplined point-of-use segregation protects support staff from sharps injuries and keeps mercury-containing amalgam scrap strictly out of drains and infectious waste incinerators.',
    },
    purpose: {
      fa: 'پیشگیری از آسیب‌های شغلی ناشی از سرسوزن، تیغ جراحی و فایل‌های شکسته و جلوگیری از آلودگی زیست‌محیطی جیوه و سرب.',
      en: 'Prevent sharps injuries among staff and eliminate mercury/lead environmental release through compliant waste routing.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'تفکیک ایمن و دفع قانونی پسماندهای عفونی، اجسام تیز، خرده‌آمالگام و زباله‌های عادی در کلیه اتاق‌های درمان کلینیک', en: 'Safe point-of-use segregation and compliant disposal of biohazard, sharps, amalgam, and general waste across all operatories' },
    ],
    contraindications: [
      { fa: 'ریختن پسماند آمالگام در فاضلاب یا کیسه‌های زباله عفونی (خطر بخار جیوه حین زباله‌سوزی)، یا باز کردن و فشرده‌سازی دستی سیفتی باکس پرشده', en: 'Flushing amalgam into drains or red biohazard incineration bags, or manually compacting/reopening sharps containers' },
    ],
    requiredInstruments: [
      { fa: 'سیفتی باکس مقاوم به سوراخ‌شدگی و ضدنشت در دسترس مستقیم یونیت', en: 'Puncture-resistant, leak-proof, labeled sharps container at point of use' },
      { fa: 'جداکننده آمالگام (Amalgam separator) در خط تخلیه ساکشن و ظرف دربسته مخصوص خرده‌آمالگام', en: 'ISO-compliant amalgam separator on vacuum line & sealed scrap amalgam container' },
    ],
    materials: [
      { fa: 'کیسه‌های کدگذاری‌شده پسماند عفونی با نشان Biohazard و کیسه‌های زباله عمومی', en: 'Color-coded biohazard bags & general non-infectious waste bags' },
      { fa: 'ظرف مجزای فویل سربی فیلم رادیوگرافی (در صورت مصرف فیلم سنتی)', en: 'Dedicated lead-foil hazardous container (if film radiography is used)' },
    ],
    equipmentPreparation: [
      { fa: 'بررسی پایداری پایه دیواری سیفتی باکس، سطح پرشدگی کمتر از سه‌چهارم و ظرفیت مخزن جداکننده آمالگام پیش از شیفت', en: 'Inspect wall-mounted sharps holder stability, <3/4 fill line, and amalgam separator cartridge service indicator' },
    ],
    contentSections: [
      {
        id: 'inf-waste-sec-overview',
        domain: 'overview',
        title: { fa: '۱. منطق تفکیک در مبدا در پسماندهای دندانپزشکی', en: '1. Point-of-Use Segregation Architecture' },
        body: {
          fa: 'دندانپزشکی چهار جریان متمایز پسماند تولید می‌کند (اجسام تیز، عفونی تنظیم‌شده، شیمیایی/فلزات سنگین شامل آمالگام و سرب، و عمومی). تفکیک بلافاصله در لحظه تولید از مخلوط شدن زباله‌های خطرناک با پسماند عادی یا زباله‌سوزی جلوگیری می‌کند.',
          en: 'Dental clinics generate four distinct waste streams—sharps, regulated infectious waste, heavy-metal/chemical waste (amalgam and lead foil), and general trash—requiring immediate point-of-use separation.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'fda-amalgam-2020'],
      },
      {
        id: 'inf-waste-sec-indications',
        domain: 'indications',
        title: { fa: '۲. تخصیص دقیق هر نوع پسماند به ظرف استاندارد خود', en: '2. Routing Specific Clinical Items to Correct Streams' },
        body: {
          fa: 'سرسوزن، تیغ جراحی، فایل اندو، فرز، ماتریکس فلزی و کارپول شیشه‌ای -> سیفتی باکس؛ گاز آغشته به خون جاری و بافت‌ها -> کیسه زرد/قرمز عفونی؛ خرده‌آمالگام و دندان کشیده‌شده حاوی آمالگام -> ظرف دربسته بازیافت آمالگام؛ کاور پلاستیکی و دستمال خشک -> زباله عادی.',
          en: 'Needles/blades/files/burs/glass cartridges -> rigid sharps box; blood-dripping gauze/tissues -> biohazard bag; amalgam scrap/amalgam-filled extracted teeth -> sealed amalgam recycling container; dry wrappers/barriers -> general trash.',
        },
        sourceIds: ['cdc-infection', 'fda-amalgam-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-waste-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت ریختن آمالگام در زباله عفونی و فاضلاب (FDA 2020)', en: '3. Prohibitions on Drain & Incinerated Biohazard Amalgam Disposal' },
        body: {
          fa: 'پسماند آمالگام (شامل دندان کشیده‌شده دارای پرکردگی آمالگام و ذرات فیلتر ساکشن) نباید داخل کیسه زباله عفونی انداخته شود زیرا در اتوکلاو/زباله‌سوز بخار جیوه آزاد می‌کند، و نباید در سینک یا فاضلاب شسته شود. استفاده از جداکننده آمالگام و بازیافت تخصصی الزامی است.',
          en: 'Scrap amalgam, trap particles, and amalgam-restored extracted teeth must never enter biohazard bags (mercury vaporization during autoclaving/incineration) or sinks/drains; capture via amalgam separators and route to licensed recyclers.',
        },
        sourceIds: ['fda-amalgam-2020', 'cdc-infection'],
      },
      {
        id: 'inf-waste-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. استاندارد سیفتی باکس، جداکننده آمالگام و پنس جابه‌جایی', en: '4. Sharps Containers, Amalgam Separators & Handling Tongs' },
        body: {
          fa: 'سیفتی باکس باید مقاوم در برابر سوراخ‌شدگی، ضدنشت، برچسب‌دار و در نقطه مصرف نصب شده باشد؛ جداکننده آمالگام روی خط ساکشن و تعویض کارتریج طبق برنامه سرویس از رهاسازی جیوه در فاضلاب شهری جلوگیری می‌کند.',
          en: 'Keep labeled, puncture-resistant sharps boxes mounted at point of use, maintain vacuum-line amalgam separators per service schedule, and use forceps/utility gloves when handling vacuum traps.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-waste-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. کیسه‌های پسماند عفونی و ظروف مهروموم‌شده بازیافت', en: '5. Regulated Biohazard Bags & Sealed Recycling Receptacles' },
        body: { fa: 'کیسه‌های مقاوم در برابر پارگی با کد رنگ مصوب محلی و نشان Biohazard، به همراه ظروف دارای برچسب ضدامالگام بدون افزودن سفیدکننده (هیپوکلریت با آمالگام واکنش می‌دهد و جیوه آزاد می‌کند!).', en: 'Use tear-resistant color-coded biohazard bags and airtight amalgam recycling containers—never soak scrap amalgam or vacuum traps in bleach/hypochlorite, which solubilizes mercury.' },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-waste-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. بازرسی روزانه ظرفیت سیفتی باکس و صافی‌های یونیت', en: '6. Daily Sharps Fill-Line & Trap Inspection' },
        body: {
          fa: 'پیش از شروع شیفت سطح پرشدگی تمام سیفتی باکس‌ها چک شود؛ هر جعبه‌ای که به خط سه‌چهارم رسیده باید قفل شده و جعبه جدید جایگزین گردد.',
          en: 'Check sharps box levels before clinic hours; permanently lock and swap out any unit reaching the three-quarter capacity line.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-waste-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی دفع ایمن کنار یونیت و نگهداری تله ساکشن', en: '7. Chairside Disposal & Vacuum Trap Service Workflow' },
        body: {
          fa: '۱) انداختن مستقیم جسم تیز توسط خود کاربر بلافاصله پس از مصرف در سیفتی باکس؛ ۲) جداسازی زباله آغشته به خون چکنده در کیسه Biohazard؛ ۳) تخلیه تله ساکشن با دستکش کار ضخیم داخل ظرف مخصوص آمالگام (بدون شستشو با وایتکس به درون فاضلاب)؛ ۴) تحویل پسماندهای تفکیک‌شده به پیمانکار مجاز.',
          en: '1) User drops sharps immediately at point of use; 2) route blood-soaked regulated waste into biohazard bags; 3) empty vacuum traps wearing utility gloves into sealed amalgam scrap containers (never flush or soak in bleach); 4) manifest streams to licensed haulers.',
        },
        sourceIds: ['cdc-infection', 'fda-amalgam-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-waste-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل کیفیت انطباق خط سه‌چهارم و پلمپ ظروف بازیافت', en: '8. Fill-Line Compliance & Waste Manifest QC' },
        body: {
          fa: 'پلمپ به موقع در خط سه‌چهارم، نبود هیچ سوزن یا فایل در کیسه‌های معمولی و نگهداری گواهی‌های بازیافت جداکننده آمالگام.',
          en: 'Audit sharps boxes for strict 3/4 lockouts, verify zero sharps in regular trash bags, and file amalgam separator recycling receipts.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-waste-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای خطرناک دفع پسماند بالینی', en: '9. Hazardous Dental Waste Disposal Mistakes' },
        body: {
          fa: 'فشردن زباله داخل سیفتی باکس پر با دست، شستشوی ساکشن حاوی خرده‌آمالگام با سفیدکننده (آزادسازی جیوه)، و انداختن کارپول شیشه‌ای یا سرسوزن در کیسه عمومی.',
          en: 'Compressing full sharps boxes by hand, flushing amalgam traps with hypochlorite bleach, and tossing glass cartridges or burs into general trash.',
        },
        sourceIds: ['cdc-infection', 'fda-amalgam-2020'],
      },
      {
        id: 'inf-waste-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع گیر کردن جسم تیز یا شکستن شیشه در کف اتاق', en: '10. Handling Protruding Sharps or Broken Glass' },
        body: {
          fa: 'در صورت گیر کردن سوزن در دهانه سیفتی باکس پر، هرگز دست نزنید؛ با پنس بلند آن را به یک سیفتی باکس خالی جدید منتقل و جعبه قبلی را قفل کنید. خرده‌شیشه یا کارپول شکسته را فقط با جاروی کوچک/پنس (نه دست) جمع‌آوری و در سیفتی باکس بیندازید.',
          en: 'Never push a protruding sharp down by hand—extract with long forceps into a fresh sharps box and lock the full container. Collect broken glass cartridges strictly with brush/dustpan or tongs.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'inf-waste-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. نکات قانونی تحویل دندان کشیده‌شده به بیمار و ایمنی کار', en: '11. Extracted Teeth Handling & Staff Safety' },
        body: {
          fa: 'دندان کشیده‌شده حاوی آمالگام برای دفع در اختیار پیمانکار مجاز بازیافت آمالگام قرار می‌گیرد یا طبق قوانین محلی و CDC پس از تمیزکاری بدون خطر عفونی برای آموزش/تحویل به بیمار مدیریت می‌شود.',
          en: 'Route extracted teeth containing amalgam strictly to amalgam recycling streams rather than infectious incineration; follow local laws and CDC cleaning guidance when handling extracted teeth.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-waste-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. بایگانی بارنامه‌های پسماند پزشکی و گواهی تعویض جداکننده آمالگام', en: '12. Archiving Medical Waste Manifests & Separator Certificates' },
        body: {
          fa: 'نگهداری منظم رسید تحویل پسماندهای عفونی/تیز، فویل سربی و گواهی سرویس و بازیافت کارتریج جداکننده آمالگام مطابق مقررات زیست‌محیطی و وزارت بهداشت.',
          en: 'Archive regulated biohazard/sharps manifests, lead-foil pickup records, and amalgam separator recycling certificates per local statutory rules.',
        },
        sourceIds: ['local-clinic-protocol-unverified', 'fda-amalgam-2020'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-waste-p1',
        text: { fa: 'بررسی ظرفیت سیفتی باکس (کمتر از سه‌چهارم)، کیسه‌های Biohazard و وضعیت جداکننده آمالگام پیش از پذیرش بیمار', en: 'Confirm sharps boxes are <3/4 full, biohazard bins lined, and amalgam separator functioning before clinic start' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-waste-s1',
        text: { fa: 'انداختن فوری سرسوزن، تیغ، فایل اندو و کارپول‌ها توسط خود کاربر در سیفتی باکس تا خط سه‌چهارم بدون فشار دست', en: 'Drop needles, blades, endo files, and cartridges immediately into sharps box up to 3/4 line without hand compaction' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-waste-s2',
        text: { fa: 'جمع‌آوری خرده‌آمالگام، صافی‌های ساکشن و دندان‌های حاوی آمالگام در ظرف دربسته بازیافت (جدا از فاضلاب و زباله‌سوز عفونی)', en: 'Route scrap amalgam, trap residue, and amalgam teeth into sealed recycling containers (never drains or infectious bags)' },
        sourceRef: 'fda-amalgam-2020',
        critical: true,
      },
      {
        id: 'inf-waste-s3',
        text: { fa: 'تفکیک پسماند عفونی تنظیم‌شده از زباله عمومی و تحویل به پیمانکار مجاز همراه ثبت بارنامه مطابق ضوابط محلی', en: 'Segregate regulated infectious waste from general trash and transfer via licensed hauler with manifest per local rules' },
        sourceRef: 'local-clinic-protocol-unverified',
      },
    ],
    qualityControl: [
      { fa: 'قفل کردن دائمی سیفتی باکس در خط سه‌چهارم ظرفیت و نگهداری سوابق تحویل پسماند عفونی و بازیافت آمالگام', en: 'Permanently lock sharps containers at 3/4 fill line and archive waste manifests and amalgam recycling records' },
    ],
    troubleshooting: [
      { fa: 'گیر کردن جسم تیز در دهانه سیفتی باکس پر: انتقال با پنس بلند به سیفتی باکس خالی و قفل کردن جعبه قبلی بدون لمس با دست', en: 'Protruding sharp in full box: transfer using long forceps into a fresh sharps box and lock full box without hand contact' },
    ],
    documentation: [
      { fa: 'نگهداری بارنامه تحویل پسماندهای عفونی، سیفتی باکس‌ها و گواهی‌های بازیافت آمالگام مطابق مقررات محلی', en: 'Archive regulated biohazard waste manifests and amalgam separator recycling certificates per local regulations' },
    ],
    safetyNotes: [
      { fa: 'سیفتی باکس را بیش از سه‌چهارم پر نکنید و هرگز پسماند یا دندان حاوی آمالگام را در فاضلاب یا زباله‌سوزی عفونی نیندازید.', en: 'Lock sharps boxes at 3/4 capacity and keep scrap amalgam/amalgam teeth strictly out of drains and incinerated infectious waste.' },
    ],
    commonMistakes: [
      { fa: 'شستشوی خط ساکشن دارای آمالگام با سفیدکننده کلره‌دار یا انداختن فایل‌های اندو و کارپول شیشه‌ای در زباله معمولی.', en: 'Flushing amalgam lines with bleach/hypochlorite or tossing endo files and broken cartridges into regular trash.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'fda-amalgam-2020', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['waste management', 'sharps', 'safety box', 'amalgam', 'پسماند پزشکی'],
  }),

  buildGuide({
    id: 'inf-waterline-guide',
    specialtyId: 'infection-control',
    subcategoryId: 'inf-waterline',
    guideType: 'infection-control',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'نگهداری و کنترل میکروبی خطوط آب یونیت (DUWL)',
      en: 'Dental Unit Waterline (DUWL) Maintenance',
    },
    englishTerminology: 'DUWL Biofilm Control & Flushing',
    description: {
      fa: 'برنامه جامع پیشگیری از تشکیل بیوفیلم باکتریایی در تیوب‌های باریک یونیت دندانپزشکی: فلاشینگ ۲۰-۳۰ ثانیه‌ای بین بیماران، تیمار مداوم یا شوک دوره‌ای (Shock) طبق دستورالعمل سازنده، پایش استاندارد میکروبی آب (<=500 CFU/mL) و تمایز قاطع بین آب یونیت و سرم استریل جراحی.',
      en: 'Comprehensive biofilm control program covering 20–30s inter-patient line flushing, continuous chemical/shock waterline treatment per IFU, <=500 CFU/mL microbial testing, and mandatory sterile surgical irrigation.',
    },
    summary: {
      fa: 'قطر بسیار باریک تیوب‌های یونیت محیطی مستعد رشد سریع بیوفیلم است؛ کنترل آن نیازمند فلاشینگ بین بیماران، استفاده از سیستم تیمار ضدبیوفیلم تاییدشده و تست منظم کلنی باکتریایی (<=500 CFU/mL) است.',
      en: 'Narrow dental unit tubing rapidly forms microbial biofilm; keeping non-surgical water <=500 CFU/mL requires continuous chemical/filtration treatment, routine testing, and 20–30s line flushing.',
    },
    purpose: {
      fa: 'کاهش بار میکروبی و بیوفیلم در خطوط آب یونیت و پیشگیری از مواجهه عفونی بیماران و پرسنل.',
      en: 'Control waterline biofilm and keep non-surgical dental procedural water within safe <=500 CFU/mL drinking-water limits.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: 'ShieldCheck',
    indications: [
      { fa: 'نگهداری روزانه و پایش میکروبی کلیه خطوط آب یونیت دندانپزشکی، اسکیلرها و پوآرهای آب/هوا در درمان‌های غیرجراحی', en: 'Daily maintenance and microbial monitoring of dental unit waterlines, scalers, and air-water syringes for non-surgical care' },
    ],
    contraindications: [
      { fa: 'استفاده از آب یونیت (حتی تصفیه‌شده با قرص DUWL) در اعمال جراحی استخوان، برش مخاط یا ایمپلنت؛ در جراحی فقط سالین/آب استریل مجاز است', en: 'Using unit waterline water during oral surgery involving bone, mucoperiosteal flaps, or implants; exclusively use sterile surgical irrigation' },
    ],
    requiredInstruments: [
      { fa: 'مخزن آب مستقل یونیت (Self-contained water bottle) با اتصالات قابل جداسازی و تمیزکاری', en: 'Self-contained dental unit water bottle system' },
      { fa: 'ست مستقل سرم شستشوی استریل برای اعمال جراحی', en: 'Independent sterile surgical irrigation delivery setup' },
    ],
    materials: [
      { fa: 'قرص‌ها، نی‌های کاتالیزوری یا محلول‌های کنترل بیوفیلم مخصوص DUWL (سازگار با قطعات یونیت طبق IFU)', en: 'DUWL continuous antimicrobial tablets/cartridges & periodic shock solution per IFU' },
      { fa: 'آب باکیفیت تمیز (مقطر/تصفیه‌شده) برای بطری و کیت تست شمارش کلنی هتروتروف آب (HPC)', en: 'Clean treated/distilled source water & heterotrophic plate count (HPC) water test kit' },
      { fa: 'سرم نرمال سالین استریل یک‌بارمصرف برای تمام جراحی‌ها', en: 'Single-use sterile normal saline for all surgical procedures' },
    ],
    equipmentPreparation: [
      { fa: 'اطمینان از سالم بودن اورینگ درب بطری مستقل یونیت و تاریخ اعتبار کارتریج نی/قرص ضدبیوفیلم پیش از شروع شیفت', en: 'Inspect water-bottle O-ring seal and expiration date of DUWL treatment straw/tablet before clinic start' },
    ],
    contentSections: [
      {
        id: 'inf-duwl-sec-overview',
        domain: 'overview',
        title: { fa: '۱. بیولوژی بیوفیلم در خطوط آب باریک یونیت (DUWL)', en: '1. Biofilm Formation Physics in Narrow Dental Waterlines' },
        body: {
          fa: 'نسبت بالای سطح به حجم در تیوب‌های باریک پلاستیکی یونیت همراه با سکون آب در شب‌ها و تعطیلات باعث چسبندگی سریع باکتری‌ها و تشکیل بیوفیلم مقاوم در جداره داخلی می‌شود؛ بدون تیمار شیمیایی و پایش، بار باکتریایی آب خروجی از استاندارد بسیار فراتر می‌رود.',
          en: 'High surface-area-to-volume ratios in narrow dental unit tubing combined with overnight stagnation rapidly cultivate resilient wall biofilm; without chemical treatment and testing, bacterial counts far exceed safe limits.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-duwl-sec-indications',
        domain: 'indications',
        title: { fa: '۲. استاندارد آب غیرجراحی در ترمیم، جرم‌گیری و اندوی روتین', en: '2. <=500 CFU/mL Standard for Non-Surgical Dental Procedures' },
        body: {
          fa: 'بر اساس استاندارد CDC، آب مورد استفاده برای شستشو و خنک‌کردن در درمان‌های غیرجراحی باید دارای کمتر از یا مساوی ۵۰۰ واحد کلنی‌ساز در میلی‌لیتر (<=500 CFU/mL) باکتری هتروتروف باشد (هم‌تراز استاندارد آب آشامیدنی ایمن).',
          en: 'Per CDC recommendations, non-surgical dental procedural water must contain <=500 colony-forming units per milliliter (CFU/mL) of heterotrophic water bacteria.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-duwl-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت مطلق آب یونیت در اعمال جراحی دهان و ایمپلنت', en: '3. Absolute Ban on DUWL Water During Oral Surgical Procedures' },
        body: {
          fa: 'آب مخزن یونیت (حتی با وجود قرص ضدعفونی یا فیلتر) هرگز استریل نیست. در هر اقدام جراحی شامل برش مخاط، کنار زدن فلپ، تراش استخوان، کشیدن جراحی یا کاشت ایمپلنت استفاده از آب یونیت ممنوع و استفاده از سرم/آب استریل با ست جراحی استریل (مثل سرنگ سرم یا ست پیزو/موتور استریل) اجباری است.',
          en: 'Dental unit water is never sterile regardless of chemical tablets. Any surgical procedure (mucoperiosteal flap, osteotomy, surgical extraction, implantology) strictly requires sterile saline or sterile water delivered through a sterile surgical bulb syringe or sterile tubing.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-duwl-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. سیستم مخزن مستقل یونیت و دستگاه فلاش یا شوک', en: '4. Independent Water Bottles & Dedicated Surgical Delivery' },
        body: {
          fa: 'مخازن مستقل بطری (Self-contained) امکان جداسازی از آب شهری، تزریق قرص‌های تیمار مداوم و اجرای پروتکل‌های دوره‌ای Shock treatment را بدون وابستگی به نوسانات شبکه شهری فراهم می‌کنند.',
          en: 'Self-contained water bottles isolate operatories from municipal fluctuations, enabling continuous antimicrobial tablet/straw dosing and controlled periodic shock treatments.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-duwl-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. انتخاب محصولات تیمار DUWL و کیت تست باکتریال آب', en: '5. Unit-Compatible DUWL Agents & HPC Testing Kits' },
        body: {
          fa: 'محلول شوک یا قرص مداوم باید به صراحت با قطعات برنجی/لاستیکی/شیرهای یونیت شما سازگار باشد تا دچار خوردگی یا نشت نشود؛ کیت تست باکتریال آب (در مطب یا آزمایشگاه) برای اثبات رعایت زیر ۵۰۰ CFU/mL ضروری است.',
          en: 'Verify chemical compatibility between DUWL tablets/shock agents and dental unit valves per both IFUs, and stock heterotrophic plate count (HPC) kits or lab mail-in vials to verify <=500 CFU/mL compliance.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'inf-duwl-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. بازرسی بطری، شستشوی دستکش‌دار بطری و فلاش صبحگاهی', en: '6. Bottle Hygiene, O-Ring Check & Morning Line Purge' },
        body: {
          fa: 'پرهیز از لمس دهانه بطری آب با دست بدون دستکش، کنترل سلامت واشر اورینگ درب بطری و فلاش خطوط آب و هوای اول صبح قبل از پذیرش اولین بیمار مطابق دفترچه یونیت.',
          en: 'Handle water bottles wearing clean gloves to avoid skin-flora seeding, inspect cap O-rings, and run morning purge protocols per unit IFU.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'inf-duwl-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. فلاشینگ ۲۰-۳۰ ثانیه‌ای بین بیماران و برنامه شوک/پایش', en: '7. 20–30s Inter-Patient Flushing, Treatment & Monitoring Workflow' },
        body: {
          fa: '۱) اجرای تیمار مداوم یا دوره‌ای (Shock) طبق دستورالعمل سازنده یونیت و ماده؛ ۲) فلاش خطوط متصل به بیمار (توربین، اسکیلر، پوآر آب/هوا) به مدت ۲۰ تا ۳۰ ثانیه پس از هر بیمار جهت تخلیه پس‌مکش احتمالی؛ ۳) تست دوره‌ای HPC و شوک فوری در صورت عبور از آستانه ۵۰۰ CFU/mL؛ ۴) استفاده انحصاری از سالین استریل در جراحی.',
          en: '1) Maintain continuous/shock DUWL treatment per unit and agent IFUs; 2) flush every patient-connected waterline (handpieces, scalers, air-water syringes) 20–30s after each patient to clear retracted fluids; 3) test HPC routinely and shock immediately if >500 CFU/mL; 4) switch to sterile surgical saline for surgery.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-duwl-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. آستانه پذیرش کیفی آب غیرجراحی (<=500 CFU/mL)', en: '8. Water Quality Acceptance Threshold (<=500 CFU/mL)' },
        body: {
          fa: 'تمام خطوط مجزای هر یونیت (سرنگ پوآر و شیلنگ هندپیس) باید در تست دوره‌ای دارای کلنی باکتریایی مساوی یا کمتر از ۵۰۰ CFU/mL باشند.',
          en: 'Both air-water syringe and handpiece waterlines on every operatory must test at <=500 CFU/mL on periodic HPC surveillance.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'inf-duwl-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول نگهداری خطوط آب یونیت', en: '9. Common DUWL Maintenance Pitfalls' },
        body: {
          fa: 'باقی ماندن آب درون بطری طی آخر هفته (بدون تخلیه و خشک‌گذاری در صورت دستور IFU)، حذف تست میکروبی به تصور کافی بودن قرص، فلاش نکردن ۲۰-۳۰ ثانیه‌ای بین بیماران، یا استفاده از آب بطری در جراحی نهفته.',
          en: 'Leaving stagnant bottles connected over weekends, assuming tablets eliminate testing need, skipping 20–30s inter-patient flushing, and irrigating surgical osteotomies from unit bottles.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-duwl-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. اقدام در صورت جواب آزمایش بالای ۵۰۰ CFU/mL یا خروج بیوفیلم', en: '10. Remediation for >500 CFU/mL Counts or Biofilm Shedding' },
        body: {
          fa: 'بلافاصله اجرای کامل چرخه Shock treatment سازگار با یونیت (مانند محلول شوک تاییدشده)، فلاش کامل با آب تمیز تا حذف باقیمانده ماده شوک، تعویض نی/کارتریج قدیمی در صورت اتمام عمر و تست مجدد پیش از تکیه عادی.',
          en: 'Immediately execute a unit-compatible shock treatment cycle per IFU, flush lines cleanly, replace expired treatment straws/filters, and retest HPC to confirm return to <=500 CFU/mL.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'inf-duwl-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. حفاظت بیماران نقص ایمنی و ایمنی شیمیایی شوک خطوط', en: '11. Immunocompromised Patient Safety & Shock Residual Flushing' },
        body: {
          fa: 'آئروسل آب آلوده به لژیونلا یا سودوموناس برای بیماران سالمند و دارای نقص ایمنی خطرناک است. پس از هر شوک شیمیایی غلیظ، حتماً خطوط به طور کامل از محلول شوک پاک شوند تا با مخاط بیمار تماس پیدا نکند.',
          en: 'Biofilm organisms (Legionella, Pseudomonas) endanger immunocompromised staff and patients; always purge concentrated shock chemicals completely per IFU before patient contact.',
        },
        sourceIds: ['cdc-infection', 'cdc-2003'],
      },
      {
        id: 'inf-duwl-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت سوابق تعویض کارتریج، شوک و تست‌های باکتریال آب', en: '12. Documenting DUWL Treatment, Shock & HPC Test Logs' },
        body: {
          fa: 'ثبت تاریخ تعویض قرص/نی DUWL، زمان‌بندی انجام Shock treatment و بایگانی برگه‌های نتیجه آزمایش میکروبی آب (HPC) هر یونیت در دفتر کنترل عفونت.',
          en: 'Maintain an operatory-by-operatory binder tracking tablet/straw replacements, shock treatments, and dated HPC microbial test reports.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'inf-duwl-p1',
        text: { fa: 'پر کردن تمیز بطری مستقل با آب باکیفیت و قرص/محلول DUWL در آغاز روز و فلاش صبحگاهی مطابق IFU', en: 'Fill self-contained water bottle cleanly with treated water per IFU and execute morning purge' },
        sourceRef: 'manufacturer-ifu-unverified',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'inf-duwl-s1',
        text: { fa: 'فلاش کردن تمام خطوط آب متصل به بیمار (توربین، آنگل، پوآر آب/هوا و جرم‌گیر اولتراسونیک) ۲۰ تا ۳۰ ثانیه پس از هر بیمار', en: 'Flush all patient-connected waterlines (handpieces, air/water syringe, ultrasonic scaler) 20–30s after every patient' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-duwl-s2',
        text: { fa: 'در کلیه جراحی‌های دهانی: بستن خط آب یونیت و شستشوی انحصاری با سرم نرمال سالین استریل از ست مجزا', en: 'For all surgical procedures, bypass unit waterlines and irrigate solely with sterile saline via sterile delivery' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
      {
        id: 'inf-duwl-s3',
        text: { fa: 'اجرای تست دوره‌ای باکتریال آب (<=500 CFU/mL) و انجام Shock treatment مطابق IFU در صورت عبور از آستانه', en: 'Perform periodic HPC testing (target <=500 CFU/mL) and run IFU-compatible shock protocol if counts exceed 500 CFU/mL' },
        sourceRef: 'cdc-infection',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'نتیجه آزمایش دوره‌ای شمارش کلنی آب (HPC) کمتر یا مساوی ۵۰۰ CFU/mL برای کلیه خطوط غیرجراحی هر یونیت', en: 'Verified periodic HPC water testing <=500 CFU/mL across non-surgical waterlines in every operatory' },
    ],
    troubleshooting: [
      { fa: 'نتیجه بالای ۵۰۰ CFU/mL یا خروج ذرات بیوفیلم: اجرای کامل پروتکل Shock سازگار با یونیت طبق IFU، شستشوی کامل و تست مجدد پیش از استفاده.', en: 'HPC >500 CFU/mL or visible shedding: run complete unit-compatible shock treatment per IFU, flush thoroughly, and retest.' },
    ],
    documentation: [
      { fa: 'ثبت تاریخ تعویض نی/قرص، شوک دوره‌ای خطوط آب و بایگانی نتایج تست میکروبی HPC هر یونیت', en: 'Log DUWL cartridge/tablet replacements, shock dates, and quarterly/routine HPC water-test reports per operatory' },
    ],
    safetyNotes: [
      { fa: 'در کلیه اعمال جراحی دهان از آب یونیت استفاده نکنید و منحصراً سرم استریل از ست مجزا به کار ببرید؛ آب غیرجراحی یونیت باید <=500 CFU/mL باشد.', en: 'Never use unit waterline water for surgery—use sterile saline via sterile delivery; keep non-surgical output <=500 CFU/mL.' },
    ],
    commonMistakes: [
      { fa: 'باقی ماندن آب در مخزن در تعطیلات یا فراموش کردن فلاشینگ ۲۰-۳۰ ثانیه‌ای توربین و پوآر بین بیماران.', en: 'Leaving water stagnant in bottles over weekends or skipping 20–30s handpiece flushing between patients.' },
    ],
    sourceIds: ['cdc-infection', 'cdc-2003', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['duwl', 'waterline', 'biofilm', 'flushing', 'خطوط آب یونیت'],
  }),
];
