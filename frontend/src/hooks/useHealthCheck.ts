import { useEffect, useState } from 'react';

export type HealthStatus = 'idle' | 'checking' | 'online' | 'offline';

export function useHealthCheck(
  healthUrl?: string,
  enabled = true,
): HealthStatus {
  const [status, setStatus] = useState<HealthStatus>('idle');

  useEffect(() => {
    if (!healthUrl || !enabled) return;

    const controller = new AbortController();

    async function checkHealth(url: string) {
      setStatus('checking');

      try {
        const res = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        });

        const nextStatus = res.ok || res.status === 429 ? 'online' : 'offline';
        setStatus(nextStatus);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setStatus('offline');
        }
      }
    }

    void checkHealth(healthUrl);

    return () => controller.abort();
  }, [healthUrl, enabled]);

  return status;
}
