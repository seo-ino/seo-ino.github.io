import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/site.config';
import { formatDate, getAllPosts, getPost } from '@/lib/posts';
import Comments from '@/components/Comments';
import Breadcrumbs from '@/components/Breadcrumbs';

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      locale: 'fa_IR',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: 'fa',
    author: { '@type': 'Person', name: site.author },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
    publisher: { '@id': `${site.url}/#organization` },
  };

  return (
    <article>
      <Breadcrumbs
        items={[
          { name: 'خانه', href: '/' },
          { name: 'مقالات', href: '/blog/' },
          { name: post.title, href: `/blog/${post.slug}/` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <header className="post-header">
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <p className="meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && post.updated !== post.date && (
            <> — به‌روزرسانی: <time dateTime={post.updated}>{formatDate(post.updated)}</time></>
          )}
        </p>
      </header>
      {post.toc.filter((i) => i.level === 2).length >= 3 && (
        <nav className="toc" aria-label="فهرست مطالب">
          <p className="toc-title">فهرست مطالب</p>
          <ul>
            {post.toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? 'toc-sub' : undefined}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      <Comments />
    </article>
  );
}
