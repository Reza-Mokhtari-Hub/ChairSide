import { registerSW } from 'virtual:pwa-register';

export type OfflineAppStatus = 'online' | 'offline' | 'installing' | 'ready-offline';
export type SwRegistrationState = 'active' | 'installing' | 'waiting' | 'none' | 'unsupported';

export interface StorageEstimateInfo {
  supported: boolean;
  usageBytes: number;
  quotaBytes: number;
}

export interface PwaDiagnosticsSnapshot {
  isOnline: boolean;
  appStatus: OfflineAppStatus;
  swState: SwRegistrationState;
  offlineReady: boolean;
  needRefresh: boolean;
  cachedEntryCount: number;
  cacheNames: string[];
  storage: StorageEstimateInfo;
  lastCheckedAt: string;
}

type Listener = () => void;

const listeners = new Set<Listener>();
let initialized = false;
let swExplicitlyOfflineReady = false;
let swExplicitlyInstalling = false;
let swNeedRefresh = false;
let updateSWFn: ((reloadPage?: boolean) => Promise<void>) | null = null;

let snapshot: PwaDiagnosticsSnapshot = {
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  appStatus: typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'online',
  swState:
    typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? 'none' : 'unsupported',
  offlineReady: false,
  needRefresh: false,
  cachedEntryCount: 0,
  cacheNames: [],
  storage: {
    supported: typeof navigator !== 'undefined' && Boolean(navigator.storage?.estimate),
    usageBytes: 0,
    quotaBytes: 0,
  },
  lastCheckedAt: new Date().toISOString(),
};

function computeAppStatus(
  isOnline: boolean,
  swState: SwRegistrationState,
  offlineReady: boolean,
  cachedEntryCount: number
): OfflineAppStatus {
  if (!isOnline) {
    return 'offline';
  }
  if (swExplicitlyInstalling || swState === 'installing') {
    return 'installing';
  }
  if (
    (swExplicitlyOfflineReady || offlineReady) &&
    (cachedEntryCount > 0 || swState === 'active')
  ) {
    return 'ready-offline';
  }
  if (swState === 'active' && cachedEntryCount > 0) {
    return 'ready-offline';
  }
  return 'online';
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

export async function refreshPwaDiagnostics(): Promise<PwaDiagnosticsSnapshot> {
  if (typeof window === 'undefined') return snapshot;

  const isOnline = navigator.onLine;
  let swState: SwRegistrationState = 'serviceWorker' in navigator ? 'none' : 'unsupported';

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        if (reg.installing) {
          swState = 'installing';
        } else if (reg.waiting) {
          swState = 'waiting';
          swNeedRefresh = true;
        } else if (reg.active) {
          swState = 'active';
          swExplicitlyInstalling = false;
        }
      }
    } catch {
      swState = 'none';
    }
  }

  let cacheNames: string[] = [];
  let cachedEntryCount = 0;

  if ('caches' in window) {
    try {
      cacheNames = await window.caches.keys();
      const counts = await Promise.all(
        cacheNames.map(async (name) => {
          const cache = await window.caches.open(name);
          const keys = await cache.keys();
          return keys.length;
        })
      );
      cachedEntryCount = counts.reduce((sum, n) => sum + n, 0);
    } catch {
      cacheNames = [];
      cachedEntryCount = 0;
    }
  }

  let storage: StorageEstimateInfo = {
    supported: Boolean(navigator.storage?.estimate),
    usageBytes: 0,
    quotaBytes: 0,
  };

  if (navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      storage = {
        supported: true,
        usageBytes: est.usage ?? 0,
        quotaBytes: est.quota ?? 0,
      };
    } catch {
      storage.supported = false;
    }
  }

  const offlineReady =
    (swExplicitlyOfflineReady || swState === 'active') && cachedEntryCount > 0;

  snapshot = {
    isOnline,
    appStatus: computeAppStatus(isOnline, swState, offlineReady, cachedEntryCount),
    swState,
    offlineReady,
    needRefresh: swNeedRefresh,
    cachedEntryCount,
    cacheNames,
    storage,
    lastCheckedAt: new Date().toISOString(),
  };

  emitChange();
  return snapshot;
}

export async function applyAppUpdate(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    if (updateSWFn) {
      swNeedRefresh = false;
      emitChange();
      await updateSWFn(true);
      return;
    }
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg?.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
    }
  } catch {
    // Reloading or updating failed silently; user remains safely on current version
  }
}

export async function clearOfflineCaches(): Promise<PwaDiagnosticsSnapshot> {
  if (typeof window !== 'undefined') {
    if ('caches' in window) {
      try {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((key) => window.caches.delete(key)));
      } catch {
        // Ignore cache deletion error
      }
    }
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      } catch {
        // Ignore unregister error
      }
    }
  }
  swExplicitlyOfflineReady = false;
  swExplicitlyInstalling = false;
  swNeedRefresh = false;
  return refreshPwaDiagnostics();
}

export async function rebuildOfflineCache(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  try {
    swExplicitlyInstalling = true;
    emitChange();
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg) {
      await reg.update();
    } else {
      registerPwaWorker();
    }
  } catch {
    // Ignore update failure when offline
  } finally {
    await refreshPwaDiagnostics();
  }
}

function registerPwaWorker(): void {
  updateSWFn = registerSW({
    immediate: true,
    onNeedRefresh() {
      swExplicitlyInstalling = false;
      swNeedRefresh = true;
      void refreshPwaDiagnostics();
    },
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        const watchWorker = (worker: ServiceWorker | null) => {
          if (!worker) return;
          if (worker.state === 'installing') {
            swExplicitlyInstalling = true;
            void refreshPwaDiagnostics();
          }
          if (worker.state === 'installed' && registration.active) {
            swExplicitlyInstalling = false;
            swNeedRefresh = true;
            void refreshPwaDiagnostics();
          }
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated') {
              swExplicitlyInstalling = false;
              swExplicitlyOfflineReady = true;
            }
            void refreshPwaDiagnostics();
          });
        };

        watchWorker(registration.installing);
        watchWorker(registration.waiting);
        if (registration.active) {
          swExplicitlyInstalling = false;
        }
        registration.addEventListener('updatefound', () => {
          swExplicitlyInstalling = true;
          watchWorker(registration.installing);
          void refreshPwaDiagnostics();
        });
      }
      void refreshPwaDiagnostics();
    },
    onOfflineReady() {
      swExplicitlyInstalling = false;
      swExplicitlyOfflineReady = true;
      void refreshPwaDiagnostics();
    },
    onRegisterError() {
      swExplicitlyInstalling = false;
      void refreshPwaDiagnostics();
    },
  });
}

export function initPwaRegistration(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  const updateConnectivity = () => {
    const isOnline = navigator.onLine;
    snapshot = {
      ...snapshot,
      isOnline,
      appStatus: computeAppStatus(
        isOnline,
        snapshot.swState,
        snapshot.offlineReady,
        snapshot.cachedEntryCount
      ),
      lastCheckedAt: new Date().toISOString(),
    };
    emitChange();
    void refreshPwaDiagnostics();
  };

  window.addEventListener('online', updateConnectivity);
  window.addEventListener('offline', updateConnectivity);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      swExplicitlyInstalling = false;
      swExplicitlyOfflineReady = true;
      swNeedRefresh = false;
      void refreshPwaDiagnostics();
    });

    swExplicitlyInstalling = true;
    registerPwaWorker();
  }

  void refreshPwaDiagnostics();
}

export function subscribePwaDiagnostics(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getPwaDiagnosticsSnapshot(): PwaDiagnosticsSnapshot {
  return snapshot;
}
