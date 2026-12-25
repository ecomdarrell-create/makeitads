'use client';

import Link from 'next/link';
import { Wallet, Zap, TrendingDown, Zap as Flash, FileText } from 'lucide-react';
import { CREDIT_COSTS, PRICING_CONFIG, normalizePlanId } from '@/config/pricing.config';
import { StatRing } from './StatRing';
import { CreditCenterSkeleton } from './CreditCenterSkeleton';

interface CreditCenterProps {
  balance: number;
  used: number;
  flashCount: number;
  completeCount: number;
  currency?: string;
  plan?: string;
  isLoading?: boolean; // ✅ Nouveau paramètre optionnel
}

export function CreditCenter({
  balance,
  used,
  flashCount,
  completeCount,
  currency = 'XOF',
  plan = 'free',
  isLoading = false, // ✅ Par défaut false
}: CreditCenterProps) {
  // ✅ Afficher le skeleton si isLoading est true
  if (isLoading) {
    return <CreditCenterSkeleton />;
  }

  const flashCredits = flashCount * CREDIT_COSTS.DIAGNOSTIC_FLASH;
  const completeCredits = completeCount * CREDIT_COSTS.STRATEGIE_COMPLETE;
  const totalSpent = flashCredits + completeCredits;
  const remainingGenerations = Math.floor(balance / CREDIT_COSTS.STRATEGIE_COMPLETE);

  const normalizedPlan = normalizePlanId(plan);
  const planCreditsCap = PRICING_CONFIG[normalizedPlan]?.monthlyCredits || 50;
  const maxCap = normalizedPlan === 'free' ? 10 : planCreditsCap;

  const isEmpty = balance === 0;
  const isLow = balance < CREDIT_COSTS.STRATEGIE_COMPLETE * 2;

  const stateColor = isEmpty 
    ? { bg: '#FEE2E2', text: '#DC2626', ring: '#EF4444' }
    : isLow 
      ? { bg: '#FFF2EF', text: '#D93A10', ring: '#FF4920' }
      : { bg: '#FFF2EF', text: '#D93A10', ring: '#D93A10' };

  return (
    <div
      data-tour="credit-center"
      className="rounded-[20px] border border-gray-200 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors hover:border-gray-300"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ backgroundColor: stateColor.bg, color: stateColor.text }}
          >
            <Wallet className="h-3.5 w-3.5" />
          </div>
          <h3 className="text-xs font-semibold text-[#050A2B]">Crédits</h3>
        </div>
      </div>

      <div data-tour="credit-balance" className="mb-4 flex flex-col items-center">
        <StatRing
          value={balance}
          max={maxCap}
          label="Crédits disponibles"
          unit={`/ ${maxCap}`}
          color={stateColor.ring}
          size={100}
          strokeWidth={8}
        />
        <p className="mt-3 text-center text-[11px] text-[#475569]">
          {remainingGenerations > 0 ? (
            <>
              Soit{' '}
              <strong className="text-[#050A2B]">{remainingGenerations}</strong>{' '}
              stratégie{remainingGenerations > 1 ? 's' : ''} complète
              {remainingGenerations > 1 ? 's' : ''}
            </>
          ) : (
            'Aucune stratégie complète possible'
          )}
        </p>
      </div>

      <div className="mb-4 space-y-1.5 rounded-xl border border-gray-100 bg-gray-50 p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-[#475569]">
            <Flash className="h-3 w-3 text-emerald-500" />
            Diagnostics Flash
          </span>
          <span className="font-medium text-[#050A2B]">
            {flashCount} × {CREDIT_COSTS.DIAGNOSTIC_FLASH}c = {flashCredits}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-[#475569]">
            <FileText className="h-3 w-3 text-[#F4511E]" />
            Stratégies Complètes
          </span>
          <span className="font-medium text-[#050A2B]">
            {completeCount} × {CREDIT_COSTS.STRATEGIE_COMPLETE}c = {completeCredits}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-1.5 text-[11px]">
          <span className="flex items-center gap-1.5 font-medium text-[#475569]">
            <TrendingDown className="h-3 w-3" />
            Total consommé
          </span>
          <span className="font-bold text-[#050A2B]">{totalSpent} crédits</span>
        </div>
      </div>

      {/* ✅ Bouton "Gérer mes crédits" full noir */}
      <Link
        href="/dashboard/credits"
        prefetch={true}
        style={{ backgroundColor: '#000000', color: '#FFFFFF' }}
        className="flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-gray-900 h-[42px]"
      >
        <Zap className="h-3.5 w-3.5" />
        Gérer mes crédits
      </Link>
    </div>
  );
}