import Link from 'next/link';
import { Check, Lock, Crown, ArrowRight } from 'lucide-react';
import { normalizePlanId, formatPlanPrice } from '@/config/pricing.config';
import { normalizeCurrency } from '@/lib/currency';

interface PlanFeaturesProps {
  currentPlan: string;
  currency?: string;
}

interface Feature {
  name: string;
  available: boolean;
  required?: string;
}

const featuresConfig: Record<string, Feature[]> = {
  free: [
    { name: '0 crédit inclus', available: false, required: 'pro' },
    { name: 'Génération de stratégies bloquée', available: false, required: 'pro' },
    { name: 'Stratégie complète 360°', available: false, required: 'pro' },
    { name: 'Analyse concurrentielle', available: false, required: 'premium' },
    { name: 'Génération de hooks avancée', available: false, required: 'premium' },
    { name: 'Support prioritaire', available: false, required: 'enterprise' },
    { name: 'Consulting dédié', available: false, required: 'enterprise' },
  ],
  pro: [
    { name: '50 crédits renouvelés chaque mois', available: true },
    { name: '5 Stratégies complètes / mois', available: true },
    { name: '12 sections détaillées', available: true },
    { name: 'Scripts WhatsApp prêts à l\'emploi', available: true },
    { name: 'Support email (48h)', available: true },
    { name: 'Analyse concurrentielle', available: false, required: 'premium' },
    { name: 'Génération de hooks avancée', available: false, required: 'premium' },
    { name: 'Support prioritaire', available: false, required: 'enterprise' },
    { name: 'Consulting dédié', available: false, required: 'enterprise' },
  ],
  premium: [
    { name: '150 crédits renouvelés chaque mois', available: true },
    { name: '15 Stratégies complètes / mois', available: true },
    { name: 'Analyse concurrentielle', available: true },
    { name: '5 variantes de hooks', available: true },
    { name: 'Analyse d\'audience avancée', available: true },
    { name: 'Stratégie de croissance 3 mois', available: true },
    { name: 'Support prioritaire (12h)', available: true },
    { name: 'Support 24/7 dédié', available: false, required: 'enterprise' },
    { name: 'Consulting dédié', available: false, required: 'enterprise' },
  ],
  enterprise: [
    { name: '500 crédits renouvelés chaque mois', available: true },
    { name: '50 Stratégies complètes / mois', available: true },
    { name: 'Consulting stratégique mensuel', available: true },
    { name: 'Formation personnalisée', available: true },
    { name: 'Accompagnement avancé', available: true },
    { name: 'Rapports white-label', available: true },
    { name: 'Support prioritaire 24/7', available: true },
    { name: 'Accès API', available: true },
  ],
};

export function PlanFeatures({ currentPlan, currency }: PlanFeaturesProps) {
  const normalizedPlan = normalizePlanId(currentPlan);
  const safeCurrency = normalizeCurrency(currency);
  const isFree = normalizedPlan === 'free';

  let dynamicPrice: string;
  if (isFree) {
    dynamicPrice = 'Aucun plan actif';
  } else {
    dynamicPrice = formatPlanPrice(normalizedPlan as 'pro' | 'premium' | 'enterprise', safeCurrency, '/an');
  }

  const planName = isFree ? 'Aucun plan actif' : normalizedPlan === 'enterprise' ? 'Élite' : normalizedPlan.charAt(0).toUpperCase() + normalizedPlan.slice(1);
  const planFeatures = featuresConfig[normalizedPlan] || featuresConfig.free;

  return (
    <div 
      data-tour="plan-features" 
      className="rounded-[var(--ml-radius-md)] border p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,9,74,0.04)] transition-colors hover:border-[var(--ml-navy)]"
      style={{ backgroundColor: "var(--ml-surface)", borderColor: "var(--ml-border)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold" style={{ color: "var(--ml-navy)" }}>
            Votre plan
          </h3>
          <p className="text-[10px] sm:text-xs mt-0.5 font-medium" style={{ color: "var(--ml-navy-60)" }}>
            {planName} {!isFree && `— ${dynamicPrice}`}
          </p>
        </div>
        
        {isFree && (
          <Link
            href="/dashboard/pricing"
            prefetch={true}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] sm:text-xs font-bold text-white shadow-md transition-all hover:scale-[1.02] h-[36px]"
            style={{ 
              backgroundColor: "var(--ml-orange-btn)",
              boxShadow: "0 6px 15px -3px rgba(217,58,16,0.3)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b8300d")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--ml-orange-btn)")}
          >
            <Crown className="h-3.5 w-3.5" />
            Souscrire
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </div>

      <div className="space-y-2.5">
        {planFeatures.map((feature, index) => (
          <div key={index} className={`flex items-start gap-2.5 ${!feature.available ? 'opacity-50' : ''}`}>
            {feature.available ? (
              <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            ) : (
              <Lock className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--ml-navy-60)" }} />
            )}
            <span className="text-[11px] sm:text-xs flex-1 leading-relaxed" style={{ color: "var(--ml-navy)" }}>
              {feature.name}
              {!feature.available && feature.required && (
                <span className="block text-[10px] mt-0.5" style={{ color: "var(--ml-navy-60)" }}>
                  Disponible avec le plan{' '}
                  {feature.required === 'enterprise' ? 'Élite' : feature.required.charAt(0).toUpperCase() + feature.required.slice(1)}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}