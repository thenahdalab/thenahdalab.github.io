import { ProductPage } from '@/components/ProductPage';
import { quranDaily as app } from '@/lib/products';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: app.metaTitle,
  description: app.metaDescription,
  path: app.path,
  image: '/img/og-qurandaily.png',
});

export default function Page() {
  return <ProductPage id="qurandaily" />;
}
