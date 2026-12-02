import React from 'react';
import { InstrumentImageKey } from '../../types/clinical';

interface InstrumentIllustrationProps {
  imageKey: InstrumentImageKey;
  className?: string;
}

export const InstrumentIllustration: React.FC<InstrumentIllustrationProps> = ({
  imageKey,
  className = 'h-16 w-24',
}) => {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="116"
        height="76"
        rx="12"
        className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700"
        strokeWidth="1.5"
      />
      {imageKey === 'dg16' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="28" y1="40" x2="92" y2="40" className="stroke-[#0F2942] dark:stroke-slate-300" strokeWidth="5" />
          <line x1="42" y1="40" x2="78" y2="40" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" strokeDasharray="3 3" />
          <path d="M28 40 L18 33 L12 24" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="2.2" />
          <path d="M92 40 L102 47 L108 56" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="2.2" />
          <circle cx="12" cy="24" r="2" className="fill-teal-600 dark:fill-teal-400" />
          <circle cx="108" cy="56" r="2" className="fill-teal-600 dark:fill-teal-400" />
        </g>
      )}
      {imageKey === 'curette' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="28" y1="44" x2="88" y2="44" className="stroke-[#0F2942] dark:stroke-slate-300" strokeWidth="5.5" />
          <path d="M88 44 C95 44 98 35 103 31 C107 28 110 32 106 36 C103 39 98 41 96 43" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.4" />
          <path d="M28 44 C21 44 18 35 13 31 C9 28 6 32 10 36" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="2.2" />
        </g>
      )}
      {imageKey === 'probe' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="42" x2="74" y2="42" className="stroke-[#0F2942] dark:stroke-slate-300" strokeWidth="5" />
          <path d="M74 42 L90 42 L98 22" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="2.6" />
          <line x1="92" y1="36" x2="96" y2="38" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <line x1="94" y1="31" x2="98" y2="33" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <line x1="96" y1="26" x2="100" y2="28" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
        </g>
      )}
      {imageKey === 'periotome' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="36" width="54" height="8" rx="4" className="fill-[#0F2942] dark:fill-slate-400" />
          <path d="M74 40 L94 40 L108 37 L108 43 L94 40" className="fill-teal-600 stroke-teal-700 dark:fill-teal-400 dark:stroke-teal-300" strokeWidth="1.5" />
          <line x1="30" y1="37" x2="30" y2="43" className="stroke-white/60" strokeWidth="1.5" />
          <line x1="38" y1="37" x2="38" y2="43" className="stroke-white/60" strokeWidth="1.5" />
        </g>
      )}
      {imageKey === 'matrix-ring' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 50 C34 40 38 22 60 22 C82 22 86 40 80 50" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="4.5" />
          <rect x="35" y="48" width="12" height="12" rx="3" className="fill-teal-600 dark:fill-teal-400" />
          <rect x="73" y="48" width="12" height="12" rx="3" className="fill-teal-600 dark:fill-teal-400" />
          <path d="M48 56 C54 61 66 61 72 56" className="stroke-teal-700 dark:stroke-teal-300" strokeWidth="2.5" strokeDasharray="3 2" />
        </g>
      )}
      {imageKey === 'mirror-pliers' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="54" x2="72" y2="30" className="stroke-[#0F2942] dark:stroke-slate-300" strokeWidth="4.5" />
          <circle cx="88" cy="24" r="11" className="fill-teal-100 stroke-[#0F2942] dark:fill-teal-950 dark:stroke-teal-300" strokeWidth="2.5" />
          <path d="M28 60 L92 52 L96 56 L30 62" className="stroke-teal-700 dark:stroke-teal-400" strokeWidth="2" />
        </g>
      )}
      {imageKey === 'endo-files' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          {[28, 44, 60].map((y, idx) => (
            <g key={y}>
              <rect
                x="22"
                y={y - 5}
                width="14"
                height="10"
                rx="2.5"
                className={
                  idx === 0
                    ? 'fill-rose-500'
                    : idx === 1
                    ? 'fill-amber-400'
                    : 'fill-sky-500'
                }
              />
              <line x1="36" y1={y} x2="96" y2={y} className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth={2 + idx * 0.4} />
              <line x1="68" y1={y - 3} x2="68" y2={y + 3} className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
            </g>
          ))}
        </g>
      )}
      {imageKey === 'rubber-dam-forceps' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 56 C40 48 56 42 84 36 L98 28" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="3.5" />
          <path d="M22 24 C40 32 56 38 84 44 L98 52" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="3.5" />
          <circle cx="62" cy="40" r="4" className="fill-teal-600 dark:fill-teal-400" />
          <path d="M98 28 L104 32 M98 52 L104 48" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
        </g>
      )}
      {imageKey === 'composite-instrument' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="28" y="36" width="62" height="8" rx="4" className="fill-[#0F2942] dark:fill-slate-300" />
          <path d="M90 40 L106 35 L108 41 L92 43" className="fill-amber-400 stroke-amber-600" strokeWidth="1.5" />
          <path d="M28 40 L16 40" className="stroke-amber-500" strokeWidth="3" />
          <circle cx="14" cy="40" r="3.5" className="fill-amber-400 stroke-amber-600" strokeWidth="1.5" />
        </g>
      )}
      {imageKey === 'elevator-forceps' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 56 C42 50 64 46 82 40 C90 36 98 30 102 24" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="4" />
          <path d="M20 26 C42 32 64 36 82 40 C90 44 98 50 102 56" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="4" />
          <circle cx="80" cy="40" r="4.5" className="fill-teal-600 dark:fill-teal-400" />
        </g>
      )}
      {imageKey === 'cord-crown' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="44" x2="78" y2="44" className="stroke-[#0F2942] dark:stroke-slate-300" strokeWidth="5" />
          <path d="M78 44 L94 34 L104 26" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="2.5" />
          <circle cx="104" cy="26" r="4.5" className="fill-teal-100 stroke-teal-700 dark:fill-teal-950 dark:stroke-teal-400" strokeWidth="2" />
          <line x1="101" y1="26" x2="107" y2="26" className="stroke-teal-700 dark:stroke-teal-300" strokeWidth="1.5" />
        </g>
      )}
      {imageKey === 'ortho-tweezers' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 36 L88 38 L104 34" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="3" />
          <path d="M22 46 L88 42 L104 46" className="stroke-[#0F2942] dark:stroke-slate-200" strokeWidth="3" />
          <rect x="64" y="34" width="8" height="12" rx="2" className="fill-teal-600 dark:fill-teal-400" />
        </g>
      )}
    </svg>
  );
};
