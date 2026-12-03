'use client';

import { Lightbulb, Sparkles, RefreshCw } from 'lucide-react';
import { useMiaRecommendation } from '@/hooks/useMiaRecommendation';
import Image from 'next/image';

interface MiaMobileBubbleProps {
  currentStep: number;
  formData: Record<string, string>;
}

export function MiaMobileBubble({ currentStep, formData }: MiaMobileBubbleProps) {
  const { advice, loading, error, refresh } = useMiaRecommendation({
    step: currentStep,
    formData,
    debounceMs: 1500,
  });

  // ✅ AFFICHAGE TOUJOURS ACTIF (plus de bouton pour ouvrir/fermer)
  return (
    <div className="lg:hidden mb-4">
      <div className="rounded-xl border border-[#6366F1]/20 bg-[#F8FAFC] overflow-hidden">
        {/* Header compact avec avatar + pastille +1 */}
        <div className="flex items-center gap-3 p-3 border-b border-[#6366F1]/10">
          <div className="relative w-9 h-9 shrink-0">
            <Image
              src="/images/mia-avatar.png"
              alt="MIA"
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
            {/* Pastille rouge +1 */}
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white ring-2 ring-white animate-pulse">
              +1
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#191936]">MIA analyse votre brief</p>
            <p className="text-[10px] text-[#64748B]">
              {loading ? 'Génération du conseil en cours...' : 'Consultez ses recommandations ci-dessous'}
            </p>
          </div>
        </div>

        {/* Contenu toujours visible */}
        <div className="p-3 space-y-3">
          {/* Message fixe attractif */}
          <div className="rounded-lg bg-[#6366F1]/5 border border-[#6366F1]/20 p-2.5">
            <p className="text-[11px] font-medium text-[#6366F1] leading-relaxed flex items-start gap-2">
              <span className="shrink-0 mt-0.5">💡</span>
              Pour de meilleurs résultats optimaux, il est recommandé de remplir toutes les cases du formulaire, même celles marquées comme optionnelles.
            </p>
          </div>

          {error ? (
            <p className="text-xs text-red-600">MIA rencontre un petit souci de connexion. Vous pouvez continuer.</p>
          ) : advice ? (
            <>
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-[#6366F1] shrink-0 mt-0.5" />
                <p className="text-xs text-[#475569] leading-relaxed">{advice.advice}</p>
              </div>
              
              {advice.tip && (
                <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                  <p className="text-[10px] font-semibold text-[#6366F1] mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Astuce
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">{advice.tip}</p>
                </div>
              )}

              {advice.examples && advice.examples.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold text-[#191936]">Exemples :</p>
                  {advice.examples.map((ex, i) => (
                    <p key={i} className="text-[11px] text-[#475569] bg-white border border-slate-200 rounded p-2 italic">
                      "{ex}"
                    </p>
                  ))}
                </div>
              )}

              <button
                onClick={refresh}
                disabled={loading}
                className="w-full flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-[11px] font-medium text-[#475569] hover:text-[#6366F1] disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Actualisation...' : 'Actualiser le conseil'}
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                <Sparkles className="w-4 h-4 text-slate-400" />
              </div>
              <p className="text-[11px] text-[#64748B]">Commencez à remplir les champs ci-dessous pour recevoir les conseils de MIA.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}