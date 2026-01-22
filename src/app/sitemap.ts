import { MetadataRoute } from 'next';
import { locationData } from '@/lib/data';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://windowsveteransgta.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  // Main pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // Location pages - dynamically generated from data
  const locationPages: MetadataRoute.Sitemap = Object.keys(locationData).map((city) => ({
    url: `${baseUrl}/locations/${city}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...mainPages, ...locationPages];
}
