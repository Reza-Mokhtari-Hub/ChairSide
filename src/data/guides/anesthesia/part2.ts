import { ClinicalGuide } from '../../../types/clinical';
import { buildGuide } from '../factory';

export const ANESTHESIA_GUIDES_PART2: ClinicalGuide[] = [
  buildGuide({
    id: 'anesth-max-dose',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-max-dose',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مرجع حداکثر دوز مجاز بی‌حسی موضعی (MRD)',
      en: 'Maximum Recommended Dose (MRD) Reference',
    },
    englishTerminology: 'Verified Local Anesthetic & Epinephrine Limits',
    description: {
      fa: 'محاسبه دوزهای حداکثر بر اساس وزن و سقف مطلق بزرگسالان مطابق ملامد، هاس (Haas 2002) و استاندارد AAPD برای پیشگیری از سمیت سیستمیک (LAST)، همراه با محدودیت اپی‌نفرین قلبی و هشدارهای FDA برای بنزوکائین.',
      en: 'Weight-based and absolute maximum local anesthetic dose calculations per Malamed, Haas (2002), and AAPD references to prevent LAST, paired with cardiac vasoconstrictor caps and FDA benzocaine methemoglobinemia precautions.',
    },
    summary: {
      fa: 'قانون قطعی: همیشه میزان مجاز وزن‌محور (kg × mg/kg) با سقف مطلق دارو و همچنین تفاوت جدول‌های مرجع (محدودیت محافظه‌کارانه در بیماران خاص) مقایسه شده و عدد کمتر ملاک قرار می‌گیرد.',
      en: 'Compute weight-based ceiling (kg × mg/kg), compare against absolute max mg and conservative reference tables (e.g., Malamed vs. FDA labels), adopt the lower threshold, and enforce cardiac epinephrine caps.',
    },
    purpose: {
      fa: 'محاسبه دقیق سقف مجاز داروی بی‌حسی و وازوکانستریکتور پیش از تزریق برای پیشگیری از مسمومیت سیستمیک (LAST) و متهموگلوبینمی.',
      en: 'Calculate safe upper anesthetic and vasoconstrictor limits prior to injection to prevent LAST and methemoglobinemia.',
    },
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: 'Syringe',
    indications: [
      { fa: 'پیش از هر تزریق بی‌حسی در کودکان، بیماران کم‌وزن، سالمندان یا جلسات طولانی نیازمند چند کارپول', en: 'Before every local anesthetic administration in pediatric, low-weight, geriatric, or multi-quadrant sessions' },
    ],
    contraindications: [
      { fa: 'محصولات بدون نسخه بنزوکائین (OTC) در کودکان زیر ۲ سال به دلیل خطر متهموگلوبینمی کشنده طبق هشدار FDA (2018) اکیداً ممنوع هستند', en: 'OTC oral benzocaine products are contraindicated in children <2 years per FDA (2018) due to fatal methemoglobinemia risk' },
      { fa: 'سابقه آلرژی قطعی تاییدشده، متهموگلوبینمی مادرزادی (پریلوکائین/بنزوکائین) یا نارسایی شدید کبدی بدون کاهش دوز', en: 'Confirmed true amide allergy, congenital methemoglobinemia (avoid prilocaine/benzocaine), or severe unadjusted hepatic disease' },
    ],
    patientFactors: [
      { fa: 'در بیماران قلبی ASA III/IV، سقف اپی‌نفرین ۰.۰۴ میلی‌گرم (۲ کارپول ۱:۱۰۰,۰۰۰) بوده و باید کمترین حجم موثر با آهستگی تزریق شود', en: 'Cardiac-compromised ASA III/IV patients require restricting epinephrine to 0.04 mg/visit (~2 cartridges 1:100k) and minimum effective volume' },
      { fa: 'در کودکان زیر ۴ سال استفاده از آرتیکائین ۴٪ طبق برچسب FDA توصیه نمی‌شود و دوز کل همیشه دقیقاً بر پایه وزن بدن (kg) محاسبه می‌گردد', en: '4% Articaine is not recommended in children under 4 years per FDA labeling; always compute total pediatric dose strictly by body weight (kg)' },
      { fa: 'در سالمندان یا اختلال شدید کبدی/کلیوی، کاهش کلیرانس دارو نیازمند کاهش سقف تجمعی و احتیاط در تزریق‌های مکرر است', en: 'Geriatric, hepatic, or renal impairment slows drug clearance and warrants conservative dose reduction and slow administration' },
    ],
    requiredInstruments: [
      { fa: 'ترازو یا ثبت دقیق وزن بیمار (کیلوگرم)', en: 'Verified patient body weight record (kg)' },
      { fa: 'محاسبه‌گر دوز بی‌حسی کنار یونیت (در داشبورد برنامه)', en: 'Chairside anesthetic dose calculator (on Dashboard)' },
    ],
    materials: [
      { fa: 'لیدوکائین ۲٪ + اپی‌نفرین: ۷.۰ mg/kg تا سقف مطلق ۵۰۰ mg (در جدول برخی راهنماهای FDA با یا بدون تفاوت جزئی بین ملامد و هاس 2002 محافظه‌کارانه‌تر در نظر گرفته می‌شود؛ ۳۶ mg در کارپول ۱.۸ mL)', en: '2% Lidocaine w/ epi: 7.0 mg/kg, abs max 500 mg (36 mg per 1.8 mL cartridge; check FDA vs. Malamed tables per Haas 2002)' },
      { fa: 'آرتیکائین ۴٪ + اپی‌نفرین: ۷.۰ mg/kg (۷۲ mg در کارپول ۱.۸ mL؛ توجه به تفاوت سقف مطلق ۵۰۰ mg در بزرگسال و ممنوعیت زیر ۴ سال)', en: '4% Articaine w/ epi: 7.0 mg/kg (72 mg per 1.8 mL cartridge; commonly capped at 500 mg in healthy adults)' },
      { fa: 'مپیواکائین ۳٪ ساده یا ۲٪ با لوونوردفرین: ۶.۶ mg/kg، سقف مطلق ۴۰۰ mg (۳٪ = ۵۴ mg/کارپول)', en: 'Mepivacaine 3% plain / 2% w/ levonordefrin: 6.6 mg/kg, abs max 400 mg (3% = 54 mg/cartridge)' },
      { fa: 'پریلوکائین ۴٪: ۸.۰ mg/kg، سقف مطلق ۶۰۰ mg (۷۲ mg/کارپول) و بوپیواکائین ۰.۵٪: ۲.۰ mg/kg، سقف FDA تا ۹۰ mg (۹ mg/کارپول)', en: 'Prilocaine 4%: 8.0 mg/kg, abs max 600 mg (72 mg/cartridge); Bupivacaine 0.5%: 2.0 mg/kg, FDA abs max 90 mg (9 mg/cartridge)' },
      { fa: 'سقف اپی‌نفرین: بیمار سالم ۰.۲ mg در جلسه (~۱۱ کارپول ۱:۱۰۰,۰۰۰)؛ بیمار قلبی پرخطر ۰.۰۴ mg (~۲ کارپول ۱:۱۰۰,۰۰۰)', en: 'Epinephrine limits: Healthy 0.2 mg/appt (~11 cartridges 1:100k); Cardiac-compromised 0.04 mg (~2 cartridges 1:100k)' },
    ],
    equipmentPreparation: [
      { fa: 'تایید وزن به‌روز بیمار پیش از تزریق و استفاده از ماشین‌حساب وزن‌محور دوز بی‌حسی و کارت مرجع اورژانس LAST در کلینیک', en: 'Confirm current weight on calibrated scale and verify MRD via chairside calculator alongside clinic LAST emergency readiness' },
    ],
    contentSections: [
      {
        id: 'anesth-dose-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اصول محاسبه وزن‌محور و جلوگیری از LAST', en: '1. Weight-Based MRD Logic & LAST Prevention' },
        body: {
          fa: 'مسمومیت سیستمیک بی‌حسی موضعی (LAST) نتیجه عبور غلظت پلاسمایی دارو از آستانه تحمل CNS/قلب در اثر دوز کل بیش از حد یا تزریق ناخواسته داخل عروقی است. محاسبه همزمان بر پایه وزن بدن (mg/kg) و سقف مطلق دارو به همراه محدودیت اپی‌نفرین این خطر را کنترل می‌کند.',
          en: 'Local Anesthetic Systemic Toxicity (LAST) results from excessive total dose or inadvertent intravascular injection. Always compute kg × mg/kg, compare against absolute maximum mg, choose the smaller ceiling, and verify vasoconstrictor limits simultaneously.',
        },
        sourceIds: ['malamed-anesthesia', 'haas-2002-la', 'asra-last-2020'],
      },
      {
        id: 'anesth-dose-sec-indications',
        domain: 'indications',
        title: { fa: '۲. چه زمانی محاسبه عددی پیش‌تزریق الزامی است؟', en: '2. When Pre-Injection Dose Calculation Is Mandatory' },
        body: {
          fa: 'در تمام کودکان، افراد کم‌وزن، سالمندان، بیماران دارای کلاس ASA III/IV و درمان‌های چندربع‌ای یا جراحی‌های گسترده نیازمند بیش از یک تا دو کارپول، محاسبه دقیق میلی‌گرمی پیش از اولین تزریق ضروری است.',
          en: 'Mandatory before injecting pediatric patients, underweight adults, geriatric/ASA III–IV individuals, or any multi-quadrant/surgical visit anticipating multiple cartridges.',
        },
        sourceIds: ['malamed-anesthesia', 'aapd-manual', 'asa-classification-2020'],
      },
      {
        id: 'anesth-dose-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. تفاوت جداول مرجع (Haas 2002) و هشدار FDA بنزوکائین', en: '3. Reference Table Variations (Haas 2002) & FDA Benzocaine Warning' },
        body: {
          fa: 'مطابق مرور هاس (2002)، میان مقادیر حداکثر دوز در منابع ملامد، AAPD و برچسب‌های FDA/CPS تفاوت‌های جزئی وجود دارد (مثلاً سقف ۴.۴ mg/kg یا ۷.۰ mg/kg بسته به فرمولاسیون و مرجع کشوری)؛ در موارد پرخطر همواره جدول محافظه‌کارانه‌تر و بروشور رسمی داروی مصرفی ملاک قرار می‌گیرد.',
          en: 'Per Haas (2002), published MRD values vary slightly across textbooks, AAPD, and FDA/CPS labels (for instance conservative 4.4–7.0 mg/kg lidocaine bounds depending on vasoconstrictor and jurisdiction); default to the more conservative bound in vulnerable patients and confirm against product IFU.',
        },
        sourceIds: ['haas-2002-la', 'malamed-anesthesia', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-dose-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. تعدیل دوز در کودکان، سالمندان، بیماری کبدی و قلبی', en: '4. Adjusting Doses for Pediatrics, Hepatic & Cardiac Risk' },
        body: {
          fa: 'در کودکان وزن واقعی معیار است (قانون ثابت بزرگسال در کودک فاجعه‌بار است). در بیماران قلبی ASA III/IV سقف اپی‌نفرین ۰.۰۴ میلی‌گرم (تقریباً ۲ کارپول ۱:۱۰۰,۰۰۰) حتی قبل از رسیدن به سقف آمید محدودکننده خواهد بود.',
          en: 'Body weight strictly governs pediatric ceilings. In ASA III/IV cardiovascular patients, the 0.04 mg epinephrine cap (~2 cartridges 1:100k) typically becomes limiting well before amide toxicity thresholds.',
        },
        sourceIds: ['malamed-anesthesia', 'aapd-manual', 'asa-classification-2020'],
      },
      {
        id: 'anesth-dose-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۵. ابزارهای ثبت وزن و محاسبه دقیق کنار یونیت', en: '5. Chairside Weight Verification & Calculator Tools' },
        body: {
          fa: 'ثبت وزن با ترازوی کالیبره‌شده (نه تخمین چشمی والدین) و کنترل عدد خروجی با ماشین‌حساب وزن‌محور داشبورد برنامه پیش از تزریق.',
          en: 'Use an actual measured weight (kg) rather than visual guesses and confirm cumulative cartridge limits with the built-in Chairside dose calculator.',
        },
        sourceIds: ['aapd-manual', 'malamed-anesthesia'],
      },
      {
        id: 'anesth-dose-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۶. محاسبه تجمعی در ترکیب چند داروی بی‌حسی و بنزوکائین', en: '6. Cumulative Accounting Across Mixed Agents & Topicals' },
        body: {
          fa: 'هنگام ترکیب لیدوکائین ۲٪ و آرتیکائین ۴٪ در یک جلسه، دوزها با هم جمع بسته شده و نباید از سقف داروی با آستانه محدودکننده‌تر تجاوز کنند؛ کاربرد گسترده ژل موضعی بنزوکائین نیز باید محدود بماند.',
          en: 'When combining different local anesthetics (e.g., lidocaine + articaine) in one appointment, treat toxicity additively against the lower MRD ceiling and minimize topical benzocaine exposure.',
        },
        sourceIds: ['malamed-anesthesia', 'haas-2002-la', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-dose-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۷. آمادگی تشخیص متهموگلوبینمی و چک‌لیست ASRA LAST', en: '7. Preparedness for Methemoglobinemia & ASRA LAST Checklist' },
        body: {
          fa: 'کودکان، نوزادان و مصرف‌کنندگان پریلوکائین یا بنزوکائین مستعد متهموگلوبینمی هستند (علائم: سیانوز پوست/ناخن، خون شکلاتی، تنگی نفس و افت SpO2 با عدم پاسخ به اکسیژن). همچنین دسترسی کلینیک به چک‌لیست و پروتکل احیای ASRA LAST الزامی است.',
          en: 'Recognize methemoglobinemia triggered by benzocaine or prilocaine (cyanotic/gray skin or nailbeds, dyspnea, chocolate-colored blood, SpO2 unresponsive to O2). Keep institutional ASRA LAST protocols and EMS contacts ready.',
        },
        sourceIds: ['fda-benzocaine-2018', 'asra-last-2020'],
      },
      {
        id: 'anesth-dose-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۸. فرمول چهارمرحله‌ای محاسبه ایمن پیش از تزریق', en: '8. Four-Step Chairside MRD Calculation Workflow' },
        body: {
          fa: '۱) ثبت وزن kg، ۲) محاسبه kg × mg/kg و انتخاب مقدار کمتر در برابر سقف مطلق، ۳) تقسیم بر میلی‌گرم هر کارپول ۱.۸ میلی‌لیتری (۲٪=۳۶، ۳٪=۵۴، ۴٪=۷۲)، ۴) بررسی همزمان سقف اپی‌نفرین بیمار.',
          en: '1) Confirm weight (kg), 2) take min(kg × mg/kg, absolute max mg), 3) divide by mg/1.8 mL cartridge (2%=36, 3%=54, 4%=72), 4) verify vasoconstrictor cap separately.',
        },
        sourceIds: ['malamed-anesthesia', 'haas-2002-la'],
      },
      {
        id: 'anesth-dose-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۹. پایش تجمعی پس از بی‌حسی‌های تکمیلی', en: '9. Cumulative Dose Re-Verification After Supplements' },
        body: {
          fa: 'هر کارپول تکمیلی وسط جلسه باید بلافاصله به جمع کل میلی‌گرم مصرف‌شده اضافه و پیش از باز کردن کارپول بعدی با سقف مجاز مقایسه شود.',
          en: 'Re-sum cumulative mg after every supplemental injection before loading another cartridge.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-dose-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۱۰. خطاهای خطرناک محاسبه کارپول و غلظت ۴٪', en: '10. Critical 4% Cartridge & Pediatric Dosing Errors' },
        body: {
          fa: 'اشتباه گرفتن آرتیکائین/پریلوکائین ۴٪ (۷۲ میلی‌گرم/کارپول) با لیدوکائین ۲٪ (۳۶ میلی‌گرم/کارپول) دوز کل را دو برابر می‌کند؛ استفاده از حد بزرگسال برای کودک ۲۰ کیلوگرمی علت اصلی مسمومیت کودکان است.',
          en: 'Equating 4% cartridges (72 mg) with 2% cartridges (36 mg) doubles toxic load; applying adult cartridge counts to a 20 kg child is a classic cause of pediatric overdose.',
        },
        sourceIds: ['malamed-anesthesia', 'aapd-manual'],
      },
      {
        id: 'anesth-dose-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۱. مدیریت نزدیک شدن به سقف دوز پیش از اتمام درمان', en: '11. Managing Approaching Dose Ceiling Mid-Procedure' },
        body: {
          fa: 'در صورت نزدیک شدن به سقف MRD قبل از بی‌حسی کامل یا کار چندناحیه‌ای، تزریق اضافی را متوقف کرده، به تکنیک‌های کم‌حجم متمرکز (PDL با احتیاط) یا تقسیم درمان به جلسه دوم بروید.',
          en: 'If approaching MRD before adequate anesthesia in extensive care, stop systemic loading and either utilize minimal-volume localized supplementation or stage remaining quadrants to another visit.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-dose-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۲. علائم هشدار اولیه LAST و الزامات انتقال فوری', en: '12. Early LAST Warning Signs & Emergency Escalation' },
        body: {
          fa: 'طبق چک‌لیست ASRA، علائم اولیه CNS (گزگز اطراف دهان، طعم فلزی، وزوز گوش، سرگیجه، بی‌قراری) می‌تواند سریعاً به تشنج یا ایست قلبی برسد؛ درمان فوری شامل توقف تزریق، برقراری اکسیژن ۱۰۰٪، مدیریت راه هوایی/تشنج و فعال‌سازی اورژانس (۱۱۵/EMS) جهت انتقال و درمان امولسیون لیپیدی بیمارستانی است.',
          en: 'Per the ASRA LAST checklist, prodromal signs (metallic taste, circumoral numbness, tinnitus, agitation) can rapidly progress to seizures or cardiac arrest—immediately stop drug delivery, secure airway with 100% O2, activate EMS, and initiate institutional LAST/lipid-emulsion rescue readiness.',
        },
        sourceIds: ['asra-last-2020', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-dose-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۳. مستندسازی وزن، MRD محاسبه‌شده و دوز نهایی', en: '13. Documenting Weight, Calculated Ceiling & Final Dose' },
        body: {
          fa: 'ثبت وزن بیمار، سقف MRD محاسبه‌شده، مجموع میلی‌گرم داروی بی‌حسی و میلی‌گرم اپی‌نفرین تزریق‌شده در پرونده بالینی.',
          en: 'Log verified patient weight, computed MRD ceiling, cumulative anesthetic mg, and vasoconstrictor total in the clinical record.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'an-dose-p1',
        text: { fa: 'ثبت وزن دقیق بیمار (کیلوگرم) به‌ویژه در کودکان و سالمندان کم‌وزن پیش از محاسبه کارپول', en: 'Verify exact body weight (kg), especially in pediatric and low-weight patients' },
        sourceRef: 'aapd-manual',
        critical: true,
      },
      {
        id: 'an-dose-p2',
        text: { fa: 'بررسی همزمان محدودیت اپی‌نفرین قلبی (۰.۰۴ mg در ASA III/IV) و رعایت ممنوعیت بنزوکائین OTC زیر ۲ سال', en: 'Verify cardiac epinephrine cap (0.04 mg in ASA III/IV) and FDA <2y OTC benzocaine ban' },
        sourceRef: 'fda-benzocaine-2018',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'an-dose-s1',
        text: { fa: 'ضرب وزن (kg) در دوز مجاز (mg/kg) و انتخاب مقدار کمتر در برابر سقف مطلق و جداول محافظه‌کارانه مرجع', en: 'Compute weight (kg) × mg/kg and apply the lesser of calculated vs. absolute/conservative label ceiling' },
        sourceRef: 'haas-2002-la',
        critical: true,
      },
      {
        id: 'an-dose-s2',
        text: { fa: 'تقسیم دوز مجاز کل بر میلی‌گرم کارپول ۱.۸ mL (۲٪=۳۶ mg، ۳٪=۵۴ mg، ۴٪=۷۲ mg) و پیگیری تجمعی در ترکیب داروها', en: 'Divide safe mg total by mg per 1.8 mL cartridge (2%=36, 3%=54, 4%=72) and sum mixed agents additively' },
        sourceRef: 'malamed-anesthesia',
      },
      {
        id: 'an-dose-s3',
        text: { fa: 'در بروز نشانه‌های اولیه LAST یا متهموگلوبینمی (سیانوز/وزوز گوش): توقف فوری تزریق، اکسیژن ۱۰۰٪ و تماس فوری با اورژانس (۱۱۵/EMS)', en: 'At early LAST or methemoglobinemia signs (tinnitus/cyanosis): halt injection, deliver 100% O2, and activate EMS' },
        sourceRef: 'asra-last-2020',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'بازبینی مجموع میلی‌گرم مصرفی در پرونده در برابر سقف وزن‌محور پیش از ترخیص و ثبت علائم طبیعی بیمار', en: 'Audit cumulative mg delivered against calculated weight-based ceiling before patient discharge' },
    ],
    troubleshooting: [
      { fa: 'نزدیک شدن به سقف مجاز پیش از تکمیل بی‌حسی: توقف بارگذاری سیستمیک، تکیه بر تکنیک متمرکز کم‌حجم یا تقسیم درمان به جلسه بعدی.', en: 'Approaching MRD before complete anesthesia: cease systemic dosing, consider minimal-volume PDL, or stage remaining care.' },
    ],
    documentation: [
      { fa: 'ثبت وزن بیمار، سقف MRD محاسبه‌شده، مجموع میلی‌گرم داروی بی‌حسی و اپی‌نفرین مصرفی در پرونده', en: 'Document patient weight, calculated MRD limit, cumulative anesthetic mg, and vasoconstrictor total in chart' },
    ],
    safetyNotes: [
      { fa: 'همیشه دوز کودک و افراد کم‌وزن را صرفاً بر پایه وزن بدن محاسبه کنید و تفاوت کارپول ۴٪ (۷۲mg) با ۲٪ (۳۶mg) را در نظر بگیرید.', en: 'Always calculate pediatric and low-weight limits strictly by body weight and account for 4% (72 mg) vs. 2% (36 mg) cartridges.' },
      { fa: 'در علائم سیانوز، تنگی نفس یا خون تیره پس از بنزوکائین یا پریلوکائین به متهموگلوبینمی مشکوک شده و فوراً به اورژانس ارجاع دهید.', en: 'Suspect methemoglobinemia upon cyanosis, dyspnea, or O2-refractory low SpO2 after benzocaine/prilocaine and summon emergency care.' },
    ],
    commonMistakes: [
      { fa: 'محاسبه اشتباه غلظت ۴٪ آرتیکائین مشابه ۲٪ لیدوکائین یا نادیده گرفتن تفاوت جداول مرجع در بیماران پرخطر.', en: 'Treating 4% Articaine (72 mg/cartridge) as equivalent to 2% Lidocaine (36 mg) or ignoring conservative limits in vulnerable patients.' },
    ],
    sourceIds: ['malamed-anesthesia', 'haas-2002-la', 'asra-last-2020', 'fda-benzocaine-2018', 'aapd-manual', 'asa-classification-2020', 'local-clinic-protocol-unverified'],
    tags: ['mrd', 'maximum dose', 'lidocaine', 'articaine', 'epinephrine', 'last', 'حداکثر دوز'],
  }),

  buildGuide({
    id: 'anesth-documentation-guide',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-documentation',
    guideType: 'procedure',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'مستندسازی بی‌حسی موضعی در پرونده بالینی',
      en: 'Anesthesia Documentation Protocol',
    },
    englishTerminology: 'Medicolegal Anesthetic Charting',
    description: {
      fa: 'چک‌لیست دقیق اقلام قانونی و بالینی ثبت بی‌حسی موضعی شامل نام دارو، درصد غلظت، نسبت وازوکانستریکتور، مجموع میلی‌گرم دارو و اپی‌نفرین، تکنیک تزریق، گیج سوزن، نتیجه آسپیراسیون، آموزش پیشگیری از گزش و واکنش بیمار.',
      en: 'Medicolegal checklist for charting local anesthetic drug, % concentration, vasoconstrictor ratio, total mg delivered, injection technique, needle gauge, aspiration result, bite warnings, and patient response.',
    },
    summary: {
      fa: 'ثبت عددی دوز تجمعی (بر حسب میلی‌گرم، نه صرفاً تعداد کارپول) به همراه تکنیک، نتیجه آسپیراسیون دوصفحه‌ای و آموزش محافظت بافت نرم در کودکان رکن دفاع‌پذیری پرونده است.',
      en: 'Recording exact total mg of anesthetic and vasoconstrictor alongside technique, two-plane aspiration outcome, and post-injection soft-tissue warnings creates complete clinical traceability.',
    },
    purpose: {
      fa: 'ثبت دقیق دوز تجمعی در جلسه و پیگیری تحمل بیمار یا عوارض احتمالی در مراجعات بعدی.',
      en: 'Maintain accurate cumulative dose records and track patient tolerance or adverse events across visits.',
    },
    difficulty: 'basic',
    estimatedMinutes: 5,
    icon: 'Syringe',
    indications: [
      { fa: 'الزامی برای هر ویزیت درمانی شامل مصرف بی‌حسی موضعی سطحی، ارتشاحی یا بلاک عصبی', en: 'Mandatory for every dental encounter involving topical, infiltration, or nerve-block local anesthesia' },
    ],
    contraindications: [
      { fa: 'ثبت مبهم بدون ذکر نام دارو/غلظت، پاک کردن یادداشت امضاشده قبلی یا تاخیر در ثبت واکنش‌های غیرمعمول (پارستزی، هماتوم، سنکوپ)', en: 'Vague cartridge-only entries omitting drug/%/mg, altering signed history, or omitting adverse reactions (paresthesia, hematoma, syncope)' },
    ],
    patientFactors: [
      { fa: 'در کودکان و بیماران دارای نقص شناختی، ثبت ارائه آموزش کتبی و شفاهی به مراقب جهت جلوگیری از گاز گرفتن لب، گونه و زبان در پرونده الزامی است', en: 'In pediatric or cognitively impaired patients, document caregiver counseling on post-anesthesia lip, cheek, and tongue biting prevention' },
    ],
    requiredInstruments: [
      { fa: 'پرونده الکترونیک یا کاغذی بیمار و جدول مرجع میلی‌گرم کارپول', en: 'Patient clinical chart (electronic/paper) & cartridge mg conversion guide' },
    ],
    materials: [
      { fa: 'مشخصات دقیق کارپول (نام ژنریک، درصد غلظت، نسبت وازوکانستریکتور، حجم ۱.۸ یا ۱.۷ میلی‌لیتر)', en: 'Cartridge specifications (generic drug, %, vasoconstrictor ratio, 1.8 vs. 1.7 mL volume)' },
    ],
    equipmentPreparation: [
      { fa: 'نگه داشتن شیشه کارپول‌های مصرف‌شده در محدوده دید سینی تا زمان ثبت دقیق دوز میلی‌گرمی در پرونده', en: 'Retain used cartridge barrels visibly on tray until exact mg totals and concentrations are charted prior to disposal' },
    ],
    contentSections: [
      {
        id: 'anesth-doc-sec-overview',
        domain: 'overview',
        title: { fa: '۱. اهمیت بالینی و حقوقی مستندسازی بی‌حسی', en: '1. Clinical & Medicolegal Purpose of Anesthesia Charting' },
        body: {
          fa: 'ثبت کامل بی‌حسی موضعی مبنای ردیابی تجمعی دوز دارو در مراجعات مکرر، شناسایی عوامل آلرژی یا عدم تحمل، و حفاظت قانونی درمانگر در صورت بروز عوارضی نظیر هماتوم، تریسموس یا پارستزی است.',
          en: 'Complete local anesthesia records enable cumulative toxicity tracking across multi-step visits, clarify intolerance history, and provide objective medicolegal protection if hematoma, trismus, or paresthesia arises.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-doc-sec-indications',
        domain: 'indications',
        title: { fa: '۲. شمول ثبت در تمام مدالیته‌های بی‌حسی', en: '2. Scope Across Topical, Infiltration & Block Injections' },
        body: {
          fa: 'هر نوع مداخله شامل ژل موضعی بنزوکائین/لیدوکائین، انفیلتراسیون، بلاک عصب یا بی‌حسی تکمیلی داخل لیگامانی/پالپی باید با جزئیات کامل در یادداشت جلسه ثبت شود.',
          en: 'Every topical application, infiltration, nerve block, and supplemental PDL or intrapulpal injection requires full standardized entry in the visit progress note.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-doc-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت ثبت «تعداد کارپول» بدون میلی‌گرم و تغییر سوابق', en: '3. Prohibition of Cartridge-Only Notes & Retroactive Edits' },
        body: {
          fa: 'ثبت عبارت «۱ کارپول» به تنهایی بی‌اعتبار است زیرا دوز آرتیکائین ۴٪ (۷۲mg) دو برابر لیدوکائین ۲٪ (۳۶mg) و حجم برخی کارپول‌ها ۱.۷ mL است. اصلاحات بعدی فقط به صورت الحاقیه تاریخ‌دار مجاز است.',
          en: 'Charting "1 carpule" alone is insufficient since 4% articaine (72 mg) doubles 2% lidocaine (36 mg) and volumes vary (1.7 vs. 1.8 mL); make any later updates strictly as signed, dated addenda.',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-doc-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. ثبت پیش‌نیازهای بیمار: ASA، علائم حیاتی و هشدارهای ترخیص', en: '4. Charting Patient ASA, Baseline Vitals & Bite Precautions' },
        body: {
          fa: 'درج وزن، طبقه ASA، فشار خون/نبض پیش‌عمل و ثبت تاکید به بیمار یا والدین درباره پرهیز از جویدن تا رفع کامل بی‌حسی بافت نرم.',
          en: 'Record patient weight, ASA risk level, baseline vitals where indicated, and verbal/written warning against eating or lip biting until soft-tissue anesthesia resolves.',
        },
        sourceIds: ['asa-classification-2020', 'aapd-manual'],
      },
      {
        id: 'anesth-doc-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۵. ثبت مشخصات سرسوزن و سیستم سرنگ', en: '5. Recording Needle Gauge/Length & Delivery System' },
        body: {
          fa: 'ذکر دقیق گیج (۲۵G، ۲۷G یا ۳۰G) و طول سرسوزن (بلند ۳۲mm یا کوتاه) به ویژه در بلاک‌های IANB، گولگیتس یا PSA.',
          en: 'Specify exact needle gauge (25G, 27G, or 30G) and length (long 32 mm vs. short), particularly for deep nerve blocks.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-doc-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۶. اجزای اجباری ثبت دارویی هر تزریق', en: '6. Mandatory Pharmacologic Charting Elements' },
        body: {
          fa: 'نام ژنریک بی‌حسی سطحی، نام ژنریک داروی تزریقی، درصد غلظت، نسبت وازوکانستریکتور و مجموع میلی‌گرم هر دو ماده.',
          en: 'Topical anesthetic agent used, generic injectable drug, % concentration, vasoconstrictor ratio, and total mg delivered for both anesthetic and epinephrine.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-doc-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۷. کنترل تطبیق برچسب کارپول پیش از امضای پرونده', en: '7. Physical Cartridge Verification Prior to Sign-Off' },
        body: {
          fa: 'نگه‌داشتن کارپول مصرف‌شده تا لحظه ثبت یادداشت از خطای حافظه هنگام تزریق‌های تکمیلی در طول درمان‌های طولانی پیشگیری می‌کند.',
          en: 'Keeping empty cartridges on the tray until progress notes are typed eliminates recall bias after multi-step or prolonged restorative care.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-doc-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۸. قالب گام‌به‌گام ثبت یادداشت استاندارد بی‌حسی', en: '8. Step-by-Step Standard Anesthesia Note Template' },
        body: {
          fa: 'نمونه استاندارد: «ژل بنزوکائین ۲۰٪ موضعی؛ ۷۲ میلی‌گرم لیدوکائین ۲٪ با اپی‌نفرین ۱:۱۰۰,۰۰۰ (۰.۰۳۶ میلی‌گرم اپی‌نفرین) via بلاک IANB چپ + باکال بلند، سوزن بلند ۲۷G، آسپیراسیون دوصفحه‌ای منفی، تحمل خوب بیمار، آموزش پرهیز از گزش لب ارائه شد.»',
          en: 'Standard format: "Topical 20% benzocaine minimal; 72 mg 2% Lidocaine w/ 1:100k epi (0.036 mg epi) via left IANB + long buccal, 27G long needle, two-plane negative aspiration, tolerated well, post-op lip/tongue bite warning given."',
        },
        sourceIds: ['malamed-anesthesia', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-doc-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۹. بازبینی همزمانی و کامل بودن جمع دوزها پیش از خروج بیمار', en: '9. Pre-Dismissal Completeness & Cumulative mg Audit' },
        body: {
          fa: 'جمع کل میلی‌گرم داروهای اصلی و تکمیلی پیش از امضا کنترل شده و اطمینان حاصل می‌شود که از MRD محاسبه‌شده تجاوز نکرده باشد.',
          en: 'Audit summed primary + supplemental mg against calculated MRD limits prior to closing the patient encounter.',
        },
        sourceIds: ['malamed-anesthesia'],
      },
      {
        id: 'anesth-doc-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۱۰. خطاهای متداول در پرونده‌نویسی بی‌حسی', en: '10. Common Anesthesia Charting Omissions' },
        body: {
          fa: 'جا انداختن ثبت کارپول تکمیلی وسط روت‌کانال، ننوشتن آسپیراسیون مثبت و تعویض کارپول، و غفلت از ثبت هشدار گازگرفتگی لب در کودک.',
          en: 'Omitting mid-procedure supplemental cartridges, failing to log positive aspirations requiring cartridge replacement, or omitting pediatric lip-biting advisories.',
        },
        sourceIds: ['malamed-anesthesia', 'aapd-manual'],
      },
      {
        id: 'anesth-doc-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۱. نحوه اصلاح اشتباه یا جاافتادگی بعد از قفل پرونده', en: '11. Correcting Missed Entries via Signed Addendum' },
        body: {
          fa: 'در صورت یادآوری کارپول تکمیلی بعد از بستن یادداشت روز، یک الحاقیه (Addendum) مجزا با ذکر تاریخ، ساعت واقعی ثبت و امضا اضافه شود.',
          en: 'Record any subsequently recalled supplemental dose or delayed reaction strictly via a separate timestamped and signed addendum.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-doc-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۲. ثبت واکنش‌های غیرمعمول و پیگیری پارستزی', en: '12. Documenting Adverse Events & Paresthesia Follow-Up' },
        body: {
          fa: 'بروز هماتوم، فلج گذرای فاسیال، سنکوپ، آنافیلاکسی، مسمومیت سیستمیک (LAST) یا پارستزی باید با ساعت وقوع، اقدامات انجام‌شده و برنامه پیگیری بیمار ثبت شود.',
          en: 'Log exact onset time, intervention, and follow-up plan for any hematoma, transient facial palsy, syncope, anaphylaxis, LAST, or prolonged paresthesia.',
        },
        sourceIds: ['malamed-anesthesia', 'asra-last-2020'],
      },
      {
        id: 'anesth-doc-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۳. تکمیل امضا و اتصال به یادداشت SOAP جلسه', en: '13. Clinician Sign-Off & Integration into Daily SOAP Note' },
        body: {
          fa: 'امضای دیجیتال یا کتبی پزشک مسئول و درج کامل رکورد بی‌حسی در بخش Plan/Procedure یادداشت SOAP جلسه.',
          en: 'Verify clinician sign-off and integrate full anesthetic details seamlessly within the visit SOAP note.',
        },
        sourceIds: ['local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'anesth-doc-p1',
        text: { fa: 'تطبیق حجم دقیق کارپول (۱.۸ در برابر ۱.۷ میلی‌لیتر) جهت محاسبه درست میلی‌گرم کل پیش از ثبت', en: 'Confirm cartridge volume (1.8 mL vs. 1.7 mL) for accurate total mg charting' },
        sourceRef: 'malamed-anesthesia',
      },
    ],
    procedureChecklist: [
      {
        id: 'anesth-doc-s1',
        text: { fa: 'ثبت کامل: ژل موضعی، نام ژنریک دارو، درصد، وازوکانستریکتور، مجموع میلی‌گرم، تکنیک و گیج/طول سوزن', en: 'Record topical agent, drug/% concentration, vasoconstrictor ratio, total mg, technique, and needle gauge/length' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-doc-s2',
        text: { fa: 'ثبت نتیجه آسپیراسیون دوصفحه‌ای، کفایت بی‌حسی، واکنش بیمار یا عارضه احتمالی و آموزش پیشگیری از گزش بافت نرم', en: 'Document two-plane aspiration result, onset adequacy, patient response/events, and soft-tissue bite warnings' },
        sourceRef: 'malamed-anesthesia',
        critical: true,
      },
      {
        id: 'anesth-doc-s3',
        text: { fa: 'امضای همزمان یادداشت در پرونده و استفاده از الحاقیه تاریخ‌دار برای هر تکمیل بعدی بدون تغییر متن قبلی', en: 'Sign contemporaneous entry and use dated addenda only for subsequent clarifications' },
        sourceRef: 'local-clinic-protocol-unverified',
      },
    ],
    qualityControl: [
      { fa: 'بازبینی مجموع دوز میلی‌گرمی ثبت‌شده در مقایسه با سقف وزن‌محور پیش از بستن پرونده روز', en: 'Review cumulative mg entry against weight-based limit and clinician sign-off before closing chart' },
    ],
    troubleshooting: [
      { fa: 'جا افتادن ثبت کارپول تکمیلی وسط درمان: درج الحاقیه تاریخ‌دار با ذکر ساعت واقعی و امضای پزشک بدون پاک کردن متن قبلی.', en: 'Omitted supplemental cartridge: append a signed, dated addendum recording additional mg without editing original text.' },
    ],
    documentation: [
      { fa: 'ایجاد رکورد کامل قانونی شامل نام دارو، درصد، وازوکانستریکتور، میلی‌گرم کل، تکنیک، سرسوزن، آسپیراسیون و واکنش بیمار', en: 'Complete medicolegal entry specifying agent, %, vasoconstrictor, total mg, technique, needle, aspiration, and patient response' },
    ],
    safetyNotes: [
      { fa: 'ثبت بی‌حسی باید بر حسب میلی‌گرم کل تزریق‌شده (نه فقط تعداد کارپول) به همراه نتیجه آسپیراسیون و واکنش بیمار باشد.', en: 'Always chart total mg administered (not merely cartridge count) alongside aspiration findings and patient tolerance.' },
    ],
    commonMistakes: [
      { fa: 'نوشتن عبارت مبهم «یک کارپول بی‌حسی» بدون ذکر نام دارو، غلظت، اپی‌نفرین و عوارض احتمالی.', en: 'Writing vague notes like "1 carpule given" without specifying drug, %, vasoconstrictor, or adverse events.' },
    ],
    sourceIds: ['malamed-anesthesia', 'asa-classification-2020', 'aapd-manual', 'asra-last-2020', 'local-clinic-protocol-unverified'],
    tags: ['documentation', 'charting', 'anesthesia record', 'مستندسازی'],
  }),

  buildGuide({
    id: 'anesth-emergency-equip',
    specialtyId: 'anesthesia',
    subcategoryId: 'anesth-emergency-equip',
    guideType: 'emergency',
    reviewStatus: 'needs-clinical-review',
    title: {
      fa: 'تجهیزات اورژانس بی‌حسی و مدیریت واکنش‌های ناخواسته',
      en: 'Anesthesia Emergency Equipment & Toxicity Readiness',
    },
    englishTerminology: 'LAST, Methemoglobinemia, Syncope & Anaphylaxis Readiness',
    description: {
      fa: 'پروتکل آمادگی تجهیزات اورژانس و واکنش سریع هنگام تزریق بی‌حسی: سیستم اکسیژن‌رسانی و احیا، داروهای کیت اورژانس، چک‌لیست ASRA LAST، شناسایی متهموگلوبینمی ناشی از بنزوکائین/پریلوکائین و الگوریتم برخورد با سنکوپ و آنافیلاکسی.',
      en: 'Emergency equipment readiness and rapid triage protocol for local anesthesia reactions: oxygen/airway equipment, rescue kit drugs, ASRA LAST checklist readiness, benzocaine/prilocaine methemoglobinemia recognition, syncope, and anaphylaxis.',
    },
    summary: {
      fa: 'هیچ تزریق بی‌حسی نباید بدون کپسول اکسیژن پر، ساکشن فعال، پالس‌اکسیمتر، دفیبریلاتور AED، کیت دارویی تاریخ‌دار و دسترسی به چک‌لیست اورژانس LAST/BLS کلینیک انجام شود.',
      en: 'Never administer local anesthetics without verified oxygen supply, active suction, pulse oximetry, AED, unexpired emergency medications, and institutional ASRA LAST / BLS protocols immediately ready.',
    },
    purpose: {
      fa: 'تضمین آمادگی تجهیزاتی و شناخت سریع علائم بحران برای نجات راه هوایی و همودینامیک بیمار در عوارض حاد بی‌حسی.',
      en: 'Ensure immediate chairside airway/rescue readiness and rapid differential recognition across acute local anesthetic emergencies.',
    },
    difficulty: 'advanced',
    estimatedMinutes: 15,
    icon: 'Syringe',
    indications: [
      { fa: 'آمادگی پیش‌عمل و تریاژ فوری در واکنش‌های وازوواگال، آنافیلاکتیک، متهموگلوبینمی یا سمیت سیستمیک (LAST) حین یا پس از بی‌حسی موضعی', en: 'Pre-injection readiness and acute triage for vasovagal, anaphylactic, methemoglobinemia, or LAST emergencies' },
    ],
    contraindications: [
      { fa: 'تزریق بی‌حسی موضعی در شرایط خرابی ساکشن، افت فشار کپسول اکسیژن یا داروهای منقضی در کیت احیا اکیداً ممنوع است', en: 'Administering local anesthesia when oxygen delivery, active suction, or unexpired rescue drugs are unavailable is contraindicated' },
      { fa: 'تجویز خوراکی مایعات در بیمار دچار اختلال هوشیاری، تشنج یا دیسترس شدید تنفسی ممنوع است', en: 'Never give oral fluids to a seizing, somnolent, or airway-compromised patient' },
    ],
    patientFactors: [
      { fa: 'بیماران دارای سابقه سنکوپ وازوواگال باید در وضعیت سوپاین یا نیمه‌خوابیده تحت تزریق قرار گیرند', en: 'Administer injections in supine or semi-supine position for patients with prior vasovagal syncope' },
      { fa: 'در بیماران ASA III/IV یا سابقه آلرژی شدید، پیش از تزریق دسترسی به پالس اکسیمتر و کپسول اکسیژن تست‌شده برقرار شود', en: 'For ASA III/IV patients or severe allergy history, stage pulse oximetry and verified oxygen immediately chairside' },
    ],
    requiredInstruments: [
      { fa: 'کپسول اکسیژن پر با رگولاتور، ماسک غیربازدمی (Non-rebreather) و آمبوبگ (BVM) بزرگسال/کودک', en: 'Full oxygen cylinder with regulator, non-rebreather mask & adult/pediatric BVM' },
      { fa: 'پالس اکسیمتر، فشارسنج و ساکشن جراحی پرقدرت', en: 'Pulse oximeter, BP cuff & high-volume surgical suction' },
      { fa: 'دفیبریلاتور خودکار (AED) آماده و ایرووی دهانی-حلقی (OPA)', en: 'Clinic AED unit & oropharyngeal airways (OPA)' },
    ],
    materials: [
      { fa: 'اپی‌نفرین ۱:۱۰۰۰ عضلانی (اتوانژکتور متناسب با وزن یا آمپول طبق کارت اورژانس BLS کلینیک)', en: 'Epinephrine 1:1000 IM (weight-appropriate auto-injector or ampule per clinic BLS protocol)' },
      { fa: 'داروهای مکمل کیت اورژانس (آنتی‌هیستامین، برونکودیلاتور سالبوتامول، نیتروگلیسیرین، آسپرین و ژل گلوکز) + کارت پروتکل ASRA LAST و دسترسی بیمارستانی به امولسیون لیپیدی ۲۰٪ طبق ضابطه مرکز', en: 'Rescue kit drugs (antihistamine, albuterol, nitroglycerin, aspirin, glucose) + ASRA LAST checklist & institutional lipid-emulsion pathway' },
    ],
    equipmentPreparation: [
      { fa: 'بازرسی ماهانه گیج فشار اکسیژن (در محدوده سبز)، شارژ باتری و پدهای AED، ساکشن فعال و تاریخ انقضای تمام داروهای کیت اورژانس', en: 'Inspect oxygen cylinder gauge, AED battery/pads, vacuum suction, and expiration dates on all emergency kit drugs' },
    ],
    contentSections: [
      {
        id: 'anesth-em-sec-overview',
        domain: 'overview',
        title: { fa: '۱. چهارچوب آمادگی اورژانس حین بی‌حسی موضعی', en: '1. Chairside Readiness Architecture for Anesthetic Emergencies' },
        body: {
          fa: 'عوارض سیستمیک پس از بی‌حسی موضعی می‌تواند از یک سنکوپ وازوواگال ساده تا آنافیلاکسی تهدیدکننده راه هوایی، متهموگلوبینمی یا سمیت سیستمیک عصبی-قلبی (LAST) طیف داشته باشد. پیش‌شرط تمام تزریق‌ها، دسترسی فوری به اکسیژن، ساکشن، AED و تیم آموزش‌دیده است.',
          en: 'Systemic post-injection emergencies range from benign vasovagal syncope to life-threatening anaphylaxis, methemoglobinemia, or LAST. Pre-injection readiness requires immediate oxygen, HVE suction, AED, pulse oximetry, and rehearsed team BLS roles.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020'],
      },
      {
        id: 'anesth-em-sec-indications',
        domain: 'indications',
        title: { fa: '۲. محرک‌های فعال‌سازی فوری پروتکل اورژانس', en: '2. Clinical Triggers for Immediate Protocol Activation' },
        body: {
          fa: 'بروز ناگهانی سبکی سر، رنگ‌پریدگی، طعم فلزی، وزوز گوش، لکنت یا پرش عضلانی، تنگی نفس/ویزینگ، تورم لب/زبان، یا سیانوز مقاوم به اکسیژن ایجاب می‌کند درمان فوراً متوقف و مداخله حیاتی آغاز شود.',
          en: 'Acute pallor/diaphoresis, metallic taste, tinnitus, slurred speech, muscle twitching, wheezing/angioedema, or O2-refractory cyanosis mandate immediate termination of treatment and emergency escalation.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-em-sec-contraindications',
        domain: 'contraindicationsOrLimitations',
        title: { fa: '۳. ممنوعیت‌های حیاتی حین بحران و محدودیت دوزبندی خارج پروتکل', en: '3. Critical Contraindications & Institutional Dosing Boundaries' },
        body: {
          fa: 'هرگز از آنتی‌هیستامین به تنهایی در آنافیلاکسی جایگزین اپی‌نفرین نشوید، به بیمار نیمه‌هوشیار مایع ندهید، و در آریتمی یا ایست قلبی ناشی از LAST اجرای پروتکل احیای تعدیل‌شده ASRA و انتقال سریع بیمارستانی الزامی است (از تجویز خودسرانه دوزهای غیرپروتکلی پرهیز شود).',
          en: 'Never substitute antihistamines for IM epinephrine in anaphylaxis, never give oral fluids during altered consciousness, and follow official clinic BLS/ASRA LAST protocols and EMS transport rather than improvised dosing.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-em-sec-patient',
        domain: 'patientAssessment',
        title: { fa: '۴. شناسایی بیماران پرخطر و پوزیشن پیشگیرانه', en: '4. High-Risk Patient Stratification & Preventive Positioning' },
        body: {
          fa: 'غربالگری پیش‌عمل طبقه ASA (بیماران ASA III/IV)، سابقه سنکوپ مکرر، آلرژی دارویی یا کم‌خونی/نوزادی در معرض خطر متهموگلوبینمی، تعیین‌کننده پوزیشن سوپاین و سطح آماده‌باش پایش علائم است.',
          en: 'Pre-injection ASA screening identifies patients needing supine positioning (vasovagal tendency), tight epinephrine limits (cardiac ASA III), or pulse-oximetry monitoring.',
        },
        sourceIds: ['asa-classification-2020', 'malamed-emergencies'],
      },
      {
        id: 'anesth-em-sec-instruments',
        domain: 'requiredInstruments',
        title: { fa: '۵. تجهیزات اجباری راه هوایی و مانیتورینگ', en: '5. Mandatory Airway & Monitoring Armamentarium' },
        body: {
          fa: 'کپسول اکسیژن قابل حمل با مانومتر سبز، ماسک غیربازدمی، آمبوبگ (BVM) در سایز بزرگسال و کودک، پالس‌اکسیمتر، فشارسنج، ساکشن جراحی و دفیبریلاتور خودکار (AED).',
          en: 'Verified oxygen cylinder, non-rebreather mask, adult/pediatric BVM resuscitator, pulse oximeter, BP cuff, high-volume suction, and clinic AED.',
        },
        sourceIds: ['malamed-emergencies'],
      },
      {
        id: 'anesth-em-sec-materials',
        domain: 'requiredMaterials',
        title: { fa: '۶. محتویات کیت دارویی اورژانس و چک‌لیست LAST', en: '6. Emergency Drug Kit & ASRA LAST Checklist Readiness' },
        body: {
          fa: 'نگهداری منظم داروهای پایه اورژانس همراه با کارت دوزبندی رسمی BLS/ACLS و چک‌لیست ASRA LAST (و کیت امولسیون لیپیدی ۲۰٪ در مراکز جراحی/بیمارستانی یا مسیر انتقال فوری EMS).',
          en: 'Maintain unexpired core emergency drugs paired with laminated BLS/ACLS cards and the ASRA LAST checklist (plus 20% lipid emulsion stock or rapid EMS transfer protocol per clinic level).',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-em-sec-equipment',
        domain: 'equipmentPreparation',
        title: { fa: '۷. بازرسی ماهانه کیت، فشار اکسیژن و تمرین تیمی', en: '7. Monthly Kit Audits, Oxygen Gauges & Mock Drills' },
        body: {
          fa: 'چک ماهانه انقضای داروها، سلامت پدهای AED و تمرین دوره‌ای نقش هر عضو تیم (نفر اول راه هوایی، نفر دوم تماس با ۱۱۵/EMS، نفر سوم ثبت زمان و داروها) در کاهش تاخیر پاسخ حیاتی است.',
          en: 'Conduct monthly expiration/O2/AED checks and periodic team emergency drills assigning clear roles (airway lead, EMS caller, medication/timer recorder).',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-em-sec-workflow',
        domain: 'procedureOrWorkflow',
        title: { fa: '۸. تفکیک فوری و الگوریتم واکنش به چهار بحران اصلی', en: '8. Rapid Differential & Response Across Four Key Emergencies' },
        body: {
          fa: '۱) سنکوپ وازوواگال: خواباندن سوپاین با بالا آوردن پاها، اکسیژن و پایش؛ ۲) آنافیلاکسی: تزریق فوری عضلانی اپی‌نفرین طبق پروتکل BLS، اکسیژن ۱۰۰٪ و تماس ۱۱۵/EMS؛ ۳) LAST: توقف فوری دارو، حفاظت راه هوایی و اکسیژن ۱۰۰٪، تماس ۱۱۵/EMS، کنترل تشنج/احیا و آمادگی امولسیون لیپیدی طبق چک‌لیست ASRA؛ ۴) متهموگلوبینمی: سیانوز/SpO2 مقاوم به اکسیژن -> توقف دارو، اکسیژن ۱۰۰٪ و انتقال فوری اورژانسی برای درمان متیلن‌بلو بیمارستانی.',
          en: '1) Vasovagal syncope: supine with slight leg elevation, O2, monitor; 2) Anaphylaxis: immediate IM epinephrine per clinic BLS card, 100% O2, activate EMS; 3) LAST: stop anesthetic, secure airway/100% O2, activate EMS, treat seizures and follow ASRA LAST checklist/lipid-emulsion protocol; 4) Methemoglobinemia: O2-refractory cyanosis/low SpO2 -> halt drug, deliver 100% O2, urgent hospital transfer.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020', 'fda-benzocaine-2018'],
      },
      {
        id: 'anesth-em-sec-qc',
        domain: 'qualityControl',
        title: { fa: '۹. کنترل کیفیت ممیزی اورژانس و بازیابی کیت پس از حادثه', en: '9. Post-Event Audit & Immediate Kit Replenishment' },
        body: {
          fa: 'تکمیل گزارش دقیق حادثه شامل زمان شروع و داروها برای تحویل به تیم اورژانس و جایگزینی فوری داروهای مصرف‌شده و شارژ اکسیژن پیش از پذیرش بیمار بعدی.',
          en: 'Complete structured EMS handoff timeline and immediately restock expended rescue items and refill oxygen cylinders before resuming clinic sessions.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-em-sec-errors',
        domain: 'commonErrors',
        title: { fa: '۱۰. خطاهای کشنده در مدیریت بحران‌های بی‌حسی', en: '10. Critical Pitfalls in Local Anesthetic Crisis Management' },
        body: {
          fa: 'نگه داشتن بیمار سنکوپه یا هیپوتانسیو در حالت نشسته، تاخیر در تزریق اپی‌نفرین آنافیلاکسی، خالی بودن کپسول اکسیژن یا نادیده گرفتن علائم اولیه LAST به گمان اضطراب بیمار.',
          en: 'Leaving hypotensive/syncopal patients upright, delaying IM epinephrine in anaphylaxis, neglected empty O2 tanks, or dismissing early LAST tinnitus/agitation as routine anxiety.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020'],
      },
      {
        id: 'anesth-em-sec-troubleshooting',
        domain: 'troubleshooting',
        title: { fa: '۱۱. اقدام در عدم بازگشت هوشیاری یا ایست قلبی تنفسی', en: '11. Escalation for Non-Recovery, Seizure, or Arrest' },
        body: {
          fa: 'در صورت عدم بازگشت سریع هوشیاری در سنکوپ یا بروز تشنج/توقف تنفس، بلافاصله تماس مجدد با اورژانس (۱۱۵/EMS)، تهویه کمکی با آمبوبگ/اکسیژن ۱۰۰٪ و نصب پدهای AED اجرا می‌شود.',
          en: 'If consciousness fails to return promptly or seizure/apnea occurs, confirm EMS dispatch immediately, initiate BVM ventilation with 100% O2, and attach AED pads without delay.',
        },
        sourceIds: ['malamed-emergencies', 'asra-last-2020'],
      },
      {
        id: 'anesth-em-sec-safety',
        domain: 'safetyConsiderations',
        title: { fa: '۱۲. تفاوت‌های حیاتی پروتکل احیای ASRA LAST', en: '12. ASRA LAST Checklist Priorities (Airway & Pharmacotherapy Caution)' },
        body: {
          fa: 'مطابق چک‌لیست ASRA (2020)، در سمیت سیستمیک بی‌حسی (LAST) برقراری سریع راه هوایی و جلوگیری از هیپوکسی/اسیدوز اولویت مطلق دارد، درخواست فوری امولسیون لیپیدی ۲۰٪ صورت می‌گیرد و در صورت ایست قلبی، پروتکل دارویی احیا با ACLS استاندارد متفاوت است (پرهیز از وازوپرسین، بلاکر کانال کلسیم و لیدوکائین؛ کاهش دوزهای تکرار اپی‌نفرین تحت نظارت پروتکل بیمارستانی).',
          en: 'Per the ASRA LAST checklist (2020), prioritize immediate airway/oxygenation to prevent hypoxia/acidosis, call for 20% lipid emulsion early, and note LAST cardiac arrest resuscitation modifies standard ACLS (avoiding lidocaine, vasopressin, or calcium-channel blockers per institutional emergency guidance).',
        },
        sourceIds: ['asra-last-2020', 'local-clinic-protocol-unverified'],
      },
      {
        id: 'anesth-em-sec-docs',
        domain: 'documentation',
        title: { fa: '۱۳. مستندسازی دقیقه‌به‌دقیقه حادثه اورژانس', en: '13. Timestamped Emergency Incident & Handoff Log' },
        body: {
          fa: 'ثبت دقیق ساعت بروز اولین علامت، دوز و نام داروهای بی‌حسی تزریق‌شده قبلی، علائم حیاتی پیاپی، اقدامات انجام‌شده و اطلاعات تحویل بیمار به اورژانس/بیمارستان.',
          en: 'Record exact symptom onset timestamps, prior anesthetic mg delivered, serial vital signs, emergency interventions, and EMS/hospital transfer handoff details.',
        },
        sourceIds: ['malamed-emergencies', 'local-clinic-protocol-unverified'],
      },
    ],
    preparationChecklist: [
      {
        id: 'anesth-em-p1',
        text: { fa: 'تایید استقرار کیت اورژانس تاریخ‌دار، کپسول اکسیژن پر، AED و ساکشن فعال پیش از تزریق بی‌حسی', en: 'Confirm unexpired rescue kit, pressurized oxygen, AED, and active suction prior to local anesthesia' },
        sourceRef: 'malamed-emergencies',
        critical: true,
      },
      {
        id: 'anesth-em-p2',
        text: { fa: 'اطمینان از دسترسی فوری به چک‌لیست ASRA LAST و کارت پروتکل دارویی احیای کلینیک (BLS/ACLS)', en: 'Verify immediate chairside visibility of ASRA LAST checklist and clinic BLS/ACLS protocol card' },
        sourceRef: 'asra-last-2020',
        critical: true,
      },
    ],
    procedureChecklist: [
      {
        id: 'anesth-em-s1',
        text: { fa: 'با بروز علائم هشدار (وزوز گوش، سرگیجه، تنگی نفس، سیانوز): توقف فوری تزریق، تخلیه دهان و ارزیابی P-C-A-B و SpO2', en: 'At first warning signs (tinnitus, dizziness, dyspnea, cyanosis): halt injection, clear mouth, assess P-C-A-B and SpO2' },
        sourceRef: 'asra-last-2020',
        critical: true,
      },
      {
        id: 'anesth-em-s2',
        text: { fa: 'پوزیشن‌دهی مناسب (سوپاین در سنکوپ؛ نیمه‌نشسته در دیسترس بیمار هوشیار) و تجویز فوری اکسیژن ۱۰۰٪', en: 'Position appropriately (supine for syncope; upright if conscious dyspnea) and deliver 100% oxygen' },
        sourceRef: 'malamed-emergencies',
        critical: true,
      },
      {
        id: 'anesth-em-s3',
        text: { fa: 'در آنافیلاکسی، LAST یا متهموگلوبینمی: فعال‌سازی فوری ۱۱۵/EMS، تزریق اپی‌نفرین عضلانی آنافیلاکسی طبق کارت کلینیک و اجرای پروتکل ASRA/انتقال بیمارستانی', en: 'For anaphylaxis, LAST, or methemoglobinemia: activate EMS immediately, administer IM epinephrine per clinic card (anaphylaxis), and initiate ASRA/hospital transfer protocol' },
        sourceRef: 'asra-last-2020',
        critical: true,
      },
    ],
    qualityControl: [
      { fa: 'ثبت گزارش واقعه اورژانس با زمان دقیق علائم حیاتی و جایگزینی فوری اقلام مصرف‌شده کیت پیش از درمان بعدی', en: 'Complete timestamped emergency incident log and immediately restock expended kit items and oxygen' },
    ],
    troubleshooting: [
      { fa: 'عدم بازگشت هوشیاری یا بروز تشنج/ایست تنفسی: تماس مجدد با اورژانس (۱۱۵/EMS)، تهویه با آمبوبگ و اکسیژن ۱۰۰٪ و اتصال پدهای AED.', en: 'Non-recovery or seizure/apnea: confirm EMS dispatch, ventilate with 100% O2 via BVM, and attach AED pads promptly.' },
    ],
    documentation: [
      { fa: 'ثبت واقعه اورژانس شامل دقیقه شروع، داروهای بی‌حسی قبلی، علائم حیاتی پیاپی و خلاصه تحویل به اورژانس', en: 'Complete incident report detailing timestamps, prior anesthetic doses, serial vitals, and EMS handoff summary' },
    ],
    safetyNotes: [
      { fa: 'علائم اولیه LAST شامل گزگز اطراف دهان، وزوز گوش، طعم فلزی و بی‌قراری است؛ در هر شک به LAST یا متهموگلوبینمی بلافاصله تزریق را متوقف کرده و اکسیژن ۱۰۰٪ برقرار کنید.', en: 'Early LAST signs include circumoral numbness, tinnitus, metallic taste, and agitation; halt injection immediately and deliver 100% O2 while activating EMS.' },
    ],
    commonMistakes: [
      { fa: 'نگهداری داروهای منقضی در کیت اورژانس، نبود کپسول اکسیژن پر یا تاخیر در تماس با اورژانس و تجویز اپی‌نفرین در آنافیلاکسی.', en: 'Allowing emergency kit drugs to expire, neglecting oxygen pressure checks, or delaying EMS and IM epinephrine in anaphylaxis.' },
    ],
    sourceIds: ['malamed-emergencies', 'malamed-anesthesia', 'asra-last-2020', 'fda-benzocaine-2018', 'asa-classification-2020', 'local-clinic-protocol-unverified'],
    tags: ['emergency equipment', 'last', 'epinephrine', 'oxygen', 'methemoglobinemia', 'اورژانس بی حسی'],
  }),
];
