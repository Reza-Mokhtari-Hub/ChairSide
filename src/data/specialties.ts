import { Specialty } from '../types/clinical';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'endodontics',
    title: { fa: 'اندودانتیکس (درمان ریشه)', en: 'Endodontics' },
    description: {
      fa: 'پروتکل‌های دسترسی، تعیین طول کارکرد، آماده‌سازی کانال و پرکردن ریشه',
      en: 'Access cavity, working length determination, canal shaping, and obturation protocols',
    },
    icon: 'Activity',
    accentClass: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    badgeTextClass: 'text-teal-700 dark:text-teal-300',
  },
  {
    id: 'restorative',
    title: { fa: 'دندانپزشکی ترمیمی', en: 'Restorative Dentistry' },
    description: {
      fa: 'تراش حفره، سیستم‌های ادهزیو، ترمیم کامپوزیت و آمالگام و کنترل اکلوژن',
      en: 'Cavity preparation, adhesive protocols, direct composite & amalgam restorations',
    },
    icon: 'Layers',
    accentClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    badgeTextClass: 'text-sky-700 dark:text-sky-300',
  },
  {
    id: 'prosthodontics',
    title: { fa: 'پروتزهای دندانی', en: 'Prosthodontics' },
    description: {
      fa: 'تراش روکش و بریج، مدیریت بافت لثه، قالب‌گیری دقیق و سمان کردن',
      en: 'Crown preparation, tissue retraction, definitive impressions, and cementation',
    },
    icon: 'Crown',
    accentClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    badgeTextClass: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    id: 'periodontics',
    title: { fa: 'پریودانتیکس (بیماری‌های لثه)', en: 'Periodontics' },
    description: {
      fa: 'چارتینگ پریودنتال، جرم‌گیری و تسطیح سطح ریشه، درمان‌های نگهدارنده',
      en: 'Periodontal charting, scaling & root planing, and supportive maintenance',
    },
    icon: 'HeartPulse',
    accentClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    badgeTextClass: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    id: 'oral-surgery',
    title: { fa: 'جراحی دهان و فک', en: 'Oral Surgery' },
    description: {
      fa: 'کشیدن ساده و جراحی دندان، بخیه‌زدن، کنترل خونریزی و مراقبت پس از جراحی',
      en: 'Simple & surgical extractions, suturing, hemostasis, and post-op management',
    },
    icon: 'Scissors',
    accentClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    badgeTextClass: 'text-rose-700 dark:text-rose-300',
  },
  {
    id: 'pediatric',
    title: { fa: 'دندانپزشکی کودکان', en: 'Pediatric Dentistry' },
    description: {
      fa: 'مدیریت رفتار کودک، پالپوتومی، روکش SSC و فیشور سیلانت',
      en: 'Behavior guidance, pulpotomy, stainless steel crowns, and fissure sealants',
    },
    icon: 'Smile',
    accentClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    badgeTextClass: 'text-amber-700 dark:text-amber-300',
  },
  {
    id: 'orthodontics',
    title: { fa: 'ارتودنسی', en: 'Orthodontics' },
    description: {
      fa: 'ارزیابی مال‌اکلوژن، باندینگ براکت، تعویض آرچ‌وایر و کنترل اضطراری ارتودنسی',
      en: 'Malocclusion assessment, bracket bonding, archwire sequencing, and urgent care',
    },
    icon: 'Sliders',
    accentClass: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
    badgeTextClass: 'text-cyan-700 dark:text-cyan-300',
  },
  {
    id: 'radiology',
    title: { fa: 'رادیولوژی دهان و فک', en: 'Oral Radiology' },
    description: {
      fa: 'تکنیک پارالل پریاپیکال، بایت‌وینگ، خطاهای رایج و حفاظت در برابر اشعه',
      en: 'Paralleling periapical, bitewing projections, troubleshooting, and ALARA safety',
    },
    icon: 'Scan',
    accentClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    badgeTextClass: 'text-slate-700 dark:text-slate-300',
  },
  {
    id: 'anesthesia',
    title: { fa: 'بی‌حسی موضعی', en: 'Dental Anesthesia' },
    description: {
      fa: 'بلاک عصب آلوئولار تحتانی، انفیلتراسیون، دوزاژ ایمن و مدیریت شکست بی‌حسی',
      en: 'IANB technique, infiltration, maximum safe dosing, and hot-tooth protocols',
    },
    icon: 'Syringe',
    accentClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    badgeTextClass: 'text-blue-700 dark:text-blue-300',
  },
  {
    id: 'infection-control',
    title: { fa: 'کنترل عفونت', en: 'Infection Control' },
    description: {
      fa: 'آماده‌سازی یونیت بین بیماران، استریلیزاسیون ابزارها و مدیریت مواجهه شغلی',
      en: 'Operatory turnover, instrument sterilization cycle, and sharps exposure protocol',
    },
    icon: 'ShieldCheck',
    accentClass: 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
    badgeTextClass: 'text-teal-800 dark:text-teal-300',
  },
  {
    id: 'dental-materials',
    title: { fa: 'مواد دندانی کاربردی', en: 'Dental Materials' },
    description: {
      fa: 'اصول اختلاط سمان‌ها، قالب‌های الاستومری و انتخاب سیستم ادهزیو',
      en: 'Cement mixing ratios, elastomeric impression handling, and adhesive selection',
    },
    icon: 'FlaskConical',
    accentClass: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    badgeTextClass: 'text-violet-700 dark:text-violet-300',
  },
  {
    id: 'general',
    title: { fa: 'دندانپزشکی عمومی و اورژانس', en: 'General Dentistry' },
    description: {
      fa: 'معاینه جامع بیمار جدید، تریاژ درد حاد و اورژانس‌های پزشکی در مطب',
      en: 'Comprehensive oral exam, acute pain triage, and chairside medical emergencies',
    },
    icon: 'Stethoscope',
    accentClass: 'bg-slate-100 text-navy-800 dark:bg-slate-800 dark:text-slate-200',
    badgeTextClass: 'text-slate-700 dark:text-slate-300',
  },
];
