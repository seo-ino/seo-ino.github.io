import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import { site } from '@/site.config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import './globals.css';

const vazir = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: 'fa_IR',
    type: 'website',
  },
  verification: site.googleVerification
    ? { google: site.googleVerification }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.className}>
        <Header />
        <main className="wrap">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
