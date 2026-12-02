import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const MATERIALS_GUIDES_PART3: ClinicalGuide[] = [
  buildGuide({
    id: 'materials-cementation',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-luting-cements',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'انتخاب و آماده‌سازی سمان‌های لوتینگ بر اساس نوع ترمیم', en: 'Luting Cements Selection & Bonding Matrix' },
    englishTerminology: 'Luting Agent Selection Protocol',
    summary: {
      fa: 'ماتریس تصمیم‌گیری بالینی بین RMGI، سمان رزینی سلف‌ادهزیو و سمان رزینی ادهزیو همراه آماده‌سازی سطح زیرساخت: HF+سایلن برای سرامیک شیشه‌ای در برابر پروتکل سه مرحله‌ای APC (Blatz 2003/2018) برای زیرکونیا.',
      en: 'Clinical selection matrix comparing RMGI, self-adhesive resin, and adhesive resin luting cements paired with substrate-specific conditioning: HF + silane for glass-ceramics vs. Blatz APC protocol (air abrasion + 10-MDP + resin) for zirconia.',
    },
    description: {
      fa: 'راهنمای تصمیم‌گیری برای انتخاب بین گلاس آینومر، RMGI و سمان رزینی همراه شیمی آماده‌سازی زیرکونیا، لیتیوم دی‌سیلیکات و آلیاژ فلز.',
      en: 'Decision matrix for RMGI, self-adhesive resin, and adhesive resin cements alongside intaglio surface conditioning for zirconia, lithium disilicate, and metal.',
    },
    purpose: {
      fa: 'تطبیق نوع سمان، مد پلیمریزاسیون و آماده‌سازی سطح داخلی روکش با گیر مکانیکی و زیرساخت ترمیم.',
      en: 'Align luting chemistry, curing mode, and intaglio surface priming with crown substrate and geometric retention.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: 'FlaskConical',
    indications: [
      { fa: 'سمان کردن دائمی روکش‌ها، بریج‌ها، ونیرهای پرسلنی، اینله/آنله و روکش‌های سمان‌شونده ایمپلنت', en: 'Definitive luting of crowns, FPDs, porcelain veneers, inlays/onlays, and cement-retained implant crowns' },
    ],
    contraindications: [
      { fa: 'کاربرد سمان لایت‌کیور خالص زیر روکش‌های فلزی یا زیرکونیای ضخیم اپک (پلیمریزاسیون ناکامل)، یا اچ کردن زیرکونیا با اسید HF', en: 'Using light-cure-only resin cement beneath opaque metal/PFM/thick zirconia, or attempting HF etching on zirconia' },
    ],
    requiredInstruments: [
      { fa: 'اسپاتول پلاستیکی/فلزی تمیز، اسلب/پد اختلاط یا تیپ اتومیکس، اسکیلر دستی ظریف و نخ دندان گره‌دار', en: 'Mixing pad/automix tips, fine scaler for excess cleanup & knotted floss' },
    ],
    instrumentRefs: ['inst-cord-crown', 'inst-mirror-pliers'],
    materials: [
      { fa: 'سمان RMGI (گزینه مطمئن و ساده برای روکش PFM و زیرکونیا با گیر مکانیکی کافی)', en: 'RMGI luting cement (PFM & retentive zirconia crowns)' },
      { fa: 'سمان رزینی (Light-cure برای ونیر شفاف؛ Dual-cure/سلف‌ادهزیو برای اینله، آنله و زیرکونیای کم‌گیر)', en: 'Resin cement (light-cure for veneers; dual-cure/self-adhesive for onlays & low-retention zirconia)' },
      { fa: 'پرایمر 10-MDP و پاک‌کننده غیرفسفاتی زیرکونیا یا HF + سایلن برای سرامیک شیشه‌ای', en: '10-MDP primer + non-phosphate zirconia cleaner, or HF + silane for glass-ceramics' },
    ],
    materialRefs: ['mat-rmgi', 'mat-universal-adhesive'],
    equipmentPreparation: [
      { fa: 'آماده کردن پاک‌کننده اختصاصی غیرفسفاتی زیرکونیا (پس از Try-in)، سایلن/پرایمر MDP، لایت‌کیور تست‌شده با رادیومتر (Price 2015) و نخ گره‌دار', en: 'Stage non-phosphate zirconia cleaner (post-try-in), silane/MDP primers, radiometer-checked LCU, and knotted floss' },
    ],
    contentSections: [
      {
        id: 'mat-lut-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ماتریس انتخاب سمان بر پایه زیرساخت و فرم گیر مکانیکی', en: '1. Cement Selection Matrix by Substrate & Retention Form' },
        body: {
          fa: 'اگر روکش دارای تراش با گیر خوب و زیرساخت PFM یا زیرکونیا باشد، RMGI یا سمان رزینی سلف‌ادهزیو ساده و قابل پیش‌بینی است. در ونیر پرسلنی، آنله و زیرکونیای با ارتفاع کم یا تیپر زیاد، باند شیمیایی قوی با سمان رزینی ادهزیو همراه آماده‌سازی دقیق سطح داخلی (بلاتز ۲۰۰۳ و ۲۰۱۸) حیاتی است.',
          en: 'Retentive PFM or full-coverage zirconia crowns perform reliably with RMGI or self-adhesive resin cements, whereas thin veneers, onlays, and low-retention ceramics demand adhesive resin cementation paired with validated intaglio priming (Blatz 2003, 2018).',
        },
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-indications',
        domain: 'indications',
        title: { fa: '۲. پروتکل سرامیک شیشه‌ای در برابر پروتکل APC زیرکونیا (Blatz 2018)', en: '2. Glass-Ceramic (HF+Silane) vs. Zirconia APC Protocol (Blatz 2018)' },
        body: {
          fa: 'سرامیک شیشه‌ای (لیتیوم دی‌سیلیکات/فلدسپاتیک): اچ با HF طبق IFU + حذف نمک‌ها + سایلن + رزین. زیرکونیا مطابق پروتکل APC بلاتز (2018): A) سندبلاست ملایم ذرات آلومینیوم اکسید با فشار کنترل‌شده طبق IFU، P) اعمال پرایمر/ادهزیو حاوی 10-MDP، C) سمان رزینی دوال‌کیور/کامپوزیتی (با پاکسازی بزاق قبل از P با پاک‌کننده غیرفسفاتی).',
          en: 'Glass-ceramic: HF etch per IFU + salt cleanup + fresh silane + resin. Zirconia per Blatz APC (2018): A) gentle airborne-particle abrasion (alumina) per IFU, P) 10-MDP phosphate primer application, C) composite resin cement—cleaning saliva post-try-in with non-phosphate cleaner before priming.',
        },
        sourceIds: ['blatz-2003-ceramic', 'blatz-2018-ceramics'],
      },
      {
        id: 'mat-lut-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت سمان لایت‌کیور خالص زیر سرامیک اپک و شستشوی زیرکونیا با H3PO4', en: '3. Light-Cure-Only Opacity Limit & Salivary Phosphate Blockade' },
        body: {
          fa: 'نور از زیرساخت‌های فلزی و زیرکونیای ضخیم عبور نمی‌کند؛ لذا صرفاً سمان لایت‌کیور در آن‌ها پلیمریزه نمی‌شود و نیازمند Dual-cure یا RMGI هستند. همچنین شستشوی سطح داخلی زیرکونیا با اسید فسفریک پس از امتحان در دهان جایگاه‌های پیوند 10-MDP را اشغال کرده و باند را تخریب می‌کند.',
          en: 'Opaque metal and thick zirconia block curing irradiance—use dual-cure or self-cure RMGI rather than light-cure-only cements. Never apply H3PO4 to zirconia intaglio after try-in because phosphoric acid phosphates occupy 10-MDP bonding sites.',
        },
        sourceIds: ['blatz-2018-ceramics', 'price-2015-lcu'],
      },
      {
        id: 'mat-lut-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. ابزارهای نشاندن، تک‌کیور، پاکسازی و لایت‌کیور کالیبره', en: '4. Seating Tools, Excess Scalers & Calibrated LCU' },
        body: {
          fa: 'کفایت توان نوری دستگاه لایت‌کیور (تاییدشده با رادیومتر؛ Price 2015) برای آغاز پلیمریزاسیون لبه مارجینال و عبور از ونیر نازک حیاتی است. نخ دندان گره‌دار و اسکیلر ظریف برای تمیزکردن شیار لثوی الزامی‌اند.',
          en: 'Verify adequate LCU irradiance on a radiometer (Price 2015) for marginal cure and thin veneer transmission; stage fine scalers and knotted floss to clear interproximal flashes.',
        },
        sourceIds: ['price-2015-lcu', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. هم‌خوانی سمان دوال‌کیور با ادهزیو و پاک‌کننده زیرکونیا', en: '5. Adhesive-Cement Compatibility & Non-Phosphate Decontaminants' },
        body: {
          fa: 'استفاده از باندینگ یونیورسال زیر سمان رزینی دوال‌کیور حتماً باید با فعال‌کننده (Activator) یا برند هم‌سیستم طبق IFU انجام شود (Van Meerbeek 2020). برای پاکسازی بزاق از داخل روکش زیرکونیا از خمیر/محلول غیرفسفاتی (مثل اکسید زیرکونیوم قلیایی) یا سندبلاست مجدد بسیار ملایم طبق IFU استفاده می‌شود.',
          en: 'Verify adhesive-to-dual-cure-cement compatibility per IFU (Van Meerbeek 2020); decontaminate saliva off zirconia intaglio using a non-phosphate alkaline suspension or gentle re-abrasion per IFU.',
        },
        sourceIds: ['blatz-2018-ceramics', 'van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-lut-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. ایزولاسیون شیار لثوی و آماده‌سازی سطوح پیش از میکس', en: '6. Sulcular Isolation & Sequential Substrate Staging' },
        body: {
          fa: 'برقراری ایزولاسیون مطمئن از بزاق/خون پیش از اعمال سمان (با نخ کنارزننده بدون اپی‌نفرین، تفلون روی دندان‌های مجاور و مکش مداوم) ضامن استحکام لبه و نبود حساسیت است.',
          en: 'Isolate preps strictly from saliva and crevicular seepage using PTFE tape on adjacent teeth, non-epinephrine retraction cord if needed, and dry retraction.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی امتحان (Try-In)، آماده‌سازی APC/سایلن و پاکسازی تک‌کیور', en: '7. Try-In, Intaglio Priming, Tack-Cure & Final Polymerization Sequence' },
        body: {
          fa: '۱) امتحان تطابق مارجین، تماس‌ها و اکلوژن پیش از آماده‌سازی شیمیایی؛ ۲) شستشوی دندان با پامیس بدون فلوراید و ایزولاسیون؛ ۳) پاکسازی و اجرای APC برای زیرکونیا یا HF+سایلن برای شیشه‌ای؛ ۴) بارگذاری سمان بدون حباب، نشاندن آرام تحت فشار یکنواخت، تک‌کیور کوتاه دقیقاً در پنجره زمانی IFU (پرهیز از تک‌کیور طولانی که اضافات را قفل می‌کند!)، پاکسازی کامل اضافات با اسکیلر و نخ؛ ۵) کیور نهایی تمام وجوه.',
          en: '1) Verify marginal fit and contacts before chemical priming; 2) clean abutment with oil-/fluoride-free pumice and isolate; 3) perform post-try-in zirconia APC or glass-ceramic HF + silane; 4) load cement bubble-free, seat passively, tack-cure briefly within IFU gel window, remove excess thoroughly with scaler and knotted floss, and complete final cure.',
        },
        sourceIds: ['blatz-2018-ceramics', 'rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-lut-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. تایید نبود سمان زیرلثه‌ای و بررسی رادیوگرافیک', en: '8. Subgingival Excess Inspection & Occlusal QC' },
        body: {
          fa: 'عبور آزاد نخ گره‌دار از تمام نقاط تماس، پیمایش کامل شیار لثوی با اکسپلورر و (در تاج‌های ایمپلنت یا مارجین عمیق رادیواپک) کنترل رادیوگرافی بایت‌وینگ در صورت اندیکاسیون برای تایید پاک‌بودن شیار.',
          en: 'Pass knotted floss smoothly through both contacts, sweep sulcus 360° with an explorer, and check centric/excursive occlusion cleanly.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول اچ زیرکونیا، H3PO4 و جاگذاشتن سمان زیرلثه‌ای', en: '9. Zirconia-HF, H3PO4-After-Try-In & Subgingival Cement Errors' },
        body: {
          fa: 'اچ کردن زیرکونیا با HF، تمیزکردن بزاق زیرکونیا با اسید فسفریک، تک‌کیور بیش از حد طولانی که سمان را سنگ می‌کند، و جا گذاشتن سمان رزینی در شیار لثوی (به‌خصوص اطراف ایمپلنت سمان‌شونده).',
          en: 'Etching zirconia with HF, wiping zirconia with H3PO4 after try-in, over-tack-curing cement rock-hard before cleanup, and leaving subgingival resin remnants around teeth or implants.',
        },
        sourceIds: ['blatz-2018-ceramics', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. حذف فلش رزینی سفت‌شده بین‌دندانی', en: '10. Clearing Cured Interproximal Resin Cement Flash' },
        body: {
          fa: 'در صورت سفت‌شدن لبه باریک رزین در تماس پروگزیمال، با اره پروگزیمال بسیار نازک و نوار الماسی ظریف بدون آسیب به نقطه تماس یا ریشه آزادسازی انجام شود.',
          en: 'If thin resin cement flash cures inside a contact, carefully slice clear with a fine interproximal metal saw without opening the contact or nicking cementum.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از پریودنتیت و پری‌ایمپلنتیت ناشی از سمان باقی‌مانده', en: '11. Preventing Cement-Induced Periodontal & Peri-Implant Disease' },
        body: {
          fa: 'باقیمانده سمان رزینی نامحلول زیر لثه یکی از عوامل اصلی التهاب شدید لثه، تحلیل استخوان و پری‌ایمپلنتیت است؛ برای پیشگیری، تنها مقدار کنترل‌شده سمان نزدیک دیواره مارجینال گذاشته شود و شیار لثوی ۳۶۰ درجه با دقت بازرسی گردد.',
          en: 'Retained insoluble subgingival resin cement induces rapid gingival bleeding and bone loss (especially around cement-retained implants); load minimal cement near margins and inspect the entire sulcus.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-lut-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت زیرساخت روکش، نوع سمان و پرایمر مصرفی', en: '12. Charting Substrate, Conditioning Protocol & Luting Agent' },
        body: {
          fa: 'ثبت جنس روکش (زیرکونیا/لیتیوم دی‌سیلیکات/PFM)، روش آماده‌سازی سطح داخلی (APC یا HF+سایلن)، نوع سمان، پاکسازی کامل شیار لثوی و تنظیم اکلوژن در پرونده بیمار.',
          en: 'Document crown material, intaglio conditioning protocol (APC vs. HF + silane), exact cement brand, clean-sulcus confirmation, and occlusal adjustment in chart.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-p1', text: { fa: 'تست نشست کامل مارجین، تماس‌های پروگزیمال و اکلوژن پیش از آماده‌سازی شیمیایی سطح داخلی', en: 'Verify full marginal seating, proximal contacts, and occlusion prior to chemical intaglio priming' }, critical: true },
      { id: 'mat-p2', text: { fa: 'انتخاب مد پلیمریزاسیون متناسب (Light-cure برای ونیر نازک؛ Dual-cure یا RMGI برای زیرکونیا/PFM)', en: 'Match polymerization mode (light-cure for thin veneers vs. dual-cure/RMGI for opaque crowns)' }, sourceRef: 'manufacturer-ifu-unverified' },
    ],
    procedureChecklist: [
      { id: 'mat-s1', text: { fa: 'آماده‌سازی سطح داخلی: HF + سایلن برای شیشه‌ای یا پروتکل APC (پاکسازی غیرفسفاتی پس از امتحان + سندبلاست/10-MDP) برای زیرکونیا', en: 'Condition intaglio: HF + silane for glass-ceramic OR APC (non-phosphate clean post-try-in + air-abrasion/10-MDP) for zirconia' }, sourceRef: 'blatz-2018-ceramics', critical: true },
      { id: 'mat-s2', text: { fa: 'تمیزکردن دندان با پامیس بدون فلوراید و ایزولاسیون کامل از بزاق و خون شیاری', en: 'Clean tooth with fluoride-free pumice and isolate cleanly from saliva and sulcular seepage' }, sourceRef: 'rosenstiel-prostho' },
      { id: 'mat-s3', text: { fa: 'نشاندن آرام روکش، تک‌کیور کوتاه دقیقاً در پنجره ژل IFU، پاکسازی فوری اضافات با اکسپلورر و نخ و کیور نهایی', en: 'Seat passively, tack-cure per IFU gel window, remove all excess with explorer/floss, and complete final cure' }, warning: { fa: 'باقیمانده سمان رزینی زیر لثه باعث التهاب شدید و تحلیل استخوان اطراف ایمپلنت و دندان می‌شود.', en: 'Retained subgingival resin cement triggers severe periodontal and peri-implant bone loss.' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'mat-s4', text: { fa: 'پالیش مارجین‌ها و بازبینی نهایی اکلوژن مرکزی و حرکات جانبی', en: 'Polish margins smoothly and confirm final centric and excursive occlusal equilibration' }, sourceRef: 'rosenstiel-prostho' },
    ],
    qualityControl: [
      { fa: 'نبود هیچ گونه بقایای سمان در شیار لثوی یا نقاط تماس و تایید اکلوژن متعادل', en: 'Zero subgingival or interproximal cement flash and balanced final occlusion' },
    ],
    troubleshooting: [
      { fa: 'سفت شدن فلش رزینی بین‌دندانی: برش ظریف با اره پروگزیمال بسیار نازک بدون آسیب به کانتکت یا ریشه.', en: 'Cured interproximal resin flash: release gently using a thin metal interproximal saw without damaging contact.' },
    ],
    documentation: [
      { fa: 'ثبت زیرساخت روکش، ماده سمان‌کننده، پرایمر APC/سایلن و تایید پاکسازی شیار لثوی در پرونده', en: 'Document restoration substrate, luting cement, intaglio primer (APC/silane), and clean sulcus in chart' },
    ],
    safetyNotes: [
      { fa: 'در زیرکونیا از اچ با HF یا پاکسازی با اسید فسفریک بعد از Try-in بپرهیزید و کل شیار لثوی را از سمان پاک کنید.', en: 'Never HF-etch zirconia or wash saliva off zirconia with H3PO4; inspect 360° sulcus to leave zero cement.' },
    ],
    commonMistakes: [
      { fa: 'اسید اچ کردن زیرکونیا با HF، شستن زیرکونیای آلوده به بزاق با اسید فسفریک، یا تک‌کیور طولانی بیش از زمان IFU.', en: 'HF-etching zirconia, applying H3PO4 after try-in, or over-tack-curing cement past the cleanup gel window.' },
    ],
    sourceIds: ['phillips-materials', 'rosenstiel-prostho', 'blatz-2003-ceramic', 'blatz-2018-ceramics', 'van-meerbeek-2020-adhesives', 'price-2015-lcu', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['luting cement', 'zirconia', 'rmgi', 'resin', 'mdp', 'سمان لوتینگ'],
  }),

  buildGuide({
    id: 'mat-liners-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-liners',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'لاینرها و محافظ‌های پالپ (Ca(OH)2، MTA، بایودنتین و RMGI)', en: 'Dental Liners & Pulp Capping Materials' },
    englishTerminology: 'Calcium Hydroxide, Biodentine, MTA & RMGI Liners',
    summary: {
      fa: 'مرجع علمی مواد محافظ پالپ شامل هیدروکسید کلسیم، سمان‌های تری‌کلسیم سیلیکات (MTA/Biodentine) و RMGI بر پایه گایدلاین‌های ESE S3 (2023) و AAE VPT (2021) از نظر زیست‌سازگاری، حلالیت، اختلاط IFU و تغییر رنگ تاج.',
      en: 'Evidence-based comparison of hard-setting Ca(OH)2, hydraulic tricalcium silicates (MTA/Biodentine), and RMGI liners per ESE S3 (2023) and AAE VPT (2021) guidelines covering bioactivity, solubility, IFU hydration, and coronal discoloration.',
    },
    description: {
      fa: 'مقایسه مواد پوشش پالپ مستقیم و غیرمستقیم، سمان‌های هیدرولیک کلسیم سیلیکات (MTA/بایودنتین) و لاینرهای RMGI.',
      en: 'Comparing hard-setting calcium hydroxide, hydraulic calcium silicates (MTA/Biodentine), and RMGI liners in deep caries management.',
    },
    purpose: {
      fa: 'حفظ حیات پالپ، برقراری مهروموم غیرمحلول و تحریک تشکیل پل عاجی در اکسپوزهای پالپی و حفرات عمیق.',
      en: 'Preserve pulp vitality, create non-soluble sealing, and support reparative dentinogenesis in deep caries and exposures.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: 'FlaskConical',
    indications: [
      { fa: 'حفرات عمیق نزدیک پالپ، برداشت انتخابی پوسیدگی عمیق (ESE 2023) و پوشش مستقیم پالپ یا پالپوتومی در دندان زنده تمیز (AAE 2021)', en: 'Deep carious dentin selective excavation (ESE 2023) and direct pulp capping/pulpotomy in clean vital exposures (AAE 2021)' },
    ],
    contraindications: [
      { fa: 'پخش کردن لاینر هیدروکسید کلسیم به صورت پهن روی دیواره‌های عاجی، یا به کار بردن MTA حاوی اکسید بیسموت در نواحی زیبایی قدامی (ریسک تغییر رنگ)', en: 'Spreading soluble Ca(OH)2 broadly over axial dentin walls, or placing bismuth-oxide MTA in esthetic anterior crowns' },
    ],
    requiredInstruments: [
      { fa: 'اپلیکاتور توپی دایکال (Ball applicator) یا کریر MTA و پد/اسلب استریل', en: 'Ball-tipped liner applicator / MTA carrier & sterile mixing pad' },
    ],
    instrumentRefs: ['inst-composite-instrument'],
    materials: [
      { fa: 'سمان‌های هیدرولیک کلسیم سیلیکات (MTA سفید بدون بیسموت یا بایودنتین — ارجحیت شواهد در پوشش مستقیم پالپ طبق AAE/ESE)', en: 'Hydraulic calcium-silicate materials (bismuth-free white MTA or Biodentine — guideline-favored for direct capping)' },
      { fa: 'خمیر هیدروکسید کلسیم سفت‌شونده (فقط نقطه کوچک پالپال در صورت استفاده) و لاینر RMGI', en: 'Hard-setting Ca(OH)2 (spot only if used) & RMGI protective liner/base' },
    ],
    materialRefs: ['mat-mta', 'mat-rmgi'],
    equipmentPreparation: [
      { fa: 'آماده کردن کریر تمیز/اسپاتول یا کپسول‌میکسر (برای بایودنتین) همراه پلیت پنبه مرطوب استریل یا لایه محافظ RMGI طبق زمان IFU', en: 'Ready clean carrier or capsule amalgamator (Biodentine) alongside RMGI protective liner per IFU timing' },
    ],
    contentSections: [
      {
        id: 'mat-lin-sec-overview',
        domain: 'overview',
        title: { fa: '۱. برتری سمان‌های کلسیم سیلیکات هیدرولیک در حفظ حیات پالپ', en: '1. Clinical Shift Toward Hydraulic Calcium Silicates (AAE/ESE)' },
        body: {
          fa: 'هیدروکسید کلسیم سفت‌شونده با گذشت زمان تا حدی حل شده و تونل‌دار شدن پل عاجی نشان می‌دهد؛ در مقابل، سمان‌های کلسیم سیلیکات (MTA و بایودنتین) مطابق بیانیه AAE (2021) و گایدلاین ESE S3 (2023) مهروموم مکانیکی و زیست‌فعالی بالاتری برای پوشش مستقیم پالپ و پالپوتومی ایجاد می‌کنند. RMGI نیز برای حفاظت پالپی و پوشش روی لایه کلسیم سیلیکات به کار می‌رود.',
          en: 'Traditional hard-setting Ca(OH)2 exhibits solubility and tunnel defects in dentin bridges, whereas hydraulic tricalcium silicates (MTA, Biodentine) deliver superior sealing and predictable vital-pulp success per AAE (2021) and ESE S3 (2023). RMGI serves effectively to seal and protect liners under composite.',
        },
        sourceIds: ['aae-vpt-2021', 'ese-2023-s3', 'phillips-materials'],
      },
      {
        id: 'mat-lin-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد در برداشت انتخابی پوسیدگی عمیق در برابر اکسپوز مستقیم', en: '2. Selective Caries Excavation vs. Direct Pulp Exposure Roles' },
        body: {
          fa: 'در برداشت انتخابی پوسیدگی عمیق بدون اکسپوز، گایدلاین ESE S3 (2023) بر قرار دادن یک ترمیم مهروموم‌شده با سمان کلسیم سیلیکات یا گلاس آینومر/RMGI و ترمیم دائمی فوری تاکید دارد؛ در صورت بروز اکسپوز کوچک پالپ، کلسیم سیلیکات‌های هیدرولیک مستقیماً روی محل خونریزی کنترل‌شده قرار می‌گیرند.',
          en: 'In non-exposed deep caries managed by selective caries removal, ESE S3 (2023) emphasizes placing a tight coronal restoration (often with calcium silicate or GIC/RMGI liner); upon carious pulp exposure after NaOCl hemostasis, direct capping with hydraulic calcium silicates is preferred.',
        },
        sourceIds: ['ese-2023-s3', 'aae-vpt-2021'],
      },
      {
        id: 'mat-lin-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت ضخامت لاینر و ریسک تغییر رنگ اکسید بیسموت', en: '3. Liner Thickness Limits & Bismuth-Oxide Staining Risk' },
        body: {
          fa: 'پوشاندن تمام دیواره‌های حفره با لاینر سطح تماس عاجی ادهزیو را کم کرده و ضخامت کامپوزیت بالای آن را تضعیف می‌کند؛ همچنین فرمولاسیون‌های قدیمی‌تر MTA دارای اکسید بیسموت در تماس با هیپوکلریت یا خون دندان قدامی را به سرعت خاکستری می‌کنند.',
          en: 'Spreading liners across cavity walls shrinks adhesive dentin bonding area and thins overlying composite bulk; bismuth-oxide-containing MTA stains anterior teeth gray upon contact with blood or NaOCl.',
        },
        sourceIds: ['phillips-materials', 'aae-vpt-2021'],
      },
      {
        id: 'mat-lin-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اپلیکاتور توپی و کریر استریل متناسب با بافت پالپ', en: '4. Ball Applicators & Sterile Carriers for Gentle Placement' },
        body: {
          fa: 'انتقال بدون فشار شدید مکانیکی با کریر یا اپلیکاتور توپی روی پالپ اکسپوزشده ضروری است تا لخته یا خمیر داخل پالپ رانده نشود.',
          en: 'Deliver capping paste passively via carrier or ball burnisher without compacting material forcibly down into exposed pulp tissue.',
        },
        sourceIds: ['aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'mat-lin-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. نسبت دقیق آب/پودر یا میکسر کپسولی مطابق IFU', en: '5. Strict Hydration Ratios & Capsule Mixing per IFU' },
        body: {
          fa: 'رقیق‌کردن بیش‌ازحد پودر MTA با آب اضافی تخلخل را بالا و استحکام فشاری را پایین می‌آورد؛ همچنین میکس کپسول بایودنتین نیازمند سرعت و مدت مشخص دستگاه در IFU است.',
          en: 'Excess water in hand-mixed MTA elevates porosity and weakens compressive resistance; encapsulated Biodentine requires exact IFU amalgamator frequency and seconds.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'phillips-materials'],
      },
      {
        id: 'mat-lin-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. تطابق زمان ستینگ سریع بایودنتین با سمان فوری', en: '6. Timing Restoration Over Fast-Set vs. Delayed-Set Silicates' },
        body: {
          fa: 'MTA سنتی تا چند ساعت برای سخت‌شدن کامل زمان می‌برد و پیش از اسید اچ باید با لایه محافظ RMGI پوشانده شود، در حالی که برخی فرمولاسیون‌های جدید (مثل بایودنتین) ظرف حدود ۱۲ دقیقه طبق IFU آماده باندینگ یا جایگذاری لایه نهایی می‌شوند.',
          en: 'Conventional MTA sets slowly and requires a protective RMGI barrier before same-visit acid etching, whereas rapid-setting tricalcium silicates (e.g., Biodentine) permit same-visit restorative overlays after their shorter IFU set period.',
        },
        sourceIds: ['aae-vpt-2021', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-lin-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی اختلاط IFU، قرارگیری متمرکز و پوشش محافظ RMGI', en: '7. IFU Mixing, Confined Placement & Protective RMGI Overlay' },
        body: {
          fa: '۱) اختلاط دقیق کلسیم سیلیکات طبق دستور کارخانه؛ ۲) قرارگیری در ضخامت کنترل‌شده (۱.۵–۲ میلی‌متر در پوشش مستقیم) صرفاً روی عمیق‌ترین ناحیه پالپال بدون آلودگی دیواره‌های مینایی؛ ۳) پوشش روی هیدروکسید کلسیم یا MTA نارس با لایه نازک RMGI و لایت‌کیور؛ ۴) اتمام فوری ترمیم دائمی مهروموم‌شده.',
          en: '1) Mix calcium silicate strictly per IFU; 2) apply passively over deepest pulpal zone (1.5–2 mm over direct exposures) keeping lateral enamel/dentin margins clear; 3) protect soluble Ca(OH)2 or unset MTA with a light-cured RMGI barrier before etching; 4) place sealed permanent restoration immediately.',
        },
        sourceIds: ['ese-2023-s3', 'aae-vpt-2021', 'sturdevant-operative'],
      },
      {
        id: 'mat-lin-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. پاکی کامل دیواره‌های محیطی حفره برای باند ترمیم نهایی', en: '8. Clean Peripheral Margins & Cavity Depth Preservation QC' },
        body: {
          fa: 'تایید عاری بودن لبه‌های مینا و دیواره‌های عاج محیطی از بقایای لاینر پیش از اچ/باندینگ، و باقی ماندن فضای عمقی کافی (حداقل ۱.۵–۲ میلی‌متر) برای ماده ترمیمی اکلوزالی.',
          en: 'Verify enamel margins and peripheral cavity walls are free of liner residue before adhesive bonding while leaving adequate occlusal thickness for the overlying restoration.',
        },
        sourceIds: ['sturdevant-operative'],
      },
      {
        id: 'mat-lin-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای شستن MTA نارس با اسید و ضخامت اضافی لاینر', en: '9. Washing Out Unset MTA & Over-Thick Liner Errors' },
        body: {
          fa: 'زدن مستقیم اسید فسفریک و شستشو با پاشش آب روی MTA یا هیدروکسید کلسیم تازه بدون پوشش RMGI باعث شسته‌شدن ماده و باز شدن مجدد اکسپوز می‌شود.',
          en: 'Applying phosphoric acid and rinsing directly over fresh uncapped MTA or Ca(OH)2 washes away the liner and exposes the pulp again.',
        },
        sourceIds: ['sturdevant-operative', 'phillips-materials'],
      },
      {
        id: 'mat-lin-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. برخورد با خمیر بیش‌ازحد شل یا کپسول نصفه‌میکس‌شده', en: '10. Handling Runny Silicate Mixes & Partial Capsule Failures' },
        body: {
          fa: 'اگر خمیر بایوسرامیک پس از میکس بسیار آبکی یا شل بود، با افزودن پودر اضافی اصلاح نمی‌شود بلکه باید کنار گذاشته شده و ترکیب جدید مطابق نسبت دقیق IFU آماده گردد.',
          en: 'Discard runny or crumbly calcium-silicate mixes and prepare a fresh batch adhering strictly to IFU liquid/trituration specifications.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-lin-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. پیشگیری از تغییر رنگ تاج قدامی و پیگیری حیات پالپ', en: '11. Preventing Anterior Staining & Longitudinal Vitality Monitoring' },
        body: {
          fa: 'در دندان‌های قدامی از سمان‌های بدون اکسید بیسموت (حاوی اکسید زیرکونیوم یا تانتالوم) استفاده و پس از شستشو با NaOCl حفره را کاملاً با سالین پاک کنید؛ پیگیری بالینی و رادیوگرافیک حیات پالپ در ۶ و ۱۲ ماه توصیه می‌شود.',
          en: 'Select bismuth-oxide-free calcium silicates (zirconium/tantalum oxide radiopacifiers) in esthetic zones after flushing NaOCl with saline; track pulp vitality at 6- and 12-month recalls.',
        },
        sourceIds: ['aae-vpt-2021', 'ese-2023-s3'],
      },
      {
        id: 'mat-lin-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی برند لاینر، وجود اکسپوز و برنامه تست حیات', en: '12. Charting Liner Product, Exposure Status & Vitality Follow-Up' },
        body: {
          fa: 'ثبت دقیق نوع ماده محافظ پالپ، اندازه اکسپوز (در صورت وجود)، روش کنترل خونریزی و زمان‌بندی تست‌های حیات بعدی در پرونده.',
          en: 'Log exact liner/capping brand, pulp exposure size if present, hemostasis time, and recall vitality test plan in chart.',
        },
        sourceIds: ['aae-vpt-2021', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-lin-p1', text: { fa: 'انتخاب سمان هیدرولیک کلسیم سیلیکات (MTA بدون بیسموت/بایودنتین) در اکسپوز زنده یا RMGI در پوشش محافظ', en: 'Select hydraulic calcium silicate (bismuth-free MTA/Biodentine) for vital exposure or RMGI overlay' }, materialRef: 'mat-mta', sourceRef: 'aae-vpt-2021' },
      { id: 'mat-lin-p2', text: { fa: 'کنترل دقیق نسبت آب/پودر و زمان ستینگ پیش از اچ/شستشو در بروشور محصول (IFU)', en: 'Verify exact IFU liquid ratio and setting time prior to rinsing or acid etching' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
    ],
    procedureChecklist: [
      { id: 'mat-lin-s1', text: { fa: 'اختلاط دقیق MTA یا بایودنتین مطابق IFU بدون رقیق‌سازی بیش‌ازحد', en: 'Mix calcium-silicate material strictly per IFU ratio without over-wetting' }, materialRef: 'mat-mta', critical: true },
      { id: 'mat-lin-s2', text: { fa: 'قرار دادن لایه محدود فقط روی عمیق‌ترین ناحیه پالپال و پاک نگه داشتن دیواره‌های حفره', en: 'Confine liner strictly over deepest pulpal zone and keep peripheral cavity walls clean' }, sourceRef: 'sturdevant-operative' },
      { id: 'mat-lin-s3', text: { fa: 'مهروموم روی Ca(OH)2 یا MTA نارس با لایه محافظ RMGI پیش از اسید اچینگ یا کامپوزیت', en: 'Seal soluble Ca(OH)2 or unset MTA with protective RMGI liner prior to etching/composite' }, materialRef: 'mat-rmgi', sourceRef: 'ese-2023-s3' },
      { id: 'mat-lin-s4', text: { fa: 'پیشگیری از تغییر رنگ در ناحیه قدامی با انتخاب رادیواپسیفایر فاقد بیسموت و جایگذاری ترمیم مهروموم‌شده فوری', en: 'Avoid anterior staining using bismuth-free formulas and place permanent sealed restoration immediately' }, sourceRef: 'aae-vpt-2021' },
    ],
    qualityControl: [
      { fa: 'عاری بودن لبه‌های مینا/عاج از لاینر و حفظ فضای عمقی کافی برای استحکام ترمیم بالایی', en: 'Clean enamel margins and adequate remaining cavity depth for overlying restoration' },
    ],
    troubleshooting: [
      { fa: 'شل یا خرده‌شدنی شدن خمیر بایوسرامیک پس از اختلاط: دور انداختن ترکیب و تکرار دقیق طبق IFU.', en: 'Runny or crumbly mixed silicate: discard and prepare fresh batch strictly per IFU.' },
    ],
    documentation: [
      { fa: 'ثبت برند لاینر/ماده پوشش پالپ، وضعیت اکسپوز و برنامه پیگیری تست حیات در پرونده', en: 'Record capping/liner material, exposure status, and vitality follow-up plan in chart' },
    ],
    safetyNotes: [
      { fa: 'لاینرها نباید روی دیواره‌های محیطی حفره پخش شوند و در قدام از MTA حاوی بیسموت پرهیز شود.', en: 'Confine liners strictly to deep pulpal spots and avoid bismuth-oxide MTA in esthetic anterior crowns.' },
    ],
    commonMistakes: [
      { fa: 'شستشو یا اچ‌کردن مستقیم روی MTA نارس بدون لایه محافظ RMGI یا پخش بیش‌ازحد لاینر در حفره.', en: 'Acid-etching/rinsing directly over fresh MTA without RMGI overlay or spreading liners broadly over axial walls.' },
    ],
    sourceIds: ['phillips-materials', 'sturdevant-operative', 'aae-vpt-2021', 'ese-2023-s3', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['liners', 'pulp capping', 'mta', 'biodentine', 'caoh2', 'لاینر'],
  }),

  buildGuide({
    id: 'mat-disinfectants-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-disinfectants',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مواد ضدعفونی‌کننده بالینی (حفره، قالب، سطوح و دست)', en: 'Clinical Disinfectants Reference' },
    englishTerminology: 'Cavity, Impression & Surface Disinfectants',
    summary: {
      fa: 'طبقه‌بندی و سازگاری شیمیایی ضدعفونی‌کننده‌های داخل دهانی (کلرهگزیدین ۲٪ برای مهار MMPها)، ضدعفونی‌کننده‌های سطوح و قالب، رعایت زمان تماس مرطوب (Wet contact time)، ممنوعیت ترکیب شیمیایی و مدیریت SDS.',
      en: 'Chemical classification and compatibility of intraoral cavity cleansers (2% CHX), surface/impression disinfectants, mandatory IFU wet contact time, chemical-mixing hazards, and SDS compliance.',
    },
    description: {
      fa: 'انتخاب ترکیب شیمیایی صحیح برای ضدعفونی حفره (کلرهگزیدین ۲٪)، قالب‌ها، سطوح بالینی و بهداشت دست بدون تداخل با رزین و تجهیزات.',
      en: 'Selecting compatible disinfectant classes for cavities (2% CHX), impressions, clinical surfaces, and hand hygiene without resin inhibition or upholstery damage.',
    },
    purpose: {
      fa: 'تامین کنترل عفونت قابل اتکا همراه با جلوگیری از تداخل با باندینگ دندانی یا خوردگی تجهیزات یونیت و بروز خطرات شیمیایی.',
      en: 'Ensure reliable infection control while preventing bonding interference, upholstery cracking, and toxic chemical reactions.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'FlaskConical',
    indications: [
      { fa: 'ضدعفونی حفره پیش از باندینگ، ضدعفونی قالب پیش از ارسال به لابراتوار، ضدعفونی سطوح بالینی و هندراب الکلی دست', en: 'Cavity disinfection prior to resin placement, impression decontamination, operatory surface wiping, and alcohol hand hygiene' },
    ],
    contraindications: [
      { fa: 'استفاده از پراکسید هیدروژن داخل حفره درست پیش از باندینگ رزینی، مخلوط کردن سفیدکننده با اسید/آمونیاک (گاز کلر سمی)، یا وایتکس روی صافی‌های آمالگام', en: 'Applying H2O2 in cavities immediately before resin bonding, mixing bleach with acids/ammonia (toxic chlorine gas), or pouring bleach into amalgam lines' },
    ],
    requiredInstruments: [
      { fa: 'میکروبراش (برای ضدعفونی حفره) و ظروف برچسب‌گذاری‌شده ضدنشت', en: 'Microbrushes (cavity cleanser) & clearly labeled sealed dispensing vessels' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'کلرهگزیدین گلوکونات ۲٪ فاقد الکل/شوینده (مخصوص ضدعفونی حفره و مهار MMPهای عاجی)', en: '2% Chlorhexidine gluconate (additive-free aqueous cavity cleanser / MMP inhibitor)' },
      { fa: 'دستمال ضدعفونی‌کننده سطوح با ادعای توبرکلوسیدال (Intermediate-level)', en: 'Hospital-grade tuberculocidal surface wipes' },
      { fa: 'محلول هندراب الکلی (ABHR) و محلول‌های ضدعفونی سازگار با قالب', en: 'Alcohol-based hand rub (ABHR) & impression-compatible disinfectant' },
    ],
    materialRefs: ['mat-universal-adhesive'],
    equipmentPreparation: [
      { fa: 'تایید برچسب محصول، تاریخ انقضا، سازگاری با جنس روکش یونیت/سنسور و زمان تماس مرطوب (Wet contact time) پیش از شیفت', en: 'Verify disinfectant label, expiration, material/upholstery compatibility, and IFU wet contact duration' },
    ],
    contentSections: [
      {
        id: 'mat-dis-sec-overview',
        domain: 'overview',
        title: { fa: '۱. تفکیک قاطع ضدعفونی‌کننده‌های داخل دهانی از محیطی', en: '1. Strict Separation of Intraoral vs. Environmental Disinfectants' },
        body: {
          fa: 'مواد ضدعفونی‌کننده بالینی به چهار کاربرد با سمیت و شیمی متفاوت تقسیم می‌شوند: پوست/دست (هندراب الکلی یا صابون آنتی‌میکروبیال)، داخل دهانی (CHX ۲٪ خالص حفره، NaOCl ریشه)، قالب‌های پروتزی (اسپری/غوطه‌وری کوتاه سازگار) و سطوح محیطی (ضدعفونی سطح متوسط). این بطری‌ها هرگز نباید در یک محل نگهداری شوند یا جابه‌جا گردند.',
          en: 'Clinical disinfectants span four non-interchangeable domains: skin/hands (ABHR), intraoral (pure 2% CHX cavity cleanser, canal NaOCl), impressions, and environmental contact surfaces. Never store environmental sprays beside intraoral dispensers.',
        },
        sourceIds: ['cdc-infection', 'phillips-materials'],
      },
      {
        id: 'mat-dis-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربرد کلرهگزیدین ۲٪ در حفظ پیوستگی عاجی (Van Meerbeek 2020)', en: '2. Role of 2% Chlorhexidine in Dentin Matrix Preservation' },
        body: {
          fa: 'کاربرد ملایم کلرهگزیدین ۲٪ (بدون آب اضافه) روی عاج اچ‌شده پیش از باندینگ، علاوه بر کاهش بار باکتریایی، ماتریکس متالوپروتئینازهای عاجی (MMP) را مهار کرده و به پایداری لایه هیبرید کمک می‌کند (مشروط به کاربرد فرم خالص فاقد روغن/رنگ).',
          en: 'Additive-free 2% chlorhexidine applied lightly after phosphoric-acid rinsing helps disinfect cavity preparations and inhibits endogenous dentin MMPs that otherwise slowly degrade hybrid layers.',
        },
        sourceIds: ['van-meerbeek-2020-adhesives', 'sturdevant-operative'],
      },
      {
        id: 'mat-dis-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت پراکسید هیدروژن پیش از باند، CHX دهانشویه رنگی در حفره و ترکیب مواد', en: '3. Contraindications: H2O2 Before Resin, Flavored Mouthwash & Chemical Mixing' },
        body: {
          fa: 'پراکسید هیدروژن با آزادسازی اکسیژن پلیمریزاسیون کامپوزیت را مختل می‌کند. دهانشویه‌های تجاری CHX ۰.۱۲٪ حاوی طعم‌دهنده و سورفاکتانت بوده و نباید جایگزین CHX ۲٪ خالص حفره شوند. همچنین مخلوط کردن مواد ضدعفونی مختلف گاز کلر یا کلرامین سمی آزاد می‌کند.',
          en: 'Hydrogen peroxide releases oxygen that inhibits composite polymerization; commercial 0.12% mouthrinses contain flavors/surfactants unsuitable for cavity bonding; never mix cleaning/disinfecting chemicals together.',
        },
        sourceIds: ['phillips-materials', 'cdc-infection'],
      },
      {
        id: 'mat-dis-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اپلیکاتور تک‌بارمصرف حفره و ظروف رنگی ایمن', en: '4. Single-Use Cavity Applicators & Labeled Containers' },
        body: {
          fa: 'سرنگ‌های داخل دهانی دارای برچسب واضح و کاپ‌های کوچک تک‌بیماری از بازگرداندن میکروبراش آلوده به بطری مادر CHX جلوگیری می‌کنند.',
          en: 'Dispense cavity cleansers into clean single-patient dappen dishes rather than dipping used microbrushes directly into stock bottles.',
        },
        sourceIds: ['cdc-infection'],
      },
      {
        id: 'mat-dis-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. انتخاب دستمال توبرکلوسیدال و محلول‌های رقیق‌سازی‌شده تازه', en: '5. Registered Tuberculocidal Wipes & Fresh Working Dilutions' },
        body: {
          fa: 'تمام محلول‌های آماده رقیق‌شده دارای عمر مفید محدود پس از اختلاط هستند (به‌ویژه محلول‌های کلره که با نور تخریب می‌شوند)؛ درج تاریخ تهیه و انقضا روی بطری الزامی است.',
          en: 'Working disinfectant dilutions degrade rapidly (especially chlorine solutions under light); label every working bottle clearly with mix and discard dates.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'mat-dis-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. بررسی سازگاری شیمیایی با چرم صندلی و فیبرنوری', en: '6. Checking Upholstery & Optical Lens Chemical Compatibility' },
        body: {
          fa: 'برخی ضدعفونی‌کننده‌های قوی حاوی الکل بالا یا حلال‌های آروماتیک باعث ترک‌خوردگی روکش چرم صندلی یونیت، کدر شدن کاور مانیتور و خرابی سر فیبرنوری لایت‌کیور می‌شوند؛ تاییدیه سازنده یونیت لحاظ شود.',
          en: 'High-alcohol or phenolic disinfectants can crack dental chair vinyl and craze curing-light shields; confirm material compatibility across equipment IFUs.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-dis-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی کاربرد CHX حفره، دو مرحله‌ای سطوح و قالب‌ها', en: '7. Cavity Cleanser, Surface Clean-Disinfect & Impression Workflows' },
        body: {
          fa: 'حفره: بعد از اچ/شستشو و پیش از پرایمر، اعمال CHX ۲٪ با میکروبراش و خشک‌کردن اضافه رطوبت با پلت بدون شستشو (در توتال‌اچ طبق پروتکل). سطوح: پیش‌پاکسازی دبریس سپس خیس نگه‌داشتن به مدت کامل Wet Contact Time برچسب. قالب‌ها: شستشوی آب سرد و ضدعفونی کوتاه سازگار با جنس قالب.',
          en: 'Cavity: after etching/rinsing, apply 2% CHX via microbrush and blot excess gently without washing off prior to primer. Surfaces: pre-clean visible debris, then keep wet for full IFU contact duration. Impressions: rinse cool water and apply compatible disinfectant per IFU.',
        },
        sourceIds: ['cdc-infection', 'van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-dis-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل رعایت Wet Contact Time و درب‌گذاری قوطی دستمال', en: '8. Verifying Wet Contact Duration & Wipe Lid Seals' },
        body: {
          fa: 'اطمینان از باقی‌ماندن رطوبت سطح به مدت دقیق اعلام‌شده در IFU و بسته بودن کامل درب قوطی دستمال‌ها بعد از هر مصرف برای حفظ غلظت الکل/فعال.',
          en: 'Audit adherence to labeled wet contact times and confirm snap-lids on wipe canisters remain sealed between turnovers.',
        },
        sourceIds: ['manufacturer-ifu-unverified', 'cdc-infection'],
      },
      {
        id: 'mat-dis-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول رقیق‌سازی غیراصولی و کاربرد H2O2', en: '9. Common Dilution, Evaporation & H2O2-Bonding Mistakes' },
        body: {
          fa: 'رقیق کردن خودسرانه ضدعفونی‌کننده‌های آماده یا پر کردن بطری قدیمی بدون شستشو و خشک‌کردن (Top-off)، خشک شدن سریع سطح بدون تمدید دستمال، و شستشوی حفره کامپوزیت با آب‌اکسیژنه.',
          en: 'Topping off half-empty solution bottles without washing/drying, allowing surfaces to dry before contact time finishes, and flushing composite cavities with H2O2.',
        },
        sourceIds: ['cdc-infection', 'phillips-materials'],
      },
      {
        id: 'mat-dis-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع خشک‌شدن زودهنگام دستمال و تحریک پوستی', en: '10. Handling Rapid Surface Drying & Chemical Skin Irritation' },
        body: {
          fa: 'اگر سطح پیش از تکمیل زمان تماس خشک شد با دستمال تازه مجدداً مرطوب شود؛ در بروز خشکی شدید دست از ABHR دارای نرم‌کننده تاییدشده استفاده و پس از کار با دستکش مقاوم به مواد شیمیایی کار شود.',
          en: 'Re-wipe surfaces with a fresh wet cloth if drying precedes full contact time; wear chemical-resistant utility gloves for environmental wiping and use emollient-containing ABHR.',
        },
        sourceIds: ['cdc-infection', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-dis-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ممنوعیت ترکیب مواد شیمیایی و دسترسی فوری به SDS', en: '11. Chemical Mixing Prohibition & Mandatory Clinic SDS Access' },
        body: {
          fa: 'هرگز سفیدکننده (هیپوکلریت) را با اسیدها یا محلول‌های آمونیاکی مخلوط نکنید (تولید گاز کلر بسیار سمی). برگه اطلاعات ایمنی (SDS) کلیه مواد شیمیایی مطب باید در پرونده قابل دسترس همه پرسنل باشد.',
          en: 'Never combine bleach with acids or ammonia-containing cleaners (toxic chlorine/chloramine gas). Keep current Safety Data Sheets (SDS) accessible to all clinical staff.',
        },
        sourceIds: ['cdc-infection', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'mat-dis-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت تاریخ بازگشایی محلول‌ها و بایگانی SDS کلینیک', en: '12. Recording Solution Open/Discard Dates & SDS Binder' },
        body: {
          fa: 'ثبت تاریخ بازگشایی و انقضای محلول‌های کاری روی بطری و نگهداری آرشیو به‌روز SDS در دفتر کنترل عفونت مرکز.',
          en: 'Label working bottles with open/expiration dates and maintain up-to-date clinic SDS inventory logs.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-dis-p1', text: { fa: 'تفکیک کامل محلول‌های ضدعفونی محیط/قالب از سرنگ‌ها و ظروف داخل دهانی (CHX ۲٪ / سالین)', en: 'Physically segregate surface/impression disinfectants from intraoral cavity cleansers (2% CHX/saline)' }, sourceRef: 'cdc-infection', critical: true },
      { id: 'mat-dis-p2', text: { fa: 'پوشیدن دستکش کار ضخیم (Utility gloves) و عینک محافظ هنگام ضدعفونی سطوح و قالب‌ها', en: 'Wear puncture-/chemical-resistant utility gloves and eye protection during environmental/impression disinfection' }, sourceRef: 'cdc-infection' },
    ],
    procedureChecklist: [
      { id: 'mat-dis-s1', text: { fa: 'حفره دندانی: کاربرد CHX ۲٪ خالص بدون رطوبت اضافی پس از اچ/شستشو و پیش از ادهزیو بدون مصرف H2O2', en: 'Cavity: apply additive-free 2% CHX after etching/rinsing without pooling prior to bonding (never H2O2)' }, sourceRef: 'van-meerbeek-2020-adhesives' },
      { id: 'mat-dis-s2', text: { fa: 'ضدعفونی سطوح: پاکسازی دبریس (Pre-clean)، سپس اعمال ضدعفونی‌کننده و حفظ رطوبت به مدت کامل IFU', en: 'Surfaces: pre-clean visible debris, then keep visibly wet for full IFU wet contact time' }, sourceRef: 'cdc-infection', critical: true },
      { id: 'mat-dis-s3', text: { fa: 'قالب‌ها: شستشو با آب روان سرد و اعمال ضدعفونی‌کننده سازگار با جنس قالب طبق IFU', en: 'Impressions: rinse blood/saliva cleanly and apply material-compatible disinfectant per IFU' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-dis-s4', text: { fa: 'بستن محکم درب قوطی دستمال، ثبت تاریخ رقیق‌سازی/بازگشایی و پرهیز مطلق از ترکیب مواد شیمیایی', en: 'Seal wipe lids tightly, date working bottles, and never mix incompatible chemical cleaners' }, sourceRef: 'cdc-infection' },
    ],
    qualityControl: [
      { fa: 'رعایت کامل Wet Contact Time برچسب و نبود ترک یا کدری روی چرم صندلی و لنز لایت‌کیور', en: 'Verified adherence to IFU wet contact time without degrading chair upholstery or LCU optics' },
    ],
    troubleshooting: [
      { fa: 'خشک‌شدن سطح پیش از پایان Wet Contact Time: کشیدن مجدد دستمال تازه تا تکمیل زمان تماس.', en: 'Surface drying before IFU dwell completes: reapply fresh wet wipe until full contact time elapses.' },
    ],
    documentation: [
      { fa: 'ثبت تاریخ بازگشایی/رقیق‌سازی محلول‌ها و نگهداری برگه SDS مواد شیمیایی در دفتر کنترل عفونت', en: 'Log solution open/dilution dates and maintain accessible clinic SDS binder' },
    ],
    safetyNotes: [
      { fa: 'مخلوط کردن سفیدکننده با اسید یا آمونیاک گاز سمی آزاد می‌کند و آب‌اکسیژنه پیش از کامپوزیت باند را تخریب می‌نماید.', en: 'Never mix bleach with acids/ammonia (toxic gas) and avoid H2O2 before resin bonding.' },
    ],
    commonMistakes: [
      { fa: 'سرریز کردن مجدد بطری قدیمی (Top-off)، خشک‌شدن زودرس سطح، یا کاربرد دهانشویه تجاری داخل حفره.', en: 'Topping off dirty solution bottles, skipping full wet contact times, or placing flavored mouthrinse in cavities.' },
    ],
    sourceIds: ['cdc-infection', 'phillips-materials', 'van-meerbeek-2020-adhesives', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['disinfectants', 'chlorhexidine', 'cavity cleanser', 'ضدعفونی کننده'],
  }),
];
