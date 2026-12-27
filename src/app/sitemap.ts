import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// A new page goes in this list.
const PATHS = [
  '/',
  '/qurandaily/',
  '/mindfulmuslim/',
  '/support/',
  '/qurandaily/privacy/',
  '/qurandaily/terms/',
  '/mindfulmuslim/privacy/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: SITE_URL + path }));
}
