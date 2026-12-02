import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bell,
  BellOff,
  Clock,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer as TimerIcon,
  Trash2,
  Volume2,
} from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { AppSettings, TimerInstance } from '../../types/clinical';
import { playTimerChime } from '../../utils/soundNotifier';
import {
  computeTimerRemainingMs,
  createTimerInstance,
  formatStopwatchDuration,
  formatTimerDuration,
  hasCountdownFinished,
  resetTimerInstance,
  startOrPauseTimer,
  WORKFLOW_TIMER_PRESETS,
} from '../../utils/timerLogic';

interface TimersViewProps {
  settings: AppSettings;
  timers: TimerInstance[];
  t: Translations;
  onUpdateTimers: (
    updater: TimerInstance[] | ((prev: TimerInstance[]) => TimerInstance[])
  ) => void;
}

export const TimersView: React.FC<TimersViewProps> = ({
  settings,
  timers,
  t,
  onUpdateTimers,
}) => {
  const lang = settings.language;
  const [labelInput, setLabelInput] = useState('');
  const [minutesInput, setMinutesInput] = useState('1');
  const [secondsInput, setSecondsInput] = useState('0');
  const [nowMs, setNowMs] = useState(() => Date.now());

  const hasRunningTimers = timers.some((item) => item.startedAtMs !== null);

  useEffect(() => {
    if (!hasRunningTimers) return;
    const intervalId = window.setInterval(() => {
      const currentNow = Date.now();
      setNowMs(currentNow);
    }, 100);
    return () => window.clearInterval(intervalId);
  }, [hasRunningTimers]);

  // Detect countdown completions & trigger Web Audio sound notification once
  useEffect(() => {
    let chimeNeeded = false;
    let changed = false;

    const updated = timers.map((timer) => {
      if (
        timer.mode === 'countdown' &&
        timer.startedAtMs !== null &&
        !timer.notifiedDone &&
        hasCountdownFinished(timer, nowMs)
      ) {
        changed = true;
        if (timer.soundEnabled) {
          chimeNeeded = true;
        }
        return {
          ...timer,
          accumulatedMs: timer.durationMs,
          startedAtMs: null,
          notifiedDone: true,
        };
      }
      return timer;
    });

    if (changed) {
      onUpdateTimers(updated);
      if (chimeNeeded) {
        playTimerChime();
      }
    }
  }, [nowMs, onUpdateTimers, timers]);

  const handleAddCountdown = (e: React.FormEvent) => {
    e.preventDefault();
    const mins = Math.max(0, Number(minutesInput) || 0);
    const secs = Math.max(0, Number(secondsInput) || 0);
    const totalSec = Math.max(1, mins * 60 + secs);
    const defaultLabel =
      lang === 'fa' ? `تایمر ${timers.length + 1}` : `Timer ${timers.length + 1}`;
    const nextTimer = createTimerInstance({
      label: labelInput.trim() || defaultLabel,
      mode: 'countdown',
      durationSec: totalSec,
      soundEnabled: true,
    });
    onUpdateTimers((prev) => [nextTimer, ...prev]);
    setLabelInput('');
  };

  const handleAddStopwatch = () => {
    const defaultLabel =
      lang === 'fa'
        ? `کرونومتر ${timers.filter((tm) => tm.mode === 'stopwatch').length + 1}`
        : `Stopwatch ${timers.filter((tm) => tm.mode === 'stopwatch').length + 1}`;
    const nextTimer = createTimerInstance({
      label: labelInput.trim() || defaultLabel,
      mode: 'stopwatch',
      soundEnabled: false,
    });
    onUpdateTimers((prev) => [nextTimer, ...prev]);
    setLabelInput('');
  };

  const handleAddPreset = (presetId: string) => {
    const preset = WORKFLOW_TIMER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const nextTimer = createTimerInstance({
      label: preset.label[lang],
      mode: 'countdown',
      durationSec: preset.durationSec,
      soundEnabled: true,
    });
    onUpdateTimers((prev) => [nextTimer, ...prev]);
  };

  const handleToggleRun = (id: string) => {
    const currentNow = Date.now();
    setNowMs(currentNow);
    onUpdateTimers((prev) =>
      prev.map((tm) => (tm.id === id ? startOrPauseTimer(tm, currentNow) : tm))
    );
  };

  const handleReset = (id: string) => {
    onUpdateTimers((prev) => prev.map((tm) => (tm.id === id ? resetTimerInstance(tm) : tm)));
  };

  const handleToggleSound = (id: string) => {
    onUpdateTimers((prev) =>
      prev.map((tm) => (tm.id === id ? { ...tm, soundEnabled: !tm.soundEnabled } : tm))
    );
  };

  const handleDelete = (id: string) => {
    onUpdateTimers((prev) => prev.filter((tm) => tm.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header & Clinical Notice */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#101D2E]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#0F2942] dark:text-white">
              {t.timersView.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {t.timersView.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => playTimerChime()}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Volume2 className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>{t.timersView.testSound}</span>
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          <p>{t.timersView.clinicalDisclaimer}</p>
        </div>

        {/* Create Custom Countdown / Stopwatch */}
        <form onSubmit={handleAddCountdown} className="mt-5 grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <input
              type="text"
              value={labelInput}
              onChange={(e) => setLabelInput(e.target.value)}
              placeholder={t.timersView.timerLabelPlaceholder}
              aria-label={t.timersView.timerLabelPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:col-span-3">
            <label className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-900">
              <input
                type="number"
                min={0}
                max={180}
                value={minutesInput}
                onChange={(e) => setMinutesInput(e.target.value)}
                aria-label={t.timersView.minutesLabel}
                className="min-h-[42px] w-full bg-transparent text-sm font-semibold tabular-nums text-slate-900 focus:outline-none dark:text-white"
              />
              <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                {t.timersView.minutesLabel}
              </span>
            </label>
            <label className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-900">
              <input
                type="number"
                min={0}
                max={59}
                value={secondsInput}
                onChange={(e) => setSecondsInput(e.target.value)}
                aria-label={t.timersView.secondsLabel}
                className="min-h-[42px] w-full bg-transparent text-sm font-semibold tabular-nums text-slate-900 focus:outline-none dark:text-white"
              />
              <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                {t.timersView.secondsLabel}
              </span>
            </label>
          </div>

          <div className="flex flex-wrap gap-2 sm:col-span-4">
            <button
              type="submit"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.timersView.addCountdown}</span>
            </button>
            <button
              type="button"
              onClick={handleAddStopwatch}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Clock className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span>{t.timersView.addStopwatch}</span>
            </button>
          </div>
        </form>

        {/* Workflow Presets */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="mb-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t.timersView.presetsHeading}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_TIMER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleAddPreset(preset.id)}
                className="flex min-h-[60px] flex-col items-start justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-start transition-colors hover:border-teal-500/60 hover:bg-teal-50/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-teal-600/60"
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs font-bold text-[#0F2942] dark:text-white">
                  <span>{preset.label[lang]}</span>
                  <span className="shrink-0 tabular-nums text-teal-700 dark:text-teal-300">
                    {formatTimerDuration(preset.durationSec * 1000)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {preset.note[lang]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Simultaneous Timers */}
      <section className="space-y-3" aria-labelledby="active-timers-heading">
        <div className="flex items-center justify-between px-1">
          <h3
            id="active-timers-heading"
            className="flex items-center gap-2 text-base font-bold text-[#0F2942] dark:text-white"
          >
            <TimerIcon className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            <span>
              {t.timersView.activeTimersHeading} ({timers.length})
            </span>
          </h3>
        </div>

        {timers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-[#101D2E] dark:text-slate-400">
            {t.timersView.emptyTimers}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {timers.map((tm) => {
              const isRunning = tm.startedAtMs !== null;
              const isStopwatch = tm.mode === 'stopwatch';
              const valueMs = computeTimerRemainingMs(tm, nowMs);
              const isDone = tm.mode === 'countdown' && (tm.notifiedDone || valueMs === 0);
              const formatted = isStopwatch
                ? formatStopwatchDuration(valueMs)
                : formatTimerDuration(valueMs);

              const pct =
                !isStopwatch && tm.durationMs > 0
                  ? Math.max(0, Math.min(100, Math.round((valueMs / tm.durationMs) * 100)))
                  : null;

              return (
                <article
                  key={tm.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                    isDone
                      ? 'border-rose-400 bg-rose-50/60 dark:border-rose-700 dark:bg-rose-950/30'
                      : isRunning
                      ? 'border-teal-500/70 bg-white dark:border-teal-600 dark:bg-[#101D2E]'
                      : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#101D2E]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-medium text-teal-700 dark:text-teal-300">
                          {isStopwatch ? t.timersView.stopwatchLabel : t.timersView.countdownLabel}
                          {' · '}
                          <span
                            className={
                              isDone
                                ? 'font-bold text-rose-600 dark:text-rose-400'
                                : isRunning
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-slate-500 dark:text-slate-400'
                            }
                          >
                            {isDone
                              ? t.timersView.completedBadge
                              : isRunning
                              ? t.timersView.runningBadge
                              : t.timersView.pausedBadge}
                          </span>
                        </div>
                        <h4 className="mt-0.5 truncate text-base font-bold text-[#0F2942] dark:text-white">
                          {tm.label}
                        </h4>
                      </div>

                      <div className="flex items-center gap-1">
                        {!isStopwatch && (
                          <button
                            type="button"
                            onClick={() => handleToggleSound(tm.id)}
                            aria-pressed={tm.soundEnabled}
                            aria-label={
                              tm.soundEnabled ? t.timersView.soundOn : t.timersView.soundOff
                            }
                            className={`flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg ${
                              tm.soundEnabled
                                ? 'text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-950/60'
                                : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {tm.soundEnabled ? (
                              <Bell className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <BellOff className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(tm.id)}
                          aria-label={`${t.timersView.deleteTimer}: ${tm.label}`}
                          className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div
                      dir="ltr"
                      className="my-4 text-center text-4xl font-bold tracking-tight tabular-nums text-[#0F2942] dark:text-white"
                    >
                      {formatted}
                    </div>

                    {pct !== null && (
                      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full transition-all ${
                            isDone ? 'bg-rose-500' : 'bg-teal-600 dark:bg-teal-400'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleRun(tm.id)}
                      className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-white transition-colors ${
                        isRunning
                          ? 'bg-amber-600 hover:bg-amber-700'
                          : 'bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500'
                      }`}
                    >
                      {isRunning ? (
                        <>
                          <Pause className="h-4 w-4" aria-hidden="true" />
                          <span>{t.tools.pauseTimer}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" aria-hidden="true" />
                          <span>{t.tools.startTimer}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReset(tm.id)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{t.tools.resetTimer}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
