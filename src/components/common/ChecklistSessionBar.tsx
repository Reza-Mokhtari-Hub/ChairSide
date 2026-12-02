import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  History,
  Info,
  Minimize2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { ChecklistSession, Language } from '../../types/clinical';
import { DetailedChecklistProgressStats, getActiveSession, getCompletedSessions } from '../../utils/clinicalLogic';
import { LinearProgress } from './ProgressIndicator';

interface ChecklistSessionBarProps {
  stats: DetailedChecklistProgressStats;
  sessions: ChecklistSession[];
  language: Language;
  compact: boolean;
  t: Translations;
  onToggleCompact: () => void;
  onStartSession: () => void;
  onCompleteSession: () => void;
  onRequestResetAndNewSession: () => void;
  onRequestResetAll: () => void;
}

function formatSessionTime(iso: string, language: Language): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso.slice(11, 16);
  }
}

export const ChecklistSessionBar: React.FC<ChecklistSessionBarProps> = ({
  stats,
  sessions,
  language,
  compact,
  t,
  onToggleCompact,
  onStartSession,
  onCompleteSession,
  onRequestResetAndNewSession,
  onRequestResetAll,
}) => {
  const [showHistory, setShowHistory] = useState(false);
  const activeSession = getActiveSession(sessions);
  const completedSessions = getCompletedSessions(sessions);

  return (
    <section
      aria-label={t.sessionModeTitle}
      className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#101D2E]"
    >
      {/* Clinical Non-Decision Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
        <p className="font-medium">{t.checklistDisclaimer}</p>
      </div>

      {/* Overall Checklist Stats & Compact Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
              <span className="font-bold tabular-nums text-teal-700 dark:text-teal-300">
                {stats.percentage}% {t.progress}
              </span>
              <span className="font-medium tabular-nums text-slate-700 dark:text-slate-200">
                {stats.completed} {t.completed}
              </span>
              <span className="tabular-nums text-slate-500 dark:text-slate-400">
                {stats.remaining} {t.remainingSteps}
              </span>
            </div>
          </div>
          <LinearProgress percentage={stats.percentage} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleCompact}
            aria-pressed={compact}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              compact
                ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.compactModeLabel}</span>
          </button>

          {stats.completed > 0 && (
            <button
              type="button"
              onClick={onRequestResetAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resetChecklist}</span>
            </button>
          )}
        </div>
      </div>

      {/* Checklist Session Mode Controls */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {t.sessionModeTitle}
              </span>
              {activeSession && (
                <span className="rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800 dark:bg-teal-900/70 dark:text-teal-200">
                  {t.sessionActiveLabel}
                </span>
              )}
            </div>

            {activeSession && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                <span className="tabular-nums">
                  {t.sessionStartedAt}: {formatSessionTime(activeSession.startedAt, language)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                  {stats.completed}/{stats.total} ({stats.percentage}%)
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!activeSession ? (
              <button
                type="button"
                onClick={onStartSession}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.startSession}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onCompleteSession}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.markSessionCompleted}</span>
                </button>
                <button
                  type="button"
                  onClick={onRequestResetAndNewSession}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.resetAndNewSession}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              aria-expanded={showHistory}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t.previousSessions} ({completedSessions.length})
              </span>
              {showHistory ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {showHistory && (
          <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-slate-800">
            {completedSessions.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.noPreviousSessions}</p>
            ) : (
              <ul className="space-y-2">
                {completedSessions.map((sess) => (
                  <li
                    key={sess.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200/70 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#101D2E]"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {t.sessionCompletedBadge}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.sessionStartedAt}: {formatSessionTime(sess.startedAt, language)}
                      </span>
                      {sess.completedAt && (
                        <span className="text-slate-500 dark:text-slate-400">
                          · {t.completedAtLabel}: {formatSessionTime(sess.completedAt, language)}
                        </span>
                      )}
                    </div>
                    <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                      {sess.completedCount}/{sess.totalCount} ({sess.percentage}%)
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
