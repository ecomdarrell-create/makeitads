'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Zap, Diamond, ArrowRight, Sparkles, Check, Coins } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ConversionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
}

const plans = [
  {
    id: 'pro',
    name: 'Pro',
    price: '15 000',
    icon: Zap,
    features: ['50 crédits / mois', '5 stratégies complètes', 'Support email'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-pro/checkout',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '40 000',
    icon: Crown,
    popular: true,
    features: ['150 crédits / mois', '15 stratégies complètes', 'Analyse concurrentielle'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-prem/checkout',
  },
  {
    id: 'elite',
    name: 'Élite',
    price: '150 000',
    icon: Diamond,
    features: ['500 crédits / mois', '50 stratégies complètes', 'Consulting mensuel'],
    chariowUrl: 'https://makeitads.mychariow.com/plan-elit/checkout',
  },
];

export function ConversionModal({ isOpen, onClose, isAuthenticated }: ConversionModalProps) {
  const router = useRouter();

  if (!isOpen) return null;

  const handlePlanClick = (planId: string, chariowUrl: string) => {
    localStorage.setItem('makeitads_pending_checkout', planId);
    localStorage.setItem('makeitads_pending_checkout_url', chariowUrl);
    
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
        className="fixed inset-0 z-[150] flex items-center justify-center bg-[#050A2B]/60 px-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="relative bg-white px-6 pt-7 pb-5 sm:px-8 text-center sticky top-0 z-10 border-b border-gray-100">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-[#475569] transition-colors hover:bg-gray-100 hover:text-[#050A2B]"
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F4511E]/20 bg-orange-50 px-3 py-1 mb-4">
              <Sparkles className="h-3 w-3 text-[#F4511E]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4511E]">
                Brief constitué
              </span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-[#050A2B] leading-tight mb-2">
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

              return (
                <button
                  key={plan.id}
                  onClick={() => handlePlanClick(plan.id, plan.chariowUrl)}
                  className={`group relative w-full text-left flex items-center gap-4 rounded-2xl border bg-white p-4 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] ${
                    plan.popular 
                      ? 'border-[#F4511E] ring-1 ring-[#F4511E]/20' 
                      : 'border-gray-200 hover:border-[#F4511E]/30'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-[#F4511E] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                      Le plus choisi
                    </span>
                  )}
                  
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4511E] text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-[15px] font-bold text-[#050A2B]">
                        MakeItAds {plan.name}
                      </h3>
                      <span className="text-sm font-bold text-[#050A2B]">
                        {plan.price} FCFA
                      </span>
                      <span className="text-[11px] text-[#475569]">/an</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                      {plan.features.map((feature, i) => (
                        <span key={i} className="inline-flex items-center gap-1 text-[11px] text-[#475569]">
                          <Check className="h-3 w-3 text-[#F4511E]" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <ArrowRight className="h-4 w-4 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F4511E] shrink-0" />
                </button>
              );
            })}

            {/* Option Crédits à l'unité (Bouton secondaire noir) */}
            <div className="pt-2">
              <button
                onClick={handleCreditsClick}
                className="group w-full flex items-center justify-center gap-2 rounded-xl bg-[#000000] p-3 text-sm font-semibold text-white transition-all hover:bg-[#1a1a1a]"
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
              className="w-full text-center text-xs font-medium text-[#475569] hover:text-[#050A2B] transition-colors py-2"
            >
              Revenir au résumé pour modifier mon brief
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}