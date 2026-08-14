import type { MetadataRoute } from 'next';
import { business } from '@/config/business';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Admin dashboard (Phase 6) should never be indexed.
      disallow: ['/admin'],
    },
    sitemap: `${business.siteUrl}/sitemap.xml`,
  };
}
