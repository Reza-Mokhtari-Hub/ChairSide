import { Subcategory } from '../types/clinical';

export const SUBCATEGORIES: Subcategory[] = [
  // 1. ENDODONTICS (12)
  { id: 'endo-root-canal-prep', specialtyId: 'endodontics', title: { fa: 'آماده‌سازی درمان ریشه', en: 'Root Canal Preparation' } },
  { id: 'endo-instrument-setup', specialtyId: 'endodontics', title: { fa: 'چیدمان ابزار درمان ریشه', en: 'Root Canal Instrument Setup' } },
  { id: 'endo-working-length', specialtyId: 'endodontics', title: { fa: 'تعیین طول کارکرد', en: 'Working Length Determination' } },
  { id: 'endo-canal-irrigation', specialtyId: 'endodontics', title: { fa: 'شستشوی کانال ریشه', en: 'Canal Irrigation' } },
  { id: 'endo-canal-shaping', specialtyId: 'endodontics', title: { fa: 'شکل‌دهی کانال ریشه', en: 'Canal Shaping' } },
  { id: 'endo-obturation-prep', specialtyId: 'endodontics', title: { fa: 'آماده‌سازی پرکردن کانال (آبچوریشن)', en: 'Obturation Preparation' } },
  { id: 'endo-temp-restoration', specialtyId: 'endodontics', title: { fa: 'ترمیم موقت بین جلسات', en: 'Temporary Restoration' } },
  { id: 'endo-rubber-dam', specialtyId: 'endodontics', title: { fa: 'ایزولاسیون با رابردم در اندو', en: 'Rubber Dam Isolation' } },
  { id: 'endo-instruments', specialtyId: 'endodontics', title: { fa: 'ابزارهای اندودانتیکس', en: 'Endodontic Instruments' } },
  { id: 'endo-materials', specialtyId: 'endodontics', title: { fa: 'مواد اندودانتیکس', en: 'Endodontic Materials' } },
  { id: 'endo-access-cavity', specialtyId: 'endodontics', title: { fa: 'آماده‌سازی حفره دسترسی', en: 'Access Cavity Preparation' } },
  { id: 'endo-emergency-ref', specialtyId: 'endodontics', title: { fa: 'مرجع اورژانس‌های اندودانتیکس', en: 'Endodontic Emergency Reference' } },

  // 2. RESTORATIVE DENTISTRY (11)
  { id: 'rest-direct-composite', specialtyId: 'restorative', title: { fa: 'ترمیم مستقیم کامپوزیت', en: 'Direct Composite Restoration' } },
  { id: 'rest-posterior-composite', specialtyId: 'restorative', title: { fa: 'کامپوزیت دندان‌های خلفی', en: 'Posterior Composite' } },
  { id: 'rest-anterior-composite', specialtyId: 'restorative', title: { fa: 'کامپوزیت دندان‌های قدامی', en: 'Anterior Composite' } },
  { id: 'rest-cavity-prep', specialtyId: 'restorative', title: { fa: 'تراش و آماده‌سازی حفره', en: 'Cavity Preparation' } },
  { id: 'rest-matrix-systems', specialtyId: 'restorative', title: { fa: 'سیستم‌های ماتریکس و وج', en: 'Matrix Systems' } },
  { id: 'rest-rubber-dam', specialtyId: 'restorative', title: { fa: 'ایزولاسیون رابردم در ترمیمی', en: 'Rubber Dam Isolation' } },
  { id: 'rest-bonding-systems', specialtyId: 'restorative', title: { fa: 'سیستم‌های باندینگ دندانی', en: 'Bonding Systems' } },
  { id: 'rest-etching', specialtyId: 'restorative', title: { fa: 'مراحل اسید اچ', en: 'Etching Procedures' } },
  { id: 'rest-finishing-polishing', specialtyId: 'restorative', title: { fa: 'پرداخت و پالیش نهایی', en: 'Finishing and Polishing' } },
  { id: 'rest-glass-ionomer', specialtyId: 'restorative', title: { fa: 'ترمیم گلاس آینومر', en: 'Glass Ionomer Restoration' } },
  { id: 'rest-liners-bases', specialtyId: 'restorative', title: { fa: 'لاینرها و بیس‌های محافظ پالپ', en: 'Dental Liners and Bases' } },

  // 3. PROSTHODONTICS (11)
  { id: 'prostho-crown-prep', specialtyId: 'prosthodontics', title: { fa: 'آماده‌سازی و تراش روکش', en: 'Crown Preparation' } },
  { id: 'prostho-bridge-prep', specialtyId: 'prosthodontics', title: { fa: 'آماده‌سازی بریج ثابت', en: 'Bridge Preparation' } },
  { id: 'prostho-conv-impression', specialtyId: 'prosthodontics', title: { fa: 'قالب‌گیری متداول (سنتی)', en: 'Conventional Impression' } },
  { id: 'prostho-digital-impression', specialtyId: 'prosthodontics', title: { fa: 'قالب‌گیری دیجیتال (اسکن داخل دهانی)', en: 'Digital Impression' } },
  { id: 'prostho-temp-crown', specialtyId: 'prosthodontics', title: { fa: 'ساخت و تطبیق روکش موقت', en: 'Temporary Crown' } },
  { id: 'prostho-crown-cementation', specialtyId: 'prosthodontics', title: { fa: 'سمان کردن روکش و پروتز ثابت', en: 'Crown Cementation' } },
  { id: 'prostho-veneer-prep', specialtyId: 'prosthodontics', title: { fa: 'آماده‌سازی لمینیت و ونیر', en: 'Veneer Preparation' } },
  { id: 'prostho-complete-denture', specialtyId: 'prosthodontics', title: { fa: 'مراحل پروتز کامل متحرک', en: 'Complete Denture' } },
  { id: 'prostho-partial-denture', specialtyId: 'prosthodontics', title: { fa: 'پروتز پارسیل متحرک', en: 'Partial Denture' } },
  { id: 'prostho-bite-registration', specialtyId: 'prosthodontics', title: { fa: 'ثبت بایت و رابطه فکی', en: 'Bite Registration' } },
  { id: 'prostho-occlusal-adjust', specialtyId: 'prosthodontics', title: { fa: 'تنظیم اکلوژن', en: 'Occlusal Adjustment' } },

  // 4. PERIODONTICS (7)
  { id: 'perio-exam', specialtyId: 'periodontics', title: { fa: 'معاینه پریودنتال', en: 'Periodontal Examination' } },
  { id: 'perio-charting', specialtyId: 'periodontics', title: { fa: 'چارتینگ پریودنتال', en: 'Periodontal Charting' } },
  { id: 'perio-srp', specialtyId: 'periodontics', title: { fa: 'جرم‌گیری و تسطیح سطح ریشه', en: 'Scaling and Root Planing' } },
  { id: 'perio-ultrasonic', specialtyId: 'periodontics', title: { fa: 'کاربرد اسکیلرهای اولتراسونیک', en: 'Ultrasonic Scalers' } },
  { id: 'perio-instruments', specialtyId: 'periodontics', title: { fa: 'ابزارهای پریودانتیکس', en: 'Periodontal Instruments' } },
  { id: 'perio-maintenance', specialtyId: 'periodontics', title: { fa: 'درمان نگهدارنده پریودنتال', en: 'Periodontal Maintenance' } },
  { id: 'perio-surgery-prep', specialtyId: 'periodontics', title: { fa: 'آماده‌سازی جراحی پریودنتال', en: 'Periodontal Surgery Preparation' } },

  // 5. ORAL SURGERY (10)
  { id: 'surg-simple-extraction', specialtyId: 'oral-surgery', title: { fa: 'آماده‌سازی کشیدن ساده دندان', en: 'Simple Tooth Extraction Setup' } },
  { id: 'surg-surgical-extraction', specialtyId: 'oral-surgery', title: { fa: 'آماده‌سازی کشیدن جراحی', en: 'Surgical Extraction Setup' } },
  { id: 'surg-tray-prep', specialtyId: 'oral-surgery', title: { fa: 'چیدمان سینی جراحی', en: 'Surgical Tray Preparation' } },
  { id: 'surg-suture-materials', specialtyId: 'oral-surgery', title: { fa: 'مواد و نخ‌های بخیه', en: 'Suture Materials' } },
  { id: 'surg-suturing-instruments', specialtyId: 'oral-surgery', title: { fa: 'ابزارهای بخیه‌زدن', en: 'Suturing Instruments' } },
  { id: 'surg-flap-prep', specialtyId: 'oral-surgery', title: { fa: 'آماده‌سازی جراحی فلپ', en: 'Flap Surgery Preparation' } },
  { id: 'surg-bone-graft', specialtyId: 'oral-surgery', title: { fa: 'مواد پیوند استخوان', en: 'Bone Graft Materials' } },
  { id: 'surg-implant-prep', specialtyId: 'oral-surgery', title: { fa: 'آماده‌سازی جراحی ایمپلنت', en: 'Implant Surgery Preparation' } },
  { id: 'surg-postop-instructions', specialtyId: 'oral-surgery', title: { fa: 'دستورالعمل‌های پس از جراحی', en: 'Postoperative Instructions' } },
  { id: 'surg-instrument-prep', specialtyId: 'oral-surgery', title: { fa: 'آماده‌سازی ابزارهای جراحی', en: 'Surgical Instrument Preparation' } },

  // 6. PEDIATRIC DENTISTRY (8)
  { id: 'ped-exam', specialtyId: 'pediatric', title: { fa: 'معاینه دندانپزشکی کودکان', en: 'Pediatric Examination' } },
  { id: 'ped-fissure-sealant', specialtyId: 'pediatric', title: { fa: 'فیشور سیلانت (شیارپوش)', en: 'Fissure Sealant' } },
  { id: 'ped-fluoride', specialtyId: 'pediatric', title: { fa: 'فلورایدتراپی موضعی', en: 'Fluoride Application' } },
  { id: 'ped-composite', specialtyId: 'pediatric', title: { fa: 'ترمیم کامپوزیت کودکان', en: 'Pediatric Composite Restoration' } },
  { id: 'ped-pulpotomy', specialtyId: 'pediatric', title: { fa: 'پالپوتومی دندان شیری', en: 'Pulpotomy' } },
  { id: 'ped-pulpectomy', specialtyId: 'pediatric', title: { fa: 'پالپکتومی دندان شیری', en: 'Pulpectomy' } },
  { id: 'ped-ssc', specialtyId: 'pediatric', title: { fa: 'روکش استنلس استیل (SSC)', en: 'Stainless Steel Crown' } },
  { id: 'ped-instruments', specialtyId: 'pediatric', title: { fa: 'ابزارهای دندانپزشکی کودکان', en: 'Pediatric Dental Instruments' } },

  // 7. ORTHODONTICS (7)
  { id: 'ortho-bracket-bonding', specialtyId: 'orthodontics', title: { fa: 'آماده‌سازی باندینگ براکت', en: 'Bracket Bonding Setup' } },
  { id: 'ortho-wire-change', specialtyId: 'orthodontics', title: { fa: 'تعویض آرچ‌وایر و مراقبت اضطراری', en: 'Wire Change' } },
  { id: 'ortho-impression', specialtyId: 'orthodontics', title: { fa: 'قالب‌گیری ارتودنسی', en: 'Orthodontic Impression' } },
  { id: 'ortho-digital-scan', specialtyId: 'orthodontics', title: { fa: 'اسکن دیجیتال ارتودنسی', en: 'Orthodontic Digital Scanning' } },
  { id: 'ortho-retainer-prep', specialtyId: 'orthodontics', title: { fa: 'آماده‌سازی ریتینر (نگهدارنده)', en: 'Retainer Preparation' } },
  { id: 'ortho-instruments', specialtyId: 'orthodontics', title: { fa: 'ابزارهای ارتودنسی', en: 'Orthodontic Instruments' } },
  { id: 'ortho-materials', specialtyId: 'orthodontics', title: { fa: 'مواد ارتودنسی', en: 'Orthodontic Materials' } },

  // 8. ORAL RADIOLOGY (7)
  { id: 'rad-periapical', specialtyId: 'radiology', title: { fa: 'رادیوگرافی پریاپیکال', en: 'Periapical Radiography' } },
  { id: 'rad-bitewing', specialtyId: 'radiology', title: { fa: 'رادیوگرافی بایت‌وینگ', en: 'Bitewing Radiography' } },
  { id: 'rad-panoramic', specialtyId: 'radiology', title: { fa: 'رادیوگرافی پانورامیک (OPG)', en: 'Panoramic Radiography' } },
  { id: 'rad-cbct-prep', specialtyId: 'radiology', title: { fa: 'آماده‌سازی اسکن CBCT', en: 'CBCT Preparation' } },
  { id: 'rad-positioning', specialtyId: 'radiology', title: { fa: 'پوزیشن‌دهی سنسور و بیمار', en: 'Radiographic Positioning' } },
  { id: 'rad-protection', specialtyId: 'radiology', title: { fa: 'اصول حفاظت در برابر اشعه', en: 'Radiation Protection' } },
  { id: 'rad-anatomy', specialtyId: 'radiology', title: { fa: 'آناتومی رادیوگرافیک طبیعی', en: 'Radiographic Anatomy' } },

  // 9. DENTAL ANESTHESIA (7)
  { id: 'anesth-instruments', specialtyId: 'anesthesia', title: { fa: 'ابزارهای بی‌حسی موضعی', en: 'Local Anesthesia Instruments' } },
  { id: 'anesth-cartridges', specialtyId: 'anesthesia', title: { fa: 'انواع کارپول بی‌حسی', en: 'Anesthetic Cartridge Types' } },
  { id: 'anesth-syringes', specialtyId: 'anesthesia', title: { fa: 'انواع سرنگ‌های دندانی', en: 'Syringe Types' } },
  { id: 'anesth-needles', specialtyId: 'anesthesia', title: { fa: 'انواع سرسوزن و تکنیک تزریق', en: 'Needle Types' } },
  { id: 'anesth-max-dose', specialtyId: 'anesthesia', title: { fa: 'مرجع حداکثر دوز مجاز', en: 'Maximum Dose Reference' } },
  { id: 'anesth-documentation', specialtyId: 'anesthesia', title: { fa: 'مستندسازی بی‌حسی در پرونده', en: 'Anesthesia Documentation' } },
  { id: 'anesth-emergency-equip', specialtyId: 'anesthesia', title: { fa: 'تجهیزات اورژانس بی‌حسی', en: 'Emergency Equipment' } },

  // 10. INFECTION CONTROL (9)
  { id: 'inf-ppe', specialtyId: 'infection-control', title: { fa: 'تجهیزات حفاظت فردی (PPE)', en: 'Personal Protective Equipment' } },
  { id: 'inf-surface-disinfection', specialtyId: 'infection-control', title: { fa: 'ضدعفونی سطوح بالینی', en: 'Surface Disinfection' } },
  { id: 'inf-instrument-cleaning', specialtyId: 'infection-control', title: { fa: 'شستشو و پاکسازی اولیه ابزارها', en: 'Instrument Cleaning' } },
  { id: 'inf-instrument-packaging', specialtyId: 'infection-control', title: { fa: 'بسته‌بندی و پوچ‌گذاری ابزارها', en: 'Instrument Packaging' } },
  { id: 'inf-sterilization-workflow', specialtyId: 'infection-control', title: { fa: 'چرخه کامل استریلیزاسیون', en: 'Sterilization Workflow' } },
  { id: 'inf-sterilization-monitoring', specialtyId: 'infection-control', title: { fa: 'پایش شیمیایی و بیولوژیک استریل', en: 'Sterilization Monitoring' } },
  { id: 'inf-autoclave-docs', specialtyId: 'infection-control', title: { fa: 'ثبت و مستندسازی اتوکلاو', en: 'Autoclave Documentation' } },
  { id: 'inf-waste-management', specialtyId: 'infection-control', title: { fa: 'مدیریت پسماندهای پزشکی و تیز', en: 'Clinical Waste Management' } },
  { id: 'inf-waterline', specialtyId: 'infection-control', title: { fa: 'نگهداری خطوط آب یونیت (DUWL)', en: 'Dental Unit Waterline Maintenance' } },

  // 11. DENTAL MATERIALS (11)
  { id: 'mat-composites', specialtyId: 'dental-materials', title: { fa: 'رزین‌های کامپوزیت', en: 'Composite Resins' } },
  { id: 'mat-adhesives', specialtyId: 'dental-materials', title: { fa: 'سیستم‌های ادهزیو', en: 'Adhesive Systems' } },
  { id: 'mat-etchants', specialtyId: 'dental-materials', title: { fa: 'مواد اسید اچ', en: 'Etching Materials' } },
  { id: 'mat-impressions', specialtyId: 'dental-materials', title: { fa: 'مواد قالب‌گیری', en: 'Impression Materials' } },
  { id: 'mat-temporary', specialtyId: 'dental-materials', title: { fa: 'مواد ترمیم موقت', en: 'Temporary Materials' } },
  { id: 'mat-cements', specialtyId: 'dental-materials', title: { fa: 'سمان‌های دندانی', en: 'Dental Cements' } },
  { id: 'mat-gutta-percha', specialtyId: 'dental-materials', title: { fa: 'گوتاپرکا و پیپرپوینت', en: 'Gutta Percha' } },
  { id: 'mat-endo-sealers', specialtyId: 'dental-materials', title: { fa: 'سیلرهای اندودانتیکس', en: 'Endodontic Sealers' } },
  { id: 'mat-luting-cements', specialtyId: 'dental-materials', title: { fa: 'سمان‌های لوتینگ (چسباننده)', en: 'Luting Cements' } },
  { id: 'mat-liners', specialtyId: 'dental-materials', title: { fa: 'لاینرها و محافظ‌های پالپ', en: 'Dental Liners' } },
  { id: 'mat-disinfectants', specialtyId: 'dental-materials', title: { fa: 'مواد ضدعفونی‌کننده بالینی', en: 'Disinfectants' } },

  // 12. GENERAL DENTISTRY (7)
  { id: 'gen-initial-exam', specialtyId: 'general', title: { fa: 'معاینه اولیه جامع بیمار', en: 'Initial Examination' } },
  { id: 'gen-medical-history', specialtyId: 'general', title: { fa: 'اخذ شرح حال پزشکی و دارویی', en: 'Medical History' } },
  { id: 'gen-documentation', specialtyId: 'general', title: { fa: 'مستندسازی بالینی و پرونده', en: 'Clinical Documentation' } },
  { id: 'gen-treatment-prep', specialtyId: 'general', title: { fa: 'آماده‌سازی درمان و تریاژ اورژانس', en: 'Treatment Preparation' } },
  { id: 'gen-instruments', specialtyId: 'general', title: { fa: 'ابزارهای پایه معاینه و درمان', en: 'Dental Instruments' } },
  { id: 'gen-patient-comm', specialtyId: 'general', title: { fa: 'ارتباط موثر و رضایت آگاهانه بیمار', en: 'Patient Communication' } },
  { id: 'gen-room-prep', specialtyId: 'general', title: { fa: 'آماده‌سازی اتاق درمان و یونیت', en: 'Treatment Room Preparation' } },
];
