'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Zap, Diamond, ArrowRight, Sparkles, Check, Coins } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ConversionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean; // ✅ NOUVEAU : Pour savoir vers où rediriger
}

const plans = [
  {
    id: 'pro',
    name: 'Pro',
    price: '15 000',
    icon: Zap,
    color: 'indigo',
    features: ['50 crédits / mois', '5 stratégies complètes', 'Support email'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-pro/checkout',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '40 000',
    icon: Crown,
    color: 'violet',
    popular: true,
    features: ['150 crédits / mois', '15 stratégies complètes', 'Analyse concurrentielle'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-prem/checkout',
  },
  {
    id: 'elite',
    name: 'Élite',
    price: '150 000',
    icon: Diamond,
    color: 'amber',
    features: ['500 crédits / mois', '50 stratégies complètes', 'Consulting mensuel'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-elit/checkout',
  },
];

export function ConversionModal({ isOpen, onClose, isAuthenticated }: ConversionModalProps) {
  const router = useRouter();

  if (!isOpen) return null;

  const handlePlanClick = (planId: string, chariowUrl: string) => {
    // ✅ On enregistre le plan choisi + l'URL Chariow correspondante
    localStorage.setItem('makeitads_pending_checkout', planId);
    localStorage.setItem('makeitads_pending_checkout_url', chariowUrl);
    
    // ✅ Si déjà connecté, on va sur generate (qui redirigera immédiatement vers Chariow)
    // Sinon, on va sur signup pour créer le compte
    if (isAuthenticated) {
      router.push('/dashboard/generate');
    } else {
      router.push('/signup?redirect=/dashboard/generate');
    }
  };

  const handleCreditsClick = () => {
    localStorage.setItem('makeitads_pending_checkout', 'credits');
    if (isAuthenticated) {
      router.push('/dashboard/credits/recharge');
    } else {
      router.push('/signup?redirect=/dashboard/credits/recharge');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-slate-900/60 px-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-br from-[#6366F1]/5 via-white to-[#8B5CF6]/5 px-6 pt-7 pb-5 sm:px-8 text-center sticky top-0 bg-white z-10">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/20 bg-[#6366F1]/10 px-3 py-1 mb-4">
              <Sparkles className="h-3 w-3 text-[#6366F1]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6366F1]">
                Brief constitué
              </span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-[#191936] leading-tight mb-2">
              Votre stratégie est prête à prendre forme.
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed max-w-lg mx-auto">
              Choisissez la formule qui correspond à vos besoins. Vous serez redirigé vers le paiement sécurisé.
            </p>
          </div>

          {/* Les 3 plans */}
          <div className="p-5 sm:p-6 space-y-3">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const colorClasses = {
                indigo: 'bg-[#6366F1] hover:bg-[#5558e6] shadow-[#6366F1]/25',
                violet: 'bg-[#8B5CF6] hover:bg-[#7C3AED] shadow-[#8B5CF6]/25',
                amber: 'bg-[#F59E0B] hover:bg-[#D97706] shadow-[#F59E0B]/25',
              }[plan.color] ?? 'bg-[#6366F1] hover:bg-[#5558e6] shadow-[#6366F1]/25';

              return (
                <button
                  key={plan.id}
                  onClick={() => handlePlanClick(plan.id, plan.chariowUrl)}
                  className={`group relative w-full text-left flex items-center gap-4 rounded-2xl border bg-white p-4 transition-all hover:shadow-md ${
                    plan.popular 
                      ? 'border-[#8B5CF6]/40 ring-2 ring-[#8B5CF6]/20' 
                      : 'border-slate-200 hover:border-[#6366F1]/30'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-[#8B5CF6] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                      Le plus choisi
                    </span>
                  )}
                  
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-md ${colorClasses.split(' ')[2]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-[15px] font-bold text-[#191936]">
                        MakeItAds {plan.name}
                      </h3>
                      <span className="text-sm font-bold text-[#191936]">
                        {plan.price} FCFA
                      </span>
                      <span className="text-[11px] text-slate-500">/an</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                      {plan.features.map((feature, i) => (
                        <span key={i} className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                          <Check className="h-3 w-3 text-emerald-500" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#6366F1] shrink-0" />
                </button>
              );
            })}

            {/* Option Crédits à l'unité */}
            <div className="pt-2">
              <button
                onClick={handleCreditsClick}
                className="group w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-700 transition-all hover:border-[#6366F1]/30 hover:bg-[#6366F1]/5 hover:text-[#6366F1]"
              >
                <Coins className="h-4 w-4" />
                Ou acheter des crédits à l'unité
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
            <button
              onClick={onClose}
              className="w-full text-center text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors py-2"
            >
              Revenir au résumé pour modifier mon brief
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}