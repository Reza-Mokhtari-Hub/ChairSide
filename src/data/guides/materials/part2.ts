import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const MATERIALS_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'mat-temporary-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-temporary',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مواد ترمیم و روکش موقت (Cavit، IRM، رزین Bis-Acryl و PMMA)', en: 'Temporary Restorative & Provisional Materials' },
    englishTerminology: 'Provisional Crowns & Endodontic Temporaries',
    summary: {
      fa: 'انتخاب و کاربرد مواد موقت داخل حفره (Cavit، IRM، گلاس آینومر) و رزین‌های روکش موقت (Bis-Acryl، PMMA) همراه ملاحظات حرارت اگزوترم پلیمریزاسیون و تداخل اوژنول با رزین.',
      en: 'Selection and handling of intracoronal temporaries (Cavit, IRM, GI) and provisional crown resins (Bis-Acryl, PMMA), covering exothermic pulpal thermal protection and eugenol resin-inhibition rules.',
    },
    description: {
      fa: 'کاربردهای مواد موقت حفره (Cavit، IRM) در مقابل رزین‌های روکش موقت (Bis-Acryl، PMMA) و پیشگیری از قفل شدن در آندرکات‌ها و آسیب حرارتی پالپ.',
      en: 'Comparing cavity temporaries (Cavit, IRM) against provisional crown resins (Bis-Acryl, PMMA) with thermal and undercut precautions.',
    },
    purpose: {
      fa: 'انتخاب ماده موقت با مهروموم ایمن که با ترمیم یا سمان رزینی نهایی تداخل شیمیایی یا حرارتی نداشته باشد.',
      en: 'Select provisional materials offering reliable coronal seal without thermal injury or adhesive resin inhibition.',
    },
    difficulty: 'basic',
    estimatedMinutes: 10,
    icon: 'FlaskConical',
    indications: [
      { fa: 'مهروموم حفره بین جلسات اندو/اینله و ساخت روکش یا بریج موقت طی دوره ساخت لابراتواری', en: 'Inter-appointment endodontic/inlay cavity temporization and provisional crown/FPD fabrication' },
    ],
    contraindications: [
      { fa: 'قرارگیری مواد یا سمان‌های موقت حاوی اوژنول (ZOE/IRM) پیش از ترمیم یا سمان‌کردن رزینی به علت مهار پلیمریزاسیون رادیکال آزاد رزین', en: 'Placing eugenol-containing temporaries or cements (IRM/ZOE) prior to planned resin composite or adhesive resin cementation' },
    ],
    requiredInstruments: [
      { fa: 'اسپاتول پلاستیکی، کندانسور و گان مخلوط‌کن Bis-Acryl', en: 'Plastic instrument, condenser & Bis-Acryl automix gun' },
    ],
    instrumentRefs: ['inst-composite-instrument', 'inst-cord-crown'],
    materials: [
      { fa: 'Cavit (سفت‌شونده با رطوبت)، IRM و گلاس آینومر', en: 'Cavit, IRM (ZOE-reinforced), and GI temporary seals' },
      { fa: 'رزین Bis-Acryl (حرارت اگزوترم پایین) یا آکریل PMMA', en: 'Bis-Acryl composite provisional or PMMA acrylic' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'بررسی تیپ گان Bis-Acryl، وازلین یا جداکننده روی بیلدآپ‌های رزینی تازه و مسدود کردن آندرکات‌های بین‌دندانی یا پونتیک', en: 'Ready Bis-Acryl automix gun, lubricate fresh composite cores cleanly, and block out deep proximal undercuts' },
    ],
    contentSections: [
      {
        id: 'mat-tmp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. مقایسه مواد موقت داخل‌تاجی و روکش موقت', en: '1. Intracoronal Temporaries vs. Provisional Crown Resins' },
        body: {
          fa: 'Cavit خمیر پیش‌اختلاط بر پایه اکسید روی/سولفات کلسیم است که با جذب رطوبت بزاق سفت شده و سیل بین‌جلسه‌ای عالی در ضخامت مناسب ایجاد می‌کند اما استحکام فشاری کمی دارد؛ IRM استحکام بالاتری دارد ولی حاوی اوژنول است؛ رزین‌های Bis-Acryl گرمای کم و تطابق عالی در روکش موقت تک‌تاچندواحدی دارند در حالی که PMMA برای بریج‌های بلند و تغییرات آزمایشی ارجح است اما واکنش اگزوترم شدیدی دارد.',
          en: 'Cavit sets moisture-activated with high seal but low wear strength; IRM resists chewing forces yet releases resin-inhibiting eugenol; Bis-Acryl delivers minimal exotherm and crisp marginal detail for short-span provisionals; PMMA excels in long-span FPD durability despite high exothermic heat.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. انتخاب ماده متناسب با طول دوره و نیاز ادهزیو بعدی', en: '2. Matching Chemistry to Span Duration & Subsequent Adhesion' },
        body: {
          fa: 'در حفره‌های دسترسی اندودانتیکس کوتاه‌مدت (۱–۲ هفته)، ضخامت ۳.۵–۴ میلی‌متری Cavit بالای پنبه/پالپ‌گار یا گلاس‌آینومر (در انتظار طولانی‌تر یا نیاز به رزین بعدی) مناسب است؛ و در روکش موقت پیش از سمان رزینی حتماً سمان موقت بدون اوژنول انتخاب می‌شود.',
          en: 'For short-term endodontic access sealing, 3.5–4 mm of Cavit provides reliable seal; choose GI/RMGI or eugenol-free cements whenever adhesive composite cores or resin-luted ceramics will follow.',
        },
        sourceIds: ['cohen-endo', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. تداخل شیمیایی اوژنول و خطر گیر کردن داخل آندرکات/کور', en: '3. Eugenol Radical Inhibition & Composite Core Lock-On' },
        body: {
          fa: 'بقایای اوژنول داخل توبول‌های عاجی پلیمریزاسیون رزین‌های متاکریلاتی را مهار می‌کند؛ همچنین تزریق رزین موقت روی بیلدآپ کامپوزیتی تازه بدون جداکننده (وازلین/گلیسیرین) باعث جوش خوردن شیمیایی موقت به کور می‌شود.',
          en: 'Phenolic eugenol scavenges free radicals and softens subsequent resin adhesives/cements; pouring provisional resin directly onto unlubricated fresh composite cores can permanently weld the provisional onto the buildup.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. ابزارهای فرم‌دهی، برش و پرداخت مارجین موقت', en: '4. Condensing, Trimming & Polishing Armamentarium' },
        body: {
          fa: 'کندانسور پلاستیکی تمیز برای تراکم بدون حباب Cavit و دیسک‌ها/فرزهای آکریلی ظریف به همراه پد الکلی برای حذف لایه چسبناک مهارشده با اکسیژن روی Bis-Acryl.',
          en: 'Clean condensers for void-free Cavit seating plus fine carbide/acrylic burs and alcohol wipes to clear Bis-Acryl oxygen-inhibited layers.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. شیمی ستینگ Cavit (رطوبت) در برابر Bis-Acryl / PMMA', en: '5. Setting Chemistries & Automix Wastage Prevention' },
        body: {
          fa: 'Cavit برای ست شدن نیازمند محیط کمی مرطوب پس از تراکم است و قوطی آن بین مصرف‌ها باید بسته بماند؛ سرنگ‌های اتومیکس Bis-Acryl پیش از نصب ماتریکس تست جریان یکنواخت می‌شوند تا خمیر خامی وارد حفره نشود.',
          en: 'Seal Cavit jars tightly between patients to avoid ambient moisture hardening; bleed Bis-Acryl cartridges evenly before loading matrices so unmixed monomer does not enter the prep.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-tmp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی ماتریکس/واکس‌آپ، وازلین و حمام آب خنک', en: '6. Matrix Staging, Separating Medium & Thermal Cooling' },
        body: {
          fa: 'قبل از میکس PMMA یا Bis-Acryl، تمام آندرکات‌های زیرپونتیک یا امبریژور باز با موم یا گلیسیرین/وازلین بلوک‌آوت و عایق شده و ظرف آب خنک برای فرو بردن PMMA در مرحله اگزوترم آماده می‌شود.',
          en: 'Prior to mixing resin, block out wide embrasures/pontics, coat fresh resin cores with thin separating gel, and keep cool water staged to quench exothermic PMMA.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. توالی کنترل حرارت PMMA، حذف لایه چسبناک و سمان موقت', en: '7. Thermal PMMA Pacing, Oxygen-Layer Wipe & Temporary Luting' },
        body: {
          fa: '۱) تزریق بدون حباب در ماتریکس و نشاندن روی دندان عایق‌شده؛ ۲) در استفاده از PMMA در دندان زنده، خارج کردن و خنک‌کردن مکرر با آب سرد حین اوج گرمای پلیمریزاسیون (Rubber-stage)؛ ۳) پاک کردن لایه مهارشده اکسیژن روی Bis-Acryl با الکل پیش از پرداخت؛ ۴) سمان‌کردن با سمان موقت بدون اوژنول و پاک کردن تمام اضافات زیرلثه‌ای.',
          en: '1) Load matrix bubble-free and seat over lubricated abutment; 2) with exothermic PMMA on vital teeth, pump/remove repeatedly and cool in water before peak exotherm; 3) wipe Bis-Acryl oxygen-inhibited film with alcohol before trimming; 4) lute with eugenol-free temporary cement and clear sulcus completely.',
        },
        sourceIds: ['rosenstiel-prostho', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-tmp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. کنترل سلامت پاپیلا، مارجین بسته و اکلوژن غیرفعال', en: '8. Gingival Non-Blanching, Flush Margin & Occlusal QC' },
        body: {
          fa: 'مارجین روکش موقت باید کاملاً هم‌سطح خط خاتمه بدون اورهنگ و سفیدشدگی لثه باشد، نقاط تماس بین‌دندانی برای جلوگیری از جابه‌جایی دندان برقرار بوده و هیچ تماس زودرسی وجود نداشته باشد.',
          en: 'Provisional margins sit flush without gingival blanching or overhangs, proximal contacts prevent drifting, and centric/excursive contacts match surrounding dentition without interferences.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول گرمازدگی پالپ و لایه نازک Cavit', en: '9. Common Pulpal Overheating & Shallow-Cavit Errors' },
        body: {
          fa: 'نگه داشتن PMMA تا سفت‌شدن کامل داخل دهان روی دندان زنده (نکروز حرارتی پالپ)، گذاشتن Cavit در لایه بسیار نازک زیر ۲ میلی‌متر که سریع شسته می‌شود، و باقی ماندن اضافات سمان موقت زیر لثه.',
          en: 'Leaving polymerizing PMMA seated through peak heat on vital teeth (thermal pulp injury), placing thin <2 mm Cavit layers that wash out, and leaving subgingival temp cement.',
        },
        sourceIds: ['rosenstiel-prostho', 'phillips-materials'],
      },
      {
        id: 'mat-tmp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. ترمیم حباب لبه روکش موقت و آزادسازی از آندرکات', en: '10. Repairing Provisional Margin Voids & Managing Undercut Lock' },
        body: {
          fa: 'حباب کوچک مارجینال در Bis-Acryl پس از پاک کردن با الکل به راحتی با کامپوزیت فلو ترمیم و کیور می‌شود. اگر موقت در آندرکات قفل شد، بدون اهرم‌کردن شدید روی دندان، با برش ملایم باکولینگوال بخش سفت‌شده تقسیم و خارج شود.',
          en: 'Repair minor marginal voids in alcohol-wiped Bis-Acryl directly with flowable composite; if a provisional locks into undercuts, section gently rather than torquing the abutment.',
        },
        sourceIds: ['rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ایمنی استنشاقی منومر آکریل و پیشگیری از بلع روکش لق', en: '11. Acrylic Monomer Ventilation & Provisional Dislodgement Safety' },
        body: {
          fa: 'تهویه مناسب اتاق هنگام میکس پودر/مایع PMMA برای کاهش بخار متیل‌متاکریلات، جلوگیری از تماس مستقیم منومر آزاد با لثه، و اطمینان از استحکام گیر کافی روکش موقت برای پیشگیری از بلع یا آسپیراسیون.',
          en: 'Ventilate fumes when mixing PMMA liquid monomer, protect gingiva from chemical irritation, and verify sufficient provisional retention to prevent accidental dislodgement/aspiration.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-tmp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت نوع ماده و سمان موقت در پرونده جهت جلسه تحویل', en: '12. Charting Provisional Material & Temporary Cement Type' },
        body: {
          fa: 'ثبت نام ماده موقت (Cavit/IRM/Bis-Acryl) و سمان موقت بدون اوژنول یا اوژنول‌دار و تاریخ سفارش تحویل روکش دائمی در پرونده.',
          en: 'Document exact provisional material and temporary cement formulation (eugenol-free vs. ZOE) in the chart to guide definitive luting prep.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-tmp-p1', text: { fa: 'انتخاب ماده بدون اوژنول whenever ترمیم کامپوزیت یا سمان رزینی در مرحله بعد برنامه‌ریزی شده است', en: 'Select eugenol-free temporary material/cement whenever subsequent resin bonding is planned' }, critical: true },
      { id: 'mat-tmp-p2', text: { fa: 'اعمال جداکننده روی بیلدآپ‌های رزینی و بلوک‌آوت آندرکات‌ها پیش از تزریق Bis-Acryl یا PMMA', en: 'Lubricate fresh composite core buildups and block out undercuts prior to provisional resin insertion' } },
    ],
    procedureChecklist: [
      { id: 'mat-tmp-s1', text: { fa: 'پاک کردن لایه چسبناک مهارشده با اکسیژن روی Bis-Acryl با الکل پیش از پرداخت با فرز', en: 'Wipe tacky oxygen-inhibited film off Bis-Acryl using alcohol before bur trimming' }, sourceRef: 'rosenstiel-prostho' },
      { id: 'mat-tmp-s2', text: { fa: 'در کاربرد PMMA، خارج کردن و خنک‌کردن مکرر با آب سرد حین اگزوترم روی دندان زنده', en: 'When using PMMA on vital abutments, remove repeatedly and cool in water during peak exotherm' }, warning: { fa: 'گرمای پلیمریزاسیون PMMA داخل دهان می‌تواند به پالپ آسیب حرارتی جبران‌ناپذیر بزند.', en: 'Peak PMMA polymerization exotherm intraorally can cause thermal pulpal necrosis.' }, critical: true },
      { id: 'mat-tmp-s3', text: { fa: 'تراکم Cavit در ضخامت کافی با سطح مرطوب و رعایت زمان سخت‌شدن مطابق IFU', en: 'Condense Cavit to adequate depth with damp finish observing IFU setting time' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-tmp-s4', text: { fa: 'سمان‌کردن روکش موقت با سمان بدون اوژنول و پاکسازی کامل شیار لثوی و کنترل اکلوژن', en: 'Lute provisional with eugenol-free temporary cement, clear sulcus cleanly, and balance occlusion' }, sourceRef: 'rosenstiel-prostho' },
    ],
    qualityControl: [
      { fa: 'لثه سالم بدون سفیدشدگی، مارجین بسته بدون اورهنگ و اکلوژن بدون تماس پیش‌رس', en: 'Non-blanched gingiva, flush margins, tight contacts, and interference-free occlusion' },
    ],
    troubleshooting: [
      { fa: 'حباب لبه Bis-Acryl: پاکسازی با الکل، خشک‌کردن و ترمیم مستقیم با کامپوزیت فلو.', en: 'Marginal void in Bis-Acryl: wipe with alcohol, dry, and repair cleanly with flowable composite.' },
    ],
    documentation: [
      { fa: 'ثبت نوع ماده موقت و سمان موقت (بدون اوژنول/اوژنول‌دار) در پرونده بیمار', en: 'Record provisional material and temporary cement type (eugenol-free vs. ZOE) in chart' },
    ],
    safetyNotes: [
      { fa: 'زیر ترمیم‌ها یا سمان‌های رزینی از مواد حاوی اوژنول استفاده نکنید و هنگام سفت‌شدن PMMA از پالپ در برابر گرما محافظت کنید.', en: 'Avoid eugenol under planned resins and protect vital pulps from PMMA exothermic heat.' },
    ],
    commonMistakes: [
      { fa: 'باقی گذاشتن PMMA روی دندان زنده در اوج واکنش اگزوترم یا تزریق رزین موقت روی بیلدآپ بدون جداکننده.', en: 'Leaving PMMA seated during peak exotherm or pouring resin onto unlubricated fresh composite cores.' },
    ],
    sourceIds: ['phillips-materials', 'rosenstiel-prostho', 'cohen-endo', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['temporary materials', 'cavit', 'irm', 'bis-acryl', 'ترمیم موقت'],
  }),

  buildGuide({
    id: 'mat-cements-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-cements',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'مرجع جامع سمان‌های دندانی (کاربردهای بیس و ترمیم)', en: 'Dental Cements Overview (Bases & Restorative)' },
    englishTerminology: 'Glass Ionomer, Zinc Phosphate, ZOE & Polycarboxylate',
    summary: {
      fa: 'طبقه‌بندی سمان‌های متداول بر پایه واکنش اسید-باز (GIC، RMGI، زینک فسفات، پلی‌کربوکسیلات، ZOE)، آماده کردن اسلب شیشه‌ای خنک، تشخیص قوام لوتینگ در برابر بیس و جایگذاری در مرحله جلای سطحی.',
      en: 'Classification of acid-base cements (GIC, RMGI, zinc phosphate, polycarboxylate, ZOE), cool-slab spatulation, luting vs. base consistency, and glossy-stage insertion.',
    },
    description: {
      fa: 'طبقه‌بندی سمان‌های متداول دندانی از نظر واکنش اسید-باز، آزادسازی فلوراید، حساسیت به رطوبت و نسبت پودر به مایع.',
      en: 'Classification of conventional cements by setting chemistry, fluoride release, moisture sensitivity, and powder-liquid ratios.',
    },
    purpose: {
      fa: 'آماده‌سازی استاندارد سمان‌ها با قوام صحیح (Luting vs. Base consistency) بدون تخریب خواص فیزیکی ماده.',
      en: 'Guide accurate powder-liquid dispensing and spatulation for base vs. luting consistencies.',
    },
    difficulty: 'basic',
    estimatedMinutes: 12,
    icon: 'FlaskConical',
    indications: [
      { fa: 'سمان‌کردن روکش‌های متال/PFM، چسباندن بند ارتودنسی، قرار دادن بیس زیر ترمیم و ترمیم‌های GIC غیرآمالگامی', en: 'Conventional metal/PFM/band luting, protective cavity bases, and fluoride-releasing GIC restorative indications' },
    ],
    contraindications: [
      { fa: 'سمان کردن روکش‌های تمام‌سرامیک نازک نیمه‌شفاف با سمان اپک زینک فسفات یا کاربرد ZOE زیر رزین کامپوزیت', en: 'Luting translucent thin glass-ceramics with opaque zinc phosphate or placing ZOE directly under composite' },
    ],
    requiredInstruments: [
      { fa: 'اسلب شیشه‌ای خنک (برای زینک فسفات)، پد اختلاط غیرجذب‌کننده و اسپاتول استیل/پلاستیکی', en: 'Cool glass slab (for zinc phosphate), non-absorbent mixing pad & spatula' },
    ],
    instrumentRefs: ['inst-mirror-pliers'],
    materials: [
      { fa: 'گلاس آینومر متداول و تقویت‌شده با رزین (RMGI)', en: 'Conventional Glass Ionomer & RMGI' },
      { fa: 'زینک فسفات، پلی‌کربوکسیلات و زینک اکساید اوژنول', en: 'Zinc phosphate, polycarboxylate & ZOE' },
    ],
    materialRefs: ['mat-rmgi'],
    equipmentPreparation: [
      { fa: 'خنک و خشک کردن اسلب شیشه‌ای بالای نقطه شبنم (بدون تعریق سطحی) برای زینک فسفات و استفاده از اسپاتول پلاستیکی/تیتانیومی برای GIC (جلوگیری از سیاه شدن روی پد)', en: 'Chill and dry glass slab above dew point for zinc phosphate; stage plastic/non-abrasive spatula for GIC' },
    ],
    contentSections: [
      {
        id: 'mat-cem-sec-overview',
        domain: 'overview',
        title: { fa: '۱. شیمی واکنش اسید-باز در سمان‌های سنتی و گلاس‌آینومر', en: '1. Acid-Base Chemistry Across Conventional Cements' },
        body: {
          fa: 'سمان‌های سنتی از واکنش اسید-باز بین یک پودر قلیایی/شیشه‌ای و یک مایع اسیدی (اسید فسفریک در زینک فسفات، اسید پلی‌آکریلیک در پلی‌کربوکسیلات و گلاس آینومر، یا اوژنول در ZOE) تشکیل می‌شوند؛ بنابراین ثبات ابعاد و خواص نهایی مستقیماً به رعایت دقیق نسبت پودر به مایع و تکنیک اختلاط وابسته است.',
          en: 'Conventional cements set via acid-base reactions pairing basic oxides or fluoroaluminosilicate glass with acidic liquids (phosphoric acid, polyacrylic acid, or eugenol)—making strength and film thickness highly dependent on exact P:L ratio and spatulation.',
        },
        sourceIds: ['phillips-materials'],
      },
      {
        id: 'mat-cem-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای چسباندن (Luting) در برابر بیس و ترمیم', en: '2. Luting vs. Base vs. Fluoride-Releasing Restorative Roles' },
        body: {
          fa: 'نسبت پایین‌تر پودر/مایع (قوام کرمی کشسان) برای نشاندن روکش‌ها/بندها و ضخامت فیلم پایین <25 میکرون به کار می‌رود، در حالی که نسبت غلیظ‌تر خمیری به عنوان بیس استحکامی یا عایق حرارتی زیر آمالگام/کامپوزیت استفاده می‌شود؛ GIC و RMGI با باند شیمیایی به عاج و آزادسازی فلوراید، گزینه‌ای عالی در ترمیم نواحی پرخطر پوسیدگی هستند.',
          en: 'Lower P:L ratios yield creamy luting consistencies with low film thickness (<25 um), whereas thicker putty mixes serve as thermal/structural bases. GIC/RMGI provide chemical calcium chelation and fluoride release.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-cem-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. محدودیت‌های اسیدیته اولیه، شفافیت و تداخل اوژنول', en: '3. Pulpal Acidity, Opacity & Eugenol Restrictions' },
        body: {
          fa: 'اسیدیته اولیه بسیار پایین زینک فسفات در حفرات بسیار عمیق بدون لاینر می‌تواند تحریک پالپی ایجاد کند؛ ظاهر اپک آن در زیر ونیر یا سرامیک نازک زیبایی را خراب می‌کند؛ و اوژنول در ZOE زیر ترمیم رزینی ممنوع است.',
          en: 'Very low initial pH of zinc phosphate can irritate deep vital pulps without protective liners, its opacity darkens translucent glass-ceramics, and ZOE inhibits resin restorations.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-cem-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. تفاوت اسلب شیشه‌ای خنک با پد غیرجاذب و اسپاتول', en: '4. Cool Glass Slab vs. Non-Absorbent Pad Selection' },
        body: {
          fa: 'زینک فسفات به علت گرمای واکنش نیازمند سطح وسیع اسلب شیشه‌ای ضخیم و خنک است؛ گلاس آینومر و پلی‌کربوکسیلات روی پد روغنی/کاغذی غیرجاذب در مساحت محدود با اسپاتول پلاستیکی (یا استیل بدون خراش دادن ذرات شیشه) مخلوط می‌شوند.',
          en: 'Zinc phosphate demands a thick chilled glass slab with wide-area incremental spatulation; GIC and polycarboxylate are mixed rapidly in a small zone on non-absorbent coated pads.',
        },
        sourceIds: ['phillips-materials'],
      },
      {
        id: 'mat-cem-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. پیمانه‌گذاری استاندارد و کپسول‌های پیش‌دوزشده', en: '5. Accurate Scooping vs. Triturated Capsule Systems' },
        body: {
          fa: 'کپسول‌های آماده گلاس‌آینومر نسبت پودر/مایع ثابت و تکرارپذیر دارند؛ در نوع پودر و مایع دستی، پودر قبل از پیمانه کردن تکان داده شده، با تیغه اضافه‌برداری صاف و مایع دقیقاً عمود بر بطری چکانده می‌شود.',
          en: 'Encapsulated GIC eliminates hand-dispensing variability; for hand-mixed formulations, fluff powder, level scoops flat, and hold liquid dropper bottles vertically to eliminate air-bubble drops.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-cem-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. اجتناب از نقطه شبنم (Dew Point) روی اسلب و تاخیر چکاندن مایع', en: '6. Avoiding Slab Condensation & Premature Liquid Dispensing' },
        body: {
          fa: 'اگر اسلب شیشه‌ای زیادی سرد شود و عرق کند، رطوبت سطحی سرعت ست زینک فسفات را به هم زده و استحکام را کاهش می‌دهد. مایع GIC نیز باید درست در لحظه شروع میکس چکانده شود تا آب آن تبخیر نشود.',
          en: 'Never chill glass slabs below room dew point where condensation weakens cement; dispense polyacrylic liquid immediately prior to mixing to prevent water evaporation.',
        },
        sourceIds: ['phillips-materials'],
      },
      {
        id: 'mat-cem-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. تکنیک اختلاط اختصاصی هر سمان و نشاندن در فاز براق (Glossy)', en: '7. Agent-Specific Mixing & Glossy-Stage Insertion' },
        body: {
          fa: 'زینک فسفات: تقسیم پودر به ۴–۶ بخش کوچک و ادغام تدریجی در ۶۰–۹۰ ثانیه روی سطح وسیع اسلب خنک طبق IFU. پلی‌کربوکسیلات و GIC: اختلاط سریع طی ۳۰–۴۵ ثانیه در بخش کوچک و جایگذاری حتماً تا وقتی سطح براق (Glossy) است. محافظت لبه‌های GIC متداول با وارنیش یا باندینگ در برابر رطوبت/خشکی اولیه.',
          en: 'Zinc Phosphate: incorporate small powder increments incrementally over wide cool slab area per IFU. Polycarboxylate & GIC: spatulate rapidly in a confined area and seat immediately while surface remains glossy (before carboxyl groups react away); seal fresh conventional GIC against early water loss/gain.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-cem-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. تست رشته‌ای شدن لوتینگ در برابر خمیر بیس و کنترل جلا', en: '8. String-Out Luting Consistency & Gloss Check' },
        body: {
          fa: 'سمان لوتینگ با بلند کردن اسپاتول رشته‌ای به طول ~۲ سانتی‌متر کش آمده و می‌افتد؛ گلاس آینومر اگر مات و لاستیکی شده باشد فاقد گروه‌های کربوکسیل آزاد برای باند بوده و باید کنار گذاشته شود.',
          en: 'Luting mix stretches smoothly ~2 cm off the spatula before breaking; discard any dull/rubbery GIC or polycarboxylate mix that lost its surface gloss before seating.',
        },
        sourceIds: ['phillips-materials'],
      },
      {
        id: 'mat-cem-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول میکس یک‌جا و زمان پاکسازی اضافات', en: '9. Bulk Mixing & Mistimed Excess-Cement Cleanup Errors' },
        body: {
          fa: 'ریختن تمام پودر زینک فسفات به یک‌باره (اگزوترم شدید و کوتاه‌شدن زمان کار)، ادامه استفاده از GIC کدرشده، یا کندن اضافات زینک فسفات پیش از سخت‌شدن کامل (کندن سمان از زیر مارجین).',
          en: 'Dumping all zinc phosphate powder at once on a warm slab, seating matte GIC mixes, or pulling rubbery excess prematurely before IFU cleanup window.',
        },
        sourceIds: ['phillips-materials', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-cem-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع تعریق اسلب و تغییر شکل مایع گلاس‌آینومر', en: '10. Addressing Slab Condensation & Thickened Polyacrylic Liquid' },
        body: {
          fa: 'اسلب تعریق‌کرده با حوله خشک و کمی گرم شود؛ بطری مایع GIC که در اثر گذر زمان ژلی یا غلیظ شده دور انداخته شود (هرگز با آب رقیق نکنید).',
          en: 'Warm overly chilled slabs slightly above dew point and wipe dry; discard aged gelled polyacrylic acid bottles rather than diluting with tap water.',
        },
        sourceIds: ['phillips-materials'],
      },
      {
        id: 'mat-cem-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. حفاظت پالپی و پاکسازی کامل شیار لثوی', en: '11. Pulpal Protection & Subgingival Excess Clearance' },
        body: {
          fa: 'محافظت از پالپ عمیق زیر زینک فسفات با لاینر مناسب، و بررسی دقیق شیار لثوی با اکسپلورر و نخ گره‌دار پس از سفت شدن اولیه برای جلوگیری از التهاب لثه‌ای یا پریودنتال.',
          en: 'Protect deep vital dentin under zinc phosphate, and trace the gingival sulcus with explorer and knotted floss once set to remove all subgingival remnants.',
        },
        sourceIds: ['phillips-materials', 'rosenstiel-prostho'],
      },
      {
        id: 'mat-cem-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. مستندسازی نوع سمان، کاربرد (لوتینگ/بیس) و انقضا', en: '12. Recording Cement Type, Function & Expiration Check' },
        body: {
          fa: 'ثبت نوع دقیق سمان (زینک فسفات، پلی‌کربوکسیلات، GIC یا RMGI)، کاربرد (بیس یا سمان دائم) و پاکسازی مارجین‌ها در پرونده بیمار.',
          en: 'Document specific cement chemistry, application role (base vs. definitive luting), and verified clean sulcus in the clinical chart.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-cem-p1', text: { fa: 'پیمانه‌کردن دقیق پودر و مایع برای قوام لوتینگ یا بیس مطابق بروشور محصول (IFU)', en: 'Dispense exact powder-to-liquid ratio per manufacturer IFU for luting vs. base consistency' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'mat-cem-p2', text: { fa: 'آماده‌سازی اسلب خشک/خنک بالای نقطه شبنم (زینک فسفات) و چکاندن مایع GIC درست پیش از میکس', en: 'Verify condensation-free cool glass slab (zinc phosphate) and dispense GIC liquid immediately prior to spatulation' } },
    ],
    procedureChecklist: [
      { id: 'mat-cem-s1', text: { fa: 'زینک فسفات: افزودن پودر در بخش‌های کوچک روی سطح وسیع اسلب خنک در زمان IFU برای دفع گرما', en: 'Zinc Phosphate: incorporate small powder increments over wide cool slab per IFU' }, sourceRef: 'phillips-materials' },
      { id: 'mat-cem-s2', text: { fa: 'پلی‌کربوکسیلات و GIC: اختلاط سریع در بخش کوچک و جایگذاری تا وقتی سطح براق (Glossy) است', en: 'Polycarboxylate & GIC: mix rapidly in confined area and seat while surface remains glossy' }, materialRef: 'mat-rmgi', critical: true },
      { id: 'mat-cem-s3', text: { fa: 'پاکسازی اضافات سمان در مرحله توصیه‌شده IFU بدون تکان دادن ترمیم و بررسی شیار با نخ', en: 'Remove excess cement cleanly at IFU-specified stage without dislodging crown and floss sulcus' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-cem-s4', text: { fa: 'محافظت لبه‌های GIC متداول با وارنیش یا رزین محافظ در برابر رطوبت اولیه', en: 'Protect conventional GIC margins with varnish/coat against early salivary contamination' }, sourceRef: 'phillips-materials' },
    ],
    qualityControl: [
      { fa: 'قوام کرمی یکنواخت لوتینگ (کش‌آمدن رشته‌ای) یا خمیر منسجم بیس و شیار لثوی کاملاً تمیز', en: 'Smooth string-out luting consistency or non-crumbly base putty and spotless sulcus' },
    ],
    troubleshooting: [
      { fa: 'تعریق رطوبت روی اسلب خیلی سرد (Dew point): خشک کردن کامل اسلب در دمای کمی بالاتر پیش از پیمانه.', en: 'Condensation on chilled slab: warm slightly above dew point and wipe completely dry before mixing.' },
    ],
    documentation: [
      { fa: 'ثبت نوع سمان مصرفی، تاریخ انقضا و تایید پاکسازی کامل شیار لثوی در پرونده بیمار', en: 'Record cement type, expiration verification, and clean sulcus check in chart' },
    ],
    safetyNotes: [
      { fa: 'گلاس‌آینومر و پلی‌کربوکسیلات پس از مات‌شدن سطح قدرت باند خود را از دست می‌دهند؛ حتماً در حالت براق (Glossy) جایگذاری شوند.', en: 'Seat GIC and polycarboxylate while glossy—matte mixes lose chemical adhesion.' },
    ],
    commonMistakes: [
      { fa: 'مخلوط کردن یک‌جای زینک فسفات روی اسلب گرم، یا رقیق کردن مایع غلیظ‌شده GIC با آب.', en: 'Incorporating zinc phosphate powder all at once on warm slabs or diluting thickened GIC liquid with water.' },
    ],
    sourceIds: ['phillips-materials', 'rosenstiel-prostho', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['dental cements', 'glass ionomer', 'zinc phosphate', 'سمان دندانی'],
  }),

  buildGuide({
    id: 'mat-gutta-percha-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-gutta-percha',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'گوتاپرکا و پیپرپوینت (ضدعفونی و نگهداری)', en: 'Gutta-Percha & Paper Points Reference' },
    englishTerminology: 'Endodontic Obturation Cores & Absorbent Points',
    summary: {
      fa: 'ساختار و کدگذاری ISO/تغییری کن گوتاپرکا و پیپرپوینت استریل، جلوگیری از شکنندگی ناشی از اکسیداسیون/نور، و پروتکل استاندارد ضدعفونی سریع با NaOCl و آبکشی پیش از آبچوریشن.',
      en: 'Sizing, storage against oxidative brittleness, pre-obturation NaOCl disinfection + rinse protocol, and sterile handling for gutta-percha and absorbent paper points.',
    },
    description: {
      fa: 'ساختار کن گوتاپرکا، کدگذاری رنگی ISO، کنترل کالیبراسیون با اپکس گیج و ضدعفونی سطحی پیش از پرکردن ریشه.',
      en: 'Composition, ISO/taper sizing, endo-gauge calibration, and chairside NaOCl disinfection of gutta-percha cones.',
    },
    purpose: {
      fa: 'حفظ سلامت و انعطاف کن‌های گوتاپرکا و جلوگیری از آلودگی باکتریایی کانال حین خشک‌کردن و پرکردن ریشه.',
      en: 'Prevent brittle cone fracture and ensure aseptic handling during canal drying and obturation.',
    },
    difficulty: 'basic',
    estimatedMinutes: 8,
    icon: 'FlaskConical',
    indications: [
      { fa: 'خشک‌کردن کانال ریشه (پیپرپوینت استریل) و پرکردن هسته مرکزی کانال در دندان دائمی (گوتاپرکا)', en: 'Canal drying (sterile paper points) and solid-core permanent tooth root canal obturation (gutta-percha)' },
    ],
    contraindications: [
      { fa: 'اتوکلاو کردن کن‌های گوتاپرکا (باعث ذوب و تغییر شکل کامل می‌شود) و کاربرد گوتاپرکا در پالپکتومی دندان شیری (نیازمند خمیر جذبی است)', en: 'Steam autoclaving gutta-percha cones or using non-resorbable GP in primary tooth pulpectomies' },
    ],
    requiredInstruments: [
      { fa: 'اپکس گیج فلزی استریل و پنس قفل‌دار استریل اندو', en: 'Sterile metallic endo gauge & locking pliers' },
    ],
    instrumentRefs: ['inst-mirror-pliers', 'inst-endo-files'],
    materials: [
      { fa: 'کن گوتاپرکا (استاندارد ۰.۰۲ و متناسب با تیپر فایل‌های روتاری)', en: 'Gutta-percha cones (.02 ISO and matched rotary tapers)' },
      { fa: 'پیپرپوینت‌های استریل در سایزهای متناظر', en: 'Matched sterile absorbent paper points' },
      { fa: 'محلول هیپوکلریت سدیم برای ضدعفونی سطحی کن و الکل/سالین استریل برای آبکشی', en: 'NaOCl cone disinfection bath + sterile alcohol/saline rinse' },
    ],
    materialRefs: ['mat-naocl'],
    equipmentPreparation: [
      { fa: 'نگهداری جعبه‌های گوتاپرکا دور از نور خورشید و حرارت اتاق استریل و آماده‌سازی پنس استریل و چاهک کوچک NaOCl', en: 'Store GP boxes away from UV/heat and stage sterile locking pliers beside a clean NaOCl well' },
    ],
    contentSections: [
      {
        id: 'mat-gp-sec-overview',
        domain: 'overview',
        title: { fa: '۱. ترکیب شیمیایی گوتاپرکا و آسیب‌پذیری حرارتی/اکسیداتیو', en: '1. Gutta-Percha Composition & Oxidative Embrittlement' },
        body: {
          fa: 'کن گوتاپرکا تقریباً ۲۰٪ پلیمر ترانس-پلی‌ایزوپرن و ۶۰–۷۵٪ فیلر اکسید روی (برای استحکام و رادیواپاسیتی) همراه موم و رنگ‌دانه است. تماس با نور فرابنفش، هوا و گرما پلیمر را اکسید کرده و کن را سفید و شکننده می‌کند که در کانال یا حین خم شدن می‌شکند.',
          en: 'Dental gutta-percha cones comprise ~20% trans-polyisoprene matrix and ~60–75% zinc oxide filler. Exposure to UV light, oxygen, or heat oxidizes the matrix, rendering cones chalky and brittle.',
        },
        sourceIds: ['cohen-endo', 'phillips-materials'],
      },
      {
        id: 'mat-gp-sec-indications',
        domain: 'indications',
        title: { fa: '۲. کاربردهای پیپرپوینت استریل و کن گوتاپرکا', en: '2. Clinical Roles of Absorbent Paper Points & GP Cones' },
        body: {
          fa: 'پیپرپوینت استریل (تا ۱ میلی‌متر بالای طول کارکرد یا دقیق بدون عبور به پریاپیکال) برای ارزیابی خونریزی/ترشح و خشک‌کردن کانال پیش از سیلر، و کن گوتاپرکای ضدعفونی‌شده برای پرکردن دائمی ریشه در تک‌کن، تراکم جانبی یا گرم استفاده می‌شود.',
          en: 'Use sterile paper points gently to verify bleeding cessation and dry canals prior to sealer placement; pair calibrated, disinfected gutta-percha cones with sealer for cold or warm permanent obturation.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-gp-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت اتوکلاو گوتاپرکا و کاربرد در دندان شیری', en: '3. Prohibitions: Steam Autoclaving & Primary Teeth' },
        body: {
          fa: 'گوتاپرکا در دمای اتوکلاو ذوب و غیرقابل استفاده می‌شود؛ ضدعفونی آن صرفاً شیمیایی (با NaOCl) است. در دندان‌های شیری نیز کن گوتاپرکا همراه ریشه جذب نمی‌شود و مسیر رویش دندان دائمی را منحرف می‌کند (خمیر جذبی الزامی است).',
          en: 'Never steam-autoclave GP cones (melts/deforms); disinfect chemically only. Never obturate primary canals with gutta-percha because it will not resorb alongside physiologic root exfoliation.',
        },
        sourceIds: ['cohen-endo', 'aapd-manual'],
      },
      {
        id: 'mat-gp-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اپکس گیج، پنس قفل‌دار استریل و قیچی/تیغ بیستوری', en: '4. Endo Gauge, Sterile Locking Pliers & Clean Trimming Blades' },
        body: {
          fa: 'به دلیل تلورانس تولید کارخانه‌ای در قطر نوک کن‌ها، سایز مستر کن پیش از تست در دهان روی اپکس گیج استریل کالیبره می‌شود تا گیر اپیکال دقیق (Tug-back) حاصل گردد.',
          en: 'Because manufacturing tolerances vary slightly across cone batches, always calibrate the master cone tip diameter on a sterile endo gauge and trim cleanly with a sterile scalpel blade if needed.',
        },
        sourceIds: ['cohen-endo'],
      },
      {
        id: 'mat-gp-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. بسته‌های استریل پیپرپوینت در برابر جعبه‌های غیراستریل کن', en: '5. Sterile Paper Point Packs vs. Non-Sterile GP Boxes' },
        body: {
          fa: 'پیپرپوینت‌ها باید از بسته‌های سلز شده و استریل‌کارخانه‌ای (با پلمپ سالم) یا اتوکلاوشده برداشته شوند، در حالی که جعبه‌های کن گوتاپرکا اغلب استریل نیستند و پیش از تماس با کانال نیازمند ضدعفونی سطحی هستند.',
          en: 'Retrieve paper points solely from sealed sterile cell-packs (or autoclaved cassettes), whereas factory-bulk GP boxes are non-sterile and require chairside NaOCl cone disinfection.',
        },
        sourceIds: ['cohen-endo', 'cdc-infection'],
      },
      {
        id: 'mat-gp-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. نگهداری در محیط خنک و تاریک و جداسازی میز کار استریل', en: '6. Cool Dark Storage & Aseptic Chairside Dispensing' },
        body: {
          fa: 'بستن درپوش جعبه‌ها بلافاصله پس از برداشت کن با پنس استریل (نه دستکش کار!) و نگهداری در کشوی خنک دور از یونیت یا اتوکلاو.',
          en: 'Dispense cones exclusively with sterile locking pliers (never clinical gloves) and keep storage boxes tightly closed in cool dark drawers away from sterilizer exhaust.',
        },
        sourceIds: ['cohen-endo', 'cdc-infection'],
      },
      {
        id: 'mat-gp-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. پروتکل ضدعفونی کن در NaOCl، آبکشی کریستال‌ها و تست تاگ‌بک', en: '7. Chairside NaOCl Disinfection, Crystal Rinse & Tug-Back Sequence' },
        body: {
          fa: '۱) تست انعطاف‌پذیری کن با خم ملایم (رد کن‌های شکننده)؛ ۲) کالیبراسیون روی اپکس گیج استریل و تست طول/تاگ‌بک؛ ۳) غوطه‌وری کوتاه کن گوتاپرکا در چاهک NaOCl برای ضدعفونی؛ ۴) آبکشی فوری با الکل ۷۰٪ یا سالین استریل و خشک‌کردن روی گاز استریل برای پاک کردن کریستال‌های نمکی کلر؛ ۵) نگهداری در گاز استریل تا نشاندن با سیلر.',
          en: '1) Flex-test cone pliability; 2) calibrate on sterile gauge and verify tug-back; 3) immerse master/accessory GP cones briefly in NaOCl chairside well; 4) rinse immediately with 70% alcohol or sterile saline and dry on sterile gauze to remove NaOCl crystals; 5) place cleanly with sealer.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-gp-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. سطح عاری از کریستال نمکی، انعطاف‌پذیری و استریل پیپرپوینت', en: '8. Crystal-Free Surface, Pliability & Paper Point Sterility QC' },
        body: {
          fa: 'سطح کن خشک‌شده باید مات و صاف بدون کریستال سفید کلر (که بین کن و سیلر فاصله و ریزنشت ایجاد می‌کند) باشد؛ پیپرپوینت‌های رهاشده روی سینی باز نباید به جعبه برگردانده شوند.',
          en: 'Dried GP cones must appear smooth and completely free of white NaOCl salt crystals that degrade sealer interfacial seal; never return unused paper points from a tray back into stock.',
        },
        sourceIds: ['cohen-endo'],
      },
      {
        id: 'mat-gp-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای متداول نگهداری، کریستال NaOCl و تماس دستکش', en: '9. Common Storage, Salt-Crystal & Glove-Contact Errors' },
        body: {
          fa: 'برداشتن کن و پیپرپوینت با انگشتان دستکش (آلوده‌شدن کانال)، خشک کردن مستقیم کن NaOCl بدون آبکشی با الکل/سالین، و گذاشتن جعبه گوتا کنار پنجره آفتاب‌گیر.',
          en: 'Picking up GP or paper points with gloved fingers, skipping the post-NaOCl alcohol/saline crystal rinse, and storing GP boxes near sunlit windows or sterilizers.',
        },
        sourceIds: ['cohen-endo', 'cdc-infection'],
      },
      {
        id: 'mat-gp-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع نبود تاگ‌بک با سایز اسمی و کن‌های شکننده قدیمی', en: '10. Adjusting Missing Tug-Back & Retiring Brittle Stock' },
        body: {
          fa: 'اگر کن اسمی بدون گیر از انتها عبور می‌کند یا به طول نمی‌رسد، به جای زور زدن، با کالیبراسیون ۰.۵ تا ۱ میلی‌متری روی اپکس گیج با تیغ استریل نوک را تنظیم یا سایز فایل را تایید کنید؛ کل جعبه کن‌های شکننده باید دور ریخته شود.',
          en: 'If a nominal cone lacks tug-back, confirm canal preparation and incrementally trim 0.5–1 mm on a sterile endo gauge with a fresh blade; discard any box showing brittle snap fracture.',
        },
        sourceIds: ['cohen-endo'],
      },
      {
        id: 'mat-gp-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. ایمنی شیمیایی و پرهیز از عبور پیپرپوینت از فورامن اپیکال', en: '11. Avoiding Overextension & Ensuring Aseptic Canal Drying' },
        body: {
          fa: 'پیپرپوینت و گوتاپرکا نباید با فشار به داخل بافت پریاپیکال رانده شوند؛ برای کنترل طول، نقطه مرجع تاجی روی پیپرپوینت با پنس علامت‌گذاری می‌شود تا باعث تحریک یا خونریزی مجدد اپیکال نگردد.',
          en: 'Mark working length on paper points with pliers to avoid perforating into periapical tissue and triggering fresh bleeding prior to obturation.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-gp-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت سایز مستر کن و تیپر در گزارش درمان ریشه', en: '12. Charting Master Cone Size, Taper & Working Length' },
        body: {
          fa: 'درج سایز مستر کن گوتاپرکا، تیپر (.04/.06 یا .02)، طول کارکرد و تایید رادیوگرافیک نشست مستر کن در پرونده بیمار.',
          en: 'Record master GP cone size, taper, working length, and master-cone radiographic verification in the endodontic chart.',
        },
        sourceIds: ['cohen-endo', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-gp-p1', text: { fa: 'تست انعطاف کن با خم ملایم (رد کن‌های سفیدشده/شکننده) و برداشت با پنس استریل', en: 'Flex-test GP cone gently (discard brittle cones) and retrieve exclusively with sterile pliers' }, critical: true },
      { id: 'mat-gp-p2', text: { fa: 'انتخاب پیپرپوینت از بسته استریل پلمپ‌دار و کالیبره کردن مستر کن روی اپکس گیج استریل', en: 'Open sealed sterile paper point pack and calibrate master cone tip on sterile endo gauge' }, sourceRef: 'cohen-endo' },
    ],
    procedureChecklist: [
      { id: 'mat-gp-s1', text: { fa: 'ضدعفونی سطحی کن گوتاپرکا با غوطه‌وری کوتاه در ظرف NaOCl پیش از جایگذاری', en: 'Immerse GP cones briefly in NaOCl chairside disinfection well before obturation' }, materialRef: 'mat-naocl', sourceRef: 'cohen-endo', critical: true },
      { id: 'mat-gp-s2', text: { fa: 'آبکشی سریع کن ضدعفونی‌شده با الکل یا سالین استریل و خشک کردن روی گاز برای حذف کریستال کلر', en: 'Rinse disinfected cone promptly with sterile alcohol/saline and dry on sterile gauze to clear NaOCl crystals' }, sourceRef: 'cohen-endo' },
      { id: 'mat-gp-s3', text: { fa: 'جلوگیری از تماس دستکش با کن و پیپرپوینت در تمام مراحل کار', en: 'Handle strictly with sterile forceps without glove contact throughout drying and obturation' }, instrumentRef: 'inst-mirror-pliers', sourceRef: 'cdc-infection' },
      { id: 'mat-gp-s4', text: { fa: 'نگهداری جعبه‌ها با درب محکم در فضای خنک و تاریک دور از حرارت اتوکلاو', en: 'Keep GP boxes tightly sealed in cool dark storage away from heat/UV' }, sourceRef: 'phillips-materials' },
    ],
    qualityControl: [
      { fa: 'انعطاف کامل کن گوتاپرکا، سطح صاف بدون کریستال کلر و حفظ استریلیتی پیپرپوینت‌ها', en: 'Pliable crystal-free GP surfaces and uncontaminated sterile paper points' },
    ],
    troubleshooting: [
      { fa: 'نبود تاگ‌بک با سایز اسمی: اصلاح دقیق نوک کن روی اپکس گیج استریل با تیغ بیستوری نو.', en: 'Missing tug-back: incrementally trim cone tip cleanly via sterile endo gauge and fresh scalpel.' },
    ],
    documentation: [
      { fa: 'ثبت سایز مستر کن، تیپر و نوع سیلر در گزارش درمان ریشه بیمار', en: 'Log master GP cone size/taper and sealer in endodontic chart note' },
    ],
    safetyNotes: [
      { fa: 'کن گوتاپرکا هرگز نباید اتوکلاو شود و در دندان‌های شیری جایگزین خمیر جذبی نمی‌شود؛ کن NaOCl-زده همیشه قبل از سیلر آبکشی شود.', en: 'Never autoclave GP cones or use in primary pulpectomies; always rinse NaOCl off cones before obturation.' },
    ],
    commonMistakes: [
      { fa: 'استفاده از کن‌های قدیمی شکننده، لمس کن/پیپرپوینت با دستکش یا آبکشی نکردن NaOCl از سطح کن.', en: 'Using brittle UV-aged cones, touching cones/paper points with gloves, or skipping the NaOCl rinse.' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'phillips-materials', 'cdc-infection', 'aapd-manual', 'local-clinic-protocol-unverified'],
    tags: ['gutta percha', 'paper points', 'obturation', 'گوتاپرکا'],
  }),

  buildGuide({
    id: 'mat-endo-sealers-guide',
    specialtyId: 'dental-materials',
    subcategoryId: 'mat-endo-sealers',
    guideType: 'material',
    reviewStatus: 'needs-clinical-review',
    title: { fa: 'سیلرهای اندودانتیکس (اپوکسی رزین، بایوسرامیک و ZOE)', en: 'Endodontic Sealers Comparison' },
    englishTerminology: 'Epoxy Resin, Bioceramic & ZOE Sealers',
    summary: {
      fa: 'انتخاب علمی سیلر بر پایه شرایط خشک یا مرطوب کانال، سازگاری با تکنیک آبچوریشن گرم/سرد، حفاظت در برابر اکستروژن عصبی، و جلوگیری از مهار سمان‌های رزینی در ترمیم پست فایبر.',
      en: 'Selecting epoxy resin, calcium-silicate bioceramic, or ZOE sealers by canal moisture needs, thermal compatibility, extrusion safety, and future fiber-post resin bonding.',
    },
    description: {
      fa: 'تفاوت خصوصیات، زمان کار، حلالیت، رطوبت مورد نیاز، قابلیت درمان مجدد و تداخل اوژنول با سمان‌های رزینی در پست.',
      en: 'Comparing epoxy resin, calcium-silicate bioceramic, and ZOE sealers across setting moisture needs, retreatability, and adhesive post impact.',
    },
    purpose: {
      fa: 'انتخاب سیلر هماهنگ با روش آبچوریشن (سرد، گرم یا تک‌کن) و طرح ترمیم تاجی بعدی (پست و کور).',
      en: 'Align sealer chemistry with obturation technique, canal moisture control, and planned post/core bonding.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    icon: 'FlaskConical',
    indications: [
      { fa: 'پرکردن فضاهای ریز بین کن گوتاپرکا و دیواره عاجی و مهروموم توبول‌ها در آبچوریشن ریشه دندان دائمی', en: 'Sealing gutta-percha-to-dentin interfaces and lateral portals during permanent root canal obturation' },
    ],
    contraindications: [
      { fa: 'کاربرد سیلر اوژنول‌دار قبل از چسباندن فوری پست فایبر با رزین یا اعمال حرارت بالا روی سیلرهای حساس به گرما بر خلاف IFU', en: 'Using ZOE sealers before immediate adhesive fiber-post bonding or high-heat compaction with heat-sensitive sealers contrary to IFU' },
    ],
    requiredInstruments: [
      { fa: 'اسلب شیشه‌ای استریل و اسپاتول، یا سرنگ آماده بایوسرامیک با نوک‌های استریل تک‌بارمصرف', en: 'Sterile glass slab & spatula, or premixed bioceramic syringe with single-use tips' },
    ],
    instrumentRefs: ['inst-endo-files'],
    materials: [
      { fa: 'سیلر اپوکسی رزین دو خمیری (مثل AH Plus)', en: 'Two-paste epoxy resin sealer (e.g., AH Plus)' },
      { fa: 'سیلر کلسیم سیلیکات بایوسرامیک آماده', en: 'Premixed calcium-silicate bioceramic sealer' },
      { fa: 'سیلرهای پایه زینک اکساید اوژنول (با ملاحظه تداخل رزینی)', en: 'Zinc oxide-eugenol based sealers' },
    ],
    materialRefs: ['mat-mta'],
    equipmentPreparation: [
      { fa: 'کنترل تاریخ انقضا، استریلیتی اسلب و اسپاتول اپوکسی یا خروج روان خمیر بایوسرامیک پیش از ورود به کانال', en: 'Check expiration, stage sterile slab/spatula for epoxy, and test premixed bioceramic tip flow outside the tooth' },
    ],
    contentSections: [
      {
        id: 'mat-seal-sec-overview',
        domain: 'overview',
        title: { fa: '۱. سه خانواده اصلی سیلرهای ریشه در اندودانتیکس معاصر', en: '1. Three Core Endodontic Sealer Chemistries' },
        body: {
          fa: 'سیلرهای اپوکسی رزین (مثل AH Plus) حلالیت بسیار پایین، سیل ابعادی عالی و سازگاری با تراکم گرم/سرد دارند؛ سیلرهای کلسیم سیلیکات بایوسرامیک زیست‌سازگار و هیدروفیل بوده و در تکنیک تک‌کن یا هیدرولیک کاربرد گسترده‌ای دارند؛ سیلرهای ZOE قدیمی‌ترند اما از نظر تکنیکی ارزان‌تر و قابل حل‌ترند، با این محدودیت که اوژنول رزین را مهار می‌کند.',
          en: 'Epoxy resin sealers (e.g., AH Plus) deliver low solubility and broad cold/warm technique compatibility; premixed tricalcium-silicate bioceramics offer bioactivity and hydraulic sealing; ZOE sealers remain economical and retreatable yet release resin-inhibiting eugenol.',
        },
        sourceIds: ['cohen-endo', 'phillips-materials'],
      },
      {
        id: 'mat-seal-sec-indications',
        domain: 'indications',
        title: { fa: '۲. تطبیق سیلر با روش آبچوریشن و نیاز پست فایبر', en: '2. Matching Sealer to Obturation Mode & Post-Core Plan' },
        body: {
          fa: 'اگر ترمیم بعدی نیازمند باندینگ فوری پست فایبر با سمان رزینی یا بیلدآپ چسبنده داخل محفظه پالپ است، اپوکسی یا بایوسرامیک فاقد اوژنول ارجحیت دارند. برای تکنیک‌های گرم عمودی نیز حتماً پایداری حرارتی سیلر طبق IFU تایید شود.',
          en: 'Choose eugenol-free epoxy or bioceramic sealers whenever immediate adhesive fiber-post bonding or resin core buildup is planned; confirm thermal stability in IFU prior to warm vertical compaction.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-seal-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ناسازگاری‌های شیمیایی، رطوبتی و سختی درمان مجدد', en: '3. Moisture Sensitivity, Retreatability & Post-Space Limits' },
        body: {
          fa: 'سیلر اپوکسی داخل کانال خیس باند نمی‌شود؛ برعکس، بایوسرامیک برای واکنش هیدراتاسیون به رطوبت توبول عاجی نیاز دارد و خشک‌کردن بیش‌ازحد (مثل الکل شدید) ست شدن آن را به تاخیر می‌اندازد. همچنین پرکردن کامل فضای پست احتمالی با بایوسرامیک سخت، ایجاد فضای پست با دریل را در ویزیت بعدی دشوارتر می‌کند.',
          en: 'Epoxy fails in wet canals, whereas bioceramics rely on dentinal tubule moisture for hydration (over-drying with alcohol delays set). Excessive hard bioceramic set without gutta-percha core also complicates future post-space drilling or retreatment.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-seal-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۴. اسلب استریل، لنتولو یا تیپ‌های انعطاف‌پذیر تحویل', en: '4. Sterile Mixing Slabs, Lentulos & Delivery Tips' },
        body: {
          fa: 'در تحویل سیلر با سرنگ، تیپ تحویل هرگز نباید در دیواره کانال قفل یا فیکس شود؛ تیپ چند میلی‌متر کوتاه‌تر از طول کارکرد قرار گرفته و ضمن عقب کشیدن سرنگ مقدار کمی سیلر رها می‌شود.',
          en: 'Never wedge delivery tips into canal walls; hold syringes several millimeters short of working length and express small amounts while withdrawing.',
        },
        sourceIds: ['cohen-endo', 'manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-seal-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۵. اهمیت اختلاط دقیق ۱:۱ اپوکسی و درپوش‌گذاری فوری بایوسرامیک', en: '5. Accurate 1:1 Epoxy Ratios & Immediate Bioceramic Recapping' },
        body: {
          fa: 'در سیلرهای دو خمیری اپوکسی (خمیر A و B)، نسبت مساوی و اختلاط یکدست بدون رگه رنگی لازم است؛ سرنگ بایوسرامیک در تماس با هوا رطوبت جذب کرده و خشک می‌شود لذا بلافاصله پس از مصرف درپوش محکم گذاشته می‌شود.',
          en: 'Mix equal 1:1 lengths of epoxy paste A and B to uniform streak-free consistency; recap premixed bioceramic syringes immediately after dispensing to prevent moisture hardening in the barrel.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-seal-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۶. آماده‌سازی دیواره کانال و الکل پاکسازی محفظه پالپ', en: '6. Wall Preparation & Chamber Cleanup Setup' },
        body: {
          fa: 'حذف اسمیر لایر با شستشوی نهایی NaOCl/EDTA پیش از خشک‌کردن و آماده‌کردن پلت پنبه الکلی (برای پاک کردن اپوکسی) یا پنبه مرطوب آب استریل (برای پاک کردن بایوسرامیک) در محفظه پالپ.',
          en: 'Complete final NaOCl/EDTA smear-layer removal before drying, and stage alcohol pellets (for epoxy) or sterile water-dampened cotton (for bioceramic) to clean the pulp chamber.',
        },
        sourceIds: ['cohen-endo'],
      },
      {
        id: 'mat-seal-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۷. تنظیم رطوبت کانال، پوشش کم‌حجم دیواره‌ها و پاکسازی تاج', en: '7. Moisture Tailoring, Thin Wall Coating & Coronal Cleanup' },
        body: {
          fa: '۱) خشک‌کردن کانال متناسب با سیلر (کاملاً خشک برای اپوکسی؛ حذف آب آزاد ولی مرطوب طبیعی عاج برای بایوسرامیک)؛ ۲) اختلاط یا آزمایش جریان سرنگ؛ ۳) آغشتن آرام دیواره و مستر کن با لایه نازک سیلر (سیلر پرکننده فضاهای جانبی است نه جایگزین گوتاپرکا)؛ ۴) قطع گوتاپرکا در مدخل و پاکسازی کامل اتاق پالپ تا زیر CEJ برای پیشگیری از تغییر رنگ یا اختلال باند کامپوزیت.',
          en: '1) Tailor dryness to chemistry (bone-dry for epoxy vs. moist tubules without pooling for bioceramics); 2) mix/bleed sealer cleanly; 3) coat walls and master cone sparingly; 4) sear GP cleanly at orifices and scrub pulp chamber walls spotless for coronal adhesive seal.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-seal-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۸. همگنی سیلر و پاکسازی کامل دیواره اتاق پالپ', en: '8. Homogeneous Mix & Spotless Pulp Chamber QC' },
        body: {
          fa: 'تایید اختلاط بدون حباب/رگه و نبود هیچ بقایای سیلر روی دیواره‌های مینا/عاج اتاق پالپ زیر لنز، پیش از قرار دادن پانسمان یا ترمیم باندشونده.',
          en: 'Verify homogeneous streak-free mix and completely clean chamber dentin/enamel walls prior to coronal orifice seal or composite core placement.',
        },
        sourceIds: ['cohen-endo'],
      },
      {
        id: 'mat-seal-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۹. خطاهای اکستروژن پرفشار و تداخل با سمان پست', en: '9. Pressure Extrusion & Post-Space Interference Mistakes' },
        body: {
          fa: 'تزریق پرفشار سرنگ بایوسرامیک تا انتهای کانال (فوران به فضای پریاپیکال یا کانال عصبی)، استفاده از ZOE پیش از پست فایبر رزینی، و رها کردن بقایای سیلر اپوکسی در اتاق پالپ.',
          en: 'Wedging bioceramic tips apically (extruding sealer beyond apex), placing ZOE before adhesive fiber posts, and leaving epoxy smears on coronal pulp chamber walls.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-seal-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۰. رفع گرفتگی سر تیپ بایوسرامیک', en: '10. Clearing Blocked Premixed Bioceramic Syringe Tips' },
        body: {
          fa: 'در صورت سفت‌شدن خمیر داخل تیپ یک‌بارمصرف بایوسرامیک، هرگز تیپ را با آب نشویید یا به دهانه سرنگ فشار نیاورید؛ تیپ تعویض و نوک سرنگ تمیز شده و خروج یکنواخت تست شود.',
          en: 'If paste hardens inside a disposable bioceramic tip, never rinse tips or force the plunger; replace with a fresh sterile tip after gently clearing any dried crust at the syringe nozzle.',
        },
        sourceIds: ['manufacturer-ifu-unverified'],
      },
      {
        id: 'mat-seal-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۱. حفاظت کانال مندیبولار و سینوس ماگزیلاری از اکستروژن', en: '11. Nerve & Sinus Neurotoxicity Protection Against Extrusion' },
        body: {
          fa: 'عبور حجم زیاد سیلر (به‌ویژه اپوکسی/آلدئیدی/اژنولی یا فشار بالا) از اپکس دندان‌های خلفی فک پایین در مجاورت کانال آلوئولار تحتانی می‌تواند آسیب شیمیایی یا فشاری شدید به عصب وارد کند.',
          en: 'Extruding substantial sealer volumes beyond posterior apices near the inferior alveolar canal or maxillary sinus risks chemical/mechanical neurotoxicity or sinusitis.',
        },
        sourceIds: ['cohen-endo', 'ingle-endo'],
      },
      {
        id: 'mat-seal-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۲. ثبت نام و شیمی سیلر برای طرح پست یا درمان مجدد آینده', en: '12. Charting Exact Sealer Brand & Chemistry' },
        body: {
          fa: 'ثبت دقیق نام تجاری و کلاس شیمیایی سیلر در پرونده بیمار جهت اطلاع درمانگر ترمیمی (نیاز شستشوی فضای پست) یا اندودنتیست بعدی در صورت نیاز به درمان مجدد.',
          en: 'Document exact sealer brand and chemical class (epoxy vs. bioceramic vs. ZOE) in the chart to guide future post-space prep or retreatment.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      { id: 'mat-seal-p1', text: { fa: 'تایید سازگاری سیلر با تکنیک آبچوریشن (سرد/تک‌کن/گرم) در IFU محصول', en: 'Confirm sealer compatibility with planned cold vs. warm obturation method per IFU' }, sourceRef: 'manufacturer-ifu-unverified', critical: true },
      { id: 'mat-seal-p2', text: { fa: 'انتخاب سیلر فاقد اوژنول (اپوکسی/بایوسرامیک) در صورت برنامه‌ریزی پست فایبر یا بیلدآپ رزینی', en: 'Select eugenol-free sealer whenever adhesive fiber-post or resin core bonding is planned' }, sourceRef: 'cohen-endo' },
    ],
    procedureChecklist: [
      { id: 'mat-seal-s1', text: { fa: 'تنظیم رطوبت کانال متناسب با شیمی سیلر (خشک کامل برای اپوکسی؛ بدون آب آزاد ولی مرطوب عاجی برای بایوسرامیک)', en: 'Match canal dryness to sealer chemistry (bone-dry for epoxy vs. naturally moist tubules without pooling for bioceramics)' }, sourceRef: 'cohen-endo', critical: true },
      { id: 'mat-seal-s2', text: { fa: 'اختلاط همگن دو خمیر اپوکسی (۱:۱) یا تست جریان سرنگ آماده مطابق بروشور (IFU)', en: 'Mix epoxy pastes homogeneously (1:1) or bleed premixed syringe tip cleanly per IFU' }, sourceRef: 'manufacturer-ifu-unverified' },
      { id: 'mat-seal-s3', text: { fa: 'پوشش نازک دیواره‌ها و مستر کن بدون قفل کردن تیپ سرنگ یا تزریق پرفشار به اپکس', en: 'Coat canal walls sparingly without wedging delivery tips or over-extruding past the apex' }, warning: { fa: 'تزریق سرنگ بایوسرامیک در حالت قفل‌شده می‌تواند سیلر را به فضای پریاپیکال یا کانال عصبی براند.', en: 'Wedging delivery tips forces sealer into periapical spaces or nerve canals.' }, sourceRef: 'ingle-endo', critical: true },
      { id: 'mat-seal-s4', text: { fa: 'بستن فوری درپوش سرنگ بایوسرامیک و پاکسازی کامل اتاق پالپ (الکل برای اپوکسی، پنبه مرطوب برای بایوسرامیک)', en: 'Recap premixed syringes promptly and scrub pulp chamber clean of all sealer remnants' }, sourceRef: 'cohen-endo' },
    ],
    qualityControl: [
      { fa: 'اختلاط یکدست بدون حباب و پاکسازی کامل اتاق پالپ زیر خط لثه برای حفظ رنگ و باند تاج', en: 'Homogeneous streak-free sealer mix and spotless pulp chamber walls for coronal seal' },
    ],
    troubleshooting: [
      { fa: 'سفت شدن تیپ بایوسرامیک: هرگز تیپ را نشویید و فشار ندهید؛ تیپ نو نصب و خروج خمیر روی پد آزمایش شود.', en: 'Clogged bioceramic tip: fit fresh sterile tip and test paste extrusion on a pad rather than forcing or rinsing.' },
    ],
    documentation: [
      { fa: 'ثبت کلاس شیمیایی و برند سیلر در پرونده بیمار جهت برنامه‌ریزی پست یا درمان مجدد آینده', en: 'Log exact sealer chemistry and brand in patient record for future post-space or retreatment planning' },
    ],
    safetyNotes: [
      { fa: 'اپوکسی نیازمند کانال خشک و بایوسرامیک نیازمند رطوبت توبولی کنترل‌شده است؛ از تزریق پرفشار نزدیک کانال مندیبولار اکیداً بپرهیزید.', en: 'Epoxy needs dry canals while bioceramics need tubule moisture; avoid forceful extrusion near the IAN canal.' },
    ],
    commonMistakes: [
      { fa: 'استفاده از سیلر ZOE پیش از پست فایبر رزینی یا رها کردن لکه اپوکسی روی دیواره تاج.', en: 'Placing ZOE sealers prior to resin fiber-post cementation or leaving epoxy on coronal chamber walls.' },
    ],
    sourceIds: ['cohen-endo', 'ingle-endo', 'phillips-materials', 'manufacturer-ifu-unverified', 'local-clinic-protocol-unverified'],
    tags: ['endo sealers', 'bioceramic', 'epoxy', 'ah plus', 'سیلر اندو'],
  }),
];
