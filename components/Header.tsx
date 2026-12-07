import Link from 'next/link';
import { site } from '@/site.config';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <nav aria-label="منوی اصلی">
          <Link href="/">خانه</Link>
          <Link href="/blog/">مقالات</Link>
        </nav>
        <Link href="/" className="brand">
          <p>SEOINO</p>
          <Image src="./logo-icon.svg" alt='seo-ino logo' width={30} height={30} className='logo' />
        </Link>
      </div>
    </header>
  );
}
