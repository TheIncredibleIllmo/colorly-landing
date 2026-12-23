import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { connectionMock } = vi.hoisted(() => ({
  connectionMock: vi.fn(async () => {}),
}));

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>();
  return {
    ...actual,
    connection: connectionMock,
  };
});

import { GET } from './route';

describe('GET /api/config/telemetry', () => {
  const originalConnectionString = process.env.APPLICATIONINSIGHTS_CONNECTION_STRING;
  const originalVersion = process.env.NEXT_PUBLIC_APP_VERSION;

  beforeEach(() => {
    delete process.env.APPLICATIONINSIGHTS_CONNECTION_STRING;
    delete process.env.NEXT_PUBLIC_APP_VERSION;
    connectionMock.mockClear();
  });

  afterEach(() => {
    if (originalConnectionString === undefined) {
      delete process.env.APPLICATIONINSIGHTS_CONNECTION_STRING;
    } else {
      process.env.APPLICATIONINSIGHTS_CONNECTION_STRING = originalConnectionString;
    }
    if (originalVersion === undefined) {
      delete process.env.NEXT_PUBLIC_APP_VERSION;
    } else {
      process.env.NEXT_PUBLIC_APP_VERSION = originalVersion;
    }
  });

  it('returns null connectionString when unset and opts out of static prerendering', async () => {
    const res = await GET();

    expect(connectionMock).toHaveBeenCalledTimes(1);
    expect(res.headers.get('cache-control')).toBe('public, max-age=300');
    expect(await res.json()).toEqual({
      connectionString: null,
      version: '0.1.0',
    });
  });

  it('returns null connectionString when env var is whitespace only', async () => {
    process.env.APPLICATIONINSIGHTS_CONNECTION_STRING = '   ';

    const res = await GET();

    expect(await res.json()).toEqual({
      connectionString: null,
      version: '0.1.0',
    });
  });

  it('returns trimmed connectionString and version when configured', async () => {
    process.env.APPLICATIONINSIGHTS_CONNECTION_STRING =
      '  InstrumentationKey=00000000-0000-0000-0000-000000000000  ';
    process.env.NEXT_PUBLIC_APP_VERSION = ' 1.2.3 ';

    const res = await GET();

    expect(connectionMock).toHaveBeenCalledTimes(1);
    expect(await res.json()).toEqual({
      connectionString: 'InstrumentationKey=00000000-0000-0000-0000-000000000000',
      version: '1.2.3',
    });
  });
});
