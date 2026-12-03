'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, Crown, Coins, ArrowRight } from 'lucide-react';

// 🚨 PREUVE QUE CE FICHIER EST CHARGÉ 🚨
console.log("🚨🚨🚨 MODAL VERSION ULTIME CHARGÉE 🚨🚨🚨");

interface AnonymousPaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AnonymousPaywallModal({ isOpen, onClose }: AnonymousPaywallModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        // 🚨 FOND ROUGE FLAGRANT POUR TESTER 🚨
        className="fixed inset-0 z-[150] flex items-center justify-center bg-red-900/80 px-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-yellow-100 border-4 border-red-500 shadow-2xl"
        >
          <div className="relative bg-red-100 px-6 py-8 text-center sm:px-8">
            <h2 className="text-2xl font-black text-red-600 uppercase tracking-widest">
              CECI EST LE NOUVEAU FICHIER
            </h2>
            <p className="mt-2 text-sm font-bold text-red-800">
              Si tu vois ceci, le bon code est chargé.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-4">
            {/* LIEN 1 */}
            <a
              href="/signup?redirect=%2Fdashboard%2Fcredits%2Frecharge"
              className="block w-full text-center rounded-2xl bg-green-500 p-4 text-xl font-black text-white hover:bg-green-600"
            >
              CLIQUE ICI POUR ALLER SUR /SIGNUP
            </a>

            {/* LIEN 2 */}
            <a
              href="/signup?redirect=%2Fdashboard%2Fpricing"
              className="block w-full text-center rounded-2xl bg-blue-500 p-4 text-xl font-black text-white hover:bg-blue-600"
            >
              CLIQUE ICI POUR ALLER SUR /SIGNUP (PRICING)
            </a>
            
            <button onClick={onClose} className="w-full text-center text-sm font-bold text-gray-500 underline mt-4">
              Fermer ce test
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}