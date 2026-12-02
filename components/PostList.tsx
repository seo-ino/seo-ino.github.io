import Link from 'next/link';
import { formatDate, type PostMeta } from '@/lib/posts';

export default function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return (
      <p className="empty">
        هنوز مقاله‌ای منتشر نشده. یک فایل با پسوند .md در پوشه‌ی content/posts اضافه کنید.
      </p>
    );
  }
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}/`} className="post-link">
            <span className="post-title">{post.title}</span>
            <span className="post-desc">{post.description}</span>
            <time dateTime={post.date} className="post-date">
              {formatDate(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
