'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Settings2, Check, X } from 'lucide-react';
import { useConsent } from './ConsentProvider';

export function CookieBanner() {
  const { acceptAll, rejectAll, openPreferences } = useConsent();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        // ✅ CORRECTION MOBILE : bottom-20 (80px) pour surélever la bannière au-dessus de la barre de navigation mobile
        className="fixed inset-x-4 bottom-20 sm:bottom-6 z-[9999] mx-auto max-w-4xl"
        role="dialog"
        aria-label="Gestion des cookies"
      >
        <div className="rounded-2xl border border-white/10 bg-[#080A20]/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4511E]/15 text-[#F4511E]">
              <Cookie className="h-4 w-4" />
            </span>

            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-white sm:text-base">
                Votre confidentialité compte pour nous.
              </h2>
              <p className="mt-1 text-[11px] leading-relaxed text-[#AEB8D4] sm:text-xs">
                MakeItAds utilise des cookies pour assurer le bon fonctionnement de la plateforme,
                améliorer votre expérience et analyser son utilisation. Vous pouvez accepter tous
                les cookies, les refuser ou personnaliser vos préférences.
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => openPreferences()}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 text-[11px] font-semibold text-white transition-colors hover:bg-white/5 sm:text-xs"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  Personnaliser
                </button>
                <button
                  type="button"
                  onClick={() => rejectAll('banner')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-black px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#1a1a1a] sm:text-xs"
                >
                  <X className="h-3.5 w-3.5" />
                  Tout refuser
                </button>
                <button
                  type="button"
                  onClick={() => acceptAll('banner')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#F4511E] px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#D93A10] sm:text-xs"
                >
                  <Check className="h-3.5 w-3.5" />
                  Tout accepter
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}