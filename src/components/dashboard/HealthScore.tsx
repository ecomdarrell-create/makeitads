'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles, Target, TrendingUp } from 'lucide-react';

interface HealthScoreProps {
  score: number;
  profileComplete: boolean;
  strategyCount: number;
}

export function HealthScore({ score, profileComplete, strategyCount }: HealthScoreProps) {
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
    ringColor = '#FF4920'; // ✅ Orange au lieu d'ambre
    message = 'Votre profil ou votre historique contient des éléments utiles. Les résultats de campagne ne sont pas mesurés ici.';
  }

  if (score >= 80) {
    ringColor = '#22c55e';
    message = 'Profil renseigné et stratégie enregistrée. Cet indice ne représente pas un score de performance publicitaire.';
  }

  return (
    <div 
      className="rounded-[var(--ml-radius-md)] border p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,9,74,0.04)] transition-colors hover:border-[var(--ml-navy)]"
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs sm:text-sm font-semibold" style={{ color: "var(--ml-navy)" }}>Indice de préparation</h3>
        <span 
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold"
          style={{ backgroundColor: "var(--ml-orange-tint)", color: "var(--ml-orange-btn)" }}
        >
          <Sparkles className="h-3 w-3" />
          Données du compte
        </span>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="relative h-20 w-20 shrink-0">
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 120 120" aria-label={`Indice de préparation ${score} sur 100`}>
            <circle cx="60" cy="60" r={radius} stroke="var(--ml-border)" strokeWidth="10" fill="none" />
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
            <span className="text-lg font-bold" style={{ color: "var(--ml-navy)" }}>{score}</span>
            <span className="text-[9px]" style={{ color: "var(--ml-navy-60)" }}>/100</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[11px] leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors h-[42px]"
        style={{ 
          borderColor: "var(--ml-navy)", 
          backgroundColor: "var(--ml-surface)",
          color: "var(--ml-navy)" 
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-blue-soft)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-surface)")}
      >
        {isExpanded ? 'Masquer les recommandations' : 'Voir les recommandations'}
        <ArrowRight className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          {recommendations.map((recommendation, index) => (
              <div 
                key={recommendation.title} 
                className="rounded-lg border p-3"
                style={{ backgroundColor: "var(--ml-bg)", borderColor: "var(--ml-border)" }}
              >
              <div className="mb-1 flex items-center gap-2">
                {index === 0 ? (
                  <Target className="h-3.5 w-3.5" style={{ color: "var(--ml-orange)" }} />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5" style={{ color: "var(--ml-orange)" }} />
                )}
                <p className="text-[11px] font-semibold" style={{ color: "var(--ml-navy)" }}>{recommendation.title}</p>
              </div>
              <p className="text-[10px] leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>{recommendation.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}