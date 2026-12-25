'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MiaAvatar } from './MiaAvatar';
import { MiaWelcomeCardSkeleton } from './MiaWelcomeCardSkeleton';

interface MiaWelcomeCardProps {
  isLoading?: boolean; // ✅ Nouveau paramètre optionnel
}

export function MiaWelcomeCard({ isLoading = false }: MiaWelcomeCardProps = {}) {
  // ✅ Afficher le skeleton si isLoading est true
  if (isLoading) {
    return <MiaWelcomeCardSkeleton />;
  }

  const capabilities = [
    "Compréhension du marché et de la concurrence",
    "Identification précise de votre audience cible",
    "Structuration de votre offre et positionnement",
    "Recommandations de campagnes et angles créatifs"
  ];

  return (
    <div
      className="relative overflow-hidden rounded-[20px] border p-5 sm:p-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      {/* Halo orange subtil */}
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: 'rgba(244, 81, 30, 0.10)' }}
      />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        {/* Avatar MIA avec halo */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-xl opacity-50"
              style={{ backgroundColor: 'rgba(244, 81, 30, 0.15)' }}
            />
            <MiaAvatar
              src="/images/mia-avatar.png"
              className="relative h-32 w-32 sm:h-40 sm:w-40"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-lg sm:text-xl font-semibold leading-tight mb-2" style={{ color: '#050A2B' }}>
            Rencontrez MIA, votre intelligence marketing.
          </h2>
          <p className="text-sm leading-relaxed mb-4 max-w-xl mx-auto md:mx-0" style={{ color: '#475569' }}>
            MIA vous accompagne dans la préparation de votre stratégie publicitaire pour transformer vos informations en recommandations exploitables.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-5 text-left max-w-lg mx-auto md:mx-0">
            {capabilities.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: '#050A2B' }}>
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: '#F4511E' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/dashboard/generate"
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:scale-[1.02] h-[42px]"
            style={{
              backgroundColor: '#F4511E',
              boxShadow: '0 10px 25px -5px rgba(244, 81, 30, 0.3)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#D93A10')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4511E')}
          >
            Lancer une stratégie avec MIA
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}