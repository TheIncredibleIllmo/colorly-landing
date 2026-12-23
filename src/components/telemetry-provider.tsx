'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { initTelemetry, trackPageView } from '@/lib/telemetry';

const IDLE_TIMEOUT_MS = 2000;
const IDLE_FALLBACK_DELAY_MS = 1;

function scheduleIdle(callback: () => void): () => void {
  if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(callback, { timeout: IDLE_TIMEOUT_MS });
    return () => {
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(id);
    };
  }
  const id = setTimeout(callback, IDLE_FALLBACK_DELAY_MS);
  return () => clearTimeout(id);
}

/**
 * Lazily loads the runtime Application Insights config once the browser is idle and records Next.js
 * App Router navigations. Renders nothing and is a complete no-op when telemetry is not configured.
 */
export function TelemetryProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ready = useRef(false);
  const currentUri = searchParams.size > 0 ? `${pathname}?${searchParams.toString()}` : pathname;
  const latestUri = useRef(currentUri);

  useEffect(() => {
    latestUri.current = currentUri;
    if (ready.current) trackPageView(currentUri);
  }, [currentUri]);

  useEffect(() => {
    let active = true;
    const cancelIdle = scheduleIdle(() => {
      if (!active) return;
      fetch('/api/config/telemetry')
        .then((res) =>
          res.ok ? (res.json() as Promise<{ connectionString?: string | null; version?: string }>) : null,
        )
        .then(async (config) => {
          if (!active || !config?.connectionString) return;
          const ai = await initTelemetry(config.connectionString, { version: config.version });
          if (active && ai) {
            ready.current = true;
            trackPageView(latestUri.current);
          }
        })
        .catch(() => {});
    });

    return () => {
      active = false;
      cancelIdle();
    };
  }, []);

  return null;
}
