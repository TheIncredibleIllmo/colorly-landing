'use client';

import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
import { trackEvent, type TelemetryEventName } from '@/lib/telemetry';

type TrackedAnchorProps = ComponentPropsWithoutRef<'a'> & {
  event: TelemetryEventName;
};

export function TrackedAnchor({ event, onClick, ...props }: TrackedAnchorProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(event);
        onClick?.(e);
      }}
    />
  );
}

type TrackedRouteLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  event: TelemetryEventName;
};

export function TrackedRouteLink({ event, onClick, ...props }: TrackedRouteLinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(event);
        onClick?.(e);
      }}
    />
  );
}
