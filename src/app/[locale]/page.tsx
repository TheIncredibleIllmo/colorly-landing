import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LandingPage } from '@/components/landing-page';
import { APP_DOMAIN, APP_URL } from '@/lib/config';
import { getLandingCopy, isLocale, LOCALES } from '@/lib/content';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getLandingCopy(locale, APP_DOMAIN);
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getLandingCopy(locale, APP_DOMAIN);
  return <LandingPage locale={locale} copy={copy} appUrl={`${APP_URL}/${locale}/explore`} />;
}
