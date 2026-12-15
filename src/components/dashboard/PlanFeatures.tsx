'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { formatPlanPrice, formatAmountFromXOF, normalizePlanId } from '@/config/pricing.config';
import { normalizeCurrency } from '@/lib/currency';
import { createClient } from '@/lib/supabase/client';

const mediaLogos = [
  { name: "TechCrunch", src: "https://upload.wikimedia.org/wikipedia/commons/b/b9/TechCrunch_logo.svg" },
  { name: "Forbes", src: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Forbes.svg" },
  { name: "CNBC Africa", src: "https://upload.wikimedia.org/wikipedia/en/9/9f/CNBC_Africa.svg" },
  { name: "France 24", src: "https://upload.wikimedia.org/wikipedia/commons/e/ea/24-title.svg" },
  { name: "RFI", src: "https://upload.wikimedia.org/wikipedia/commons/d/dd/RFI_logo_2013.svg" },
  { name: "TV5Monde", src: "https://upload.wikimedia.org/wikipedia/commons/5/54/Logo_TV5Monde_2025.svg" },
  { name: "Le Monde", src: "https://upload.wikimedia.org/wikipedia/commons/4/43/Le_Monde.svg" },
  { name: "BBC News", src: "https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg" },
  { name: "TechCabal", src: "https://c76c7bbc41.mjedge.net/wp-content/uploads/tc/2025/11/tc-logo-3-300x67-1.png" },
];

const pricingPlans = [
  {
    id: "pro",
    name: "MakeItAds Pro",
    subtitle: "Pour découvrir MakeItAds et lancer vos premières stratégies publicitaires.",
    savings: "5 000 FCFA",
    features: ["50 crédits renouvelés chaque mois", "5 Stratégies Complètes / mois", "12 sections détaillées", "Scripts WhatsApp prêts à l'emploi", "Allocation budgétaire sur 7 jours", "Ciblage précis par ville", "Guide créatif", "Support email (48h)"],
    ctaText: "Choisir Pro",
    link: "https://makeitads.mychariow.com/plan-pro/checkout",
  },
  {
    id: "premium",
    name: "MakeItAds Premium",
    subtitle: "Pour affiner vos campagnes et accélérer vos performances.",
    savings: "15.000 FCFA",
    popular: true,
    features: ["150 crédits renouvelés chaque mois", "15 Stratégies Complètes / mois", "Analyse concurrentielle", "5 variantes de hooks", "Analyse d'audience avancée", "Stratégie de croissance 3 mois", "Support prioritaire (12h)", "Rapports avancés"],
    ctaText: "Choisir Premium",
    link: "https://makeitads.mychariow.com/plan-prem/checkout",
  },
  {
    id: "elite",
    name: "MakeItAds Élite",
    subtitle: "Pour piloter intensivement votre acquisition et développer votre activité.",
    savings: "50.000 FCFA",
    features: ["500 crédits renouvelés chaque mois", "50 Stratégies Complètes / mois", "Consulting stratégique mensuel", "Formation personnalisée", "Accompagnement avancé", "Rapports white-label", "Support prioritaire 24/7", "Accès API"],
    ctaText: "Choisir Élite",
    link: "https://makeitads.mychariow.com/plan-elit/checkout",
  },
];

interface PlanFeaturesProps {
  currentPlan: string;
  currency?: string;
}

export function PlanFeatures({ currentPlan, currency }: PlanFeaturesProps) {
  const router = useRouter();
  const safeCurrency = normalizeCurrency(currency);
  const normalizedCurrent = normalizePlanId(currentPlan);
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<{ id: string; email?: string } | null>(null);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setCurrentUser({ id: user.id, email: user.email ?? undefined });
      }
    };
    load();
  }, []);

  const handleChoosePlan = (planId: string, link: string) => {
    if (!currentUser) {
      router.push(`/signup?redirect=plan-${planId}`);
      return;
    }
    setIsLoading(planId);
    let url = link;
    try {
      const parsedUrl = new URL(url);
      parsedUrl.searchParams.set('userId', currentUser.id);
      if (currentUser.email) parsedUrl.searchParams.set('email', currentUser.email);
      url = parsedUrl.toString();
    } catch {}
    window.location.href = url;
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* MARQUEE DES MARQUES */}
      <div className="relative w-full bg-white rounded-2xl overflow-hidden py-3 md:py-4 shadow-sm border border-gray-100">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 md:w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 md:w-16 bg-gradient-to-l from-white to-transparent" />
        <div
          className="flex w-max items-center gap-6 md:gap-12 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]"
          style={{ animationDuration: '40s' }}
        >
          {[...mediaLogos, ...mediaLogos].map((media, index) => (
            <div key={index} className="flex-shrink-0 flex items-center justify-center h-5 md:h-7">
              <img
                src={media.src}
                alt={`Logo ${media.name}`}
                className="max-h-4 md:max-h-5 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
                loading="lazy"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          @media (prefers-reduced-motion: reduce) {
            .animate-\\[marquee_40s_linear_infinite\\] { animation: none !important; transform: none !important; }
          }
        `}</style>
      </div>

      {/* 3 CARTES DE PRICING */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-4">
        {pricingPlans.map((plan) => {
          const displayPrice = formatPlanPrice(plan.id as any, safeCurrency, "/an");
          const originalPrice = { pro: 15000, premium: 40000, elite: 250000 }[plan.id as "pro" | "premium" | "elite"] || 0;
          const originalDisplayPrice = formatAmountFromXOF(originalPrice, safeCurrency);
          const isPopular = plan.popular;
          const isElite = plan.id === "elite";
          const isCurrent = normalizedCurrent === plan.id;

          const theme = {
            pro: { banner: "bg-gray-700 text-white", button: "bg-gray-700 hover:bg-gray-800 text-white", icon: "text-gray-700" },
            premium: { banner: "bg-[#F4511E] text-white", button: "bg-[#F4511E] hover:bg-[#D93A10] text-white", icon: "text-[#F4511E]" },
            elite: { banner: "bg-blue-600 text-white", button: "bg-blue-600 hover:bg-blue-700 text-white", icon: "text-blue-600" },
          }[plan.id as "pro" | "premium" | "elite"];

          const creditFeature = plan.features.find((f) => f.includes("crédits"));
          const creditsText = creditFeature ? creditFeature.split(" ")[0] : "";

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl overflow-hidden border bg-white transition-all ${
                isElite ? 'border-blue-600/30 shadow-md' :
                isPopular ? 'border-[#F4511E]/30 shadow-lg' :
                'border-gray-200 shadow-sm'
              }`}
            >
              {isElite && <div className={`${theme.banner} text-[9px] md:text-[10px] font-bold py-1 md:py-1.5 px-3 md:px-4 capitalize tracking-wider text-left`}>Meilleur choix</div>}
              {isPopular && <div className={`${theme.banner} text-[9px] md:text-[10px] font-bold py-1 md:py-1.5 px-3 md:px-4 capitalize tracking-wider text-left`}>Populaire</div>}

              <div className="p-2.5 md:p-5 flex flex-col flex-1">
                <h3 className="text-xs md:text-base font-bold text-black mb-0.5 md:mb-1">{plan.name}</h3>

                <p className="text-[10px] md:text-xs text-black font-medium mb-2 h-8 md:h-10 leading-snug">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-1 md:gap-1.5 mb-1 md:mb-1.5">
                  <span className="text-[9px] md:text-[11px] text-red-500 line-through font-semibold">{originalDisplayPrice}</span>
                  <span className="text-xl md:text-3xl font-bold text-black tracking-tight">{displayPrice.replace('/an', '')}</span>
                  <span className="text-[9px] md:text-xs text-black font-bold">/an</span>
                </div>

                <div className="mb-2 md:mb-3">
                  <span className="inline-block bg-green-100 text-green-700 text-[9px] md:text-[10px] font-bold px-1.5 md:px-2 py-0.5 rounded-full">
                    Économisez {plan.savings}
                  </span>
                </div>

                <div className="text-[11px] md:text-base font-bold text-black mb-2 md:mb-4 border-b border-gray-100 pb-1.5 md:pb-3 flex items-baseline gap-1">
                  {creditsText} crédits <span className="text-[9px] md:text-xs text-black font-bold">/ mois</span>
                </div>

                <button
                  onClick={() => handleChoosePlan(plan.id, plan.link)}
                  disabled={isCurrent || isLoading === plan.id}
                  className={`w-full py-2 md:py-3 rounded-full text-[10px] md:text-xs font-semibold transition-all mb-1.5 md:mb-2 flex items-center justify-center gap-1 ${
                    isCurrent
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : theme.button
                  }`}
                >
                  {isLoading === plan.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : isCurrent ? (
                    'Plan actuel'
                  ) : (
                    <>
                      {plan.ctaText} <ArrowRight className="h-3 w-3" />
                    </>
                  )}
                </button>

                <Link
                  href="/dashboard/credits/recharge"
                  className="w-full py-2 md:py-3 rounded-full text-center text-[10px] md:text-xs font-semibold text-white bg-black hover:bg-gray-900 transition-colors mb-2 md:mb-3 flex items-center justify-center gap-1"
                >
                  Crédits à l'unité <ArrowRight className="h-3 w-3" />
                </Link>

                <ul className="space-y-1 md:space-y-2 flex-1">
                  {plan.features.filter((f) => !f.includes("crédits")).slice(0, 6).map((feature, i) => (
                    <li key={i} className="flex items-start gap-1 md:gap-1.5 text-[9px] md:text-xs text-black leading-snug">
                      <Check className={`w-2.5 h-2.5 md:w-3.5 md:h-3.5 flex-shrink-0 mt-0.5 ${theme.icon}`} strokeWidth={3} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}