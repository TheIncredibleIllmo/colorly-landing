import { cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let mockPathname = '/en';
let mockSearchParams = new URLSearchParams();

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useSearchParams: () => mockSearchParams,
}));

const initTelemetryMock = vi.fn();
const trackPageViewMock = vi.fn();

vi.mock('@/lib/telemetry', () => ({
  initTelemetry: (...args: unknown[]) => initTelemetryMock(...args),
  trackPageView: (...args: unknown[]) => trackPageViewMock(...args),
}));

import { TelemetryProvider } from './telemetry-provider';

describe('TelemetryProvider', () => {
  const originalFetch = globalThis.fetch;
  const originalRequestIdleCallback = window.requestIdleCallback;
  const originalCancelIdleCallback = window.cancelIdleCallback;

  beforeEach(() => {
    mockPathname = '/en';
    mockSearchParams = new URLSearchParams();
    initTelemetryMock.mockReset();
    trackPageViewMock.mockReset();
  });

  afterEach(() => {
    cleanup();
    globalThis.fetch = originalFetch;
    window.requestIdleCallback = originalRequestIdleCallback;
    window.cancelIdleCallback = originalCancelIdleCallback;
  });

  it('defers config loading until idle and records initial and navigated page views', async () => {
    let idleCallback: (() => void) | null = null;
    window.requestIdleCallback = vi.fn((cb: IdleRequestCallback) => {
      idleCallback = () => cb({ didTimeout: false, timeRemaining: () => 50 });
      return 1;
    });
    window.cancelIdleCallback = vi.fn();

    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        connectionString: 'InstrumentationKey=00000000-0000-0000-0000-000000000000',
        version: '0.1.0',
      }),
    }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    initTelemetryMock.mockResolvedValue({ loadAppInsights: vi.fn() });

    const { rerender } = render(<TelemetryProvider />);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(idleCallback).not.toBeNull();

    idleCallback!();

    await waitFor(() => {
      expect(initTelemetryMock).toHaveBeenCalledWith(
        'InstrumentationKey=00000000-0000-0000-0000-000000000000',
        { version: '0.1.0' },
      );
      expect(trackPageViewMock).toHaveBeenCalledWith('/en');
    });

    mockPathname = '/en/privacy';
    rerender(<TelemetryProvider />);

    expect(trackPageViewMock).toHaveBeenCalledWith('/en/privacy');
  });

  it('stays off when the config route returns null connectionString', async () => {
    window.requestIdleCallback = vi.fn((cb: IdleRequestCallback) => {
      cb({ didTimeout: false, timeRemaining: () => 50 });
      return 1;
    });
    window.cancelIdleCallback = vi.fn();

    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ connectionString: null, version: '0.1.0' }),
    })) as unknown as typeof fetch;

    render(<TelemetryProvider />);

    await waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledWith('/api/config/telemetry');
    });
    expect(initTelemetryMock).not.toHaveBeenCalled();
    expect(trackPageViewMock).not.toHaveBeenCalled();
  });
});
