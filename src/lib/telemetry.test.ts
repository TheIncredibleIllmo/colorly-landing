import { afterEach, describe, expect, it, vi } from 'vitest';

const loadAppInsights = vi.fn();
const addTelemetryInitializer = vi.fn();
const trackPageViewSpy = vi.fn();
const trackEventSpy = vi.fn();
const ctorArgs: unknown[] = [];

vi.mock('@microsoft/applicationinsights-web', () => ({
  ApplicationInsights: class {
    constructor(opts: unknown) {
      ctorArgs.push(opts);
    }
    loadAppInsights = loadAppInsights;
    addTelemetryInitializer = addTelemetryInitializer;
    trackPageView = trackPageViewSpy;
    trackEvent = trackEventSpy;
  },
}));

import {
  initTelemetry,
  resetTelemetryForTest,
  TELEMETRY_EVENTS,
  type TelemetryEventName,
  trackEvent,
  trackPageView,
} from './telemetry';

describe('telemetry', () => {
  afterEach(() => {
    resetTelemetryForTest();
    ctorArgs.length = 0;
    vi.clearAllMocks();
  });

  it('stays completely off when connectionString is missing or blank', async () => {
    expect(await initTelemetry(null)).toBeNull();
    expect(await initTelemetry(undefined)).toBeNull();
    expect(await initTelemetry('')).toBeNull();
    expect(await initTelemetry('   ')).toBeNull();
    expect(loadAppInsights).not.toHaveBeenCalled();

    trackPageView('/en');
    trackEvent('cta-open-app-hero');
    expect(trackPageViewSpy).not.toHaveBeenCalled();
    expect(trackEventSpy).not.toHaveBeenCalled();
  });

  it('initializes cookie-free and storage-free with colorly-landing cloud role', async () => {
    const ai = await initTelemetry('  InstrumentationKey=00000000-0000-0000-0000-000000000000  ', {
      version: '0.1.0',
    });

    expect(ai).not.toBeNull();
    expect(loadAppInsights).toHaveBeenCalledTimes(1);
    expect(ctorArgs[0]).toEqual({
      config: {
        connectionString: 'InstrumentationKey=00000000-0000-0000-0000-000000000000',
        disableCookiesUsage: true,
        isStorageUseDisabled: true,
      },
    });

    const initializer = addTelemetryInitializer.mock.calls[0]?.[0] as (item: {
      tags?: Record<string, string>;
    }) => void;
    const item: { tags?: Record<string, string> } = {};
    initializer(item);
    expect(item.tags).toEqual({
      'ai.cloud.role': 'colorly-landing',
      'ai.application.ver': '0.1.0',
    });

    trackPageView('/en');
    expect(trackPageViewSpy).toHaveBeenCalledWith({ uri: '/en' });
  });

  it('reuses the initialized client on repeated calls', async () => {
    const first = await initTelemetry('InstrumentationKey=00000000-0000-0000-0000-000000000000');
    const second = await initTelemetry('InstrumentationKey=11111111-1111-1111-1111-111111111111');

    expect(first).toBe(second);
    expect(loadAppInsights).toHaveBeenCalledTimes(1);
  });

  it('tracks every allowed fixed event name and ignores unknown strings', async () => {
    await initTelemetry('InstrumentationKey=00000000-0000-0000-0000-000000000000');

    for (const name of TELEMETRY_EVENTS) {
      trackEvent(name);
      expect(trackEventSpy).toHaveBeenCalledWith({ name });
    }
    expect(trackEventSpy).toHaveBeenCalledTimes(TELEMETRY_EVENTS.length);

    trackEventSpy.mockClear();
    trackEvent('user-typed-text' as TelemetryEventName);
    expect(trackEventSpy).not.toHaveBeenCalled();
  });
});
