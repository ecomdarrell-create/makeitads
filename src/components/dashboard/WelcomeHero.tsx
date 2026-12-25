'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WelcomeHeroSkeleton } from './WelcomeHeroSkeleton';

interface WelcomeHeroProps {
  firstName: string | null;
  credits: number;
  plan: string | null;
  currency?: string;
  isLoading?: boolean; // ✅ Nouveau paramètre optionnel
}

export function WelcomeHero({ firstName, credits, plan, currency = 'XOF', isLoading = false }: WelcomeHeroProps) {
  // ✅ Afficher le skeleton si isLoading est true
  if (isLoading) {
    return <WelcomeHeroSkeleton />;
  }

  const displayPlan = !plan || plan === 'free' ? 'Sans plan' : plan === 'enterprise' ? 'Élite' : plan;
  const isFree = !plan || plan === 'free';

  return (
    <div
      className="relative overflow-hidden rounded-[20px] border p-4 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      <div
        className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: 'rgba(244, 81, 30, 0.12)' }}
      />

      <div className="relative flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div data-tour="header-greeting" className="flex-1">
          <h1 className="text-base sm:text-lg font-semibold leading-tight text-[#050A2B]">
            Bonjour, {firstName || 'Utilisateur'}, prêt à progresser ?
          </h1>
          <p className="mt-2 text-[13px] sm:text-sm leading-relaxed max-w-2xl text-[#475569]">
            Pilotez vos stratégies et prenez de meilleures décisions publicitaires avec MakeItAds.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-3 sm:gap-4">
          <div
            data-tour="header-badge"
            className="flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border"
            style={{ backgroundColor: isFree ? 'rgba(5, 10, 43, 0.04)' : '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.10)' }}
          >
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide text-[#475569]">Plan</p>
              <p className="text-[13px] sm:text-sm font-semibold capitalize text-[#050A2B]">{displayPlan}</p>
            </div>
            <div className="h-6 sm:h-8 w-px bg-[#E2E8F0]" />
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide text-[#475569]">Crédits</p>
              <p className="text-[13px] sm:text-sm font-bold text-[#F4511E]">
                {credits}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/dashboard/generate"
              data-tour="hero-create-btn"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] sm:text-sm font-bold text-white shadow-md transition-all hover:scale-[1.02] h-[42px] sm:h-auto"
              style={{
                backgroundColor: '#F4511E',
                boxShadow: '0 10px 25px -5px rgba(244, 81, 30, 0.3)',
              }}
            >
              Créer une stratégie
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            
            <Link
              href="/dashboard/strategies"
              style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] sm:text-sm font-semibold transition-all hover:bg-gray-900 h-[42px] sm:h-auto"
            >
              Voir mes stratégies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}