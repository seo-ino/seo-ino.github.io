import Script from 'next/script';
import { site } from '@/site.config';

// اگر gaId را در site.config.ts پر کنید، گوگل آنالیتیکس فعال می‌شود.
export default function Analytics() {
  if (!site.gaId) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.gaId}');`}
      </Script>
    </>
  );
}
