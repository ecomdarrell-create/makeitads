import type { NextConfig } from 'next';

const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ?.replace('https://', '')
  ?.replace('http://', '')
  .split('/')[0];

const nextConfig: NextConfig = {
  enablePrerenderSourceMaps: false,

  // Ces paquets lourds restent hors du bundle serveur (économise beaucoup de mémoire)
  serverExternalPackages: [
    '@react-pdf/renderer',
    'sharp',
    'stripe',
    'country-state-city',
  ],

  experimental: {
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'react-icons',
      '@tiptap/react',
      'recharts',
    ],
  },

  images: {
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