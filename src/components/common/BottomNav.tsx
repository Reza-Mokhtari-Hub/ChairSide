import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckSquare,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { NavRoute } from '../../types/clinical';
import { NAV_ITEMS } from './Sidebar';

interface BottomNavProps {
  activeRoute: NavRoute | null;
  hidden?: boolean;
  t: Translations;
  onNavigate: (route: NavRoute) => void;
}

const PRIMARY_MOBILE_ROUTES: Array<{
  route: NavRoute;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { route: 'home', icon: Home },
  { route: 'guides', icon: BookOpen },
  { route: 'checklists', icon: CheckSquare },
  { route: 'favorites', icon: Bookmark },
];

const SECONDARY_MOBILE_ROUTES: NavRoute[] = [
  'workspace',
  'quick-cards',
  'timers',
  'materials',
  'instruments',
  'notes',
  'settings',
  'info',
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeRoute,
  hidden = false,
  t,
  onNavigate,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  if (hidden) return null;
  const isSecondaryActive =
    activeRoute !== null && SECONDARY_MOBILE_ROUTES.includes(activeRoute);

  return (
    <>
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="fixed inset-x-0 bottom-16 z-50 rounded-t-3xl border-t border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-[#101D2E]"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={t.more}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.more}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.close}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.filter((item) =>
                SECONDARY_MOBILE_ROUTES.includes(item.route)
              ).map(({ route, icon: Icon }) => {
                const active = activeRoute === route;
                return (
                  <button
                    key={route}
                    type="button"
                    onClick={() => {
                      onNavigate(route);
                      setDrawerOpen(false);
                    }}
                    className={`flex min-h-[52px] items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-teal-500/40 bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                    <span className="truncate">{t.nav[route]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 items-center border-t border-slate-200/90 bg-white/95 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#0D1726]/95"
      >
        {PRIMARY_MOBILE_ROUTES.map(({ route, icon: Icon }) => {
          const active = activeRoute === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onNavigate(route);
              }}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
                active
                  ? 'text-teal-700 dark:text-teal-300'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="max-w-full truncate text-[10px] font-medium leading-none">
                {t.nav[route]}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 ${
            drawerOpen || isSecondaryActive
              ? 'text-teal-700 dark:text-teal-300'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
          <span className="max-w-full truncate text-[10px] font-medium leading-none">
            {t.more}
          </span>
        </button>
      </nav>
    </>
  );
};
