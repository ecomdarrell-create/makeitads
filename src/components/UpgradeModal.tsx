'use client';

import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, Crown, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: string;
  featureName: string;
  limitReached: string;
}

export default function UpgradeModal({
  isOpen,
  onClose,
  currentPlan,
  featureName,
  limitReached,
}: UpgradeModalProps) {
  const plans = [
    {
      name: "Pro",
      price: "10 000",
      icon: Zap,
      color: "bg-[#F4511E]",
      features: [
        "10 stratégies par mois",
        "Intelligence concurrentielle",
        "Exports PDF",
        "Support prioritaire",
      ],
    },
    {
      name: "Premium",
      price: "25 000",
      icon: Crown,
      color: "bg-[#050A2B]",
      features: [
        "Stratégies illimitées",
        "Exports PDF illimités",
        "Tendances prédictives",
        "Support dédié",
      ],
      popular: true,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#050A2B]/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-2xl rounded-3xl border border-gray-200 bg-white p-8 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-xl p-2 text-[#475569] transition-all hover:bg-gray-100 hover:text-[#050A2B]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4511E] mb-4 shadow-lg shadow-[#F4511E]/25">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#050A2B] mb-2">
                  Passez au niveau supérieur pour débloquer {featureName}
                </h2>
                <p className="text-[#475569]">
                  Vous avez atteint la limite de votre formule {currentPlan} pour {limitReached}.
                  <br />
                  Passez à la formule supérieure pour continuer à utiliser MakeItAds.
                </p>
              </div>

              {/* Plans */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {plans.map((plan) => {
                  const Icon = plan.icon;
                  return (
                    <div
                      key={plan.name}
                      className={`relative rounded-2xl border ${
                        plan.popular
                          ? "border-[#F4511E] bg-orange-50"
                          : "border-gray-200 bg-white"
                      } p-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)]`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="rounded-full bg-[#F4511E] px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                            Le plus choisi
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className={`h-10 w-10 rounded-xl ${plan.color} flex items-center justify-center`}
                        >
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#050A2B]">{plan.name}</h3>
                          <p className="text-sm text-[#475569]">{plan.price} FCFA / mois</p>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-[#475569]">
                            <Check className="h-4 w-4 text-[#F4511E] flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/dashboard/pricing?plan=${plan.name.toLowerCase()}`}
                        className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                          plan.popular
                            ? "bg-[#F4511E] text-white hover:bg-[#d93a10] shadow-md shadow-[#F4511E]/20"
                            : "bg-[#000000] text-white hover:bg-[#1a1a1a]"
                        }`}
                      >
                        Passer à {plan.name}
                      </Link>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="text-center">
                <button
                  onClick={onClose}
                  className="text-sm text-[#475569] transition-colors hover:text-[#050A2B]"
                >
                  Peut-être plus tard
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}