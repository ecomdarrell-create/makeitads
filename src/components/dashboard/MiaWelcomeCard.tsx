'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MiaAvatar } from './MiaAvatar';

export function MiaWelcomeCard() {
  const capabilities = [
    "Compréhension du marché et de la concurrence",
    "Identification précise de votre audience cible",
    "Structuration de votre offre et positionnement",
    "Recommandations de campagnes et angles créatifs"
  ];

  return (
    <div 
      className="relative overflow-hidden rounded-[var(--ml-radius-md)] border p-5 sm:p-6 shadow-[0_2px_8px_rgba(0,9,74,0.04)] transition-colors hover:border-[var(--ml-navy)]" 
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      {/* ✅ Halo lavande pâle (plus de violet) */}
      <div 
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl opacity-40" 
        style={{ backgroundColor: "var(--ml-blue-soft)" }} 
      />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        {/* Avatar MIA avec halo lavande */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="relative">
            <div 
              className="absolute inset-0 rounded-full blur-xl opacity-50" 
              style={{ backgroundColor: "var(--ml-blue-soft)" }} 
            />
            <MiaAvatar 
              src="/images/mia-avatar.png" 
              className="relative h-32 w-32 sm:h-40 sm:w-40" 
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-lg sm:text-xl font-semibold leading-tight mb-2" style={{ color: "var(--ml-navy)" }}>
            Rencontrez MIA, votre intelligence marketing.
          </h2>
          <p className="text-sm leading-relaxed mb-4 max-w-xl mx-auto md:mx-0" style={{ color: "var(--ml-navy-60)" }}>
            MIA vous accompagne dans la préparation de votre stratégie publicitaire pour transformer vos informations en recommandations exploitables.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-5 text-left max-w-lg mx-auto md:mx-0">
            {capabilities.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: "var(--ml-navy)" }}>
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--ml-orange)" }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/dashboard/generate"
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:scale-[1.02] h-[42px]"
            style={{ 
              backgroundColor: "var(--ml-orange-btn)",
              boxShadow: "0 10px 25px -5px rgba(217,58,16,0.3)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
          >
            Lancer une stratégie avec MIA
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}