import { useSyncExternalStore } from 'react';
import {
  applyAppUpdate,
  clearOfflineCaches,
  getPwaDiagnosticsSnapshot,
  PwaDiagnosticsSnapshot,
  rebuildOfflineCache,
  refreshPwaDiagnostics,
  subscribePwaDiagnostics,
} from '../utils/pwaManager';

export function useOfflineReadiness(): PwaDiagnosticsSnapshot & {
  refreshDiagnostics: () => Promise<PwaDiagnosticsSnapshot>;
  clearCache: () => Promise<PwaDiagnosticsSnapshot>;
  rebuildCache: () => Promise<void>;
  applyUpdate: () => Promise<void>;
} {
  const diagnostics = useSyncExternalStore(
    subscribePwaDiagnostics,
    getPwaDiagnosticsSnapshot,
    getPwaDiagnosticsSnapshot
  );

  return {
    ...diagnostics,
    refreshDiagnostics: refreshPwaDiagnostics,
    clearCache: clearOfflineCaches,
    rebuildCache: rebuildOfflineCache,
    applyUpdate: applyAppUpdate,
  };
}
