import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';

import { SITE_NAME, SITE_URL } from '@/lib/site';

import './globals.css';

const figtree = localFont({
  src: [
    { path: '../fonts/figtree-400.woff2', weight: '400' },
    { path: '../fonts/figtree-500.woff2', weight: '500' },
    { path: '../fonts/figtree-600.woff2', weight: '600' },
  ],
  variable: '--font-figtree',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  // Google Search Console: proves that the site is ours. Keep it, or the proof is lost.
  verification: { google: 'njeH51rdJ7JU6dW0iFOp60Hdgxv6-XTSv6DjITOgsTY' },
};

export const viewport: Viewport = { themeColor: '#10264d' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="bg-white font-sans text-[17px] leading-[1.6] text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
