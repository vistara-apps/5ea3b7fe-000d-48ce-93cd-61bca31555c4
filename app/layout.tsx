import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'CareCircle - Anonymous Mental Health Support',
  description: 'Find your people, share your space. Anonymous mental health support circles.',
  keywords: ['mental health', 'support groups', 'anonymous', 'peer support', 'base', 'miniapp'],
  authors: [{ name: 'CareCircle Team' }],
  openGraph: {
    title: 'CareCircle',
    description: 'Anonymous mental health support circles',
    type: 'website',
    siteName: 'CareCircle',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CareCircle',
    description: 'Anonymous mental health support circles',
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: 'hsl(171 100% 44%)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background">
        <Providers>
          <main className="safe-area">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
