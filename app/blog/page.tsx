import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import PostList from '@/components/PostList';

export const metadata: Metadata = {
  title: 'مقالات',
  description: 'فهرست همه‌ی مقالات آموزشی سایت.',
  alternates: { canonical: '/blog/' },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  return (
    <>
      <h1 className="page-title">مقالات</h1>
      <PostList posts={posts} />
    </>
  );
}
