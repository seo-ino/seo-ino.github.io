import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';

export default function PostNav({
    prev,
    next,
}: {
    prev: PostMeta | null;
    next: PostMeta | null;
}) {
    if (!prev && !next) return null;
    return (
        <nav className="post-nav" aria-label="مقاله‌ی قبلی و بعدی">
            {prev && (
                <Link href={`/blog/${prev.slug}/`} rel="prev" className="post-nav-link prev">
                    <span className="post-nav-label">
                        <span aria-hidden="true">→</span> مقاله‌ی قبلی
                    </span>
                    <span className="post-nav-title">{prev.title}</span>
                </Link>
            )}
            {next && (
                <Link href={`/blog/${next.slug}/`} rel="next" className="post-nav-link next">
                    <span className="post-nav-label">
                        مقاله‌ی بعدی <span aria-hidden="true">←</span>
                    </span>
                    <span className="post-nav-title">{next.title}</span>
                </Link>
            )}
        </nav>
    );
}