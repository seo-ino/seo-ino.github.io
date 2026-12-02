import Link from 'next/link';
import { site } from '@/site.config';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          {site.name}
        </Link>
        <nav aria-label="منوی اصلی">
          <Link href="/">خانه</Link>
          <Link href="/blog/">مقالات</Link>
        </nav>
      </div>
    </header>
  );
}
