import type { Metadata } from 'next';
import { spectral, sourceSerif, notoBengali, inter, plexMono } from './fonts';
import { SmoothScrollProvider } from '@/components/layout/smooth-scroll-provider';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { CursorSpotlight } from '@/components/ui/cursor-spotlight';
import { SectionNav } from '@/components/ui/section-nav';
import { StickyTopBar } from '@/components/layout/sticky-top-bar';
import './globals.css';

export const metadata: Metadata = {
  title:
    'Inauguration · SARGVISION AI Centre of Excellence for Eastern India · Siliguri · 21 June 2026',
  description:
    'The SARGVISION AI Centre of Excellence for Eastern India opens in Siliguri on 21 June 2026. A self-published institutional inauguration. পূর্ব ভারতের জন্য কৃত্রিম বুদ্ধিমত্তা উৎকর্ষ কেন্দ্রের উদ্বোধন।',
  metadataBase: new URL('https://inauguration.sargvision.ai'),
  openGraph: {
    title: 'Inauguration · SARGVISION AI Centre of Excellence for Eastern India',
    description:
      'Siliguri · 21 June 2026 · A self-published institutional inauguration. পূর্ব ভারতের জন্য কৃত্রিম বুদ্ধিমত্তা উৎকর্ষ কেন্দ্রের উদ্বোধন।',
    locale: 'en_IN',
    alternateLocale: 'bn_IN',
    type: 'website',
  },
  alternates: {
    languages: {
      'en-IN': '/',
      'bn-IN': '/bn',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${sourceSerif.variable} ${notoBengali.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[color:var(--color-maroon-900)] focus:text-[color:var(--color-paper)] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <ScrollProgress />
          <StickyTopBar />
          <CursorSpotlight />
          <SectionNav />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
