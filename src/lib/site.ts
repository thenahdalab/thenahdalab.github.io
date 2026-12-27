import type { Metadata } from 'next';

/** The public address. Change it here if the site gets its own domain. */
export const SITE_URL = 'https://thenahdalab.github.io';
export const SITE_NAME = 'Nahda Lab';
export const EMAIL = 'thenahdalab@gmail.com';

type PageInfo = { title: string; description: string; path: string; image?: string };

/** Everything search engines and link previews need to know about a page. */
export function pageMetadata({
  title,
  description,
  path,
  image = '/img/og.png',
}: PageInfo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
