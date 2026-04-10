import { MetadataRoute } from 'next';

import { envConfigs } from '@/config';

const routes = [
  '/',
  '/pricing',
  '/blog',
  '/docs',
  '/privacy-policy',
  '/terms-of-service',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const appUrl = envConfigs.app_url.replace(/\/$/, '');
  const lastModified = new Date();

  return routes.flatMap((route) => {
    const routePath = route === '/' ? '' : route;
    const enUrl = `${appUrl}${routePath || '/'}`;
    const zhUrl = `${appUrl}/zh${routePath}`;

    return [
      {
        url: enUrl,
        lastModified,
        alternates: {
          languages: {
            en: enUrl,
            zh: zhUrl,
          },
        },
      },
      {
        url: zhUrl,
        lastModified,
        alternates: {
          languages: {
            en: enUrl,
            zh: zhUrl,
          },
        },
      },
    ];
  });
}
