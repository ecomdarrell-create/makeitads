'use client';

import Link from 'next/link';
import { Wallet, FileText, Target, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

interface KpiCardsProps {
  credits: number;
  totalStrategies: number;
  prepScore: number;
  currency?: string;
}

export function KpiCards({ credits, totalStrategies, prepScore, currency = 'XOF' }: KpiCardsProps) {
  const getPrepColor = (score: number) => {
    if (score >= 75) return { bg: 'bg-[#16A34A]/10', text: 'text-[#16A34A]', border: 'border-[#16A34A]/20' };
    if (score >= 40) return { bg: 'bg-[#D97706]/10', text: 'text-[#D97706]', border: 'border-[#D97706]/20' };
    return { bg: 'bg-[#64748B]/10', text: 'text-[#64748B]', border: 'border-[#64748B]/20' };
  };
  const prepStyle = getPrepColor(prepScore);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Carte 1 : Crédits disponibles */}
      <div className="group rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-[#6366F1]/30">
        <div className="flex items-start justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6366F1]/10 text-[#6366F1]">
            <Wallet className="h-4.5 w-4.5" />
          </div>
          <Link 
            href="/dashboard/credits/recharge" 
            className="inline-flex items-center gap-1 rounded-full border border-[#6366F1]/20 bg-[#6366F1]/5 px-2.5 py-1 text-[10px] font-semibold text-[#6366F1] transition-colors hover:bg-[#6366F1]/10 h-[28px]"
          >
            Recharger
          </Link>
        </div>
        <div className="mt-3">
          <p className="text-xl font-bold text-[#111827]">{credits}</p>
          <p className="text-[11px] text-[#64748B] mt-0.5">Crédits disponibles</p>
        </div>
      </div>

      {/* Carte 2 : Stratégies créées */}
      <Link href="/dashboard/strategies" className="group rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-[#0EA5E9]/30">
        <div className="flex items-start justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0EA5E9]/10 text-[#0EA5E9]">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#0EA5E9]/20 bg-[#0EA5E9]/5 px-2.5 py-1 text-[10px] font-semibold text-[#0EA5E9] transition-colors group-hover:bg-[#0EA5E9]/10 h-[28px]">
            Voir tout
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
        <div className="mt-3">
          <p className="text-xl font-bold text-[#111827]">{totalStrategies}</p>
          <p className="text-[11px] text-[#64748B] mt-0.5">Stratégies générées</p>
        </div>
      </Link>

      {/* Carte 3 : Score de préparation */}
      <div className={`rounded-xl border bg-white p-4 shadow-sm transition-all ${prepStyle.border}`}>
        <div className="flex items-start justify-between">
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${prepStyle.bg} ${prepStyle.text}`}>
            <Target className="h-4.5 w-4.5" />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-xl font-bold text-[#111827]">{prepScore}%</p>
          <p className="text-[11px] text-[#64748B] mt-0.5">Complétude du projet</p>
        </div>
      </div>

      {/* Carte 4 : Opportunité marketing */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A]">
            <TrendingUp className="h-4.5 w-4.5" />
          </div>
        </div>
        <div className="mt-3">
          {totalStrategies === 0 ? (
            <>
              <div className="flex items-center gap-1.5 mb-1">
                <AlertCircle className="h-3.5 w-3.5 text-[#64748B]" />
                <p className="text-sm font-semibold text-[#111827]">En attente</p>
              </div>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                À découvrir après votre première stratégie. MakeItAds identifiera les opportunités de votre marché.
              </p>
            </>
          ) : (
            <>
              <p className="text-xl font-bold text-[#16A34A]">Élevée</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">Potentiel de croissance</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}