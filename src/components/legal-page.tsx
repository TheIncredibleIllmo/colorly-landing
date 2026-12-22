import Link from 'next/link';
import type { Locale } from '@/lib/content';

export function LegalPage({
  locale,
  backHome,
  title,
  paragraphs,
}: {
  locale: Locale;
  backHome: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border px-5 py-4 md:px-20">
        <div className="mx-auto flex max-w-[760px] items-center justify-between">
          <Link href={`/${locale}`} className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/app-icon.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">Colorly</span>
          </Link>
          <Link href={`/${locale}`} className="text-sm text-muted-foreground hover:text-foreground">
            {backHome}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[760px] px-5 py-16">
        <h1 className="text-3xl font-semibold tracking-[-0.02em]">{title}</h1>
        <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </main>
    </div>
  );
}
