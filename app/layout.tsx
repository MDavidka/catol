import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Syra — Strategic AI to Scale Your Business Growth',
  description:
    'Transform complex workflows into intelligent, streamlined systems. We build AI solutions that move in sync with your team\'s rhythm.',
  openGraph: {
    title: 'Syra — Strategic AI to Scale Your Business Growth',
    description:
      'Transform complex workflows into intelligent, streamlined systems.',
  },
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
