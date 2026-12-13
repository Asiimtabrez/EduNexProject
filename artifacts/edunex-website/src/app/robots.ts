import type { MetadataRoute } from 'next';
import { SHOW_JOBS_PAGE } from '@/lib/features';
import { getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const disallow = ['/sign-in', '/sign-up'];

  if (!SHOW_JOBS_PAGE) {
    disallow.push('/jobs');
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
