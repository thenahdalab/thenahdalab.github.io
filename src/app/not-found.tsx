import type { Metadata } from 'next';

import { A, Article, Lead } from '@/components/Article';

export const metadata: Metadata = { title: 'Page not found | Nahda Lab' };

export default function NotFound() {
  return (
    <Article title="Page not found">
      <Lead>
        This page doesn’t exist or has moved. Go to the <A href="/">home page</A> or{' '}
        <A href="/support/">contact us</A>.
      </Lead>
    </Article>
  );
}
