import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { Suspense } from 'react';
import { TelemetryProvider } from '@/components/telemetry-provider';
import { APP_URL, SITE_URL } from '@/lib/config';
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
  title: 'Colorly',
  description:
    'Search thousands of Vallejo, Citadel, AK, AMMO, Green Stuff World and Monument paints, match a color with your camera, keep track of the pots you own and build mixing recipes.',
  appleWebApp: {
    title: 'Colorly',
  },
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

// If someone adds the landing page to their phone's Home Screen, launching it in standalone mode opens the real app instead.
const standaloneRedirectScript = `try{if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true){window.location.replace(${JSON.stringify(APP_URL)})}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: standaloneRedirectScript }} />
      </head>
      <body>
        <Suspense>
          <TelemetryProvider />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
