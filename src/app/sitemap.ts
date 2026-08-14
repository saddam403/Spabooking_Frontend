import type { MetadataRoute } from 'next';
import { business } from '@/config/business';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: business.siteUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${business.siteUrl}/services`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${business.siteUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${business.siteUrl}/find-booking`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
