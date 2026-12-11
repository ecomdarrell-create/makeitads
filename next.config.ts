import type { NextConfig } from 'next';

const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ?.replace('https://', '')
  ?.replace('http://', '')
  .split('/')[0];

const nextConfig: NextConfig = {
  enablePrerenderSourceMaps: false,

  experimental: {
    cpus: 2,
    // ✅ Réduit la consommation mémoire de Webpack
    webpackMemoryOptimizations: true,
    // ✅ Force chaque worker à ne traiter qu'1 page à la fois (défaut : 8)
    staticGenerationMaxConcurrency: 1,
    // ✅ Force un seul lot par worker pour éviter les pics
    staticGenerationMinPagesPerWorker: 999,
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'react-icons',
      '@tiptap/react',
    ],
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: supabaseHostname || '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;