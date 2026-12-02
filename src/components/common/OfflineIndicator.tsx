import React from 'react';
import { Loader2, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { useOfflineReadiness } from '../../hooks/useOfflineReadiness';

interface OfflineStatusLabels {
  online: string;
  offline: string;
  installing: string;
  readyOffline: string;
}

interface OfflineIndicatorProps {
  onlineLabel?: string;
  offlineLabel?: string;
  statuses?: OfflineStatusLabels;
  compact?: boolean;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  onlineLabel = 'Online',
  offlineLabel = 'Offline',
  statuses,
  compact = false,
}) => {
  const { appStatus } = useOfflineReadiness();

  const labelMap: Record<typeof appStatus, string> = {
    online: statuses?.online ?? onlineLabel,
    offline: statuses?.offline ?? offlineLabel,
    installing: statuses?.installing ?? onlineLabel,
    'ready-offline': statuses?.readyOffline ?? onlineLabel,
  };

  const label = labelMap[appStatus];

  const colorClass =
    appStatus === 'offline'
      ? 'text-amber-700 dark:text-amber-300'
      : appStatus === 'installing'
      ? 'text-sky-700 dark:text-sky-300'
      : appStatus === 'ready-offline'
      ? 'text-emerald-700 dark:text-emerald-300'
      : 'text-teal-700 dark:text-teal-300';

  return (
    <div
      data-offline-status={appStatus}
      className={`inline-flex items-center gap-2 text-xs font-medium ${colorClass}`}
      title={label}
      aria-live="polite"
    >
      {appStatus === 'offline' ? (
        <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : appStatus === 'installing' ? (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      ) : appStatus === 'ready-offline' ? (
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {!compact && <span className="whitespace-nowrap">{label}</span>}
    </div>
  );
};
