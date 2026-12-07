import Link from 'next/link';
import { site } from '@/site.config';
import { getAllPosts } from '@/lib/posts';
import PostList from '@/components/PostList';
import { Metadata } from 'next';
export const metadata: Metadata = {
  description: site.description,
  alternates: {
    canonical: '/',
  },
}
export default function HomePage() {
  const posts = getAllPosts().slice(0, 6);
  return (
    <>
      <section className="hero">
        <h1>
          <span className='title'>سئو-اینو </span>
          <span>یادگیری رایگان و عملی سئو  </span>
        </h1>
        <p>یک سایت رایگان بسازید. به سرچ کنسول و گوگل آنالیتیکس وصل کنید و تکنیک‌های سئو را به صورت عملی پیاده‌سازی کنید.</p>
      </section>
      <section aria-labelledby="latest">
        <h2 id="latest" className="section-title">آخرین مقالات</h2>
        <PostList posts={posts} />
        <p className="more">
          <Link href="/blog/">همه‌ی مقالات</Link>
        </p>
      </section>
    </>
  );
}
