import { LocalizedText } from '../types/clinical';

export interface FdiToothInfo {
  fdi: string;
  quadrant: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  isPrimary: boolean;
  name: LocalizedText;
  arch: LocalizedText;
  side: LocalizedText;
  rootsNote: LocalizedText;
}

export interface DentalSurfaceTerm {
  code: string;
  name: LocalizedText;
  englishTerm: string;
  description: LocalizedText;
}

export interface ToothAnatomyLayer {
  id: string;
  name: LocalizedText;
  englishTerm: string;
  summary: LocalizedText;
  clinicalNote: LocalizedText;
}

export interface QuickInstrumentTerm {
  name: LocalizedText;
  englishTerm: string;
  role: LocalizedText;
}

export interface QuickMaterialTerm {
  term: LocalizedText;
  englishTerm: string;
  explanation: LocalizedText;
}

export interface DentalAbbreviation {
  abbr: string;
  full: string;
  meaning: LocalizedText;
}

const PERMANENT_POSITIONS: Array<{
  pos: number;
  fa: string;
  en: string;
  rootsUpper: LocalizedText;
  rootsLower: LocalizedText;
}> = [
  {
    pos: 1,
    fa: 'سانترال (پیش میانی)',
    en: 'Central Incisor',
    rootsUpper: { fa: 'معمولاً ۱ ریشه / ۱ کانال', en: 'Typically 1 root / 1 canal' },
    rootsLower: { fa: '۱ ریشه (گاهی ۲ کانال باکولینگوال)', en: '1 root (occasionally 2 canals)' },
  },
  {
    pos: 2,
    fa: 'لترال (پیش کناری)',
    en: 'Lateral Incisor',
    rootsUpper: { fa: 'معمولاً ۱ ریشه (احتمال خمیدگی دیستوپالاتال)', en: 'Typically 1 root (distopalatal curve)' },
    rootsLower: { fa: '۱ ریشه (۱ یا ۲ کانال)', en: '1 root (1–2 canals)' },
  },
  {
    pos: 3,
    fa: 'کانین (نیش)',
    en: 'Canine',
    rootsUpper: { fa: '۱ ریشه بلند و محکم', en: '1 long, sturdy root' },
    rootsLower: { fa: 'معمولاً ۱ ریشه (به‌ندرت ۲ ریشه)', en: 'Usually 1 root (rarely 2)' },
  },
  {
    pos: 4,
    fa: 'پرمولر اول (آسیای کوچک اول)',
    en: 'First Premolar',
    rootsUpper: { fa: 'اغلب ۲ ریشه (باکال و پالاتال)', en: 'Often 2 roots (buccal & palatal)' },
    rootsLower: { fa: 'معمولاً ۱ ریشه / ۱ یا ۲ کانال', en: 'Usually 1 root / 1–2 canals' },
  },
  {
    pos: 5,
    fa: 'پرمولر دوم (آسیای کوچک دوم)',
    en: 'Second Premolar',
    rootsUpper: { fa: 'معمولاً ۱ ریشه (گاهی ۲ کانال)', en: 'Usually 1 root (1–2 canals)' },
    rootsLower: { fa: '۱ ریشه و ۱ کانال غالب', en: '1 root, predominantly 1 canal' },
  },
  {
    pos: 6,
    fa: 'مولر اول (آسیای بزرگ اول)',
    en: 'First Molar',
    rootsUpper: { fa: '۳ ریشه (مزیوباکال با احتمال MB2، دیستوباکال، پالاتال)', en: '3 roots (MB with frequent MB2, DB, P)' },
    rootsLower: { fa: '۲ ریشه (مزیال با ۲ کانال، دیستال با ۱ یا ۲ کانال)', en: '2 roots (M: 2 canals, D: 1–2 canals)' },
  },
  {
    pos: 7,
    fa: 'مولر دوم (آسیای بزرگ دوم)',
    en: 'Second Molar',
    rootsUpper: { fa: '۳ ریشه (احتمال همجوشی ریشه‌ها)', en: '3 roots (possible fusion)' },
    rootsLower: { fa: '۲ ریشه (احتمال کانال C-شکل)', en: '2 roots (possible C-shaped canal)' },
  },
  {
    pos: 8,
    fa: 'مولر سوم (دندان عقل)',
    en: 'Third Molar',
    rootsUpper: { fa: 'آناتومی متغیر ریشه', en: 'Variable root morphology' },
    rootsLower: { fa: 'آناتومی متغیر، مجاورت با کانال مندیبولار', en: 'Variable morphology; proximity to IAN' },
  },
];

const PRIMARY_POSITIONS: Array<{ pos: number; fa: string; en: string }> = [
  { pos: 1, fa: 'سانترال شیری', en: 'Primary Central Incisor' },
  { pos: 2, fa: 'لترال شیری', en: 'Primary Lateral Incisor' },
  { pos: 3, fa: 'کانین شیری', en: 'Primary Canine' },
  { pos: 4, fa: 'مولر اول شیری', en: 'Primary First Molar' },
  { pos: 5, fa: 'مولر دوم شیری', en: 'Primary Second Molar' },
];

function buildPermanentTeeth(): FdiToothInfo[] {
  const quadMeta: Record<1 | 2 | 3 | 4, { upper: boolean; arch: LocalizedText; side: LocalizedText }> = {
    1: {
      upper: true,
      arch: { fa: 'فک بالا (ماگزیلا)', en: 'Maxillary Arch (Upper)' },
      side: { fa: 'سمت راست بیمار', en: "Patient's Right" },
    },
    2: {
      upper: true,
      arch: { fa: 'فک بالا (ماگزیلا)', en: 'Maxillary Arch (Upper)' },
      side: { fa: 'سمت چپ بیمار', en: "Patient's Left" },
    },
    3: {
      upper: false,
      arch: { fa: 'فک پایین (مندیبل)', en: 'Mandibular Arch (Lower)' },
      side: { fa: 'سمت چپ بیمار', en: "Patient's Left" },
    },
    4: {
      upper: false,
      arch: { fa: 'فک پایین (مندیبل)', en: 'Mandibular Arch (Lower)' },
      side: { fa: 'سمت راست بیمار', en: "Patient's Right" },
    },
  };

  const result: FdiToothInfo[] = [];
  ([1, 2, 3, 4] as const).forEach((q) => {
    const meta = quadMeta[q];
    PERMANENT_POSITIONS.forEach((p) => {
      result.push({
        fdi: `${q}${p.pos}`,
        quadrant: q,
        isPrimary: false,
        name: { fa: p.fa, en: p.en },
        arch: meta.arch,
        side: meta.side,
        rootsNote: meta.upper ? p.rootsUpper : p.rootsLower,
      });
    });
  });
  return result;
}

function buildPrimaryTeeth(): FdiToothInfo[] {
  const quadMeta: Record<5 | 6 | 7 | 8, { arch: LocalizedText; side: LocalizedText }> = {
    5: {
      arch: { fa: 'فک بالا — شیری', en: 'Maxillary Primary' },
      side: { fa: 'سمت راست بیمار', en: "Patient's Right" },
    },
    6: {
      arch: { fa: 'فک بالا — شیری', en: 'Maxillary Primary' },
      side: { fa: 'سمت چپ بیمار', en: "Patient's Left" },
    },
    7: {
      arch: { fa: 'فک پایین — شیری', en: 'Mandibular Primary' },
      side: { fa: 'سمت چپ بیمار', en: "Patient's Left" },
    },
    8: {
      arch: { fa: 'فک پایین — شیری', en: 'Mandibular Primary' },
      side: { fa: 'سمت راست بیمار', en: "Patient's Right" },
    },
  };

  const result: FdiToothInfo[] = [];
  ([5, 6, 7, 8] as const).forEach((q) => {
    const meta = quadMeta[q];
    PRIMARY_POSITIONS.forEach((p) => {
      result.push({
        fdi: `${q}${p.pos}`,
        quadrant: q,
        isPrimary: true,
        name: { fa: p.fa, en: p.en },
        arch: meta.arch,
        side: meta.side,
        rootsNote: {
          fa: 'دندان شیری؛ ریشه‌ها واگرا و در حال محافظت از جوانه دندان دائمی زیرین',
          en: 'Primary dentition; flared roots cradling underlying permanent successor',
        },
      });
    });
  });
  return result;
}

export const FDI_PERMANENT_TEETH: FdiToothInfo[] = buildPermanentTeeth();
export const FDI_PRIMARY_TEETH: FdiToothInfo[] = buildPrimaryTeeth();

export const DENTAL_SURFACE_TERMS: DentalSurfaceTerm[] = [
  {
    code: 'M',
    name: { fa: 'مزیال', en: 'Mesial' },
    englishTerm: 'Mesial (M)',
    description: {
      fa: 'سطح دندان که رو به خط وسط قوس دندانی (Midline) قرار دارد.',
      en: 'Proximal surface facing toward the dental midline.',
    },
  },
  {
    code: 'D',
    name: { fa: 'دیستال', en: 'Distal' },
    englishTerm: 'Distal (D)',
    description: {
      fa: 'سطح دندان که دور از خط وسط قوس دندانی قرار دارد.',
      en: 'Proximal surface facing away from the dental midline.',
    },
  },
  {
    code: 'B / F',
    name: { fa: 'باکال / لبیال (فیشیال)', en: 'Buccal / Labial' },
    englishTerm: 'Buccal (B) / Labial (La)',
    description: {
      fa: 'سطح بیرونی رو به گونه (در خلفی) یا رو به لب (در قدامی).',
      en: 'Outer surface facing the cheek (posterior) or lips (anterior).',
    },
  },
  {
    code: 'L / P',
    name: { fa: 'لینگوال / پالاتال', en: 'Lingual / Palatal' },
    englishTerm: 'Lingual (L) / Palatal (P)',
    description: {
      fa: 'سطح داخلی رو به زبان (فک پایین) یا کام (فک بالا).',
      en: 'Inner surface facing the tongue (mandible) or palate (maxilla).',
    },
  },
  {
    code: 'O',
    name: { fa: 'اکلوزال', en: 'Occlusal' },
    englishTerm: 'Occlusal (O)',
    description: {
      fa: 'سطح جونده دندان‌های خلفی (پرمولرها و مولرها).',
      en: 'Chewing surface of posterior premolars and molars.',
    },
  },
  {
    code: 'I',
    name: { fa: 'اینسایزال', en: 'Incisal' },
    englishTerm: 'Incisal (I)',
    description: {
      fa: 'لبه برنده دندان‌های قدامی (سانترال، لترال و کانین).',
      en: 'Cutting edge of anterior incisors and canines.',
    },
  },
  {
    code: 'MOD',
    name: { fa: 'ترکیبی مزیو-اکلوزو-دیستال', en: 'Mesio-Occluso-Distal' },
    englishTerm: 'MOD Surface Notation',
    description: {
      fa: 'حفره یا ترمیم سه‌سطحی شامل سطوح مزیال، اکلوزال و دیستال.',
      en: 'Three-surface involvement covering mesial, occlusal, and distal.',
    },
  },
];

export const TOOTH_ANATOMY_LAYERS: ToothAnatomyLayer[] = [
  {
    id: 'enamel',
    name: { fa: 'مینا', en: 'Enamel' },
    englishTerm: 'Enamel',
    summary: {
      fa: 'سخت‌ترین بافت معدنی بدن (حدود ۹۶٪ هیدروکسی‌آپاتیت) پوشاننده تاج کلینیکی دندان.',
      en: 'Hardest mineralized tissue (~96% hydroxyapatite) covering the anatomical crown.',
    },
    clinicalNote: {
      fa: 'اسید اچ فسفریک روی مینا قوی‌ترین باند میکرومکانیکی را در ترمیم‌های کامپوزیتی ایجاد می‌کند.',
      en: 'Phosphoric acid etching produces the highest micromechanical bond strength on enamel.',
    },
  },
  {
    id: 'dentin',
    name: { fa: 'عاج', en: 'Dentin' },
    englishTerm: 'Dentin',
    summary: {
      fa: 'بافت زنده زیر مینا و سمنتوم شامل توبول‌های عاجی حاوی زوائد ادنتوبلاست‌ها (~۷۰٪ معدنی).',
      en: 'Vital tubular tissue beneath enamel and cementum (~70% mineral).',
    },
    clinicalNote: {
      fa: 'از خشک کردن بیش از حد عاج جلوگیری کنید تا فیبرهای کلاژن کلاپس نکنند و حساسیت پس از ترمیم رخ ندهد.',
      en: 'Avoid over-drying dentin to preserve collagen network and reduce postoperative sensitivity.',
    },
  },
  {
    id: 'pulp',
    name: { fa: 'پالپ (حجره و کانال)', en: 'Dental Pulp' },
    englishTerm: 'Pulp Chamber & Root Canals',
    summary: {
      fa: 'بافت همبند نرم حاوی عروق خونی، اعصاب حسی و سلول‌های ادنتوبلاست مسئول تغذیه و دفاع دندان.',
      en: 'Neurovascular connective tissue responsible for vitality, sensory feedback, and dentinogenesis.',
    },
    clinicalNote: {
      fa: 'حفظ شاخک‌های پالپ و فاصله ایمن تا سقف حجره در تراش عمیق مانع اکسپوژر ناخواسته می‌شود.',
      en: 'Respect pulp horn anatomy during deep caries excavation to avoid iatrogenic exposure.',
    },
  },
  {
    id: 'cementum',
    name: { fa: 'سمنتوم', en: 'Cementum' },
    englishTerm: 'Cementum',
    summary: {
      fa: 'لایه کلسیفیه نازک پوشاننده سطح ریشه که محل اتصال الیاف پریودنتال (PDL) به دندان است.',
      en: 'Thin mineralized layer covering the root surface for periodontal ligament attachment.',
    },
    clinicalNote: {
      fa: 'در جرم‌گیری و تسطیح سطح ریشه از برداشتن بیش از حد سمنتوم و عاج ریشه پرهیز کنید.',
      en: 'Use controlled instrumentation during root planing to preserve healthy root structure.',
    },
  },
  {
    id: 'pdl',
    name: { fa: 'رباط پریودنتال (PDL)', en: 'Periodontal Ligament' },
    englishTerm: 'Periodontal Ligament (PDL)',
    summary: {
      fa: 'الیاف کلاژنی متصل‌کننده سمنتوم ریشه به استخوان آلوئولار با نقش جذب شوک و حس عمقی.',
      en: 'Fibrous suspensory ligament connecting cementum to alveolar bone with proprioception.',
    },
    clinicalNote: {
      fa: 'اتساع فضای PDL در رادیوگرافی می‌تواند نشانه ترومای اکلوزال یا التهاب پری‌اپیکال باشد.',
      en: 'Radiographic widening may indicate occlusal trauma or periapical inflammation.',
    },
  },
  {
    id: 'alveolar-bone',
    name: { fa: 'استخوان آلوئولار و لثه', en: 'Alveolar Bone & Gingiva' },
    englishTerm: 'Alveolar Bone & Gingival Sulcus',
    summary: {
      fa: 'استخوان حفره‌دار نگهدارنده ریشه (Lamina Dura در گرافی) و لثه محافظ مارجین.',
      en: 'Tooth-supporting socket bone (lamina dura) and protective gingival collar.',
    },
    clinicalNote: {
      fa: 'سالم بودن Lamina Dura در رادیوگرافی و عمق شیار لثوی زیر ۳ میلی‌متر شاخص‌های سلامت پریودنتال هستند.',
      en: 'Intact lamina dura and ≤3 mm sulcus depth are key baselines in periodontal evaluation.',
    },
  },
];

export const COMMON_INSTRUMENT_NAMES: QuickInstrumentTerm[] = [
  { name: { fa: 'آینه دهانی', en: 'Mouth Mirror' }, englishTerm: 'Front-Surface Mirror', role: { fa: 'دید غیرمستقیم، کنار زدن بافت و تابش نور', en: 'Indirect vision, retraction, illumination' } },
  { name: { fa: 'سوند اکسپلورر', en: 'Dental Explorer' }, englishTerm: 'Shepherd Hook / #23 Explorer', role: { fa: 'بررسی مارجین ترمیم و پوسیدگی', en: 'Tactile margin & surface inspection' } },
  { name: { fa: 'پنس کاتن‌پلیر', en: 'Cotton Pliers' }, englishTerm: 'Locking / Non-locking Dressing Forceps', role: { fa: 'انتقال گلوله پنبه، کاغذ خشک‌کن و اقلام کوچک', en: 'Transferring cotton pellets & paper points' } },
  { name: { fa: 'پروب پریودنتال', en: 'Periodontal Probe' }, englishTerm: 'UNC-15 / WHO Probe', role: { fa: 'سنجش عمق پاکت و خونریزی حین پروب', en: 'Pocket depth & bleeding assessment' } },
  { name: { fa: 'اسکوپ اکسکاویتور', en: 'Spoon Excavator' }, englishTerm: 'Spoon Excavator', role: { fa: 'برداشتن عاج پوسیده نرم با کنترل دستی', en: 'Manual removal of soft carious dentin' } },
  { name: { fa: 'قلم کامپوزیت', en: 'Composite Placement Instrument' }, englishTerm: 'Gold/Titanium Non-Stick Instrument', role: { fa: 'تطبیق و فرم‌دهی لایه‌های رزین کامپوزیت', en: 'Adapting and contouring composite resin' } },
  { name: { fa: 'برنیشر توپی', en: 'Ball Burnisher' }, englishTerm: 'Ball Burnisher', role: { fa: 'تطبیق ماتریکس یا فرم‌دهی شیار اکلوزال', en: 'Burnishing matrix bands & occlusal anatomy' } },
  { name: { fa: 'کارور هولن‌بک', en: 'Hollenback Carver' }, englishTerm: 'Hollenback Carver', role: { fa: 'تراشیدن زوایا و اضافات آمالگام یا رزین', en: 'Carving interproximal & occlusal anatomy' } },
  { name: { fa: 'اکسپلورر اندو DG-16', en: 'DG-16 Endodontic Explorer' }, englishTerm: 'DG-16 Explorer', role: { fa: 'یافتن دهانه کانال‌های ریشه', en: 'Locating root canal orifices' } },
  { name: { fa: 'فورسپس کلمپ رابردم', en: 'Rubber Dam Clamp Forceps' }, englishTerm: 'Brewer / Ivory Forceps', role: { fa: 'قراردادن و برداشتن ایمن کلمپ روی دندان', en: 'Placing & removing rubber dam clamps' } },
  { name: { fa: 'پریوتوم و الواتور', en: 'Periotome & Elevator' }, englishTerm: 'Luxating Elevator / Periotome', role: { fa: 'قطع الیاف PDL و لق کردن کنترل‌شده ریشه', en: 'Controlled PDL severing & root luxation' } },
  { name: { fa: 'سرنگ آسپیراسیون', en: 'Aspirating Syringe' }, englishTerm: 'Harpoon Aspirating Syringe', role: { fa: 'تزریق ایمن بی‌حسی موضعی با تست آسپیراسیون', en: 'Safe local anesthetic delivery with aspiration' } },
];

export const MATERIAL_TERMINOLOGY_CARDS: QuickMaterialTerm[] = [
  { term: { fa: 'زمان کار (Working Time)', en: 'Working Time' }, englishTerm: 'Working Time', explanation: { fa: 'مدت‌زمانی پس از شروع اختلاط که ماده هنوز قابلیت شکل‌پذیری و جایگذاری بدون افت خواص دارد.', en: 'Interval after mixing begins during which the material remains workable.' } },
  { term: { fa: 'زمان سخت‌شدن (Setting Time)', en: 'Setting Time' }, englishTerm: 'Setting Time', explanation: { fa: 'مدت‌زمان لازم تا تکمیل واکنش سخت‌شدن اولیه و رسیدن به ثبات شکلی.', en: 'Duration required for the material to reach its clinically set state.' } },
  { term: { fa: 'حساسیت به رطوبت', en: 'Moisture Sensitivity' }, englishTerm: 'Hydrophobic vs Hydrophilic', explanation: { fa: 'مواد رزینی هیدروفوبیک نیازمند ایزولاسیون خشک هستند؛ گلاس آینومرها تحمل نسبی رطوبت سطحی دارند.', en: 'Resin systems require strict dry isolation; GICs are comparatively moisture-tolerant.' } },
  { term: { fa: 'رادیواپسیتی', en: 'Radiopacity' }, englishTerm: 'Radiopacity', explanation: { fa: 'قابلیت دیده شدن ماده در رادیوگرافی برای افتراق از پوسیدگی راجعه یا بررسی سیل کانال.', en: 'Visibility on radiographs to differentiate restorations from recurrent caries.' } },
  { term: { fa: 'انقباض پلیمریزاسیون', en: 'Polymerization Shrinkage' }, englishTerm: 'Polymerization Shrinkage Stress', explanation: { fa: 'کاهش حجم رزین حین لایت کیور؛ با تکنیک لایه‌گذاری کنترل‌شده (Incremental) کاهش می‌یابد.', en: 'Volumetric contraction during light-curing; mitigated via incremental placement.' } },
  { term: { fa: 'لایه اسمیر (Smear Layer)', en: 'Smear Layer' }, englishTerm: 'Smear Layer', explanation: { fa: 'لایه میکروسکوپی بقایای آلی و معدنی پس از تراش؛ با اچ اسید یا EDTA اصلاح یا حذف می‌شود.', en: 'Microscopic debris film formed during cutting; modified or removed via etchants or EDTA.' } },
  { term: { fa: 'ماده بیوسرامیک', en: 'Bioceramic Material' }, englishTerm: 'Calcium Silicate Bioceramic', explanation: { fa: 'مواد زیست‌سازگار بر پایه سیلیکات کلسیم (مانند MTA) با خاصیت سیل‌کنندگی در محیط مرطوب.', en: 'Biocompatible calcium silicate cements capable of setting in moist environments.' } },
  { term: { fa: 'تست استحکام باند (SBS)', en: 'Bond Strength' }, englishTerm: 'Shear / Microtensile Bond Strength', explanation: { fa: 'میزان چسبندگی مکانیکی و شیمیایی سیستم ادهزیو به مینا و عاج.', en: 'Resistance of adhesive interface to debonding forces on enamel/dentin.' } },
];

export const DENTAL_ABBREVIATIONS: DentalAbbreviation[] = [
  { abbr: 'FDI', full: 'Fédération Dentaire Internationale', meaning: { fa: 'سیستم بین‌المللی شماره‌گذاری دو رقمی دندان‌ها', en: 'Two-digit international tooth numbering system' } },
  { abbr: 'RCT', full: 'Root Canal Therapy', meaning: { fa: 'درمان ریشه (اندودانتیکس)', en: 'Endodontic root canal treatment' } },
  { abbr: 'WL', full: 'Working Length', meaning: { fa: 'طول کارکرد کانال ریشه', en: 'Root canal working length' } },
  { abbr: 'IANB', full: 'Inferior Alveolar Nerve Block', meaning: { fa: 'بلاک عصب آلوئولار تحتانی', en: 'Mandibular regional nerve block' } },
  { abbr: 'PDL', full: 'Periodontal Ligament', meaning: { fa: 'رباط نگه‌دارنده دندان', en: 'Suspensory ligament around root' } },
  { abbr: 'CEJ', full: 'Cementoenamel Junction', meaning: { fa: 'محل اتصال سمنتوم و مینا', en: 'Anatomical junction of crown enamel & root cementum' } },
  { abbr: 'BOP', full: 'Bleeding on Probing', meaning: { fa: 'خونریزی حین پروب کردن شیار لثوی', en: 'Indicator of gingival inflammation' } },
  { abbr: 'CAL', full: 'Clinical Attachment Level', meaning: { fa: 'سطح چسبندگی بالینی پریودنتال', en: 'Distance from CEJ to base of periodontal pocket' } },
  { abbr: 'PA / BW', full: 'Periapical / Bitewing Radiograph', meaning: { fa: 'گرافی تک‌دندان (پری‌اپیکال) و بایت‌وینگ', en: 'Periapical and interproximal bitewing radiographs' } },
  { abbr: 'PFM', full: 'Porcelain Fused to Metal', meaning: { fa: 'روکش فلز-سرامیک', en: 'Metal-ceramic crown restoration' } },
  { abbr: 'SSC', full: 'Stainless Steel Crown', meaning: { fa: 'روکش استنلس استیل کودکان', en: 'Preformed pediatric stainless steel crown' } },
  { abbr: 'GIC / RMGI', full: 'Glass Ionomer / Resin-Modified GI', meaning: { fa: 'سمان گلاس آینومر معمولی و تقویت‌شده با رزین', en: 'Conventional and resin-modified glass ionomer cements' } },
  { abbr: 'PVS', full: 'Polyvinyl Siloxane', meaning: { fa: 'ماده قالب‌گیری سیلیکون افزایشی دقیق', en: 'Addition silicone impression elastomer' } },
  { abbr: 'NaOCl', full: 'Sodium Hypochlorite', meaning: { fa: 'هیپوکلریت سدیم (محلول شستشودهنده کانال)', en: 'Primary tissue-dissolving endodontic irrigant' } },
  { abbr: 'EDTA', full: 'Ethylenediaminetetraacetic Acid', meaning: { fa: 'شلاته‌کننده کلسیم جهت حذف لایه اسمیر غیرآلی', en: 'Chelating agent for inorganic smear layer removal' } },
  { abbr: 'CHX', full: 'Chlorhexidine Gluconate', meaning: { fa: 'ضدعفونی‌کننده دهانشویه یا شستشو', en: 'Antiseptic antimicrobial rinse/irrigant' } },
  { abbr: 'MTA', full: 'Mineral Trioxide Aggregate', meaning: { fa: 'سمان بیوسرامیک سیلیکات کلسیم', en: 'Bioactive calcium silicate repair cement' } },
  { abbr: 'IFU', full: 'Instructions For Use', meaning: { fa: 'دستورالعمل رسمی کارخانه سازنده محصول', en: 'Manufacturer official product usage documentation' } },
  { abbr: 'ASA', full: 'American Society of Anesthesiologists', meaning: { fa: 'طبقه‌بندی وضعیت فیزیکی و ریسک سیستمیک بیمار', en: 'Physical status risk classification system' } },
  { abbr: 'PPE', full: 'Personal Protective Equipment', meaning: { fa: 'تجهیزات حفاظت فردی کنترل عفونت', en: 'Gloves, mask, eye shield, and protective gown' } },
];
