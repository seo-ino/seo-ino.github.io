import Link from 'next/link';
import { site } from '@/site.config';
import { getAllPosts } from '@/lib/posts';
import PostList from '@/components/PostList';

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6);
  return (
    <>
      <section className="hero">
        <h1>{site.name}</h1>
        <p>{site.description}</p>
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
