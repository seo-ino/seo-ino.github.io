import type { MetadataRoute } from 'next';
import { site } from '@/site.config';
import { getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: `${site.url}/`, lastModified: posts[0]?.date },
    { url: `${site.url}/blog/`, lastModified: posts[0]?.date },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: post.updated ?? post.date,
    })),
  ];
}
