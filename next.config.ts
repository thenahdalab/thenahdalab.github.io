import type { NextConfig } from 'next';

// GitHub Pages only serves files, so `next build` writes every page to `out/` as complete HTML.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
