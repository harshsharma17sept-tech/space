import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/AppShell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AssureOne — Everything you own. Assured.',
  description: 'Keep your purchases, warranties, documents and claims organized in one place with AI bill extraction and claim assistance.',
  openGraph: {
    title: 'AssureOne — Everything you own. Assured.',
    description: 'Keep your purchases, warranties, documents and claims organized in one place with AI bill extraction and claim assistance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AssureOne — Everything you own. Assured.',
    description: 'Keep your purchases, warranties, documents and claims organized in one place with AI bill extraction and claim assistance.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#080A09] bg-dot-grid text-[#F5F7FA] antialiased font-sans min-h-screen flex flex-col selection:bg-[#D4F82A]/30 selection:text-[#D4F82A]" suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
