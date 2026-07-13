import type { MetadataRoute } from 'next';
import { siteConfig, blogPosts, customPages } from '@/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, '');

  const posts = blogPosts
    .filter((p) => p.published)
    .map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.publishedAt),
    }));

  const pages = customPages.map((p) => ({
    url: `${base}/pages/${p.slug}`,
  }));

  return [
    { url: base },
    { url: `${base}/projects` },
    { url: `${base}/blog` },
    ...posts,
    ...pages,
  ];
}
