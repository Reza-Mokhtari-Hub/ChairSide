import React from 'react';

interface LinearProgressProps {
  percentage: number;
  label?: string;
  compact?: boolean;
}

export const LinearProgress: React.FC<LinearProgressProps> = ({
  percentage,
  label,
  compact = false,
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
          <span>{label}</span>
          <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-300">
            {clamped}%
          </span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800 ${
          compact ? 'h-1.5' : 'h-2'
        }`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-teal-600 transition-transform duration-200 ease-out dark:bg-teal-400"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};

interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  size = 44,
  strokeWidth = 4,
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg className="-rotate-90" width={size} height={size} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-teal-600 transition-all duration-200 dark:text-teal-400"
        />
      </svg>
      <span className="absolute text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-200">
        {clamped}%
      </span>
    </div>
  );
};
