import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://buddecor.com.ua',
      lastModified: new Date(),
    },
    {
      url: 'https://buddecor.com.ua/about',
      lastModified: new Date(),
    },
    {
      url: 'https://buddecor.com.ua/brands',
      lastModified: new Date(),
    },
    {
      url: 'https://buddecor.com.ua/gallery',
      lastModified: new Date(),
    },
    {
      url: 'https://buddecor.com.ua/contacts',
      lastModified: new Date(),
    },
  ]
}