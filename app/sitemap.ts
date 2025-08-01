import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Temporalmente deshabilitado para MVP
  return [
    {
      url: 'http://localhost:3000',
      lastModified: new Date().toISOString()
    }
  ];
}
