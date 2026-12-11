'use client';

import Link from 'next/link';
import { Wallet, Zap, ArrowRight, TrendingDown, Zap as Flash, FileText } from 'lucide-react';
import { CREDIT_COSTS, PRICING_CONFIG, normalizePlanId } from '@/config/pricing.config';
import { StatRing } from './StatRing';

interface CreditCenterProps {
  balance: number;
  used: number;
  flashCount: number;
  completeCount: number;
  currency?: string;
  plan?: string;
}

export function CreditCenter({
  balance,
  used,
  flashCount,
  completeCount,
  currency = 'XOF',
  plan = 'free',
}: CreditCenterProps) {
  const flashCredits = flashCount * CREDIT_COSTS.DIAGNOSTIC_FLASH;
  const completeCredits = completeCount * CREDIT_COSTS.STRATEGIE_COMPLETE;
  const totalSpent = flashCredits + completeCredits;
  const remainingGenerations = Math.floor(balance / CREDIT_COSTS.STRATEGIE_COMPLETE);

  const normalizedPlan = normalizePlanId(plan);
  const planCreditsCap = PRICING_CONFIG[normalizedPlan]?.monthlyCredits || 50;
  const maxCap = normalizedPlan === 'free' ? 10 : planCreditsCap;

  const isEmpty = balance === 0;
  const isLow = balance < CREDIT_COSTS.STRATEGIE_COMPLETE * 2;

  // ✅ Couleurs d'état cohérentes avec la charte
  // Rouge = urgence critique (0 crédit), Orange = bas, Bleu nuit = normal
  const stateColor = isEmpty 
    ? { bg: '#FEE2E2', text: '#DC2626', ring: '#EF4444' }
    : isLow 
      ? { bg: '#FFF2EF', text: '#D93A10', ring: '#FF4920' }
      : { bg: '#FFF2EF', text: '#D93A10', ring: '#D93A10' };

  return (
    <div
      data-tour="credit-center"
      className="rounded-[var(--ml-radius-md)] border p-4 shadow-[0_2px_8px_rgba(0,9,74,0.04)] transition-colors hover:border-[var(--ml-navy)]"
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ backgroundColor: stateColor.bg, color: stateColor.text }}
          >
            <Wallet className="h-3.5 w-3.5" />
          </div>
          <h3 className="text-xs font-semibold" style={{ color: "var(--ml-navy)" }}>Crédits</h3>
        </div>
      </div>

      {/* Anneau central */}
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
        <p className="mt-3 text-center text-[11px]" style={{ color: "var(--ml-navy-60)" }}>
          {remainingGenerations > 0 ? (
            <>
              Soit{' '}
              <strong style={{ color: "var(--ml-navy)" }}>{remainingGenerations}</strong>{' '}
              stratégie{remainingGenerations > 1 ? 's' : ''} complète
              {remainingGenerations > 1 ? 's' : ''}
            </>
          ) : (
            'Aucune stratégie complète possible'
          )}
        </p>
      </div>

      {/* Détails */}
      <div 
        className="mb-3 space-y-1.5 rounded-lg border p-2.5" 
        style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5" style={{ color: "var(--ml-navy-60)" }}>
            <Flash className="h-3 w-3 text-emerald-500" />
            Diagnostics Flash
          </span>
          <span className="font-medium" style={{ color: "var(--ml-navy)" }}>
            {flashCount} × {CREDIT_COSTS.DIAGNOSTIC_FLASH}c = {flashCredits}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5" style={{ color: "var(--ml-navy-60)" }}>
            <FileText className="h-3 w-3" style={{ color: "var(--ml-orange)" }} />
            Stratégies Complètes
          </span>
          <span className="font-medium" style={{ color: "var(--ml-navy)" }}>
            {completeCount} × {CREDIT_COSTS.STRATEGIE_COMPLETE}c = {completeCredits}
          </span>
        </div>
        <div 
          className="flex items-center justify-between border-t pt-1.5 text-[11px]" 
          style={{ borderColor: "var(--ml-border)" }}
        >
          <span className="flex items-center gap-1.5 font-medium" style={{ color: "var(--ml-navy-60)" }}>
            <TrendingDown className="h-3 w-3" />
            Total consommé
          </span>
          <span className="font-bold" style={{ color: "var(--ml-navy)" }}>{totalSpent} crédits</span>
        </div>
      </div>

      {/* ✅ CTA EN PILULE — bordure navy + texte navy + hover lavande */}
      <Link
        href="/dashboard/credits"
        prefetch={true}
        className="flex w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors h-[42px]"
        style={{ 
          borderColor: "var(--ml-navy)", 
          backgroundColor: "var(--ml-surface)",
          color: "var(--ml-navy)" 
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-blue-soft)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-surface)")}
      >
        <Zap className="h-3.5 w-3.5" />
        Gérer mes crédits
      </Link>
    </div>
  );
}