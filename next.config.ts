import type { NextConfig } from 'next';

const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ?.replace('https://', '')
  .replace('http://', '')
  .split('/')[0];

const nextConfig: NextConfig = {
  // ✅ 1. Désactive la génération des source maps de pré-rendu (Économie majeure de mémoire)
  enablePrerenderSourceMaps: false,

  experimental: {
    // ✅ 2. Limite à 2 workers CPU pour éviter l'explosion de la mémoire sur Vercel
    cpus: 2,
    
    // ✅ 3. Optimise les imports pour ne charger que les modules réellement utilisés
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'react-icons',
      '@tiptap/react',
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