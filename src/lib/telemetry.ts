'use client';

import type { ApplicationInsights, ITelemetryItem } from '@microsoft/applicationinsights-web';

const CLOUD_ROLE = 'colorly-landing';

export const TELEMETRY_EVENTS = [
  'cta-open-app-nav',
  'cta-open-app-hero',
  'cta-open-app-install',
  'cta-open-browser-install',
  'cta-open-app-bottom',
  'cta-install-nav',
  'cta-install-hero',
  'cta-install-bottom',
  'install-tab-ios',
  'install-tab-android',
  'install-tab-desktop',
  'cta-contact',
] as const;

export type TelemetryEventName = (typeof TELEMETRY_EVENTS)[number];

const ALLOWED_EVENTS: ReadonlySet<string> = new Set(TELEMETRY_EVENTS);

let client: ApplicationInsights | null = null;
let initPromise: Promise<ApplicationInsights | null> | null = null;

/**
 * Lazily loads and starts cookie-free browser telemetry against Azure Application Insights once per tab.
 * Leaves telemetry completely off (and never loads the SDK) when no connection string is configured.
 */
export async function initTelemetry(
  connectionString: string | null | undefined,
  options?: { version?: string },
): Promise<ApplicationInsights | null> {
  if (client) return client;
  const trimmed = connectionString?.trim();
  if (!trimmed) return null;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const { ApplicationInsights } = await import('@microsoft/applicationinsights-web');
    if (client) return client;

    const instance = new ApplicationInsights({
      config: {
        connectionString: trimmed,
        disableCookiesUsage: true,
        isStorageUseDisabled: true,
      },
    });

    instance.addTelemetryInitializer((item: ITelemetryItem) => {
      item.tags = item.tags ?? {};
      item.tags['ai.cloud.role'] = CLOUD_ROLE;
      if (options?.version) item.tags['ai.application.ver'] = options.version;
    });

    instance.loadAppInsights();
    client = instance;
    return client;
  })().catch(() => {
    initPromise = null;
    return null;
  });

  return initPromise;
}

export function trackPageView(uri: string) {
  client?.trackPageView({ uri });
}

export function trackEvent(name: TelemetryEventName) {
  if (!client || !ALLOWED_EVENTS.has(name)) return;
  client.trackEvent({ name });
}

/** Test-only reset so unit tests can re-initialize the singleton cleanly. */
export function resetTelemetryForTest() {
  client = null;
  initPromise = null;
}
