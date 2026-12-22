import { notFound } from 'next/navigation';
import { LegalPage } from '@/components/legal-page';
import { APP_DOMAIN } from '@/lib/config';
import { getLandingCopy, isLocale, LOCALES } from '@/lib/content';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getLandingCopy(locale, APP_DOMAIN);
  return (
    <LegalPage
      locale={locale}
      backHome={copy.legal.backHome}
      title={copy.legal.contactTitle}
      paragraphs={copy.legal.contactBody}
    />
  );
}
