'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Crown, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UnlockStrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UnlockStrategyModal({ isOpen, onClose }: UnlockStrategyModalProps) {
  const router = useRouter();

  const handlePlanClick = () => {
    router.push('/dashboard/pricing');
    onClose();
  };

  const handleCreditsClick = () => {
    router.push('/dashboard/credits/recharge');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050A2B]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#475569] transition-colors hover:bg-gray-100 hover:text-[#050A2B]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50">
                  <Crown className="h-7 w-7 text-[#F4511E]" />
                </div>
                <h2 className="text-xl font-bold text-[#050A2B] sm:text-2xl">
                  Votre stratégie est prête à être générée !
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  Vous avez terminé la préparation de votre projet. Il ne reste plus qu'à débloquer votre analyse publicitaire complète.
                </p>
              </div>

              <div className="space-y-4">
                {/* Bouton principal : Abonnement (orange) */}
                <button
                  onClick={handlePlanClick}
                  className="group w-full rounded-xl border-2 border-[#F4511E]/20 bg-orange-50 p-4 text-left transition-all hover:border-[#F4511E] hover:bg-orange-100"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-[#050A2B]">Abonnement MakeItAds</h3>
                        <span className="rounded-full bg-[#F4511E] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          Recommandé
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#F4511E]">À partir de 10 000 FCFA / mois</p>
                      <p className="mt-1.5 text-xs text-[#475569]">
                        Accédez aux avantages de votre formule et aux crédits mensuels inclus.
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 text-[#F4511E] transition-transform group-hover:translate-x-1" />
                  </div>
                </button>

                {/* Bouton secondaire : Crédits (noir) */}
                <button
                  onClick={handleCreditsClick}
                  className="group w-full rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-gray-300 hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-[#050A2B]">Acheter des crédits à l'unité</h3>
                      </div>
                      <p className="mt-1.5 text-xs text-[#475569]">
                        Vous avez un petit budget ? Achetez uniquement les crédits nécessaires à votre stratégie, sans abonnement.
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 text-[#475569] transition-transform group-hover:translate-x-1 group-hover:text-[#050A2B]" />
                  </div>
                </button>
              </div>

              <p className="mt-6 text-center text-[10px] text-[#475569]">
                En choisissant une option, vous serez redirigé pour finaliser votre accès.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}