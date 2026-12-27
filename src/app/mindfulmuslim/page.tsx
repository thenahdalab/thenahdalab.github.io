import { ProductPage } from '@/components/ProductPage';
import { mindfulMuslim as app } from '@/lib/products';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: app.metaTitle,
  description: app.metaDescription,
  path: app.path,
  image: '/img/og-mindfulmuslim.png',
});

export default function Page() {
  return <ProductPage id="mindfulmuslim" />;
}
