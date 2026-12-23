'use client';

import { Download, Monitor, Share, Smartphone, SquarePlus } from 'lucide-react';
import { useState } from 'react';
import type { LandingCopy, PlatformId, StepItem } from '@/lib/content';
import { trackEvent, type TelemetryEventName } from '@/lib/telemetry';

const PLATFORM_TAB_EVENTS: Record<PlatformId, TelemetryEventName> = {
  ios: 'install-tab-ios',
  android: 'install-tab-android',
  desktop: 'install-tab-desktop',
};

function StepIcon({ icon }: { icon: StepItem['icon'] }) {
  switch (icon) {
    case 'share':
      return <Share className="size-5 text-foreground" aria-hidden="true" />;
    case 'square-plus':
      return <SquarePlus className="size-5 text-foreground" aria-hidden="true" />;
    case 'download':
      return <Download className="size-5 text-foreground" aria-hidden="true" />;
    case 'monitor':
      return <Monitor className="size-5 text-foreground" aria-hidden="true" />;
    default:
      return <Smartphone className="size-5 text-foreground" aria-hidden="true" />;
  }
}

export function InstallSection({
  copy,
  appUrl,
}: {
  copy: LandingCopy['install'];
  appUrl: string;
}) {
  const [platform, setPlatform] = useState<PlatformId>('ios');
  const steps = copy.stepsByPlatform[platform];

  return (
    <section id="install" className="px-5 py-16 md:px-20 md:py-24">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-10">
        <div className="flex w-full flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
            {copy.title}
          </h2>
          <p className="max-w-[680px] text-base leading-relaxed text-muted-foreground md:text-lg">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={appUrl}
            onClick={() => trackEvent('cta-open-app-install')}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>{copy.installApp}</span>
          </a>
          <a
            href={appUrl}
            onClick={() => trackEvent('cta-open-browser-install')}
            className="inline-flex h-9 items-center justify-center rounded-[10px] px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            {copy.openInBrowser}
          </a>
        </div>

        <div
          role="tablist"
          aria-label={copy.eyebrow}
          className="inline-flex items-center rounded-[10px] bg-muted p-[3px]"
        >
          {copy.tabs.map((tab) => {
            const active = platform === tab.id;
            const Icon = tab.icon === 'monitor' ? Monitor : Smartphone;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPlatform(tab.id);
                  trackEvent(PLATFORM_TAB_EVENTS[tab.id]);
                }}
                className={`inline-flex h-7 items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={`${platform}-${step.number}`}
              className="flex flex-col items-start gap-3.5 rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary text-[13px] font-semibold text-primary-foreground">
                  {step.number}
                </span>
                <StepIcon icon={step.icon} />
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
          {copy.otherDevices.map((device) => {
            const Icon = device.icon === 'monitor' ? Monitor : Smartphone;
            return (
              <div
                key={device.title}
                className="flex items-start gap-4 rounded-2xl bg-muted p-6"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-card">
                  <Icon className="size-5 text-foreground" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-semibold text-foreground">{device.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    {device.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
