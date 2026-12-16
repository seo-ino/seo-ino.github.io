import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from '@/site.config';
import { formatDate, getAllPosts, getPost, getAdjacentPosts } from '@/lib/posts';
import Comments from '@/components/Comments';
import Breadcrumbs from '@/components/Breadcrumbs';
import PostNav from '@/components/PostNav';

type Props = { params: { slug: string } };
const toIso = (date: string) => `${date}T00:00:00+03:30`;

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
      publishedTime: toIso(post.date),
      modifiedTime: toIso(post.updated ?? post.date),
      images: [post.image ?? '/images/default-cover.jpg'],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  const { newer, older } = getAdjacentPosts(post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: [`${site.url}${post.image ?? '/images/default-cover.jpg'}`],
    datePublished: toIso(post.date),
    dateModified: toIso(post.updated ?? post.date),
    inLanguage: 'fa',
    author: { '@type': 'Person', name: site.author, url: site.url },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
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
      <PostNav prev={older} next={newer} />
      <Comments />
    </article>
  );
}
