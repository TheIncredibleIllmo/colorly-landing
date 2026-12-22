import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { SITE_URL } from '@/lib/config';
import { themeBootScript } from '@/lib/theme';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Colorly — Find, match and mix miniature paints across brands',
  description:
    'Search thousands of Citadel, Vallejo, AK and Green Stuff World paints, match a color with your camera, keep track of the pots you own and build mixing recipes.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icons/apple-touch-icon-180.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'mask-icon', url: '/icons/safari-pinned-tab.svg', color: '#0A0A0A' }],
  },
  openGraph: {
    title: 'Colorly',
    description: 'Find, match and mix miniature paints across brands.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Colorly' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
