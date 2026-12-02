import { TimerInstance, TimerMode, TimerPreset } from '../types/clinical';

export const WORKFLOW_TIMER_PRESETS: TimerPreset[] = [
  {
    id: 'preset-workflow-15s',
    label: {
      fa: 'تایمر سریع ۱۵ ثانیه‌ای (الگوی تمرینی)',
      en: '15-Second Interval (Workflow Preset)',
    },
    durationSec: 15,
    note: {
      fa: 'الگوی کوتاه عمومی؛ زمان دقیق استفاده از هر ماده را مطابق بروشور سازنده تنظیم کنید.',
      en: 'General short workflow interval; verify exact timing in the specific product IFU.',
    },
  },
  {
    id: 'preset-workflow-20s',
    label: {
      fa: 'تایمر ۲۰ ثانیه‌ای (الگوی تمرینی)',
      en: '20-Second Interval (Workflow Preset)',
    },
    durationSec: 20,
    note: {
      fa: 'مناسب برای زمان‌سنجی مراحل کوتاه آزمایشگاهی و آموزشی کنار یونیت.',
      en: 'Useful for short educational and workflow pacing steps.',
    },
  },
  {
    id: 'preset-workflow-60s',
    label: {
      fa: 'تایمر ۱ دقیقه‌ای (پایش شستشو/زمان‌بندی)',
      en: '1-Minute Timer (Workflow Pacing)',
    },
    durationSec: 60,
    note: {
      fa: 'الگوی عمومی برای زمان‌بندی بخش‌های یک‌دقیقه‌ای؛ جایگزین دستورالعمل رسمی نیست.',
      en: 'General 1-minute workflow timer; not a universal clinical recommendation.',
    },
  },
  {
    id: 'preset-workflow-120s',
    label: {
      fa: 'تایمر ۲ دقیقه‌ای (کنترل فواصل زمانی)',
      en: '2-Minute Timer (Interval Check)',
    },
    durationSec: 120,
    note: {
      fa: 'برای زمان‌بندی فواصل اختلاط یا پایش مراحل آموزشی مطابق راهنمای محصول.',
      en: 'Educational timing reference; adjust according to manufacturer documentation.',
    },
  },
  {
    id: 'preset-workflow-300s',
    label: {
      fa: 'تایمر ۵ دقیقه‌ای (مدیریت زمان نوبت)',
      en: '5-Minute Timer (Session Block)',
    },
    durationSec: 300,
    note: {
      fa: 'کمک به مدیریت زمان بخش‌های آموزشی یا استراحت بیمار.',
      en: 'Supports appointment segment pacing or patient rest breaks.',
    },
  },
];

export function createTimerInstance(params: {
  id?: string;
  label: string;
  mode: TimerMode;
  durationSec?: number;
  soundEnabled?: boolean;
}): TimerInstance {
  const safeDurationSec = Math.max(1, Math.round(params.durationSec ?? 60));
  return {
    id: params.id ?? `tmr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: params.label.trim() || (params.mode === 'stopwatch' ? 'Stopwatch' : 'Timer'),
    mode: params.mode,
    durationMs: params.mode === 'countdown' ? safeDurationSec * 1000 : 0,
    accumulatedMs: 0,
    startedAtMs: null,
    soundEnabled: params.soundEnabled ?? true,
    notifiedDone: false,
  };
}

export function computeTimerElapsedMs(timer: TimerInstance, nowMs: number): number {
  if (timer.startedAtMs === null) {
    return timer.accumulatedMs;
  }
  return timer.accumulatedMs + Math.max(0, nowMs - timer.startedAtMs);
}

export function computeTimerRemainingMs(timer: TimerInstance, nowMs: number): number {
  if (timer.mode === 'stopwatch') {
    return computeTimerElapsedMs(timer, nowMs);
  }
  return Math.max(0, timer.durationMs - computeTimerElapsedMs(timer, nowMs));
}

export function hasCountdownFinished(timer: TimerInstance, nowMs: number): boolean {
  return timer.mode === 'countdown' && computeTimerRemainingMs(timer, nowMs) === 0;
}

export function startOrPauseTimer(timer: TimerInstance, nowMs: number): TimerInstance {
  if (timer.startedAtMs !== null) {
    // Pause
    const elapsed = computeTimerElapsedMs(timer, nowMs);
    return {
      ...timer,
      accumulatedMs:
        timer.mode === 'countdown' ? Math.min(timer.durationMs, elapsed) : elapsed,
      startedAtMs: null,
    };
  }

  // If countdown already reached 0, restart from 0 before starting
  const alreadyEnded = timer.mode === 'countdown' && timer.accumulatedMs >= timer.durationMs;
  return {
    ...timer,
    accumulatedMs: alreadyEnded ? 0 : timer.accumulatedMs,
    startedAtMs: nowMs,
    notifiedDone: alreadyEnded ? false : timer.notifiedDone,
  };
}

export function resetTimerInstance(timer: TimerInstance): TimerInstance {
  return {
    ...timer,
    accumulatedMs: 0,
    startedAtMs: null,
    notifiedDone: false,
  };
}

export function formatTimerDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(
      seconds
    ).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatStopwatchDuration(ms: number): string {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.floor(safeMs / 1000);
  const tenths = Math.floor((safeMs % 1000) / 100);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(
      seconds
    ).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}
