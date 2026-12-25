'use client';

import { useState } from 'react';
import { ArrowRight, Target, TrendingUp } from 'lucide-react';
import { HealthScoreSkeleton } from './HealthScoreSkeleton';

interface HealthScoreProps {
  score: number;
  profileComplete: boolean;
  strategyCount: number;
  isLoading?: boolean; // ✅ Nouveau paramètre optionnel
}

export function HealthScore({ score, profileComplete, strategyCount, isLoading = false }: HealthScoreProps) {
  // ✅ Afficher le skeleton si isLoading est true
  if (isLoading) {
    return <HealthScoreSkeleton />;
  }

  const [isExpanded, setIsExpanded] = useState(false);
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const recommendations = [
    ...(!profileComplete ? [{ title: 'Complétez les informations du profil', detail: 'Le prénom et le pays sont nécessaires pour contextualiser les recommandations générées.' }] : []),
    ...(strategyCount === 0
      ? [{ title: 'Générez un premier diagnostic', detail: `Aucune stratégie n'est enregistrée. Les conseils marketing personnalisés seront disponibles après la première génération.` }]
      : [{ title: 'Consultez vos stratégies enregistrées', detail: `${strategyCount} stratégie${strategyCount > 1 ? 's' : ''} ${strategyCount > 1 ? 'sont' : 'est'} disponible${strategyCount > 1 ? 's' : ''} dans votre historique.` }]),
  ];

  let ringColor = '#ef4444';
  let message = 'Cet indice mesure les informations disponibles dans votre compte, pas les performances de vos campagnes.';

  if (score >= 50) {
    ringColor = '#FF4920';
    message = 'Votre profil ou votre historique contient des éléments utiles. Les résultats de campagne ne sont pas mesurés ici.';
  }

  if (score >= 80) {
    ringColor = '#22c55e';
    message = 'Profil renseigné et stratégie enregistrée. Cet indice ne représente pas un score de performance publicitaire.';
  }

  return (
    <div className="rounded-[20px] border border-gray-200 bg-white p-4 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors hover:border-gray-300">
      <div className="mb-3">
        <h3 className="text-xs sm:text-sm font-semibold text-[#050A2B]">Indice de préparation</h3>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="relative h-20 w-20 shrink-0">
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 120 120" aria-label={`Indice de préparation ${score} sur 100`}>
            <circle cx="60" cy="60" r={radius} stroke="#E2E8F0" strokeWidth="10" fill="none" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke={ringColor}
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-[#050A2B]">{score}</span>
            <span className="text-[9px] text-[#475569]">/100</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[11px] leading-relaxed text-[#475569]">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-gray-900 h-[42px]"
      >
        {isExpanded ? 'Masquer les recommandations' : 'Voir les recommandations'}
        <ArrowRight className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          {recommendations.map((recommendation, index) => (
              <div key={recommendation.title} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
              <div className="mb-1 flex items-center gap-2">
                {index === 0 ? (
                  <Target className="h-3.5 w-3.5 text-[#F4511E]" />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5 text-[#F4511E]" />
                )}
                <p className="text-[11px] font-semibold text-[#050A2B]">{recommendation.title}</p>
              </div>
              <p className="text-[10px] leading-relaxed text-[#475569]">{recommendation.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}