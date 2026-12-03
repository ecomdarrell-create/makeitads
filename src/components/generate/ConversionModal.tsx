'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, Coins, ArrowRight, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ConversionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConversionModal({ isOpen, onClose }: ConversionModalProps) {
  const router = useRouter();

  if (!isOpen) return null;

  const handleSubscriptionClick = () => {
    router.push('/dashboard/pricing');
  };

  const handleCreditsClick = () => {
    router.push('/dashboard/credits/recharge');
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
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          <div className="relative bg-gradient-to-br from-[#6366F1]/5 via-white to-[#8B5CF6]/5 px-6 pt-7 pb-6 sm:px-8 text-center">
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
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm mx-auto">
              Votre brief est constitué. Choisissez maintenant comment débloquer votre stratégie personnalisée avec MakeItAds.
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-3">
            <button
              onClick={handleSubscriptionClick}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] px-[22px] h-[42px] text-[15px] font-semibold text-white shadow-md shadow-[#6366F1]/25 transition-all duration-200 hover:bg-[#5558e6] hover:scale-[1.02]"
            >
              <Crown className="h-4 w-4" />
              Explorer les abonnements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={handleCreditsClick}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-[22px] h-[42px] text-[15px] font-semibold text-[#191936] shadow-sm transition-all duration-200 hover:bg-slate-50 hover:border-[#6366F1]/30 hover:text-[#6366F1]"
            >
              <Coins className="h-4 w-4 text-[#6366F1]" />
              Découvrir les crédits
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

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