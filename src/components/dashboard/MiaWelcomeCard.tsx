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
    <div className="relative overflow-hidden rounded-2xl border border-[#6366F1]/10 bg-white p-5 sm:p-6">
      {/* Halo subtil en arrière-plan pour intégrer l'image */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#6366F1]/5 blur-3xl" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        {/* ✅ CORRECTION : Ajout de la prop src pour afficher l'image */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#6366F1]/10 blur-xl" />
            <MiaAvatar 
              src="/images/mia-avatar.png" 
              className="relative h-32 w-32 sm:h-40 sm:w-40" 
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-lg sm:text-xl font-semibold text-[#111827] leading-tight mb-2">
            Rencontrez MIA, votre intelligence marketing.
          </h2>
          <p className="text-sm text-[#64748B] leading-relaxed mb-4 max-w-xl mx-auto md:mx-0">
            MIA vous accompagne dans la préparation de votre stratégie publicitaire pour transformer vos informations en recommandations exploitables.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-5 text-left max-w-lg mx-auto md:mx-0">
            {capabilities.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-[#111827]">
                <CheckCircle2 className="h-4 w-4 text-[#6366F1] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/dashboard/generate"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#6366F1]/20 transition-all hover:bg-[#5558e6] h-[42px]"
          >
            Lancer une stratégie avec MIA
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}