'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

interface WelcomeHeroProps {
  firstName: string | null;
  credits: number;
  plan: string | null;
  currency?: string;
}

export function WelcomeHero({ firstName, credits, plan, currency = 'XOF' }: WelcomeHeroProps) {
  const displayPlan = !plan || plan === 'free' ? 'Sans plan' : plan === 'enterprise' ? 'Élite' : plan;
  const isFree = !plan || plan === 'free';

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-sm">
      <div className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#EEF2FF] blur-3xl" />

      <div className="relative flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div data-tour="header-greeting" className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#6366F1]" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
              Tableau de bord
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-semibold text-[#111827] leading-tight">
            Bonjour, {firstName || 'Utilisateur'}, prêt à progresser ?
          </h1>
          <p className="mt-2 text-[13px] sm:text-sm text-[#64748B] leading-relaxed max-w-2xl">
            Pilotez vos stratégies et prenez de meilleures décisions publicitaires avec MakeItAds.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-3 sm:gap-4">
          <div 
            data-tour="header-badge" 
            className={`flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border shadow-sm ${
              isFree ? 'bg-[#F8FAFC] border-[#E2E8F0]' : 'bg-white border-[#E2E8F0]'
            }`}
          >
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide text-[#64748B]">Plan</p>
              <p className="text-[13px] sm:text-sm font-semibold text-[#111827] capitalize">{displayPlan}</p>
            </div>
            <div className="h-6 sm:h-8 w-px bg-[#E2E8F0]" />
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide text-[#64748B]">Crédits</p>
              <p className={`text-[13px] sm:text-sm font-bold ${isFree ? 'text-[#D97706]' : 'text-[#6366F1]'}`}>
                {credits}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/dashboard/generate"
              data-tour="hero-create-btn"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#6366F1] px-5 py-2.5 text-[13px] sm:text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/20 transition-all hover:bg-[#5558e6] hover:shadow-md h-[42px] sm:h-auto"
            >
              Créer une stratégie
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            <Link
              href="/dashboard/strategies"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-[13px] sm:text-sm font-semibold text-[#111827] transition-all hover:bg-[#F8FAFC] hover:border-[#CBD5E1] h-[42px] sm:h-auto"
            >
              Voir mes stratégies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}