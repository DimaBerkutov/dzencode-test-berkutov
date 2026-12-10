import path from 'node:path';

import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { HOME_PAGE } from './src/lib/routes';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  poweredByHeader: false,
  reactCompiler: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), 'src/styles')],
  },
  async redirects() {
    return [{ source: '/', destination: HOME_PAGE, permanent: false }];
  },
};

export default withNextIntl(nextConfig);
