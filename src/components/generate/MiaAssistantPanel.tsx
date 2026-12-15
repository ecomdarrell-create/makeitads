'use client';

import { RefreshCw, Lightbulb, AlertCircle, Sparkles, Loader2 } from 'lucide-react';
import { useMiaRecommendation } from '@/hooks/useMiaRecommendation';
import Image from 'next/image';

interface MiaAssistantPanelProps {
  currentStep: number;
  formData: Record<string, string>;
  isGenerating?: boolean;
}

export function MiaAssistantPanel({ currentStep, formData, isGenerating = false }: MiaAssistantPanelProps) {
  const { advice, loading, error, refresh } = useMiaRecommendation({
    step: currentStep,
    formData,
    debounceMs: 1500,
  });

  return (
    <div className="hidden lg:flex flex-col h-full sticky top-24">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col h-full">
        
        {/* Header compact et élégant */}
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 shrink-0">
              <Image
                src="/images/mia-avatar.png"
                alt="MIA"
                width={40}
                height={40}
                className="w-full h-full object-contain drop-shadow-sm"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.4) 85%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 0%, black 70%, rgba(0,0,0,0.4) 85%, transparent 100%)'
                }}
              />
              {/* Indicateur de statut "Active" (vert universel conservé pour le statut) */}
              <span className="absolute bottom-0 right-0 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#050A2B] truncate">MIA</h3>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                  Active
                </span>
              </div>
              <p className="text-xs text-[#475569] truncate">
                {isGenerating 
                  ? 'Votre stratégie est en préparation.' 
                  : (loading ? 'Analyse en cours...' : 'Votre assistante marketing')}
              </p>
            </div>
          </div>
        </div>

        {/* Contenu */}
        <div className="flex-1 p-4 overflow-y-auto max-h-[calc(100vh-280px)]">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-8">
              <div className="relative">
                <Loader2 className="w-8 h-8 text-[#F4511E] animate-spin" />
                <div className="absolute inset-0 w-8 h-8 rounded-full border-2 border-[#F4511E]/20 blur-sm" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#050A2B] mb-1">Analyse en temps réel</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  MIA traite vos informations pour construire un plan d'action sur mesure.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-start gap-3 p-3 rounded-xl border border-red-200 bg-red-50">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-red-700 mb-1">Conseil indisponible</p>
                <p className="text-xs text-red-600">MIA rencontre un petit souci de connexion. Vos données sont sauvegardées.</p>
              </div>
            </div>
          ) : advice ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#F4511E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#050A2B] mb-1">Conseil pour cette étape</p>
                  <p className="text-sm text-[#475569] leading-relaxed">{advice.advice}</p>
                </div>
              </div>

              {advice.tip && (
                <div className="p-3 rounded-xl border border-gray-200 bg-gray-50">
                  <p className="text-xs font-semibold text-[#F4511E] mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Astuce de MIA
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">{advice.tip}</p>
                </div>
              )}

              {advice.examples && advice.examples.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#050A2B]">Exemples concrets :</p>
                  <ul className="space-y-2">
                    {advice.examples.map((ex, i) => (
                      <li key={i} className="text-xs text-[#475569] bg-white border border-gray-200 rounded-lg p-2.5 italic">
                        "{ex}"
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5 text-[#475569]" />
              </div>
              <p className="text-xs text-[#475569]">Commencez à remplir les champs, et MIA vous proposera des conseils personnalisés.</p>
            </div>
          )}
        </div>

        {/* Footer avec bouton refresh (masqué si en cours de génération) */}
        {!isGenerating && (
          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={refresh}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#000000] px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1a1a1a] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Actualisation...' : 'Actualiser le conseil'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}