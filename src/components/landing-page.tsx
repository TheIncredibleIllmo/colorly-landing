import {
  ArrowRight,
  BookOpen,
  Camera,
  Compass,
  Download,
  Heart,
  Package,
  RefreshCw,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import Link from 'next/link';
import type { FeatureItem, LandingCopy, Locale } from '@/lib/content';
import { FaqSection } from './faq-section';
import { InstallSection } from './install-section';
import { ThemeToggle } from './theme-toggle';
import { TrackedAnchor, TrackedRouteLink } from './tracked-link';

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  switch (icon) {
    case 'camera':
      return <Camera className="size-[22px] text-foreground" aria-hidden="true" />;
    case 'package':
      return <Package className="size-[22px] text-foreground" aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className="size-[22px] text-foreground" aria-hidden="true" />;
    case 'heart':
      return <Heart className="size-[22px] text-foreground" aria-hidden="true" />;
    default:
      return <Compass className="size-[22px] text-foreground" aria-hidden="true" />;
  }
}

function BenefitIcon({ icon }: { icon: 'wifi-off' | 'refresh-cw' | 'smartphone' }) {
  switch (icon) {
    case 'refresh-cw':
      return <RefreshCw className="size-[22px] text-foreground" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="size-[22px] text-foreground" aria-hidden="true" />;
    default:
      return <WifiOff className="size-[22px] text-foreground" aria-hidden="true" />;
  }
}

export function LandingPage({
  locale,
  copy,
  appUrl,
}: {
  locale: Locale;
  copy: LandingCopy;
  appUrl: string;
}) {
  const otherLocale: Locale = locale === 'en' ? 'es' : 'en';

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 md:px-20">
          <Link href={`/${locale}`} className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/app-icon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-foreground">
              Colorly
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {copy.nav.features}
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {copy.nav.howItWorks}
            </a>
            <TrackedAnchor
              href="#install"
              event="cta-install-nav"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {copy.nav.install}
            </TrackedAnchor>
            <a href="#faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {copy.nav.faq}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle label={copy.nav.toggleTheme} />
            <TrackedAnchor
              href={appUrl}
              event="cta-open-app-nav"
              className="inline-flex h-7 items-center justify-center rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {copy.nav.openApp}
            </TrackedAnchor>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="px-5 pt-10 pb-14 md:px-20 md:pt-[88px] md:pb-[72px]">
          <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-10 md:flex-row md:gap-16">
            <div className="flex flex-1 flex-col items-start gap-5 md:gap-6">
              <span className="inline-flex h-[22px] items-center rounded-full bg-secondary px-2.5 text-xs font-medium text-secondary-foreground">
                {copy.hero.badge}
              </span>
              <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] text-foreground md:text-[60px]">
                {copy.hero.title}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground md:text-xl">
                {copy.hero.subtitle}
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <TrackedAnchor
                  href={appUrl}
                  event="cta-open-app-hero"
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[10px] bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <span>{copy.hero.openApp}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </TrackedAnchor>
                <TrackedAnchor
                  href="#install"
                  event="cta-install-hero"
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[10px] border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:w-auto"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>{copy.hero.installApp}</span>
                </TrackedAnchor>
              </div>
              <p className="text-sm text-muted-foreground">{copy.hero.footnote}</p>
            </div>

            {/* Device composition */}
            <div className="flex w-full shrink-0 items-center justify-center md:w-[520px]">
              {/* Desktop overlapping composition */}
              <div className="relative hidden h-[560px] w-[520px] md:block">
                <div className="absolute top-6 left-[60px] h-[326px] w-[460px] overflow-hidden rounded-xl border border-border bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/desktop-explore.png"
                    alt={copy.hero.desktopAlt}
                    className="size-full object-cover"
                  />
                </div>
                <div className="absolute top-[15px] left-0 h-[545px] w-[252px] overflow-hidden rounded-[32px] border-[6px] border-border bg-card shadow-[0px_16px_32px_0px_rgba(0,0,0,0.18)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/phone-explore-hero.png"
                    alt={copy.hero.phoneAlt}
                    className="size-full object-cover"
                  />
                </div>
              </div>

              {/* Mobile single-phone composition */}
              <div className="h-[519px] w-[240px] overflow-hidden rounded-[32px] border-[6px] border-border bg-card shadow-[0px_16px_32px_0px_rgba(0,0,0,0.14)] md:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/phone-explore-hero.png"
                  alt={copy.hero.phoneAlt}
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-5 py-16 md:px-20 md:py-24">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-16 md:gap-20">
            <div className="flex flex-col items-start gap-3 md:items-center md:text-center">
              <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
                {copy.features.eyebrow}
              </p>
              <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
                {copy.features.title}
              </h2>
            </div>

            {copy.features.items.map((feature) => (
              <div
                key={feature.id}
                className={`flex flex-col items-center gap-8 md:gap-[72px] ${
                  feature.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                <div className="flex flex-1 flex-col items-start gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-card">
                    <FeatureIcon icon={feature.icon} />
                  </div>
                  <h3 className="text-[26px] leading-[1.15] font-semibold tracking-[-0.02em] text-foreground md:text-[32px]">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                    {feature.description}
                  </p>
                </div>

                <div className="flex h-[340px] w-full shrink-0 justify-center overflow-hidden rounded-3xl bg-muted pt-8 md:h-[440px] md:w-[520px] md:pt-10">
                  <div className="h-[541px] w-[250px] shrink-0 overflow-hidden rounded-3xl border border-border bg-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={feature.screenshot}
                      alt={feature.screenshotAlt}
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-muted px-5 py-16 md:px-20 md:py-24">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
                {copy.howItWorks.eyebrow}
              </p>
              <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
                {copy.howItWorks.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {copy.howItWorks.steps.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col items-start gap-3.5 rounded-2xl border border-border bg-card p-7"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Install */}
        <InstallSection copy={copy.install} appUrl={appUrl} />

        {/* Why a web app */}
        <section className="px-5 py-16 md:px-20 md:py-24">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-12">
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
                {copy.whyWebApp.eyebrow}
              </p>
              <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
                {copy.whyWebApp.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {copy.whyWebApp.benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col items-start gap-3.5">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-muted">
                    <BenefitIcon icon={benefit.icon} />
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FaqSection copy={copy.faq} />

        {/* Call to action */}
        <section className="bg-[#171717] px-5 py-16 text-[#fafafa] md:px-20 md:py-[88px] dark:border-y dark:border-border">
          <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 text-center">
            <h2 className="text-[34px] leading-tight font-semibold tracking-[-0.02em] md:text-[44px]">
              {copy.cta.title}
            </h2>
            <p className="max-w-[640px] text-base leading-relaxed text-[#fafafa]/80 md:text-lg">
              {copy.cta.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <TrackedAnchor
                href={appUrl}
                event="cta-open-app-bottom"
                className="inline-flex h-9 items-center justify-center rounded-[10px] bg-[#f5f5f5] px-3.5 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-90"
              >
                {copy.cta.openApp}
              </TrackedAnchor>
              <TrackedAnchor
                href="#install"
                event="cta-install-bottom"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-[#e5e5e5] bg-white px-3.5 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-90"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>{copy.cta.installApp}</span>
              </TrackedAnchor>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-5 py-10 md:px-20">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-6 md:flex-row">
          <Link href={`/${locale}`} className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/app-icon.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
              Colorly
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href={`/${locale}/privacy`} className="transition-colors hover:text-foreground">
              {copy.footer.privacy}
            </Link>
            <Link href={`/${locale}/terms`} className="transition-colors hover:text-foreground">
              {copy.footer.terms}
            </Link>
            <TrackedRouteLink
              href={`/${locale}/contact`}
              event="cta-contact"
              className="transition-colors hover:text-foreground"
            >
              {copy.footer.contact}
            </TrackedRouteLink>
            <Link
              href={`/${otherLocale}`}
              className="transition-colors hover:text-foreground"
              aria-label={otherLocale === 'es' ? 'Switch to Spanish' : 'Cambiar a inglés'}
            >
              <span className={locale === 'en' ? 'font-medium text-foreground' : ''}>EN</span>
              {' | '}
              <span className={locale === 'es' ? 'font-medium text-foreground' : ''}>ES</span>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">{copy.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
