import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource-variable/inter';
import './globals.css';
import { LIGHT_SCRIPT } from '@/lib/lightScript';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: { default: 'Reset Your Sleep', template: '%s · Reset Your Sleep' },
  description: 'A free five-day sleep reset from Steven Booth, built around light and dark.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" data-mode="day" suppressHydrationWarning>
      <head>
        {/* Sets the light mode before first paint. Runs on the device only. */}
        <script dangerouslySetInnerHTML={{ __html: LIGHT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
          Skip to the page
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
