import React from 'react';
import {
  Bookmark,
  BookOpen,
  BriefcaseMedical,
  CheckSquare,
  FlaskConical,
  Grid2x2,
  Home,
  Info,
  NotebookPen,
  Settings,
  Timer,
  Wrench,
} from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { NavRoute } from '../../types/clinical';
import { OfflineIndicator } from './OfflineIndicator';

interface SidebarProps {
  activeRoute: NavRoute | null;
  favoritesCount: number;
  notesCount: number;
  hidden?: boolean;
  t: Translations;
  onNavigate: (route: NavRoute) => void;
}

export const NAV_ITEMS: Array<{
  route: NavRoute;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { route: 'home', icon: Home },
  { route: 'guides', icon: BookOpen },
  { route: 'checklists', icon: CheckSquare },
  { route: 'materials', icon: FlaskConical },
  { route: 'instruments', icon: Wrench },
  { route: 'quick-cards', icon: Grid2x2 },
  { route: 'timers', icon: Timer },
  { route: 'workspace', icon: BriefcaseMedical },
  { route: 'favorites', icon: Bookmark },
  { route: 'notes', icon: NotebookPen },
  { route: 'settings', icon: Settings },
  { route: 'info', icon: Info },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  favoritesCount,
  notesCount,
  hidden = false,
  t,
  onNavigate,
}) => {
  if (hidden) return null;
  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-e lg:border-slate-200/80 lg:bg-white lg:dark:border-slate-800 lg:dark:bg-[#0D1726]">
      <div className="flex min-h-16 items-center gap-3 border-b border-slate-200/80 px-5 py-3 dark:border-slate-800">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white dark:bg-teal-600">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="#14B8A6" strokeWidth="2" />
            <path d="M12 7V17M7 12H17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-base font-bold tracking-tight text-[#0F2942] dark:text-white">
            {t.appName}
          </div>
          <div className="text-[11px] leading-tight text-slate-500 dark:text-slate-400">
            {t.appSubtitle}
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
        {NAV_ITEMS.map(({ route, icon: Icon }) => {
          const isActive = activeRoute === route;
          const count =
            route === 'favorites'
              ? favoritesCount
              : route === 'notes'
              ? notesCount
              : null;

          return (
            <button
              key={route}
              type="button"
              onClick={() => onNavigate(route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/70 dark:text-teal-200'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive
                      ? 'text-teal-700 dark:text-teal-300'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate whitespace-nowrap">{t.nav[route]}</span>
              </span>

              {count !== null && count > 0 && (
                <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-200/80 p-4 dark:border-slate-800">
        <OfflineIndicator
          onlineLabel={t.onlineMode}
          offlineLabel={t.offlineMode}
          statuses={t.offlineStatuses}
        />
      </div>
    </aside>
  );
};
