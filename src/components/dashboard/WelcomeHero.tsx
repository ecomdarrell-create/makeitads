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
    <div 
      className="relative overflow-hidden rounded-[var(--ml-radius-md)] border p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,9,74,0.04)] transition-colors hover:border-[var(--ml-navy)]" 
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      {/* ✅ Halo lavande pâle (plus de violet) */}
      <div 
        className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full blur-3xl opacity-60" 
        style={{ backgroundColor: "var(--ml-blue-soft)" }} 
      />

      <div className="relative flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div data-tour="header-greeting" className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: "var(--ml-orange)" }} />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ml-orange)" }}>
              Tableau de bord
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-semibold leading-tight" style={{ color: "var(--ml-navy)" }}>
            Bonjour, {firstName || 'Utilisateur'}, prêt à progresser ?
          </h1>
          <p className="mt-2 text-[13px] sm:text-sm leading-relaxed max-w-2xl" style={{ color: "var(--ml-navy-60)" }}>
            Pilotez vos stratégies et prenez de meilleures décisions publicitaires avec MakeItAds.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-3 sm:gap-4">
          <div 
            data-tour="header-badge" 
            className="flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border shadow-sm"
            style={{ 
              backgroundColor: isFree ? "var(--ml-bg)" : "var(--ml-surface)", 
              borderColor: "var(--ml-border)" 
            }}
          >
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide" style={{ color: "var(--ml-navy-60)" }}>Plan</p>
              <p className="text-[13px] sm:text-sm font-semibold capitalize" style={{ color: "var(--ml-navy)" }}>{displayPlan}</p>
            </div>
            <div className="h-6 sm:h-8 w-px" style={{ backgroundColor: "var(--ml-border)" }} />
            <div>
              <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wide" style={{ color: "var(--ml-navy-60)" }}>Crédits</p>
              <p className="text-[13px] sm:text-sm font-bold" style={{ color: "var(--ml-orange)" }}>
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
                backgroundColor: "var(--ml-orange-btn)",
                boxShadow: "0 10px 25px -5px rgba(217,58,16,0.3)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
            >
              Créer une stratégie
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            <Link
              href="/dashboard/strategies"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] sm:text-sm font-semibold transition-all hover:shadow-sm h-[42px] sm:h-auto"
              style={{ 
                borderColor: "var(--ml-navy)", 
                backgroundColor: "var(--ml-surface)",
                color: "var(--ml-navy)" 
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-blue-soft)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-surface)")}
            >
              Voir mes stratégies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}