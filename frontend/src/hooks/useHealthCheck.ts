import { useEffect, useState } from 'react';

export type HealthStatus = 'idle' | 'checking' | 'online' | 'offline';

const COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes

interface CachedHealth {
  status: 'online' | 'offline';
  timestamp: number;
}

function getCachedHealth(url: string): CachedHealth | null {
  try {
    const raw = sessionStorage.getItem(`health:${url}`);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as CachedHealth;
    if (Date.now() - parsed.timestamp < COOLDOWN_MS) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function setCachedHealth(url: string, status: 'online' | 'offline') {
  try {
    const payload: CachedHealth = { status, timestamp: Date.now() };
    sessionStorage.setItem(`health:${url}`, JSON.stringify(payload));
  } catch {
    // ignore storage errors (e.g. private browsing restrictions)
  }
}

export function useHealthCheck(
  healthUrl?: string,
  enabled = true,
): HealthStatus {
  const [status, setStatus] = useState<HealthStatus>(() => {
    if (!healthUrl) return 'idle';
    return getCachedHealth(healthUrl)?.status ?? 'idle';
  });

  useEffect(() => {
    // Wait until we have a URL and the user has interacted
    if (!healthUrl || !enabled) return;

    // Initial state already loaded a fresh cached value
    if (getCachedHealth(healthUrl)) return;

    const controller = new AbortController();

    async function checkHealth() {
      setStatus('checking');

      try {
        const res = await fetch(healthUrl!, {
          method: 'GET',
          signal: controller.signal,
        });

        const nextStatus = res.ok || res.status === 429 ? 'online' : 'offline';
        setCachedHealth(healthUrl!, nextStatus);
        setStatus(nextStatus);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setCachedHealth(healthUrl!, 'offline');
          setStatus('offline');
        }
      }
    }

    void checkHealth();

    return () => controller.abort();
  }, [healthUrl, enabled]);

  return status;
}
